/* Pulso · vestido del formulario de suscripción de Puentify (/pages/suscripcion-form), 17/12/2026.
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
  '.pc-conf b{font-weight:700}';
  document.head.appendChild(css);
  var CONF=[['🛡️','<b>Garantía de 30 días:</b> si no lo sentís, te devolvemos la plata.'],
            ['🚚','<b>Preventa:</b> tu pedido se entrega entre el 25 y el 28 de diciembre, a domicilio por Andreani.'],
            ['↺','<b>Sin compromiso:</b> pausás, cambiás la fecha o cancelás con un clic desde Mis Suscripciones.']];
  function poner(){
    var cta=document.querySelector('[data-mp-checkout] .mpc-cta'); if(!cta||document.querySelector('.pc-conf')) return;
    var ul=document.createElement('ul'); ul.className='pc-conf';
    ul.innerHTML=CONF.map(function(c){return '<li><span aria-hidden="true">'+c[0]+'</span><span>'+c[1]+'</span></li>';}).join('');
    cta.parentNode.insertBefore(ul,cta.nextSibling);
  }
  var n=0, t=setInterval(function(){ poner(); if(++n>40||document.querySelector('.pc-conf')) clearInterval(t); },500);
})();
