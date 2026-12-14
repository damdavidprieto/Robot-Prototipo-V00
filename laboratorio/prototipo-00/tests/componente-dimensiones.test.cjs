'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raiz = path.join(__dirname, '..');
const componente = fs.readFileSync(path.join(raiz, 'componente-dimensiones.js'), 'utf8');
const deslizadores = fs.readFileSync(path.join(raiz, 'deslizadores-dimensiones.js'), 'utf8');

function montar(tipo) {
  class Evento {
    constructor(type, opciones = {}) { this.type = type; this.bubbles = opciones.bubbles; this.detail = opciones.detail; }
    stopPropagation() { this.detenido = true; }
  }
  class Elemento {
    constructor(tag) {
      this.tagName = tag;
      this.children = [];
      this.attributes = {};
      this.listeners = {};
      this.dataset = {};
      this.value = '';
      this.disabled = false;
    }
    setAttribute(nombre, valor) {
      this.attributes[nombre] = String(valor);
      if (['id', 'min', 'max', 'step', 'value', 'type'].includes(nombre)) this[nombre] = String(valor);
    }
    getAttribute(nombre) { return this.attributes[nombre] ?? null; }
    set textContent(texto) { this.firstChild = { textContent: texto }; }
    get textContent() { return this.firstChild?.textContent || ''; }
    set value(valor) { this._value = String(valor); }
    get value() { return this._value; }
    get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); }
    append(...nodos) { for (const nodo of nodos) { nodo.parent = this; this.children.push(nodo); } }
    replaceChildren(...nodos) { this.children = []; this.append(...nodos); }
    replaceWith(nodo) {
      const indice = this.parent.children.indexOf(this);
      this.parent.children[indice] = nodo;
      nodo.parent = this.parent;
    }
    closest(selector) { return selector === 'label' ? this.parent : null; }
    matches(selector) { return selector === ':disabled' && this.disabled; }
    querySelector(selector) {
      if (selector === '.bloque-cuerpo') return this.children.find(nodo => nodo.getAttribute('class') === 'bloque-cuerpo') || null;
      return null;
    }
    addEventListener(tipo, fn) { (this.listeners[tipo] ||= []).push(fn); }
    dispatchEvent(evento) {
      for (const fn of this.listeners[evento.type] || []) fn(evento);
      if (evento.bubbles && !evento.detenido && this.parent) this.parent.dispatchEvent(evento);
    }
  }
  const raizDom = new Elemento('root');
  const ubicacion = new Elemento('div');
  ubicacion.dataset.componenteDimensiones = tipo;
  raizDom.append(ubicacion);
  const nodos = () => {
    const resultado = [];
    function recorrer(nodo) { resultado.push(nodo); nodo.children.forEach(recorrer); }
    recorrer(raizDom);
    return resultado;
  };
  const document = {
    head: new Elemento('head'),
    createElement: tag => new Elemento(tag),
    createElementNS: (_, tag) => new Elemento(tag),
    getElementById: id => nodos().find(nodo => nodo.id === id) || null,
    querySelectorAll: selector => {
      if (selector === '[data-componente-dimensiones]') return [ubicacion];
      if (selector === 'input[data-dimension-max]') {
        return nodos().filter(nodo => nodo.tagName === 'input' && nodo.getAttribute('data-dimension-max') !== null);
      }
      return [];
    }
  };
  const window = new Elemento('window');
  window.parent = { postMessage() {} };
  vm.runInNewContext(componente, { document });
  vm.runInNewContext(deslizadores, { document, window, Event: Evento });
  return { obtener: document.getElementById, nodos, raizDom, document, window, Evento };
}

for (const [tipo, campos, boton] of [
  ['placa', ['ancho', 'fondo', 'espesor'], 'dimensionar-placa-a1'],
  ['liston', ['largo', 'ancho', 'alto'], 'dimensionar-a1'],
  ['cajon', ['ancho', 'fondo', 'alto', 'grosor', 'pestaña'], 'dimensionar-cajon-a1'],
  ['escuadra', ['ancho', 'ala-suelo', 'ala-pared', 'espesor', 'separacion', 'distancia-interior'], 'dimensionar-escuadra-a1'],
  ['bisagra', ['escala-bisagra'], 'dimensionar-bisagra-a1']
]) {
  test(`${tipo}: crea la sección compartida y sincroniza sus campos`, () => {
    const editor = montar(tipo);
    assert.ok(editor.obtener('dimensiones'));
    assert.ok(editor.obtener('croquis'));
    assert.ok(editor.obtener('cotas'));
    assert.ok(editor.obtener('resumen-dimensiones'));
    assert.equal(editor.obtener(boton).textContent, 'Dimensionar al máximo de la A1');
    for (const id of campos) {
      const campo = editor.obtener(id);
      const rango = campo.parent.children.find(nodo => nodo.type === 'range');
      assert.ok(rango, `falta el deslizador de ${id}`);
      assert.equal(rango.value, campo.value);
      campo.value = campo.max || campo.getAttribute('data-dimension-max');
      editor.window.dispatchEvent(new editor.Evento('taller-editor-actualizado'));
      assert.equal(rango.value, campo.value);
      rango.value = campo.min;
      rango.dispatchEvent(new editor.Evento('input', { bubbles: true }));
      assert.equal(Number(campo.value), Number(campo.min));
    }
    if (tipo === 'liston') assert.ok(editor.obtener('preset-esqueleto'));
    if (tipo === 'placa') assert.equal(editor.obtener('ancho').required, true);
  });
}

test('escuadra: las dimensiones y la acción A1 funcionan sin visor 3D', () => {
  const editor = montar('escuadra');
  for (const [id, valor] of [
    ['seccion-taladros', ''], ['preparar-impresion', ''], ['salida', ''],
    ['diametro-paso', '5.5'], ['tipo-agujero', 'pasante'],
    ['descargar-escuadra', ''], ['vista', ''], ['estado', '']
  ]) {
    const nodo = editor.document.createElement('div');
    nodo.id = id;
    nodo.value = valor;
    editor.raizDom.append(nodo);
  }
  editor.window.bloquesTaller = { preparar() {}, resumen() {} };
  const codigo = fs.readFileSync(path.join(raiz, 'visor-escuadra.js'), 'utf8');
  vm.runInNewContext(codigo, { document: editor.document, window: editor.window, Event: editor.Evento });
  assert.match(editor.obtener('cotas').textContent, /X 40 × Y 40 × Z 40/);
  assert.match(editor.obtener('estado').textContent, /No se pudieron cargar/);
  editor.obtener('dimensionar-escuadra-a1').onclick();
  for (const id of ['ala-suelo', 'ala-pared']) {
    const campo = editor.obtener(id);
    assert.equal(campo.value, '246');
    assert.equal(campo.parent.children.find(nodo => nodo.type === 'range').value, '246');
  }
});

for (const tipo of ['bisagra', 'bisagra-interior']) {
  test(`${tipo}: escala, límite A1 y exportación permanecen sincronizados`, () => {
    const editor = montar('bisagra');
    editor.window.bloquesTaller = { preparar() {}, resumen() {} };
    editor.window.bisagraEscalada = require('../bisagra-escalada.js');
    editor.window.tallerImpresionA1 = { zonaReferenciaXYmm: 246, volumenNominalMm: { z: 256 } };
    const codigo = fs.readFileSync(path.join(raiz, 'editor-bisagra.js'), 'utf8');
    vm.runInNewContext(codigo, {
      document: editor.document, window: editor.window, Event: editor.Evento, CustomEvent: editor.Evento,
      URLSearchParams, location: { search: `?tipo=${tipo}` }
    });
    const campo = editor.obtener('escala-bisagra');
    campo.value = '200';
    campo.dispatchEvent(new editor.Evento('input'));
    assert.equal(editor.window.modeloTallerOpenSCAD().parametros.escala, 2);
    assert.match(editor.obtener('cotas').textContent, /Envolvente montada/);
    editor.obtener('dimensionar-bisagra-a1').dispatchEvent(new editor.Evento('click'));
    const factor = editor.window.modeloTallerOpenSCAD().parametros.escala;
    const medidas = editor.window.bisagraEscalada.envolvente(tipo).map(v => v * factor);
    assert.ok(medidas[0] <= 246 && medidas[1] <= 246 && medidas[2] <= 256);
    assert.ok(Math.max(medidas[0] / 246, medidas[1] / 246, medidas[2] / 256) > 0.999);
    campo.value = '';
    campo.dispatchEvent(new editor.Evento('input'));
    assert.throws(() => editor.window.modeloTallerOpenSCAD(), /escala/i);
  });
}

test('todos los editores cargan el componente antes de sus controles', () => {
  for (const [archivo, tipo, editor] of [
    ['taller-p00-p.html', 'placa', 'taller-p00-p.js'],
    ['taller-liston.html', 'liston', 'taller-liston.js'],
    ['taller-cajon.html', 'cajon', 'taller-cajon.js'],
    ['visor-escuadra.html', 'escuadra', 'visor-escuadra.js']
  ]) {
    const html = fs.readFileSync(path.join(raiz, archivo), 'utf8');
    assert.ok(html.includes(`data-componente-dimensiones="${tipo}"`));
    assert.ok(html.indexOf('componente-dimensiones.js') < html.indexOf(editor));
    assert.ok(html.indexOf('componente-dimensiones.js') < html.indexOf('deslizadores-dimensiones.js'));
  }
});
