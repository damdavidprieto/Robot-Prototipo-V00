'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const uniones = require('../uniones-p00-p.js');
const modelo = require('../modelo-p00-p.js');

const placa = {
  ancho: 200, fondo: 120, espesor: 5, taladros: [],
  encajes: {inferior:'lengueta', superior:'canal'},
  holguraEncajeMm: 0, refuerzoInteriorEncajes: true
};

test('distribuye simétricamente con separación máxima configurable', () => {
  const historica = uniones.perfiles(placa);
  assert.deepEqual(historica, uniones.perfiles({...placa, separacionEncajesMm:100}));
  assert.equal(historica.filter(f=>f.lado==='inferior').length, 2);
  const p = {...placa, separacionEncajesMm:70};
  assert.deepEqual(modelo.validar(p), []);
  for (const lado of ['inferior','superior']) {
    const perfiles = uniones.perfiles(p).filter(f=>f.lado===lado);
    assert.equal(perfiles.length, 3);
    assert.ok(perfiles[1].centro-perfiles[0].centro<=70);
    assert.ok(Math.abs(perfiles[0].centro+perfiles[2].centro-p.ancho)<1e-9);
  }
});

test('rechaza valores inválidos y encajes o refuerzos que se tocan', () => {
  for (const separacionEncajesMm of [NaN, 0, 24.9, 3001, '100']) {
    assert.ok(modelo.validar({...placa,separacionEncajesMm}).some(e=>/separación máxima de encajes/i.test(e)));
    assert.throws(()=>uniones.perfiles({...placa,separacionEncajesMm}));
  }
  const p={...placa,ancho:120,encajes:{inferior:'canal'},holguraEncajeMm:1,separacionEncajesMm:25};
  assert.ok(modelo.validar(p).some(e=>/se toquen/i.test(e)));
  assert.deepEqual(modelo.validar({...p,separacionEncajesMm:30}), []);
});

test('rechaza canales que se cruzan en una esquina', () => {
  const p={...placa,ancho:120,fondo:120,encajes:{inferior:'canal',derecho:'canal'},separacionEncajesMm:35};
  assert.ok(modelo.validar(p).some(e=>/canales.*esquina/i.test(e)));
  assert.deepEqual(modelo.validar({...p,encajes:{inferior:'lengueta',derecho:'canal'}}), []);
});

test('el servicio OpenSCAD recibe la separación y conserva el valor histórico', () => {
  const codigo=fs.readFileSync(path.join(__dirname,'..','openscad-local-server.cjs'),'utf8');
  const inicio=codigo.indexOf('function finite('), fin=codigo.indexOf('\nfunction findOpenSCAD()',inicio);
  assert.ok(inicio>=0&&fin>inicio);
  const construir=vm.runInNewContext(codigo.slice(inicio,fin)+'\nMODELS["placa-p00-p"].build');
  assert.equal(construir(placa)[0].params.max_separacion,100);
  assert.equal(construir({...placa,separacionEncajesMm:70})[0].params.max_separacion,70);
  assert.throws(()=>construir({...placa,separacionEncajesMm:0}));
});
