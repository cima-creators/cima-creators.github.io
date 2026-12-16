/* Pulso · carrito lateral de la landing, conectado a Shopify (14/12).
   Lee el pack elegido (.pk.on: data-k/p/was/taza/renov) y el sabor del selector, se pinta igual que el
   carrito de la maqueta (calco Grüns) y «Pagar seguro» agrega la variante al carrito de Shopify y va al checkout.
   Reemplaza al carrito viejo de 1-2 cajas: los botones se clonan para soltarle los listeners viejos. */
(function(){
  var cr=document.getElementById('carrito'), fondo=document.getElementById('crFondo'); if(!cr||!fondo) return;
  var $=function(i){return document.getElementById(i);};
  var CDN='https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-';
  var V={1:{original:68884389265658,chocolate:68884389298426},
         2:{original:68884389331194,chocolate:68884389363962,mixto:68884389396730},
         3:{original:68884389429498,chocolate:68884389462266,mixto:68884389495034},
         4:{original:68884389527802,chocolate:68884389560570,mixto:68884389593338}};
  var NOM={1:'Pote chico',2:'Comprá 1, llevás 2',3:'Comprá 2, llevás 4',4:'Comprá 3, llevás 6'}, CORTO={1:'15 tazas',2:'30 tazas',3:'60 tazas',4:'90 tazas'};
  var TAZAS={1:15,2:30,3:60,4:90};
  var REG={2:'Taza + caja del Club de regalo',3:'Taza, caja, tote bag y stickers de regalo',4:'2 tazas, caja, tote bag y stickers de regalo'};
  var REG_PROP={2:'Envío gratis a sucursal · Taza Pulso · Caja del Club',3:'Envío gratis a sucursal · Taza Pulso · Caja del Club · Tote bag · Stickers',4:'Envío gratis a sucursal · 2 tazas Pulso · Caja del Club · Tote bag · Stickers'};
  var SUMA={1:'el doble de tazas por el mismo precio y 4 regalos',2:'la tote bag y los stickers',3:'una 2.ª taza para regalar'};
  var FOTO={1:CDN+'img-pack-oficial-sel.webp',2:CDN+'img-pack-oficial-sel.webp',3:CDN+'img-pack-oficial-x2.webp',4:CDN+'img-pack-oficial-x3.webp'};
  var FOTO_SABOR={chocolate:CDN+'img-sabores-frente-chocolate.jpg?width=400',mixto:CDN+'img-sabores-frente-mixto.jpg?width=400'};
  var LINEA={original:'Sabor Original',chocolate:'Sabor Chocolate',mixto:'Mitad Original, mitad Chocolate'};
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

  function pintar(){
    var k=kActual(), c=pack(k); if(!c) return;
    var s=saborActual(); if(k==='1'&&s==='mixto') s='original';
    var now=+c.dataset.p, was=+c.dataset.was||0, ren=+c.dataset.renov||now, off=was>now?Math.floor((1-now/was)*100+1e-9):0;
    $('crTitulo').textContent='Tu carrito ('+(vacio?0:1)+')';
    $('crLleno').hidden=vacio; $('crVacio').hidden=!vacio; $('crPie').hidden=vacio;
    if(vacio){ $('crEmpezar').textContent='Empezar con 30 tazas — '+plata(+pack('2').dataset.p); return; }
    $('crEnvioTxt').innerHTML='¡Listo! Tu primera caja viaja con <b>envío gratis</b> a sucursal Andreani';
    $('crBarra').style.width='100%';
    $('crDesc').hidden=!off; $('crDesc').textContent='Precio de lanzamiento aplicado';
    $('crDiv').textContent='Llega cada 28 días';
    $('crDet').textContent=NOM[k]+' · '+TAZAS[k]+' tazas cada 28 días';
    $('crSabor').textContent=LINEA[s];
    var f=FOTO_SABOR[s]||FOTO[k]; if($('crFotoImg').getAttribute('src')!==f) $('crFotoImg').src=f;
    $('crFotoImg').alt='Pulso Café + Adaptógenos · '+NOM[k];
    $('crNow').textContent=plata(now); $('crWas').textContent=was?plata(was):''; $('crWas').hidden=!was;
    $('crTaza').textContent='$'+c.dataset.taza+' por taza';
    $('crAhorro').hidden=!off; $('crAhorroTxt').textContent='Ahorrás '+plata(was-now);
    var rg=$('crRegalo'); rg.hidden=!REG[k]; if(REG[k]) rg.lastChild.textContent=REG[k];
    $('crSorpresa').hidden=true;
    $('crCant').textContent=CORTO[k];
    $('crMenos').disabled=k==='1'; $('crMas').disabled=k==='4';
    $('crMenos').setAttribute('aria-label','Pack más chico'); $('crMas').setAttribute('aria-label','Pack más grande');
    $('crClub').hidden=true;
    // upsell: el pack siguiente
    var sig=pack(String(+k+1));
    $('crUp').hidden=!sig;
    if(sig){
      var d=+sig.dataset.p-now;
      $('crUpTit').textContent='Pasate a '+CORTO[+k+1];
      $('crUp').querySelector('p').textContent='Te llevás '+SUMA[k]+'.';
      $('crUp').querySelector('.cr-up-nom').textContent=NOM[+k+1]+' · '+TAZAS[+k+1]+' tazas';
      $('crUpDet').innerHTML='$'+sig.dataset.taza+' por taza<br>'+(d>0?'Sumás '+(TAZAS[+k+1]-TAZAS[k])+' tazas por '+plata(d):'Mismo precio, el doble de tazas');
      var ims=cr.querySelectorAll('.cr-up-foto img'); if(ims[0]) ims[0].src=FOTO[+k+1]; if(ims[1]) ims[1].style.display='none';
      $('crUpBtn').textContent='Cambiar';
    }
    $('crOff').hidden=!off; $('crOff').textContent=off+'% OFF';
    $('crSubWas').textContent=was?plata(was):''; $('crSubWas').hidden=!was;
    $('crSubNow').textContent=plata(now);
    $('crRen').textContent='Hoy pagás '+plata(now)+' con envío gratis a sucursal. Después, '+plata(ren)+' + envío cada 28 días. Cancelás con un link.';
    $('crConf3').querySelector('span').textContent='Pausás o cancelás';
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
  function pagar(e){
    if(e){ e.preventDefault(); e.stopPropagation(); }
    if(yendo) return; yendo=true;
    var k=kActual(), s=saborActual(), g=V[k]||V[2], id=g[s]||g.original;
    var b=$('crPagar'); b.classList.add('cargando'); b.setAttribute('aria-busy','true');
    var props={'Landing':window.PULSO_D||'general'}; if(REG_PROP[k]) props['Regalos']=REG_PROP[k];
    var attrs={'Landing':window.PULSO_D||'general'};
    var cuit=$('crCuitIn'); if(cuit&&cuit.value&&!$('crCuitMsg').classList.contains('mal')) attrs['CUIT factura A']=cuit.value;
    var mail=''; try{ mail=localStorage.getItem('pulso_mail')||''; }catch(x){}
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
