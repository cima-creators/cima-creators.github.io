/* v4 (18/12): misma animación, más rápida y anticipada: aparece antes de llegar a pantalla (25%), dura ~0,45 s, sube 14px, escalonado 40 ms. */
/* v2 (15/12, Nacho: reseñas «lentejas» al pasar el mouse → hover rápido sin el retraso de la entrada + toque en celu;
   testimonios y regalos se mueven más; curva «Tu energía durante el día» animada con el scroll, sin sumar scroll).
   Pulso · movimiento de la landing (15/12/2026, prueba para Nacho, calcado del ritmo de la landing de referencia).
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
    '.reveal{transform:translateY(14px);transition:opacity .45s '+EASE+',transform .45s '+EASE+'}',
    '.reveal.vis{transform:none}',
    '.mo-hijo{opacity:0;transform:translateY(12px);transition:opacity .4s '+EASE+',transform .4s '+EASE+'}',
    '.vis .mo-hijo,.mo-hijo.vis{opacity:1;transform:none}',
    '.rf-card,.vt-media{overflow:hidden}',
    '.mo-zoom{transform:scale(1.04);transition:transform .7s '+EASE+'}',
    '.vis .mo-zoom{transform:none}',
    /* 5 · tarjetas que flotan */
    '.mo-listo{transition:transform .32s '+EASE+',box-shadow .32s '+EASE+',opacity .6s!important;transition-delay:0s!important}',
    '.b-card,.ing{transition:transform .32s '+EASE+',box-shadow .32s '+EASE+',opacity .45s '+EASE+'}',
    '@media (hover:hover){',
    '  .b-card:hover,.ing:hover{transform:translateY(-8px) rotate(1.5deg);box-shadow:0 26px 40px -28px rgba(53,38,27,.45)}',
    '  .b-card:nth-child(even):hover{transform:translateY(-8px) rotate(-1.5deg)}',
    '  .rf-card.mo-listo:hover{transform:translateY(-10px) rotate(-1.5deg);box-shadow:0 28px 44px -28px rgba(53,38,27,.5)}',
    '  .vt-card.mo-listo:hover{transform:translateY(-14px) rotate(-2deg);box-shadow:0 30px 46px -26px rgba(53,38,27,.55)}',
    '  .kit-card.mo-listo:hover{transform:translateY(-14px) rotate(2.5deg);box-shadow:0 30px 46px -26px rgba(53,38,27,.5)}',
    '  .kit-card.mo-listo:nth-child(even):hover{transform:translateY(-14px) rotate(-2.5deg)}',
    '}',
    '@keyframes moFlota{0%{transform:translateY(0)}45%{transform:translateY(-12px) rotate(1.2deg)}100%{transform:translateY(0)}}',
    '@keyframes moToque{0%{transform:translateY(0)}40%{transform:translateY(-10px) rotate(-1.5deg)}100%{transform:translateY(0)}}',
    '@media (hover:none){.mo-flota{animation:moFlota 1s '+EASE+' both}.mo-toque{animation:moToque .5s '+EASE+' both}}',
    /* selector: el pack elegido con borde cobre, «charco» de luz cálida abajo y fondo más claro (pedido de Nacho, calco de la referencia) */
    '.pk-list.v2 .pk{transition:border-color .3s,box-shadow .45s '+EASE+',background .3s,transform .3s '+EASE+'}',
    '.pk-list.v2 .pk.on{border-color:var(--cobre,#b4633a)!important;background:#fffaf3!important;box-shadow:0 34px 60px -30px rgba(180,99,58,.75),0 0 0 4px rgba(180,99,58,.06)!important;transform:translateY(-2px)}',
    '.pk-list.v2 .pk.on .pk-radio{border-color:var(--cobre,#b4633a)!important}.pk-list.v2 .pk.on .pk-radio::after{background:var(--cobre,#b4633a)!important}',
    '@media (hover:hover){.pk-list.v2 .pk:not(.on):hover{transform:translateY(-2px);box-shadow:0 18px 34px -26px rgba(180,99,58,.55)}}',
    /* ritmo de fondos (Nacho: «de clarito a cremita, más oscuro, más marrón»): cada sección se monta sobre la anterior con esquinas redondeadas */
    '#resenas~section.section:not(#kit),#portaza{position:relative;border-top:0!important;border-radius:36px 36px 0 0;margin-top:-36px}',
    '#testimonios{background:#35261b;color:#f8f4ee;z-index:1}',
    '#testimonios .eyebrow{color:#e3cbb0}#testimonios .heading,#testimonios h2{color:#f8f4ee}#testimonios .heading .tono{color:#e08a5c}#testimonios .section-head p,#testimonios .copy{color:#d8cabb}',
    '#testimonios .vt-card,#testimonios .vt-card p,#testimonios .vt-card .vt-quote,#testimonios .vt-card b,#testimonios .vt-who{color:#35261b!important}',
    /* calco del ritmo de IM8: oscuro cada 2 secciones, claras alternando crema / blanco, una de acento (su rosado = nuestro latte);
       en lo claro las tarjetas van al revés del fondo (blancas sobre crema, crema sobre blanco) */
    '#resenas{background:#f8f4ee}#resenas .rf-card{background:#fffdfa}',
    '#beneficios{background:#fffdfa;z-index:2}#beneficios .b-card{background:#f8efe3}',
    '#diferencia{z-index:3}',
    '#formula{background-color:#f8f4ee;z-index:4}#formula .ing{background:#fffdfa}',
    '#preparar{background:#fffdfa;z-index:5}',
    '#experta{background:#efe0cf;z-index:6}',
    '#comparar{background:#fffdfa;z-index:7}',
    '#portaza{z-index:8;overflow:hidden}#kit{background:#f8f4ee!important;position:relative;z-index:9}#faq{background:#fffdfa;z-index:10}',
    /* sin palabras solas en un renglón (regla de Nacho) */
    'h1,h2,h3,.heading,.copy,.vt-quote,.rf-card p,.b-card p,.step p,.ing p,.faq p,.answer{text-wrap:pretty}',
    'h1,h2,.heading{text-wrap:balance}',
    /* curva de energía */
    '.mo-curva-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:6px}',
    '.mo-reloj{text-align:right;line-height:.9}',
    '.mo-reloj b{display:block;font:700 clamp(40px,5vw,60px)/.9 var(--f-titulo,Georgia,serif);letter-spacing:-.03em;color:transparent;-webkit-text-stroke:1.2px rgba(246,236,221,.6);font-variant-numeric:tabular-nums}',
    '.mo-reloj small{display:block;font:700 10.5px var(--f-texto,system-ui);letter-spacing:.16em;text-transform:uppercase;color:#e08a5c;margin-top:8px}',
    '#moGraf{display:block;width:100%;height:250px}',
    '@media (min-width:901px){#diferencia .pair>.reveal:last-child{position:sticky;top:96px}#moGraf{height:300px}}',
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


  /* «Tu energía durante el día»: el SVG fijo pasa a un canvas que dibuja el día con el scroll (calco de la landing de referencia).
     PC: la tarjeta queda pegada mientras pasan los 4 hitos (scroll extra: cero). Celu: se dibuja mientras la tarjeta entra en pantalla. */
  function curva(){
    var svg = document.querySelector('#diferencia svg[aria-label]'); if (!svg) return;
    var card = svg.parentNode, steps = document.querySelector('#diferencia .steps');
    var tit = card.firstElementChild;
    var top = document.createElement('div'); top.className = 'mo-curva-top';
    card.insertBefore(top, tit); top.appendChild(tit); tit.style.marginTop = '6px';
    var rl = document.createElement('div'); rl.className = 'mo-reloj'; rl.setAttribute('aria-hidden','true');
    rl.innerHTML = '<b>07:00</b><small>Primera taza</small>'; top.appendChild(rl);
    var cv = document.createElement('canvas'); cv.id = 'moGraf'; cv.setAttribute('role','img'); cv.setAttribute('aria-label','Curva ilustrativa de energía');
    svg.style.display = 'none'; card.insertBefore(cv, svg);
    var g = cv.getContext('2d'), p = 0, pS = 0, corre = false;
    var clamp = function(v){ return Math.max(0, Math.min(1, v)); };
    var paso = function(a, b, v){ var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
    var gauss = function(t, c, s){ return Math.exp(-Math.pow((t - c) / s, 2)); };
    function comun(t){ return 0.10 + 0.86 * (t < 0.2 ? gauss(t, 0.2, 0.1) : gauss(t, 0.2, 0.19)) + 0.30 * gauss(t, 0.72, 0.045) + 0.2 * gauss(t, 0.88, 0.04); }
    function pulso(t){ return 0.10 + 0.62 * paso(0, 0.26, t) - 0.1 * paso(0.78, 1, t); }
    var MOM = [[0,'Primera taza'],[0.17,'Arranca la mañana'],[0.42,'Mediodía'],[0.6,'La hora del bajón'],[0.8,'Seguís de corrido'],[0.95,'Llegás con pilas']];
    var TXT = getComputedStyle(document.body).fontFamily, TIT = getComputedStyle(document.querySelector('#diferencia h2')).fontFamily;
    function dibujar(k){
      var d = Math.min(devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
      if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
      var chico = W < 420, ml = 4, mr = chico ? 8 : 14, mt = chico ? 22 : 30, mb = 28, w = W - ml - mr, h = H - mt - mb;
      var X = function(t){ return ml + t * w; }, Y = function(e){ return mt + (1 - e) * h; };
      g.font = '600 ' + (chico ? 11 : 12) + 'px ' + TXT; g.textBaseline = 'alphabetic';
      for (var hh = 7; hh <= 19; hh += 4) { var t = (hh - 7) / 12; g.fillStyle = 'rgba(246,236,221,.07)'; g.fillRect(X(t), mt, 1, h);
        g.fillStyle = t <= k + 0.01 ? 'rgba(246,236,221,.75)' : 'rgba(246,236,221,.3)'; g.textAlign = hh === 7 ? 'left' : hh === 19 ? 'right' : 'center'; g.fillText(hh + ' h', X(t), H - 8); }
      g.fillStyle = 'rgba(246,236,221,.2)'; g.fillRect(ml, Y(0), w, 1);
      function traza(f, hasta){ g.beginPath(); for (var t = 0; t <= hasta + 0.0001; t += 0.004) { var x = X(t), y = Y(f(t)); t === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } }
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.setLineDash([2, 8]); g.lineWidth = chico ? 3 : 3.5; g.strokeStyle = 'rgba(194,180,166,.75)'; traza(comun, k); g.stroke(); g.setLineDash([]);
      traza(pulso, k); g.lineTo(X(k), Y(0)); g.lineTo(X(0), Y(0)); g.closePath();
      var gr = g.createLinearGradient(0, mt, 0, Y(0)); gr.addColorStop(0, 'rgba(201,119,63,.34)'); gr.addColorStop(1, 'rgba(201,119,63,0)'); g.fillStyle = gr; g.fill();
      g.shadowColor = 'rgba(224,138,92,.85)'; g.shadowBlur = 18; g.lineWidth = chico ? 4.5 : 5.5; g.strokeStyle = '#d9834c'; traza(pulso, k); g.stroke(); g.shadowBlur = 0;
      var xc = X(k), yc = Y(comun(k)), yp = Y(pulso(k));
      g.fillStyle = '#c2b4a6'; g.beginPath(); g.arc(xc, yc, chico ? 4.5 : 6, 0, 7); g.fill();
      g.fillStyle = 'rgba(224,138,92,.25)'; g.beginPath(); g.arc(xc, yp, chico ? 12 : 16, 0, 7); g.fill();
      g.fillStyle = '#FFFAF2'; g.beginPath(); g.arc(xc, yp, chico ? 5.5 : 7, 0, 7); g.fill();
      g.font = '700 ' + (chico ? 12 : 14) + 'px ' + TXT;
      var der = k > 0.72; g.textAlign = der ? 'right' : 'left'; var dx = der ? -14 : 14;
      if (k > 0.05) { g.fillStyle = '#e08a5c'; g.fillText('Con Pulso', xc + dx, yp - ((der || Math.abs(yp - yc) < 26) ? (der ? 22 : 16) : -5));
        g.fillStyle = 'rgba(194,180,166,.95)'; g.fillText('Café común', xc + dx, yc + (yc > yp ? 18 : -12)); }
      if (k > 0.56) { g.globalAlpha = paso(0.56, 0.64, k); g.textAlign = 'center'; g.font = 'italic 600 ' + (chico ? 15 : 20) + 'px ' + TIT; g.fillStyle = '#c2b4a6'; g.fillText('el bajón', X(0.59), Y(0.1) - (chico ? 9 : 14)); g.globalAlpha = 1; }
      if (k > 0.7 && !chico) { g.globalAlpha = paso(0.7, 0.76, k); g.font = '600 11px ' + TXT; g.fillStyle = 'rgba(194,180,166,.85)'; g.textAlign = 'center';
        g.fillText('2.º café', X(0.72), Y(comun(0.72)) - 10); if (k > 0.87) g.fillText('3.º café', X(0.88), Y(comun(0.88)) - 10); g.globalAlpha = 1; }
      // dos tacitas de Pulso sobre la curva: 9 h y 13:30 h (Nacho 15/12); aparecen cuando el día llega a esa hora
      [[ (9 - 7) / 12, '9 h' ], [ (13.5 - 7) / 12, '13:30' ]].forEach(function(tz){
        var t0 = tz[0]; if (k < t0 - 0.01) return;
        var al = paso(t0 - 0.01, t0 + 0.05, k), cx = X(t0), cy = Y(pulso(t0)) - (chico ? 30 : 38), u = chico ? 0.8 : 1;
        g.save(); g.globalAlpha = al; g.translate(cx, cy + (1 - al) * 8); g.scale(u, u);
        g.fillStyle = 'rgba(36,26,18,.85)'; g.beginPath(); g.arc(0, 2, 19, 0, 7); g.fill();
        g.strokeStyle = '#e08a5c'; g.lineWidth = 1.5; g.stroke();
        g.fillStyle = '#FFFAF2'; g.beginPath(); g.moveTo(-8, -3); g.lineTo(8, -3); g.lineTo(6.5, 8); g.quadraticCurveTo(0, 11, -6.5, 8); g.closePath(); g.fill();
        g.strokeStyle = '#FFFAF2'; g.lineWidth = 2; g.beginPath(); g.arc(9.5, 1.5, 3.4, -1.3, 1.3); g.stroke();
        g.strokeStyle = 'rgba(255,250,242,.7)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-2.5, -6); g.quadraticCurveTo(-5, -9, -2.5, -12); g.moveTo(2.5, -6); g.quadraticCurveTo(0, -9, 2.5, -12); g.stroke();
        g.restore();
        g.globalAlpha = al; g.setLineDash([2, 4]); g.strokeStyle = 'rgba(224,138,92,.55)'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(cx, cy + 19 * u + 2); g.lineTo(cx, Y(pulso(t0)) - 8); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      });
      var min = Math.round((7 * 60 + k * 12 * 60) / 5) * 5, hh2 = Math.floor(min / 60), mm = min % 60;
      rl.firstChild.textContent = (hh2 < 10 ? '0' : '') + hh2 + ':' + (mm < 10 ? '0' : '') + mm;
      var m = MOM[0][1]; MOM.forEach(function(x){ if (k >= x[0]) m = x[1]; }); rl.lastChild.textContent = m;
    }
    function leer(){
      if (innerWidth > 900 && steps) { var r = steps.getBoundingClientRect(); p = clamp((innerHeight * 0.6 - r.top) / Math.max(1, r.height - innerHeight * 0.25)); }
      else { var c = card.getBoundingClientRect(); p = clamp((innerHeight * 0.95 - c.top) / (c.height * 0.9)); }
      if (!corre) { corre = true; requestAnimationFrame(bucle); }
    }
    function bucle(){ pS += (p - pS) * 0.14; if (Math.abs(p - pS) < 0.0005) pS = p; dibujar(pS); if (pS !== p) requestAnimationFrame(bucle); else corre = false; }
    addEventListener('scroll', leer, {passive:true}); addEventListener('resize', function(){ dibujar(pS); leer(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ dibujar(pS); });
    leer(); dibujar(0);
  }

  // y para los navegadores que no hacen text-wrap:pretty: une las 2 últimas palabras de cada título y párrafo con un espacio duro
  function sinViudas(){
    [].forEach.call(document.querySelectorAll('h1,h2,h3,.heading,.copy,p,figcaption,.vt-quote,li'), function(el){
      if (el.closest('script,style,svg,.mo-reloj') || el.dataset.moViuda === el.textContent) return;
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, ult = null;
      while ((n = w.nextNode())) if (/\S/.test(n.nodeValue)) ult = n;
      if (!ult) return;
      var t = ult.nodeValue, m = t.match(/^([\s\S]*\S)\s+(\S+\s*)$/);
      if (m && m[2].replace(/\s/g,'').length < 16) ult.nodeValue = m[1] + ' ' + m[2];
      el.dataset.moViuda = el.textContent;
    });
  }
  function listo(fn){ if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  listo(function(){
    // escalonado: hijos de las filas que aparecen juntas
    [['.rf-grid','.rf-card'],['.vt-scroll','.vt-card'],['.kit-grid','.kit-card']].forEach(function(p){
      [].forEach.call(document.querySelectorAll(p[0]), function(fila){
        [].forEach.call(fila.querySelectorAll(p[1]), function(h, i){
          h.classList.add('mo-hijo'); h.style.transitionDelay = Math.min(i, 3) * 40 + 'ms';
        });
      });
    });
    // tarjetas sueltas que son .reveal una por una: retraso según el lugar en su fila
    ['.b-card.reveal','.step.reveal','.ing.reveal'].forEach(function(sel){
      var vistos = new Map();
      [].forEach.call(document.querySelectorAll(sel), function(el){
        var n = vistos.get(el.parentNode) || 0; vistos.set(el.parentNode, n + 1);
        el.style.transitionDelay = Math.min(n % 3, 2) * 40 + 'ms';
      });
    });
    // zoom de fotos
    [].forEach.call(document.querySelectorAll('.rf-foto,.vt-media img'), function(im){ im.classList.add('mo-zoom'); });
    // las cosas sueltas (sin .reveal arriba) se marcan solas al entrar
    var ob = new IntersectionObserver(function(es){ es.forEach(function(e){
      if (!e.isIntersecting) return; var t = e.target;
      t.classList.add('vis');
      setTimeout(function(){ t.classList.add('mo-listo'); }, 450 + (parseInt(t.style.transitionDelay) || 0));
      if (matchMedia('(hover:none)').matches && t.matches('.kit-card,.rf-card,.vt-card,.b-card')) {
        setTimeout(function(){ t.classList.add('mo-flota'); }, 380 + (parseInt(t.style.transitionDelay) || 0));
        t.addEventListener('animationend', function(){ t.classList.remove('mo-flota'); }, {once:true});
      }
      ob.unobserve(t);
    }); }, {rootMargin:'0px 0px 25% 0px'});
    // v4 (18/12, Nacho: «lo de abajo está súper lento»): las .reveal se activan antes de entrar en pantalla, no al 5% adentro
    var obR = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('vis'); obR.unobserve(e.target); } }); }, {rootMargin:'0px 0px 25% 0px'});
    [].forEach.call(document.querySelectorAll('.reveal:not(.vis)'), function(el){ obR.observe(el); });
    [].forEach.call(document.querySelectorAll('.mo-hijo,.b-card'), function(el){ ob.observe(el); });
    [].forEach.call(document.querySelectorAll('.mo-hijo'), function(el){ if (el.closest('.vis')) setTimeout(function(){ el.classList.add('mo-listo'); }, 600); });

    // celu: un toque en la tarjeta la hace saltar un poquito
    if (matchMedia('(hover:none)').matches) document.addEventListener('touchstart', function(e){
      var c = e.target.closest && e.target.closest('.rf-card,.vt-card,.kit-card,.b-card,.ing'); if (!c) return;
      c.classList.remove('mo-toque','mo-flota'); void c.offsetWidth; c.classList.add('mo-toque');
      c.addEventListener('animationend', function(){ c.classList.remove('mo-toque'); }, {once:true});
    }, {passive:true});
    curva();
    sinViudas(); setTimeout(sinViudas, 1500); setTimeout(sinViudas, 4000);
    [].forEach.call(document.querySelectorAll('.pk'), function(p){ p.addEventListener('click', function(){ setTimeout(sinViudas, 60); }); });
    // ingredientes: Reishi antes que Inulina (Nacho 15/12), salvo en la landing de panza, donde la fibra va primero
    (function(){ var g = document.querySelector('#formula .ing-grid'); if (!g || window.PULSO_D === 'panza') return;
      var cards = [].slice.call(g.querySelectorAll('.ing')), ino = cards.filter(function(c){ return /Inulina/.test(c.textContent); })[0],
          rei = cards.filter(function(c){ return /Reishi/.test(c.textContent); })[0];
      if (ino && rei && cards.indexOf(rei) > cards.indexOf(ino)) g.insertBefore(rei, ino); })();
    setInterval(function(){ [].forEach.call(document.querySelectorAll('.mo-hijo:not(.vis),.reveal:not(.vis)'), function(el){
      var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0 && !el.closest('.vis')) el.classList.add('vis'); }); }, 1200);
    // la sección de abajo se monta 36px: la de arriba suma ese aire para no tapar su botón
    [].forEach.call(document.querySelectorAll('section'), function(sec){
      var sig = sec.nextElementSibling; while (sig && sig.tagName !== 'SECTION') sig = sig.nextElementSibling;
      if (sig && parseFloat(getComputedStyle(sig).marginTop) < 0) sec.style.paddingBottom = (parseFloat(getComputedStyle(sec).paddingBottom) + 36) + 'px';
    });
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
