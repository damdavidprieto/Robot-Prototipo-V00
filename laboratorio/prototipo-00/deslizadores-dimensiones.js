(() => {
  'use strict';
  const hoja = document.createElement('link');
  hoja.rel = 'stylesheet';
  hoja.href = 'deslizadores-dimensiones.css?v=3';
  document.head.append(hoja);

  const sincronizadores = [...document.querySelectorAll('input[data-dimension-max]')].map(numero => {
    const maximoInicial = Number(numero.getAttribute('data-dimension-max'));
    if (!Number.isFinite(maximoInicial) || !numero.closest('label')) throw Error(`Configuración de dimensión inválida: ${numero.id}.`);
    const etiqueta = numero.closest('label');
    const nombre = etiqueta.firstChild.textContent.trim();
    const rango = document.createElement('input');
    rango.type = 'range';
    rango.className = 'deslizador-dimension';
    rango.min = numero.min || '0';
    rango.step = 'any';
    rango.setAttribute('aria-label', `Ajustar ${nombre}`);
    const descripcion = numero.getAttribute('aria-describedby');
    if (descripcion) rango.setAttribute('aria-describedby', descripcion);
    etiqueta.append(rango);
    let maximoDinamico = maximoInicial;

    function sincronizar() {
      const valor = numero.valueAsNumber;
      const maximoFijo = numero.max ? Number(numero.max) : null;
      if (Number.isFinite(valor)) maximoDinamico = Math.max(maximoDinamico, valor);
      rango.min = numero.min || '0';
      rango.max = String(maximoFijo ?? maximoDinamico);
      rango.disabled = numero.matches(':disabled');
      if (Number.isFinite(valor)) rango.value = String(valor);
    }
    numero.addEventListener('input', sincronizar);
    rango.addEventListener('input', evento => {
      evento.stopPropagation();
      const paso = numero.step && numero.step !== 'any' ? Number(numero.step) : 0.1;
      const minimo = Number(rango.min);
      const valor = Number(rango.value);
      const redondeado = Math.max(minimo, Math.min(Number(rango.max), Math.round(valor / paso) * paso));
      numero.value = String(Number(redondeado.toFixed(8)));
      numero.dispatchEvent(new Event('input', { bubbles: true }));
    });
    sincronizar();
    return sincronizar;
  });
  window.addEventListener('taller-editor-actualizado', () => sincronizadores.forEach(sincronizar => sincronizar()));
})();
