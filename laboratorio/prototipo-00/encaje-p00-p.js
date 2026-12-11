// Interfaz experimental de media madera. No sustituye a la placa guardada.
(function(root){
  'use strict';
  function validar(p){
    const e=[];
    if(!p||![p.ancho,p.fondo,p.espesor].every(Number.isFinite)||p.ancho<45||p.fondo<45||p.espesor<5) e.push('La placa debe medir al menos 45 × 45 × 5 mm.');
    if(p&&[p.ancho,p.fondo,p.espesor].some(v=>v>3000))e.push('Las dimensiones no pueden superar 3000 mm.');
    if(!p||!['izquierdo','derecho','inferior','superior'].includes(p.borde)||!['lengueta','canal'].includes(p.tipo)) e.push('Selecciona un borde y un tipo de encaje.');
    if(!p||!Array.isArray(p.taladros)) return e.concat('Faltan los taladros.');
    if(p && Array.isArray(p.taladros) && p.taladros.length) e.push('Para este estudio utiliza una placa sin taladros: aún no se comprueban interferencias con el encaje.');
    return e;
  }
  function scad(p){
    const errores=validar(p);if(errores.length)throw Error(errores.join(' '));
    const eje=(p.borde==='izquierdo'||p.borde==='derecho')?'y':'x';
    const L=eje==='y'?p.ancho:p.fondo, W=eje==='y'?p.fondo:p.ancho;
    // Geometría local: X perpendicular al borde, Y paralelo. La cara exterior es Z=0.
    let transform;
    if(p.borde==='derecho')transform='translate([0,0,0])';
    else if(p.borde==='izquierdo')transform=`translate([${p.ancho},${p.fondo},0]) rotate([0,0,180])`;
    else if(p.borde==='superior')transform=`translate([${p.ancho},0,0]) rotate([0,0,90])`;
    else transform=`translate([0,${p.fondo},0]) rotate([0,0,-90])`;
    const T=p.espesor, medio=T/2, ancho=16, avance=10, lateral=.2, diam=3.4, piloto=2.4, fondo=1;
    const cantidad=Math.ceil(W/100), centros=Array.from({length:cantidad},(_,i)=>W*(i+.5)/cantidad);
    const zona=p.tipo==='lengueta'
      ? `union(){ cube([${L},${W},${T}]); ${centros.map(c=>`translate([${L},${c-ancho/2},${medio}]) cube([${avance},${ancho},${T-medio}]);`).join('\n')} }`
      : `difference(){ cube([${L},${W},${T}]); ${centros.map(c=>`translate([${L-avance},${c-ancho/2-lateral},${medio}]) cube([${avance+0.02},${ancho+2*lateral},${T-medio+0.02}]);`).join('\n')} }`;
    const corte=centros.map(c=>p.tipo==='lengueta'
      ? `translate([${L+avance/2},${c},${medio-0.01}]) cylinder(h=${T-medio+0.02},d=${diam});`
      : `translate([${L-avance/2},${c},${fondo}]) cylinder(h=${medio-fondo+0.02},d=${piloto});`).join('\n');
    return `// P00-P: encaje experimental; cara exterior Z=0; sin validación ni tornillo seleccionado.\n$fn=96;\n${transform} difference(){\n ${zona}\n ${corte}\n}\n`;
  }
  const api={validar,scad};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.encajeP00P=api;
})(typeof window!=='undefined'?window:globalThis);
