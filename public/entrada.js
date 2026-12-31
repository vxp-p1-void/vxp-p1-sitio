(function () {
  try { localStorage.removeItem('sveltia-cms.user'); sessionStorage.clear(); } catch (e) {}
  var f = document.getElementById('f'), aviso = document.getElementById('aviso');
  var $ = function (i) { return document.getElementById(i); };
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var llave = $('llave').value.trim();
    aviso.textContent = 'Revisando…';
    fetch('/entrar', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clave: $('clave').value, codigo: $('codigo').value, llave: llave }) })
      .then(function (r) { return r.json().then(function (d) {
        if (!r.ok) { aviso.textContent = d.error || 'No se pudo entrar'; $('codigo').value = ''; return; }
        sessionStorage.setItem('vxp_llave', llave);
        sessionStorage.setItem('vxp_exp', String(d.exp));
        location.replace('/');
      }); })
      .catch(function () { aviso.textContent = 'No hay conexión'; });
  });
})();
