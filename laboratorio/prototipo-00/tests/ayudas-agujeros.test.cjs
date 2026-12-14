'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const ayudas = require('../ayudas-agujeros.js');
const modelo = require('../modelo-p00-p.js');

test('ajusta coordenadas sin alterar la colocación si la rejilla no es válida', () => {
  assert.deepEqual(ayudas.ajustar({ x: 14.9, y: 25.1 }, 10), { x: 10, y: 30 });
  assert.throws(() => ayudas.ajustar({ x: 1, y: 1 }, 0), /separación/);
});

test('genera filas y matrices limitadas y rechaza parámetros inválidos', () => {
  assert.deepEqual(ayudas.generar({ x: 10, y: 20, columnas: 2, filas: 2, pasoX: 5, pasoY: 10 }), [
    { x: 10, y: 20 }, { x: 15, y: 20 }, { x: 10, y: 30 }, { x: 15, y: 30 }
  ]);
  assert.throws(() => ayudas.generar({ x: 0, y: 0, columnas: 11, filas: 10, pasoX: 1, pasoY: 1 }), /máximo/);
  assert.throws(() => ayudas.generar({ x: 0, y: 0, columnas: 2, filas: 1, pasoX: 0, pasoY: 0 }), /separaciones/);
});

test('sugiere centro, esquinas y alineación con coordenadas de la pieza', () => {
  assert.deepEqual(ayudas.sugerir('centro', 100, 80, 10, []), { x: 50, y: 40 });
  assert.deepEqual(ayudas.sugerir('esquina-superior-derecha', 100, 80, 10, []), { x: 90, y: 70 });
  assert.deepEqual(ayudas.sugerir('alineado', 100, 80, 10, [{ x: 32, y: 18 }]), { x: 32, y: 18 });
  assert.throws(() => ayudas.sugerir('alineado', 100, 80, 10, []), /Añade/);
  assert.throws(() => ayudas.sugerir('centro', 100, 80, 40, []), /margen/);
});

test('advierte sobre márgenes y agujeros próximos sin eliminar posiciones', () => {
  const puntos = [{ x: 5, y: 30 }, { x: 12, y: 30 }];
  const resultado = ayudas.avisos(puntos, [], 100, 80, 4, 5);
  assert.equal(resultado.length, 2);
  assert.equal(puntos.length, 2);
});

test('la propuesta se confirma de forma atómica y se vuelve a validar', () => {
  class Elemento {
    constructor() { this.children = []; this.listeners = {}; this.value = ''; this.disabled = false; this.checked = false; }
    setAttribute() {}
    append(...nodos) { this.children.push(...nodos); }
    replaceChildren(...nodos) { this.children = [...nodos]; }
    addEventListener(tipo, fn) { (this.listeners[tipo] ||= []).push(fn); }
    disparar(tipo) { for (const fn of this.listeners[tipo] || []) fn(); }
    get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); }
    set innerHTML(html) {
      this.campos = {};
      for (const match of html.matchAll(/<(input|select|button|svg|p)\b([^>]*data-ayuda="([^"]+)"[^>]*)>/g)) {
        const nodo = new Elemento(), atributos = match[2], nombre = match[3];
        nodo.value = /value="([^"]*)"/.exec(atributos)?.[1] || '';
        if (nombre === 'sugerencia') nodo.value = 'centro';
        this.campos[nombre] = nodo;
      }
    }
    querySelector(selector) { return this.campos[/data-ayuda="([^"]+)"/.exec(selector)[1]]; }
    querySelectorAll() { return Object.values(this.campos); }
  }
  const anterior = global.document;
  global.document = { createElement: () => new Elemento(), createElementNS: () => new Elemento() };
  try {
    const destino = new Elemento(), p = { ancho: 100, fondo: 80, espesor: 5, taladros: [] };
    const editor = ayudas.crear({
      contenedor: destino, leer: () => p, plantilla: () => ({ diametro: 5, tipo: 'liso' }),
      validar: (pieza, nuevos) => modelo.validar({ ...pieza, taladros: pieza.taladros.concat(nuevos) }),
      aplicar: nuevos => p.taladros.push(...nuevos)
    });
    const panel = destino.children[0], campos = panel.campos;
    assert.equal(panel.open, false);
    campos.columnas.value = '2'; campos.pasoX.value = '20';
    panel.disparar('input');
    assert.equal(p.taladros.length, 0);
    campos.aplicar.disparar('click');
    assert.deepEqual(p.taladros.map(({ x, y }) => ({ x, y })), [{ x: 20, y: 20 }, { x: 40, y: 20 }]);
    campos.x.value = '90'; campos.columnas.value = '2';
    campos.aplicar.disparar('click');
    assert.equal(p.taladros.length, 2);
    assert.match(campos.estado.textContent, /No se puede añadir/);
    assert.deepEqual(editor.ajustar({ x: 12, y: 18 }), { x: 12, y: 18 });
    campos.ajuste.checked = true;
    assert.deepEqual(editor.ajustar({ x: 12, y: 18 }), { x: 10, y: 20 });
  } finally { global.document = anterior; }
});
