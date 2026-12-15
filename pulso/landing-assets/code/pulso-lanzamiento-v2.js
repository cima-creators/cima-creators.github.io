/* Pulso · prelanzamiento (15/12/2026, pedido de Nacho): la landing se ve, pero las compras quedan con candado
   hasta el 27/12. Todo botón de compra abre «Registrate y te guardamos un descuento especial de lanzamiento».
   El 27/12 a las 00:00 (Argentina) se abre sola: este archivo deja de hacer nada. */
(function(){
  var ABRE = Date.parse('2026-12-27T00:00:00-03:00');
  if (Date.now() >= ABRE && !/[?&]candado=1/.test(location.search)) return;
  var css = document.createElement('style');
  css.textContent =
    '.lz-bar{position:relative;z-index:50;background:#35261B;color:#F8F4EE;text-align:center;font:600 13px/1.35 var(--f-texto,system-ui);padding:9px 14px;cursor:pointer}' +
    '.lz-bar b{color:#E3CBB0}' +
    '.lz-fondo{position:fixed;inset:0;background:rgba(30,20,12,.55);z-index:2147483600;display:none;align-items:center;justify-content:center;padding:16px}' +
    '.lz-fondo.on{display:flex}' +
    '.lz-box{background:#F8F4EE;color:#35261B;border-radius:18px;max-width:420px;width:100%;padding:28px 22px 22px;position:relative;box-shadow:0 20px 60px rgba(0,0,0,.35);text-align:center}' +
    '.lz-x{position:absolute;top:10px;right:12px;background:none;border:0;font-size:26px;line-height:1;color:#35261B;cursor:pointer}' +
    '.lz-chip{display:inline-block;background:#B4633A;color:#fff;font:600 11px var(--f-texto,system-ui);letter-spacing:.08em;text-transform:uppercase;padding:5px 11px;border-radius:999px}' +
    '.lz-tit{font-family:var(--f-titulo,Georgia,serif);font-size:28px;line-height:1.1;margin:14px 0 8px}' +
    '.lz-tit em{font-style:normal;color:#B4633A}' +
    '.lz-p{font-size:14.5px;line-height:1.45;margin:0 0 16px;color:#5a4636}' +
    '.lz-box input{width:100%;box-sizing:border-box;border:1.5px solid #d9c6b2;background:#fff;border-radius:12px;padding:13px 14px;font-size:16px;margin:0 0 10px;color:#35261B}' +
    '.lz-box input:focus{outline:none;border-color:#B4633A}' +
    '.lz-ok{width:100%;border:0;border-radius:999px;background:#35261B;color:#fff;font:700 15px var(--f-texto,system-ui);padding:15px;cursor:pointer;margin-top:4px}' +
    '.lz-chico{font-size:12px;color:#8a7360;margin:10px 0 0}' +
    '.lz-err{color:#b3261e;font-size:13px;margin:0 0 8px;min-height:1em}' +
    '#ctaPack.lz-lock{background:#35261B!important}';
  document.head.appendChild(css);

  function mail(){ try{ return localStorage.getItem('pulso_mail')||''; }catch(e){ return ''; } }
  function tel(){ try{ return localStorage.getItem('pulso_tel')||''; }catch(e){ return ''; } }

  var f = document.createElement('div');
  f.className = 'lz-fondo'; f.setAttribute('role','dialog'); f.setAttribute('aria-modal','true'); f.setAttribute('aria-labelledby','lzTit');
  f.innerHTML =
    '<div class="lz-box"><button class="lz-x" type="button" aria-label="Cerrar">×</button>' +
    '<span class="lz-chip">🔒 Lanzamiento 27/12</span>' +
    '<p class="lz-tit" id="lzTit">Todavía no abrimos.<br><em>Registrate y te guardamos un descuento.</em></p>' +
    '<p class="lz-p" id="lzTxt">El 27 de diciembre abre Pulso. Dejá tu mail y te mandamos un descuento especial de lanzamiento antes que a nadie.</p>' +
    '<form id="lzForm" novalidate><input id="lzMail" name="email" type="email" inputmode="email" autocomplete="email" placeholder="Tu mail" required>' +
    '<input id="lzTel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="Tu WhatsApp (opcional)">' +
    '<p class="lz-err" id="lzErr" aria-live="polite"></p>' +
    '<button class="lz-ok" type="submit">Quiero mi descuento de lanzamiento</button></form>' +
    '<p class="lz-chico" id="lzChico">Sin spam. Solo te escribimos para el lanzamiento.</p></div>';
  document.body.appendChild(f);
  var $ = function(i){ return document.getElementById(i); };
  var previo = null;

  function abrir(){
    previo = document.activeElement;
    if (mail()) $('lzMail').value = mail(); if (tel()) $('lzTel').value = tel();
    f.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    try{ if (window.cerrarCarrito) window.cerrarCarrito(); }catch(e){}
    setTimeout(function(){ try{ $('lzMail').focus({preventScroll:true}); }catch(e){} }, 50);
  }
  function cerrar(){ f.classList.remove('on'); document.documentElement.style.overflow=''; if (previo&&previo.focus) try{ previo.focus({preventScroll:true}); }catch(e){} }
  f.addEventListener('click', function(e){ if (e.target===f || e.target.closest('.lz-x')) cerrar(); });
  document.addEventListener('keydown', function(e){ if (e.key==='Escape' && f.classList.contains('on')) cerrar(); });

  $('lzForm').addEventListener('submit', function(e){
    e.preventDefault();
    var m = $('lzMail').value.trim(), t = $('lzTel').value.replace(/\D/g,'');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { $('lzErr').textContent = 'Revisá el mail.'; return; }
    $('lzErr').textContent = '';
    try{ localStorage.setItem('pulso_mail', m); if (t) localStorage.setItem('pulso_tel', t); localStorage.setItem('pulso_lista_lanz','1'); }catch(x){}
    var K = window.PULSO_KLAVIYO;
    if (K && K.company && K.list) {
      var attrs = { email: m, properties: { 'Fuente': 'Lista de lanzamiento 27/12', 'Landing': window.PULSO_D || 'general' } };
      var d = t.replace(/^54/,'').replace(/^9/,'').replace(/^0/,''); if (d.length >= 8) attrs.phone_number = '+549' + d;
      fetch('https://a.klaviyo.com/client/subscriptions/?company_id=' + encodeURIComponent(K.company), {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'revision': '2024-10-15' },
        body: JSON.stringify({ data: { type: 'subscription', attributes: { profile: { data: { type: 'profile', attributes: attrs } } },
          relationships: { list: { data: { type: 'list', id: K.list } } } } })
      }).catch(function(){});
    }
    try{ if (window.fbq) fbq('track', 'Lead', { content_name: 'Lista de lanzamiento' }); }catch(x){}
    $('lzTit').innerHTML = '¡Listo, estás adentro!<br><em>Te escribimos el 27/12.</em>';
    $('lzTxt').textContent = 'Tu descuento especial de lanzamiento te llega a ' + m + ' el día que abrimos. Guardá @drink.pulso para no perderte nada.';
    $('lzForm').style.display = 'none'; $('lzChico').textContent = '';
  });

  // Todo lo que compra → candado. Los «Quiero mi kit» que solo bajan a los packs (#comprar) siguen bajando.
  var SEL = '#ctaPack,#ctaBig,#rgOk,#crPagar,#crEmpezar,a[href*="/checkout"],a[href*="/cart"]';
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest(SEL);
    if (!b || f.contains(b)) return;
    e.preventDefault(); e.stopImmediatePropagation(); abrir();
  }, true);

  function rotular(){
    var c = $('ctaPack');
    if (c && !c.classList.contains('lz-lock')) { c.classList.add('lz-lock'); c.innerHTML = '🔒 Registrate · abrimos el 27/12'; }
    var p = $('crPagar'); if (p) p.textContent = '🔒 Abrimos el 27/12 · Registrate';
  }
  rotular(); setTimeout(rotular, 800); setTimeout(rotular, 2500);

  var bar = document.createElement('div');
  bar.className = 'lz-bar'; bar.setAttribute('role','button'); bar.tabIndex = 0;
  bar.innerHTML = '🔒 Lanzamiento <b>27/12</b> · registrate y te guardamos un <b>descuento especial</b> →';
  bar.addEventListener('click', abrir);
  bar.addEventListener('keydown', function(e){ if (e.key==='Enter'||e.key===' ') { e.preventDefault(); abrir(); } });
  document.body.insertBefore(bar, document.body.firstChild);
  window.abrirListaLanzamiento = abrir;
})();
