/* Pulso · carrito lateral (v51 18/12: seguro abajo, pegado al subtotal y al botón, con la frase de MenLab; v50: el 30 ya no manda la variante borrada de 2 sabores; v49: envío por zona — la fila de envío sin monto fijo y la barra «hasta $15.200»; v48: barra de envío gratis con autito, pastilla verde y «(ahorrás hasta $15.200)»; v47: filas de regalo compactas y con clase propia; v46: regalos como filas GRATIS estilo IM8, envío gratis en vez de stickers; v45: el subtotal y el tachado suman el seguro; v44: margen del seguro con más peso; v43: seguro separado de la tarjeta + «Solo por hoy» en el pote chico; v42: renglón que explica el seguro de envío) de la landing, conectado a Shopify (14/12).
   Lee el pack elegido (.pk.on: data-k/p/was/taza/renov) y el sabor del selector, se pinta igual que el
   carrito de la maqueta (calco Grüns) y «Pagar seguro» agrega la variante al carrito de Shopify y va al checkout.
   Reemplaza al carrito viejo de 1-2 cajas: los botones se clonan para soltarle los listeners viejos. */
/* v54 (19/12, pedido de Pulso · Finanzas): atribución. Al entrar a cualquier landing, si la URL trae utm_* o
   referral_code se guardan 30 días (vale el último click) y el referido también en mpw_pref, el formato que lee
   Puentify. Al pagar se suman a la URL del formulario de suscripción. */
(function(){
  var K=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','referral_code'];
  try{
    var u=new URLSearchParams(location.search), d={}, hay=false;
    K.forEach(function(k){ var v=u.get(k); if(v){ d[k]=v.slice(0,200); hay=true; } });
    if(hay){
      localStorage.setItem('pulso_atrib',JSON.stringify({d:d,ts:Date.now()}));
      if(d.referral_code) localStorage.setItem('mpw_pref',JSON.stringify({code:d.referral_code,ts:Date.now()}));
    }
  }catch(e){}
  window.PULSO_ATRIB=function(){
    try{
      var a=JSON.parse(localStorage.getItem('pulso_atrib')||'null');
      if(!a||!a.d||Date.now()-a.ts>30*864e5) return '';
      return K.filter(function(k){return a.d[k];}).map(function(k){return '&'+k+'='+encodeURIComponent(a.d[k]);}).join('');
    }catch(e){ return ''; }
  };
})();
(function(){
  var cr=document.getElementById('carrito'), fondo=document.getElementById('crFondo'); if(!cr||!fondo) return;
  var $=function(i){return document.getElementById(i);};
  var CDN='https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-';
  var V={1:{original:68884389265658,chocolate:68884389298426},
         2:{original:68884389331194,chocolate:68884389363962}, /* 18/12: 30 tazas con 2 sabores no existe (variante borrada) */
         3:{original:68884389429498,chocolate:68884389462266,mixto:68884389495034},
         4:{original:68884389527802,chocolate:68884389560570,mixto:68884389593338}};
  var NOM={1:'Pote chico · 15 tazas',2:'Comprá 15 tazas, llevate 30 · 1 pote',3:'Comprá 30 tazas, llevate 60 · 2 potes',4:'Comprá 45 tazas, llevate 90 · 3 potes'}, REGALO={2:'15 tazas de regalo',3:'30 tazas de regalo',4:'45 tazas de regalo'}, CORTO={1:'15 tazas',2:'30 tazas',3:'60 tazas',4:'90 tazas'};
  var TAZAS={1:15,2:30,3:60,4:90};
  var REG={2:'Taza + caja del Club de regalo',3:'Taza, caja, tote bag y stickers de regalo',4:'2 tazas, caja, tote bag y stickers de regalo'};
  var REG_PROP={2:'Taza Pulso · Caja del Club',3:'Taza Pulso · Caja del Club · Tote bag · Stickers',4:'2 tazas Pulso · Caja del Club · Tote bag · Stickers'};
  var SUMA={1:'el doble de tazas por el mismo precio y 3 regalos',2:'la tote bag y los stickers',3:'una 2.ª taza para regalar'};
  var FOTO={1:CDN+'img-pack-oficial-sel-lb.webp',2:CDN+'img-pack-oficial-sel-lb.webp',3:CDN+'img-pack-oficial-x2-lb.webp',4:CDN+'img-pack-oficial-x3-lb.webp'};
  var FOTO_SABOR={chocolate:CDN+'img-sabores-frente-chocolate.jpg?width=400',mixto:CDN+'img-sabores-frente-mixto.jpg?width=400'};
  var LINEA={original:'Sabor Original',chocolate:'Sabor Chocolate',mixto:'Original y Chocolate'};
  var LINEA_MIX={3:'Un pote de cada sabor',4:'Combinás los sabores'};   // 17/12 Nacho: un sabor por pote; en el de 90 no se promete proporción
  // 17/12 Nacho: «Probá los dos» solo existe con 60 y 90 tazas; con 15 o 30 se elige un solo sabor
  function saborValido(k,s){ return (s==='mixto'&&k!=='3'&&k!=='4')?'original':s; }
  var plata=function(n){return '$'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');};
  var vacio=false, abierto=false, focoPrevio=null, yendo=false;

  // soltar los listeners del carrito viejo
  ['crMenos','crMas','crUpBtn','crTacho','crEmpezar','crSeguir','crX','crPagar','crClubBtn'].forEach(function(id){
    var n=$(id); if(n){ var c=n.cloneNode(true); n.parentNode.replaceChild(c,n); }
  });
  var fondoN=fondo.cloneNode(true); fondo.parentNode.replaceChild(fondoN,fondo); fondo=fondoN;

  function pack(k){ return document.querySelector('.pk[data-k="'+k+'"]'); }
  function kActual(){ var c=document.querySelector('.pk.on'); return c?c.dataset.k:'2'; }
  function saborActual(){ var s='original'; try{ s=sabor; }catch(e){} return s; }
  function elegirPack(k){ var c=pack(k); if(c&&!c.classList.contains('on')) c.click(); }


  // ── barra de subida de pack (calco de la barra «te faltan $X» que mandó Nacho, con nuestros colores) ──
  var SUBE_TXT={1:'el doble de tazas y 3 regalos',2:'30 tazas más + envío gratis en tu primera caja + la tote bag y los stickers de regalo',3:'30 tazas más + una 2.ª taza de regalo'};
  var nb=function(s){ return s.replace(/ (\S+)$/,' $1'); };
  (function(){
    var st=document.createElement('style');
    st.textContent=
      '#carrito .cr-envio.cr-sube{background:#35261B;color:#F8F4EE;border-radius:16px;padding:16px 16px 14px;margin:16px 20px 12px!important;border-top:4px solid #B4633A;text-align:left}'+
      '.cr-sube-top{display:flex;gap:12px;align-items:flex-start}'+
      '.cr-sube-ico{flex:0 0 34px;height:34px;border-radius:10px;background:#B4633A;display:flex;align-items:center;justify-content:center}'+
      '#carrito .cr-sube-tit{font:700 16px/1.3 var(--f-texto,system-ui)!important;margin:0!important;color:#F8F4EE!important;text-transform:none!important;letter-spacing:0!important}'+
      '#carrito .cr-sube-tit em{font-style:normal;color:#F2B48C}'+
      '#carrito .cr-sube-env{font-size:13px!important;margin:4px 0 0!important;color:#d9c6b2!important;text-transform:none!important;letter-spacing:0!important}#carrito .cr-sube-env b{color:#F8F4EE;text-transform:none!important;letter-spacing:0!important;font-weight:700}'+
      '.cr-sube-barra{position:relative;height:8px;border-radius:99px;background:rgba(248,244,238,.18);margin:22px 6px 30px}'+
      '.cr-sube-barra i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:#B4633A;transition:width .6s cubic-bezier(.2,.7,.2,1)}'+
      '.cr-sube-pt{position:absolute;top:50%;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#5a4636;border:2px solid #F8F4EE}'+
      '.cr-sube-pt.ok{background:#B4633A}'+
      '.cr-sube-pt span{position:absolute;top:20px;left:50%;transform:translateX(-50%);white-space:nowrap;font:600 11px var(--f-texto,system-ui);color:#d9c6b2}'+
      '.cr-sube-pt:last-child span{left:auto;right:-6px;transform:none}'+
      '#carrito .cr-sube-btn{display:block!important;width:100%!important;border:0!important;border-radius:999px!important;background:#F8F4EE!important;color:#35261B!important;-webkit-text-fill-color:#35261B!important;font:700 15px var(--f-texto,system-ui)!important;letter-spacing:0!important;text-transform:none!important;padding:13px!important;cursor:pointer;opacity:1!important;text-indent:0!important;transition:transform .2s,background .2s}'+
      '#carrito .cr-sube-btn:hover{background:#fff!important;transform:translateY(-1px)}'+
      '.cr-sube-btn:active{transform:scale(.98)}'+
      '#carrito .cr-sube-mix{display:block!important;width:100%!important;margin:12px 0 0!important;padding:10px 4px 0!important;border:0!important;border-top:1px solid rgba(248,244,238,.18)!important;border-radius:0!important;background:transparent!important;color:#F2B48C!important;-webkit-text-fill-color:#F2B48C!important;font:600 13px/1.4 var(--f-texto,system-ui)!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;text-decoration:underline;text-underline-offset:3px;cursor:pointer;opacity:1!important}'+
      '#carrito .cr-sube-mix:hover{color:#fff!important;-webkit-text-fill-color:#fff!important}';
    document.head.appendChild(st);
  })();
  // 17/12 Nacho: seguro de envío como MenLab ($1.990, se cobra en cada caja). Es un upsell de Puentify por plan:
  // el carrito lo deja tildado o no y lo pasa con upsell_ids al formulario de Puentify.
  var SEG={68884389265658:'cmxs56jia0000l607hp2dwda2',68884389298426:'cmxs56ysk0002lb08majeqcg9',68884389331194:'cmxs575xt0001kw08wm9zrznz',68884389363962:'cmxs57d280004kw08ye2k33dv',68884389396730:'cmxs57k5e0005lb083dfroqg7',68884389429498:'cmxs57rb30007kw085x71gbnu',68884389462266:'cmxs58cu30003l607179zezas',68884389495034:'cmxs58jz60006l607n5f1zsvi',68884389527802:'cmxs58r330002l207ey8tfzwp',68884389560570:'cmxs593ix0005l207mi0tsg4b',68884389593338:'cmxs59ana0009l60787yioyku'};
  var SEG_PRECIO=1990, seguro=false; try{ seguro=localStorage.getItem('pulso_seguro')==='1'; }catch(e){}
  var subio=false; // 17/12 Nacho: si ya subió de pack con la barra, no se le vuelve a ofrecer
  function seguroBox(){
    var box=$('crSeguro'); if(box) return box;
    var item=cr.querySelector('.cr-item'); if(!item) return null;
    box=document.createElement('label'); box.id='crSeguro'; box.className='cr-seg';
    box.innerHTML='<img class="cr-seg-ico" src="https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-regalos-web-envio.webp" alt="" loading="lazy"><span class="cr-seg-txt"><b>Seguro de envío</b> <em>'+plata(SEG_PRECIO)+'</em><small>Pagamos un seguro adicional para que recibas tu paquete en las mejores condiciones.</small></span><input type="checkbox" id="crSeguroIn"><span class="cr-seg-sw" aria-hidden="true"></span>';
    var pie=$('crPie'); if(pie) pie.insertBefore(box,pie.firstChild); else item.parentNode.insertBefore(box,item.nextSibling); /* 18/12 Nacho (como MenLab): el seguro pegado al precio final y al botón */
    var st=document.createElement('style'); st.textContent='#carrito .cr-seg{display:flex;align-items:center;gap:12px;margin:12px 20px 0;padding:12px 14px;border:1px solid #e8dbc6;border-radius:14px;background:#fffdfa;cursor:pointer}#carrito .cr-seg-ico{flex:0 0 52px;width:52px;height:52px;object-fit:contain;border-radius:10px;background:#f3e9dc;padding:4px}#carrito .cr-seg-txt{flex:1;font-size:14px;color:#35261B;line-height:1.3}#carrito .cr-seg-txt em{font-style:normal;color:#b4633a;font-weight:700;margin-left:4px}#carrito .cr-seg-txt small{display:block;font-size:12px;color:#795138;margin-top:2px}#carrito .cr-seg input{position:absolute;opacity:0;width:0;height:0}#carrito .cr-seg-sw{position:relative;flex:0 0 44px;height:24px;border-radius:20px;background:#d9c6b2;transition:background .25s}#carrito .cr-seg-sw::before{content:"";position:absolute;left:2px;top:2px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .25s}#carrito .cr-seg input:checked+.cr-seg-sw{background:#b4633a}#carrito .cr-seg input:checked+.cr-seg-sw::before{transform:translateX(20px)}#carrito .cr-baja{position:absolute;top:8px;right:52px}';
    document.head.appendChild(st);
    var inp=box.querySelector('input'); inp.checked=seguro;
    inp.addEventListener('change',function(){ seguro=inp.checked; try{ localStorage.setItem('pulso_seguro',seguro?'1':'0'); }catch(e){} pintar(); });
    return box;
  }
  function sube(k,now){
    var box=cr.querySelector('.cr-envio'); if(!box) return;
    box.classList.add('cr-sube');
    box.hidden=subio; if(subio) return;
    // 16/12 Nacho: va abajo de todo lo que ya se lleva, después de «¿Necesitás factura A?»
    var fac=$('crCuit'); if(fac&&fac.nextSibling!==box) fac.parentNode.insertBefore(box,fac.nextSibling);
    if(fac){ fac.hidden=true; fac.style.display='none'; } /* 16/12 Nacho: sin «¿Necesitás factura A?», distrae */
    var stp=cr.querySelector('.cr-step'); if(stp){ stp.hidden=true; stp.style.display='none'; } /* 16/12 Nacho: sin el − 30 tazas +, queda solo el botón de la barra */
    var top=+pack('4').dataset.p, p3=+pack('3').dataset.p, sig=pack(String(+k+1));
    var tit, btn='';
    if(sig){
      var d=+sig.dataset.p-now;
      tit=d>0 ? 'Te faltan <em>'+plata(d)+'</em> y te llevás <em>'+nb(SUBE_TXT[k])+'</em>'
              : 'Por el mismo precio te llevás <em>'+nb(SUBE_TXT[k])+'</em>';
      btn='<button type="button" class="cr-sube-btn" id="crSubeBtn">'+(d>0?'Sumar '+(TAZAS[+k+1]-TAZAS[k])+' tazas'+(k==='2'?' + envío gratis + tote bag<br>':' ')+'por solo '+plata(d):'Pasarme a 30 tazas')+'</button>';
    } else {
      tit='Tenés el pack más completo: <em>90 tazas y 7 regalos</em>';
    }
    var w=Math.min(100,Math.round(now/top*100)), x3=Math.round(p3/top*100);
    box.innerHTML=
      '<div class="cr-sube-top"><span class="cr-sube-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.4-3.3-5.5-4.2-5.5-1.6C6.5 8 9.6 8 12 8zm0 0c1.4-3.3 5.5-4.2 5.5-1.6C17.5 8 14.4 8 12 8z"/></svg></span>'+
      '<div><p class="cr-sube-tit" id="crEnvioTxt">'+tit+'</p></div></div>'+
      '<div class="cr-sube-barra" role="img" aria-label="Pack elegido: '+TAZAS[k]+' tazas"><i style="width:'+w+'%"></i>'+
      '<span class="cr-sube-pt'+(now>=p3?' ok':'')+'" style="left:'+x3+'%"><span>60 tazas</span></span>'+
      '<span class="cr-sube-pt'+(now>=top?' ok':'')+'" style="left:100%"><span>90 tazas</span></span></div>'+btn;   // 17/12 Nacho: con el de 30, ofrecer pasar al de 60 con «uno de cada uno»
    var m=$('crSubeMix');
    if(m) m.addEventListener('click',function(){
      subio=true; elegirPack('3');
      try{ var ch=document.querySelector('.sabor[data-sabor="mixto"]'); if(ch) ch.click(); }catch(e){}   // variante «uno de cada uno» (68884389495034)
      pintar(); try{ $('crSubNow').focus({preventScroll:true}); }catch(e){} });
    var b=$('crSubeBtn');
    if(b) b.addEventListener('click',function(){ subio=true; elegirPack(String(+kActual()+1)); pintar(); try{ $('crSubNow').focus({preventScroll:true}); }catch(e){} });
  }
  // 17/12 Nacho (calco IM8): «Tu kit de bienvenida» en fila de fotos, con precio tachado y «Gratis»
  var KIT={2:[['cafe','15 tazas de regalo'],['taza','Taza del Club'],['caja','Caja del Club']],
           3:[['cafe2','30 tazas de regalo'],['taza','Taza del Club'],['caja','Caja del Club'],['tote','Tote bag'],['envio','Envío gratis en tu 1ª caja']],
           4:[['cafe3','45 tazas de regalo'],['taza2','2 tazas del Club'],['caja','Caja del Club'],['tote','Tote bag'],['envio','Envío gratis en tu 1ª caja']]};
  var KF={cafe:'img-pack-oficial-sel-lb.webp',cafe2:'img-pack-oficial-x2-lb.webp',cafe3:'img-pack-oficial-x3-lb.webp',taza:'img-regalos-web-taza-pulso.webp',taza2:'img-regalos-web-taza-pulso.webp',caja:'img-regalos-web-caja-club.webp?v=2',tote:'img-regalos-web-tote.webp?v=2',stk:'img-regalos-web-stickers.webp',envio:'img-regalos-web-envio.webp'};
  var KV={taza:9900,taza2:19800,caja:7900,tote:14900,stk:3900,envio:0};
  function kit(k, ahorroCafe){
    var box=$('crKit'), item=document.querySelector('#carrito .cr-item');
    if(!box&&item){ box=document.createElement('div'); box.id='crKit'; box.className='cr-kit'; item.parentNode.insertBefore(box,item.nextSibling);
      var st=document.createElement('style'); st.textContent='#carrito .cr-kit{margin:0 20px 12px;padding:12px 0 0;border-top:1px solid #e8dbc6}#carrito .cr-kit-t{font-size:11.5px;letter-spacing:.08em;color:#795138;margin:0 0 10px}#carrito .cr-kit-f{display:flex;gap:8px}#carrito .cr-kit-f>div{flex:1;min-width:0;text-align:center;font-size:11.5px;line-height:1.25;color:#35261b}#carrito .cr-kit-f img{width:100%;max-width:84px;margin:0 auto 4px!important;aspect-ratio:1;object-fit:contain;background:#f3e9dc;border-radius:10px;display:block;margin-bottom:4px}#carrito .cr-kit-f s{color:#9a8572}#carrito .cr-kit-f b{color:#b4633a}#carrito .cr-ahorro-tot{display:flex;justify-content:space-between;font-size:14px;color:#b4633a;margin:0 0 6px}'; document.head.appendChild(st); }
    if(!box) return;
    var it2=document.querySelector('#carrito .cr-item'); if(it2&&box.previousElementSibling!==it2) it2.parentNode.insertBefore(box,it2.nextSibling);
    var L=KIT[k]; if(!L){ box.hidden=true; tot(0); return; } box.hidden=false;
    var sum=0;
    /* 18/12 Nacho (como IM8): cada regalo es una fila más del carrito, con su foto, tachado y GRATIS */
    var html=L.map(function(r){ var v=r[0].indexOf('cafe')===0?ahorroCafe:(KV[r[0]]||0); sum+=v;
      return '<div class="cr-rg"><img src="'+CDN+KF[r[0]]+'" alt="" loading="lazy"><span class="cr-rg-n">'+r[1]+'</span><span class="cr-rg-p">'+(v?'<s>'+plata(v)+'</s>':'')+'<b>GRATIS</b></span></div>'; }).join('');
    box.innerHTML='<div class="cr-rgs">'+html+'</div>';
    if(!$('crFilasCss')){ var fs=document.createElement('style'); fs.id='crFilasCss'; fs.textContent='#carrito .cr-kit{border-top:0!important;padding:0!important;margin:0!important;background:#fbf5ec;border-left:1px solid #e8dbc6;border-right:1px solid #e8dbc6;border-bottom:1px solid #e8dbc6;border-radius:0 0 16px 16px}#carrito .cr-item:has(+ .cr-kit:not([hidden])){border-bottom:0!important;border-radius:0!important}#carrito .cr-rgs{display:flex;flex-direction:column}#carrito .cr-rg{display:grid;grid-template-columns:38px 1fr auto;gap:10px;align-items:center;padding:6px 16px;margin:0;min-height:0;border-top:1px solid #efe4d3}#carrito .cr-rg img{width:38px;height:38px;margin:0!important;object-fit:contain;background:#f3e9dc;border-radius:10px}#carrito .cr-rg-n{font-size:13.5px;line-height:1.25;color:#35261b}#carrito .cr-rg-p{text-align:right;font-size:12px;line-height:1.2}#carrito .cr-rg-p s{display:block;color:#9a8572}#carrito .cr-rg-p b{color:#b4633a;letter-spacing:.04em}'; document.head.appendChild(fs); }
    tot(sum);
  }
  function tot(v){
    var sub=document.querySelector('#carrito .cr-sub'); if(!sub) return; var r=$('crAhorroTot');
    if(!r){ r=document.createElement('div'); r.id='crAhorroTot'; r.className='cr-ahorro-tot'; sub.parentNode.insertBefore(r,sub); }
    r.hidden=!v; r.innerHTML='<span>✦ Ahorro total</span><b>'+plata(v)+'</b>';
  }
  // 17/12 Nacho: el carrito igual al calco de IM8 que eligió (tarjeta «Suscripción», kit con fotos, botón simple, una línea abajo)
  function im8(k){
    if(!$('crIm8Css')){ var st=document.createElement('style'); st.id='crIm8Css'; st.textContent='#carrito #crPie #crSeguro.cr-seg{margin:0 0 10px!important;padding:8px 12px!important;border-color:#e3cbb0!important;background:#fbf5ec!important}#carrito #crPie #crSeguro small{font-size:11.5px!important}#carrito .cr-item:has(+ .cr-kit[hidden]),#carrito .cr-item:has(+ #crUpCard){border-bottom:1px solid #e8dbc6!important;border-radius:0 0 16px 16px!important;padding-bottom:14px!important}#carrito .cr-item:has(+ .cr-kit[hidden]),#carrito .cr-item:has(+ .cr-seg){border-bottom:1px solid #e8dbc6!important;border-radius:0 0 16px 16px!important;padding-bottom:14px!important}'+
      '#carrito #crDesc{background:#F3E9DC!important;color:#35261B!important;font-size:13px!important;letter-spacing:0!important;text-transform:none!important;padding:9px 16px!important;text-align:center}'+
      '#carrito #crSusHead{margin:14px 16px 0;border:1px solid #E8DBC6;border-bottom:0;border-radius:16px 16px 0 0;padding:14px 14px 4px;background:#FFFDFA}#carrito #crSusHead b{display:block;font-size:15px;color:#35261B}#carrito #crSusHead span{font-size:12px;color:#2f7d4f}'+
      '#carrito .cr-item{margin:0 16px!important;border-left:1px solid #E8DBC6;border-right:1px solid #E8DBC6;padding:10px 14px 6px!important;background:#FFFDFA}'+
      '#carrito #crKit{margin:0 16px 14px!important;border:1px solid #E8DBC6;border-top:1px dashed #E8DBC6;border-radius:0 0 16px 16px;padding:12px 14px!important;background:#FFFDFA}'+
      '#carrito .cr-sube{background:transparent!important;border:0!important;padding:0 16px 14px!important;margin:0!important;box-shadow:none!important}#carrito .cr-sube .cr-sube-top,#carrito .cr-sube .cr-sube-barra{display:none!important}'+
      '#carrito .cr-sube .cr-sube-btn{width:100%!important;min-height:48px!important;border:1px solid #35261B!important;border-radius:40px!important;background:#FFFDFA!important;color:#35261B!important;font-weight:500!important;line-height:1.3!important;padding:8px 14px!important}'+
      '#carrito #crRen{display:none!important}'+
      '#carrito #crSusHead,#carrito .cr-item,#carrito #crKit{background:#FBF5EC!important}'+
      '#carrito .cr-item{position:relative}#carrito .cr-precio{position:absolute;top:12px;right:14px;margin:0!important;display:flex;flex-direction:column;align-items:flex-end;text-align:right}#carrito .cr-precio s{margin:0!important}'+
      '#carrito .cr-info{padding-right:92px}#carrito #crSabor{display:none!important}#carrito .cr-baja{display:none!important}'+
      '#carrito .cr-tacho{position:absolute!important;right:14px!important;bottom:12px!important;top:auto!important}'+
      '#carrito .cr-step{display:inline-flex!important;align-items:center;gap:6px;border:1.5px solid #35261B;border-radius:40px;padding:3px;margin-top:8px;background:#FFFDFA}#carrito .cr-step button{width:34px;height:34px;border-radius:50%;border:0;background:#F3E9DC;color:#35261B}#carrito .cr-step button:disabled{opacity:.35}#carrito .cr-step span{font-weight:600;font-size:14px;min-width:64px;text-align:center}'+
      '#carrito .cr-kit-t{font-size:13.5px!important;font-weight:700!important;color:#35261B!important;letter-spacing:.06em!important}'+
      '#carrito #crDesc{background:#B4633A!important;color:#fff!important;font-weight:600!important;font-size:13.5px!important}'+
      '#carrito .cr-sube{display:none!important}#carrito #crUp{display:none!important}'+
      '#carrito #crUpCard{margin:0 16px 14px;border:2px solid #B4633A;border-radius:18px;overflow:hidden;background:#FFFDFA;box-shadow:0 6px 18px rgba(180,99,58,.14)}'+
      '#carrito #crUpCard .up-tag{background:#B4633A;color:#fff;font:700 11.5px/1 var(--f-texto,system-ui);letter-spacing:.08em;padding:8px 14px}'+
      '#carrito #crUpCard .up-row{display:grid;grid-template-columns:88px 1fr;gap:12px;padding:12px 14px 4px;align-items:center}'+
      '#carrito #crUpCard .up-row img{width:88px;height:88px;object-fit:contain;background:#F3E9DC;border-radius:12px}'+
      '#carrito #crUpCard .up-tit{font:700 16px/1.25 var(--f-texto,system-ui);color:#35261B;margin:0}'+
      '#carrito #crUpCard .up-mas{list-style:none;margin:6px 0 0;padding:0;font-size:13px;line-height:1.5;color:#35261B}#carrito #crUpCard .up-mas li::before{content:"+ ";color:#B4633A;font-weight:700}'+
      '#carrito #crUpCard .up-pie{display:flex;align-items:center;gap:10px;padding:8px 14px 14px}#carrito #crUpCard .up-pre{flex:1;font-size:13px;color:#795138;line-height:1.3}#carrito #crUpCard .up-pre b{display:block;font-size:20px;color:#35261B}'+
      '#carrito #crUpCard button{min-height:48px;padding:0 18px;border:0;border-radius:40px;background:#B4633A;color:#fff;font:700 14px var(--f-texto,system-ui);cursor:pointer}'+
      '#carrito .cr-head{padding:10px 16px!important;min-height:0!important}#carrito .cr-head h2{font-size:22px!important;margin:0!important}#carrito .cr-x{width:38px!important;height:38px!important}'+
      '#carrito #crDesc{padding:7px 14px!important}#carrito #crSusHead{margin-top:10px!important;padding:10px 14px 0!important}#carrito #crSusHead b{font-size:14px!important}'+
      '#carrito .cr-item{grid-template-columns:72px minmax(0,1fr)!important;padding:8px 14px 6px!important}#carrito .cr-foto{width:72px!important}#carrito .cr-foto img{width:72px!important;height:72px!important}'+
      '#carrito .cr-nombre{font-size:20px!important;line-height:1.1!important}#carrito .cr-acento{font-size:14px!important;margin:0!important}#carrito .cr-det{font-size:13px!important;margin:2px 0 0!important}#carrito #crTaza{font-size:12px!important}'+
      '#carrito .cr-step{margin-top:4px!important;padding:2px!important}#carrito .cr-step button{width:30px!important;height:30px!important}'+
      '#carrito #crKit{padding:10px 14px!important}#carrito .cr-kit-t{margin:0 0 6px!important}#carrito .cr-kit-f img{max-width:58px!important}'+
      '#carrito .cr-seg{margin-top:0!important;padding:9px 12px!important}'+
      '#carrito .cr-pie{padding:10px 16px!important}#carrito .cr-sub-lbl{font-size:18px!important}#carrito .cr-sub-tot{font-size:18px!important}#carrito .cr-ahorro-tot{margin:0 0 2px!important;font-size:14px!important}#carrito #crPagar{min-height:50px!important;margin-top:8px!important}#carrito .cr-confianza{margin-top:6px!important}#carrito .cr-cupo{margin:4px 0 0!important;font-size:12px!important}'+
      '#carrito #crUpCard .up-env{color:#2f7d4f;background:#E6F2EA;border-radius:6px;padding:1px 6px}'+
      '#carrito .cr-pie{padding:8px 16px 10px!important}#carrito .cr-sub{margin:0!important;line-height:1.15!important}#carrito .cr-sub-lbl,#carrito .cr-sub-tot{font-size:17px!important}#carrito .cr-ahorro-tot{margin:0!important;line-height:1.2!important;font-size:13.5px!important}#carrito #crPagar{min-height:46px!important;margin-top:6px!important;font-size:14px!important}#carrito .cr-confianza{margin-top:4px!important;padding:0!important;gap:0!important}#carrito .cr-confianza svg{display:none!important}#carrito .cr-confianza span{font-size:12px!important}#carrito .cr-cupo{margin:2px 0 0!important}'+
      '#carrito .cr-foto{width:72px!important;height:72px!important;background:#F3E9DC!important;border-radius:12px!important;overflow:hidden!important;align-self:start}#carrito .cr-foto img{width:100%!important;height:100%!important;object-fit:contain!important;border-radius:0!important;background:transparent!important}'+
      '#carrito #crSusHead{padding:8px 14px 0!important;margin-top:8px!important}#carrito #crSusHead span{font-size:11.5px!important}'+
      '#carrito #crKit{padding:8px 14px!important}#carrito .cr-kit-t{font-size:12.5px!important;margin:0 0 4px!important}#carrito .cr-kit-f img{max-width:46px!important}#carrito .cr-kit-f>div{font-size:11px!important}'+
      '#carrito .cr-seg{padding:7px 12px!important}#carrito .cr-seg small{display:block!important;font-size:11.5px!important;line-height:1.35!important;color:#795138!important;margin-top:2px!important}#carrito .cr-seg-ico{flex-basis:38px!important;width:38px!important;height:38px!important}'+
      '#carrito #crUpCard{margin-bottom:10px!important}#carrito #crUpCard .up-tag{padding:6px 12px!important;font-size:10.5px!important}#carrito #crUpCard .up-row{grid-template-columns:62px 1fr!important;gap:10px!important;padding:8px 12px 0!important}#carrito #crUpCard .up-row img{width:62px!important;height:62px!important}#carrito #crUpCard .up-tit{font-size:14.5px!important}#carrito #crUpCard .up-mas{margin-top:3px!important;font-size:12px!important;line-height:1.4!important}#carrito #crUpCard .up-pie{padding:6px 12px 10px!important}#carrito #crUpCard .up-pre b{font-size:17px!important}#carrito #crUpCard button{min-height:40px!important;padding:0 16px!important}'+
      '#carrito .cr-head{padding:6px 16px!important}#carrito .cr-x{width:34px!important;height:34px!important}#carrito #crDesc{padding:6px 14px!important}'+
      '#carrito .cr-det{margin:0!important;line-height:1.3!important}#carrito .cr-fila-taza{margin:0!important}#carrito .cr-acento{margin:0 0 2px!important}#carrito .cr-step{margin-top:2px!important}'+
      '#carrito .cr-seg{margin-bottom:12px!important}#carrito #crUpCard{margin-top:0!important}'+
      '#carrito .cr-ahorro-tot{margin:0 0 6px!important}'+
      '#carrito .cr-pie{background:#F3E9DC!important}#carrito .cr-ahorro-tot{font-weight:700!important;font-size:15px!important;color:#8A4A26!important}';
      document.head.appendChild(st); }
    var it=document.querySelector('#carrito .cr-item'); if(!it) return;
    var h=$('crSusHead'); if(!h){ h=document.createElement('div'); h.id='crSusHead'; h.innerHTML='<b>Suscripción</b><span>Llega cada 28 días · Cancelás con un clic, cuando quieras</span>'; }
    if(h.nextElementSibling!==it) it.parentNode.insertBefore(h,it);
    $('crDesc').hidden=false; /* 18/12 Nacho: la barra del envío gratis con autito, color y el monto */
    var VAN='<svg class="cr-van" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 7h12v9H2zM14 10h4.5l3.5 3.5V16h-8"/><circle cx="6" cy="17" r="1.8" fill="#B4633A"/><circle cx="17.5" cy="17" r="1.8" fill="#B4633A"/></svg>', GR='<span class="cr-gratis">viaja gratis</span> <span class="cr-monto">(ahorrás hasta $15.200)</span>';
    $('crDesc').innerHTML={1:'Con 30 tazas te llevás el doble y 3 regalos',2:VAN+'Sumá 30 tazas más y tu 1ª caja '+GR,3:VAN+'Tu 1ª caja '+GR,4:VAN+'Tu 1ª caja '+GR}[k]||'';
    if(!$('crVanCss')){ var vs=document.createElement('style'); vs.id='crVanCss'; vs.textContent='#carrito #crDesc{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 6px;line-height:1.3}#carrito .cr-van{width:22px;height:22px;flex:none;animation:crVan 1.6s ease-in-out infinite}@keyframes crVan{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}@media (prefers-reduced-motion:reduce){#carrito .cr-van{animation:none}}#carrito .cr-gratis{background:#DDEFD6;color:#24561F;font-weight:800;border-radius:20px;padding:2px 9px;letter-spacing:.02em;text-transform:uppercase;font-size:12px}#carrito .cr-monto{font-weight:500;opacity:.9;font-size:12.5px}'; document.head.appendChild(vs); }
    var sab=($('crSabor').textContent||'').replace(/^.*?·\s*/,'').replace(/^Sabor\s+/,'');
    var L2={2:['Comprá 15 tazas,','llevate 30'],3:['Comprá 30 tazas,','llevate 60'],4:['Comprá 45 tazas,','llevate 90']}[k];
    if(L2){ var hh=L2[0]+' '+L2[1].replace(' ','&nbsp;'); if($('crDet').innerHTML!==hh) $('crDet').innerHTML=hh; }
    upCard(k);
    var cf=document.querySelector('#carrito .cr-confianza span'); if(cf&&cf.textContent!=='Garantía de 30 días') cf.textContent='Garantía de 30 días';
  }
  // 17/12 Nacho: «más marketinero, que llame la atención» — tarjeta de subir de pack con foto, lo que suma y botón lleno
  function upCard(k){
    var U={1:['img-pack-oficial-sel-lb.webp','Comprá 15 tazas, llevate 30','Por el mismo precio',['15 tazas más','Taza del Club','Caja del Club'],'Pasarme'],
           2:['img-pack-oficial-x2-lb.webp','Comprá 30 tazas, llevate 60','+ $28.000',['30 tazas más','<b class="up-env">Envío gratis en tu primera caja</b>','Tote bag de regalo'],'Sumar'],
           3:['img-pack-oficial-x3-lb.webp','Comprá 45 tazas, llevate 90','+ $24.100',['30 tazas más','2ª taza del Club, para regalar','El mejor precio por taza'],'Sumar']}[k];
    var box=$('crUpCard'), kit=$('crKit'), sg=$('crSeguro');
    if(!U||subio){ if(box) box.hidden=true; return; }
    if(!box){ box=document.createElement('div'); box.id='crUpCard'; }
    var ref=(kit&&!kit.hidden?kit:document.querySelector('#carrito .cr-item')); if(ref&&box.previousElementSibling!==ref) ref.parentNode.insertBefore(box,ref.nextSibling);
    box.hidden=false;
    var h='<div class="up-tag">MEJORÁ TU PACK</div><div class="up-row"><img src="'+CDN+U[0]+'" alt=""><div><p class="up-tit">'+U[1]+'</p><ul class="up-mas">'+U[3].map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div></div><div class="up-pie"><span class="up-pre">'+(k==='1'?'Solo por hoy':'Por solo')+'<b>'+U[2].replace('+ ','')+'</b></span><button type="button" id="crUpGo">'+U[4]+' →</button></div>';
    if(box.innerHTML!==h){ box.innerHTML=h; $('crUpGo').addEventListener('click',function(){ var b=$('crSubeBtn'); if(b) b.click(); else { subio=true; elegirPack(String(+k+1)); pintar(); } }); }
  }
  var ultK=null;
  function pintar(){
    var k=kActual(), c=pack(k); if(!c) return;
    if(ultK&&+k<+ultK) subio=false; ultK=k; /* 18/12 Nacho: si vuelve a un pack más chico, el upsell aparece de nuevo */
    var s=saborValido(k,saborActual());
    var now=+c.dataset.p, was=+c.dataset.was||0, ren=+c.dataset.renov||now, off=was>now?Math.floor((1-now/was)*100+1e-9):0;
    $('crTitulo').textContent='Tu carrito ('+(vacio?0:1)+')';
    $('crLleno').hidden=vacio; $('crVacio').hidden=!vacio; $('crPie').hidden=vacio;
    if(vacio){ $('crEmpezar').textContent='Empezar con 30 tazas — '+plata(+pack('2').dataset.p); return; }
    $('crDesc').hidden=!off; $('crDesc').textContent='Precio de lanzamiento aplicado';
    $('crDiv').hidden=true; $('crDiv').style.display='none'; /* 16/12 Nacho: sin «Llega cada 28 días» arriba */
    $('crDet').innerHTML={1:'Pote chico · 15 tazas',2:'Comprá 15 tazas,<br>llevate 30',3:'Comprá 30 tazas,<br>llevate 60',4:'Comprá 45 tazas,<br>llevate 90'}[k];
    $('crSabor').textContent=({1:'',2:'1 pote · ',3:'2 potes · ',4:'3 potes · '}[k])+((s==='mixto'&&LINEA_MIX[k])||LINEA[s]);
    var f=FOTO_SABOR[s]||FOTO[k]; if($('crFotoImg').getAttribute('src')!==f) $('crFotoImg').src=f;
    $('crFotoImg').alt='Pulso Café + Adaptógenos · '+NOM[k];
    $('crNow').textContent=plata(now); $('crWas').textContent=was?plata(was):''; $('crWas').hidden=!was;
    $('crTaza').textContent='$'+c.dataset.taza+' por taza';
    $('crAhorro').hidden=true; $('crAhorroTxt').textContent='Ahorrás '+plata(was-now);
    var rg=$('crRegalo'); rg.hidden=true; kit(k, was-now); im8(k);
    $('crSorpresa').hidden=true;
    $('crCant').textContent=CORTO[k];
    $('crMenos').disabled=k==='1'; $('crMas').disabled=k==='4';
    $('crMenos').setAttribute('aria-label','Pack más chico'); $('crMas').setAttribute('aria-label','Pack más grande');
    $('crClub').hidden=true;
    // 16/12 Nacho: barra «te faltan $X y te llevás…» arriba del carrito + botón de un click (reemplaza al bloque crUp)
    $('crUp').hidden=true;
    // 17/12 Nacho: un «−» al lado del tacho para volver al pack anterior sin vaciar el carrito
    var tacho=$('crTacho'), menos=$('crBajaPack');
    if(tacho&&!menos){ menos=document.createElement('button'); menos.type='button'; menos.id='crBajaPack'; menos.className='cr-baja';
      menos.innerHTML='<span aria-hidden="true">−</span>'; tacho.parentNode.insertBefore(menos,tacho);
      menos.addEventListener('click',function(){ var kk=+kActual(); if(kk>1){ elegirPack(String(kk-1)); pintar(); } });
      var st=document.createElement('style'); st.textContent='#carrito .cr-baja{width:34px;height:34px;border-radius:50%;border:1px solid #e8dbc6;background:#fffdfa;color:#35261B;font:400 22px/1 var(--f-texto,system-ui);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;margin-right:6px}#carrito .cr-baja:hover{background:#f8efe3}#carrito .cr-baja[hidden]{display:none}'; document.head.appendChild(st); }
    if(menos){ menos.hidden=(k==='1'); menos.setAttribute('aria-label','Volver a '+CORTO[+k-1]); menos.title='Volver a '+CORTO[+k-1]; }
    sube(k,now);
    $('crOff').hidden=true; /* 17/12 Nacho: el «tazas de regalo» ya está arriba */
    seguroBox(); var segS=seguro?SEG_PRECIO:0; /* 18/12: el subtotal suma el seguro, igual que el checkout */
    $('crSubWas').textContent=was?plata(+was+segS):''; $('crSubWas').hidden=!was;
    $('crSubNow').textContent=plata(+now+segS);
    var sg=seguro?' + '+plata(SEG_PRECIO)+' de seguro':'';
    $('crRen').textContent='Se renueva cada 28 días a '+plata(ren)+' + envío. Cancelás con un clic.';
    
    $('crCupo').hidden=false;
    $('crPagar').setAttribute('href','/checkout');
  }

  function focables(){ return [].filter.call(cr.querySelectorAll('button,a[href],summary,input'),function(x){return !x.disabled&&x.offsetParent!==null;}); }
  function abrir(){
    vacio=false; pintar();
    if(abierto) return; abierto=true; focoPrevio=document.activeElement;
    var barra=window.innerWidth-document.documentElement.clientWidth; if(barra>0) document.body.style.paddingRight=barra+'px';
    document.documentElement.classList.add('cr-lock');
    var cu=cr.querySelector('.cr-cuerpo'); if(cu) cu.scrollTop=0;
    fondo.classList.add('on'); cr.classList.add('on'); cr.setAttribute('aria-hidden','false');
    requestAnimationFrame(function(){ try{$('crX').focus({preventScroll:true});}catch(e){} });
  }
  function cerrar(){
    if(!abierto) return; abierto=false;
    fondo.classList.remove('on'); cr.classList.remove('on'); cr.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('cr-lock'); document.body.style.paddingRight='';
    if(focoPrevio&&focoPrevio.focus){ try{focoPrevio.focus({preventScroll:true});}catch(e){} }
  }
  // v52 (18/12, Nacho: carrito → checkout → atrás → no deja volver a pagar): al volver con «atrás» el navegador
  // restaura la página con el botón trabado (yendo=true). Se suelta al volver y, por las dudas, a los 4 s.
  function soltar(){ yendo=false; var b=$('crPagar'); if(b){ b.classList.remove('cargando'); b.removeAttribute('aria-busy'); } }
  window.addEventListener('pageshow',function(){ soltar(); });
  function pagar(e){
    if(e){ e.preventDefault(); e.stopPropagation(); }
    if(yendo) return; yendo=true;
    var k=kActual(), s=saborValido(k,saborActual()), g=V[k]||V[2], id=g[s]||g.original;
    var b=$('crPagar'); b.classList.add('cargando'); b.setAttribute('aria-busy','true');
    var props={'Landing':window.PULSO_D||'general'}; if(REG_PROP[k]) props['Regalos']=REG_PROP[k];
    var attrs={'Landing':window.PULSO_D||'general'};
    var cuit=$('crCuitIn'); if(cuit&&cuit.value&&!$('crCuitMsg').classList.contains('mal')) attrs['CUIT factura A']=cuit.value;
    var mail=''; try{ mail=localStorage.getItem('pulso_mail')||''; }catch(x){}
    // 17/12: la suscripción la cobra PUENTIFY (Mercado Pago, renovación cada 28 días): el botón va a su formulario
    // de la tienda (/pages/suscripcion-form, lo dibuja puentify.app/api/public/checkout/page.js) con la variante elegida.
    var q='variant_id='+id+'&freq_value=28&freq_type=days&quantity=1'+
      (seguro&&SEG[id]?'&upsell_ids='+SEG[id]:'')+
      '&image='+encodeURIComponent((FOTO[k]||'').split('?')[0])+'&title='+encodeURIComponent(({1:'Pote chico · 15 tazas',2:'Comprá 15 tazas, llevate 30',3:'Comprá 30 tazas, llevate 60',4:'Comprá 45 tazas, llevate 90'})[k]);
    try{ if(window.fbq) fbq('track','InitiateCheckout',{content_name:NOM[k],value:+pack(k).dataset.p,currency:'ARS'}); }catch(x){}
    q+=(window.PULSO_ATRIB?window.PULSO_ATRIB():'');
    location.href='/pages/suscripcion-form?'+q;
    setTimeout(soltar,4000);
    return;
    var J={'Content-Type':'application/json','Accept':'application/json'};
    fetch('/cart/clear.js',{method:'POST',headers:J})
      .then(function(){ return fetch('/cart/add.js',{method:'POST',headers:J,body:JSON.stringify({items:[{id:id,quantity:1,properties:props}]})}); })
      .then(function(r){ if(!r.ok) throw new Error('add'); return fetch('/cart/update.js',{method:'POST',headers:J,body:JSON.stringify({attributes:attrs})}); })
      .then(function(){ location.href='/checkout'+(mail?'?checkout[email]='+encodeURIComponent(mail):''); })
      .catch(function(){ location.href='/cart/'+id+':1'; });
    setTimeout(function(){ yendo=false; b.classList.remove('cargando'); b.removeAttribute('aria-busy'); },8000);
  }

  $('crX').addEventListener('click',cerrar);
  fondo.addEventListener('click',cerrar);
  document.addEventListener('keydown',function(e){
    if(!abierto) return;
    if(e.key==='Escape'){ e.preventDefault(); cerrar(); return; }
    if(e.key==='Tab'){ var f=focables(); if(!f.length) return; var a=f[0], z=f[f.length-1];
      if(!cr.contains(document.activeElement)){ e.preventDefault(); a.focus(); }
      else if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); }
      else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); } }
  });
  $('crMenos').addEventListener('click',function(){ elegirPack(String(+kActual()-1)); pintar(); });
  $('crMas').addEventListener('click',function(){ elegirPack(String(+kActual()+1)); pintar(); });
  $('crUpBtn').addEventListener('click',function(){ elegirPack(String(+kActual()+1)); pintar(); try{$('crSubNow').focus({preventScroll:true});}catch(e){} });
  $('crTacho').addEventListener('click',function(){ vacio=true; pintar(); });
  $('crEmpezar').addEventListener('click',function(){ vacio=false; elegirPack('2'); pintar(); });
  $('crSeguir').addEventListener('click',cerrar);
  $('crPagar').addEventListener('click',pagar);
  // el widget manda: cada cambio de pack o sabor repinta (después del carrito viejo)
  [].forEach.call(document.querySelectorAll('.pk,.sabor'),function(b){ b.addEventListener('click',function(){ if(abierto) setTimeout(pintar,0); }); });
  // «Quiero empezar» abre el carrito con el pack y el sabor elegidos
  var cta=$('ctaPack'); if(cta){ var c2=cta.cloneNode(true); cta.parentNode.replaceChild(c2,cta); c2.addEventListener('click',function(e){ e.preventDefault(); abrir(); }); }
  window.abrirCarrito=abrir; window.cerrarCarrito=cerrar; window.pagarPulso=pagar;
})();
