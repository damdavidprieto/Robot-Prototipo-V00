(() => {
  'use strict';

  const enlaces = [...document.querySelectorAll('#piezas a, #probetas a')];
  const secciones = enlaces.map(enlace => document.querySelector(enlace.hash));
  const marcos = [...document.querySelectorAll('iframe[data-taller]')];

  // También funciona cuando el navegador aísla los archivos locales entre sí.
  window.addEventListener('message', evento => {
    const marco = marcos.find(item => item.contentWindow === evento.source);
    const altura = evento.data && evento.data.tipo === 'taller-altura' && evento.data.altura;
    if (!marco || !Number.isFinite(altura) || altura <= 0 || altura > 100000) return;
    marco.style.height = `${Math.ceil(altura) + 2}px`;
    marco.scrolling = 'no';
  });

  function ajustarMarco(marco) {
    try {
      const cuerpo = marco.contentDocument.body;
      if (cuerpo && cuerpo.offsetHeight) marco.style.height = `${cuerpo.offsetHeight + 8}px`;
    } catch (_) {
      // El marco conserva su desplazamiento propio si el navegador restringe el acceso.
    }
  }

  marcos.forEach(marco => {
    marco.addEventListener('load', () => {
      try {
        const cuerpo = marco.contentDocument.body;
        if (window.ResizeObserver && cuerpo) {
          new ResizeObserver(() => ajustarMarco(marco)).observe(cuerpo);
        }
        ajustarMarco(marco);
      } catch (_) {
        // La página independiente sigue disponible.
      }
    });
  });

  function mostrarPieza(enfocar = false) {
    const indice = Math.max(0, enlaces.findIndex(enlace => enlace.hash === location.hash));
    enlaces.forEach((enlace, posicion) => {
      const activa = posicion === indice;
      secciones[posicion].hidden = !activa;
      if (activa) enlace.setAttribute('aria-current', 'page');
      else enlace.removeAttribute('aria-current');
    });

    const seccion = secciones[indice];
    if (enfocar) seccion.querySelector('h2').focus();
    // Los visores calculan su tamaño al recibir resize, también al mostrarse de nuevo.
    try {
      const marco = seccion.querySelector('iframe');
      if (marco) {
        marco.contentWindow.dispatchEvent(new Event('resize'));
        ajustarMarco(marco);
      }
    } catch (_) {
      // Los enlaces directos siguen disponibles si el navegador aísla los archivos locales.
    }
  }

  window.addEventListener('hashchange', () => mostrarPieza(true));
  window.addEventListener('beforeunload', evento => {
    try {
      const placa = document.querySelector('#placa iframe').contentDocument;
      const estado = placa.getElementById('estado').textContent;
      const persistencia = placa.getElementById('persistencia').textContent;
      if (estado.includes('cambios sin guardar') || estado.includes('última vista válida') ||
          persistencia.includes('solo en esta página')) {
        evento.preventDefault();
        evento.returnValue = '';
      }
    } catch (_) {
      // Si el navegador aísla los archivos, se mantiene el aviso visible de exportación.
    }
  });
  mostrarPieza();
})();
