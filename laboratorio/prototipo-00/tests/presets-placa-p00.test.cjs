'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const presets = require('../presets-placa-p00.js');
const caja = require('../modelo-caja-p00.js');
const modelo = require('../modelo-p00-p.js');

test('los presets conservan toda la geometría del modelo compartido', () => {
  const piezas = caja({}, false).modulos;
  assert.deepEqual(presets.listar(), piezas);
  for (const pieza of piezas) {
    const parametros = presets.parametros(pieza);
    assert.deepEqual(modelo.validar(parametros), [], pieza.id);
    assert.deepEqual([parametros.ancho, parametros.fondo, parametros.espesor], [pieza.ancho, pieza.fondo, pieza.espesor]);
    assert.deepEqual(parametros.taladros, pieza.taladros);
    assert.deepEqual(parametros.encajes, pieza.encajes);
    assert.deepEqual(parametros.resaltes, pieza.resaltes);
    assert.equal(parametros.refuerzoInteriorEncajes, false);
  }
});

test('la edición de un preset no altera la geometría compartida', () => {
  const pieza = presets.listar()[0];
  const original = structuredClone(pieza);
  const parametros = presets.parametros(pieza);
  parametros.encajes.derecho = 'canal';
  parametros.taladros.push({ x: 10, y: 10, diametro: 3 });
  assert.deepEqual(pieza, original);
});

test('ambos editores ofrecen el botón máximo sin texto explicativo', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const base = path.join(__dirname, '..');
  const placa = fs.readFileSync(path.join(base, 'taller-p00-p.html'), 'utf8');
  const liston = fs.readFileSync(path.join(base, 'taller-liston.html'), 'utf8');
  const jsListon = fs.readFileSync(path.join(base, 'taller-liston.js'), 'utf8');
  assert.match(placa, /id="dimensionar-placa-a1"/);
  assert.match(placa, />Dimensionar al máximo de la A1<\/button>/);
  assert.match(liston, /id="dimensionar-a1"/);
  assert.match(liston, />Dimensionar al máximo de la A1<\/button>/);
  assert.doesNotMatch(liston, /estado-dimensionar-a1|Ajustará la longitud al máximo/);
  assert.doesNotMatch(jsListon, /estado-dimensionar-a1|Ajustará la longitud al máximo/);
});
