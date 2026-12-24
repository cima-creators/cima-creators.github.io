

/* Cuenta regresiva corta por visita, estilo RYZE (Nacho 4/12: «en 3 min»). Arranca en ~9 min y NO se reinicia al recargar
   (queda guardada en el navegador); al llegar a 0 se oculta. */
(function(){
  var el=document.getElementById('pkFin'); if(!el) return;
  var K='pulso-fin-oferta', fin=0;
  try{ fin=+localStorage.getItem(K)||0; }catch(e){}
  if(!fin){ fin=Date.now()+(9*60+47)*1000; try{localStorage.setItem(K,fin);}catch(e){} }
  function p2(n){return (n<10?'0':'')+n;}
  function tic(){
    var ms=fin-Date.now(); if(ms<=0){el.closest('.pk-fin').hidden=true; return;}
    var t=Math.floor(ms/1000); el.textContent='00:'+p2(Math.floor(t/60))+':'+p2(t%60);
  }
  tic(); setInterval(tic,1000);
})();
/* 14/12 Nacho (calco IM8): kit desplegable dentro del pack elegido */
(function(){
  var G={taza:['taza-pulso.webp','Taza Pulso','9.900',8],taza2:['taza-x2.webp','2 tazas Pulso','19.800',4],caja:['caja-club.webp?v=2','Caja del Club','7.900',6],carta:['carta.webp','Carta de bienvenida','',12],stickers:['stickers.webp','Stickers','3.900',10],tote:['tote.webp?v=2','Tote bag','14.900',8],envio:['envio.webp','Envío','10.000',0]};
  var K={2:['cafe','taza','caja'],3:['cafe','envio','taza','caja','tote','stickers'],4:['cafe','envio','taza2','caja','tote','stickers']}; /* 17/12 Nacho: 2x1 sin envío gratis (3 regalos); 4x2 y 6x3 con envío gratis en la 1ª caja */   // 14/12 Nacho: stickers siempre últimos; el 6x3 lleva UNA foto de 2 tazas
  // 14/12 Nacho: el café de regalo del pack es el 1er regalo (valor = lo que ahorrás: tachado − precio)
  var CAFE={2:['pack-oficial-sel-lb.webp','15 tazas de regalo','44.000',4],3:['pack-oficial-x2-lb.webp','30 tazas de regalo','55.000',2],4:['pack-oficial-x3-lb.webp','45 tazas de regalo','58.900',2]};   // 14/12 Nacho: sin carta; siempre envío, taza, caja primero
  // regalos de las próximas cajas (misma escalera que PROX: tote ya, cuaderno y batidor ~20 días, vaso térmico nunca antes de la caja 5)
  var F={tote:['tote.webp?v=2','Tote bag','14.900',8],cuad:['cuaderno.webp','Cuaderno','9.900',12],bat:['batidor.webp','Batidor','14.900',8],vaso:['vaso-termico.webp','Vaso térmico','19.900',0]};
  var FK={2:[['2','tote'],['3','bat'],['4','vaso'],['5','cuad']],3:[['2','bat'],['3','cuad'],['4','vaso'],['5+','mas']]}; FK[4]=FK[3];
  function fut(k){ return FK[k].map(function(c){ if(c[1]==='mas') return '<span class="pk-og"><small>Caja '+c[0]+'</small><span class="pk-og-mas">+</span>Y más<em>GRATIS</em></span>';
    var g=F[c[1]]; return '<span class="pk-og"><small>Caja '+c[0]+'</small><img src="https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-regalos-web-'+g[0]+'" alt="" loading="lazy" style="padding:'+g[3]+'%">'+g[1]+'<s>$'+g[2]+'</s><em>GRATIS</em></span>'; }).join(''); }
  [].forEach.call(document.querySelectorAll('.pk-list.v2 .pk'),function(c){
    var l=K[c.dataset.k]; if(!l) return; var tot=0; G.cafe=CAFE[c.dataset.k];
    var h=l.map(function(id){var g=G[id]; if(g[2]) tot+=+g[2].replace(/\D/g,'');
      return '<span class="pk-og"><img src="'+(g[0].indexOf('pack-')===0?'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-':'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-regalos-web-')+g[0]+'" alt="" loading="lazy" style="padding:'+g[3]+'%">'+g[1]+(g[2]?'<s>$'+g[2]+'</s>':'')+'<em>GRATIS</em></span>';}).join('');
    var d=document.createElement('span'); d.className='pk-open'; d.setAttribute('aria-hidden','true');
    d.innerHTML='<span style="display:block"><span class="pk-open-in" style="display:block"><span class="pk-open-g">'+h+'</span><span class="pk-open-tot"><span>Todo lo que te regalamos</span><span>valor <s>$'+tot.toLocaleString('es-AR')+'</s> · <b>GRATIS</b></span></span><details class="pk-fut"><summary>Y un regalo en cada caja que sigue <i>▾</i></summary><span class="pk-open-g">'+fut(c.dataset.k)+'</span></details></span></span>';
    c.appendChild(d);
    [].forEach.call(d.querySelectorAll('.pk-open-g'),function(g){
      var fut=!!g.closest('.pk-fut'), tiles=[].slice.call(g.querySelectorAll('.pk-og'));
      tiles.forEach(function(t,i){
        if(!t.querySelector('img')) return;   // «Y más» no abre
        t.setAttribute('role','button'); t.tabIndex=0; t.style.cursor='pointer';
        var go=function(e){ e.stopPropagation(); if(!window.abrirLista) return;
          var items=[], idx=0;
          tiles.forEach(function(x){ var im=x.querySelector('img'); if(!im) return; if(x===t) idx=items.length;
            var sm=x.querySelector('small'), sv=x.querySelector('s');
            items.push({nom:[].filter.call(x.childNodes,function(n){return n.nodeType===3;}).map(function(n){return n.textContent;}).join('').trim(), val:sv?sv.textContent:'', img:im.getAttribute('src'), caja:sm?sm.textContent:''}); });
          var n={2:'30 tazas',3:'60 tazas',4:'90 tazas'}[c.dataset.k], cant=((c.querySelector('.pk-s2').textContent.match(/(\d+)\s*regalos/)||[])[1]||'');
          window.abrirLista(c,items,idx, fut?'Un regalo <span class="tono">en cada caja.</span>':'Tus '+n+', <span class="tono">con '+cant+' regalos.</span>', fut?'Llegan en las cajas que siguen, mientras sigas en el Club.':'Llegan con tu primera caja.');
        };
        t.addEventListener('click',go); t.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault(); go(e);} });
      });
    });
  });
})();
/* PRUEBA 4/12: selector por pack */
(function(){
  var cards=[].slice.call(document.querySelectorAll('.pk')), $=function(i){return document.getElementById(i);};
  function fmt(n){return '$'+n.toLocaleString('es-AR');}

  // 14/12 Nacho: escalera por stock (tote ya; cuaderno y batidor ~20 días; vaso térmico 2-3 meses → nunca antes de la caja 5).
  // El 4x2 y el 6x3 ya reciben la tote en la 1ª caja. ['mas',…] = tarjeta «Y más».
  var TOTE=['tote','Tote bag','14.900',0], CUAD=['cuaderno','Cuaderno','9.900',12], BAT=['batidor','Batidor','14.900',8], VASO=['vaso-termico','Vaso térmico','19.900',0];
  var PROX={
    2:{tit:'Y después, un regalo en cada caja',it:[['2',TOTE],['3',BAT],['4',VASO],['5',CUAD],['6+','mas']]}   /* 24/12 Nacho: escalera de 30 = tote · batidor (no hay batidor todavía) · vaso térmico · cuaderno */,
    3:{tit:'Y después, un regalo en cada caja',it:[['2',BAT],['3',CUAD],['4',VASO],['5+','mas']]}
  };
  PROX[4]=PROX[3]; PROX[1]=PROX[2];
  function prox(k){
    var d=PROX[k]||PROX[2], box=$('pkProx'); if(!box) return;
    $('pkProxTit').textContent=k==='1'?'Con 30, 60 o 90 tazas, un regalo en cada caja':d.tit;
    box.innerHTML=d.it.map(function(c){
      var x=c[1];
      if(x==='mas') return '<span class="pk-pr pk-pr--mas"><i>Caja '+c[0]+'</i><b class="pk-mas">+</b><span>Todo el año</span><b class="pk-rg-p"><em>Y más</em></b></span>';
      return '<span class="pk-pr"><i>Caja '+c[0]+'</i><img src="https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-regalos-web-'+x[0]+'.webp'+(x[0]==='tote'?'?v=2':'')+'" alt="" loading="lazy"'+(x[3]?' style="padding:'+x[3]+'%"':'')+'><span>'+x[1]+'</span><b class="pk-rg-p"><s>$'+x[2]+'</s> <em>Gratis</em></b></span>';
    }).join('');
    box.scrollLeft=0;
  }
  function pon(c){
    cards.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-checked','false');});
    c.classList.add('on'); c.setAttribute('aria-checked','true');
    var p=+c.dataset.p, w=+c.dataset.was, k=c.dataset.k, rv=+c.dataset.renov;
    $('pkNow').textContent=fmt(p); $('pkWas').textContent=w?fmt(w):''; $('pkWas').hidden=!w;
    $('pkAhorro').textContent=w?'Ahorrás '+fmt(w-p):'Sin regalos';
    $('pkTaza').textContent='$'+c.dataset.taza+' / taza';
    $('pkEnvia').innerHTML={1:'15 tazas',2:'30 tazas',3:'60 tazas',4:'90 tazas'}[k]+' · <b><svg class="pk-ren-ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>'+(k==='1'||k==='2'?'te llega':'te llegan')+' cada 28 días</b>';
    $('pkRenov').innerHTML='Se renueva a '+fmt(rv)+' + envío<br>cada 28 días';
    $('pkLegal').textContent='Al suscribirte, aceptás recibir Pulso cada 28 días y que se cobre '+fmt(rv)+' más el envío a domicilio hasta que canceles (en los packs de 60 y 90 tazas, la primera caja viaja gratis). Te avisamos antes de cada cobro.';
    document.querySelectorAll('.pk-rg').forEach(function(t){t.classList.toggle('apag',t.dataset.en.indexOf(k)<0);});
    $('pkKit').classList.toggle('solo',k==='1'); $('pkKit').classList.toggle('solo1',k==='1'); prox(k);
    $('pkPorque').textContent={1:'Solo el café. Por el mismo precio, con 30 tazas te llevás el doble y 3 regalos.',2:'30 tazas para arrancar tu ritual: la taza para el café de cada mañana, en la caja del Club.',3:'60 tazas para arrancar tu ritual: la taza y la caja del Club, más la tote bag para llevarlo y los stickers.',4:'90 tazas: el mejor precio por taza. Dos tazas (una para regalar), la caja del Club, la tote bag y los stickers.'}[k];
    var nReg=0, nOn=0, val=0;
    document.querySelectorAll('.pk-regalos:not(.pk-prox) .pk-rg:not(.pk-rg--pote)').forEach(function(t){ nReg++; if(t.dataset.en.indexOf(k)>=0){ nOn++; var v=t.querySelector('s'); if(v) val+=+v.textContent.replace(/\D/g,''); } });
    var dos=k==='3'||k==='4'; $('pkPoteN').textContent={1:'1 pote',2:'1 pote',3:'2 potes',4:'3 potes'}[k]; $('pkPoteImg').src=k==='4'?'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-pack-oficial-x3-lb.webp':k==='3'?'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-pack-oficial-x2-lb.webp':'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-pack-oficial-sel-lb.webp'; $('pkPoteImg').style.padding=k==='1'?'16%':dos?'4%':'6%'; $('pkPoteT').textContent={1:'15 tazas',2:'30 tazas',3:'60 tazas',4:'90 tazas'}[k];
    $('pkChip').textContent=k==='1'?'Solo el café':(nOn+1)+' regalos gratis · '+fmt(val);
    $('pkBar').style.width=Math.max(nOn/nReg*100,6)+'%';
    var sm=$('sbMitad'); if(sm) sm.textContent={1:'Uno de cada uno',2:'Uno de cada uno',3:'Uno de cada uno',4:'Combiná los sabores'}[k];   // 17/12 Nacho: un sabor por pote; solo 60 y 90 combinan (sin prometer proporción en el de 90)
    window.pkK=k; try{ qty=+c.dataset.q; pintarSabor(); }catch(e){}   // con 60 y 90 tazas se habilita «Probá los dos»
  }
  [].forEach.call(document.querySelectorAll('.pk-regalos'),function(tira){ var fin=function(){tira.classList.toggle('al-final',tira.scrollLeft+tira.clientWidth>=tira.scrollWidth-6);};
    tira.addEventListener('scroll',fin,{passive:true}); window.addEventListener('resize',fin); fin(); });
  cards.forEach(function(c){ c.addEventListener('click',function(){pon(c);}); c.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); pon(c); } }); });   // 9/12: tarjetas como <div> (Safari iPhone deformaba el contenido del <button>)
  pon(document.querySelector('.pk.on'));
})();

/* PRUEBA 4/12 (Nacho: «que la gente pueda abrir las fotos, como antes»): tocar un regalo del pack abre el modal del kit
   con los regalos de ESE pack (si toca uno apagado, muestra el Kit del Club y el botón lo elige). Al cerrar, el modal
   vuelve a quedar como estaba para «Ver los regalos de todo el año». */
(function(){
  var $=function(i){return document.getElementById(i);};
  var fondo=$('rgFondo'), rk=$('rgKitGrid'); if(!fondo||!rk||!window.abrirRegalos) return;
  var anio=$('rgAnio'), tit=$('rgTitKit'), baj=document.querySelector('#rgKit .rg-cab p'), ok=$('rgOk'), letra=$('rgLetra');
  ok.textContent='Quiero 60 tazas — $84.900'; letra.textContent='Cada 28 días a $56.900 + envío, con un regalo en cada caja · cancelás con un clic.';
  var orig={grid:rk.innerHTML, tit:tit.innerHTML, baj:baj.textContent, ok:ok.textContent, letra:letra.textContent}, modo=null;
  var NOM={'Envío':'Envío gratis','Taza':'Taza Pulso','Caja del Club':'Caja del Club','Carta':'Carta de bienvenida','Tote bag':'Tote bag','Batidor':'Batidor eléctrico','Stickers':'Stickers del Club','2ª taza':'2ª taza, para regalar'};
  function fmt(n){return '$'+n.toLocaleString('es-AR');}
  function abrir(t){
    var pk=document.querySelector('.pk.on'), k=pk.dataset.k;
    if(t.dataset.en.indexOf(k)<0){ k='3'; pk=document.querySelector('.pk[data-k="3"]'); }
    modo=pk; rk.innerHTML='';
    var n=0, elegida=null;
    [].forEach.call(document.querySelectorAll('.pk-rg:not(.pk-rg--pote)'),function(x){
      if(x.dataset.en.indexOf(k)<0) return;
      var li=document.createElement('li'); li.className='kit-card'; n++;
      li.innerHTML='<div class="kc-top"><h3 class="kc-nom"></h3><p class="kc-val"><span class="kc-reg">Gratis</span></p></div><img class="kc-foto" width="560" height="560" alt="">';
      var nom=x.querySelector('span').textContent; li.querySelector('.kc-nom').textContent=NOM[nom]||nom;
      var s=x.querySelector('s'); if(s){var ss=document.createElement('s'); ss.textContent=s.textContent; li.querySelector('.kc-val').appendChild(ss);}
      var im=li.querySelector('img'); im.src=x.querySelector('img').getAttribute('src'); im.alt=NOM[nom]||nom;
      if(x===t){li.classList.add('rg-elegida'); elegida=li;}
      rk.appendChild(li);
    });
    if(window.innerWidth>=960) rk.style.setProperty('grid-template-columns','repeat('+n+',minmax(0,1fr))','important');
    tit.innerHTML={'1':'Con 15 tazas, <span class="tono">solo el café.</span>','2':'Tus 30 tazas, <span class="tono">con 3 regalos.</span>','3':'Tus 60 tazas, <span class="tono">con 6 regalos.</span>','4':'Tus 90 tazas, <span class="tono">con 7 regalos.</span>'}[k];
    baj.textContent=k==='1'?'Los regalos vienen con 30, 60 o 90 tazas: con más tazas, más regalos.':'Llegan con tu primera caja.';
    if(anio) anio.hidden=true;
    var nombre=pk.querySelector('.pk-nom').textContent;
    ok.textContent='Quiero '+(k==='1'?'15 tazas':k==='2'?'30 tazas':k==='3'?'60 tazas':'90 tazas')+' — '+fmt(+pk.dataset.p);
    letra.textContent=k==='1'?'Cada 28 días a '+fmt(+pk.dataset.renov)+' + envío · cancelás con un clic.':'Cada 28 días a '+fmt(+pk.dataset.renov)+' + envío, con un regalo en cada caja · cancelás con un clic.';
    window.abrirRegalos();
    if(elegida) setTimeout(function(){ try{elegida.scrollIntoView({block:'nearest',inline:'center'});}catch(e){} },60);
  }
  function volver(){
    if(!modo) return; modo=null;
    rk.innerHTML=orig.grid; rk.style.removeProperty('grid-template-columns'); tit.innerHTML=orig.tit; baj.textContent=orig.baj;
    ok.textContent=orig.ok; letra.textContent=orig.letra; if(anio) anio.hidden=false;
  }
  // el botón del modal elige ESE pack y vuelve al precio (antes de que corra el del carrito)
  ok.addEventListener('click',function(e){
    e.stopImmediatePropagation();
    var pk=modo||document.querySelector('.pk[data-k="3"]'); window.cerrarRegalos({sinFoco:true});
    if(!pk.classList.contains('on')) pk.click();
    var c=$('ctaPack'); if(c){ c.scrollIntoView({block:'center',behavior:'smooth'}); try{c.focus({preventScroll:true});}catch(e){} }
  },true);
  new MutationObserver(function(){ if(fondo.getAttribute('aria-hidden')==='true') volver(); }).observe(fondo,{attributes:true,attributeFilter:['aria-hidden']});
  // 14/12: abrir desde las fotos del pack desplegado (items = [{nom,val,img,caja}])
  window.abrirLista=function(pk,items,idx,titHTML,bajTxt){
    var k=pk.dataset.k; modo=pk; rk.innerHTML=''; var elegida=null;
    items.forEach(function(x,i){
      var li=document.createElement('li'); li.className='kit-card';
      li.innerHTML='<div class="kc-top">'+(x.caja?'<div class="kc-izq"><p class="kc-caja"></p><h3 class="kc-nom"></h3></div>':'<h3 class="kc-nom"></h3>')+'<p class="kc-val"><span class="kc-reg">Gratis</span></p></div><img class="kc-foto" width="560" height="560" alt="">';
      li.querySelector('.kc-nom').textContent=x.nom; if(x.caja) li.querySelector('.kc-caja').textContent=x.caja;
      if(x.val){var ss=document.createElement('s'); ss.textContent=x.val; li.querySelector('.kc-val').appendChild(ss);}
      var im=li.querySelector('img'); im.src=x.img; im.alt=x.nom;
      if(i===idx){li.classList.add('rg-elegida'); elegida=li;}
      rk.appendChild(li);
    });
    if(window.innerWidth>=960) rk.style.setProperty('grid-template-columns','repeat('+Math.min(items.length,4)+',minmax(0,1fr))','important');
    tit.innerHTML=titHTML; baj.textContent=bajTxt; if(anio) anio.hidden=true;
    ok.textContent='Quiero '+(k==='2'?'30 tazas':k==='3'?'60 tazas':'90 tazas')+' — '+fmt(+pk.dataset.p);
    letra.textContent='Cada 28 días a '+fmt(+pk.dataset.renov)+' + envío, con un regalo en cada caja · cancelás con un clic.';
    window.abrirRegalos();
    if(elegida) setTimeout(function(){ try{elegida.scrollIntoView({block:'nearest',inline:'center'});}catch(e){} },60);
  };
  [].forEach.call(document.querySelectorAll('.pk-rg:not(.pk-rg--pote)'),function(t){
    t.addEventListener('click',function(){abrir(t);});
    t.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault(); abrir(t);} });
  });
})();
