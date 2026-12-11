/* División candidata de P00-P: mm. No genera ni valida uniones fabricables. */
(function(root){
  'use strict';
  const impresora=root.tallerImpresionA1||(typeof module!=='undefined'&&module.exports?require('../impresion-a1.js'):null);
  const uniones=root.unionesP00P||(typeof module!=='undefined'&&module.exports?require('./uniones-p00-p.js'):null);
  const modelo=root.modeloP00P||(typeof module!=='undefined'&&module.exports?require('./modelo-p00-p.js'):null);
  if(!impresora||!uniones||!modelo)throw Error('Faltan las referencias compartidas de impresión y geometría.');
  function cortes(longitud, capacidad){
    if(!Number.isFinite(longitud)||longitud<=0||!Number.isFinite(capacidad)||capacidad<=0) throw Error('Dimensiones inválidas.');
    const n=Math.ceil(longitud/capacidad);
    if(n>100) throw Error('Demasiados módulos para esta propuesta.');
    return Array.from({length:n-1},(_,i)=>longitud*(i+1)/n);
  }
  function comprobarEje(c,longitud,nombre,errores){
    if(!Array.isArray(c)){errores.push('Cortes '+nombre+': lista inválida.');return false;}
    let ultimo=0;
    for(const x of c){if(!Number.isFinite(x)||x<=ultimo||x>=longitud){errores.push('Cortes '+nombre+': deben estar ordenados, separados y dentro de la placa.');return false;}ultimo=x;}
    return true;
  }
  function evaluar(p,op){
    const errores=[];
    if(!p||![p.ancho,p.fondo,p.espesor].every(v=>Number.isFinite(v)&&v>0)||!Array.isArray(p.taladros)) return {errores:['Placa inválida.'],modulos:[]};
    const fallos=modelo.validar(p);if(fallos.length)return {errores:fallos,modulos:[]};
    const {cortesX,cortesY,margen=5,saliente=8,reserva=5}=op||{};
    if(![margen,saliente,reserva].every(v=>Number.isFinite(v)&&v>=0)||margen<impresora.margenXYmm||margen>=90) return {errores:[`El margen XY no puede ser menor que la reserva de proyecto de ${impresora.margenXYmm} mm por lado.`],modulos:[]};
    const xok=comprobarEje(cortesX,p.ancho,'X',errores),yok=comprobarEje(cortesY,p.fondo,'Y',errores);
    if(!xok||!yok)return {errores,modulos:[]};
    for(let i=0;i<p.taladros.length;i++){
      const h=p.taladros[i];
      const diametro=uniones.diametroReserva(h);
      if(!h||![h.x,h.y,h.diametro,diametro].every(Number.isFinite)||h.diametro<=0){errores.push(`Taladro ${i+1}: inválido.`);continue;}
      if(cortesX.some(v=>Math.abs(v-h.x)<=diametro/2+reserva)||cortesY.some(v=>Math.abs(v-h.y)<=diametro/2+reserva)) errores.push(`Taladro ${i+1}: invade un corte o su reserva.`);
    }
    const xs=[0,...cortesX,p.ancho],ys=[0,...cortesY,p.fondo],modulos=[];
    const limites=uniones.limites(p);
    for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){
      const ancho=xs[i+1]-xs[i],fondo=ys[j+1]-ys[j];
      // Los módulos cortados reservan el saliente estimado en ese eje; los ejes sin corte
      // conservan la envolvente real de la geometría común (incluidos encajes y resaltes).
      const huellaX=xs.length>2?ancho+saliente:limites[0],huellaY=ys.length>2?fondo+saliente:limites[1];
      const orientacion=impresora.comprobarRectanguloXY(huellaX,huellaY,margen);
      const id=`M${j+1}-${i+1}`;
      if(!orientacion.cabe||limites[2]>impresora.volumenNominalMm.z) errores.push(`${id}: excede la zona XY de referencia de ${impresora.zonaReferenciaXYmm} mm o la altura nominal de la A1.`);
      modulos.push({id,x0:xs[i],x1:xs[i+1],y0:ys[j],y1:ys[j+1],huellaX,huellaY,orientacion:orientacion.orientacion,huella:orientacion.huella});
    }
    return {errores,modulos};
  }
  function buscarCortes(longitud, capacidad, prohibidas) {
    // Malla de 0,5 mm: una búsqueda acotada y reproducible, no una prueba de imposibilidad geométrica.
    const paso=0.5, max=Math.floor(longitud/paso), alcanzable=new Map([[0,null]]), cola=[0];
    if(max>6000) throw Error('Dimensión demasiado grande para la búsqueda.');
    for(let k=0;k<cola.length;k++){
      const anterior=cola[k], origen=anterior*paso;
      if(longitud-origen<=capacidad){const r=[];let n=anterior;while(n!==0){r.push(n*paso);n=alcanzable.get(n);}return r.reverse();}
      const hasta=Math.min(max,Math.floor((origen+capacidad)/paso));
      for(let n=hasta;n>anterior;n--){const x=n*paso;if(x>=longitud||alcanzable.has(n)||prohibidas.some(z=>Math.abs(x-z.centro)<=z.radio))continue;alcanzable.set(n,anterior);cola.push(n);}
    }
    return null;
  }
  function proponer(p,opciones){
    const {margen=impresora.margenXYmm,saliente=8,reserva=5}=opciones||{};
    if(!p||![p.ancho,p.fondo,p.espesor].every(v=>Number.isFinite(v)&&v>0)||!Array.isArray(p.taladros)||![margen,saliente,reserva].every(v=>Number.isFinite(v)&&v>=0)||margen<impresora.margenXYmm||margen>=90)
      return {errores:['Parámetros inválidos.'],modulos:[],cortesX:[],cortesY:[]};
    const fallos=modelo.validar(p);if(fallos.length)return {errores:fallos,modulos:[],cortesX:[],cortesY:[]};
    const limites=uniones.limites(p), plantaCompleta=impresora.comprobarRectanguloXY(limites[0],limites[1],margen);
    if(plantaCompleta.cabe&&limites[2]<=impresora.volumenNominalMm.z){
      const evaluacion=evaluar(p,{cortesX:[],cortesY:[],margen,saliente,reserva});
      return {...evaluacion,cortesX:[],cortesY:[]};
    }
    const capacidad=impresora.zonaReferenciaXYmm-2*(margen-impresora.margenXYmm)-saliente;
    if(capacidad<=0)return {errores:['Sin espacio disponible con este margen y saliente.'],modulos:[],cortesX:[],cortesY:[]};
    if(p.taladros.some(h=>!h||![h.x,h.y,h.diametro,uniones.diametroReserva(h)].every(Number.isFinite)||h.diametro<=0))return {errores:['Taladros inválidos.'],modulos:[],cortesX:[],cortesY:[]};
    let cortesX,cortesY;try{
      cortesX=limites[0]+2*margen<=impresora.volumenNominalMm.x?[]:buscarCortes(p.ancho,capacidad,p.taladros.map(h=>({centro:h.x,radio:uniones.diametroReserva(h)/2+reserva})));
      cortesY=limites[1]+2*margen<=impresora.volumenNominalMm.y?[]:buscarCortes(p.fondo,capacidad,p.taladros.map(h=>({centro:h.y,radio:uniones.diametroReserva(h)/2+reserva})));
    }catch(e){return {errores:[e.message],modulos:[],cortesX:[],cortesY:[]};}
    if(!cortesX||!cortesY)return {errores:['No se encontró una división válida en la malla de 0,5 mm; ajustar parámetros o cortes.'],modulos:[],cortesX:cortesX||[],cortesY:cortesY||[]};
    return {...evaluar(p,{cortesX,cortesY,margen,saliente,reserva}),cortesX,cortesY};
  }
  const api={evaluar,proponer};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.divisionP00P=api;
})(typeof window!=='undefined'?window:globalThis);
