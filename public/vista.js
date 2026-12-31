// Vista previa con el diseno real del blog
(function () {
  var h = window.h, C = window.CMS;
  if (!h || !C) return;
  var base = new URL('vista/', location.href).href;
  C.registerPreviewStyle(base + 'sitio.css');
  C.registerPreviewStyle(base + 'extra.css');
  var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  var MARCAS = ['spotify','youtube','instagram','x','discord','substack','kofi','steam'];
  function logo(m) { return h('img', { src: base + 'logos/' + m + '.png', className: 'vxp-logo', alt: '' }); }
  function fecha(t) { var p = String(t || '').slice(0, 10).split('-'); return p.length === 3 ? Number(p[2]) + ' de ' + MESES[p[1] - 1] + ', ' + p[0] : ''; }

  function varios(v) { v = v && v.toJS ? v.toJS() : v; return [].concat(v || []).filter(Boolean); }
  function etiquetas(d) {
    return varios(d('tipo')).concat(varios(d('etiqueta'))).map(function (n) { return h('span', { key: n, className: 'tag' }, n); });
  }

  C.registerPreviewTemplate('entradas', function (props) {
    var d = function (n) { return props.entry.getIn(['data', n]); };
    var img = d('imagen') && props.getAsset(d('imagen'));
    var botones = [];
    function boton(k, marca, icono, texto) { if (d(k)) botones.push(h('span', { key: k, className: 'vxp-btn' }, marca ? logo(marca) : icono, ' ', texto)); }
    boton('youtube', 'youtube', '', 'Verlo en YouTube');
    boton('pdf', null, '📄', 'Leer en PDF');
    boton('spotify', 'spotify', '', 'Escuchar en Spotify');
    boton('steam', 'steam', '', 'Ver en Steam');
    return h('div', {},
      h('div', { className: 'vxp-guia' }, 'Así se ve en la portada'),
      h('article', { className: 'post-preview' },
        h('h2', { className: 'post-title' }, h('a', {}, d('titulo_lista') || d('title') || 'Título')),
        h('div', { className: 'post-date' }, fecha(d('date')), etiquetas(d)),
        h('p', {}, d('resumen') || '')),
      h('div', { className: 'vxp-guia' }, 'Así se ve la publicación'),
      h('article', {},
        h('h1', {}, d('title') || 'Título'),
        h('div', { className: 'date' }, fecha(d('date')), etiquetas(d)),
        d('youtube') ? h('div', { className: 'yt' }, h('span', { className: 'yt-play' }, h('span', { className: 'yt-icon' }, '▶'), h('span', {}, 'Reproducir'))) : null,
        img ? h('img', { src: String(img), className: 'article-image', alt: '' }) : null,
        h('div', { className: 'vxp-cuerpo' }, props.widgetFor('body')),
        botones.length ? h('div', { className: 'vxp-botones' }, botones) : null));
  });

  C.registerPreviewTemplate('enlaces', function (props) {
    var lista = props.entry.getIn(['data', 'enlaces']);
    lista = lista && lista.toJS ? lista.toJS() : (lista || []);
    return h('main', { className: 'links vxp-anima' },
      h('img', { src: base + 'vxp.png', className: 'site-logo', alt: '' }),
      h('h1', { style: { margin: '10px 0 0' } }, 'VXP'),
      h('p', { className: 'subtitle' }, 'Bitácora de reseñas, música propia y ficción.'),
      lista.filter(function (x) { return x && x.visible !== false; }).map(function (x, i) {
        return h('a', { key: i, className: 'link-btn' + (x.destacado ? ' featured' : '') },
          i ? null : [[-3, -12], [97, -8], [35, 88], [98, 66]].map(function (p, n) { return h('span', { key: 'c' + n, className: 'vxp-chispa', style: { left: p[0] + '%', top: p[1] + '%', animationDelay: n * 0.4 + 's' } }, '✦'); }),
          MARCAS.indexOf(x.icono) >= 0 ? logo(x.icono) : null, x.titulo || '', x.nota ? h('small', {}, x.nota) : null);
      }));
  });
})();
