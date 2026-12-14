(() => {
  'use strict';
  const configuraciones = {
    placa: {
      croquis: 'Croquis de la placa, sus taladros y encajes',
      tituloId: 'titulo-dimensiones-placa', boton: 'dimensionar-placa-a1', estado: true,
      campos: [
        ['ancho', 'Ancho X (mm)', '0.01', '', 'any', '120', 246],
        ['fondo', 'Fondo Y (mm)', '0.01', '', 'any', '80', 246],
        ['espesor', 'Espesor Z (mm)', '0.01', '', 'any', '5', 256]
      ]
    },
    liston: {
      croquis: 'Croquis del listón y sus taladros',
      tituloId: 'titulo-dimensiones', boton: 'dimensionar-a1',
      preset: ['preset-esqueleto', 'Preset del esqueleto', 'Listón personalizado'],
      campos: [
        ['largo', 'Longitud X (mm)', '30', '500', '1', '120', 500],
        ['ancho', 'Lado Y (mm)', '8', '80', '1', '20', 80],
        ['alto', 'Lado Z (mm)', '8', '80', '1', '20', 80]
      ]
    },
    cajon: {
      croquis: 'Croquis del cajón', boton: 'dimensionar-cajon-a1',
      campos: [
        ['ancho', 'Ancho X (mm)', '80', '246', '1', '240', 246],
        ['fondo', 'Fondo Y (mm)', '80', '246', '1', '180', 246],
        ['alto', 'Alto Z (mm)', '30', '256', '1', '70', 256],
        ['grosor', 'Grosor de pared (mm)', '2', '12', '0.5', '4', 12],
        ['pestaña', 'Pestañas laterales (mm)', '0', '60', '1', '20', 60]
      ]
    },
    escuadra: {
      croquis: 'Croquis de la escuadra', boton: 'dimensionar-escuadra-a1', nivel: 3,
      campos: [
        ['ancho', 'Ancho X (mm)', '20', '246', '1', '40', 246],
        ['ala-suelo', 'Ala suelo Y (mm)', '10', '246', '1', '40', 246],
        ['ala-pared', 'Ala pared Z (mm)', '10', '256', '1', '40', 256],
        ['espesor', 'Espesor (mm)', '2', '30', '0.5', '5', 30],
        ['separacion', 'Separación entre agujeros (mm)', '8', '200', '1', '20', 200],
        ['distancia-interior', 'Distancia a cara interior (mm)', '5', '200', '1', '20', 200]
      ]
    },
    bisagra: {
      croquis: 'Croquis esquemático de la envolvente de la bisagra',
      boton: 'dimensionar-bisagra-a1',
      campos: [
        ['escala-bisagra', 'Escala proporcional (%)', '10', '2000', '0.1', '100', 2000]
      ]
    }
  };

  function crear(ubicacion) {
    const tipo = ubicacion.dataset.componenteDimensiones;
    const config = configuraciones[tipo];
    if (!config) throw Error(`Pieza desconocida para dimensiones: ${tipo}.`);
    const elemento = (tag, atributos = {}) => {
      const nodo = document.createElement(tag);
      Object.entries(atributos).forEach(([clave, valor]) => nodo.setAttribute(clave, valor));
      return nodo;
    };
    const bloque = elemento('details', { id: 'dimensiones', class: 'bloque-desplegable', open: '' });
    const summary = elemento('summary');
    const titulo = elemento('h' + (config.nivel || 2), { class: 'titulo-bloque' });
    if (config.tituloId) titulo.id = config.tituloId;
    titulo.textContent = 'Dimensiones';
    const resumen = elemento('span', { id: 'resumen-dimensiones', class: 'resumen-bloque' });
    summary.append(titulo, resumen);
    const cuerpo = elemento('div', { class: 'bloque-cuerpo' });
    const cotas = elemento('p', { id: 'cotas', 'aria-live': 'polite' });
    const croquis = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    Object.entries({ id: 'croquis', viewBox: '0 0 360 260', role: 'img', 'aria-label': config.croquis })
      .forEach(([clave, valor]) => croquis.setAttribute(clave, valor));
    cuerpo.append(cotas, croquis);
    if (config.preset) {
      const [id, texto, opcion] = config.preset;
      const label = elemento('label', { class: 'preset-caja' });
      label.textContent = texto;
      const select = elemento('select', { id });
      const inicial = elemento('option', { value: '' });
      inicial.textContent = opcion;
      select.append(inicial);
      label.append(select);
      cuerpo.append(label);
    }
    for (const [id, texto, min, max, step, valor, maximoDeslizador] of config.campos) {
      const label = elemento('label', { class: 'campo-dimension' });
      label.textContent = texto + ' ';
      const input = elemento('input', { id, type: 'number', min, step, value: valor, 'data-dimension-max': maximoDeslizador });
      if (max) input.setAttribute('max', max);
      if (tipo === 'placa') input.required = true;
      label.append(input);
      cuerpo.append(label);
    }
    const linea = elemento('div', { class: 'linea' });
    const boton = elemento('button', { id: config.boton, type: 'button' });
    boton.textContent = 'Dimensionar al máximo de la A1';
    linea.append(boton);
    cuerpo.append(linea);
    if (config.estado) cuerpo.append(elemento('p', { id: 'estado', role: 'status' }));
    bloque.append(summary, cuerpo);
    ubicacion.replaceWith(bloque);
  }
  document.querySelectorAll('[data-componente-dimensiones]').forEach(crear);
})();
