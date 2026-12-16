/* Pulso · movimiento de la landing (15/12/2026, prueba para Nacho, calcado del ritmo de la landing de referencia).
   1) Aparición: sube más (34px), dura casi 1 s y aterriza suave; las tarjetas de una misma fila entran escalonadas;
      las fotos de reseñas y testimonios entran con un zoom que se acomoda.
   5) Detalles: tarjetas que flotan al pasar el mouse (en celu, un saltito una sola vez al aparecer), botones que suben
      con flechita que avanza, números del ritual que cuentan, $4.000+ hueco y tachado.
   Nada cambia de lugar. ?motion=0 lo apaga (para comparar). Respeta «reducir movimiento». */
(function(){
  if (/[?&]motion=0/.test(location.search)) return;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var css = document.createElement('style');
  css.id = 'pulsoMotion';
  css.textContent = quieto ? '' : [
    /* 1 · aparición */
    '.reveal{transform:translateY(34px);transition:opacity .9s '+EASE+',transform .9s '+EASE+'}',
    '.reveal.vis{transform:none}',
    '.mo-hijo{opacity:0;transform:translateY(26px);transition:opacity .8s '+EASE+',transform .8s '+EASE+'}',
    '.vis .mo-hijo,.mo-hijo.vis{opacity:1;transform:none}',
    '.rf-card,.vt-media{overflow:hidden}',
    '.mo-zoom{transform:scale(1.1);transition:transform 1.4s '+EASE+'}',
    '.vis .mo-zoom{transform:none}',
    /* 5 · tarjetas que flotan */
    '.rf-card,.vt-card,.kit-card,.b-card,.ing{transition:transform .5s '+EASE+',box-shadow .5s '+EASE+',opacity .8s '+EASE+'}',
    '@media (hover:hover){',
    '  .kit-card:hover,.b-card:hover,.ing:hover{transform:translateY(-8px) rotate(1.5deg);box-shadow:0 26px 40px -28px rgba(53,38,27,.45)}',
    '  .rf-card:hover,.vt-card:hover{transform:translateY(-8px) rotate(-1deg);box-shadow:0 26px 40px -28px rgba(53,38,27,.45)}',
    '  .kit-card:nth-child(even):hover,.b-card:nth-child(even):hover{transform:translateY(-8px) rotate(-1.5deg)}',
    '}',
    '@keyframes moFlota{0%{transform:translateY(0)}45%{transform:translateY(-8px) rotate(.8deg)}100%{transform:translateY(0)}}',
    '@media (hover:none){.mo-flota{animation:moFlota 1.1s '+EASE+' both}}',
    '.kit-grid,.vt-scroll{padding-top:12px!important;margin-top:-12px!important}',
    /* 5 · botones */
    '.cta-big,#ctaPack{transition:transform .25s,box-shadow .25s,background .2s!important}',
    '@media (hover:hover){.cta-big:hover,#ctaPack:hover{transform:translateY(-2px);box-shadow:0 14px 28px -14px rgba(180,99,58,.8)}}',
    '.mo-flecha{display:inline-block;margin-left:8px;transition:transform .25s}',
    '@media (hover:hover){.cta-big:hover .mo-flecha,#ctaPack:hover .mo-flecha{transform:translateX(5px)}}',
    /* 5 · números del ritual */
    '.banda-nums .valor{font-variant-numeric:tabular-nums}',
    '.banda-nums > div:nth-child(2) .valor{color:transparent!important;-webkit-text-stroke:1.2px var(--latte,#e3cbb0);text-decoration:line-through;text-decoration-color:var(--cobre,#b4633a);text-decoration-thickness:3px}'
  ].join('\n');
  document.head.appendChild(css);
  if (quieto) return;

  function listo(fn){ if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  listo(function(){
    // escalonado: hijos de las filas que aparecen juntas
    [['.rf-grid','.rf-card'],['.vt-scroll','.vt-card'],['.kit-grid','.kit-card']].forEach(function(p){
      [].forEach.call(document.querySelectorAll(p[0]), function(fila){
        [].forEach.call(fila.querySelectorAll(p[1]), function(h, i){
          h.classList.add('mo-hijo'); h.style.transitionDelay = Math.min(i, 5) * 80 + 'ms';
        });
      });
    });
    // tarjetas sueltas que son .reveal una por una: retraso según el lugar en su fila
    ['.b-card.reveal','.step.reveal','.ing.reveal'].forEach(function(sel){
      var vistos = new Map();
      [].forEach.call(document.querySelectorAll(sel), function(el){
        var n = vistos.get(el.parentNode) || 0; vistos.set(el.parentNode, n + 1);
        el.style.transitionDelay = Math.min(n % 3, 2) * 90 + 'ms';
      });
    });
    // zoom de fotos
    [].forEach.call(document.querySelectorAll('.rf-foto,.vt-media img'), function(im){ im.classList.add('mo-zoom'); });
    // las cosas sueltas (sin .reveal arriba) se marcan solas al entrar
    var ob = new IntersectionObserver(function(es){ es.forEach(function(e){
      if (!e.isIntersecting) return; var t = e.target;
      t.classList.add('vis');
      if (matchMedia('(hover:none)').matches && t.matches('.kit-card,.rf-card,.vt-card,.b-card')) {
        setTimeout(function(){ t.classList.add('mo-flota'); }, 700 + (parseInt(t.style.transitionDelay) || 0));
        t.addEventListener('animationend', function(){ t.classList.remove('mo-flota'); }, {once:true});
      }
      ob.unobserve(t);
    }); }, {rootMargin:'0px 0px -12% 0px'});
    [].forEach.call(document.querySelectorAll('.mo-hijo,.b-card'), function(el){ ob.observe(el); });

    // flechita en los botones (sin tocar el texto)
    function flecha(b){ if (!b || b.querySelector('.mo-flecha') || /→/.test(b.textContent)) return;
      var s = document.createElement('span'); s.className = 'mo-flecha'; s.setAttribute('aria-hidden','true'); s.textContent = '→'; b.appendChild(s); }
    [].forEach.call(document.querySelectorAll('.cta-big'), flecha);
    // el botón de compra lo reescriben otros scripts: se la vuelvo a poner
    var cta = document.getElementById('ctaPack');
    if (cta) { flecha(cta); new MutationObserver(function(){ flecha(cta); }).observe(cta, {childList:true}); }

    // números que cuentan (una vez, al entrar)
    var plata = function(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    [].forEach.call(document.querySelectorAll('.banda-nums .valor'), function(v){
      var m = v.textContent.trim().match(/^(\$?)([\d.]+)(\D*)$/); if (!m || /\+/.test(m[3])) return;
      var fin = +m[2].replace(/\./g, ''), pre = m[1], pos = m[3], fin0 = v.textContent;
      v.textContent = pre + '0' + pos;
      var o2 = new IntersectionObserver(function(es){ if (!es[0].isIntersecting) return; o2.disconnect();
        var t0 = null; (function tic(t){ if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1400);
          v.textContent = pre + plata(Math.round(fin * (1 - Math.pow(1 - k, 3)))) + pos;
          if (k < 1) requestAnimationFrame(tic); else v.textContent = fin0; })(performance.now());
        requestAnimationFrame(function(){}); }, {threshold:.6});
      o2.observe(v);
    });
  });
})();
