'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const modelo = require('../modelo-taladros-liston.js');

const pieza = { largo: 120, ancho: 30, alto: 25 };

test('admite coordenadas transversales libres y matrices en una cara', () => {
  const taladros = [
    { cara: 'superior', x: 20, v: 8, d: 3.4, avellanado: false },
    { cara: 'superior', x: 20, v: 20, d: 3.4, avellanado: false }
  ];
  assert.equal(modelo.validar(pieza, taladros), '');
  assert.match(modelo.validar(pieza, [{ ...taladros[0], v: 2 }]), /margen/);
  assert.match(modelo.validar(pieza, [taladros[0], { ...taladros[1], v: 11 }]), /próximos/);
  assert.match(modelo.validar(pieza, [taladros[0], { ...taladros[1], cara: 'lateral' }]), /próximos/);
});

test('ambas salidas conservan posiciones y alojamientos de cada cara', () => {
  const superior = { cara: 'superior', x: 20, v: 8, d: 3.4, avellanado: true };
  const lateral = { cara: 'lateral', x: 60, v: 12, d: 4.5, avellanado: false };
  assert.deepEqual(modelo.cortador(superior, pieza), [20, 8, 25, 2, 3.4, 25, 6.5, 1.55, -1]);
  assert.deepEqual(modelo.cortador(lateral, pieza), [60, 0, 12, 1, 4.5, 30, 0, 0, 1]);
  const scad = modelo.scad(pieza, [superior, lateral]);
  assert.match(scad, /translate\(\[20,8,-1\]\)/);
  assert.match(scad, /translate\(\[60,-1,12\]\)/);
  assert.match(scad, /d1=3\.4,d2=6\.5/);
});

test('distribuciones anteriores siguen centradas y se bloquean agujeros fuera de límites', () => {
  const antiguo = { cara: 'lateral', x: 30, d: 3.4, avellanado: false };
  assert.equal(modelo.transversal(antiguo, pieza), 12.5);
  assert.equal(modelo.cortador(antiguo, pieza)[2], 12.5);
  assert.throws(() => modelo.scad(pieza, [{ ...antiguo, v: 0 }]), /margen/);
});
