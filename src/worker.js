// Puerta del editor VXP: contraseña + codigo del telefono + llave de GitHub, revisados en el servidor.
const DURA = 2 * 3600;                       // segundos de sesion
const PUBLICOS = new Set(['/entrada.js', '/entrada.css']);
const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const hmac = async (alg, clave, dato) =>
  crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', clave, { name: 'HMAC', hash: alg }, false, ['sign']), dato);

function igual(a, b) {                       // comparacion sin atajos
  let d = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ (b.charCodeAt(i % (b.length || 1)) || 0);
  return d === 0;
}
function base32(s) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', out = [];
  let bits = 0, v = 0;
  for (const c of s.toUpperCase().replace(/[\s=]/g, '')) {
    const i = A.indexOf(c);
    if (i < 0) throw new Error('TOTP_SECRET no valido');
    v = ((v << 5) | i) & 0xffffff; bits += 5;
    if (bits >= 8) { out.push((v >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}
async function totp(secreto, paso) {
  const msg = new DataView(new ArrayBuffer(8));
  msg.setUint32(4, paso);
  const h = new Uint8Array(await hmac('SHA-1', base32(secreto), msg.buffer));
  const o = h[19] & 15;
  const n = ((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  return String(n % 1000000).padStart(6, '0');
}
const firma = async (env, texto) => hex(await hmac('SHA-256', enc.encode(env.SESSION_KEY), enc.encode(texto)));
async function sesion(req, env) {
  const m = /(?:^|;\s*)__Host-vxp=(\d+)\.([0-9a-f]{64})/.exec(req.headers.get('Cookie') || '');
  return !!m && Number(m[1]) > Date.now() / 1000 && igual(m[2], await firma(env, m[1]));
}

const CSP_ENTRADA = "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const CSP_PANEL = "default-src 'none'; frame-src blob:; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://raw.githubusercontent.com; connect-src 'self' https://api.github.com; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";
function con(res, csp, extra = {}) {
  const h = new Headers(res.headers);
  for (const [k, v] of Object.entries({
    'Content-Security-Policy': csp, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'Strict-Transport-Security': 'max-age=31536000',
    'X-Robots-Tag': 'noindex', ...extra })) h.set(k, v);
  return new Response(res.body, { status: res.status, headers: h });
}
const json = (estado, datos, extra) => con(new Response(JSON.stringify(datos), { status: estado, headers: { 'Content-Type': 'application/json' } }), CSP_ENTRADA, extra);

async function entrar(req, env, url) {
  if (req.headers.get('Origin') !== url.origin) return json(403, { error: 'Origen no permitido' });
  if (!env.PASS_HASH || !env.TOTP_SECRET || !env.SESSION_KEY) return json(503, { error: 'La puerta aún no está configurada' });
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  const guardia = env.GUARDIA.get(env.GUARDIA.idFromName('unica'));
  const pide = async cuerpo => (await guardia.fetch('https://guardia/', { method: 'POST', body: JSON.stringify(cuerpo) })).json();
  if (!(await pide({ op: 'intento', ip })).ok) return json(429, { error: 'Demasiados intentos. Espera 15 minutos.' });

  let d;
  try { d = JSON.parse((await req.text()).slice(0, 2000)); } catch { d = {}; }
  const clave = String(d.clave || ''), codigo = String(d.codigo || '').replace(/\s/g, ''), llave = String(d.llave || '').trim();
  const malo = () => json(401, { error: 'Datos incorrectos' });    // nunca dice cual fallo

  const claveOk = igual(hex(await crypto.subtle.digest('SHA-256', enc.encode('vxp:' + clave))), env.PASS_HASH.trim().toLowerCase());
  const ahora = Math.floor(Date.now() / 30000);
  let paso = 0;
  for (const p of [ahora - 1, ahora, ahora + 1]) if (igual(await totp(env.TOTP_SECRET, p), codigo)) paso = p;
  if (!claveOk || !paso || !/^github_pat_[A-Za-z0-9_]{20,255}$/.test(llave)) return malo();

  const gh = await fetch('https://api.github.com/repos/' + env_repo, {
    headers: { Authorization: 'Bearer ' + llave, 'User-Agent': 'vxp-puerta', Accept: 'application/vnd.github+json' } });
  if (gh.status !== 200) return malo();
  if (!(await pide({ op: 'usar', ip, paso })).ok) return json(401, { error: 'Ese código ya se usó. Espera al siguiente.' });

  const exp = String(Math.floor(Date.now() / 1000) + DURA);
  return json(200, { ok: true, exp: Number(exp) }, {
    'Set-Cookie': `__Host-vxp=${exp}.${await firma(env, exp)}; Path=/; Secure; HttpOnly; SameSite=Strict` });
}
const env_repo = 'vxp-p1-void/vxp-p1-contenido';

export class Guardia {
  constructor(estado) { this.s = estado.storage; }
  async fetch(req) {
    const { op, ip, paso } = await req.json(), t = Date.now();
    if (op === 'intento') {                  // 5 por direccion cada 15 min; 40 en total por hora
      const lee = async (k, ventana) => { const v = await this.s.get(k); return v && t - v.desde < ventana ? v : { desde: t, n: 0 }; };
      const uno = await lee('ip:' + ip, 900000), todos = await lee('todos', 3600000);
      if (uno.n >= 5 || todos.n >= 40) return Response.json({ ok: false });
      uno.n++; todos.n++;
      await this.s.put('ip:' + ip, uno); await this.s.put('todos', todos);
      return Response.json({ ok: true });
    }
    if (op === 'usar') {                     // cada codigo sirve una sola vez
      if (paso <= ((await this.s.get('paso')) || 0)) return Response.json({ ok: false });
      await this.s.put('paso', paso); await this.s.delete('ip:' + ip);
      return Response.json({ ok: true });
    }
    return Response.json({ ok: false });
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), ruta = url.pathname;
    const archivo = nombre => env.ARCHIVOS.fetch(new Request(new URL(nombre, url), { method: req.method }));
    if (req.method === 'POST' && ruta === '/entrar') return entrar(req, env, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(405, { error: 'No permitido' });
    if (ruta === '/salir') return con(new Response(null, { status: 303, headers: { Location: '/' } }), CSP_ENTRADA, {
      'Set-Cookie': '__Host-vxp=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0', 'Clear-Site-Data': '"cache", "storage"' });
    if (PUBLICOS.has(ruta)) return con(await archivo(ruta), CSP_ENTRADA);
    const dentro = env.SESSION_KEY ? await sesion(req, env) : false;
    if (ruta === '/') return dentro ? con(await archivo('/panel.html'), CSP_PANEL) : con(await archivo('/entrada.html'), CSP_ENTRADA);
    if (!dentro) return con(new Response('No encontrado', { status: 404 }), CSP_ENTRADA);
    if (ruta === '/ping') return con(new Response(null, { status: 204 }), CSP_PANEL);
    return con(await archivo(ruta), CSP_PANEL);
  }
};
