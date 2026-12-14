(function (root) {
  'use strict';

  const maximo = 100;
  const redondear = n => Math.round(n * 1000) / 1000;

  function ajustar(punto, paso) {
    if (!Number.isFinite(paso) || paso <= 0) throw Error('La separación de la rejilla debe ser mayor que cero.');
    if (![punto.x, punto.y].every(Number.isFinite)) throw Error('Las coordenadas no son válidas.');
    return { x: redondear(Math.round(punto.x / paso) * paso), y: redondear(Math.round(punto.y / paso) * paso) };
  }

  function generar({ x, y, columnas, filas, pasoX, pasoY }) {
    if (![x, y, pasoX, pasoY].every(Number.isFinite) ||
        !Number.isInteger(columnas) || !Number.isInteger(filas) ||
        columnas < 1 || filas < 1 || columnas * filas > maximo ||
        (columnas > 1 && pasoX <= 0) || (filas > 1 && pasoY <= 0))
      throw Error(`Revisa el origen, las separaciones y la cantidad (máximo ${maximo} agujeros).`);
    const puntos = Array.from({ length: filas * columnas }, (_, i) => ({
      x: redondear(x + (i % columnas) * pasoX),
      y: redondear(y + Math.floor(i / columnas) * pasoY)
    }));
    if (puntos.some(p => !Number.isFinite(p.x) || !Number.isFinite(p.y)))
      throw Error('Las coordenadas del patrón son demasiado grandes.');
    return puntos;
  }

  function sugerir(tipo, ancho, fondo, margen, existentes) {
    if (![ancho, fondo, margen].every(Number.isFinite) || ancho <= 0 || fondo <= 0 || margen < 0 ||
        margen * 2 >= ancho || margen * 2 >= fondo)
      throw Error('Revisa las dimensiones y el margen de las sugerencias.');
    if (tipo === 'centro') return { x: ancho / 2, y: fondo / 2 };
    if (tipo === 'esquina') return { x: margen, y: margen };
    if (tipo === 'esquina-derecha') return { x: ancho - margen, y: margen };
    if (tipo === 'esquina-superior-izquierda') return { x: margen, y: fondo - margen };
    if (tipo === 'esquina-superior-derecha') return { x: ancho - margen, y: fondo - margen };
    if (tipo === 'alineado') {
      const primero = existentes.find(h => Number.isFinite(h.x) && Number.isFinite(h.y));
      if (!primero) throw Error('Añade un agujero antes de usar la alineación.');
      return { x: primero.x, y: primero.y };
    }
    throw Error('Posición sugerida desconocida.');
  }

  function avisos(puntos, existentes, ancho, fondo, diametro, margen) {
    const todos = existentes.slice(), mensajes = new Set();
    for (const p of puntos) {
      const radio = diametro / 2;
      if (Math.min(p.x - radio, ancho - p.x - radio, p.y - radio, fondo - p.y - radio) < margen)
        mensajes.add(`Algún agujero deja menos de ${margen} mm hasta un borde.`);
      if (todos.some(h => Number.isFinite(h.x) && Number.isFinite(h.y) && Number.isFinite(h.diametro) &&
          Math.hypot(p.x - h.x, p.y - h.y) - (diametro + h.diametro) / 2 < margen))
        mensajes.add(`Algún agujero deja menos de ${margen} mm respecto a otro.`);
      todos.push({ ...p, diametro });
    }
    return [...mensajes];
  }

  function crear({ contenedor, leer, plantilla, validar, aplicar, inicial = {} }) {
    const panel = document.createElement('details');
    panel.className = 'ayudas-agujeros';
    panel.open = false;
    panel.innerHTML = `<summary>Ayudas de colocación</summary>
      <div class="ayudas-agujeros__cuerpo">
      <div class="ayudas-agujeros__grupo">
        <h4>Rejilla</h4>
        <div class="ayudas-agujeros__opciones">
          <label><input type="checkbox" data-ayuda="rejilla"> Mostrar rejilla en la vista previa</label>
          <label><input type="checkbox" data-ayuda="ajuste"> Ajustar los clics a la rejilla</label>
        </div>
        <div class="ayudas-agujeros__campos">
          <label>Separación de rejilla (mm) <input type="number" data-ayuda="paso" value="10" min="0.1" step="0.1"></label>
        </div>
      </div>
      <div class="ayudas-agujeros__grupo">
        <h4>Posiciones sugeridas</h4>
        <div class="ayudas-agujeros__campos">
          <label>Posición <select data-ayuda="sugerencia">
            <option value="centro">Centro</option><option value="esquina">Esquina inferior izquierda</option>
            <option value="esquina-derecha">Esquina inferior derecha</option>
            <option value="esquina-superior-izquierda">Esquina superior izquierda</option>
            <option value="esquina-superior-derecha">Esquina superior derecha</option>
            <option value="alineado">Igualar X/Y al primer agujero</option></select></label>
          <label>Margen de referencia (mm) <input type="number" data-ayuda="margen" value="10" min="0" step="0.5"></label>
        </div>
        <button type="button" data-ayuda="sugerir">Usar posición</button>
      </div>
      <div class="ayudas-agujeros__grupo">
        <h4>Patrón</h4>
        <div class="ayudas-agujeros__campos">
        <label>Origen X (mm) <input type="number" data-ayuda="x" value="20" step="0.1"></label>
        <label>Origen Y (mm) <input type="number" data-ayuda="y" value="20" step="0.1"></label>
        <label>Columnas <input type="number" data-ayuda="columnas" value="1" min="1" max="100" step="1"></label>
        <label>Filas <input type="number" data-ayuda="filas" value="1" min="1" max="100" step="1"></label>
        <label>Separación X (mm) <input type="number" data-ayuda="pasoX" value="20" min="0" step="0.1"></label>
        <label>Separación Y (mm) <input type="number" data-ayuda="pasoY" value="20" min="0" step="0.1"></label>
        </div>
      </div>
      <p class="ayudas-agujeros__nota">La vista previa no modifica la pieza. Las distancias son orientativas; revisa paredes y laminado.</p>
      <svg data-ayuda="vista" viewBox="0 0 360 220" role="img" aria-label="Vista previa del patrón de agujeros"></svg>
      <p data-ayuda="estado" role="status" aria-live="polite"></p>
      <button type="button" data-ayuda="aplicar">Añadir patrón</button>
      </div>`;
    contenedor.append(panel);
    panel.querySelectorAll('input, select').forEach(control => control.setAttribute('form', 'ayudas-agujeros-sin-formulario'));
    const campo = nombre => panel.querySelector(`[data-ayuda="${nombre}"]`);
    for (const [nombre, valor] of Object.entries(inicial)) campo(nombre).value = String(valor);
    const numero = nombre => campo(nombre).valueAsNumber;
    const vista = campo('vista'), estado = campo('estado');
    const leerPatron = () => generar(Object.fromEntries(['x', 'y', 'columnas', 'filas', 'pasoX', 'pasoY'].map(k => [k, numero(k)])));
    function actualizar() {
      vista.replaceChildren();
      campo('aplicar').disabled = true;
      try {
        const p = leer(), puntos = leerPatron(), h = plantilla(), margen = numero('margen'), paso = numero('paso');
        if (![p.ancho, p.fondo, h.diametro, margen, paso].every(Number.isFinite) ||
            p.ancho <= 0 || p.fondo <= 0 || h.diametro <= 0 || margen < 0 || paso <= 0)
          throw Error('Revisa las dimensiones, el diámetro, la rejilla y el margen.');
        const errores = validar(p, puntos.map(punto => ({ ...h, ...punto })));
        const advertencias = avisos(puntos, p.taladros, p.ancho, p.fondo, h.diametro, margen);
        const ns = 'http://www.w3.org/2000/svg', e = Math.min(320 / p.ancho, 180 / p.fondo);
        const x = (360 - p.ancho * e) / 2, y = (220 - p.fondo * e) / 2;
        const el = (nombre, atributos) => {
          const nodo = document.createElementNS(ns, nombre);
          Object.entries(atributos).forEach(([k, v]) => nodo.setAttribute(k, v));
          vista.append(nodo);
        };
        el('rect', { x, y, width: p.ancho * e, height: p.fondo * e, fill: '#c6deea', stroke: '#324659' });
        if (campo('rejilla').checked) {
          if (p.ancho / paso + p.fondo / paso <= 200) {
            for (let i = 1; i * paso < p.ancho; i++) el('line', { x1: x + i * paso * e, x2: x + i * paso * e, y1: y, y2: y + p.fondo * e, stroke: '#9ab4c1' });
            for (let i = 1; i * paso < p.fondo; i++) el('line', { x1: x, x2: x + p.ancho * e, y1: y + i * paso * e, y2: y + i * paso * e, stroke: '#9ab4c1' });
          } else advertencias.push('La rejilla es demasiado densa para dibujarla; aumenta su separación.');
        }
        p.taladros.forEach(t => {
          if ([t.x, t.y, t.diametro].every(Number.isFinite))
            el('circle', { cx: x + t.x * e, cy: y + (p.fondo - t.y) * e, r: t.diametro * e / 2, fill: '#182334' });
        });
        puntos.forEach(t => el('circle', { cx: x + t.x * e, cy: y + (p.fondo - t.y) * e, r: Math.max(2, h.diametro * e / 2), fill: '#df8041', stroke: '#702d0b' }));
        estado.textContent = errores.length ? `No se puede añadir: ${errores.join(' ')}` : `${puntos.length} agujero(s) propuesto(s). ${advertencias.join(' ')}`;
        campo('aplicar').disabled = errores.length > 0;
        return { puntos, p, h };
      } catch (error) {
        estado.textContent = error.message;
        return null;
      }
    }
    panel.addEventListener('input', actualizar);
    panel.addEventListener('change', actualizar);
    campo('sugerir').addEventListener('click', () => {
      try {
        const p = leer(), punto = sugerir(campo('sugerencia').value, p.ancho, p.fondo, numero('margen'), p.taladros);
        campo('x').value = redondear(punto.x); campo('y').value = redondear(punto.y);
        actualizar();
      } catch (error) { estado.textContent = error.message; }
    });
    campo('aplicar').addEventListener('click', () => {
      const propuesta = actualizar();
      if (!propuesta || campo('aplicar').disabled) return;
      aplicar(propuesta.puntos.map(punto => ({ ...propuesta.h, ...punto })));
      actualizar();
    });
    actualizar();
    return Object.freeze({
      actualizar,
      ajustar: punto => campo('ajuste').checked ? ajustar(punto, numero('paso')) : punto
    });
  }

  const api = { ajustar, generar, sugerir, avisos, crear };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ayudasAgujeros = api;
})(typeof window !== 'undefined' ? window : globalThis);
