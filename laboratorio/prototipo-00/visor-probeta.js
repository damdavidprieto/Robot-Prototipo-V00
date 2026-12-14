(() => {
  'use strict';
  const tipo = new URLSearchParams(location.search).get('tipo');
  const esBisagra=tipo==='bisagra'||tipo==='bisagra-interior';
  const modelosScad={taladros:'probeta-pr01',encaje:'probeta-pr02',barra:'probeta-pr03',union:'probeta-pr04',motor:'motor-nfp',soporte:'cuna-motor',abrazadera:'abrazadera-motor','bisagra-interior':'bisagra-interior',bisagra:'bisagra-b01',asiento:'probeta-pr05','placa-liston':'probeta-pr06','union-listones':'probeta-pr07','empalme-liston':'probeta-pr08'};
  if(modelosScad[tipo] && !esBisagra)window.modeloTallerOpenSCAD=()=>({id:modelosScad[tipo],parametros:{}});
  const notas = {
    taladros: 'P00-PR01: placa 70 × 25 × 5 mm con agujeros Ø2,5 a Ø4,5 mm. Vista de los valores iniciales del modelo OpenSCAD.',
    encaje: 'P00-PR02: dos piezas separadas, con lengüeta y canal. Holgura inicial de exploración: 0,3 mm; no es una unión validada.',
    barra: 'P00-PR03: barra de 100 × 15 × 5 mm. Muestra comparativa no normalizada.',
    union: 'P00-PR04: vista aproximada de las piezas separadas, con lengüeta, canal, paso y piloto ciego. El asiento se representa escalonado; el SCAD contiene el cono. Conceptual, sin validar.',
    motor: 'NFP V00: envolvente del visor histórico; la salida y el montaje son provisionales. No es un modelo CAD certificado del fabricante.',
    soporte: 'P00-SM01 V0.7: cuna Ø37,4 mm con orejetas integradas, rectas en la unión y redondeadas por fuera y pasos Ø4 mm de propuesta. Dos pasos para la abrazadera se señalan de forma esquemática; interfaz y ajuste pendientes de ensayo.',
    abrazadera: 'P00-SM01: abrazadera V0.3 para cuna V0.7, pasos Ø3,4 mm separados 49 mm. Agujeros representados de forma aproximada; modelo conceptual sin validar.',
    'bisagra-interior': 'Propuesta: tornillo y tuerca de referencia (M3 a escala 100 %). Rosca representada de forma simplificada; dimensiones comerciales, alojamiento y montaje pendientes de verificar.',
    bisagra: 'Hoja fija clara y hoja móvil verde. El pasador se representa para explicar el montaje. Pendiente de prueba física.',
    asiento: 'P00-PR05 V0.1: sección de asiento Ø37,4 mm; muestra conceptual sin validar.',
    'asiento-serie': 'P00-PR05 V0.2: tres secciones iguales (12 × 48 × 25 mm) separadas 10 mm, con asientos Ø37,2, Ø37,4 y Ø37,6 mm (juego 0,2, 0,4 y 0,6 mm sobre 37 mm, de izquierda a derecha en Y). Conceptual, sin validar, sin ensayo físico; los valores son hipótesis de exploración, no valores de ficha.',
    'placa-liston': 'P00-PR06 V0.2: listón liso 90 × 20 × 20 mm con tres receptores ciegos de piloto marcados en la cara superior (Ø2,3, Ø2,5 y Ø2,7 mm, en x = 15, 45 y 75 mm) y placa de 5 mm separada 12 mm con pasos Ø3,4 mm. El avellanado Ø6,5 × 1,55 mm se dibuja aproximado, por capas. Conceptual, sin validar, sin ensayo físico; pilotos y avellanados son hipótesis de exploración, no valores de ficha.',
    'union-listones': 'P00-PR07 V0.2: montante 20 × 20 × 40 mm con paso Ø3,4 y alojamiento cilíndrico Ø6 × 10 mm en la cara exterior. El listón 40 × 20 × 20 mm, separado 12 mm, tiene piloto ciego Ø2,5 × 14 mm en su extremo. El visor muestra los huecos; las cotas son hipótesis, sin tornillo, material ni ensayo seleccionados. V0.1 conserva la dirección anterior.',
    'empalme-liston': 'P00-PR08 V0.1: dos cupones 40 × 20 × 20 mm del empalme L-E1, separados para mostrar la lengüeta 10 × 10 × 12 y el alojamiento 10,4 × 10,4 × 12 mm. La marca ocre señala el asiento de cabeza en la hembra y la oscura el piloto en la lengüeta; el visor es esquemático y el SCAD contiene los cortes. Paso Ø3,4, asiento Ø6,5 y piloto Ø2,5 × 6 mm son hipótesis, sin tornillo, material ni ensayo seleccionados.'
  };
  const vista = document.getElementById('vista'), estado = document.getElementById('estado');
  const controles = document.querySelectorAll('[data-vista], #acercar, #alejar, #giro, #separar-bisagra');
  const impresora=window.tallerImpresionA1;
  const codigoColorVista=['soporte','abrazadera'].includes(tipo)?30604:10103;
  function fallo(mensaje) { estado.hidden = false; estado.textContent = mensaje; controles.forEach(c => { c.disabled = true; }); }
  if (!impresora) { fallo('No se pudo cargar la referencia de impresión. La ficha y las descargas siguen disponibles.'); return; }
  document.getElementById('nota').textContent = (notas[tipo] || 'Probeta no reconocida.')+
    ` La rejilla marca la zona XY de referencia de ${impresora.zonaReferenciaXYmm} × ${impresora.zonaReferenciaXYmm} mm para la A1; la orientación y el laminado deben confirmarse en Bambu Studio. Color de vista propuesto: ${codigoColorVista===30604?'PETG Basic azul marino · 30604 (soporte funcional candidato)':'PLA Basic gris · 10103 (primera probeta)'}. La muestra en pantalla es aproximada.`;
  if (!notas[tipo]) { fallo('No se reconoce esta probeta.'); return; }
  if (!window.THREE || !THREE.OrbitControls) { fallo('No se pudieron cargar las bibliotecas 3D. Comprueba la conexión; la ficha y las descargas siguen disponibles.'); return; }
  if (typeof window.rejillaTallerP00 !== 'function' || (esBisagra && !(tipo==='bisagra-interior'?window.bisagraInteriorP00:window.bisagraP00))) {
    fallo('No se pudo cargar la geometría del visor. La ficha y las descargas siguen disponibles.'); return;
  }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
  catch (_) { fallo('El navegador no pudo iniciar el visor 3D. La ficha y las descargas siguen disponibles.'); return; }
  estado.hidden = true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); vista.appendChild(renderer.domElement);
  const escena = new THREE.Scene(); escena.background = new THREE.Color(0x1b2320);
  const camara = new THREE.PerspectiveCamera(42, 1, 0.1, 1000); camara.up.set(0, 0, 1);
  const orbit = new THREE.OrbitControls(camara, renderer.domElement); orbit.enableDamping = true; orbit.minDistance = 25; orbit.maxDistance = 500;
  escena.add(new THREE.HemisphereLight(0xffffff, 0x4b6175, 1.1));
  const luz = new THREE.DirectionalLight(0xffffff, 0.9); luz.position.set(80, 110, 150); escena.add(luz);
  const colorVista=impresora.colorVistaPorCodigo(codigoColorVista);
  const material = new THREE.MeshStandardMaterial({ color: colorVista, roughness: 0.72 });
  const alterno = new THREE.MeshStandardMaterial({ color: colorVista, roughness: 0.72 });
  function caja(x,y,z,px,py,pz,mat=material) { const m = new THREE.Mesh(new THREE.BoxGeometry(x,y,z),mat); m.position.set(px+x/2,py+y/2,pz+z/2); escena.add(m); }
  function placaConAgujeros(ancho,fondo,espesor,agujeros,z=0,mat=material) {
    const forma=new THREE.Shape(); forma.moveTo(0,0); forma.lineTo(ancho,0); forma.lineTo(ancho,fondo); forma.lineTo(0,fondo); forma.closePath();
    agujeros.forEach(([x,y,d])=>{const h=new THREE.Path(); h.absarc(x,y,d/2,0,Math.PI*2,true); forma.holes.push(h);});
    const m=new THREE.Mesh(new THREE.ExtrudeGeometry(forma,{depth:espesor,bevelEnabled:false,curveSegments:32}),mat); m.position.z=z; escena.add(m);
  }
  // Marca circular oscura (receptor ciego o piloto) sobre una cara; se ve por ambos lados.
  function marcaCircular(x,y,z,d) {
    const marca=new THREE.Mesh(new THREE.CircleGeometry(d/2,32),new THREE.MeshBasicMaterial({color:0x26302b,side:THREE.DoubleSide}));
    marca.position.set(x,y,z); escena.add(marca);
  }
  // Placa o bloque con pasos y avellanado cónico aproximado por capas (6 escalones).
  // cara: 'sup' = avellanado en la cara superior; 'inf' = en la cara inferior.
  function placaAvellanada(ancho,fondo,espesor,pasos,cara,z=0,mat=material,dAven=6.5,prof=1.55) {
    const n=6, h=prof/n, base=pasos.map(([x,y,d])=>[x,y,d]);
    const zBase=cara==='sup'?z:z+prof, zAven=cara==='sup'?z+espesor-prof:z;
    placaConAgujeros(ancho,fondo,espesor-prof,base,zBase,mat);
    for(let i=0;i<n;i++){
      const f=(cara==='sup'?i+.5:n-i-.5)/n;
      placaConAgujeros(ancho,fondo,h,pasos.map(([x,y,d])=>[x,y,d+(dAven-d)*f]),zAven+i*h,mat);
    }
  }
  let centro, grupoBisagra;
  if (tipo==='taladros') { placaConAgujeros(70,25,5,[2.5,3,3.5,4,4.5].map((d,i)=>[10+i*12,12.5,d])); centro=[35,12.5,2.5]; }
  if (tipo==='encaje') { caja(25,16,4,0,0,0); caja(25,8,3,0,4,4); caja(25,16,4,0,28,0,alterno); caja(25,3.85,3,0,28,4,alterno); caja(25,3.85,3,0,40.15,4,alterno); centro=[12.5,22,3.5]; }
  if (tipo==='barra') { caja(100,15,5,0,0,0); centro=[50,7.5,2.5]; }
  if (esBisagra) {
    const modelo=tipo==='bisagra-interior'?window.bisagraInteriorP00:window.bisagraP00;
    const materialFija=tipo==='bisagra-interior'?new THREE.MeshStandardMaterial({color:0x68869b,roughness:.72}):material;
    const fija=modelo.vista('fija',THREE,materialFija);
    const movil=modelo.vista('movil',THREE,alterno);
    const materialEje=new THREE.MeshStandardMaterial({color:0xb58a52,roughness:.65});
    const materialReten=new THREE.MeshStandardMaterial({color:0x76563c,roughness:.7});
    let pasador,reten;
    if(tipo==='bisagra-interior'){
      // Envolventes orientativas: M3 nominal, sin hélice ni selección comercial.
      pasador=new THREE.Group();reten=new THREE.Group();
      function cilindro(r,l,x){
        const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,48),materialEje);
        m.rotation.z=Math.PI/2;m.position.set(x,modelo.eje,modelo.alturaEje);pasador.add(m);
      }
      cilindro(1.5,12,1.75);cilindro(2.75,2,-5.25);
      const forma=new THREE.Shape();
      for(let i=0;i<6;i++){
        const a=Math.PI/6+i*Math.PI/3, r=5.5/Math.sqrt(3), x=r*Math.cos(a), y=r*Math.sin(a);
        if(i===0)forma.moveTo(x,y);else forma.lineTo(x,y);
      }
      forma.closePath();
      const hueco=new THREE.Path();hueco.absarc(0,0,1.5,0,Math.PI*2,true);forma.holes.push(hueco);
      const tuerca=new THREE.Mesh(new THREE.ExtrudeGeometry(forma,{depth:2.4,bevelEnabled:false,curveSegments:32}),materialReten);
      tuerca.applyMatrix4(new THREE.Matrix4().set(0,0,1,4.35,1,0,0,modelo.eje,0,1,0,modelo.alturaEje,0,0,0,1));
      reten.add(tuerca);
    }else{
      pasador=new THREE.Group();reten=new THREE.Group();
      const m=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,26,32),materialEje);
      m.rotation.z=Math.PI/2;pasador.add(m);
      pasador.position.set(0,modelo.eje,modelo.alturaEje||0);
    }
    grupoBisagra = new THREE.Group();
    grupoBisagra.add(fija,movil,pasador,reten);
    grupoBisagra.scale.setScalar(window.escalaBisagraActual());
    escena.add(grupoBisagra);
    const control=document.getElementById('separar-bisagra');
    control.hidden=false;
    control.onclick=()=>{
      const separar=control.getAttribute('aria-pressed')!=='true';
      control.setAttribute('aria-pressed',String(separar));
      control.textContent=separar?'Montar hojas':'Separar hojas';
      movil.position.z=separar?18:0;
      pasador.position.x=separar?30:0;
      reten.position.x=separar?40:0;
      posicion('general');
    };
    centro=[0,modelo.eje+8,Math.max(6,modelo.alturaEje||0)];
  }
  if (tipo==='motor') {
    // Las longitudes y diámetros se recuperan de los cilindros del visor V00.
    const pieza=(diametro,longitud,inicio,color)=>{
      const m=new THREE.Mesh(new THREE.CylinderGeometry(diametro/2,diametro/2,longitud,64),new THREE.MeshStandardMaterial({color,roughness:.65}));
      m.rotation.z=Math.PI/2; m.position.set(inicio+longitud/2,0,0); escena.add(m);
    };
    pieza(32,8,0,0x596777); pieza(37,57,8,0xaab7c2); pieza(37,24,65,0x788c9f); pieza(6,12,89,0xe2756f);
    centro=[50,0,0];
  }
  if (tipo==='soporte' || tipo==='asiento') {
    const soporte=tipo==='soporte', ancho=soporte?52:48, largo=soporte?24:12, radio=18.7;
    const alto=soporte?20:25, centroY=ancho/2;
    const forma=new THREE.Shape(); forma.moveTo(0,0); forma.lineTo(ancho,0); forma.lineTo(ancho,alto); forma.lineTo(centroY+radio,alto);
    forma.absarc(centroY,alto,radio,0,-Math.PI,true); forma.lineTo(0,alto); forma.closePath();
    const geo=new THREE.ExtrudeGeometry(forma,{depth:largo,bevelEnabled:false,curveSegments:48});
    // Coordenadas locales (perfil Y, altura Z, extrusión X) a ejes mundiales X/Y/Z.
    geo.applyMatrix4(new THREE.Matrix4().set(0,0,1,0, 1,0,0,0, 0,1,0,0, 0,0,0,1));
    escena.add(new THREE.Mesh(geo,material));
    if (soporte) {
      // Unión recta con el cuerpo y dos esquinas exteriores redondeadas.
      const orejeta=(izquierda)=>{
        const f=new THREE.Shape(), r=4, borde=izquierda?0.2:51.8, extremo=izquierda?-11.8:63.8;
        const c=izquierda?extremo+r:extremo-r;
        f.moveTo(0,borde); f.lineTo(24,borde); f.lineTo(24,c);
        f.quadraticCurveTo(24,extremo,24-r,extremo); f.lineTo(r,extremo);
        f.quadraticCurveTo(0,extremo,0,c); f.closePath();
        const hole=new THREE.Path(); hole.absarc(12,izquierda?-5.8:57.8,2,0,Math.PI*2,true); f.holes.push(hole);
        escena.add(new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:5,bevelEnabled:false,curveSegments:32}),material));
      };
      orejeta(true); orejeta(false);
      caja(12,3.7,20,6,-3.5,0); caja(12,3.7,20,6,51.8,0);
      // Marcadores de posición: el SCAD contiene los pasos y alojamientos reales.
      for (const y of [1.5,50.5]) {
        const marca=new THREE.Mesh(new THREE.CircleGeometry(1.6,32),new THREE.MeshBasicMaterial({color:0x26302b}));
        marca.position.set(12,y,20.02); escena.add(marca);
      }
    }
    centro=[largo/2,ancho/2,alto/2];
  }
  if (tipo==='abrazadera') {
    const f=new THREE.Shape(), cy=26, r=18.7, exterior=22.7;
    f.moveTo(cy+exterior,0); f.absarc(cy,0,exterior,0,Math.PI,false);
    f.lineTo(cy-r,0); f.absarc(cy,0,r,Math.PI,0,true); f.closePath();
    const geo=new THREE.ExtrudeGeometry(f,{depth:24,bevelEnabled:false,curveSegments:64});
    geo.applyMatrix4(new THREE.Matrix4().set(0,0,1,0, 1,0,0,0, 0,1,0,0, 0,0,0,1));
    escena.add(new THREE.Mesh(geo,material));
    const pie=(y, agujero)=>{
      const p=new THREE.Shape(); p.moveTo(0,y); p.lineTo(24,y); p.lineTo(24,y+11.3); p.lineTo(0,y+11.3); p.closePath();
      const h=new THREE.Path(); h.absarc(12,agujero,1.7,0,Math.PI*2,true); p.holes.push(h);
      escena.add(new THREE.Mesh(new THREE.ExtrudeGeometry(p,{depth:4,bevelEnabled:false,curveSegments:32}),material));
    };
    pie(-4,1.5); pie(44.7,50.5);
    centro=[12,26,10];
  }
  if (tipo==='union') {
    // Mismas dimensiones iniciales que PR04, con 5 mm de separación para leer el encaje.
    caja(50,30,6,0,0,0);
    function placaDesplazada(x,y,ancho,fondo,z,alto,agujero,mat) {
      const forma=new THREE.Shape(); forma.moveTo(x,y); forma.lineTo(x+ancho,y); forma.lineTo(x+ancho,y+fondo); forma.lineTo(x,y+fondo); forma.closePath();
      const h=new THREE.Path(); h.absarc(agujero[0],agujero[1],agujero[2]/2,0,Math.PI*2,true); forma.holes.push(h);
      const m=new THREE.Mesh(new THREE.ExtrudeGeometry(forma,{depth:alto,bevelEnabled:false,curveSegments:32}),mat); m.position.z=z; escena.add(m);
    }
    placaDesplazada(50,7,10,16,3,1.5,[55,15,3.5],material);
    // Aproximación por capas al asiento cónico del SCAD.
    for(let i=0;i<6;i++) placaDesplazada(50,7,10,16,4.5+i*.25,.25,[55,15,3.5+2.5*(i+.5)/6],material);
    caja(50,30,.6,65,0,0,alterno);
    placaDesplazada(65,0,50,30,.6,2.2,[70,15,2.4],alterno);
    caja(40,30,3.2,75,0,2.8,alterno);
    caja(10,6.8,3.2,65,0,2.8,alterno);
    caja(10,6.8,3.2,65,23.2,2.8,alterno);
    centro=[57.5,15,3];
  }
  if (tipo==='asiento-serie') {
    // Misma forma que 'asiento': tres secciones 12 × 48 × 25 mm alineadas en Y con 10 mm de hueco.
    const ancho=48, largo=12, alto=25, hueco=10, diametros=[37.2,37.4,37.6];
    diametros.forEach((diametro,i)=>{
      const radio=diametro/2, y0=i*(ancho+hueco), cy=ancho/2;
      const forma=new THREE.Shape(); forma.moveTo(0,0); forma.lineTo(ancho,0); forma.lineTo(ancho,alto); forma.lineTo(cy+radio,alto);
      forma.absarc(cy,alto,radio,0,-Math.PI,true); forma.lineTo(0,alto); forma.closePath();
      const geo=new THREE.ExtrudeGeometry(forma,{depth:largo,bevelEnabled:false,curveSegments:48});
      geo.applyMatrix4(new THREE.Matrix4().set(0,0,1,0, 1,0,0,y0, 0,1,0,0, 0,0,0,1));
      escena.add(new THREE.Mesh(geo,i===1?alterno:material));
    });
    centro=[largo/2,(3*ancho+2*hueco)/2,alto/2];
  }
  if (tipo==='placa-liston') {
    // Listón liso con receptores ciegos de piloto (marcas) y placa separada 12 mm con pasos avellanados.
    caja(90,20,20,0,0,0);
    [[15,2.3],[45,2.5],[75,2.7]].forEach(([x,d])=>marcaCircular(x,10,20.02,d));
    placaAvellanada(90,20,5,[15,45,75].map(x=>[x,10,3.4]),'sup',32,alterno);
    centro=[45,10,18.5];
  }
  if (tipo==='union-listones') {
    // Perfiles YZ perforados, extruidos en X: montante y piloto de extremo del listón.
    const perforado=(x,z0,alto,prof,cz,radio,mat)=>{
      const forma=new THREE.Shape();forma.moveTo(0,0);forma.lineTo(20,0);forma.lineTo(20,alto);forma.lineTo(0,alto);forma.closePath();
      const hueco=new THREE.Path();hueco.absarc(10,cz,radio,0,Math.PI*2,true);forma.holes.push(hueco);
      const geo=new THREE.ExtrudeGeometry(forma,{depth:prof,bevelEnabled:false,curveSegments:32});
      geo.applyMatrix4(new THREE.Matrix4().set(0,0,1,x,1,0,0,0,0,1,0,z0,0,0,0,1));
      escena.add(new THREE.Mesh(geo,mat));
    };
    perforado(0,0,40,10,16,3,material);    // alojamiento de cabeza Ø6 × 10
    perforado(10,0,40,10,16,1.7,material); // paso Ø3,4 hasta el extremo
    perforado(32,10,20,14,6,1.25,alterno); // piloto ciego Ø2,5 × 14
    caja(26,20,20,46,0,10,alterno);
    centro=[36,10,20];
  }
  if (tipo==='empalme-liston') {
    // Cupones PR08 separados 16 mm. La hembra se construye en paredes para dejar visible el alojamiento.
    const hembraX=56, pared=4.8, hueco=10.4;
    caja(40,20,20,0,0,0);
    caja(12,10,10,40,5,5);
    caja(28,20,20,hembraX+12,0,0,alterno);
    caja(12,pared,20,hembraX,0,0,alterno);
    caja(12,pared,20,hembraX,20-pared,0,alterno);
    caja(12,hueco,pared,hembraX,pared,0,alterno);
    caja(12,hueco,pared,hembraX,pared,20-pared,alterno);
    const marca=(x,y,z,radio,color,normal)=>{
      const m=new THREE.Mesh(new THREE.CircleGeometry(radio,32),new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));
      m.position.set(x,y,z);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(...normal));escena.add(m);
    };
    marca(46,4.98,10,1.25,0x26302b,[0,-1,0]);
    marca(hembraX+6,-.03,10,3.25,impresora.colorVistaPorCodigo(10200),[0,-1,0]);
    centro=[48,10,10];
  }
  orbit.target.set(...centro);
  window.rejillaTallerP00(THREE, escena, { tamano: impresora.zonaReferenciaXYmm, x: centro[0], y: centro[1], z: -2 });
  function posicion(tipoVista) {
    const separada=esBisagra&&document.getElementById('separar-bisagra').getAttribute('aria-pressed')==='true';
    const factor=esBisagra?grupoBisagra.scale.x:1;
    const [x,y,z]=(separada?[centro[0]+12,centro[1],centro[2]+7]:centro).map(v=>v*factor);
    const d=esBisagra?(separada?73:39)*factor:(tipo==='asiento-serie'?150:105);
    if(esBisagra){orbit.minDistance=2*factor;orbit.maxDistance=500*factor;camara.far=Math.max(1000,2000*factor);camara.updateProjectionMatrix();}
    const puntos={general:[x+d,y-d,z+d*.95],superior:[x,y-.01,z+d*1.43],frontal:[x,y-d*1.43,z],lateral:[x+d*1.43,y,z]};
    orbit.target.set(x,y,z);camara.position.set(...puntos[tipoVista]);orbit.update();
  }
  posicion(tipo === 'union' ? 'superior' : 'general');
  if(esBisagra)window.addEventListener('taller-bisagra-escala', evento=>{
    grupoBisagra.scale.setScalar(evento.detail);
    posicion('general');
  });
  document.querySelectorAll('[data-vista]').forEach(b=>b.addEventListener('click',()=>posicion(b.dataset.vista)));
  document.getElementById('giro').addEventListener('change',e=>{orbit.autoRotate=e.target.checked;});
  function zoom(factor) { camara.position.sub(orbit.target).multiplyScalar(factor).add(orbit.target); orbit.update(); }
  document.getElementById('acercar').addEventListener('click',()=>zoom(.8)); document.getElementById('alejar').addEventListener('click',()=>zoom(1.25));
  function ajustar() { const ancho=vista.clientWidth,alto=vista.clientHeight; if(!ancho || !alto)return; camara.aspect=ancho/alto; camara.updateProjectionMatrix(); renderer.setSize(ancho,alto,false); }
  window.addEventListener('resize',ajustar); ajustar();
  function dibujar() { requestAnimationFrame(dibujar); orbit.update(); renderer.render(escena,camara); } dibujar();
})();
