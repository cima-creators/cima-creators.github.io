/* v33 (22/12): link a Mercado Libre por ángulo (landing de la que viene) y por pack (30/60/90 tazas), sin metafield.
   Pulso · vestido del formulario de suscripción de Puentify (/pages/suscripcion-form), 17/12/2026.
   v25: seguro con la frase de MenLab y, en celu, justo debajo del total. v24: celu — sin el marco cortado, sellos y kit con margen, menos espacio antes del botón. v23: contacto por mail debajo del botón. v22: envío por zona, la línea de envío gratis sin monto fijo. v21: fecha de entrega calculada. v20: renglón de qué cubre el seguro de envío. v19: en 60/90 el envío gratis reemplaza a los stickers (regalos y franja de abajo). v18: los sellos (garantía · cancelás · preventa) van justo antes del botón. v17: «Cancelás cuando quieras» en lugar de los ingredientes en los sellos. v16: abajo muestra el total de tazas (30/60/90 tazas de Pulso). v15: el kit de regalo repetido justo antes del botón. v14: resumen más centrado en el celular, tachado en «Hoy pagás», ingredientes con shiitake y prebióticos. v13: en el celular, regalos debajo de «Tu pedido», confianza al final y sin «salteás o cambiás la fecha». v12: chips debajo del nombre, foto del seguro sin correr el texto. v11: calco IM8 elegido por Nacho (regalos con foto y valor, ahorro total, seguro con foto, «Quiero empezar mi cambio», sin la línea de renovación). v10: precio por taza según el pack (no el «15 tazas» del título). v9: calco de nuestro checkout.html (Grüns): banda arriba, regalos con foto a $0 en el resumen, «Qué esperar» abajo, y el seguro sin «Quitar» cuando ya viene del carrito. v8: sin el recuadro «Salteás o cambiás la fecha» y el texto largo de la suscripción queda en una línea chica (como Grüns). v7: sin «Sin compromiso» (Nacho 17/12). v6: guarda la variante para la gracias. v5: precio por taza en todos los resúmenes. v4: precio por taza (como Grüns) y guarda el mail para la pregunta de la gracias. v3: sin «(en todos los envíos)» ni la nota de abajo. v2: el seguro de envío va siempre en todos los envíos (se oculta «solo esta vez» y la bajada), lleva foto y, si lo prendió en el carrito, se suma solo.
   No toca la lógica de Puentify: solo tipografía, colores y un bloque de confianza debajo del botón de pago. */
(function(){
  function pulsoEntrega(){ /* 18/12: fecha que se calcula sola: 3 a 6 días hábiles desde hoy, nunca antes del 25/12 (llegada del café) */
    var M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    function hab(d,n){ d=new Date(d.getFullYear(),d.getMonth(),d.getDate()); while(n>0){ d.setDate(d.getDate()+1); var w=d.getDay(); if(w&&w<6) n--; } return d; }
    var hoy=new Date(), a=hab(hoy,3), piso=new Date(2026,11,25), pre=false; if(a<piso){ a=piso; pre=true; }
    var b=hab(a,3);
    var t=a.getMonth()===b.getMonth()?('el '+a.getDate()+' y el '+b.getDate()+' de '+M[b.getMonth()]):('el '+a.getDate()+' de '+M[a.getMonth()]+' y el '+b.getDate()+' de '+M[b.getMonth()]);
    return {texto:t, preventa:pre};
  }

  var F='https://cdn.shopify.com/s/files/1/0888/1143/8330/files/';
  var VK={'68884389265658':1,'68884389298426':1,'68884389331194':2,'68884389363962':2,'68884389396730':2,'68884389429498':3,'68884389462266':3,'68884389495034':3,'68884389527802':4,'68884389560570':4,'68884389593338':4};
  var KK=VK[new URLSearchParams(location.search).get('variant_id')]||0;
  /* v35 (27/12): InitiateCheckout a Meta — la página del checkout no lo mandaba (solo PageView). Una vez por pestaña y pack. */
  (function(){ var PV={1:56900,2:56900,3:84900,4:109000}, n=0, v=new URLSearchParams(location.search).get('variant_id')||'';
    try{ if(sessionStorage.getItem('pulso_ic')===v) return; }catch(x){}
    function ic(){ if(window.fbq){ try{ fbq('track','InitiateCheckout',{content_type:'product',content_ids:v?[v]:[],num_items:1,value:PV[KK]||0,currency:'ARS'},{eventID:'ic-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)}); sessionStorage.setItem('pulso_ic',v); }catch(x){} } else if(n++<30) setTimeout(ic,500); }
    ic(); })();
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
  '.pc-conf li{display:grid;grid-template-columns:22px 1fr;gap:12px;font-size:14px;line-height:1.4;color:#35261b}.pc-conf li b{color:#b4633a}'+
  '.pc-conf b{font-weight:700}'+
  '.pc-taza{font-size:13px;color:#b4633a;margin-top:2px}'+
  '.pc-banda{background:#35261b;color:#f8f4ee;text-align:center;padding:12px 16px;font-size:13px;letter-spacing:.04em}.pc-banda b{color:#f2b48c;font-weight:600}.pc-banda *{color:inherit}'+
  '.pc-reg{list-style:none;margin:10px 0 14px;padding:0;display:grid;gap:8px}.pc-reg li{display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center;font-size:14px}.pc-reg img{width:52px;height:52px;object-fit:contain;border-radius:10px;background:#f3e9dc;border:1px solid #e8dbc6}.pc-reg li>div>b{display:block}.pc-reg li.pc-paga .pc-chip{background:#F3E9DC!important;color:#35261B!important}.pc-reg li.pc-paga em{font-style:normal;font-weight:600;color:#35261B}.pc-reg small{display:inline-block;font-size:10.5px;color:#35261b;background:#e3cbb0;border-radius:4px;padding:1px 6px;margin-top:3px;letter-spacing:.02em}.pc-reg em{font-style:normal;color:#b4633a;font-weight:700;font-size:13px;text-align:right}.pc-reg em s{color:#9a8572;font-weight:400}.pc-reg .pc-ahorro{border-top:1px solid #e8dbc6;padding-top:8px}.pc-reg .pc-ahorro b{color:#b4633a;letter-spacing:.04em}.pc-segimg{width:30px;height:30px;object-fit:contain;background:#f3e9dc;border-radius:6px;vertical-align:middle;margin-right:8px}[data-mp-checkout] .mpc-renewal{display:none!important}.pc-reg{order:2;margin:0 0 8px!important}@media (max-width:899px){[data-mp-checkout] .mpc-upsells{order:43!important;margin-left:21px!important;margin-right:21px!important}#mpc-grid.mpc-sumtop{border:0!important;border-radius:0!important;box-shadow:none!important}[data-mp-checkout] .pc-conf,[data-mp-checkout] .pc-kit2{margin-left:21px!important;margin-right:21px!important;width:auto!important;box-sizing:border-box}[data-mp-checkout] .pc-ayuda{padding:0 21px 6px!important}.mpc-root{padding-bottom:118px!important}[data-mp-checkout] .pc-reg,[data-mp-checkout] .mpc-collapsed,[data-mp-checkout] .mpc-lines,[data-mp-checkout] .mpc-sum-bottom{padding-left:6%!important;padding-right:6%!important;box-sizing:border-box}}.pc-kit2{order:41;margin:6px 0 12px;padding:12px 14px;border:1px solid #e8dbc6;border-radius:16px;background:#fbf5ec}.pc-kit2 p{margin:0 0 8px;font-size:13px;font-weight:700;color:#35261b}.pc-kit2 div{display:flex;gap:8px;flex-wrap:wrap}.pc-kit2 span{flex:1;min-width:56px;text-align:center;font-size:11.5px;color:#35261b}.pc-kit2 img{display:block;width:100%;max-width:56px;aspect-ratio:1;object-fit:contain;background:#f3e9dc;border-radius:10px;margin:0 auto 3px}.pc-was{color:#9a8572;font-size:.8em;margin-right:8px;text-decoration:line-through}.pc-conf{order:40;margin-bottom:12px!important}[data-mp-checkout] .mpc-sum-sub{display:none!important}'+
  '.pc-tl{margin:18px 0 0;padding:16px;border:1px solid #e8dbc6;border-radius:16px;background:#fffdfa}.pc-tl h3{font-family:\"Century Old Style\",Georgia,serif!important;font-weight:400;font-size:20px;margin:0 0 10px}.pc-tl ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}.pc-tl li{display:grid;grid-template-columns:86px 1fr;gap:10px;font-size:14px;line-height:1.35}.pc-tl li span{color:#b4633a;font-weight:700;font-size:12px;letter-spacing:.04em;text-transform:uppercase;padding-top:2px}'+
  '[data-mp-checkout] .mpc-trust{display:none!important}'+
  '[data-mp-checkout] .mpc-renewal{font-size:12px!important;opacity:.8}'+
  '[data-mp-checkout] .mpc-upsells>p,[data-mp-checkout] .mpc-up-note,[data-mp-checkout] .mpc-up .mpc-pills{display:none!important}'+
  '[data-mp-checkout] .mpc-up-img{background:#f3e9dc url('+F+'pulso-img-regalos-web-envio.webp) center/contain no-repeat!important;border-radius:10px}';
  document.head.appendChild(css);
  var CONF=[['<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B4633A" stroke-width="1.6" aria-hidden="true"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/></svg>','<b>Garantía de 30 días</b><br>Si no lo sentís, te devolvemos la plata.'],
            ['<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B4633A" stroke-width="1.6" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>','<b>Cancelás cuando quieras</b><br>En cualquier momento, con un clic.'],
            ['<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B4633A" stroke-width="1.6" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/></svg>',(function(){ var E=pulsoEntrega(); return '<b>'+(E.preventa?'Preventa':'Envío a domicilio')+'</b><br>Llega entre '+E.texto+'.'; })()]];
  function poner(){
    var cta=document.querySelector('[data-mp-checkout] .mpc-cta'); if(!cta||document.querySelector('.pc-conf')) return;
    var ul=document.createElement('ul'); ul.className='pc-conf';
    ul.innerHTML=CONF.map(function(c){return '<li><span aria-hidden="true">'+c[0]+'</span><span>'+c[1]+'</span></li>';}).join('');
    cta.parentNode.insertBefore(ul,cta);
    var ay=document.createElement('p'); ay.className='pc-ayuda'; ay.style.cssText='order:46;margin:10px 0 0;text-align:center;font-size:12.5px;color:#795138'; /* 18/12 Nacho: todo por mail */
    ay.innerHTML='¿Dudas? Escribinos a <a href="mailto:hola@drinkpulso.com.ar" style="color:#B4633A">hola@drinkpulso.com.ar</a>';
    cta.parentNode.insertBefore(ay,cta.nextSibling);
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
    var TZ={1:15,2:30,3:60,4:90}[KK]; var m=TZ?[0,TZ]:(root.innerText||'').match(/(\d+)\s*tazas/); if(!m) return;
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
  function banda(){
    var root=document.querySelector('[data-mp-checkout]'); if(!root||document.querySelector('.pc-banda')) return;
    var h=root.querySelector('.mpc-header'); if(!h) return;
    var b=document.createElement('div'); b.className='pc-banda'; b.innerHTML='<b>Precio de lanzamiento</b> · Café de verdad + adaptógenos · Garantía de 30 días';
    h.parentNode.insertBefore(b,h.nextSibling);
  }
  function regalos(){
    if(KK<2||document.querySelector('.pc-reg')) return;
    var up=document.querySelector('[data-mp-checkout] .mpc-upsells'); var pr=document.querySelector('[data-mp-checkout] .mpc-prod-price');
    var ancla=up||(pr&&pr.parentNode); if(!ancla) return;
    var CAF={2:['pulso-img-pack-oficial-sel-lb.webp','15 tazas de regalo',47000],3:['pulso-img-pack-oficial-x2-lb.webp','30 tazas de regalo',55000],4:['pulso-img-pack-oficial-x3-lb.webp','45 tazas de regalo',58900]}[KK];
    var it=[CAF,(KK>=4?['pulso-img-regalos-web-taza-pulso.webp','2 tazas del Club',19800]:['pulso-img-regalos-web-taza-pulso.webp','Taza del Club',9900]),['pulso-img-regalos-web-caja-club.webp?v=2','Caja del Club',7900]];
    if(KK>=3){ it.push(['pulso-img-regalos-web-tote.webp?v=2','Tote bag',14900]); it.push(['pulso-img-regalos-web-envio.webp','Envío gratis el mes 1',0]); }
    var f=function(n){return '$'+n.toLocaleString('es-AR');}, sum=0;
    // v26 (18/12, Nacho): arriba de lo gratis va lo que paga, así la lista dice todo lo que se lleva
    var PAGA={2:'15 tazas de Pulso',3:'30 tazas de Pulso',4:'45 tazas de Pulso'}[KK];
    var prV=pr?parseInt((pr.textContent||'').replace(/,\d+\s*$/,'').replace(/\D/g,''),10):0, prTxt=prV?'$'+prV.toLocaleString('es-AR'):'';
    var paga='<li class="pc-paga"><img src="'+F+CAF[0]+'" alt=""><div><b>'+PAGA+'</b><small class="pc-chip pc-chip-paga">LO QUE PAGÁS</small></div><em>'+(prTxt||'Tu pedido')+'</em></li>';
    var ul=document.createElement('ul'); ul.className='pc-reg';
    ul.innerHTML=paga+it.map(function(i){ sum+=i[2]; return '<li><img src="'+F+i[0]+'" alt=""><div><b>'+i[1]+'</b><small class="pc-chip">REGALO DE BIENVENIDA'+(i[2]?' (−'+f(i[2])+')':'')+'</small></div><em>'+(i[2]?'<s>'+f(i[2])+'</s><br>':'')+'Gratis</em></li>';}).join('')+'<li class="pc-ahorro"><span></span><b>Ahorro total</b><em>'+f(sum)+'</em></li>';
    if(up) up.parentNode.insertBefore(ul,up); else ancla.parentNode.insertBefore(ul,ancla.nextSibling);
  }
  function seguroFoto(){
    var rows=[].filter.call(document.querySelectorAll('[data-mp-checkout] *'),function(e){ return e.childElementCount===0 && /^Seguro de envío$/.test((e.textContent||'').trim()) && !e.closest('.mpc-up'); });
    rows.forEach(function(e){ var p=e.parentNode; if(p.querySelector('.pc-segimg')) return; var im=document.createElement('img'); im.className='pc-segimg'; im.alt=''; im.src=F+'pulso-img-regalos-web-envio.webp'; var w=document.createElement('span'); w.style.cssText='display:inline-flex;align-items:center'; p.insertBefore(w,e); w.appendChild(im); w.appendChild(e); });
  }
  function kitAbajo(){
    if(KK<2||document.querySelector('.pc-kit2')) return;
    var cta=document.querySelector('[data-mp-checkout] .mpc-cta'); if(!cta) return;
    var it=[[{2:'pulso-img-pack-oficial-sel-lb.webp',3:'pulso-img-pack-oficial-x2-lb.webp',4:'pulso-img-pack-oficial-x3-lb.webp'}[KK],{2:'30 tazas de Pulso',3:'60 tazas de Pulso',4:'90 tazas de Pulso'}[KK]],['pulso-img-regalos-web-taza-pulso.webp',KK>=4?'2 tazas':'Taza'],['pulso-img-regalos-web-caja-club.webp?v=2','Caja']];
    if(KK>=3){ it.push(['pulso-img-regalos-web-tote.webp?v=2','Tote bag']); it.push(['pulso-img-regalos-web-envio.webp','Envío gratis']); }
    var d=document.createElement('div'); d.className='pc-kit2';
    d.innerHTML='<p>Con tu primer envío te llevás:</p><div>'+it.map(function(i){return '<span><img src="'+F+i[0]+'" alt="">'+i[1]+'</span>';}).join('')+'</div>';
    cta.parentNode.insertBefore(d,cta);
  }
  function tachado(){
    var EXTRA={2:47000,3:55000,4:58900}[KK]; if(!EXTRA) return;
    [].forEach.call(document.querySelectorAll('[data-mp-checkout] *'),function(e){
      if(e.childElementCount!==0) return; if(!/^Hoy pagás$/.test((e.textContent||'').trim())) return;
      var row=e.parentNode; var val=[].filter.call(row.querySelectorAll('*'),function(x){ return x!==e && /\$\s?[\d.]+/.test(x.textContent) && !x.classList.contains('pc-was'); }).pop(); if(!val) return;
      var n=parseInt((val.textContent.match(/\$\s?([\d.]+)/)||[])[1].replace(/\./g,''),10); if(!n) return;
      var t='$'+(n+EXTRA).toLocaleString('es-AR'), w=row.querySelector('.pc-was');
      if(!w){ w=document.createElement('s'); w.className='pc-was'; val.parentNode.insertBefore(w,val); }
      if(w.textContent!==t) w.textContent=t;
    });
  }
  function cta(){
    var b=document.querySelector('[data-mp-checkout] .mpc-cta button'); if(!b) return;
    var t='Quiero empezar mi cambio'; if(b.textContent.trim()===t) return;
    var sps=b.querySelectorAll('span'); if(!sps.length){ b.textContent=t; return; }
    var txt=[].filter.call(sps,function(x){return x.childElementCount===0 && x.textContent.trim();})[0]; if(txt) txt.textContent=t; else b.textContent=t;
  }
  function tl(){
    var c=document.querySelector('.pc-conf'); if(!c||document.querySelector('.pc-tl')) return;
    var d=document.createElement('section'); d.className='pc-tl';
    d.innerHTML='<h3>Qué esperar</h3><ol><li><span>Día 1</span><div>Energía pareja, sin el pico ni el temblor.</div></li><li><span>Semana 1-2</span><div>Chau bajón de las 3.</div></li><li><span>Semana 4</span><div>Panza más liviana y foco más largo.</div></li><li><span>Día 90</span><div>Tu nueva base.</div></li></ol>';
    c.parentNode.insertBefore(d,c.nextSibling);
  }
  function sinQuitar(){
    var up=document.querySelector('[data-mp-checkout] .mpc-upsells'); if(!up) return;
    var b=up.querySelector('.mpc-up-btn'); var ya=b&&/quitar/i.test(b.textContent);
    if(ya&&up.style.display!=='none') up.style.display='none';
  }
  function renov(){
    var r=document.querySelector('[data-mp-checkout] .mpc-renewal'); if(!r) return;
    var m=(r.textContent.match(/\$\s?[\d.]+(,\d+)?/)||[])[0];
    var t='Suscripción cada 28 días'+(m?' a '+m.replace(/,\d+$/,'')+' + envío':'')+'. Cancelás cuando quieras.';
    var sp=r.querySelector('span')||r; if(r.textContent!==t){ [].forEach.call(r.childNodes,function(n){ if(n!==sp) n.remove&&n.remove(); }); sp.textContent=t; }
  }
  function segNota(){ // 18/12 Nacho: el seguro dice qué cubre
    [].forEach.call(document.querySelectorAll('[data-mp-checkout] .mpc-up'),function(u){
      var h=u.querySelector('h3'); if(!h||!/Seguro de env/.test(h.textContent)||u.querySelector('.pc-segnota')) return;
      var p=document.createElement('p'); p.className='pc-segnota'; p.textContent='Pagamos un seguro adicional para que recibas tu paquete en las mejores condiciones.';
      p.style.cssText='margin:3px 0 0;font-size:12px;line-height:1.35;color:#795138';
      h.parentNode.appendChild(p);
    });
  }
  // 22/12 Nacho: un link de Mercado Libre por ángulo y por cantidad (sus 15 publicaciones «1/2/3 meses»), solo en el checkout (en la landing no).
  var ML={"general": ["https://articulo.mercadolibre.com.ar/MLA-2422018139-cafe-instantaneo-con-hongos-melena-de-leon-pulso-1-mes-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422080535-cafe-instantaneo-con-hongos-melena-de-leon-pulso-2-meses-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422018165-cafe-instantaneo-con-hongos-melena-de-leon-pulso-3-meses-_JM"], "calma": ["https://articulo.mercadolibre.com.ar/MLA-4362375652-cafe-con-reishi-y-melena-de-leon-calma-sin-ansiedad-1-mes-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422018249-cafe-con-reishi-y-melena-de-leon-calma-sin-ansiedad-2-meses-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422080645-cafe-con-reishi-y-melena-de-leon-calma-sin-ansiedad-3-meses-_JM"], "panza": ["https://articulo.mercadolibre.com.ar/MLA-4362375748-cafe-digestivo-con-inulina-prebiotica-hongos-reishi-1-mes-_JM", "https://articulo.mercadolibre.com.ar/MLA-4362375758-cafe-digestivo-con-inulina-prebiotica-hongos-reishi-2-meses-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422018341-cafe-digestivo-con-inulina-prebiotica-hongos-reishi-3-meses-_JM"], "peso": ["https://articulo.mercadolibre.com.ar/MLA-4362376176-cafe-con-hongos-fibra-prebiotica-menos-antojos-dulce-1-mes-_JM", "https://articulo.mercadolibre.com.ar/MLA-4362376184-cafe-con-hongos-fibra-prebiotica-menos-antojos-dulce-2-meses-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422057525-cafe-con-hongos-fibra-prebiotica-menos-antojos-dulce-3-meses-_JM"], "energia": ["https://articulo.mercadolibre.com.ar/MLA-2422057553-cafe-nootropico-hongos-melena-de-leon-energia-foco-1-mes-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422018817-cafe-nootropico-hongos-melena-de-leon-energia-foco-2-meses-_JM", "https://articulo.mercadolibre.com.ar/MLA-2422018825-cafe-nootropico-hongos-melena-de-leon-energia-foco-3-meses-_JM"]};
  function mlAng(){
    var A={cansancio:'energia',energia:'energia',estres:'calma',calma:'calma',panza:'panza',peso:'peso'}, a='';
    try{ var r=document.referrer?new URL(document.referrer):null; if(r&&r.host===location.host){ var m=r.pathname.match(/\/pages\/([a-z-]+)/); a=m?(A[m[1]]||'general'):'general'; sessionStorage.setItem('pulso_ml_ang',a); } }catch(e){}
    if(!a){ try{ a=sessionStorage.getItem('pulso_ml_ang')||''; }catch(e){} }
    return ML[a]?a:'general';
  }
  function mlUrl(){
    var i={1:0,2:0,3:1,4:2}[KK];
    if(i===undefined){ var root=document.querySelector('[data-mp-checkout]'), t=(root&&root.innerText||'').match(/(\d+)\s*tazas/); i=t?({15:0,30:0,60:1,90:2}[t[1]]):undefined; }
    if(i===undefined) i=0;
    return ML[mlAng()][i];
  }
  function ml(){ // 18/12 Nacho: «Pago con Mercado Pago» y, pegado abajo, quien no tiene Mercado Pago va a Mercado Libre
    var tr=document.querySelector('[data-mp-checkout] .mpc-cta-trust');
    if(tr) [].forEach.call(tr.childNodes,function(n){ if(n.nodeType===3&&/Pago seguro con Mercado Pago/.test(n.textContent)) n.textContent=n.textContent.replace('Pago seguro con Mercado Pago','Pago con Mercado Pago'); });
    if(tr){ var bar=tr.parentNode; if(getComputedStyle(bar).position==='fixed'&&bar.style.background!=='rgb(255, 255, 255)') bar.style.background='#fff'; } // en el celular la barra fija tapa del todo lo de atrás
    if(!tr) return;
    var u=mlUrl(), p=document.querySelector('.pc-ml');
    if(p){ var a0=p.querySelector('a'); if(a0&&a0.href!==u) a0.href=u; return; }
    p=document.createElement('p'); p.className='pc-ml'; p.style.cssText='margin:4px 0 0;text-align:center;font-size:12.5px;line-height:1.35;color:#795138';
    p.innerHTML='¿No tenés Mercado Pago? <a target="_blank" rel="noopener" style="color:#B4633A;text-decoration:underline;text-underline-offset:2px">Comprá en Mercado Libre</a> <span aria-hidden="true">→</span>';
    p.querySelector('a').href=u;
    tr.parentNode.insertBefore(p,tr.nextSibling);
  }
  function sinRegaloDoble(){ // 18/12: «De regalo: Regalo · Tote bag» → «De regalo: Tote bag» (los productos en Shopify se llaman «Regalo · …»)
    var r=document.querySelector('[data-mp-checkout]'); if(!r) return;
    var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT), n;
    while((n=w.nextNode())){ if(/Regalo\s·\s/.test(n.textContent)) n.textContent=n.textContent.replace(/(De regalo:\s*)?Regalo\s·\s/g,function(m,a){return a||'';}); }
  }
  function todo(){ poner(); seguro(); limpiar(); porTaza(); mail(); regalos(); sinQuitar(); seguroFoto(); cta(); tachado(); kitAbajo(); segNota(); ml(); sinRegaloDoble(); }
  todo();
  new MutationObserver(todo).observe(document.documentElement,{childList:true,subtree:true});
})();
