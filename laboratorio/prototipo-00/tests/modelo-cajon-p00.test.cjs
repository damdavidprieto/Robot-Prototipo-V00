'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const modelo = require('../modelo-cajon-p00.js');

test('cajón predeterminado y máximo son válidos', () => {
  const base = { ancho:240, fondo:180, alto:70, grosor:4, pestaña:20 };
  assert.deepEqual(modelo.validar(base), []);
  assert.deepEqual(modelo.validar({ ...base, ancho:246, fondo:246, pestaña:0 }), []);
});

test('envolvente incluye pestañas laterales', () => {
  assert.deepEqual(modelo.envolvente({ ancho:240, fondo:180, alto:70, grosor:4, pestaña:20 }), {
    ancho:280, fondo:180, alto:70, cabe:false
  });
  assert.equal(modelo.envolvente({ ancho:220, fondo:180, alto:70, grosor:4, pestaña:10 }).cabe, true);
});

test('SCAD contiene fondo, paredes y pestañas', () => {
  const scad = modelo.scad({ ancho:240, fondo:180, alto:70, grosor:4, pestaña:20 });
  assert.match(scad, /cube\(\[240,180,4\]\)/);
  assert.match(scad, /translate\(\[0,0,4\]\)/);
  assert.match(scad, /translate\(\[240,176,58\]\)/);
  assert.match(scad, /cylinder\(h=6,d=5\)/);
});

test('SCAD incorpora agujeros editables del cajón', () => {
  const scad = modelo.scad({ ancho:240, fondo:180, alto:70, grosor:4, pestaña:20,
    taladros:[{ x:30, y:40, diametro:6 }] });
  assert.match(scad, /translate\(\[30,40,-1\]\) cylinder\(h=72,d=6\)/);
});
