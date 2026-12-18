/* Pulso · vestido del formulario de suscripción de Puentify (/pages/suscripcion-form), 17/12/2026.
   v8: sin el recuadro «Salteás o cambiás la fecha» y el texto largo de la suscripción queda en una línea chica (como Grüns). v7: sin «Sin compromiso» (Nacho 17/12). v6: guarda la variante para la gracias. v5: precio por taza en todos los resúmenes. v4: precio por taza (como Grüns) y guarda el mail para la pregunta de la gracias. v3: sin «(en todos los envíos)» ni la nota de abajo. v2: el seguro de envío va siempre en todos los envíos (se oculta «solo esta vez» y la bajada), lleva foto y, si lo prendió en el carrito, se suma solo.
   No toca la lógica de Puentify: solo tipografía, colores y un bloque de confianza debajo del botón de pago. */
(function(){
  var F='https://cdn.shopify.com/s/files/1/0888/1143/8330/files/';
  var css=document.createElement('style');
  css.textContent=
  '@font-face{font-family:"Century Old Style";src:url('+F+'pulso-fonts-century.woff2) format("woff2");font-weight:100 900;font-display:swap}'+
  '@font-face{font-family:"Halyard Display";src:url('+F+'pulso-fonts-halyard-light.woff2) format("woff2");font-weight:300;font-display:swap}'+
  'html,body{background:#f8f4ee!important}'+
  '[data-mp-checkout],[data-mp-checkout] *{font-family:"Halyard Display",Arial,sans-serif!important;color:#35261b}'+
  '[data-mp-checkout] .mpc-h,[data-mp-checkout] .mpc-sum-title,[data-mp-checkout] .mpc-sumb-title{font-family:"Century Old Style",Georgia,serif!important;font-weight:400!important;font-size:22px!important;letter-spacing:-.01em}'+
  '[data-mp-checkout] .mpc-header{background:#fffdfa;border-bottom:1px solid #e8dbc6}'+
  '[data-mp-checkout] .mpc-in{border:1px solid #e8dbc6!important;border-radius:12px!important;background:#fffdfa!important}'+
  '[data-mp-checkout] .mpc-in:focus{border-color:#b4633a!important;box-shadow:0 0 0 3px rgba(180,99,58,.12)!important;outline:none}'+
  '[data-mp-checkout] .mpc-pill,[data-mp-checkout] .mpc-btn-sec{border-color:#e8dbc6!important;background:#fffdfa!important}'+
  '[data-mp-checkout] .mpc-cta button,[data-mp-checkout] button.mpc-btn:not(.mpc-btn-sec){background:#35261b!important;color:#fff!important;border:0!important;border-radius:40px!important;text-transform:uppercase;letter-spacing:.06em;min-height:54px}'+
  '[data-mp-checkout] .mpc-cta button *{color:#fff!important}'+
  '[data-mp-checkout] .mpc-sumtop,[data-mp-checkout] .mpc-trust,[data-mp-checkout] .mpc-up{background:#fffdfa!important;border:1px solid #e8dbc6!important;border-radius:20px!important}'+
  '[data-mp-checkout] .mpc-sum-price,[data-mp-checkout] .mpc-prod-price{font-family:"Century Old Style",Georgia,serif!important}'+
  '[data-mp-checkout] .mpc-renewal{color:#795138!important}'+
  '.pc-conf{list-style:none;margin:14px 0 0;padding:14px 16px;border:1px solid #e8dbc6;border-radius:16px;background:#fffdfa;display:grid;gap:10px}'+
  '.pc-conf li{display:grid;grid-template-columns:22px 1fr;gap:10px;font-size:14px;line-height:1.4;color:#35261b}'+
  '.pc-conf b{font-weight:700}'+
  '.pc-taza{font-size:13px;color:#b4633a;margin-top:2px}'+
  '[data-mp-checkout] .mpc-trust{display:none!important}'+
  '[data-mp-checkout] .mpc-renewal{font-size:12px!important;opacity:.8}'+
  '[data-mp-checkout] .mpc-upsells>p,[data-mp-checkout] .mpc-up-note,[data-mp-checkout] .mpc-up .mpc-pills{display:none!important}'+
  '[data-mp-checkout] .mpc-up-img{background:#f3e9dc url('+F+'pulso-img-regalos-web-envio.webp) center/contain no-repeat!important;border-radius:10px}';
  document.head.appendChild(css);
  var CONF=[['🛡️','<b>Garantía de 30 días:</b> si no lo sentís, te devolvemos la plata.'],
            ['🚚','<b>Preventa:</b> tu pedido se entrega entre el 25 y el 28 de diciembre, a domicilio por Andreani.']];
  function poner(){
    var cta=document.querySelector('[data-mp-checkout] .mpc-cta'); if(!cta||document.querySelector('.pc-conf')) return;
    var ul=document.createElement('ul'); ul.className='pc-conf';
    ul.innerHTML=CONF.map(function(c){return '<li><span aria-hidden="true">'+c[0]+'</span><span>'+c[1]+'</span></li>';}).join('');
    cta.parentNode.insertBefore(ul,cta.nextSibling);
  }
  var quiere=/[?&]upsell_ids=/.test(location.search), sumado=false;
  function seguro(){
    var up=document.querySelector('[data-mp-checkout] .mpc-up'); if(!up) return;
    var h=document.querySelector('[data-mp-checkout] .mpc-upsells>.mpc-h'); if(h&&h.textContent!=='Protegé tu envío') h.textContent='Protegé tu envío';
    var pills=up.querySelectorAll('.mpc-pill'), todos=pills[1];
    if(todos&&todos.getAttribute('aria-pressed')!=='true'&&!todos.dataset.pc){ todos.dataset.pc='1'; todos.click(); }
    var btn=up.querySelector('.mpc-up-btn');
    if(quiere&&!sumado&&btn&&/agregar/i.test(btn.textContent)){ sumado=true; setTimeout(function(){ btn.click(); },300); }
  }
  function limpiar(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT), n;
    while((n=w.nextNode())){ if(/\s*\(en todos los envíos\)/i.test(n.nodeValue)) n.nodeValue=n.nodeValue.replace(/\s*\(en todos los envíos\)/ig,''); }
  }
  function porTaza(){
    var root=document.querySelector('[data-mp-checkout]'); if(!root) return;
    var m=(root.innerText||'').match(/(\d+)\s*tazas/); if(!m) return;
    [].forEach.call(root.querySelectorAll('.mpc-prod-price'),function(pr){
      var v=parseInt(pr.textContent.replace(/,\d+\s*$/,'').replace(/\D/g,''),10); if(!v) return;
      var t='= $'+Math.round(v/+m[1]).toLocaleString('es-AR')+' por taza', el=pr.nextElementSibling;
      if(!el||!el.classList.contains('pc-taza')){ el=document.createElement('div'); el.className='pc-taza'; pr.parentNode.insertBefore(el,pr.nextSibling); }
      if(el.textContent!==t) el.textContent=t;
    });
  }
  function mail(){
    var i=document.querySelector('[data-mp-checkout] input[type=email]'); if(!i||i.dataset.pc) return; i.dataset.pc='1';
    i.addEventListener('change',function(){ try{ if(/@/.test(i.value)) localStorage.setItem('pulso_email',i.value.trim()); }catch(x){} });
  }
  try{ var vv=new URLSearchParams(location.search).get('variant_id'); if(vv) localStorage.setItem('pulso_variant',vv); }catch(x){}
  function renov(){
    var r=document.querySelector('[data-mp-checkout] .mpc-renewal'); if(!r) return;
    var m=(r.textContent.match(/\$\s?[\d.]+(,\d+)?/)||[])[0];
    var t='Suscripción cada 28 días'+(m?' a '+m.replace(/,\d+$/,'')+' + envío':'')+'. Cancelás cuando quieras.';
    var sp=r.querySelector('span')||r; if(sp.textContent!==t && !r.dataset.pc){ r.dataset.pc='1'; [].forEach.call(r.childNodes,function(n){ if(n!==sp) n.remove&&n.remove(); }); sp.textContent=t; }
  }
  function todo(){ poner(); seguro(); limpiar(); porTaza(); mail(); renov(); }
  todo();
  new MutationObserver(todo).observe(document.documentElement,{childList:true,subtree:true});
})();
