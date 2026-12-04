(() => {
  'use strict';
  if (window.parent === window || !new URLSearchParams(location.search).has('integrado')) return;
  let anterior = 0;
  function comunicar() {
    const cuerpo = document.body;
    if (!cuerpo) return;
    const altura = Math.ceil(Math.max(cuerpo.scrollHeight, cuerpo.getBoundingClientRect().height));
    if (altura > 0 && altura !== anterior) {
      anterior = altura;
      window.parent.postMessage({ tipo: 'taller-altura', altura }, '*');
    }
  }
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
