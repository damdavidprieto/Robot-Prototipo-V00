/* Malla de estudio compartida por el esqueleto y los presets de Piezas. */
(function (root) {
  'use strict';
  root.mallaBastidorP00 = function (THREE, marco, definicion, material) {
    const grupo = new THREE.Group();
    const [x, y, z, w, d, h] = definicion.caja;
    const mitad = marco.seccion.ancho / 2;
    const bloque = (a, b, c, ancho, fondo, alto) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(ancho, fondo, alto), material);
      m.position.set(a + ancho / 2, b + fondo / 2, c + alto / 2);
      grupo.add(m);
    };
    if (definicion.empalme) {
      const ejeX = definicion.eje === 'x';
      const largo = ejeX ? w : d;
      const fijacion = marco.fijaciones.find(f => f.liston === definicion.liston &&
        f.id.endsWith(definicion.extremoPiloto === 'inicio' ? '-1' : '-2'));
      if (!fijacion) throw Error(`Falta piloto para ${definicion.id}`);
      const piloto = fijacion.piloto;
      const desfaseZ = fijacion.exterior[2] - (z + h / 2);
      const eje = ejeX ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const origen = new THREE.Vector3(x + w / 2, y + d / 2, z + h / 2);
      if (ejeX) origen.x = x; else origen.y = y;
      const rotacion = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(
        ejeX ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1),
        ejeX ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0), eje
      ));
      const seccion = (inicio, profundidad, tipo) => {
        const forma = new THREE.Shape();
        forma.moveTo(-mitad, -mitad); forma.lineTo(mitad, -mitad);
        forma.lineTo(mitad, mitad); forma.lineTo(-mitad, mitad); forma.closePath();
        const hueco = new THREE.Path();
        if (tipo === 'piloto') {
          hueco.absarc(ejeX ? 0 : desfaseZ, ejeX ? desfaseZ : 0, piloto.diametro / 2, 0, Math.PI * 2, true);
        } else {
          const r = (definicion.empalme.lengueta + definicion.empalme.holguraNominal) / 2;
          hueco.moveTo(-r, -r); hueco.lineTo(-r, r); hueco.lineTo(r, r); hueco.lineTo(r, -r); hueco.closePath();
        }
        forma.holes.push(hueco);
        const m = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: profundidad, bevelEnabled: false, curveSegments: 32 }), material);
        m.position.copy(origen).addScaledVector(eje, inicio);
        m.quaternion.copy(rotacion);
        grupo.add(m);
      };
      const solape = definicion.empalme.solape;
      if (definicion.empalme.tipoTramo === 'macho') {
        seccion(0, piloto.profundidad, 'piloto');
        if (ejeX) bloque(x + piloto.profundidad, y, z, largo - piloto.profundidad, d, h);
        else bloque(x, y + piloto.profundidad, z, w, largo - piloto.profundidad, h);
        const lado = definicion.empalme.lengueta;
        if (ejeX) bloque(x + largo, y + (d - lado) / 2, z + (h - lado) / 2, solape, lado, lado);
        else bloque(x + (w - lado) / 2, y + largo, z + (h - lado) / 2, lado, solape, lado);
      } else {
        seccion(0, solape, 'alojamiento');
        if (ejeX) bloque(x + solape, y, z, largo - solape - piloto.profundidad, d, h);
        else bloque(x, y + solape, z, w, largo - solape - piloto.profundidad, h);
        seccion(largo - piloto.profundidad, piloto.profundidad, 'piloto');
      }
      // Marcas de seccion: cabeza en la hembra y boca del piloto en la lengueta.
      // Son indicaciones visibles; los cortes exportables se generan en taller-liston.js.
      const r = definicion.empalme.retencion;
      if (r) {
        const hembra = definicion.empalme.tipoTramo === 'hembra';
        const min = r.caraExterior === 'min';
        const centro = (ejeX ? x : y) + (hembra ? r.posicionSolape : largo + r.posicionSolape);
        const transversal = (ejeX ? y : x) + (hembra ? (min ? -.06 : 20.06) : (min ? 4.94 : 15.06));
        const punto = ejeX ? [centro, transversal, z + 10] : [transversal, centro, z + 10];
        const normal = ejeX ? new THREE.Vector3(0, min ? -1 : 1, 0) : new THREE.Vector3(min ? -1 : 1, 0, 0);
        const orientacion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
        const color = hembra ? 0xf0b766 : 0x24352f;
        const disco = new THREE.Mesh(new THREE.CircleGeometry((hembra ? r.cabeza : r.piloto) / 2, 32), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
        disco.position.set(...punto); disco.quaternion.copy(orientacion); grupo.add(disco);
        const aro = new THREE.Mesh(new THREE.RingGeometry((hembra ? r.cabeza : r.piloto) / 2 + .12, (hembra ? r.cabeza : r.piloto) / 2 + .42, 32), new THREE.MeshBasicMaterial({ color: 0x263933, side: THREE.DoubleSide }));
        aro.position.set(...punto); aro.quaternion.copy(orientacion); grupo.add(aro);
      }
      return grupo;
    }
    if (definicion.eje) {
      const ejeX = definicion.eje === 'x', largo = ejeX ? w : d;
      const fijacion = marco.fijaciones.find(f => f.liston === definicion.id);
      const piloto = fijacion?.piloto;
      if (!piloto) throw Error(`Falta piloto para ${definicion.id}`);
      const desfaseZ = fijacion.exterior[2] - (z + h / 2);
      const forma = new THREE.Shape();
      forma.moveTo(-mitad, -mitad); forma.lineTo(mitad, -mitad); forma.lineTo(mitad, mitad); forma.lineTo(-mitad, mitad); forma.closePath();
      const agujero = new THREE.Path();
      agujero.absarc(ejeX ? 0 : desfaseZ, ejeX ? desfaseZ : 0, piloto.diametro / 2, 0, Math.PI * 2, true);
      forma.holes.push(agujero);
      const rotacion = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(
        ejeX ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1),
        ejeX ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0),
        ejeX ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)
      ));
      const inicio = new THREE.Vector3(x + w / 2, y + d / 2, z + h / 2);
      if (ejeX) inicio.x = x; else inicio.y = y;
      const eje = ejeX ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      for (const desplazamiento of [0, largo - piloto.profundidad]) {
        const extremo = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: piloto.profundidad, bevelEnabled: false, curveSegments: 32 }), material);
        extremo.position.copy(inicio).addScaledVector(eje, desplazamiento);
        extremo.quaternion.copy(rotacion);
        grupo.add(extremo);
      }
      if (ejeX) bloque(x + piloto.profundidad, y, z, w - 2 * piloto.profundidad, d, h);
      else bloque(x, y + piloto.profundidad, z, w, d - 2 * piloto.profundidad, h);
      return grupo;
    }
    const fijaciones = marco.fijaciones.filter(f => f.montante === definicion.id).sort((a, b) => a.exterior[2] - b.exterior[2]);
    if (fijaciones.length !== 4) throw Error(`Fijaciones incompletas en ${definicion.id}`);
    const medioAlto = fijaciones[0].pasoMontante.alojamientoDiametro / 2 + .2;
    let inicio = z;
    for (const f of fijaciones) {
      const altura = f.exterior[2];
      if (altura - medioAlto > inicio) bloque(x, y, inicio, w, d, altura - medioAlto - inicio);
      const dir = new THREE.Vector3(...f.direccion);
      const ejeX = Math.abs(dir.x) === 1;
      const ex = ejeX ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const ey = ejeX ? new THREE.Vector3(0, 0, dir.x) : new THREE.Vector3(0, 0, -dir.y);
      const rotacion = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(ex, ey, dir));
      const origen = new THREE.Vector3(...f.exterior);
      const profundidad = f.pasoMontante.alojamientoProfundidad;
      for (const [desplazamiento, longitud, radio] of [
        [0, profundidad, f.pasoMontante.alojamientoDiametro / 2],
        [profundidad, (ejeX ? w : d) - profundidad, f.pasoMontante.diametro / 2]
      ]) {
        const forma = new THREE.Shape();
        forma.moveTo(-mitad, -medioAlto); forma.lineTo(mitad, -medioAlto);
        forma.lineTo(mitad, medioAlto); forma.lineTo(-mitad, medioAlto); forma.closePath();
        const hueco = new THREE.Path();
        hueco.absarc(0, 0, radio, 0, Math.PI * 2, true);
        forma.holes.push(hueco);
        const m = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: longitud, bevelEnabled: false, curveSegments: 32 }), material);
        m.position.copy(origen).addScaledVector(dir, desplazamiento);
        m.quaternion.copy(rotacion);
        grupo.add(m);
      }
      inicio = altura + medioAlto;
    }
    if (z + h > inicio) bloque(x, y, inicio, w, d, z + h - inicio);
    return grupo;
  };
})(typeof window !== 'undefined' ? window : globalThis);
