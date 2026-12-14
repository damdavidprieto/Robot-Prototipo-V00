'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const uniones = require('../uniones-p00-p.js');
const refuerzo = require('../refuerzo-encajes-p00.js');

const THREE = process.env.THREE_CJS ? require(process.env.THREE_CJS) : null;
const openscad = process.env.OPENSCAD_PATH;
const lados = ['inferior', 'derecho', 'superior', 'izquierdo'];
const placa = encajes => ({
  ancho: 120, fondo: 80, espesor: 5, taladros: [], encajes,
  holguraEncajeMm: 0, refuerzoInteriorEncajes: true
});
const conFijacion = p => ({...p, fijacionVerticalEncajes: true});

function volumen(geo) {
  const a = geo.attributes.position;
  let total = 0;
  for (let i = 0; i < a.count; i += 3) {
    const [x, y, z] = [a.getX(i), a.getY(i), a.getZ(i)];
    const [X, Y, Z] = [a.getX(i + 1), a.getY(i + 1), a.getZ(i + 1)];
    const [u, v, w] = [a.getX(i + 2), a.getY(i + 2), a.getZ(i + 2)];
    total += x * (Y * w - Z * v) + y * (Z * u - X * w) + z * (X * v - Y * u);
  }
  return Math.abs(total / 6);
}

function volumenStl(data) {
  let total = 0;
  const sumar = (a, b, c) => {
    total += a[0] * (b[1] * c[2] - b[2] * c[1]) +
      a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  };
  if (data.length >= 84 && 84 + data.readUInt32LE(80) * 50 === data.length) {
    for (let i = 84; i < data.length; i += 50) {
      sumar(...[0, 1, 2].map(j => [0, 1, 2].map(k => data.readFloatLE(i + 12 + j * 12 + k * 4))));
    }
  } else {
    const vertices = [...data.toString('utf8').matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)]
      .map(m => m.slice(1).map(Number));
    assert.ok(vertices.length > 0 && vertices.length % 3 === 0, 'STL legible');
    for (let i = 0; i < vertices.length; i += 3) sumar(vertices[i], vertices[i + 1], vertices[i + 2]);
  }
  return Math.abs(total / 6);
}

test('fijaciones M3 por encaje en los cuatro bordes, con alturas y diámetros definidos', () => {
  for (const lado of lados) for (const tipo of ['lengueta', 'canal']) {
    const p = conFijacion(placa({[lado]: tipo}));
    const perfiles = uniones.perfiles(p);
    const fijaciones = refuerzo.fijaciones(p, perfiles);
    assert.equal(fijaciones.length, lado === 'inferior' || lado === 'superior' ? 2 : 1);
    fijaciones.forEach((f, i) => {
      assert.deepEqual([f.x, f.y], [perfiles[i].agujero.x, perfiles[i].agujero.y]);
      assert.deepEqual([f.d, f.desde, f.hasta, f.pasante], tipo === 'lengueta'
        ? [3.4, 9, 18, true] : [2.5, 1, 9, false]);
    });
    assert.deepEqual(uniones.errores(p), []);
  }
});

test('la opción ausente o desactivada conserva el SCAD previo; se valida el tipo', () => {
  const anterior = placa({inferior: 'lengueta', derecho: 'canal'});
  const desactivada = {...anterior, fijacionVerticalEncajes: false};
  assert.deepEqual(refuerzo.fijaciones(anterior, uniones.perfiles(anterior)), []);
  assert.equal(uniones.scad(anterior), uniones.scad(desactivada));
  assert.notEqual(uniones.scad(conFijacion(anterior)), uniones.scad(anterior));
  assert.ok(uniones.errores({...anterior, fijacionVerticalEncajes: 'true'}).length);
  const sinRefuerzo = {...anterior, refuerzoInteriorEncajes: false};
  assert.equal(uniones.scad(sinRefuerzo), uniones.scad(conFijacion(sinRefuerzo)));
});

test('mallas cerradas y volumen retirado correcto para todos los bordes', {skip: !THREE && 'Definir THREE_CJS con Three.js r128'}, () => {
  for (const lado of lados) for (const tipo of ['lengueta', 'canal']) for (const espesor of [1, 5, 13, 16]) {
    const anterior = {...placa({[lado]: tipo}), espesor};
    const actual = conFijacion(anterior);
    const g0 = uniones.malla(anterior, THREE), g1 = uniones.malla(actual, THREE);
    try {
      assert.doesNotThrow(() => uniones.stl(g1), `${lado} ${tipo} ${espesor}`);
      const radio = tipo === 'lengueta' ? 1.7 : 1.25;
      const alto = tipo === 'lengueta' ? (espesor + 13) / 2 : (espesor + 13) / 2 - 1;
      const area = 24 * Math.sin(2 * Math.PI / 48) * radio ** 2;
      const esperado = refuerzo.fijaciones(actual, uniones.perfiles(actual)).length * area * alto;
      assert.ok(Math.abs(volumen(g0) - volumen(g1) - esperado) < 0.02, `${lado} ${tipo} ${espesor}`);
    } finally { g0.dispose(); g1.dispose(); }
  }
  const p = conFijacion(placa({inferior:'lengueta', derecho:'canal', superior:'canal', izquierdo:'lengueta'}));
  p.taladros = [{x:60, y:40, diametro:3, tipo:'liso'}];
  p.resaltes = [{x:90, y:40, d:6, altura:3, piloto:2}];
  assert.deepEqual(uniones.errores(p), []);
  const g = uniones.malla(p, THREE);
  try { assert.doesNotThrow(() => uniones.stl(g)); } finally { g.dispose(); }
});

test('OpenSCAD canónico coincide con el volumen de la malla M3', {skip: !(THREE && openscad) && 'Definir THREE_CJS y OPENSCAD_PATH'}, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'p00-m3-'));
  const salida = path.join(dir, 'pieza.stl');
  const fuente = path.join(dir, 'pieza.scad');
  try {
    for (const encajes of [
      {inferior:'lengueta', derecho:'canal', superior:'canal', izquierdo:'lengueta'},
      {inferior:'canal', derecho:'lengueta', superior:'lengueta', izquierdo:'canal'}
    ]) for (const espesor of [3, 5, 13, 16]) {
      const p = {...conFijacion(placa(encajes)), espesor, ...(espesor===5?{separacionEncajesMm:70}:{})};
      const modos = lados.map(lado => encajes[lado] === 'lengueta' ? 1 : encajes[lado] === 'canal' ? 2 : 0);
      const args = ['-o', salida, '-D', `ancho=${p.ancho}`, '-D', `fondo=${p.fondo}`, '-D', `espesor=${espesor}`,
        '-D', `encajes=[${modos.join(',')}]`, '-D', 'holgura_encaje=0', '-D', 'refuerzo_interior=true',
        '-D', 'fijacion_vertical_encajes=true', '-D', `max_separacion=${p.separacionEncajesMm??100}`, path.join(__dirname, '..', 'p00-p-canonico.scad')];
      execFileSync(openscad, args, {stdio:'pipe', timeout:120000});
      const g = uniones.malla(p, THREE);
      try {
        assert.ok(Math.abs(volumen(g) - volumenStl(fs.readFileSync(salida))) < 0.5,
          `volumen distinto para espesor ${espesor} y ${JSON.stringify(encajes)}`);
        if (espesor === 5) {
          fs.writeFileSync(fuente, uniones.scad(p));
          execFileSync(openscad, ['-o', salida, fuente], {stdio:'pipe', timeout:120000});
          assert.ok(Math.abs(volumen(g) - volumenStl(fs.readFileSync(salida))) < 0.5, 'SCAD generado por JS');
        }
      } finally { g.dispose(); }
    }
  } finally {
    if (fs.existsSync(salida)) fs.unlinkSync(salida);
    if (fs.existsSync(fuente)) fs.unlinkSync(fuente);
    fs.rmdirSync(dir);
  }
});
