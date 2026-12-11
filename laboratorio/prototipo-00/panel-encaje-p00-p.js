(() => {
  'use strict';
  const $=id=>document.getElementById(id), salida=$('estado-encaje'), svg=$('croquis-encaje');
  function placa(){return {...window.fabricacionTaller.leer(),borde:$('borde-encaje').value,tipo:$('tipo-encaje').value};}
  function actualizar(){
    const p=placa(), errores=window.encajeP00P.validar(p);svg.replaceChildren();$('exportar-encaje').disabled=errores.length>0;
    if(errores.length){salida.textContent=errores.join(' ');return;}
    salida.textContent='Propuesta lista para exportar como SCAD independiente. El visor 3D principal y el STL de placa no incluyen este encaje; no se guarda en las revisiones.';
    const ns='http://www.w3.org/2000/svg',escala=Math.min(260/p.ancho,170/p.fondo),x=(360-p.ancho*escala)/2,y=35;
    function el(n,a){const v=document.createElementNS(ns,n);Object.entries(a).forEach(([k,val])=>v.setAttribute(k,val));svg.append(v);}
    el('rect',{x,y,width:p.ancho*escala,height:p.fondo*escala,fill:'#c6deea',stroke:'#324659'});
    const borde=p.borde, centroX=x+p.ancho*escala/2,centroY=y+p.fondo*escala/2, esMax=borde==='derecho'||borde==='superior', ext=p.tipo==='lengueta', dx=10*escala, dy=16*escala;
    if(borde==='derecho'||borde==='izquierdo'){
      const pos=esMax?x+p.ancho*escala:x;el('rect',{x:pos+(ext?(esMax?0:-dx):(esMax?-dx:0)),y:centroY-dy/2,width:dx,height:dy,fill:ext?'#d9a25f':'#7295aa',stroke:'#324659'});
    }else{
      const pos=esMax?y:y+p.fondo*escala;el('rect',{x:centroX-dy/2,y:pos+(ext?(esMax?-dx:0):(esMax?0:-dx)),width:dy,height:dx,fill:ext?'#d9a25f':'#7295aa',stroke:'#324659'});
    }
  }
  $('form').addEventListener('input',actualizar);$('form').addEventListener('click',()=>setTimeout(actualizar,0));
  window.addEventListener('taller-editor-actualizado',actualizar);
  ['borde-encaje','tipo-encaje'].forEach(id=>$(id).addEventListener('change',actualizar));
  $('versiones').addEventListener('click',()=>setTimeout(actualizar,0));$('legado').addEventListener('click',()=>setTimeout(actualizar,0));$('importar').addEventListener('change',()=>setTimeout(actualizar,0));
  new MutationObserver(actualizar).observe($('taladros'),{childList:true});
  $('exportar-encaje').addEventListener('click',()=>{try{const p=placa(), contenido=window.encajeP00P.scad(p);const url=URL.createObjectURL(new Blob([contenido],{type:'text/plain'})),a=document.createElement('a');a.href=url;a.download=`P00-P-${p.borde}-${p.tipo}-estudio.scad`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){salida.textContent=e.message;}});
  actualizar();
})();
