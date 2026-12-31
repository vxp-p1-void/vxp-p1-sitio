// Burbuja "Se esta publicando?": se puede arrastrar a donde no estorbe; la posicion se recuerda
(function () {
  var URL_ = 'https://api.github.com/repos/VXP-WEB/VXP-WEB.github.io/actions/runs?per_page=10';
  var caja = document.createElement('div'); caja.id = 'vxp-estado';
  var b = document.createElement('button'); b.type = 'button'; b.textContent = '⟳';
  b.title = '¿Se está publicando? (arrástrame para moverme)';
  b.setAttribute('aria-label', '¿Se está publicando?');
  var p = document.createElement('p'); p.hidden = true; p.setAttribute('role', 'status');
  caja.appendChild(p); caja.appendChild(b); document.body.appendChild(caja);
  var reloj;
  function di(t) { p.textContent = t; p.hidden = false; clearTimeout(reloj); reloj = setTimeout(function () { p.hidden = true; }, 8000); }

  function pon(x, y) {
    x = Math.max(4, Math.min(x, window.innerWidth - 40)); y = Math.max(4, Math.min(y, window.innerHeight - 40));
    caja.style.left = x + 'px'; caja.style.top = y + 'px';
    p.style.left = x > window.innerWidth / 2 ? 'auto' : '0'; p.style.right = x > window.innerWidth / 2 ? '0' : 'auto';
    p.style.top = y > window.innerHeight / 2 ? 'auto' : '42px'; p.style.bottom = y > window.innerHeight / 2 ? '42px' : 'auto';
  }
  var pos = null;
  try { pos = JSON.parse(localStorage.getItem('vxp_burbuja')); } catch (e) {}
  if (pos) pon(pos[0], pos[1]); else pon(window.innerWidth - 52, window.innerHeight - 52);
  var ini = null, movido = false;
  b.addEventListener('pointerdown', function (e) { var r = caja.getBoundingClientRect(); ini = [e.clientX - r.left, e.clientY - r.top, e.clientX, e.clientY]; movido = false; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', function (e) {
    if (!ini) return;
    if (Math.abs(e.clientX - ini[2]) + Math.abs(e.clientY - ini[3]) > 5) movido = true;
    if (movido) pon(e.clientX - ini[0], e.clientY - ini[1]);
  });
  b.addEventListener('pointerup', function () {
    ini = null;
    if (movido) { var r = caja.getBoundingClientRect(); try { localStorage.setItem('vxp_burbuja', JSON.stringify([r.left, r.top])); } catch (e) {} }
  });

  b.addEventListener('click', function () {
    if (movido) return;
    di('Consultando…');
    fetch(URL_, { cache: 'no-store', credentials: 'omit' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var runs = d.workflow_runs || [];
        if (!runs.length) return di('Todavía no hay ninguna publicación automática.');
        if (runs.some(function (x) { return x.status !== 'completed'; })) return di('⏳ Se está publicando. No vuelvas a publicar; espera.');
        var u = runs[0], cuando = new Date(u.updated_at).toLocaleString('es-MX');
        di((u.conclusion === 'success' ? '✅ Lo último que salió al blog fue' : '❌ La última publicación falló') + ' (' + cuando + '). Si guardaste después y no ves el cambio, avísame.');
      })
      .catch(function () { di('No pude consultar. Espera un minuto antes de reintentar.'); });
  });

  // Aviso al servidor local de que la pagina sigue abierta
  setInterval(function () { fetch('/ping', { cache: 'no-store' }).catch(function () {}); }, 20000);
})();
