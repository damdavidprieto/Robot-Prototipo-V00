/* P00-B02: bisagra interior conceptual. Unidades mm; X eje, N interior, V arriba. */
(function(root){
  'use strict';
  const eje=9, alturaEje=16, elevacionLateral=12, referenciaSuelo=5;
  const radio=3.2, radioPasador=1.6, anchoVentana=10, altoVentana=8.5;
  const ejePasador={diametro:2.8,diametroGarganta:2,anchoGarganta:0.65,
    xCabeza:[-4.95,-4.25],xVastagoInicial:[-4.3,4.25],xGarganta:[4.25,4.9],
    xPunta:[4.9,4.95],diametroCabeza:4.8,holguraRadialAgujero:0.2};
  const seguroPasador={diametroInterior:2.1,diametroExterior:4.8,espesor:0.6,
    x:[4.3,4.9],aperturaGrados:100,holguraRadialGarganta:0.05};
  const radioAlojamientoFijo=3.2, radioTornillo=1.7, radioAlojamientoMovil=2.9;
  // El borde superior queda en V=10 para librar el recorrido del brazo móvil.
  const zocalo={espesor:1,alto:5,desdeV:5,hastaV:10,desdeN:0,hastaN:1,desfase:5};
  const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
  const circ=(x,y,r,n=96)=>Array.from({length:n},(_,i)=>{const a=2*Math.PI*i/n;return [x+r*Math.cos(a),y+r*Math.sin(a)];});
  const axial=(perfil,desde,hasta,huecos=[])=>({plano:'nv',perfil,desde,hasta,huecos}); // sección N,V; extrusión X
  const suelo=(perfil,desde,hasta,huecos=[])=>({plano:'xn',perfil,desde,hasta,huecos}); // sección X,N; extrusión V
  const pared=(perfil,desde,hasta,huecos=[])=>({plano:'xv',perfil,desde,hasta,huecos}); // sección X,V; extrusión N
  const perfilSeguro=(()=>{
    const puntos=[], inicio=50, fin=310, pasos=72;
    for(let i=0;i<=pasos;i++){const a=(inicio+(fin-inicio)*i/pasos)*Math.PI/180;
      puntos.push([eje+seguroPasador.diametroExterior/2*Math.cos(a),alturaEje+seguroPasador.diametroExterior/2*Math.sin(a)]);}
    for(let i=pasos;i>=0;i--){const a=(inicio+(fin-inicio)*i/pasos)*Math.PI/180;
      puntos.push([eje+seguroPasador.diametroInterior/2*Math.cos(a),alturaEje+seguroPasador.diametroInterior/2*Math.sin(a)]);}
    return puntos;
  })();
  const pasador=[
    axial(circ(eje,alturaEje,ejePasador.diametroCabeza/2),...ejePasador.xCabeza),
    axial(circ(eje,alturaEje,ejePasador.diametro/2),...ejePasador.xVastagoInicial),
    axial(circ(eje,alturaEje,ejePasador.diametroGarganta/2),...ejePasador.xGarganta),
    axial(circ(eje,alturaEje,ejePasador.diametro/2),...ejePasador.xPunta)
  ];
  const seguro=[axial(perfilSeguro,...seguroPasador.x)];
  const fija=[], movil=[];

  // Nudillos alternados; los dos tornillos atraviesan la tapa y llegan a pilotos Ø3 de la base.
  for(const [a,b] of [[-4.25,-3],[3,4.25]]){
    fija.push(axial(circ(eje,alturaEje,radio),a,b,[circ(eje,alturaEje,radioPasador)]));
    fija.push(axial([[5.8,10.9],[12.2,10.9],[12.2,14],[11.8,16],[11.5,17],[6.5,17],[6.2,16],[5.8,14]],a,b,[circ(eje,alturaEje,1.7)]));
  }
  // Alojamiento inferior Ø6,4 para resaltes Ø6×3 y tapa superior con paso de tornillo Ø3,4.
  const huellasFijas=[-6.5,6.5];
  fija.push(suelo(rect(-10.5,4,10.5,12),5,8,huellasFijas.map(x=>circ(x,8,radioAlojamientoFijo))));
  fija.push(suelo(rect(-10.5,4,10.5,12),8,11,huellasFijas.map(x=>circ(x,8,radioTornillo))));

  // Nudillo móvil. El brazo y la tapa cubreventana quedan en N=4,8..8, sin penetrar la placa N=8..13.
  movil.push(axial(circ(eje,alturaEje,radio),-2.75,2.75,[circ(eje,alturaEje,radioPasador)]));
  // Brazo/placa de fijación: pasa sobre el resalte móvil por un alojamiento Ø5,8.
  const brazoMovil=[[-2.75,17.8],[2.75,17.8],[2.75,21],[6,21],[6,27],[-6,27],[-6,21],[-2.75,21]];
  movil.push(pared(brazoMovil,4.4,8,[circ(0,24,radioAlojamientoMovil)]));
  // Tapa exterior del tornillo. Se apoya en el extremo N=5 del resalte; paso Ø3,4.
  movil.push(pared(rect(-6,21,6,27),3.5,5,[circ(0,24,radioTornillo)]));
  // Cubierta desmontable independiente sobre la cara exterior, con dos pasos M3 propuestos.
  const cubierta=[pared(rect(-10,12,10,20.5),13,14.1,[circ(-7.5,18.5,radioTornillo),circ(7.5,18.5,radioTornillo)])];
  const hojas={fija,movil};

  function asiento(rol,centro){
    if(!['base','lateral'].includes(rol)||!Number.isFinite(centro))throw Error('Rol o centro no válido');
    if(rol==='base')return {resaltes:huellasFijas.map(dx=>({x:centro+dx,y:8,d:6,altura:3,piloto:3}))};
    // Cara de apoyo N=8; el resalte sale hacia N decreciente. V=24 global (12 desde el borde V=12).
    return {resaltes:[{x:centro,y:12,d:5.5,altura:3,piloto:3}],
      recorte:rect(centro-anchoVentana/2,0,centro+anchoVentana/2,altoVentana),
      taladros:[-7.5,7.5].map(dx=>({x:centro+dx,y:6.5,diametro:3.4}))};
  }
  const componentes={fija,movil,cubierta,pasador,seguro};
  function scad(rol){
    if(!componentes[rol])throw Error('Componente no reconocido');
    const extruir=p=>{
      const shape=`linear_extrude(${p.hasta-p.desde}) difference(){ polygon(${JSON.stringify(p.perfil)});${p.huecos.map(h=>`polygon(${JSON.stringify(h)});`).join('')}}`;
      if(p.plano==='nv')return `multmatrix([[0,0,1,${p.desde}],[1,0,0,0],[0,1,0,0],[0,0,0,1]]) ${shape}`;
      if(p.plano==='xn')return `translate([0,0,${p.desde}]) ${shape}`;
      if(p.plano==='xv')return `translate([0,${p.hasta},0]) rotate([90,0,0]) ${shape}`;
      throw Error('Plano SCAD desconocido');
    };
    return `// P00-B02 conceptual · mm · componente ${rol}; tornillos no incluidos.\n$fn=96;\nunion(){\n${componentes[rol].map(extruir).join('\n')}\n}\n`;
  }
  function vista(rol,THREE,material){
    if(!componentes[rol])throw Error('Componente no reconocido');
    const grupo=new THREE.Group();
    for(const tramo of componentes[rol]){
      const pts=p=>new THREE.Vector2(...p),forma=new THREE.Shape(tramo.perfil.map(pts));
      forma.holes=tramo.huecos.map(h=>new THREE.Path(h.map(pts)));
      const malla=new THREE.Mesh(new THREE.ExtrudeGeometry(forma,{depth:tramo.hasta-tramo.desde,bevelEnabled:false}),material.clone());
      if(tramo.plano==='nv')malla.applyMatrix4(new THREE.Matrix4().set(0,0,1,tramo.desde,1,0,0,0,0,1,0,0,0,0,0,1));
      else if(tramo.plano==='xv'){malla.rotation.x=Math.PI/2;malla.position.y=tramo.hasta;}
      else malla.position.z=tramo.desde;
      grupo.add(malla);
    }
    return grupo;
  }
  const integracion={
    datums:{sueloV:[0,5],eje:{N:eje,V:alturaEje},bordeInferiorLateralV:12},
    envolventeLateral:{N:[8,13],V:[12,45],anteriorN:[0,5],desplazamientoN:8},
    asientoFijo:{centrosXRelativos:huellasFijas,N:8,diametroResalte:6,altura:3,piloto:3,
      alojamientoHoja:{diametro:6.4,profundidad:3},pasoTapa:{diametro:3.4}},
    asientoMovil:{centroXRelativo:0,caraN:8,VLocalDesdeBorde:12,VGlobal:24,diametroResalte:5.5,altura:3,piloto:3,
      alojamientoBrazo:{diametro:5.8,profundidad:3},pasoTapa:{diametro:3.4}},
    recorteLateral:{forma:'ventana rectangular abierta por el borde inferior',ancho:anchoVentana,alto:altoVentana,
      verticesLocalesRelativosCentro:[[-5,0],[5,0],[5,8.5],[-5,8.5]],profundidad:'pasante por los 5 mm de placa'},
    cubiertaExterior:{XRelativoCentro:[-10,10],N:[13,14.1],V:[12,20.5],pasosM3:[{x:-7.5,V:18.5},{x:7.5,V:18.5}],diametroPaso:3.4},
    ejeDesmontable:{...ejePasador,seguro:seguroPasador,retencion:'arandela abierta tipo C encajada radialmente en la garganta; cabeza integral en el extremo opuesto',
      secuenciaMontaje:['alinear hojas y nudillos','insertar el pasador desde X negativo hasta apoyar la cabeza en la hoja fija','encajar el seguro desde el lado X positivo en la garganta','para desmontar, extraer el seguro con herramienta fina y retirar el pasador'],
      funcionesSeparadas:{retencionAxial:'cabeza integral y seguro desmontable',limitesDeGiro:'no incluidos en este pasador; pertenecen a la geometría de hoja/caja'}},
    zocalo:{N:[0,1],V:[5,10],espesor:1,alto:5,desfase:5,holguraHastaBordeLateral:2},
    aviso:'Desplazar lateral +8 mm a N=8..13. La hoja móvil cubre el recorte por el interior y se fija al resalte V24 mediante tornillo/ arandela aún no seleccionados.'
  };
  const escenarioBarrido={motor:'Manifold3D 3.5.5',pasoAngularGrados:0.1,toleranciaVolumenMm3:1e-6,
    placaFija:{X:[-40,40],N:[0,45],V:[0,5]},placaMovil:{X:[-40,40],N:[8,13],V:[12,45]},
    zocaloFijo:{X:[-40,40],N:[0,1],V:[5,10]},
    asientoFijo:{centrosX:huellasFijas,N:8,diametro:6,alturaV:3,diametroAlojamiento:6.4,diametroPaso:3.4},
    asientoMovil:{centroX:0,N:[5,8],V:24,diametro:5.5,diametroAlojamiento:5.8,diametroPaso:3.4},
    cubierta:{X:[-10,10],N:[13,14.1],V:[12,20.5],taladros:[[-7.5,18.5],[7.5,18.5]],diametro:3.4},
    recorteMovil:{X:[-5,5],V:[12,20.5],pasanteN:true},
    giro:{ejeX:'X',pivote:{N:9,V:16},transformacion:'N\'=9+c(N-9)-s(V-16); V\'=16+s(N-9)+c(V-16)',sentido:'positivo exterior'}};
  function comprobacion(){
    const minV=alturaEje-Math.hypot(eje-8,alturaEje-elevacionLateral);
    return {eje:{N:eje,V:alturaEje},pasador:{diametro:ejePasador.diametro,diametroAgujero:2*radioPasador,holguraBuje:radioPasador-ejePasador.diametro/2},
      zocaloCierraHastaV:zocalo.hastaV,holguraIdealMinimaSuelo:minV-referenciaSuelo,integracion,escenarioBarrido,
      alcance:'El script verificar-bisagra-interior-p00.py comprueba componentes separados, alojamientos, contactos y barrido cada 0,1°. Persisten límites de muestreo, tolerancias físicas y tornillería real.'};
  }
  const api={eje,alturaEje,elevacionLateral,referenciaSuelo,zocalo,hojas,cubierta,pasador,seguro,ejeDesmontable:ejePasador,retencionDesmontable:seguroPasador,asiento,scad,vista,integracion,escenarioBarrido,comprobacion};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.bisagraInteriorP00=api;
})(typeof window!=='undefined'?window:globalThis);
