(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  try {
    if (!window.THREE || !THREE.OrbitControls || !window.modeloCajaP00 || !window.unionesP00P) {
      throw new Error('Falta una biblioteca o una fuente geométrica.');
    }

    const vista = $('vista');
    const render = new THREE.WebGLRenderer({ antialias: true });
    render.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    vista.append(render.domElement);
    $('estado').hidden = true;

    const escena = new THREE.Scene();
    escena.background = new THREE.Color(0x1b2320);
    const camara = new THREE.PerspectiveCamera(42, 1, 1, 5000);
    camara.up.set(0, 0, 1);
    const orbit = new THREE.OrbitControls(camara, render.domElement);
    orbit.enableDamping = true;
    escena.add(new THREE.HemisphereLight(0xffffff, 0x40525c, 1.2));
    const luz = new THREE.DirectionalLight(0xffffff, .9);
    luz.position.set(200, -200, 350);
    escena.add(luz);
    window.rejillaTallerP00(THREE, escena, { x: 150, y: 125, z: -5 });

    const materiales = {
      tapa: new THREE.MeshStandardMaterial({ color: 0xc6ded2, roughness: .75, side: THREE.DoubleSide }),
      suelo: new THREE.MeshStandardMaterial({ color: 0x85898b, roughness: .75, side: THREE.DoubleSide })
    };
    const piezas = [];
    const geometria = window.modeloCajaP00({}, false);
    const modulos = geometria.modulos.filter(modulo => modulo.grupo === 'tapa' || modulo.grupo === 'suelo');
    if (modulos.length !== 8) throw new Error('La fuente no contiene los ocho módulos horizontales esperados.');

    function matrizModulo(modulo) {
      return new THREE.Matrix4().set(
        modulo.u[0], modulo.v[0], modulo.n[0], modulo.origen[0],
        modulo.u[1], modulo.v[1], modulo.n[1], modulo.origen[1],
        modulo.u[2], modulo.v[2], modulo.n[2], modulo.origen[2],
        0, 0, 0, 1
      );
    }

    for (const modulo of modulos) {
      const parametros = {
        ancho: modulo.ancho,
        fondo: modulo.fondo,
        espesor: modulo.espesor,
        taladros: modulo.taladros || [],
        encajes: modulo.encajes || {},
        resaltes: modulo.resaltes || [],
        recortes: [],
        recortesBisagra: [],
        abatible: false
      };
      const grupo = new THREE.Group();
      grupo.matrixAutoUpdate = false;
      const base = matrizModulo(modulo);
      grupo.matrix.copy(base);
      grupo.add(new THREE.Mesh(window.unionesP00P.malla(parametros, THREE), materiales[modulo.grupo]));
      escena.add(grupo);
      piezas.push({ modulo, grupo, base });
    }

    function actualizar() {
      const distancia = Number($('separacion').value);
      $('distancia').textContent = `${distancia} mm`;
      const mostrarTapa = $('tapa').checked;
      const mostrarSuelo = $('suelo').checked;
      let visibles = 0;
      for (const pieza of piezas) {
        const { modulo, grupo, base } = pieza;
        grupo.visible = modulo.grupo === 'tapa' ? mostrarTapa : mostrarSuelo;
        if (grupo.visible) visibles += 1;
        const centroX = modulo.origen[0] + modulo.u[0] * modulo.ancho / 2 + modulo.v[0] * modulo.fondo / 2;
        const centroY = modulo.origen[1] + modulo.u[1] * modulo.ancho / 2 + modulo.v[1] * modulo.fondo / 2;
        const dx = centroX - 150, dy = centroY - 125, longitud = Math.hypot(dx, dy) || 1;
        const origen = modulo.origen.map((valor, eje) => valor + (eje === 0 ? dx : eje === 1 ? dy : 0) * distancia / longitud);
        grupo.matrix.copy(base);
        grupo.matrix.setPosition(origen[0], origen[1], origen[2]);
        grupo.matrixWorldNeedsUpdate = true;
      }
      if (!visibles) {
        $('estado-separacion').textContent = 'Activa al menos una de las dos placas para mostrarla.';
      } else if (distancia === 0) {
        $('estado-separacion').textContent = 'Posición nominal: cuatro módulos por cara, dispuestos en una cuadrícula 2 × 2.';
      } else {
        $('estado-separacion').textContent = `Vista explotada: los módulos visibles se desplazan hasta ${distancia} mm hacia fuera del centro. Es una separación de inspección, no una secuencia de montaje.`;
      }
    }

    function posicion(nombre) {
      const vistas = {
        '3d': { centro: [150, 125, 50], camara: [480, -420, 330], arriba: [0, 0, 1] },
        superior: { centro: [150, 125, 100], camara: [150, 125, 650], arriba: [0, 1, 0] },
        inferior: { centro: [150, 125, 0], camara: [150, 125, -550], arriba: [0, 1, 0] },
        lateral: { centro: [150, 125, 50], camara: [650, 125, 50], arriba: [0, 0, 1] }
      };
      const punto = vistas[nombre] || vistas['3d'];
      camara.up.set(...punto.arriba);
      orbit.target.set(...punto.centro);
      camara.position.set(...punto.camara);
      camara.lookAt(...punto.centro);
      orbit.update();
    }

    $('tapa').addEventListener('change', actualizar);
    $('suelo').addEventListener('change', actualizar);
    $('separacion').addEventListener('input', actualizar);
    document.querySelectorAll('[data-camara]').forEach(boton => {
      boton.addEventListener('click', () => posicion(boton.dataset.camara));
    });
    actualizar();
    posicion('3d');

    function ajustar() {
      const ancho = vista.clientWidth, alto = vista.clientHeight;
      if (!ancho || !alto) return;
      camara.aspect = ancho / alto;
      camara.updateProjectionMatrix();
      render.setSize(ancho, alto, false);
    }
    window.addEventListener('resize', ajustar);
    ajustar();
    function dibujar() {
      orbit.update();
      render.render(escena, camara);
      requestAnimationFrame(dibujar);
    }
    dibujar();
  } catch (error) {
    $('estado').hidden = false;
    $('estado').textContent = 'No se pudo iniciar el visor 3D. La descripción de la composición sigue disponible.';
    document.querySelectorAll('[data-camara], #tapa, #suelo, #separacion').forEach(c => { c.disabled = true; });
  }
})();
window.modeloTallerOpenSCAD=()=>({id:'placas-horizontales',parametros:{
  separacion:Number(document.getElementById('separacion').value),
  ver_tapa:document.getElementById('tapa').checked,ver_suelo:document.getElementById('suelo').checked
}});
