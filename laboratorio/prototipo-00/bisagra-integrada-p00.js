/* Bisagra integrada P00-P: nudillos alternados para pasador desmontable. */
(function(root){
  'use strict';
  const lados=['inferior','derecho','superior','izquierdo'];
  const segmentos={positivo:[[-10.75,-5.25],[5.25,10.75]],negativo:[[-3.75,3.75]]};
  const radio=3.5, radioPasador=1.6, centroNormal=-2.5, holgura=0.2;
  const semilargo=rol=>Math.max(...segmentos[rol].flatMap(tramo=>tramo.map(Math.abs)));
  function transformacion(lado,ancho,fondo){
    return {
      inferior:{origen:[0,0],angulo:0},derecho:{origen:[ancho,0],angulo:90},
      superior:{origen:[ancho,fondo],angulo:180},izquierdo:{origen:[0,fondo],angulo:270}
    }[lado];
  }
  function validar(configuraciones,ancho,fondo){
    if(configuraciones===undefined)return [];
    if(!Array.isArray(configuraciones)||configuraciones.length>4)return ['Configuración de bisagra integrada no válida.'];
    const vistos=new Set(),fallos=[];
    for(const b of configuraciones){
      if(!b||!lados.includes(b.lado)||vistos.has(b.lado)||!Object.hasOwn(segmentos,b.rol)||
          !Number.isFinite(b.centro))return ['Configuración de bisagra integrada no válida.'];
      vistos.add(b.lado);
      const largo=b.lado==='inferior'||b.lado==='superior'?ancho:fondo;
      const extremo=semilargo(b.rol);
      if(b.centro<extremo||b.centro>largo-extremo)fallos.push(`Bisagra integrada ${b.lado}: los nudillos deben quedar dentro del borde y alineados como máximo con sus extremos.`);
    }
    return fallos;
  }
  function scad(config,espesor,ancho,fondo){
    const tf=transformacion(config.lado,ancho,fondo),roll=segmentos[config.rol];
    const piezas=roll.map(([a,b])=>{
      const c=config.centro+(a+b)/2,w=b-a;
      return `translate([${c},${centroNormal},${espesor/2}]) rotate([0,90,0]) cylinder(h=${w},d=${radio*2},center=true);`+
        `translate([${config.centro+a},-0.25,0]) cube([${w},0.9,${espesor}]);`;
    });
    const agujeros=roll.map(([a,b])=>{
      const c=config.centro+(a+b)/2;
      return `translate([${c},${centroNormal},${espesor/2}]) rotate([0,90,0]) cylinder(h=${b-a+0.04},d=${radioPasador*2},center=true);`;
    });
    const montaje=`translate([${tf.origen[0]},${tf.origen[1]},0]) rotate([0,0,${tf.angulo}])`;
    return {solido:`${montaje} union(){ ${piezas.join(' ')} }`,cortadores:agujeros.map(a=>`${montaje} ${a}`)};
  }
  function mallas(configuraciones,ancho,fondo,espesor,THREE,material){
    const grupo=new THREE.Group(),cuadrada=new THREE.Matrix4().set(
      0,0,1,0, 1,0,0,0, 0,1,0,0, 0,0,0,1);
    for(const config of configuraciones||[]){
      const tf=transformacion(config.lado,ancho,fondo),tramo=segmentos[config.rol];
      const borde=new THREE.Group();
      borde.position.set(tf.origen[0],tf.origen[1],0);
      borde.rotation.z=tf.angulo*Math.PI/180;
      for(const [a,b] of tramo){
        const c=config.centro+(a+b)/2,w=b-a;
        const shape=new THREE.Shape();
        shape.absarc(centroNormal,espesor/2,radio,0,Math.PI*2,false);
        const agujero=new THREE.Path();
        agujero.absarc(centroNormal,espesor/2,radioPasador,0,Math.PI*2,true);
        shape.holes.push(agujero);
        const anillo=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}),material.clone());
        anillo.applyMatrix4(cuadrada);
        anillo.position.x=config.centro+a;
        borde.add(anillo);
        const puente=new THREE.Mesh(new THREE.BoxGeometry(w,0.9,espesor),material.clone());
        puente.position.set(c,0.2,espesor/2);
        borde.add(puente);
      }
      grupo.add(borde);
    }
    return grupo;
  }
  const api={lados,segmentos,radio,radioPasador,semilargo,validar,scad,mallas};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.bisagraIntegradaP00=api;
})(typeof window!=='undefined'?window:globalThis);
