/* Pulso · preventa v3 (18/12: la fecha de entrega se calcula sola) · antes (17/12/2026, pedido de Nacho): la tienda vende desde ya. Barra arriba + aviso de entrega
   («tu pedido se entrega entre el 25 y el 28 de diciembre») debajo del botón y en el carrito.
   Además, lo básico para que no copien la página fácil: sin clic derecho ni atajos de «inspeccionar» o «ver código».
   (No hay forma de impedirlo del todo: esto solo lo hace más difícil.) */
(function(){
  function pulsoEntrega(){ /* 18/12: fecha que se calcula sola: 3 a 6 días hábiles desde hoy, nunca antes del 25/12 (llegada del café) */
    var M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    function hab(d,n){ d=new Date(d.getFullYear(),d.getMonth(),d.getDate()); while(n>0){ d.setDate(d.getDate()+1); var w=d.getDay(); if(w&&w<6) n--; } return d; }
    var hoy=new Date(), a=hab(hoy,3), piso=new Date(2026,11,25), pre=false; if(a<piso){ a=piso; pre=true; }
    var b=hab(a,3);
    var t=a.getMonth()===b.getMonth()?('el '+a.getDate()+' y el '+b.getDate()+' de '+M[b.getMonth()]):('el '+a.getDate()+' de '+M[a.getMonth()]+' y el '+b.getDate()+' de '+M[b.getMonth()]);
    return {texto:t, preventa:pre};
  }
  var E=pulsoEntrega(); window.PULSO_ENTREGA=E;
  var ENTREGA=(E.preventa?'Preventa: tu pedido se entrega entre ':'Tu pedido llega entre ')+E.texto;
  var css=document.createElement('style');
  css.textContent='.pv-bar{position:relative;z-index:50;background:#35261B;color:#F8F4EE;text-align:center;font:600 13px/1.35 var(--f-texto,system-ui);padding:9px 14px}'+
    '.pv-bar b{color:#E3CBB0}.pv-nota{font-size:13px;color:#795138;text-align:center;margin:8px 0 0}';
  document.head.appendChild(css);
  var bar=document.createElement('div'); bar.className='pv-bar';
  bar.innerHTML='🚚 <b>'+(E.preventa?'Preventa activa':'Envío a domicilio')+'</b> · tu pedido '+(E.preventa?'se entrega':'llega')+' entre <b>'+E.texto+'</b>';
  document.body.insertBefore(bar, document.body.firstChild);
  function nota(cerca,id){ if(!cerca||document.getElementById(id)) return;
    var p=document.createElement('p'); p.className='pv-nota'; p.id=id; p.textContent=ENTREGA+'.'; cerca.parentNode.insertBefore(p,cerca.nextSibling); }
  function poner(){ nota(document.getElementById('ctaPack'),'pvNotaCta'); /* 17/12 Nacho: sin nota de preventa en el carrito */ }
  poner(); setTimeout(poner,800); setTimeout(poner,2500);
  // sin clic derecho ni atajos de herramientas de desarrollo / ver código
  document.addEventListener('contextmenu',function(e){ e.preventDefault(); });
  document.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase(), m=e.ctrlKey||e.metaKey;
    if(k==='f12' || (m&&e.shiftKey&&(k==='i'||k==='j'||k==='c')) || (m&&e.altKey&&(k==='i'||k==='j'||k==='c'||k==='u')) || (m&&(k==='u'||k==='s'))){ e.preventDefault(); e.stopPropagation(); }
  }, true);
  document.addEventListener('dragstart',function(e){ if(e.target&&e.target.tagName==='IMG') e.preventDefault(); });
})();
