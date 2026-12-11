/* Comparación de piezas del taller con componentes comerciales documentados.
 * Solo datos ya recogidos en el proyecto (fichas enlazadas). Cada referencia indica de dónde sale el dato
 * y su estado; la comparación es nominal y nunca acredita compatibilidad, ajuste ni validación física.
 * taller-3d.js llama a referenciasTaller.mostrar(seccion) cuando el panel está abierto. */
(function (root) {
  'use strict';

  const REFERENCIAS = {
    nfp: {
      nombre: 'Motor NFP-GM37-555-1221 con encoder, reductora 90:1',
      tipo: 'Componente comercial · referencia V00',
      origen: 'Envolvente dibujada en el visor del proyecto; no es una ficha dimensional certificada del fabricante.',
      estado: 'Variante, patrón de fijación y existencia física sin confirmar.',
      medidas: [
        ['Cuerpo', 'Ø37 × 57 mm'], ['Reductora', 'Ø37 × 24 mm'], ['Encoder', 'Ø32 × 8 mm'],
        ['Eje', 'Ø6 × 12 mm (ilustrativo)'], ['Velocidad (registro V00)', '83 rpm en vacío; 58 rpm a carga nominal'],
        ['Par nominal (registro V00)', '2,647 N·m']
      ],
      fuentes: [['ficha-motor-nfp.html', 'Ficha del motor'], ['https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en', 'Página comercial de la familia NFP']]
    },
    tp02: {
      nombre: 'Tornillo Bossard BN 20167 3×12 (EJOT DELTA PT WN 5454), A2',
      tipo: 'Tornillería comercial · candidato T-P02',
      origen: 'Datos publicados por el fabricante, consultados el 05/12/2026.',
      estado: 'Candidato: no comprado ni ensayado; el piloto para el polímero está pendiente.',
      medidas: [
        ['Rosca × longitud', '3 × 12 mm; perfil DELTA PT, paso 1,12 mm (no es M3)'],
        ['Cabeza', 'Avellanada plana Ø6,0 × 2,3 mm'], ['Accionamiento', 'Torx Plus 10IP'], ['Material', 'Acero inoxidable A2']
      ],
      fuentes: [['tornilleria/bossard-bn20167-3265772-3x12.md', 'Ficha T-P02']]
    },
    a1: {
      nombre: 'Impresora Bambu Lab A1',
      tipo: 'Equipo comercial · taller',
      origen: 'Volumen nominal de la ficha oficial; la zona de diseño es una reserva del proyecto.',
      estado: 'Pedido confirmado; recepción pendiente.',
      medidas: [['Volumen nominal', '256 × 256 × 256 mm'], ['Zona XY de diseño (proyecto)', '246 × 246 mm, 5 mm de reserva por lado']],
      fuentes: [['https://eu.store.bambulab.com/es/products/a1', 'Ficha oficial de la A1']]
    }
  };

  // Cotas de diseño tomadas de la descripción de cada pieza en el taller. «leer» obtiene valores en vivo del editor.
  const COMPARACIONES = {
    placa: {
      refs: ['tp02', 'a1'],
      filas: editor => editor ? [
        ['Espesor de la placa', `${editor.espesor} mm (borrador actual)`, 'Longitud nominal del tornillo T-P02: 12 mm', 'Sin calcular: depende del avellanado y del listón'],
        ['Huella XY de la placa', `${editor.ancho} × ${editor.fondo} mm (borrador actual)`, 'Zona de diseño A1: 246 × 246 mm', 'Ver «Impresión A1» en el editor: incluye encajes y orientación']
      ] : []
    },
    'soporte-motor': { refs: ['nfp', 'a1'], filas: () => [['Diámetro del asiento', 'Ø37,4 mm', 'Reductora Ø37 mm (dibujada)', '+0,4 mm en diámetro']] },
    'abrazadera-motor': { refs: ['nfp', 'a1'], filas: () => [['Diámetro del arco', 'Ø37,4 mm', 'Reductora Ø37 mm (dibujada)', '+0,4 mm en diámetro']] },
    'probeta-asiento': { refs: ['nfp'], filas: () => [['Asientos de la serie V0.2', 'Ø37,2 · Ø37,4 · Ø37,6 mm', 'Reductora Ø37 mm (dibujada)', '+0,2 · +0,4 · +0,6 mm en diámetro']] },
    'motor-nfp': { refs: ['nfp'], filas: () => [] },
    'probeta-placa-liston': { refs: ['tp02'], filas: () => [['Receptores piloto de estudio', 'Ø2,3 · Ø2,5 · Ø2,7 mm', 'Rosca nominal 3 mm, perfil DELTA PT', 'Piloto pendiente de la recomendación del fabricante']] }
  };
  const SOLO_A1 = ['liston', 'escuadra', 'bisagra', 'composicion-caja', 'composicion-esqueleto', 'composicion-placas-horizontales', 'composicion-placa-lateral',
    'probeta-union-listones', 'probeta-empalme-liston', 'probeta-union', 'probeta-taladros', 'probeta-encaje', 'probeta-barra'];

  const el = (etiqueta, clase, texto) => {
    const nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto != null) nodo.textContent = texto;
    return nodo;
  };

  function leerEditor(seccion) {
    try { return seccion.querySelector('iframe[data-taller]')?.contentWindow?.fabricacionTaller?.leer?.() || null; }
    catch (_) { return null; }
  }

  // Con el panel abierto, la comparación de la placa sigue al borrador sin anunciarse (no es región viva).
  const seguidos = new WeakSet();
  function seguirEditor(seccion) {
    try {
      const ventana = seccion.querySelector('iframe[data-taller]')?.contentWindow;
      if (!ventana || seguidos.has(ventana)) return;
      seguidos.add(ventana);
      ventana.addEventListener('taller-editor-actualizado', () => {
        if (!seccion.hidden && !document.getElementById('panel-referencias')?.hidden) mostrar(seccion);
      });
    } catch (_) { /* marco aislado: la comparación se actualiza al reabrir el panel */ }
  }

  function tarjeta(clave) {
    const ref = REFERENCIAS[clave];
    const articulo = el('article', 'referencia-comercial');
    articulo.append(el('p', 'referencia-tipo', ref.tipo), el('h4', null, ref.nombre));
    const lista = el('dl', 'referencia-medidas');
    for (const [nombre, valor] of ref.medidas) {
      const fila = el('div');
      fila.append(el('dt', null, nombre), el('dd', null, valor));
      lista.append(fila);
    }
    const fuentes = el('p', 'referencia-fuentes');
    ref.fuentes.forEach(([href, texto], i) => {
      const enlace = el('a', null, texto);
      enlace.href = href;
      if (/^https?:/.test(href)) { enlace.target = '_blank'; enlace.rel = 'noopener'; }
      if (i) fuentes.append(' · ');
      fuentes.append(enlace);
    });
    articulo.append(lista, el('p', 'referencia-origen', `Origen del dato: ${ref.origen}`), el('p', 'referencia-estado', `Estado: ${ref.estado}`), fuentes);
    return articulo;
  }

  function mostrar(seccion) {
    const destino = document.getElementById('contenido-referencias');
    if (!destino || !seccion) return;
    destino.replaceChildren();
    const nombre = seccion.dataset.nombre;
    if (seccion.dataset.nivel === 'anterior') {
      destino.append(el('p', 'referencias-vacio', `«${nombre}» es una versión anterior: no se compara con componentes actuales para no mezclar modelos históricos con versiones nuevas.`));
      return;
    }
    const comparacion = COMPARACIONES[seccion.id] || (SOLO_A1.includes(seccion.id) ? { refs: ['a1'], filas: () => [] } : null);
    if (!comparacion) {
      destino.append(el('p', 'referencias-vacio', `No hay componentes comerciales documentados para comparar con «${nombre}».`));
      return;
    }
    const filas = comparacion.filas(seccion.id === 'placa' ? leerEditor(seccion) : null);
    if (seccion.id === 'placa') seguirEditor(seccion);
    if (filas.length) {
      destino.append(el('h4', 'titulo-comparacion', `Cotas de «${nombre}» frente a la referencia`));
      const lista = el('div', 'comparacion-lista');
      for (const [magnitud, modelo, referencia, diferencia] of filas) {
        const fila = el('section', 'comparacion-fila');
        const datos = el('dl');
        [['Tu modelo', modelo, ''], ['Referencia comercial', referencia, ''], ['Diferencia nominal', diferencia, 'diferencia']].forEach(([dt, dd, clase]) => {
          const par = el('div', clase); par.append(el('dt', null, dt), el('dd', null, dd)); datos.append(par);
        });
        fila.append(el('h5', null, magnitud), datos);
        lista.append(fila);
      }
      destino.append(lista);
    } else if (seccion.id === 'placa') {
      destino.append(el('p', 'referencias-vacio', 'El editor de la placa aún no está disponible; abre el panel cuando termine de cargar para comparar el borrador actual.'));
    }
    const rejilla = el('div', 'referencias-rejilla');
    comparacion.refs.forEach(clave => rejilla.append(tarjeta(clave)));
    destino.append(rejilla);
  }

  root.referenciasTaller = Object.freeze({ mostrar, REFERENCIAS });
})(typeof window !== 'undefined' ? window : globalThis);
