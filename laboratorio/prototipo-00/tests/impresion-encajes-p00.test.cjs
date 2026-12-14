'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const uniones = require('../uniones-p00-p.js');

const placa = (encajes = {}) => ({
  ancho: 120, fondo: 80, espesor: 5, taladros: [], encajes,
  holguraEncajeMm: 0, refuerzoInteriorEncajes: true
});

test('avisa de lengüetas suspendidas con y sin refuerzo, no de canales', () => {
  for (const refuerzoInteriorEncajes of [true, false]) {
    const p = {...placa({inferior:'lengueta', derecho:'canal', superior:'lengueta'}), refuerzoInteriorEncajes};
    assert.deepEqual(uniones.evaluarImpresion(p, 5).ladosVoladizo, ['inferior', 'superior']);
    assert.deepEqual(uniones.evaluarImpresion({...p, encajes:{derecho:'canal'}}, 5).ladosVoladizo, []);
    assert.deepEqual(uniones.evaluarImpresion({...p, encajes:{}}, 5).ladosVoladizo, []);
  }
});

test('la envolvente incluye los encajes y respeta el límite y la reserva XY', () => {
  const p = {...placa({derecho:'lengueta'}), ancho:236, fondo:246};
  const justo = uniones.evaluarImpresion(p, 5);
  assert.deepEqual(justo.envolvente, [246, 246, 18]);
  assert.equal(justo.cabe, true);
  assert.equal(justo.planta.orientacion, 'alineada');
  assert.equal(uniones.evaluarImpresion({...p, ancho:236.1}, 5).cabe, false);
  assert.equal(uniones.evaluarImpresion(p, 6).cabe, false);
  assert.equal(uniones.evaluarImpresion({...p, encajes:{derecho:'canal'}}, 5).cabe, true);
});

test('distingue la orientación candidata a 45 grados y el límite de altura', () => {
  const p = {...placa({derecho:'lengueta'}), ancho:250, fondo:60};
  const diagonal = uniones.evaluarImpresion(p, 5);
  assert.equal(diagonal.cabe, true);
  assert.equal(diagonal.planta.orientacion, 'diagonal a 45°');
  const altura = uniones.evaluarImpresion({...placa({derecho:'canal'}), espesor:244}, 5);
  assert.equal(altura.planta.cabe, true);
  assert.equal(altura.alturaOk, false);
  assert.equal(altura.cabe, false);
});

test('no comprueba geometría o reservas inválidas como si fueran válidas', () => {
  for (const margen of [NaN, 4, 90]) assert.throws(() => uniones.evaluarImpresion(placa(), margen));
  assert.throws(() => uniones.evaluarImpresion({...placa(), ancho:NaN}, 5));
});
