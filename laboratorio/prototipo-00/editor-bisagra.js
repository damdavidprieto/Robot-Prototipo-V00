(() => {
  'use strict';
  const tipo = new URLSearchParams(location.search).get('tipo');
  if (!['bisagra', 'bisagra-interior'].includes(tipo)) return;
  const $ = id => document.getElementById(id);
  const modelo = window.bisagraEscalada;
  const impresora = window.tallerImpresionA1;
  if (!modelo || !impresora || !window.bloquesTaller) throw Error('Faltan las fuentes del editor de bisagra.');
  const entrada = $('escala-bisagra');
  const maximo = Math.floor(modelo.escalaMaxima(tipo, impresora) * 1000) / 10;
  entrada.max = String(maximo);
  entrada.setAttribute('data-dimension-max', String(maximo));
  window.bloquesTaller.preparar($('dimensiones'), `${tipo}-dimensiones`);

  const aviso = document.createElement('p');
  aviso.textContent = 'La escala modifica también los agujeros, el pasador y la tornillería. Los montajes de la placa y las piezas comerciales no se adaptan automáticamente. Modelo conceptual sin validar.';
  $('dimensiones').querySelector('.bloque-cuerpo').append(aviso);
  const salida = document.createElement('div');
  salida.className = 'linea';
  const mensaje = document.createElement('p');
  mensaje.setAttribute('role', 'status');
  $('dimensiones').querySelector('.bloque-cuerpo').append(salida, mensaje);

  function escala() {
    const valor = entrada.valueAsNumber / 100;
    modelo.validar(valor);
    if (Number(entrada.value) > maximo) throw Error(`La escala no puede superar ${maximo} % con la referencia A1.`);
    return valor;
  }
  const ids = tipo === 'bisagra' ? ['hoja-fija', 'hoja-movil', 'pasador'] : ['hoja-fija', 'hoja-movil', 'tornillo-referencia', 'tuerca-referencia'];
  const botones = ids.map(id => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = `Descargar SCAD · ${id.replaceAll('-', ' ')}`;
    boton.addEventListener('click', () => {
      try {
        const pieza = modelo.piezasScad(tipo, escala()).find(item => item.nombre === id);
        const url = URL.createObjectURL(new Blob([pieza.contenido], { type: 'text/plain' }));
        const enlace = document.createElement('a');
        enlace.href = url; enlace.download = `${tipo}-${id}.scad`; enlace.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (error) { mensaje.textContent = error.message; }
    });
    salida.append(boton);
    return boton;
  });
  function actualizar() {
    window.parent.postMessage({ tipo: 'taller-bisagra-actualizada' }, '*');
    let factor;
    try { factor = escala(); }
    catch (error) {
      mensaje.textContent = error.message;
      botones.forEach(boton => { boton.disabled = true; });
      return;
    }
    botones.forEach(boton => { boton.disabled = false; });
    mensaje.textContent = '';
    const dimensiones = modelo.envolvente(tipo).map(valor => Number((valor * factor).toFixed(2)));
    $('cotas').textContent = `Envolvente montada X ${dimensiones[0]} × Y ${dimensiones[1]} × Z ${dimensiones[2]} mm`;
    window.bloquesTaller.resumen('dimensiones', `Escala ${entrada.value} % · ${dimensiones.join(' × ')} mm`);
    const svg = $('croquis'), ns = 'http://www.w3.org/2000/svg';
    svg.replaceChildren();
    const escalaVista = Math.min(290 / dimensiones[0], 180 / dimensiones[1]);
    const rect = document.createElementNS(ns, 'rect');
    const ancho = dimensiones[0] * escalaVista, alto = dimensiones[1] * escalaVista;
    for (const [clave, valor] of Object.entries({ x: (360 - ancho) / 2, y: (260 - alto) / 2, width: ancho, height: alto, fill: '#c6deea', stroke: '#324659' })) rect.setAttribute(clave, valor);
    svg.append(rect);
    window.dispatchEvent(new CustomEvent('taller-bisagra-escala', { detail: factor }));
    window.dispatchEvent(new Event('taller-editor-actualizado'));
  }
  entrada.addEventListener('input', actualizar);
  $('dimensionar-bisagra-a1').addEventListener('click', () => {
    entrada.value = String(maximo);
    actualizar();
  });
  window.escalaBisagraActual = escala;
  window.modeloTallerOpenSCAD = () => ({
    id: tipo === 'bisagra' ? 'bisagra-escalada-b01' : 'bisagra-escalada-b02',
    parametros: { escala: escala() }
  });
  actualizar();
})();
