(() => {
  'use strict';
  const $ = id => document.getElementById(id), div = window.divisionP00P, model = window.modeloP00P;
  function placa(){return window.fabricacionTaller.leer();}
  function comprobarPlaca(p){
    if(p.montajeBisagra||p.montajesBisagra?.length||p.bisagrasIntegradas?.length)return ['Estudia la división con la bisagra desactivada. Revisa la posición del asiento en el módulo que vaya a llevarla.'];
    if(Object.values(p.encajes||{}).some(Boolean))
      return ['Estudia los cortes con los bordes lisos. La composición de caja permite exportar sus módulos con encajes.'];
    return model.validar(p);
  }
  function opciones(){return {margen:$('margen').valueAsNumber,saliente:$('saliente-estimado').valueAsNumber,reserva:$('reserva-corte').valueAsNumber};}
  function leerCortes(texto){return texto.trim()?texto.split(',').map(s=>s.trim()===''?NaN:Number(s.trim())):[];}
  const resumen=t=>window.bloquesTaller?.resumen('plan-division',t);
  resumen('Sin estudiar');
  function mostrar(r){resumen(r.errores.length?(r.modulos.length?`Con conflictos · ${r.modulos.length} módulos`:'No se puede estudiar con esta placa'):`Sin conflictos · ${r.modulos.length} ${r.modulos.length===1?'módulo':'módulos'}`);const cont=$('resultado-cortes');cont.replaceChildren();let msg=document.createElement('p');msg.textContent=r.errores.length?'Conflictos: '+r.errores.join(' '):'Propuesta geométrica sin conflictos detectados. La orientación y huella son candidatas; confirma adhesión y laminado en Bambu Studio. No se validan uniones, ensamblaje ni resistencia.';cont.append(msg);for(const m of r.modulos){const p=document.createElement('p');p.textContent=`${m.id}: X ${m.x0}–${m.x1}, Y ${m.y0}–${m.y1} mm; envolvente estimada ${m.huellaX} × ${m.huellaY} mm; orientación ${m.orientacion||'no encontrada'}${m.huella?' · huella candidata '+m.huella.join(' × ')+' mm':''}.`;cont.append(p);}}
  $('proponer-cortes').onclick=()=>{const p=placa(), err=comprobarPlaca(p);if(err.length){mostrar({errores:err,modulos:[]});return;}const r=div.proponer(p,opciones());$('cortes-x').value=r.cortesX.join(', ');$('cortes-y').value=r.cortesY.join(', ');mostrar(r);};
  $('revisar-cortes').onclick=()=>{const p=placa(),err=comprobarPlaca(p);if(err.length){mostrar({errores:err,modulos:[]});return;}mostrar(div.evaluar(p,{...opciones(),cortesX:leerCortes($('cortes-x').value),cortesY:leerCortes($('cortes-y').value)}));};
  function invalidar(){const aviso='Parámetros modificados: vuelve a comprobar los cortes.';if($('resultado-cortes').textContent!==aviso){$('resultado-cortes').textContent=aviso;resumen('Parámetros cambiados · vuelve a comprobar');}}
  ['form','margen','saliente-estimado','reserva-corte','cortes-x','cortes-y'].forEach(id=>$(id).addEventListener('input',invalidar));
  window.addEventListener('taller-editor-actualizado',invalidar);
})();
