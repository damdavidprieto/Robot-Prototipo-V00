'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const bisagra = require('../bisagra-escalada.js');

for (const [tipo, nombres] of [
  ['bisagra', ['hoja-fija', 'hoja-movil', 'pasador']],
  ['bisagra-interior', ['hoja-fija', 'hoja-movil', 'tornillo-referencia', 'tuerca-referencia']]
]) {
  test(`${tipo}: todas las piezas SCAD comparten la escala seleccionada`, () => {
    const piezas = bisagra.piezasScad(tipo, 1.5);
    assert.deepEqual(piezas.map(p => p.nombre), nombres);
    for (const pieza of piezas) assert.match(pieza.contenido, /scale\(\[1\.5,1\.5,1\.5\]\)/);
    assert.ok(bisagra.envolvente(tipo).every(valor => valor > 0));
    for (const invalida of [NaN, 0, -1, 21, Infinity]) {
      assert.throws(() => bisagra.piezasScad(tipo, invalida), /escala/i);
    }
  });
}
