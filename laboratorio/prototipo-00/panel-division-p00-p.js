(() => {
  'use strict';
  const $ = id => document.getElementById(id), div = window.divisionP00P, model = window.modeloP00P;
  function placa(){return {ancho:$('ancho').valueAsNumber,fondo:$('fondo').valueAsNumber,espesor:$('espesor').valueAsNumber,taladros:[...$('taladros').children].map(f=>Object.fromEntries([...f.querySelectorAll('input')].map(i=>[i.dataset.campo,i.valueAsNumber])))};}
  function opciones(){return {margen:$('margen').valueAsNumber,saliente:$('saliente-estimado').valueAsNumber,reserva:$('reserva-corte').valueAsNumber};}
  function leerCortes(texto){return texto.trim()?texto.split(',').map(s=>s.trim()===''?NaN:Number(s.trim())):[];}
  function mostrar(r){const cont=$('resultado-cortes');cont.replaceChildren();let msg=document.createElement('p');msg.textContent=r.errores.length?'Conflictos: '+r.errores.join(' '):'Propuesta nominal sin conflictos detectados. No valida geometría, ensamblaje ni resistencia.';cont.append(msg);for(const m of r.modulos){const p=document.createElement('p');p.textContent=`${m.id}: X ${m.x0}–${m.x1}, Y ${m.y0}–${m.y1} mm; envolvente reservada ${m.huellaX} × ${m.huellaY} mm.`;cont.append(p);}}
  $('proponer-cortes').onclick=()=>{const p=placa(), err=model.validar(p);if(err.length){mostrar({errores:err,modulos:[]});return;}const r=div.proponer(p,opciones());$('cortes-x').value=r.cortesX.join(', ');$('cortes-y').value=r.cortesY.join(', ');mostrar(r);};
  $('revisar-cortes').onclick=()=>{const p=placa(),err=model.validar(p);if(err.length){mostrar({errores:err,modulos:[]});return;}mostrar(div.evaluar(p,{...opciones(),cortesX:leerCortes($('cortes-x').value),cortesY:leerCortes($('cortes-y').value)}));};
  ['form','margen','saliente-estimado','reserva-corte','cortes-x','cortes-y'].forEach(id=>$(id).addEventListener('input',()=>{$('resultado-cortes').textContent='Parámetros modificados: vuelve a comprobar los cortes.';}));
})();
