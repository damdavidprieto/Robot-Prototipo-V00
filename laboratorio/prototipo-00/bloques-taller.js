/* Bloques desplegables comunes del Taller 3D («Dimensiones» y similares).
 * Los usan los editores integrados (placa, listones, escuadra) y la carcasa del Taller para las demás piezas.
 * Cerrados muestran un resumen en la cabecera; abiertos, sus datos. Se abren por defecto la primera vez y se recuerda
 * la elección de cada bloque en este navegador (opcional: sin almacenamiento el bloque simplemente se abre). */
(function (root) {
  'use strict';
  const CLAVE = 'robot-taller-bloques-v1';
  const leer = () => { try { const d = JSON.parse(localStorage.getItem(CLAVE) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (_) { return {}; } };
  const guardar = (clave, abierto) => { try { const d = leer(); d[clave] = abierto; localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (_) { /* preferencia opcional */ } };

  // Restaura el estado recordado y lo guarda al plegar o desplegar.
  function preparar(bloque, clave) {
    const guardado = leer()[clave];
    if (typeof guardado === 'boolean') bloque.open = guardado;
    bloque.addEventListener('toggle', () => guardar(clave, bloque.open));
    return bloque;
  }
  function resumen(bloque, texto) {
    const destino = typeof bloque === 'string' ? document.getElementById(bloque) : bloque;
    const nodo = destino?.querySelector(':scope > summary .resumen-bloque');
    if (nodo && nodo.textContent !== (texto || '')) nodo.textContent = texto || '';
  }
  // Construye un bloque: summary con título (encabezado) y resumen, y cuerpo con el contenido dado.
  function crear({ id, titulo, resumen: textoResumen, nivel = 3, clave, abierto = true, contenido = [] }) {
    const bloque = document.createElement('details');
    bloque.className = 'bloque-desplegable'; if (id) bloque.id = id; bloque.open = abierto;
    const sum = document.createElement('summary');
    const encabezado = document.createElement('h' + nivel); encabezado.className = 'titulo-bloque'; encabezado.textContent = titulo;
    const res = document.createElement('span'); res.className = 'resumen-bloque'; res.textContent = textoResumen || '';
    sum.append(encabezado, res);
    const cuerpo = document.createElement('div'); cuerpo.className = 'bloque-cuerpo'; cuerpo.append(...[].concat(contenido));
    bloque.append(sum, cuerpo);
    if (clave) preparar(bloque, clave);
    return bloque;
  }
  // «Ancho<strong>40 mm</strong>» → «Ancho 40 mm · …»: resumen a partir de las tarjetas de medidas de un visor.
  function resumenDeMedidas(contenedor) {
    return [...contenedor.querySelectorAll(':scope > div')].map(div => `${div.firstChild?.textContent?.trim() || ''} ${div.querySelector('strong')?.textContent || ''}`.trim()).filter(Boolean).join(' · ');
  }
  // Abre los bloques plegados que contienen el destino (índice «Ir a sección» y enlaces directos con #).
  function abrirDestino(destino) {
    if (!destino) return;
    if (destino.tagName === 'DETAILS') destino.open = true;
    for (let d = destino.parentElement?.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true;
  }
  function porHash() { const id = decodeURIComponent(location.hash.slice(1)); if (id) abrirDestino(document.getElementById(id)); }
  document.addEventListener('click', evento => {
    const enlace = evento.target.closest?.('a[href^="#"]');
    if (!enlace || !enlace.closest('.atajos-taller')) return;
    const id = decodeURIComponent(enlace.getAttribute('href').slice(1));
    abrirDestino(document.getElementById(id));
  });
  window.addEventListener('hashchange', porHash);
  document.addEventListener('DOMContentLoaded', porHash);

  root.bloquesTaller = Object.freeze({ preparar, resumen, crear, resumenDeMedidas, abrirDestino });
})(window);
