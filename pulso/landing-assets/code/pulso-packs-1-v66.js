
// galería tipo carrusel de Instagram (las miniaturas son la fuente: si un ángulo cambia una, la tira se actualiza sola)
(function(){
  const track=document.getElementById('galTrack');
  const thumbsBox=document.querySelector('.thumbs');
  const botones=[...thumbsBox.querySelectorAll('button')];
  botones.forEach((b,i)=>{
    const im=document.createElement('img');
    im.alt=''; im.draggable=false;
    if(i>2) im.loading='lazy';
    /* se pide recien cuando termino este archivo: asi no baja la foto de otro angulo */
    Promise.resolve().then(()=>{ im.src=b.dataset.src; });
    track.appendChild(im);
    new MutationObserver(()=>{ im.src=b.dataset.src; }).observe(b,{attributes:true,attributeFilter:['data-src']});
  });
  const slides=[...track.children];
  function activo(){ return Math.round(track.scrollLeft/Math.max(1,track.clientWidth)); }
  function marcar(n){
    botones.forEach((x,k)=>x.classList.toggle('on',k===n));
    const b=botones[n]; if(!b) return;
    thumbsBox.scrollTo({left:b.offsetLeft-(thumbsBox.clientWidth-b.offsetWidth)/2,behavior:'smooth'});
  }
  function irA(n){
    n=Math.max(0,Math.min(slides.length-1,n));
    track.scrollTo({left:n*track.clientWidth,behavior:'smooth'});
  }
  let t=null, ultimo=0;
  track.addEventListener('scroll',()=>{
    clearTimeout(t);
    t=setTimeout(()=>{ const n=activo(); if(n!==ultimo){ ultimo=n; marcar(n);} },60);
  },{passive:true});
  botones.forEach((b,i)=>b.addEventListener('click',()=>{ irA(i); marcar(i); ultimo=i; }));
  document.querySelector('.gal-prev').addEventListener('click',()=>irA(activo()-1));
  document.querySelector('.gal-next').addEventListener('click',()=>irA(activo()+1));
  window.addEventListener('resize',()=>{ track.style.scrollBehavior='auto'; track.scrollLeft=ultimo*track.clientWidth; track.style.scrollBehavior=''; });
  marcar(0);
})();

// CUPO DE FUNDADORES — actualizar a mano con las preventas reales (después se ata al checkout)
const CUPO_RESTANTE = 7;   // Nacho 4/12: «quedan los últimos 7, menos de 10 siempre»
const STOCK_RESTANTE = 24; // editar a mano con el stock real del lote; conectar a Tienda Nube despues
const RESENAS_TOTAL = '1.265';
const cupoEl = document.getElementById('stockNum').textContent = CUPO_RESTANTE;
{ const rn=document.getElementById('resenasNum'); if(rn) rn.textContent = RESENAS_TOTAL; } // 18/12 Nacho: sin conteo de reseñas arriba
document.getElementById('cupoNum');
if (cupoEl) cupoEl.textContent = CUPO_RESTANTE;

// widget de compra: cantidad + plan
// renueva = lo que se cobra cada 4 semanas después de la primera caja (el carrito lo lee de acá, no del texto).
// perks de la compra única: ['si'|'no', texto] según la cantidad (con 2 cajas el envío sí es gratis).
const ENVIO_GRATIS_DESDE=100000;   // compra única: envío gratis desde $100.000 (o sea, 2 cajas). La primera caja del Club viaja gratis; las renovaciones pagan envío (Nacho 14/11)
const PRECIOS={
  1:{sub:{now:'$54.900',was:'$79.900',dia:'$1.830 por taza',desc:'30 tazas · llega <b class="acc">cada 4 semanas</b>',cta:'Quiero empezar — $54.900',renueva:54900,ren:'Renueva a $54.900 + envío cada 4 semanas · pausás o cancelás cuando quieras.'},
     once:{now:'$79.900',was:'',dia:'$2.663 por taza',desc:'30 tazas · <b class="acc">entrega única</b>',cta:'Quiero empezar — $79.900',perks:[['no','Sin envío gratis <span class="perk-nota">(con 2, sí)</span>'],['no','Sin batidor de regalo'],['no','Sin taza Pulso de regalo']]}},
  2:{sub:{now:'$81.900',was:'$159.800',dia:'$1.365 por taza',desc:'60 tazas · llegan <b class="acc">cada 4 semanas</b>',cta:'Quiero empezar — $81.900',renueva:99800,ren:'Renueva a $99.800 + envío cada 4 semanas · pausás o cancelás cuando quieras.'},
     once:{now:'$147.900',was:'$159.800',dia:'$2.465 por taza',desc:'60 tazas · <b class="acc">entrega única</b> + <b class="acc">envío gratis</b>',cta:'Quiero empezar — $147.900',perks:[['si','Envío gratis'],['si','7% OFF con 2'],['no','Sin batidor de regalo'],['no','Sin taza Pulso de regalo']]}}
};
let qty=1;
// sabor: 'original' | 'chocolate' | 'mixto' (uno de cada, solo con 2 unidades). Mismo precio en los dos sabores.
const SABORES={original:{foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-pack-oficial-sel-lb.webp',linea:'Sabor Original'},
  chocolate:{foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-pack-chocolate-lb.webp',linea:'Sabor Chocolate'},
  mixto:{foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-pack-mixto-lb.webp',linea:'1 Original + 1 Chocolate'}};
let sabor='original', saborSolo='original';   // saborSolo = el último sabor de una sola caja (al volver a 1 unidad desde «Uno de cada»); no viaja en el hash: después de ir y volver del checkout, el respaldo es 'original'
function pintarSabor(){
  const sinMix=window.pkK?!(window.pkK==='3'||window.pkK==='4'):qty<2;   // 17/12 Nacho: un sabor por pote; «Uno de cada uno» solo en el de 60 y «Combiná los sabores» en el de 90; el pote chico y el de 30 no
  if(sinMix&&sabor==='mixto') sabor=saborSolo;
  document.querySelectorAll('.sabor').forEach(b=>{
    if(b.dataset.sabor==='mixto'){ b.hidden=false; b.classList.toggle('bloq',sinMix); b.setAttribute('aria-disabled',sinMix?'true':'false'); }   // siempre a la vista; con 15 o 30 tazas, bloqueado (Nacho 4/12: que no cambie la pantalla)
    const on=b.dataset.sabor===sabor; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false');
  });
}
const esSabor=s=>Object.hasOwn(SABORES,s||'');
function elegirSabor(s){
  if(!esSabor(s)||(s==='mixto'&&(window.pkK?!(window.pkK==='3'||window.pkK==='4'):qty<2))) return;
  sabor=s; if(s!=='mixto') saborSolo=s; pintarSabor();
}
document.querySelectorAll('.sabor').forEach(b=>b.addEventListener('click',()=>elegirSabor(b.dataset.sabor)));
const pon=(rol,txt)=>{const el=document.querySelector(`[data-rol="${rol}"]`); if(el) el.textContent=txt;};
const ponHTML=(rol,html)=>{const el=document.querySelector(`[data-rol="${rol}"]`); if(el) el.innerHTML=html;};
// la renovación y el "descuento aplicado" son del Club: en compra única no se muestran
function pintarPlan(){
  const once=document.querySelectorAll('.opt')[1].classList.contains('sel');
  // pill de descuento al lado de cada cantidad, según el plan elegido (para abajo: nunca un % redondeado para arriba)
  const n=x=>parseInt(String(x||'').replace(/\D/g,''),10)||0;
  document.querySelectorAll('.qty').forEach(b=>{
    const d=PRECIOS[+b.dataset.q][once?'once':'sub'], now=n(d.now), was=n(d.was), off=was>now?Math.floor((1-now/was)*100+1e-9):0;
    const t=b.querySelector('.qty-off'); if(!t) return; t.hidden=!off; t.textContent=off+'% OFF';
  });
  { const d=PRECIOS[qty].sub, now=n(d.now), was=n(d.was), off=was>now?Math.floor((1-now/was)*100+1e-9):0;   // pestaña del Club (se ve cuando eligen la compra única)
    pon('sub-off', off?off+'% OFF':''); pon('sub-banner', 'Más elegida · '+(off?off+'% OFF':'Lanzamiento')); }   // elegido, el % va en la banda (como la pestaña de Grüns, sin apilar dos cosas)
  const tag=document.querySelector('.qty-tag'); if(tag) tag.textContent=once?'Con 2, envío gratis':'La 2da, 66% más barata';   // 66% = 2da del Club ($27.000 = 81.900 − 54.900) contra la compra única ($79.900; es 66,2%, redondeado para abajo; Nacho 3/12); en la única no es cierto
  const r=document.querySelector('[data-rol="renews"]'), a=document.querySelector('.auto-desc');
  if(r) r.hidden=once; if(a) a.hidden=once;
}
function pintar(){
  const d=PRECIOS[qty];
  pon('sub-now',d.sub.now); pon('sub-was',d.sub.was); pon('sub-dia',d.sub.dia); ponHTML('sub-desc',d.sub.desc);
  pon('once-now',d.once.now); pon('once-was',d.once.was); pon('once-dia',d.once.dia); ponHTML('once-desc',d.once.desc);
  ponHTML('once-perks',d.once.perks.map(([t,x])=>'<li class="'+t+'">'+x+'</li>').join(''));
  pon('renews',d.sub.ren);
  document.querySelectorAll('.opt')[0].dataset.cta=d.sub.cta;
  document.querySelectorAll('.opt')[1].dataset.cta=d.once.cta;
  const sel=document.querySelector('.opt.sel');
  document.getElementById('ctaBig').textContent=sel.dataset.cta;
  pintarPlan(); pintarSabor();
}
document.querySelectorAll('.qty').forEach(b=>{
  b.addEventListener('click',()=>{
    document.querySelectorAll('.qty').forEach(x=>x.classList.remove('on'));
    b.classList.add('on'); qty=+b.dataset.q; pintar();
  });
});
document.querySelectorAll('.opt').forEach(o=>{
  o.addEventListener('click',()=>{
    document.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));
    o.classList.add('sel');
    document.getElementById('ctaBig').textContent=o.dataset.cta;
    pintarPlan();
  });
});
pintar();

// ===== CARRITO lateral (calco del drawer de Grüns, con la identidad de Pulso) =====
// Una sola fuente de verdad: el widget de compra (qty + .opt.sel). El carrito lee de ahí y, cuando
// se cambia algo adentro, aprieta los mismos botones del widget: los dos quedan siempre iguales.
// Contrato con el checkout: "PAGAR SEGURO" va a checkout.html#q=<1|2>&plan=<sub|once>&sabor=<original|chocolate|mixto>.
// Para volver: landing.html#carrito&q=2&plan=once&sabor=mixto abre el carrito con ese estado.
(function(){
  const cr=document.getElementById('carrito'), fondo=document.getElementById('crFondo');
  if(!cr||!fondo) return;
  const el=id=>document.getElementById(id)||document.createElement('div') /* v27: si falta un nodo del carrito viejo no corta el resto */;
  const num=s=>parseInt(String(s||'').replace(/\D/g,''),10)||0;           // '$54.900' → 54900
  const plata=n=>'$'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');      // 41000 → '$41.000'
  const opts=()=>document.querySelectorAll('.opt');
  const planActual=()=>{ const o=opts(); return o[1]&&o[1].classList.contains('sel')?'once':'sub'; };
  let vacio=false, abierto=false, focoPrevio=null;

  // cambia el estado apretando los botones del widget (así se mantiene su lógica y su texto del CTA)
  function ponerEstado(q,plan,s){
    if((q===1||q===2)&&q!==qty){ const b=document.querySelector('.qty[data-q="'+q+'"]'); if(b) b.click(); }
    if((plan==='sub'||plan==='once')&&plan!==planActual()){ const o=opts()[plan==='sub'?0:1]; if(o) o.click(); }
    if(s) elegirSabor(s);
    pintarCarrito();
  }
  function urlCheckout(){ return 'checkout.html#q='+qty+'&plan='+planActual()+'&sabor='+sabor; }

  // íconos de la 3ra columna de confianza (los mismos trazos que el kit de Shopify)
  const ICO={
    calendario:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4M10.5 13v4.5M13.5 13v4.5"/></svg>',
    camion:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5h11.5v9.5H2.5zM14 9.5h3.7l3.8 3.8v2.7H14"/><circle cx="7" cy="17.6" r="1.8"/><circle cx="17.6" cy="17.6" r="1.8"/></svg>'
  };

  function pintarCarrito(){
    const q=qty, plan=planActual(), d=PRECIOS[q]&&PRECIOS[q][plan]; if(!d) return;
    const now=num(d.now), was=num(d.was), off=was>now?Math.floor((1-now/was)*100+1e-9):0;
    const sub=plan==='sub', envioGratis=sub||now>=ENVIO_GRATIS_DESDE;
    el('crTitulo').textContent='Tu carrito ('+(vacio?0:q)+')';
    el('crLleno').hidden=vacio; el('crVacio').hidden=!vacio; el('crPie').hidden=vacio;
    if(vacio){ el('crEmpezar').textContent='Empezar con el Club — '+PRECIOS[1].sub.now; return; }
    // franja de envío (texto del kit): gratis en el Club y desde $100.000; si no, cuánto falta con la barra real
    const progreso=envioGratis?100:Math.max(4,Math.min(100,Math.round(now/ENVIO_GRATIS_DESDE*100)));
    el('crEnvioTxt').innerHTML=envioGratis
      ?'¡Listo! Tenés <b>envío gratis</b>'
      :'Te faltan <b>'+plata(ENVIO_GRATIS_DESDE-now)+'</b> para el <b>envío gratis</b>';
    el('crBarra').style.width=progreso+'%';
    const bx=el('crBarraBox');
    if(envioGratis){ bx.removeAttribute('role'); bx.removeAttribute('aria-valuenow'); }
    else{ bx.setAttribute('role','progressbar'); bx.setAttribute('aria-valuemin','0'); bx.setAttribute('aria-valuemax','100'); bx.setAttribute('aria-valuenow',progreso); }
    // franja cobre: solo si hay descuento
    el('crDesc').hidden=!off;
    el('crDesc').textContent=sub?'Oferta de Año Nuevo aplicada':'Precio por 2 cajas aplicado';
    el('crDiv').textContent=sub?'Llega cada 4 semanas':'Entrega única';
    // ítem
    el('crDet').textContent=sub?'Club · '+(q*30)+' tazas cada 4 semanas':'Compra única · '+(q*30)+' tazas';
    el('crSabor').textContent=SABORES[sabor].linea;
    if(el('crFotoImg').getAttribute('src')!==SABORES[sabor].foto) el('crFotoImg').src=SABORES[sabor].foto;
    el('crFotoImg').alt='Pulso Café + Adaptógenos · '+SABORES[sabor].linea;
    // upsell con 1 caja: la 2da es del OTRO sabor («Uno de cada»): así se entera del chocolate quien entra con 1 unidad
    const otro=sabor==='chocolate'?'original':'chocolate';
    el('crUpTit').textContent='Sumá el '+(otro==='chocolate'?'Chocolate':'Original');
    [SABORES[sabor].foto,SABORES[otro].foto].forEach((f,i)=>{ const im=cr.querySelectorAll('.cr-up-foto img')[i]; if(im&&im.getAttribute('src')!==f) im.src=f; });
    el('crNow').textContent=d.now;
    el('crWas').textContent=d.was; el('crWas').hidden=!d.was;
    el('crTaza').textContent=d.dia;
    el('crAhorro').hidden=!off;
    el('crAhorroTxt').textContent='Ahorrás '+plata(was-now);
    el('crCant').textContent=q;
    el('crMenos').disabled=q<=1; el('crMas').disabled=q>=2;
    el('crRegalo').hidden=!sub; el('crSorpresa').hidden=!sub;   // batidor + taza y la sorpresa: solo en el Club
    // compra única (1 o 2 cajas): lo mismo en el Club, con su precio y los regalos
    el('crClub').hidden=sub;
    if(!sub) el('crClubTxt').innerHTML='Con el Club pagás <b>'+PRECIOS[q].sub.now+'</b> en vez de '+d.now+' y te llevás el batidor y la taza de regalo.';
    // upsell de la 2da caja (no aparece si ya hay 2)
    el('crUp').hidden=q>=2;
    if(q<2&&PRECIOS[2]){
      const d2=PRECIOS[2][plan], delta=num(d2.now)-now;
      const pasaAGratis=!envioGratis&&now+delta>=ENVIO_GRATIS_DESDE;
      el('crUpDet').innerHTML=d2.dia+'<br>Sumás 30 tazas por '+plata(delta)+(pasaAGratis?' y el envío pasa a ser gratis':'');
    }
    // pie
    el('crOff').hidden=!off; el('crOff').textContent=off+'% OFF';
    el('crSubWas').textContent=d.was; el('crSubWas').hidden=!d.was;
    el('crSubNow').textContent=d.now;
    el('crRen').textContent=sub
      ?(num(d.now)===d.renueva?d.now+' + envío cada 4 semanas. La primera llega con envío gratis y el kit de regalo.':'Hoy pagás '+d.now+'. Después, '+plata(d.renueva)+' + envío cada 4 semanas.')
      :(envioGratis?'Impuestos incluidos. Envío gratis.':'Impuestos incluidos. El envío se calcula al pagar.');
    // confianza: en compra única no hay nada que pausar → envíos (como el kit)
    el('crConf3').innerHTML=sub?ICO.calendario+'<span>Pausás o cancelás</span>':ICO.camion+'<span>Envíos a todo el país</span>';
    el('crCupo').hidden=!sub;
    el('crPagar').href=urlCheckout();
  }

  function focables(){ return [...cr.querySelectorAll('button,a[href],summary,input')].filter(x=>!x.disabled&&x.offsetParent!==null); }
  const enfocar=id=>{ const n=el(id); if(n&&!n.disabled&&n.offsetParent!==null){ try{ n.focus({preventScroll:true}); }catch(e){} return true; } return false; };
  function abrir(op){
    op=op||{};
    vacio=false;
    if(op.plan||op.q) ponerEstado(op.q||null,op.plan||null); else pintarCarrito();
    if(abierto) return;
    abierto=true; focoPrevio=document.activeElement;
    const barra=window.innerWidth-document.documentElement.clientWidth;   // que no salte el fondo al sacar el scroll
    if(barra>0) document.body.style.paddingRight=barra+'px';
    document.documentElement.classList.add('cr-lock');
    const cuerpo=cr.querySelector('.cr-cuerpo'); if(cuerpo) cuerpo.scrollTop=0;   // siempre arranca por el producto
    fondo.classList.add('on'); cr.classList.add('on'); cr.setAttribute('aria-hidden','false');
    requestAnimationFrame(()=>{ try{ el('crX').focus({preventScroll:true}); }catch(e){} });
  }
  function cerrar(){
    if(!abierto) return;
    abierto=false;
    fondo.classList.remove('on'); cr.classList.remove('on'); cr.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('cr-lock'); document.body.style.paddingRight='';
    if(focoPrevio&&focoPrevio.focus){ try{ focoPrevio.focus({preventScroll:true}); }catch(e){} }
  }

  el('crX').addEventListener('click',cerrar);
  fondo.addEventListener('click',cerrar);
  document.addEventListener('keydown',e=>{
    if(!abierto) return;
    if(e.key==='Escape'){ e.preventDefault(); cerrar(); return; }
    if(e.key==='Tab'){                                   // el foco no se escapa del carrito
      const f=focables(); if(!f.length) return;
      const a=f[0], z=f[f.length-1];
      if(!cr.contains(document.activeElement)){ e.preventDefault(); a.focus(); }
      else if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); }
      else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); }
    }
  });
  // + y − se deshabilitan solos en el tope: el foco pasa al botón de al lado para no caerse al <body>
  el('crMenos').addEventListener('click',()=>{ ponerEstado(1); enfocar('crMas'); });
  el('crMas').addEventListener('click',()=>{ ponerEstado(2); enfocar('crMenos'); });
  el('crUpBtn').addEventListener('click',()=>{ ponerEstado(2,null,'mixto'); enfocar('crMenos'); });   // suma el otro sabor
  el('crTacho').addEventListener('click',()=>{ vacio=true; pintarCarrito(); enfocar('crEmpezar'); });
  // carrito vacío: un toque y vuelve a quedar 1 caja del Club (como el kit); "Seguir mirando" cierra
  el('crEmpezar').addEventListener('click',()=>{ vacio=false; ponerEstado(1,'sub'); enfocar('crMas'); });
  el('crSeguir').addEventListener('click',cerrar);
  // "Pasarme al Club": la tarjeta desaparece, así que el foco va al subtotal nuevo
  cr.addEventListener('click',e=>{ const b=e.target.closest('[data-cr-plan]'); if(!b) return; ponerEstado(null,b.dataset.crPlan); enfocar('crSubNow'); });
  // factura A: se valida acá nomás (dígito verificador del CUIT); no se manda a ningún lado
  const cuitValido=d=>{ if(!/^\d{11}$/.test(d)) return false; const w=[5,4,3,2,7,6,5,4,3,2]; let s=0; for(let i=0;i<10;i++) s+=+d[i]*w[i]; let dv=11-(s%11); if(dv===11) dv=0; return dv!==10&&dv===+d[10]; };
  el('crCuitIn').addEventListener('change',e=>{
    const d=e.target.value.replace(/\D/g,''), m=el('crCuitMsg');
    if(!d){ m.hidden=true; return; }
    const ok=cuitValido(d);
    if(ok) e.target.value=d.slice(0,2)+'-'+d.slice(2,10)+'-'+d.slice(10);
    m.hidden=false; m.classList.toggle('mal',!ok);
    m.textContent=ok?'Guardado: va en tu factura.':'Revisá el CUIT: tienen que ser 11 números válidos.';
  });
  // el widget también manda: cada cambio ahí repinta el carrito
  document.querySelectorAll('.qty,.opt,.sabor').forEach(b=>b.addEventListener('click',pintarCarrito));
  // botones de compra → abren el carrito (el del header y la barra de anuncio siguen yendo al widget).
  //: el botón promete 1 caja del Club ($54.900), así que abre exactamente eso (y el widget lo acompaña).
  // data-carrito="" («Probá Pulso hoy») y #ctaBig respetan lo que esté elegido en el widget.
  el('ctaBig').addEventListener('click',e=>{ e.preventDefault(); abrir(); });
  document.querySelectorAll('[data-carrito]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); abrir(a.dataset.carrito==='sub'?{plan:'sub',q:1}:{}); }));
  if(el('crResenas')) el('crResenas').textContent=RESENAS_TOTAL;
  if(el('crCupoNum')) el('crCupoNum').textContent=CUPO_RESTANTE;

  window.abrirCarrito=abrir; window.cerrarCarrito=cerrar; window.urlCheckout=urlCheckout;

  // vuelta desde el checkout: landing.html#carrito&q=2&plan=once&sabor=mixto
  const h=new URLSearchParams(location.hash.replace(/^#/,''));
  const hq=parseInt(h.get('q'),10), hp=h.get('plan'), hs=h.get('sabor');
  if(hq===1||hq===2||hp==='sub'||hp==='once'||esSabor(hs)) ponerEstado(hq,hp,esSabor(hs)?hs:null);
  if(h.has('carrito')) abrir(); else pintarCarrito();
  // se limpia el hash para que al recargar no se reabra con el estado viejo (se conservan #d= y #demo)
  if(h.has('carrito')||h.has('q')||h.has('plan')||h.has('sabor')){
    const resto=['d','demo'].filter(k=>h.has(k)).map(k=>h.get(k)?k+'='+encodeURIComponent(h.get(k)):k).join('&');
    try{ history.replaceState(null,'',location.pathname+location.search+(resto?'#'+resto:'')); }catch(e){}
  }
})();

// ===== Pie legal: Botón de arrepentimiento y Botón de baja (en la tienda real abren el trámite) =====
(function(){
  const fondo=document.getElementById('lgFondo'); if(!fondo) return;
  const HOJAS={ /* 18/12: textos reales (antes era la maqueta) */
    arrepentimiento:['Botón de arrepentimiento','<p>Tenés <b>10 días corridos</b> desde que recibís tu caja para arrepentirte de la compra, sin dar explicaciones. No hace falta tener cuenta.</p><p>Escribinos a <b>hola@drinkpulso.com.ar</b> con el asunto «Arrepentimiento» y el email o el número de tu pedido. En menos de 24 horas te mandamos el número de trámite y cómo devolverla.</p><p><a href="mailto:hola@drinkpulso.com.ar?subject=Arrepentimiento%20de%20compra" style="display:inline-block;margin:6px 8px 0 0;padding:10px 16px;border-radius:30px;text-decoration:none;font-weight:600;font-size:14px;background:#35261B;color:#fff">Escribir para arrepentirme</a></p>'],
    baja:['Botón de baja de servicios','<p>Dar de baja tu suscripción no tiene costo, no necesitás contraseña ni dar explicaciones.</p><p><b>1.</b> Entrá a <b>Mis Suscripciones</b> con el email con el que te suscribiste: te llega un código.<br><b>2.</b> Tocá <b>Cancelar suscripción</b>.</p><p>Si preferís, escribinos a <b>hola@drinkpulso.com.ar</b> con el asunto «Baja» y la damos de baja nosotros: en menos de 24 horas te llega el número de trámite.</p><p><a href="https://puentify.app/portal?shop=vgqjyb-13.myshopify.com" style="display:inline-block;margin:6px 8px 0 0;padding:10px 16px;border-radius:30px;text-decoration:none;font-weight:600;font-size:14px;background:#35261B;color:#fff">Ir a Mis Suscripciones</a><a href="mailto:hola@drinkpulso.com.ar?subject=Baja%20de%20suscripci%C3%B3n" style="display:inline-block;margin:6px 8px 0 0;padding:10px 16px;border-radius:30px;text-decoration:none;font-weight:600;font-size:14px;border:1px solid #35261B;color:#35261B">Pedir la baja por mail</a></p>']
  };
  let previo=null;
  function abrirHoja(k){
    const h=HOJAS[k]; if(!h) return;
    previo=document.activeElement;
    document.getElementById('lgTit').textContent=h[0];
    document.getElementById('lgCuerpo').innerHTML=h[1];
    fondo.hidden=false; document.documentElement.classList.add('cr-lock');
    requestAnimationFrame(()=>{ try{ document.getElementById('lgOk').focus({preventScroll:true}); }catch(e){} });
  }
  function cerrarHoja(){
    if(fondo.hidden) return;
    fondo.hidden=true; document.documentElement.classList.remove('cr-lock');
    if(previo&&previo.focus){ try{ previo.focus({preventScroll:true}); }catch(e){} }
  }
  document.querySelectorAll('[data-legal]').forEach(b=>b.addEventListener('click',()=>abrirHoja(b.dataset.legal)));
  document.getElementById('lgX').addEventListener('click',cerrarHoja);
  document.getElementById('lgOk').addEventListener('click',cerrarHoja);
  fondo.addEventListener('click',e=>{ if(e.target===fondo) cerrarHoja(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!fondo.hidden){ e.preventDefault(); cerrarHoja(); } });
})();

// 17/12 Nacho (G32): ángulos fijos = Estrés (calma) · Panza hinchada (panza) · Bajar de peso (peso) · Cansancio (energia); foco ya no es ángulo
// ===== Popup descuento + landing por dolor (?d=foco|energia|panza|calma) =====
(function(){
  // títulos en dos tonos (manual: 2da parte en cobre). "a|b" → a <span class="tono">b</span>
  const tono=t=>t.includes('|')?t.replace('|',' <span class="tono">')+'</span>':t;
  const PERSONAS={ /* v27: el() nunca devuelve null · v26: el carrito ya no tiene crResenas y tiraba error que cortaba los ángulos · 18/12 Nacho aprobó la galería v8: fotos y hitos v8 por ángulo */
    energia:{porque:'Tomás café para arrancar, pero a las 3 de la tarde te desplomás igual y vas por la segunda y la tercera taza, y a la noche te sale caro. Pulso es el mismo café de siempre con reishi y melena de león, que ayuda a que la energía vaya más pareja: el mismo ritual, para depender de menos tazas.', h1:'<span class="titulo-aura">Deshinchá la panza y recuperá tu energía</span> con café + hongos adaptógenos.', sub:'Sin energizantes que te tiran abajo, sin pastillas para la panza y sin dejar tu café.', chip:'energia', img:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-oferta-energia-v10-lb.jpg?width=1600', stats:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-stats-energia-v8-lb.jpg?width=1000', espera:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-que-esperar-energia-v8-lb.jpg?width=1000', resena:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-resena-ba-energia-v9.jpg?width=1000', objecion:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-objecion-energia-v8-lb.jpg?width=1000', testimonios:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-testimonios-energia-v13.jpg?width=1000', evidencia:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-evidencia-energia-v8-lb.jpg?width=1000', hitoImgs:['https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-energia1-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-energia2-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-energia3-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-energia4-v8.jpg?width=1000'], experta:{t:'¿Por qué tomás café para arrancar…|y a las 3 de la tarde te desplomás?', p1:'<b>El café solo es un parche: tapa el cansancio, no lo resuelve.</b> Sube rápido, se va temprano, y la tolerancia te pide más tazas: ya vas por la tercera a las 10 de la mañana, el bajón de la tarde igual llega y encima te cuesta dormir. Y muchas veces el estrés sostenido, con el cortisol alto, es lo que te viene dejando sin pilas.', p2:'Pulso es café instantáneo de verdad, con tu misma cafeína, más <b>reishi</b>, que ayuda a bajar el cortisol, y <b>melena de león</b> para el foco. No es una moda ni un té raro: es tu taza de siempre, mejorada. Si estás en la menopausia y el café caliente te da sofocos, tomalo frío o con hielo.'}, hitos:[['Energía pareja: chau acelere','Cafeína con adaptógenos, sin pico ni temblor.','Chau acelere.'],['Chau bajón de las 3','Seguís a pleno por la tarde, sin el segundo y el tercer café.','Rendís de corrido.'],['Panza más liviana y energía todo el día','Rendís de punta a punta, sin desplomarte.','Llegás con pilas a la noche.'],['Tu nueva base','Todos los días, en lugar de tu primer café.','Una taza. Un día entero.']], beneTitle:'6 razones por las que Pulso es|tu café para llegar entera a la tarde.', beneCard:3, revTitle:'Clientes reales.|Tardes sin desplomarse.', checks:['<b>1,2 g de inulina prebiótica para ayudar a tu digestión:</b> la fibra que tu panza estaba pidiendo.','<b>300 mg de reishi para bajar el cortisol</b> que te deja sin pilas aunque duermas.','<b>800 mg de melena de león para el foco:</b> en 4 semanas, la cabeza clara hasta la última reunión.','<b>Sabe a café rico,</b> no a tierra como otros cafés de hongos.','<b>Que el jean te siga cerrando</b> a la noche.']},
    panza:{porque:'Te levantás con la panza chata y a la noche parecés embarazada de 5 meses, y el café común te suma acidez y pesadez. Pulso es café de verdad con inulina prebiótica y reishi: el mismo ritual de siempre, otra panza.', h1:'<span class="titulo-aura">Deshinchá la panza y andá al baño sin hacer fuerza,</span> con café + prebiótico.', sub:'Sin pastillas, sin dietas, sin dejar el alcohol y sin la acidez del café común.', chip:'digestion', img:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-oferta-panza-v10-lb.jpg?width=1600', stats:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-stats-panza-v8-lb.jpg?width=1000', espera:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-que-esperar-panza-v8-lb.jpg?width=1000', resena:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-resena-ba-panza-v9.jpg?width=1000', objecion:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-objecion-panza-v8-lb.jpg?width=1000', testimonios:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-testimonios-panza-v13.jpg?width=1000', evidencia:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-evidencia-panza-v8-lb.jpg?width=1000', hitoImgs:['https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-panza1-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-panza2-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-panza3-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-panza4-v8.jpg?width=1000'], experta:{t:'¿Por qué a la mañana tenés la panza chata|y a la noche parecés embarazada?', p1:'<b>Mucha gente cuenta lo mismo: la panza se va inflando a lo largo del día.</b> El café común es ácido y suele caer pesado, y el estrés sube el cortisol, que puede hacer que retengas más líquido y que la panza se hinche todavía más.', p2:'Pulso suma <b>inulina prebiótica</b>, una fibra que ayuda a tu digestión y a ir al baño, y <b>reishi</b>, que ayuda a bajar el cortisol. Y no es otro café de hongos con gusto raro: es café instantáneo de verdad, con la misma cafeína, sin azúcar, y lo podés tomar frío o con hielo. Si no lo sentís, tenés 30 días para que te devolvamos la plata.'}, hitos:[['Energía pareja, sin pesadez','Café de verdad, que no te cae pesado.','Café que no cae pesado.'],['Chau bajón de las 3','Y una digestión más liviana, con inulina prebiótica.','Menos antojos.'],['Panza más liviana, menos hinchada','Comés sin miedo a inflarte.','Se nota en el jean.'],['Tu nueva base','Todos los días, en lugar de tu primer café.','Panza liviana, siempre.']], beneTitle:'6 razones por las que Pulso|le cae bien a tu panza.', beneCard:0, revTitle:'Clientes reales.|Panza liviana de verdad.', checks:['<b>1,2 g de fibra prebiótica que alimenta tu flora:</b> la que tu panza estaba pidiendo.','<b>300 mg de reishi para bajar el cortisol</b> que te infla la panza.','<b>800 mg de melena de león para el foco:</b> la cabeza clara todo el día.','<b>Sabe a café rico,</b> no a tierra como otros cafés de hongos.','<b>Que el jean te siga cerrando</b> a la noche.']},
    peso:{porque:'Hacés todo bien y la grasa de la panza «no baja con nada»: el estrés te sube el cortisol y la panza se lo lleva, y a la tarde el cuerpo te pide dulce. Pulso ayuda a bajar el cortisol, a saciarte y a ir al baño todos los días, desde tu café de siempre: el mismo ritual, para bajar la panza.', h1:'<span class="titulo-aura">Café funcional</span> con hongos adaptógenos', sub:'Una taza riquísima por día, durante un mes, para bajar el cortisol, tener energía más pareja y una panza liviana y deshinchada.', chip:'digestion', img:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-oferta-peso-v13-lb.jpg?width=1600', stats:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-stats-peso-v8-lb.jpg?width=1000', espera:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-que-esperar-peso-v10-lb.jpg?width=1000', resena:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-resena-ba-peso-v9.jpg?width=1000', objecion:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-objecion-peso-v11-lb.jpg?width=1000', testimonios:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-testimonios-peso-v13.jpg?width=1000', evidencia:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-evidencia-peso-v10-lb.jpg?width=1000', hitoImgs:['https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-peso1-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-peso2-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-peso3-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-peso4-v8.jpg?width=1000'], experta:{t:'¿Hacés todo bien y la panza|no baja con nada?', p1:'<b>No es falta de voluntad: es el estrés.</b> Cuando vivís a mil, con el trabajo y la familia encima, el cortisol sube y la grasa se junta justo en la panza, y a la tarde el cuerpo te pide dulce. Por eso entrenar más o contar calorías no alcanzó. ¿Es la edad o la menopausia? Cambian las hormonas y el cuerpo guarda ahí, pero se puede ayudar.', p2:'Pulso suma <b>reishi</b>, que ayuda a bajar el cortisol, e <b>inulina prebiótica</b>, que ayuda a saciarte y a tener menos antojos, a tu café de siempre. No es humo: es café de verdad, sin cambiar tu vida. ¿Los sofocos no te dejan tomarlo caliente? Tomalo frío o con hielo.'}, hitos:[['Energía pareja, sin el bajón de la tarde','Café de verdad, el primer paso para bajar la panza.','Llegás a la noche con pilas.'],['Menos antojos y la panza más liviana','La inulina te ayuda a saciarte y a ir al baño.','Chau picoteo.','SEMANA 2-3'],['Comés y no te inflás: la ropa te queda mejor','El reishi te ayuda a bajar el cortisol, que es el que te junta grasa en la panza.','Se nota en el espejo.'],['Metabolismo activo y más seguridad en vos','La cafeína natural ayuda a activar tu metabolismo, todos los días en lugar de tu primer café.','Se ve y se siente.']], beneTitle:'6 razones por las que Pulso te ayuda|a bajar la panza.', beneCard:0, revTitle:'Clientes reales.|Panza más liviana de verdad.', checks:['<b>1,2 g de inulina prebiótica para saciarte</b> y ayudarte a ir al baño todos los días.','<b>300 mg de reishi para bajar el cortisol y el estrés,</b> y además reducir los antojos de la tarde.','<b>800 mg de melena de león para recuperar tu energía de los 20</b> y llegar a la noche con ganas.','<b>Cafeína para activar tu metabolismo,</b> aunque sientas que se te frenó.','<b>Sabe a café rico,</b> no a tierra como otros cafés de hongos.']},
    calma:{porque:'Tomás café y el corazón se te va a mil, las manos tiemblan y la ansiedad no te suelta, porque la cafeína sola te agarra con el cortisol ya arriba. Pulso suma reishi, que ayuda a bajar el cortisol: el mismo ritual de tu café, con algo que te ayuda a bajar un cambio.', h1:'<span class="titulo-aura">Bajá un cambio sin dejar tu café,</span> con café + reishi.', sub:'Sin pastillas, sin pasarte al descafeinado y sin el corazón a mil de la cafeína sola.', chip:'calma', img:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-oferta-calma-v10-lb.jpg?width=1600', stats:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-stats-calma-v8-lb.jpg?width=1000', espera:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-que-esperar-calma-v8-lb.jpg?width=1000', resena:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-resena-ba-calma-v9.jpg?width=1000', objecion:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-objecion-calma-v8-lb.jpg?width=1000', testimonios:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-testimonios-calma-v13.jpg?width=1000', evidencia:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gal-evidencia-calma-v8-lb.jpg?width=1000', hitoImgs:['https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-calma1-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-calma2-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-calma3-v8.jpg?width=1000','https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-hito-calma4-v8.jpg?width=1000'], experta:{t:'¿Por qué el café te pone|el corazón a mil?', p1:'<b>No sos exagerada: es cafeína sola sobre un cuerpo que ya vive en modo estrés.</b> Con el cortisol arriba, un sorbo te acelera el corazón, te tiemblan las manos y la ansiedad se dispara. Por eso muchas terminan dejando el café y quedan agotadas.', p2:'Pulso <b>es tu café de siempre</b>: café instantáneo de verdad, con la misma cafeína, más <b>reishi</b>, que ayuda a bajar el cortisol, y melena de león. No es magia ni placebo de un día: tomá una taza todos los días, en lugar de tu primer café. Si te dan sofocos con el café caliente, tomalo frío o con hielo. Y si no lo sentís en 30 días, te devolvemos la plata.'}, hitos:[['Energía pareja, sin el corazón a mil','Cafeína con adaptógenos, sin taquicardia ni temblor.','Energía en calma.'],['Chau bajón de las 3','Una energía pareja, de la mañana a la tarde.','Cabeza clara.'],['Panza más liviana y calma de fondo','El reishi te ayuda a bajar el cortisol: calma de fondo.','Calma sin apagarte.'],['Tu nueva base','Todos los días, en lugar de tu primer café.','Con energía y en calma.']], beneTitle:'6 razones por las que Pulso es|el café para bajar un cambio.', beneCard:2, revTitle:'Clientas reales.|Café para bajar un cambio.', checks:['<b>300 mg de reishi para bajar el cortisol</b> que te tiene en alerta todo el día.','<b>800 mg de melena de león para el foco:</b> la cabeza clara sin pasarte de rosca.','<b>1,2 g de inulina prebiótica para ayudar a tu digestión,</b> sin azúcar.','<b>Sabe a café rico,</b> no a tierra como otros cafés de hongos.','<b>Llegás al final del día con menos carga mental</b> y sin quemarte.']}
  };
  function aplicar(d){
    const p=PERSONAS[d]; if(!p) return;
    if(BASE.h1!=null) resetear();
    const tit=document.querySelector('.side .titulo, .hero-top-movil .titulo');
    if(tit) tit.innerHTML=p.h1;
    const hs=document.querySelector('.hero-sub'); if(hs&&p.sub) hs.textContent=p.sub;
    const pq=document.getElementById('porqueTxt'); if(pq) pq.textContent=p.porque||pq.dataset.base;
    const ul=document.querySelector('.hero-checks');
    if(ul&&p.checks){ ul.innerHTML=p.checks.map(t=>'<li>'+t+'</li>').join(''); }
    const chip=document.querySelector('.rf-chip[data-dolor="'+p.chip+'"]');
    if(chip) chip.click();
    if(p.img){ const main=document.getElementById('galMain'); const th=document.querySelector('.thumbs button');
      if(th){ th.dataset.src=p.img; const ti=th.querySelector('img'); if(ti) ti.src=p.img.replace(/width=\d+/,'width=240'); }
      if(main && /oferta/.test(main.src)) main.src=p.img; }
    const bh=document.querySelector('#beneficios .section-head h2');
    if(bh&&p.beneTitle) bh.innerHTML=tono(p.beneTitle);
    const bg=document.querySelector('#beneficios .bene-grid');
    if(bg&&typeof p.beneCard==='number'&&bg.children[p.beneCard]) bg.prepend(bg.children[p.beneCard]);
    const rh=document.querySelector('#resenas .heading');
    if(rh&&p.revTitle) rh.innerHTML=tono(p.revTitle);
    function swapThumb(base, nuevo){
      if(!nuevo) return;
      const t=[...document.querySelectorAll('.thumbs button')].find(b=>b.dataset.src.includes(base));
      const main=document.getElementById('galMain');
      if(t){ if(main&&main.src.includes(t.dataset.src.split('/').pop())) main.src=nuevo;
        t.dataset.src=nuevo; const i=t.querySelector('img'); if(i) i.src=nuevo.replace(/width=\d+/,'width=240'); }
    }
    swapThumb('stats-', p.stats); swapThumb('que-esperar', p.espera); swapThumb('espera-', p.espera); swapThumb('resena-', p.resena); swapThumb('objecion-', p.objecion); swapThumb('evidencia-', p.evidencia); swapThumb('testimonios-', p.testimonios);
    const cards=[...document.querySelectorAll('.rf-card[data-dolor="'+p.chip+'"]')];
    const sl=document.getElementById('revSlider');
    if(sl&&cards.length){
      sl.innerHTML=cards.map((c,n)=>{
        const txt=c.querySelector('p').innerHTML;
        const nom=c.querySelector('.who b').textContent;
        const est=c.querySelector('.stars').textContent;
        const im=c.querySelector('.rf-foto'), img=im?(im.getAttribute('src')||im.dataset.src||'').replace(/width=\d+/,'width=400'):'', sello='<span class="compra-verif">'+(c.dataset.sello||'Ya lo probó')+'</span>';
        return '<div class="rev-item"><div class="rev-flex"><div style="flex:1;min-width:0"><div class="rev-top"><span class="stars">'+est+'</span><b class="rev-nombre">'+nom+'</b></div><p>'+txt+'</p>'+sello+'</div>'+(img?'<img class="rev-foto"'+(n?' loading="lazy"':'')+' decoding="async" src="'+img+'" alt="">':'')+'</div></div>';
      }).join('');
      if(window.initRevSlider) window.initRevSlider();
    }
    if(p.vt){
      document.querySelectorAll('.vt-card .vt-quote').forEach((q,i)=>{ q.textContent=p.vt[i%p.vt.length]; });
    }
    if(p.experta){
      const eh=document.querySelector('#experta h2');
      const eps=document.querySelectorAll('#experta p.copy');
      if(eh) eh.innerHTML=tono(p.experta.t);
      if(eps[0]) eps[0].innerHTML=p.experta.p1;
      if(eps[1]) eps[1].innerHTML=p.experta.p2;
    }
    if(p.hitoImgs){
      document.querySelectorAll('#diferencia .step .hito-img').forEach((im,i)=>{ if(p.hitoImgs[i]) im.src=p.hitoImgs[i]; });
    }
    if(p.hitos){
      const steps=[...document.querySelectorAll('#diferencia .step')];
      p.hitos.forEach((h,i)=>{ const st=steps[i]; if(!st) return;
        const t=st.querySelector('h3'), tx=st.querySelector('div>p'), pu=st.querySelector('.punch');
        if(t) t.textContent=h[0]; if(tx) tx.textContent=h[1]; if(pu) pu.textContent=h[2]; const n=st.querySelector('.n2'); if(n){ if(!n.dataset.base) n.dataset.base=n.textContent; n.textContent=h[3]||n.dataset.base; } });
    }
    const bf=document.querySelector('#beneficios .foto img');
    if(bf&&p.stats) bf.src=p.stats;
    try{localStorage.setItem('pulso_dolor',d);}catch(e){}
    dolorActual=d; pintarPop(); marcarBarra(d);
  }
  // Paso final del popup, por ángulo: foto real (la misma en compu a la derecha y en celu arriba del final) + el acento
  // en Broadsheet (una línea corta, palabras del VOC que ya usa PERSONAS). pa = encuadre de la foto alta (compu) ·
  // pw = encuadre de la franja de 190 px (celu). Las 4 fotos de ángulo son fotos reales de Pinterest con el pack oficial A
  // (emails/assets/pin, ninguna cara repetida de las reseñas): energía gr-cabeza · foco t-hombre14 · panza t-cafe54 ·
  // calma t-cafe42. En celu: energía y foco con cara + pack; panza y calma con el pack en uso (manos + taza), sin cortar la cara.
  const POP_FIN={
    general:{foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-gen-jarro-club-chica.jpg?width=1000', pa:'50% 58%', pw:'50% 56%', linea:'Energía pareja, todo el día.'},
    energia:{foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-pop-fin-energia.jpg?width=1000',  pa:'47% 50%', pw:'50% 2%',  linea:'Café que te acompaña toda la tarde'},
    foco:   {foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-pop-fin-foco.jpg?width=1000',     pa:'58% 50%', pw:'50% 62%', linea:'Cabeza clara, foco de corrido.'},
    peso:   {foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-pop-fin-panza.jpg?width=1000', pa:'50% 50%', pw:'50% 80%', linea:'Bajá la panza con tu café'},
    panza:  {foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-pop-fin-panza.jpg?width=1000',    pa:'50% 50%', pw:'50% 80%', linea:'Café + prebiótico para tu panza'},
    calma:  {foto:'https://cdn.shopify.com/s/files/1/0888/1143/8330/files/pulso-img-res-pop-fin-calma.jpg?width=1000',    pa:'60% 50%', pw:'50% 53%', linea:'Café con reishi para bajar un cambio'}
  };
  let dolorActual=null, pasoActual=0;
  const back=document.getElementById('popBack'), popEl=back.querySelector('.pop');
  const pasos=[document.getElementById('popPaso1'),document.getElementById('popPaso2'),document.getElementById('popPaso3'),document.getElementById('popPaso4')];
  // foto + línea del final: en el paso 1 va la general; desde el paso 2, la del ángulo elegido (si no eligió, la general)
  function pintarPop(){
    const f=POP_FIN[(pasoActual>0&&POP_FIN[dolorActual])?dolorActual:'general'];
    const img=document.getElementById('popFoto');
    if(img){
      img.dataset.pa=f.pa; img.dataset.pw=f.pw;   // el encuadre pedido (se aplica con la foto nueva ya cargada)
      if(img.getAttribute('src')!==f.foto){       // fundido corto al cambiar de foto
        img.classList.add('cambiando');
        img.src=f.foto;
        if(img.complete) popFotoLista();
      } else popFotoLista();
    }
    const ln=document.getElementById('popFinLinea'); if(ln) ln.textContent=f.linea;
    // 17/12 Nacho: el pop-up habla con las palabras del VOC v3 de cada ángulo (paso del mail)
    const MAILTXT={energia:'Dejanos tu mail: te guardamos el precio y te contamos cómo llegar entera a la tarde con una sola taza.',
      peso:'Dejanos tu mail: te guardamos el precio y te contamos por qué el estrés te junta panza y cómo ayudarte.',
      panza:'Dejanos tu mail: te guardamos el precio y te contamos por qué la panza se infla a lo largo del día.',
      calma:'Dejanos tu mail: te guardamos el precio y te contamos cómo bajar un cambio sin dejar el café.'};
    const ms=document.querySelector('#popPaso2 .pop-sub'); if(ms){ if(!ms.dataset.base) ms.dataset.base=ms.textContent; ms.textContent=MAILTXT[dolorActual]||ms.dataset.base; }
  }
  function popFotoLista(){
    const img=document.getElementById('popFoto'); if(!img) return;
    img.style.setProperty('--pa',img.dataset.pa||'50% 50%'); img.style.setProperty('--pw',img.dataset.pw||'50% 50%');
    img.classList.remove('cambiando');
  }
  const popFotoEl=document.getElementById('popFoto');
  if(popFotoEl){ popFotoEl.addEventListener('load',popFotoLista); popFotoEl.addEventListener('error',popFotoLista); }
  // barra demo: que muestre lo que se está viendo aunque se haya llegado por el popup
  function marcarBarra(d){
    const b=document.querySelector('.demo-bar'); if(!b) return;
    b.querySelectorAll('a[data-d]').forEach(x=>x.classList.toggle('on',x.dataset.d===(d||'')));
  }
  function paso(n){
    pasos.forEach((el,i)=>el.classList.toggle('off',i!==n));
    pasoActual=n; popEl.classList.toggle('fin',n===3);
    pintarPop();
    const b=document.querySelector('.demo-bar');
    if(b&&back.classList.contains('on')) b.querySelectorAll('a[data-pop]').forEach(x=>x.classList.toggle('on',x.dataset.pop===(n===3?'done':String(n))));
  }
  paso(0);
  const finOk=document.getElementById('popFinOk');
  if(finOk) finOk.textContent='Elegir mi tamaño';
  // la letra chica toma la renovación de los mismos precios del carrito
  const finLetra=document.getElementById('popFinLetra');
  if(finLetra&&typeof PRECIOS!=='undefined'&&PRECIOS[1]&&PRECIOS[1].sub&&PRECIOS[1].sub.renueva)
    finLetra.textContent='Oferta de Año Nuevo + kit de regalo · cancelás con un clic.';
  function cerrar(){back.classList.remove('on'); try{localStorage.setItem('pulso_pop','1');}catch(e){}}
  const params=new URLSearchParams(location.search);
  const hashParams=new URLSearchParams(location.hash.replace(/^#/,''));
  const dParam=params.get('d')||hashParams.get('d')||window.PULSO_D||null;
  const DEMO_SIEMPRE=false; // maqueta: barra demo siempre visible (poner en false al salir a dominio real)
  let demoOff=false; try{demoOff=sessionStorage.getItem('pulso_demo_off')==='1';}catch(e){}
  const demo=!demoOff&&!hashParams.has('celu')&&(DEMO_SIEMPRE||params.has('demo')||hashParams.has('demo'));   // en la vista celu se ve como la landing real, sin barra demo

  // valores base para volver a "General" sin recargar
  const BASE={};
  function capturar(){
    const tit=document.querySelector('.side .titulo'); BASE.h1=tit?tit.innerHTML:null;
    const hs=document.querySelector('.hero-sub'); BASE.sub=hs?hs.textContent:null;
    const ul=document.querySelector('.hero-checks'); BASE.checks=ul?ul.innerHTML:null;
    const bh=document.querySelector('#beneficios .section-head h2'); BASE.beneTitle=bh?bh.innerHTML:null;
    const bg=document.querySelector('#beneficios .bene-grid'); BASE.beneOrden=bg?[...bg.children]:null;
    const rh=document.querySelector('#resenas .heading'); BASE.revTitle=rh?rh.innerHTML:null;
    const main=document.getElementById('galMain'); BASE.slide=main?main.getAttribute('src'):null;
    const th=document.querySelector('.thumbs button'); BASE.thumb=th?th.dataset.src:null;
    BASE.thumbsAll=[...document.querySelectorAll('.thumbs button')].map(b=>b.dataset.src);
    const bf=document.querySelector('#beneficios .foto img'); BASE.statsFoto=bf?bf.getAttribute('src'):null;
    const ts=[...document.querySelectorAll('.thumbs button')];
    BASE.thumbStats=(ts.find(b=>b.dataset.src.includes('stats-'))||{}).dataset?.src||null;
    BASE.thumbEspera=(ts.find(b=>b.dataset.src.includes('que-esperar'))||{}).dataset?.src||null;
    const sl=document.getElementById('revSlider'); BASE.slider=sl?sl.innerHTML:null;
    BASE.vt=[...document.querySelectorAll('.vt-card .vt-quote')].map(q=>q.textContent);
    BASE.hitoImgs=[...document.querySelectorAll('#diferencia .step .hito-img')].map(im=>im.getAttribute('src'));
    const eh=document.querySelector('#experta h2'); BASE.expT=eh?eh.innerHTML:null;
    const eps=document.querySelectorAll('#experta p.copy');
    BASE.expP1=eps[0]?eps[0].innerHTML:null; BASE.expP2=eps[1]?eps[1].innerHTML:null;
    BASE.hitos=[...document.querySelectorAll('#diferencia .step')].map(st=>{
      const t=st.querySelector('h3'), tx=st.querySelector('div>p'), pu=st.querySelector('.punch');
      return [t?t.textContent:'', tx?tx.textContent:'', pu?pu.textContent:''];
    });
  }
  function resetear(){
    const tit=document.querySelector('.side .titulo'); if(tit&&BASE.h1!=null) tit.innerHTML=BASE.h1;
    const hs=document.querySelector('.hero-sub'); if(hs&&BASE.sub!=null) hs.textContent=BASE.sub;
    const pq=document.getElementById('porqueTxt'); if(pq) pq.textContent=pq.dataset.base;
    const ul=document.querySelector('.hero-checks'); if(ul&&BASE.checks!=null) ul.innerHTML=BASE.checks;
    const bh=document.querySelector('#beneficios .section-head h2'); if(bh&&BASE.beneTitle) bh.innerHTML=BASE.beneTitle;
    const bg=document.querySelector('#beneficios .bene-grid'); if(bg&&BASE.beneOrden) BASE.beneOrden.forEach(c=>bg.appendChild(c));
    const rh=document.querySelector('#resenas .heading'); if(rh&&BASE.revTitle) rh.innerHTML=BASE.revTitle;
    const main=document.getElementById('galMain'); if(main&&BASE.slide) main.src=BASE.slide;
    const th=document.querySelector('.thumbs button'); if(th&&BASE.thumb){ th.dataset.src=BASE.thumb; const ti=th.querySelector('img'); if(ti) ti.src=BASE.thumb; }
    const bf=document.querySelector('#beneficios .foto img'); if(bf&&BASE.statsFoto) bf.src=BASE.statsFoto;
    if(BASE.thumbsAll){ const mainEl=document.getElementById('galMain');
      document.querySelectorAll('.thumbs button').forEach((t,i)=>{ const o=BASE.thumbsAll[i]; if(!o||t.dataset.src===o) return;
        if(mainEl&&mainEl.src.endsWith(t.dataset.src)) mainEl.src=o;
        t.dataset.src=o; const im=t.querySelector('img'); if(im) im.src=o; }); }
    const sl=document.getElementById('revSlider'); if(sl&&BASE.slider!=null){ sl.innerHTML=BASE.slider; if(window.initRevSlider) window.initRevSlider(); }
    if(BASE.hitoImgs){ document.querySelectorAll('#diferencia .step .hito-img').forEach((im,i)=>{ if(BASE.hitoImgs[i]) im.src=BASE.hitoImgs[i]; }); }
    if(BASE.vt){ document.querySelectorAll('.vt-card .vt-quote').forEach((q,i)=>{ if(BASE.vt[i]!=null) q.textContent=BASE.vt[i]; }); }
    const eh=document.querySelector('#experta h2'); if(eh&&BASE.expT) eh.innerHTML=BASE.expT;
    const eps=document.querySelectorAll('#experta p.copy');
    if(eps[0]&&BASE.expP1!=null) eps[0].innerHTML=BASE.expP1;
    if(eps[1]&&BASE.expP2!=null) eps[1].innerHTML=BASE.expP2;
    if(BASE.hitos){ const steps=[...document.querySelectorAll('#diferencia .step')];
      BASE.hitos.forEach((h,i)=>{ const st=steps[i]; if(!st) return;
        const t=st.querySelector('h3'), tx=st.querySelector('div>p'), pu=st.querySelector('.punch');
        if(t) t.textContent=h[0]; if(tx) tx.textContent=h[1]; if(pu) pu.textContent=h[2]; const n=st.querySelector('.n2'); if(n){ if(!n.dataset.base) n.dataset.base=n.textContent; n.textContent=h[3]||n.dataset.base; } });
    }
    dolorActual=null; pintarPop();   // popup: vuelve a la foto y la línea generales
  }
  capturar();
  // vista celu: botón fijo arriba a la derecha (no adentro de la vista celu ni en pantallas chicas)
  if(!hashParams.has('celu')){
    const bc=document.createElement('button'); bc.type='button'; bc.className='btn-celu';
    bc.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>Ver en celu';
    document.body.appendChild(bc);
    bc.addEventListener('click',()=>{
      const act=document.querySelector('.demo-bar a[data-d].on'), d=act?act.dataset.d:'';
      const f=document.createElement('div'); f.className='celu-fondo';
      f.innerHTML='<div class="celu-marco"><div class="celu-estado"><span>9:41</span><i><svg width="17" height="11" viewBox="0 0 17 11" fill="#111"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="#111" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2" fill="#111"/><rect x="22.5" y="4" width="1.6" height="4" rx=".8" fill="#111" opacity=".4"/></svg></i></div>'
        +'<div class="celu-url"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>drinkpulso.com</div>'
        +'<iframe title="Vista celu · drinkpulso.com" src="'+location.href.split('#')[0]+'#'+(d?'d='+d+'&':'')+'celu"></iframe><div class="celu-home"></div></div><button class="celu-x" type="button">Cerrar vista celu</button>';
      document.body.appendChild(f); document.documentElement.style.overflow='hidden';
      const cerrarC=()=>{ f.remove(); document.documentElement.style.overflow=''; };
      f.querySelector('.celu-x').addEventListener('click',cerrarC);
      f.addEventListener('click',ev=>{ if(ev.target===f) cerrarC(); });
    });
  }
  if(demo){
    const bar=document.createElement('div'); bar.className='demo-bar';
    const tabs=[['','General'],['energia','Cansancio'],['peso','Bajar de peso'],['panza','Panza hinchada'],['calma','Estrés']];
    bar.innerHTML='<span class="demo-tag">DEMO</span>'
      +tabs.map(([v,t])=>'<a href="#" data-d="'+v+'" class="'+((dParam||'')===v?'on':'')+'">'+t+'</a>').join('')
      +'<span style="width:1px;background:rgba(248,244,238,.25);margin:2px 3px;flex:none">&nbsp;</span>'
      +'<a href="#" data-pop="0">Popup</a><a href="#" data-pop="1">Email</a><a href="#" data-pop="2">Teléfono</a><a href="#" data-pop="done">Activado</a>'
      +'<span style="width:1px;background:rgba(248,244,238,.25);margin:2px 3px;flex:none">&nbsp;</span>'
      +'<a href="#" data-carro="abrir">Carrito</a><a href="checkout.html" data-carro="checkout">Checkout</a>'
      +'<span style="width:1px;background:rgba(248,244,238,.25);margin:2px 3px;flex:none">&nbsp;</span>'
      +'<a href="#kit" data-kit="kit">Kit</a><a href="#" data-kit="regalos">Regalos</a>'
      +'<button class="demo-x" aria-label="Ocultar barra demo">×</button>';
    document.body.appendChild(bar); document.body.classList.add('con-demo');
    bar.querySelector('.demo-x').addEventListener('click',()=>{ bar.remove(); document.body.classList.remove('con-demo'); try{sessionStorage.setItem('pulso_demo_off','1');}catch(e){} });
    bar.querySelectorAll('a[data-pop]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();
      bar.querySelectorAll('a[data-pop]').forEach(x=>x.classList.remove('on'));
      el.classList.add('on');
      const v=el.dataset.pop;
      // «Activado» muestra el paso final con el ángulo marcado en la barra (General = versión general)
      if(v==='done'){ back.classList.add('on'); anuncioActivado(); paso(3); }
      else { back.classList.add('on'); paso(parseInt(v)); }
    }));
    // carrito y checkout: para ver cada pantalla con el estado actual del widget
    bar.querySelectorAll('a[data-carro]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();
      if(el.dataset.carro==='checkout') location.href=window.urlCheckout?window.urlCheckout():'checkout.html';
      else if(window.abrirCarrito) window.abrirCarrito();
    }));
    // kit de bienvenida (#kit) y regalos de todo el año (modal)
    bar.querySelectorAll('a[data-kit]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();
      if(el.dataset.kit==='regalos'){ if(window.abrirRegalos) window.abrirRegalos(); }
      else { const k=document.getElementById('kit'); if(k) k.scrollIntoView({behavior:'smooth',block:'start'}); }
    }));
    bar.querySelectorAll('a[data-d]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();
      bar.querySelectorAll('a[data-d]').forEach(x=>x.classList.remove('on'));
      el.classList.add('on');
      const d=el.dataset.d;
      if(d&&PERSONAS[d]) aplicar(d); else resetear();
    }));
    if(dParam&&PERSONAS[dParam]) aplicar(dParam);
  } else {
    let visto=null, guardado=null;
    try{visto=localStorage.getItem('pulso_pop'); guardado=localStorage.getItem('pulso_dolor');}catch(e){}
    if(dParam&&PERSONAS[dParam]){ aplicar(dParam); }
    else if(guardado&&PERSONAS[guardado]){ aplicar(guardado); }
    /* interruptor: window.PULSO_POPUP=false en la página lo apaga */ if(!visto&&window.PULSO_POPUP!==false){ setTimeout(()=>{ back.classList.add('on'); popMedir('vista'); }, 1400); }   // 14/12 Nacho: el popup también en las landings de ángulo
  }
  document.querySelectorAll('.pop-opt').forEach(b=>b.addEventListener('click',()=>{ aplicar(b.dataset.d); paso(1); }));
  document.getElementById('popMailOk').addEventListener('click',()=>{
    const v=document.getElementById('popMail').value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){document.getElementById('popMail').style.borderColor='#b4633a';return;}
    try{localStorage.setItem('pulso_mail',v);}catch(e){} mandarLead(); popMedir('mail'); paso(2);
  });

  // 20/12: cuántos VEN el pop-up y cuántos dejan el mail, por día y landing (función pulsoPopup en cleargy-creators).
  // Una vez por sesión del navegador cada cosa; no cuenta la barra DEMO. Tabla: us-central1-cleargy-creators.cloudfunctions.net/pulsoPopup
  function popMedir(ev){
    try{ if(sessionStorage.getItem('pulso_pm_'+ev)) return; sessionStorage.setItem('pulso_pm_'+ev,'1'); }catch(e){}
    try{ fetch('https://us-central1-cleargy-creators.cloudfunctions.net/pulsoPopup',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({ev:ev,landing:window.PULSO_D||'general',v:'pop1'}),keepalive:true}); }catch(e){}
  }
  // 14/12: el popup manda el contacto a Klaviyo (lista y cuenta en window.PULSO_KLAVIYO={company:'XXXX',list:'YYYY'}).
  // Sin esa config queda guardado en el navegador y el mail se precarga en el checkout de Shopify.
  function mandarLead(extra){
    let mail='',tel='',dolor=''; try{ mail=localStorage.getItem('pulso_mail')||''; tel=localStorage.getItem('pulso_tel')||''; dolor=localStorage.getItem('pulso_dolor')||''; }catch(e){}
    const K=window.PULSO_KLAVIYO; if(!mail||!K||!K.company||!K.list) return;
    const attrs={email:mail, properties:{'Dolor popup':dolor||'general','Landing':window.PULSO_D||'general','Fuente':'Popup landing Pulso'}};
    if(tel){ const d=String(tel).replace(/\D/g,'').replace(/^54/,'').replace(/^9/,'').replace(/^0/,''); if(d.length>=8) attrs.phone_number='+549'+d; }
    const body={data:{type:'subscription',attributes:{custom_source:'Popup landing Pulso',profile:{data:{type:'profile',attributes:attrs}}},relationships:{list:{data:{type:'list',id:K.list}}}}};
    try{ fetch('https://a.klaviyo.com/client/subscriptions/?company_id='+encodeURIComponent(K.company),{method:'POST',headers:{'Content-Type':'application/vnd.api+json','revision':'2024-10-15'},body:JSON.stringify(body),keepalive:true}); }catch(e){}
  }
  function anuncioActivado(){
    const a=document.querySelector('.announce-main')||document.querySelector('.announce');
    if(a&&!a.classList.contains('ny')) a.innerHTML='★ <b>Tu precio de lanzamiento + kit de regalo quedaron activados</b> ★';
  }
  // activado: como antes guarda que ya lo vio y cambia la barra de anuncio, pero el popup queda abierto en el
  // paso final personalizado; atrás la página baja al widget de compra (lo de siempre al cerrar).
  function activado(){
    try{localStorage.setItem('pulso_pop','1');}catch(e){}
    anuncioActivado();
    paso(3);
    const c=document.getElementById('comprar')||document.querySelector('.buy'); if(c) c.scrollIntoView({behavior:'smooth'});
  }
  // «Quiero mi kit»: cierra el popup y abre el carrito en 1 caja del Club (lo que promete el botón)
  // Antes de abrir el carrito, el foco pasa al botón del widget (visible): el carrito lo guarda y lo devuelve ahí al cerrarse.
  if(finOk) finOk.addEventListener('click',()=>{
    cerrar();
    const t=document.querySelector('.pk-list'); if(t) t.scrollIntoView({block:'center',behavior:'smooth'});
  });
  function telValido(raw){
    let v=raw.replace(/\D/g,'');
    v=v.replace(/^0+/,'');
    if(v.startsWith('549')) v=v.slice(3); else if(v.startsWith('54')) v=v.slice(2);
    if(v.length===11&&v[0]==='9') v=v.slice(1);
    if(v.length===12&&v.slice(0,2)==='15') v=v.slice(2);
    if(v.length===11&&v.slice(2,4)==='15') v=v.slice(0,2)+v.slice(4);
    if(v.length===12&&v.slice(3,5)==='15') v=v.slice(0,3)+v.slice(5);
    if(!/^\d{10}$/.test(v)) return null;
    if(!/^(11|2\d|3\d)/.test(v)) return null;
    if(/^(\d)\1{9}$/.test(v)) return null;
    if('1234567890'.includes(v)||'0123456789'.includes(v)) return null;
    return v;
  }
  document.getElementById('popTelOk').addEventListener('click',()=>{
    const inp=document.getElementById('popTel');
    const v=telValido(inp.value);
    if(!v){inp.style.borderColor='#b4633a'; inp.value=''; inp.placeholder='Poné tu número con característica'; return;}
    try{localStorage.setItem('pulso_tel',v);}catch(e){} mandarLead(); activado();
  });
  document.getElementById('popTelSkip').addEventListener('click',()=>{ mandarLead(); activado(); });
  document.getElementById('popX').addEventListener('click',cerrar);
  document.getElementById('popSkip').addEventListener('click',cerrar);
})();


// Kit de bienvenida (card del Club): abre el modal de regalos ahí arriba (lo maneja el bloque del modal, más abajo)

// Kit de bienvenida (#kit): en el celular el carrusel deja de fundirse a la derecha cuando llegó a la última card
(function(){ const g=document.getElementById('kitGrid'); if(!g) return;
  let t=null;
  const bordes=()=>g.classList.toggle('al-final',g.scrollLeft+g.clientWidth>=g.scrollWidth-6);
  g.addEventListener('scroll',()=>{ clearTimeout(t); t=setTimeout(bordes,40); },{passive:true});
  window.addEventListener('resize',bordes); bordes();
})();

// ===== Regalos de todo el año (modal; calco del popup «Gifts throughout the year» de Everyday Dose) =====
// Celular: hoja que sube desde abajo · compu: centrado. X arriba a la derecha, Esc y tocar afuera cierran.
// «Quiero mi kit»: cierra y abre el carrito en 1 caja del Club (como el final del popup descuento).
(function(){
  const fondo=document.getElementById('rgFondo'); if(!fondo) return;
  const hoja=fondo.querySelector('.rg'), el=id=>document.getElementById(id);
  let abierto=false, previo=null, tFin=null;
  const sinMovimiento=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ok=el('rgOk'), letra=el('rgLetra');
  if(typeof PRECIOS!=='undefined'&&PRECIOS[1]&&PRECIOS[1].sub){
    if(ok) ok.textContent='Quiero mi kit — '+PRECIOS[1].sub.now;
    if(letra&&PRECIOS[1].sub.renueva) letra.textContent='Cada 28 días a $49.900 + envío, con un regalo en cada caja · cancelás con un clic.'; /* 16/12 Nacho: envío gratis a sucursal SOLO en la 1ª caja; las renovaciones pagan el envío; a domicilio +$3.900 */
  }
  function focables(){ return [...hoja.querySelectorAll('button,a[href]')].filter(x=>!x.disabled&&x.offsetParent!==null); }
  function abrir(){
    if(abierto) return;
    abierto=true; previo=document.activeElement; clearTimeout(tFin);
    const barra=window.innerWidth-document.documentElement.clientWidth;   // que no salte el fondo al sacar el scroll
    if(barra>0) document.body.style.paddingRight=barra+'px';
    document.documentElement.classList.add('cr-lock');
    fondo.hidden=false; fondo.setAttribute('aria-hidden','false');
    el('rgCuerpo').scrollTop=0;
    void fondo.offsetWidth;                                                 // arranca la animación desde abajo
    fondo.classList.add('on');
    requestAnimationFrame(()=>{ try{ el('rgX').focus({preventScroll:true}); }catch(e){} });
  }
  function cerrar(op){
    if(!abierto) return;
    abierto=false;
    fondo.classList.remove('on'); fondo.setAttribute('aria-hidden','true');
    const fin=()=>{ if(!abierto) fondo.hidden=true; };
    if(sinMovimiento()) fin(); else tFin=setTimeout(fin,400);
    const carrito=document.getElementById('carrito');
    if(!(carrito&&carrito.classList.contains('on'))){ document.documentElement.classList.remove('cr-lock'); document.body.style.paddingRight=''; }
    if(!(op&&op.sinFoco)&&previo&&previo.focus){ try{ previo.focus({preventScroll:true}); }catch(e){} }
  }
  el('rgX').addEventListener('click',()=>cerrar());
  fondo.addEventListener('click',e=>{ if(e.target===fondo) cerrar(); });
  document.addEventListener('keydown',e=>{
    if(!abierto) return;
    if(e.key==='Escape'){ e.preventDefault(); cerrar(); return; }
    if(e.key==='Tab'){                                   // el foco no se escapa del modal
      const f=focables(); if(!f.length) return;
      const a=f[0], z=f[f.length-1];
      if(!hoja.contains(document.activeElement)){ e.preventDefault(); a.focus(); }
      else if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); }
      else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); }
    }
  });
  // el carrito guarda el foco y lo devuelve al cerrarse: que vuelva a lo que abrió el modal (o al botón del widget)
  if(ok) ok.addEventListener('click',()=>{
    const ancla=previo; cerrar({sinFoco:true});
    const destino=(ancla&&ancla!==document.body&&ancla.offsetParent!==null)?ancla:el('ctaBig');
    if(destino){ try{ destino.focus({preventScroll:true}); }catch(e){} }
    if(window.abrirCarrito) window.abrirCarrito({plan:'sub',q:1});
  });
  // las cards del kit dentro del modal salen de la sección #kit (una sola fuente)
  const kg=el('kitGrid'), rk=el('rgKitGrid');
  if(kg&&rk&&!rk.children.length) [...kg.children].forEach(li=>{ const c=li.cloneNode(true); c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id')); rk.appendChild(c); });
  const ir=(a)=>{ const c=el('rgCuerpo'), d=el(a==='anio'?'rgAnio':'rgKit'); if(c&&d) c.scrollTop=a==='anio'?d.offsetTop-12:0; };
  const ver=el('kitVerAno'); if(ver) ver.addEventListener('click',()=>{ abrir(); ir('anio'); });
  const tira=el('kitTira'); if(tira) tira.addEventListener('click',e=>{ e.stopPropagation(); abrir(); ir('kit'); });
  window.abrirRegalos=abrir; window.cerrarRegalos=cerrar;
})();

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
