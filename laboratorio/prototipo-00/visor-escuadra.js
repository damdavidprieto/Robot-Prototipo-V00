(() => {
  'use strict';
  window.modeloTallerOpenSCAD=()=>({id:'escuadra',parametros:{}});
  const vista = document.getElementById('vista');
  const estado = document.getElementById('estado');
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
  // Las dos alas no se solapan: comparten solo el borde de la esquina.
  function ala(alto, centros) {
    const forma = new THREE.Shape();
    forma.moveTo(0, 0); forma.lineTo(40, 0); forma.lineTo(40, alto);
    forma.lineTo(0, alto); forma.closePath();
    for (const x of [10, 30]) {
      const agujero = new THREE.Path(); agujero.absarc(x, centros, 2.75, 0, Math.PI * 2, true);
      forma.holes.push(agujero);
    }
    return new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: 5, bevelEnabled: false, curveSegments: 32 }), material);
  }
  // Geometría idéntica a P00-E V0: X ancho, Y profundidad, Z altura.
  const suelo = ala(40, 25); scene.add(suelo);
  const pared = ala(35, 20); pared.rotation.x = Math.PI / 2;
  pared.position.set(0, 5, 5); scene.add(pared);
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
  function dibujar() { requestAnimationFrame(dibujar); controls.update(); renderer.render(scene, camera); }
  dibujar();
})();
