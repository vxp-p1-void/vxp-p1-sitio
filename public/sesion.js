// La llave vive solo en esta pestaña: al cerrarla desaparece, y a las 2 horas se sale sola.
(function () {
  var llave = sessionStorage.getItem('vxp_llave'), exp = Number(sessionStorage.getItem('vxp_exp') || 0) * 1000;
  if (!llave || Date.now() > exp) { location.replace('/salir'); return; }
  var pon = function () { localStorage.setItem('sveltia-cms.user', JSON.stringify({ backendName: 'github', token: llave })); };
  pon();
  addEventListener('pageshow', pon);
  addEventListener('pagehide', function () { localStorage.removeItem('sveltia-cms.user'); });
  setTimeout(function () { location.replace('/salir'); }, exp - Date.now());
  addEventListener('DOMContentLoaded', function () {
    var a = document.createElement('button');       // boton, para que el editor no lo atrape como enlace propio
    a.type = 'button'; a.textContent = 'Salir'; a.id = 'vxp-salir';
    a.addEventListener('click', function () { location.assign('/salir'); });
    document.body.appendChild(a);
  });
})();
