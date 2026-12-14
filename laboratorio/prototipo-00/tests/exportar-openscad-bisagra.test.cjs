'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('descarta el STL si la escala cambia durante la exportación', async () => {
  const codigo = fs.readFileSync(path.join(__dirname, '..', 'exportar-openscad-taller.js'), 'utf8');
  const eventos = {}, botonEventos = {};
  const marco = { contentWindow: { modeloTallerOpenSCAD: () => ({ id: 'bisagra-escalada-b01', parametros: { escala: 1 } }) } };
  const pieza = { dataset: { scadModel: 'bisagra-escalada-b01' }, querySelector: () => marco };
  const panel = { hidden: false }, boton = { addEventListener: (tipo, fn) => { botonEventos[tipo] = fn; } };
  const estado = {}, enlaces = { children: [], replaceChildren() { this.children = []; }, append(nodo) { this.children.push(nodo); } };
  const nodos = { 'openscad-export': panel, 'exportar-stl-openscad': boton, 'estado-openscad': estado, 'descargas-openscad': enlaces };
  const document = {
    getElementById: id => nodos[id],
    querySelector: selector => selector === '.espacio-taller' ? { hidden: false } : pieza,
    querySelectorAll: () => [pieza],
    createElement: () => ({})
  };
  let completarExportacion;
  const fetch = url => url.endsWith('/health')
    ? Promise.resolve({ ok: true, json: async () => ({ ok: true, version: 'test' }) })
    : new Promise(resolve => { completarExportacion = resolve; });
  const window = { addEventListener: (tipo, fn) => { eventos[tipo] = fn; } };
  class MutationObserver { observe() {} }
  vm.runInNewContext(codigo, { document, window, fetch, MutationObserver, setTimeout, clearTimeout });
  await new Promise(resolve => setImmediate(resolve));
  const exportando = botonEventos.click();
  await new Promise(resolve => setImmediate(resolve));
  eventos.message({ source: marco.contentWindow, data: { tipo: 'taller-bisagra-actualizada' } });
  completarExportacion({ ok: true, json: async () => ({ label: 'Bisagra', artifacts: [{ name: 'pieza', dimensionsMm: [10, 10, 10] }] }) });
  await exportando;
  assert.equal(enlaces.children.length, 0);
  assert.match(estado.textContent, /cambió durante la exportación/);
});

test('el STL OpenSCAD de placa incluye los resaltes de ambas versiones de bisagra', () => {
  const codigo=fs.readFileSync(path.join(__dirname,'..','openscad-local-server.cjs'),'utf8');
  const inicio=codigo.indexOf('function finite('), fin=codigo.indexOf('\nfunction findOpenSCAD()',inicio);
  assert.ok(inicio>=0&&fin>inicio);
  const construir=vm.runInNewContext(codigo.slice(inicio,fin)+'\nMODELS["placa-p00-p"].build');
  for(const archivo of ['../bisagra-p00.js','../bisagra-interior-p00.js']){
    const bisagra=require(archivo);
    for(const rol of ['base','lateral']){
      const asiento=bisagra.asiento(rol,60);
      const p={ancho:120,fondo:80,espesor:5,taladros:[],encajes:{},
        resaltes:[{x:30,y:30,d:8,altura:3,piloto:3}],resaltesBisagra:asiento.resaltes,
        recortesBisagra:asiento.recorte?[asiento.recorte]:[]};
      const salida=construir(p)[0].params;
      assert.equal(salida.resaltes.length,1+asiento.resaltes.length);
      assert.deepEqual(JSON.parse(JSON.stringify(salida.resaltes.slice(1))),asiento.resaltes.map(b=>[b.x,b.y,b.d,b.altura,b.piloto]));
      assert.equal(salida.recortes_bisagra.length,asiento.recorte?1:0);
    }
  }
  assert.throws(()=>construir({resaltesBisagra:{}}),/Lista de resaltes inválida/);
  const integrada=construir({ancho:120,fondo:80,espesor:5,bisagrasIntegradas:[
    {lado:'inferior',rol:'positivo',centro:60},{lado:'derecho',rol:'negativo',centro:40}
  ]})[0].params;
  assert.deepEqual(JSON.parse(JSON.stringify(integrada.bisagras_integradas)),[[0,1,60],[1,2,40]]);
  assert.throws(()=>construir({ancho:120,fondo:80,espesor:5,bisagrasIntegradas:[{lado:'inferior',rol:'positivo',centro:60},{lado:'inferior',rol:'negativo',centro:60}]}),/Borde duplicado/);
  assert.throws(()=>construir({ancho:120,fondo:80,espesor:4,bisagrasIntegradas:[{lado:'inferior',rol:'positivo',centro:60}]}),/5 mm/);
});
