(() => {
  'use strict';
  const campos = document.getElementById('largo')
    ? [['largo', 500], ['ancho', 80], ['alto', 80]]
    : document.getElementById('fondo') && document.getElementById('alto')
      ? ['ancho','fondo','alto','grosor','pestaña'].filter(id => document.getElementById(id)).map(id => [id, Number(document.getElementById(id).max || 246)])
      : [['ancho', 246], ['fondo', 246], ['espesor', 256]];
  const hoja = document.createElement('link');
  hoja.rel = 'stylesheet';
  hoja.href = 'deslizadores-dimensiones.css?v=2';
  document.head.append(hoja);

  const sincronizadores = campos.map(([id, maximoInicial]) => {
    const numero = document.getElementById(id);
    if (!numero || !numero.closest('label')) throw Error(`Falta el campo de dimensión ${id}.`);
    const etiqueta = numero.closest('label');
    const nombre = etiqueta.firstChild.textContent.trim();
    const rango = document.createElement('input');
    rango.type = 'range';
    rango.className = 'deslizador-dimension';
    rango.min = numero.min || '0';
    rango.step = 'any';
    rango.setAttribute('aria-label', `Ajustar ${nombre}`);
    etiqueta.append(rango);
    let maximoDinamico = maximoInicial;

    function sincronizar() {
      const valor = numero.valueAsNumber;
      const maximoFijo = numero.max ? Number(numero.max) : null;
      if (Number.isFinite(valor)) maximoDinamico = Math.max(maximoDinamico, valor);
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
