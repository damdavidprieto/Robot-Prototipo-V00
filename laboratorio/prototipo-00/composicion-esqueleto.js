(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  try {
    if (!window.THREE || !THREE.OrbitControls) throw Error('Three.js no disponible');
    const vista = $('vista');
    const render = new THREE.WebGLRenderer({ antialias: true });
    render.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    vista.append(render.domElement);
    $('estado').hidden = true;
    const escena = new THREE.Scene();
    escena.background = new THREE.Color(0x1b2320);
    window.rejillaTallerP00(THREE, escena, { x: 150, y: 125, z: -2 });
    const camara = new THREE.PerspectiveCamera(42, 1, 1, 5000);
    camara.up.set(0, 0, 1);
    const orbit = new THREE.OrbitControls(camara, render.domElement);
    orbit.enableDamping = true;
    orbit.target.set(150, 125, 50);
    escena.add(new THREE.HemisphereLight(0xffffff, 0x40525c, 1.2));
    const luz = new THREE.DirectionalLight(0xffffff, .9);
    luz.position.set(200, -200, 350);
    escena.add(luz);
    const madera = new THREE.MeshStandardMaterial({ color: 0x7094a8, roughness: .8 });
    const montante = new THREE.MeshStandardMaterial({ color: 0x9eb7a8, roughness: .8 });
    const acero = new THREE.MeshStandardMaterial({ color: 0xffc56d, metalness: .35, roughness: .3 });
    const huella = new THREE.MeshBasicMaterial({ color: 0x52371e, side: THREE.DoubleSide });
    const bordePiloto = new THREE.MeshBasicMaterial({ color: window.tallerImpresionA1.colorVistaPorCodigo(10200), side: THREE.DoubleSide });
    const piezas = [];
    const selector = $('pieza');
    function miembro(id, nombre, definicion, material) {
      const grupo = new THREE.Group();
      const malla = window.mallaBastidorP00(THREE, geometria.marco, definicion, material);
      grupo.add(malla);
      escena.add(grupo);
      const pieza = { id, grupo, malla, tornillos: [] };
      piezas.push(pieza);
      const opcion = document.createElement('option');
      opcion.value = id;
      opcion.textContent = nombre;
      selector.append(opcion);
      return pieza;
    }
    const geometria = window.geometriaCajaBastidorP00();
    // Los extremos de los listones llegan a tope a los montantes.
    for (const m of geometria.marco.montantes) {
      miembro(m.id, `Montante ${m.lados.x} ${m.lados.y}`, m, montante);
    }
    const listones = new Map();
    for (const m of geometria.marco.listones) {
      const orientacion = m.orientacionImpresionCandidata || 'orientación por confirmar';
      const pieza = miembro(m.id, `Listón ${m.nivel} ${m.lado} · pieza entera (${m.longitudImpresion} mm; ${orientacion})`, m, madera);
      listones.set(m.id, pieza);
    }
    function tornillo(pieza, exterior, direccion, montanteId) {
      const dir = new THREE.Vector3(...direccion);
      const salida = dir.clone().negate();
      const conjunto = new THREE.Group();
      escena.add(conjunto);
      const candidato = geometria.marco.tornilloCandidato;
      const largoCuerpo = candidato.longitud - candidato.cabezaAltura;
      // Cabeza a 10 mm de la cara exterior; la longitud avellanada incluye la cabeza.
      const cabeza = new THREE.Vector3(...exterior).addScaledVector(dir, 10);
      const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(candidato.diametro / 2, candidato.diametro / 2, largoCuerpo, 16), acero);
      cuerpo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      cuerpo.position.copy(cabeza).addScaledVector(dir, largoCuerpo / 2);
      conjunto.add(cuerpo);
      const sombrerete = new THREE.Mesh(new THREE.CylinderGeometry(candidato.diametro / 2, candidato.cabezaDiametro / 2, candidato.cabezaAltura, 32), acero);
      sombrerete.quaternion.copy(cuerpo.quaternion);
      sombrerete.position.copy(cabeza).addScaledVector(dir, -candidato.cabezaAltura / 2);
      conjunto.add(sombrerete);
      const forma = new THREE.Shape();
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6, r = i % 2 ? .72 : 1.15;
        if (i === 0) forma.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else forma.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      forma.closePath();
      const marcaHuella = new THREE.Mesh(new THREE.ShapeGeometry(forma), huella);
      marcaHuella.position.copy(cabeza).addScaledVector(dir, -candidato.cabezaAltura - .02);
      marcaHuella.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), salida);
      conjunto.add(marcaHuella);
      pieza.tornillos.push({ grupo: conjunto, salida, anclaje: montanteId });
      // Aro de contraste alrededor del piloto ciego modelado en el extremo del listón.
      const extremo = new THREE.Vector3(...exterior).addScaledVector(dir, 19.98);
      const orientacion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().negate());
      const borde = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.2, 24), bordePiloto);
      borde.position.copy(extremo).addScaledVector(dir, -.01);
      borde.quaternion.copy(orientacion);
      pieza.grupo.add(borde);
    }
    for (const f of geometria.marco.fijaciones) tornillo(listones.get(f.liston), f.exterior, f.direccion, f.montante);
    function separar() {
      const distancia = Number($('separacion').value);
      const extraccion = Number($('extraer-tornillos').value);
      const elegido = selector.value;
      const posiciones = window.separacionEsqueletoP00(geometria.marco, elegido, distancia);
      $('distancia').textContent = `${distancia} mm`;
      $('distancia-tornillos').textContent = `${extraccion} mm`;
      $('estado-tornillos').textContent = ! $('tornillos').checked
        ? 'Tornillos ocultos en el visor.'
        : extraccion ? `Vista de inspección: tornillos desplazados ${extraccion} mm hacia fuera de sus alojamientos.`
          : 'Tornillos alojados: 16 candidatos para unir los ocho listones enteros a los montantes. El empalme PR08 queda como probeta opcional y no forma parte del esqueleto actual.';
      for (const p of piezas) {
        p.grupo.position.set(...posiciones.get(p.id));
        for (const t of p.tornillos) {
          t.grupo.position.set(...(posiciones.get(t.anclaje || p.id))).addScaledVector(t.salida, extraccion);
          t.grupo.visible = $('tornillos').checked;
        }
      }
    }
    selector.onchange = separar;
    $('separacion').oninput = separar;
    $('extraer-tornillos').oninput = separar;
    $('tornillos').onchange = separar;
    $('reunir').onclick = () => { $('separacion').value = 0; $('extraer-tornillos').value = 0; separar(); };
    function posicion(v) {
      const camaras = { general: [510, -390, 320], superior: [150, 125, 650], frontal: [150, -500, 60], lateral: [700, 125, 60] };
      orbit.target.set(150, 125, 50);
      camara.position.set(...camaras[v]);
      orbit.update();
    }
    $('detalle-tornillo').onclick = () => {
      $('tornillos').checked = true;
      $('extraer-tornillos').value = 32;
      separar();
      orbit.target.set(20, 15, 85);
      camara.position.set(-115, -125, 165);
      orbit.update();
    };
    document.querySelectorAll('[data-camara]').forEach(b => b.onclick = () => posicion(b.dataset.camara));
    $('acercar').onclick = () => camara.position.sub(orbit.target).multiplyScalar(.8).add(orbit.target);
    $('alejar').onclick = () => camara.position.sub(orbit.target).multiplyScalar(1.25).add(orbit.target);
    posicion('general');
    function resize() {
      const w = vista.clientWidth, h = vista.clientHeight;
      if (!w || !h) return;
      camara.aspect = w / h;
      camara.updateProjectionMatrix();
      render.setSize(w, h, false);
    }
    new ResizeObserver(resize).observe(vista);
    resize();
    separar();
    function dibujar() { orbit.update(); render.render(escena, camara); requestAnimationFrame(dibujar); }
    dibujar();
  } catch (error) {
    $('estado').hidden = false;
    $('estado').textContent = 'No se pudo iniciar el visor 3D. Consulta el informe de encaje para el estado del montaje.';
    document.querySelectorAll('[data-camara], #acercar, #alejar, #pieza, #separacion, #extraer-tornillos, #tornillos, #reunir, #detalle-tornillo').forEach(c => { c.disabled = true; });
  }
})();
window.modeloTallerOpenSCAD=()=>({id:'esqueleto',parametros:{
  separacion:Number(document.getElementById('separacion').value),
  pieza_separada:Math.max(0,document.getElementById('pieza').selectedIndex),
  extraer_tornillos:Number(document.getElementById('extraer-tornillos').value),
  ver_tornillos:document.getElementById('tornillos').checked
}});
