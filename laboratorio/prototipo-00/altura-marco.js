/* Comportamiento común de las vistas del taller, dentro o fuera del marco.
 * - Marco: comunica su altura al taller (modo apilado) y atiende el cambio de modo (fijo/apilado).
 * - Cámara: marca la vista activa en #camaras sin tocar el código de cada visor. */
(() => {
  'use strict';
  const raiz = document.documentElement;
  const integrado = window.parent !== window && new URLSearchParams(location.search).has('integrado');

  /* Vista activa en la barra de cámara. Al arrastrar el lienzo la cámara deja de ser una vista canónica. */
  const VISTAS = new Set(['general', '3d', 'superior', 'frontal', 'lateral']);
  function iniciarCamara() {
    const grupo = document.getElementById('camaras');
    if (!grupo) return;
    const botones = [...grupo.querySelectorAll('button')];
    /* Las vistas nuevas usan data-vista; la composición anterior conserva data-camara. */
    const esVista = boton => VISTAS.has(boton.dataset.vista || boton.dataset.camara);
    const vistas = botones.filter(esVista);
    const marcar = activo => vistas.forEach(boton => boton.setAttribute('aria-pressed', String(boton === activo)));
    marcar(vistas[0]);
    grupo.addEventListener('click', evento => {
      const boton = evento.target.closest('button');
      if (!boton || !grupo.contains(boton)) return;
      if (esVista(boton)) marcar(boton);
      else if (boton.textContent.trim() === 'Centrar') marcar(vistas[0]);
    });
    const escenario = document.getElementById('vista');
    if (escenario) escenario.addEventListener('pointerdown', () => marcar(null), true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarCamara);
  else iniciarCamara();

  if (!integrado) return;

  let anterior = 0;
  const alturaFijaMovil = () => document.body?.classList.contains('altura-fija-movil') &&
    window.matchMedia('(max-width: 760px)').matches;
  function comunicar() {
    const cuerpo = document.body;
    // Las composiciones ocupan el viewport y desplazan sus columnas. Su altura depende del marco:
    // reenviarla al padre (que añade margen) haría crecer el marco en cada ResizeObserver.
    if (!cuerpo || raiz.classList.contains('taller-fijo') || raiz.classList.contains('composicion-pantalla') || alturaFijaMovil()) return;
    const altura = Math.ceil(Math.max(cuerpo.scrollHeight, cuerpo.getBoundingClientRect().height));
    if (altura > 0 && altura !== anterior) {
      anterior = altura;
      window.parent.postMessage({ tipo: 'taller-altura', altura }, '*');
    }
  }
  /* El taller indica si el marco ocupa un alto fijo (escritorio) o crece con su contenido (estrecho). */
  window.addEventListener('message', evento => {
    if (evento.source !== window.parent || !evento.data || evento.data.tipo !== 'taller-modo') return;
    raiz.classList.toggle('taller-fijo', Boolean(evento.data.fijo));
    anterior = 0;
    window.dispatchEvent(new Event('resize'));
    comunicar();
  });
  window.addEventListener('load', () => {
    comunicar();
    if (window.ResizeObserver) {
      const observador = new ResizeObserver(comunicar);
      observador.observe(document.body);
      const principal = document.querySelector('main');
      if (principal) observador.observe(principal);
    }
  });
  window.addEventListener('resize', comunicar);
})();
