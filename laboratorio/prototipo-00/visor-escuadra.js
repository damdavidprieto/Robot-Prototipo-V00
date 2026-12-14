(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const a1=window.tallerImpresionA1;
  const bloques=window.bloquesTaller;
  [['dimensiones','escuadra-dimensiones'],['seccion-taladros','escuadra-agujeros'],['preparar-impresion','escuadra-impresion'],['salida','escuadra-salida']]
    .forEach(([id,clave])=>bloques?.preparar($(id),clave));
  const ids=['ancho','ala-suelo','ala-pared','espesor','separacion','distancia-interior','diametro-paso','tipo-agujero'];
  const valores=()=>Object.fromEntries(ids.map(id=>[id,id==='tipo-agujero'?$(id).value:$(id).valueAsNumber]));
  let escenaPieza=null,grupoPieza=null,materialPieza=null;
  function reconstruirPieza(p){
    if(!escenaPieza||!grupoPieza||!materialPieza||!valores)return;
    while(grupoPieza.children.length){const m=grupoPieza.children[0];grupoPieza.remove(m);m.geometry?.dispose();m.material?.dispose();}
    const crear=(alto,centro,profun)=>{
      const forma=new THREE.Shape();
      forma.moveTo(0,0);forma.lineTo(p.ancho,0);forma.lineTo(p.ancho,alto);forma.lineTo(0,alto);forma.closePath();
      for(const x of [p.ancho/2-p.separacion/2,p.ancho/2+p.separacion/2]){
        const h=new THREE.Path();h.absarc(x,centro,p['diametro-paso']/2,0,Math.PI*2,true);forma.holes.push(h);
      }
      return new THREE.Mesh(new THREE.ExtrudeGeometry(forma,{depth:profun,bevelEnabled:false,curveSegments:32}),materialPieza);
    };
    const suelo=crear(p['ala-suelo'],p.espesor+p['distancia-interior'],p.espesor);grupoPieza.add(suelo);
    const pared=crear(p['ala-pared'],p.espesor+p['distancia-interior'],p.espesor);pared.rotation.x=Math.PI/2;pared.position.set(0,p.espesor,0);grupoPieza.add(pared);
  }
  function croquis(p){
    const svg=$('croquis'),ns='http://www.w3.org/2000/svg';
    svg.replaceChildren();
    const crear=(n,a)=>{const v=document.createElementNS(ns,n);Object.entries(a).forEach(([k,val])=>v.setAttribute(k,val));svg.append(v);};
    if(![p.ancho,p['ala-suelo'],p['ala-pared'],p.espesor,p.separacion,p['distancia-interior'],p['diametro-paso']].every(Number.isFinite))return;
    const e=Math.min(290/p.ancho,180/p['ala-suelo']),x=(360-p.ancho*e)/2,y=(230-p['ala-suelo']*e)/2;
    crear('rect',{x,y,width:p.ancho*e,height:p['ala-suelo']*e,fill:'#c6deea',stroke:'#324659'});
    for(const cx of [p.ancho/2-p.separacion/2,p.ancho/2+p.separacion/2]){
      crear('circle',{cx:x+cx*e,cy:y+(p['distancia-interior']+p.espesor)*e,r:p['diametro-paso']*e/2,fill:'#182334'});
    }
  }
  function scad(p){
    return `// P00-E escuadra parametrica. mm. No validada.
$fn=64;
difference(){
  union(){
    cube([${p.ancho},${p['ala-suelo']},${p.espesor}]);
    cube([${p.ancho},${p.espesor},${p['ala-pared']}]);
  }
  for(x=[${p.ancho/2-p.separacion/2},${p.ancho/2+p.separacion/2}]){
    translate([x,${p.espesor+p['distancia-interior']} ,-1]) cylinder(h=${p.espesor+2},d=${p['diametro-paso']});
    translate([x,-1,${p.espesor+p['distancia-interior']}]) rotate([-90,0,0]) cylinder(h=${p.espesor+2},d=${p['diametro-paso']});
  }
}
`;
  }
  function actualizar(){
    const p=valores();
    const valido= p.ancho>=20&&p['ala-suelo']>=p.espesor+10&&p['ala-pared']>=p.espesor+10&&p.espesor>=2&&p.separacion<p.ancho&&p['distancia-interior']>p['diametro-paso']/2&&p['distancia-interior']+p.espesor+p['diametro-paso']/2<Math.min(p['ala-suelo'],p['ala-pared']);
    $('cotas').textContent=`X ${p.ancho} × Y ${p['ala-suelo']} × Z ${p['ala-pared']} mm · 4 agujeros Ø${p['diametro-paso']} mm`;
    bloques?.resumen('dimensiones',`Ancho ${p.ancho} · Alas ${p['ala-suelo']} × ${p['ala-pared']} · Espesor ${p.espesor} mm`);
    bloques?.resumen('seccion-taladros',`4 agujeros Ø${p['diametro-paso']} mm`);
    bloques?.resumen('preparar-impresion',a1?`${a1.fabricante} ${a1.modelo} · ${valido?'candidata':'revisar cotas'}`:'Sin impresora');
    bloques?.resumen('salida',valido?'SCAD de P00-E':'Corrige las cotas');
    $('descargar-escuadra').disabled=!valido;
    croquis(p);
    reconstruirPieza(p);
  }
  ids.forEach(id=>$(id)?.addEventListener('input',actualizar));
  $('tipo-agujero').addEventListener('change',actualizar);
  $('dimensionar-escuadra-a1').onclick=()=>{
    $('ala-suelo').value=246;$('ala-pared').value=246;
    actualizar();
    window.dispatchEvent(new Event('taller-editor-actualizado'));
  };
  $('descargar-escuadra').onclick=()=>{
    const scadText=scad(valores()),url=URL.createObjectURL(new Blob([scadText],{type:'text/plain'})),a=document.createElement('a');
    a.href=url;a.download='P00-E-escuadra.scad';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  window.modeloTallerOpenSCAD=()=>{const p=valores();return {id:'escuadra',parametros:{
    ancho:p.ancho,ala_suelo:p['ala-suelo'],ala_pared:p['ala-pared'],espesor:p.espesor,
    separacion:p.separacion,distancia_interior:p['distancia-interior'],diametro_paso:p['diametro-paso'],tipo_agujero:p['tipo-agujero']
  }};};
  const vista = $('vista');
  const estado = $('estado');
  actualizar();
  if (!window.THREE || !THREE.OrbitControls) {
    estado.textContent = 'No se pudieron cargar las bibliotecas 3D. Comprueba la conexión a internet; la ficha técnica sigue disponible.';
    document.querySelectorAll('[data-vista], #acercar, #alejar, #giro').forEach(control => { control.disabled = true; });
    return;
  }
  if (!window.tallerImpresionA1 || typeof window.rejillaTallerP00 !== 'function') {
    estado.textContent = 'No se pudieron cargar las referencias del visor. La ficha técnica sigue disponible.';
    document.querySelectorAll('[data-vista], #acercar, #alejar, #giro').forEach(control => { control.disabled = true; });
    return;
  }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
  catch (_) { estado.textContent = 'El navegador no pudo iniciar el visor 3D. Puedes consultar la ficha técnica.'; document.querySelectorAll('[data-vista], #acercar, #alejar, #giro').forEach(control => { control.disabled = true; }); return; }
  estado.hidden = true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  vista.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  escenaPieza=scene;
  scene.background = new THREE.Color(0x1b2320);
  window.rejillaTallerP00(THREE, scene, { tamano: window.tallerImpresionA1.zonaReferenciaXYmm, x: 20, y: 20, z: -5 });
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 1000);
  camera.up.set(0, 0, 1);
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(20, 20, 20);
  controls.minDistance = 35; controls.maxDistance = 400;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x4b6175, 1.1));
  const luz = new THREE.DirectionalLight(0xffffff, 0.9);
  luz.position.set(80, 110, 150); scene.add(luz);
  const material = new THREE.MeshStandardMaterial({ color: window.tallerImpresionA1.colorVistaPorCodigo(10103), roughness: 0.72 });
  materialPieza=material;
  grupoPieza=new THREE.Group();scene.add(grupoPieza);
  reconstruirPieza(valores());
  function posicion(tipo) {
    const puntos = { general: [100, -90, 110], superior: [20, 20, 150], frontal: [20, -130, 20], lateral: [150, 20, 20] };
    camera.position.set(...puntos[tipo]);
    if (tipo === 'superior') camera.position.y -= 0.01;
    controls.update();
  }
  posicion('general');
  document.querySelectorAll('[data-vista]').forEach(b => b.addEventListener('click', () => posicion(b.dataset.vista)));
  document.getElementById('giro').addEventListener('change', e => { controls.autoRotate = e.target.checked; });
  function zoom(factor) { camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target); controls.update(); }
  document.getElementById('acercar').addEventListener('click', () => zoom(0.8));
  document.getElementById('alejar').addEventListener('click', () => zoom(1.25));
  function ajustar() {
    const ancho = vista.clientWidth, alto = vista.clientHeight;
    if (!ancho || !alto) return;
    camera.aspect = ancho / alto; camera.updateProjectionMatrix(); renderer.setSize(ancho, alto, false);
  }
  window.addEventListener('resize', ajustar); ajustar();
  actualizar();
  function dibujar() { requestAnimationFrame(dibujar); controls.update(); renderer.render(scene, camera); }
  dibujar();
})();
