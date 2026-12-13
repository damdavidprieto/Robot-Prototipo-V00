'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const codigo = fs.readFileSync(path.join(__dirname, '..', 'deslizadores-dimensiones.js'), 'utf8');

function editor(definiciones) {
  class Evento {
    constructor(tipo, opciones = {}) { this.type = tipo; this.bubbles = opciones.bubbles; }
    stopPropagation() { this.detener = true; }
  }
  class Elemento {
    constructor() { this.listeners = {}; this.children = []; this.attributes = {}; this.value = ''; this.disabled = false; }
    addEventListener(tipo, fn) { (this.listeners[tipo] ||= []).push(fn); }
    dispatchEvent(evento) {
      for (const fn of this.listeners[evento.type] || []) fn(evento);
      if (evento.bubbles && !evento.detener && this.parent) this.parent.dispatchEvent(evento);
    }
    append(elemento) { elemento.parent = this; this.children.push(elemento); }
    setAttribute(nombre, valor) { this.attributes[nombre] = valor; }
    closest(selector) { return selector === 'label' ? this.parent : null; }
    matches(selector) { return selector === ':disabled' && this.disabled; }
    get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); }
  }
  const campos = {};
  const formulario = new Elemento();
  for (const [id, min, max, step, valor] of definiciones) {
    const label = new Elemento();
    label.firstChild = { textContent: `${id} (mm)` };
    formulario.append(label);
    const input = new Elemento();
    Object.assign(input, { min, max, step, value: valor });
    label.append(input);
    campos[id] = input;
  }
  const ventana = new Elemento();
  const documento = {
    head: new Elemento(),
    getElementById: id => campos[id] || null,
    createElement: () => new Elemento()
  };
  vm.runInNewContext(codigo, { document: documento, window: ventana, Event: Evento });
  return { campos, ventana, formulario, Evento, rango: id => campos[id].parent.children[1] };
}

test('placa: deslizador y campo sincronizados, incluso al cargar cotas mayores', () => {
  const e = editor([['ancho', '0.01', '', 'any', '120'], ['fondo', '0.01', '', 'any', '80'], ['espesor', '0.01', '', 'any', '5']]);
  const rango = e.rango('ancho');
  let cambios = 0;
  e.formulario.addEventListener('input', () => cambios++);
  rango.value = '145.26';
  rango.dispatchEvent(new e.Evento('input', { bubbles: true }));
  assert.equal(e.campos.ancho.value, '145.3');
  assert.equal(cambios, 1);
  e.campos.ancho.value = '400.125';
  e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
  assert.equal(rango.value, '400.125');
  assert.equal(rango.max, '400.125');
  e.campos.ancho.value = '100';
  e.campos.ancho.dispatchEvent(new e.Evento('input', { bubbles: true }));
  assert.equal(rango.value, '100');
  assert.equal(rango.max, '400.125');
});

test('listón: respeta límites y bloquea deslizadores al seleccionar un preset', () => {
  const e = editor([['largo', '30', '500', '1', '120'], ['ancho', '8', '80', '1', '20'], ['alto', '8', '80', '1', '20']]);
  const rango = e.rango('largo');
  assert.equal(rango.min, '30');
  assert.equal(rango.max, '500');
  rango.value = '140.6';
  rango.dispatchEvent(new e.Evento('input', { bubbles: true }));
  assert.equal(e.campos.largo.value, '141');
  e.campos.largo.value = '250';
  e.campos.largo.disabled = true;
  e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
  assert.equal(rango.value, '250');
  assert.equal(rango.disabled, true);
  e.campos.largo.disabled = false;
  e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
  assert.equal(rango.disabled, false);
});
