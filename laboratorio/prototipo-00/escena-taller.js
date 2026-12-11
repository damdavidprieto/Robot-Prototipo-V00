/* Rejilla común del Taller: plano XY, cuadrícula cercana a 20 mm y colores compartidos. */
(function (root) {
  'use strict';
  root.rejillaTallerP00 = function (THREE, escena, opciones = {}) {
    const tamano = opciones.tamano || 400;
    const rejilla = new THREE.GridHelper(tamano, Math.max(1,Math.round(tamano / 20)), 0x82968a, 0x4c6256);
    rejilla.rotation.x = Math.PI / 2;
    rejilla.position.set(opciones.x || 0, opciones.y || 0, opciones.z === undefined ? -2 : opciones.z);
    escena.add(rejilla);
    if(Number.isFinite(opciones.limiteNominalMm) && opciones.limiteNominalMm>tamano) {
      const medio=opciones.limiteNominalMm/2;
      const puntos=[[-medio,-medio,0],[medio,-medio,0],[medio,medio,0],[-medio,medio,0]]
        .map(p=>new THREE.Vector3(...p));
      const marco=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(puntos),new THREE.LineBasicMaterial({color:0xe2a36a}));
      marco.position.set(opciones.x||0,opciones.y||0,rejilla.position.z+.08);
      escena.add(marco);rejilla.userData.marcoNominal=marco;
    }
    return rejilla;
  };
})(typeof window !== 'undefined' ? window : globalThis);
