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
    getAttribute(nombre) { return this.attributes[nombre]; }
    closest(selector) { return selector === 'label' ? this.parent : null; }
    matches(selector) { return selector === ':disabled' && this.disabled; }
    get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); }
  }
  const campos = {};
  const formulario = new Elemento();
  for (const [id, min, max, step, valor, descripcion] of definiciones) {
    const label = new Elemento();
    label.firstChild = { textContent: `${id} (mm)` };
    formulario.append(label);
    const input = new Elemento();
    Object.assign(input, { id, min, max, step, value: valor });
    input.setAttribute('data-dimension-max', max || (id.startsWith('centro-bisagra-') ? 246 : ({ ancho: 246, fondo: 246, espesor: 256, 'separacion-encajes': 250 })[id]));
    if (descripcion) input.setAttribute('aria-describedby', descripcion);
    label.append(input);
    campos[id] = input;
  }
  const ventana = new Elemento();
  const documento = {
    head: new Elemento(),
    getElementById: id => campos[id] || null,
    querySelectorAll: () => Object.values(campos),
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

test('holgura: sincroniza el deslizador por pasos y respeta el bloqueo del preset', () => {
  const e = editor([['holgura-encaje', '0', '1', '0.05', '0.2', 'ayuda-holgura-encaje']]);
  const rango = e.rango('holgura-encaje'), numero = e.campos['holgura-encaje'];
  let cambios = 0;
  e.formulario.addEventListener('input', () => cambios++);
  assert.equal(rango.getAttribute('aria-describedby'), 'ayuda-holgura-encaje');
  rango.value = '0.64';
  rango.dispatchEvent(new e.Evento('input', { bubbles: true }));
  assert.equal(numero.value, '0.65');
  assert.equal(cambios, 1);
  numero.value = '0.3';
  numero.dispatchEvent(new e.Evento('input', { bubbles: true }));
  assert.equal(rango.value, '0.3');
  numero.disabled = true;
  e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
  assert.equal(rango.disabled, true);
});

test('separación de encajes: sincroniza número y deslizador y conserva la ayuda', () => {
  const e = editor([['separacion-encajes', '25', '', 'any', '100', 'ayuda-separacion-encajes']]);
  const numero=e.campos['separacion-encajes'], rango=e.rango('separacion-encajes');
  rango.value='62.36';
  rango.dispatchEvent(new e.Evento('input', {bubbles:true}));
  assert.equal(numero.value,'62.4');
  numero.value='75';
  numero.dispatchEvent(new e.Evento('input', {bubbles:true}));
  assert.equal(rango.value,'75');
  assert.equal(rango.getAttribute('aria-describedby'),'ayuda-separacion-encajes');
  numero.disabled=true;
  e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
  assert.equal(rango.disabled,true);
});

test('cada centro de bisagra tiene deslizador sincronizado y respeta el bloqueo', () => {
  const lados=['inferior','derecho','superior','izquierdo'];
  const html=fs.readFileSync(path.join(__dirname,'..','taller-p00-p.html'),'utf8');
  const e=editor(lados.map(lado=>[`centro-bisagra-${lado}`,'','','0.25','60']));
  for(const lado of lados){
    const id=`centro-bisagra-${lado}`,numero=e.campos[id],rango=e.rango(id);
    assert.match(html,new RegExp(`<label class="campo-dimension">[^<]*<input id="${id}"[^>]*data-dimension-max="246"[^>]*disabled`));
    numero.min='10.75';numero.max='109.25';
    e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
    assert.equal(rango.min,'10.75');
    assert.equal(rango.max,'109.25');
    rango.value='62.4';
    rango.dispatchEvent(new e.Evento('input',{bubbles:true}));
    assert.equal(numero.value,'62.5');
    numero.value='75';
    numero.dispatchEvent(new e.Evento('input',{bubbles:true}));
    assert.equal(rango.value,'75');
    numero.disabled=true;
    e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
    assert.equal(rango.disabled,true);
    numero.disabled=false;
    e.ventana.dispatchEvent(new e.Evento('taller-editor-actualizado'));
    assert.equal(rango.disabled,false);
  }
  assert.match(html,/role="tooltip"[^>]*>Positivo: dos nudillos; negativo: uno central/);
  assert.doesNotMatch(html,/La bisagra integrada forma los nudillos en la placa/);
});

test('la holgura ensancha el canal por ambos lados sin alterar la lengüeta', () => {
  const uniones = require('../uniones-p00-p.js');
  const base = { ancho: 120, fondo: 80, espesor: 5, taladros: [], encajes: { inferior: 'canal', superior: 'lengueta' } };
  const perfiles = holguraEncajeMm => uniones.perfiles({ ...base, holguraEncajeMm });
  const ancho = perfil => Math.abs(perfil.perfil[1][0] - perfil.perfil[2][0]);
  const sin = perfiles(0), con = perfiles(0.2);
  assert.ok(Math.abs((ancho(con.find(p => p.lado === 'inferior')) - ancho(sin.find(p => p.lado === 'inferior'))) - 0.4) < 1e-9);
  assert.equal(ancho(con.find(p => p.lado === 'superior')), ancho(sin.find(p => p.lado === 'superior')));
  const legado = uniones.perfiles(base);
  assert.equal(ancho(legado.find(p => p.lado === 'inferior')), ancho(con.find(p => p.lado === 'inferior')));
});

test('la placa nueva comienza con holgura nominal cero', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'taller-p00-p.html'), 'utf8');
  assert.match(html, /id="holgura-encaje"[^>]*value="0"/);
});

test('la placa no duplica preparación de impresión dentro del editor', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'taller-p00-p.html'), 'utf8');
  assert.doesNotMatch(html, /id="preparar-impresion"|id="margen"|Preparar STL de placa entera/);
  const padre = fs.readFileSync(path.join(__dirname, '..', 'taller-3d.html'), 'utf8');
  assert.match(padre, /id="panel-fabricacion"|Preparar fabricación/);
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
