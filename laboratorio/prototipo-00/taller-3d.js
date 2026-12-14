/* Taller 3D · estructura común.
 * Cada pieza es una <section class="pieza" data-*> en taller-3d.html. Este script genera a partir de ella:
 *   la navegación lateral (grupos, estado, búsqueda), la cabecera de la pieza, el inspector con sus documentos
 *   y la carga diferida del visor. Añadir una pieza = añadir su sección; no hay que tocar este archivo.
 *
 * data-grupo, data-nombre, data-sub  → entrada de la navegación
 * data-tipo, data-titulo             → sobretítulo y encabezado de la pieza
 * data-estado, data-nivel            → estado de desarrollo y nivel del modelo (editable | consulta | estudio | anterior)
 * data-validacion-estado, data-validacion → validación física, independiente del nivel: estado (sin-validar | sin-ensayo | sin-registro)
 *                                     y detalle propio del elemento (se muestra si aporta más que la etiqueta corta)
 * data-conservar                     → el marco permanece cargado al cambiar de pieza (guarda un borrador)
 * data-tipo-vista="pagina"           → sección sin visor (por ejemplo, el inventario) */
(() => {
  'use strict';

  const TITULO = 'Taller 3D · Prototipo 00';
  const consultaFijo = window.matchMedia('(min-width: 70rem) and (min-height: 34rem), (max-width: 760px)');
  const secciones = [...document.querySelectorAll('main > section.pieza')];
  const barra = document.getElementById('barra-piezas');
  const principal = document.getElementById('contenido');
  const raiz = document.documentElement;
  const vistas = [...document.querySelectorAll('.vista-general')];
  const espacio = document.querySelector('.espacio-taller');
  const generales = document.querySelector('.vistas-generales');
  const panelDimensiones = document.getElementById('listado-dimensiones');
  const abrirDimensiones = document.getElementById('abrir-dimensiones');
  const cerrarDimensiones = document.getElementById('cerrar-dimensiones');
  const enlacesVistas = [...document.querySelectorAll('.barra-vistas a')];
  const enlaceDiseno = enlacesVistas.find(enlace => enlace.dataset.vista === 'diseno');
  const enlaceEditor = document.getElementById('subbarra-editor');
  const navDiseno = document.getElementById('subbarra-diseno');
  const formGuardar = document.getElementById('guardar-subbarra');
  const notaGuardar = document.getElementById('nota-subbarra');
  const estadoGuardar = document.getElementById('estado-guardar');
  const textoEstadoGuardar = document.getElementById('texto-estado-guardar');
  const botonGuardar = formGuardar.querySelector('button[type="submit"]');
  const botonCopiaGuardar = document.getElementById('exportar-copia-guardar');
  const enlaceComposiciones = enlacesVistas.find(enlace => enlace.dataset.vista === 'composiciones');
  // Qué sección principal corresponde a cada vista general; las piezas se asignan por su grupo.
  const SECCION_DE_VISTA = { 'vista-probetas': 'pruebas', prestaciones: 'pruebas', inventario: 'inventario', prototipos: 'prototipos', fabricacion: 'fabricacion', 'nuevo-proyecto': null, piezas: 'diseno' };
  const saltar = document.querySelector('.saltar');
  const accesoNuevo = document.getElementById('nuevo-proyecto-acceso');
  const formNuevo = document.getElementById('form-nuevo-proyecto');
  const continuarNuevo = document.getElementById('continuar-nuevo-proyecto');
  const cancelarNuevo = document.getElementById('cancelar-nuevo-proyecto');
  const limiteNuevo = document.getElementById('limite-nuevo-proyecto');
  const avisoNuevo = document.getElementById('aviso-nuevo-proyecto');
  let vistaGeneral = null;
  let ultimaPieza = null;
  let rutaActual = null;
  const el = (etiqueta, atributos = {}, hijos = []) => {
    const nodo = document.createElement(etiqueta);
    for (const [clave, valor] of Object.entries(atributos)) {
      if (valor === false || valor == null) continue;
      if (clave === 'texto') nodo.textContent = valor;
      else nodo.setAttribute(clave, valor === true ? '' : valor);
    }
    nodo.append(...[].concat(hijos));
    return nodo;
  };
  const NIVELES = { editable: 'editable', consulta: 'consulta', estudio: 'estudio', anterior: 'anterior' };
  const VALIDACION_FALLBACK = 'No consta ensayo físico.';
  const ETIQUETA_NIVEL = { editable: 'Editable', consulta: 'Consulta', estudio: 'Estudio', anterior: 'Anterior' };
  // Estado de la validación física: se declara en data-validacion-estado de cada sección, nunca se deduce del nivel.
  // Ninguno de los estados actuales afirma que algo esté validado; el detalle propio de cada elemento va en data-validacion.
  const ESTADOS_VALIDACION = {
    'sin-validar': 'Sin validación física',
    'sin-ensayo': 'Sin ensayo físico',
    'sin-registro': 'Sin registro de validación'
  };
  const ESTADO_VALIDACION_FALLBACK = 'sin-registro';
  const sinPunto = texto => texto.trim().replace(/\.$/, '').toLowerCase();

  /* Fuente única de los indicadores de nivel y validación: la usan la cabecera de la pieza, el catálogo de Piezas y las fichas de probetas. */
  function datosIndicadores(d) {
    const estado = Object.hasOwn(ESTADOS_VALIDACION, d.validacionEstado) ? d.validacionEstado : ESTADO_VALIDACION_FALLBACK;
    const corto = ESTADOS_VALIDACION[estado];
    const texto = d.validacion || (Object.hasOwn(ESTADOS_VALIDACION, d.validacionEstado) ? '' : VALIDACION_FALLBACK);
    // El detalle solo se muestra si aporta algo más que la etiqueta corta.
    const detalle = texto && sinPunto(texto) !== sinPunto(corto) ? texto : '';
    return { nivel: d.nivel, nivelTexto: ETIQUETA_NIVEL[d.nivel] || d.nivel || 'Sin nivel', estado, corto, detalle };
  }

  // Ayuda de nivel: se abre con el ratón (al pasar), el teclado (foco) o al pulsar; Escape la cierra. El texto sigue
  // disponible para lectores como descripción del botón aunque esté oculto.
  const fijarAyuda = (boton, visible) => {
    document.getElementById(boton.getAttribute('aria-describedby')).hidden = !visible;
    boton.setAttribute('aria-expanded', String(visible));
  };
  document.addEventListener('focusin', evento => { const b = evento.target.closest?.('.ayuda-nivel'); if (b) fijarAyuda(b, true); });
  document.addEventListener('focusout', evento => { const b = evento.target.closest?.('.ayuda-nivel'); if (b && !b.dataset.fija) fijarAyuda(b, false); });
  document.addEventListener('mouseover', evento => { const w = evento.target.closest?.('.nivel-con-ayuda'); if (w) fijarAyuda(w.querySelector('.ayuda-nivel'), true); });
  document.addEventListener('mouseout', evento => {
    const w = evento.target.closest?.('.nivel-con-ayuda'); if (!w || w.contains(evento.relatedTarget)) return;
    const b = w.querySelector('.ayuda-nivel'); if (!b.dataset.fija && document.activeElement !== b) fijarAyuda(b, false);
  });
  document.addEventListener('click', evento => {
    const b = evento.target.closest?.('.ayuda-nivel');
    document.querySelectorAll('.ayuda-nivel[data-fija]').forEach(otro => { if (otro !== b) { delete otro.dataset.fija; fijarAyuda(otro, false); } });
    if (!b) return;
    if (b.dataset.fija) { delete b.dataset.fija; fijarAyuda(b, document.activeElement === b); } else { b.dataset.fija = '1'; fijarAyuda(b, true); }
  });
  document.addEventListener('keydown', evento => {
    if (evento.key !== 'Escape') return;
    document.querySelectorAll('.ayuda-nivel[aria-expanded="true"]').forEach(b => { delete b.dataset.fija; fijarAyuda(b, false); });
  });

  // variante: 'cabecera' (pieza), 'lista' (catálogo) o 'ficha' (tarjeta de probeta). Mantienen sus clases de color por nivel.
  const CLASE_NIVEL = { cabecera: 'estado-pieza', lista: 'nav-nivel', ficha: 'nivel-modelo' };
  function construirIndicadores(d, variante, idBase) {
    const i = datosIndicadores(d);
    const idDetalle = i.detalle ? `validacion-detalle-${idBase}` : null;
    const chipNivel = el('span', { class: CLASE_NIVEL[variante], 'data-nivel': i.nivel }, [el('span', { class: 'solo-lectores', texto: 'Nivel del modelo: ' }), i.nivelTexto]);
    let nivel = chipNivel;
    if (variante === 'cabecera' && AYUDA_NIVEL[i.nivel]) {
      const idAyuda = `ayuda-nivel-${idBase}`;
      nivel = el('span', { class: 'nivel-con-ayuda' }, [
        chipNivel,
        el('button', { type: 'button', class: 'ayuda-nivel', 'aria-label': `Qué significa el nivel ${i.nivelTexto}`, 'aria-expanded': 'false', 'aria-describedby': idAyuda, texto: '?' }),
        el('span', { class: 'ayuda-nivel-texto', id: idAyuda, role: 'tooltip', hidden: true, texto: AYUDA_NIVEL[i.nivel] })
      ]);
    }
    const validacion = el('span', { class: 'indicador-validacion', 'data-estado': i.estado, 'aria-describedby': idDetalle }, [
      el('span', { class: 'solo-lectores', texto: 'Validación física: ' }), i.corto
    ]);
    const fila = el('span', { class: 'indicadores-fila' }, [nivel, el('span', { class: 'indicadores-separador', 'aria-hidden': 'true', texto: '|' }), validacion]);
    const detalle = i.detalle ? el('span', { class: 'validacion-detalle', id: idDetalle }, [el('span', { class: 'solo-lectores', texto: 'Detalle de la validación física: ' }), i.detalle]) : null;
    return el('span', { class: `indicadores indicadores-${variante}` }, detalle ? [fila, detalle] : [fila]);
  }
  // Qué significa cada nivel. Es información complementaria: se ofrece como ayuda junto al indicador (ratón, teclado y lector).
  // No dice nada sobre validación física.
  const AYUDA_NIVEL = {
    editable: 'Editable: el modelo permite modificar sus parámetros (medidas, taladros, encajes…) y guardar versiones.',
    consulta: 'Consulta: sirve para medir y comparar; no se edita desde el Taller.',
    estudio: 'Estudio: propuesta conceptual para explorar sus variantes; no es una pieza lista para fabricar.',
    anterior: 'Anterior: versión histórica que se conserva como antecedente; no la combines con las versiones actuales.'
  };
  // Limitaciones que el usuario necesita ver sin abrir la ayuda: se mantienen visibles bajo el título.
  const LIMITE_NIVEL = {
    estudio: 'No es una pieza lista para fabricar.',
    anterior: 'Versión anterior: no la combines con las versiones actuales.'
  };
  const GRUPO_COMPOSICION = 'Composiciones';
  let composicionOrigen = null;
  const panelFabricacion = document.getElementById('panel-fabricacion');
  const CLAVE_AMPLIO = 'robot-taller-visor-amplio';
  const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const subtituloVisible = datos => (datos.sub || '')
    .replace(/^\s*(?:editable|consulta|estudio)\s*[·:]?\s*/i, '')
    .replace(/\s*·\s*(?:editable|consulta|estudio)\s*$/i, '')
    .trim();
  const tipoVisible = datos => (datos.tipo || '').replace(/\s*·\s*estudio\s*/i, ' · ').replace(/\s*·\s*$/, '').trim();
  const modoFijo = () => consultaFijo.matches;

  /* ── Pieza: cabecera, visor, inspector ───────────────────────────────── */
  const estados = new Map(); // sección → { marco, enlace, borrador, cargado }

  function construirPieza(seccion) {
    const d = seccion.dataset;
    const id = seccion.id;
    const marco = seccion.querySelector('iframe[data-taller]');
    const titulo = el('h2', { id: `titulo-${id}`, tabindex: '-1', texto: d.titulo });
    // Nivel del modelo (qué se puede hacer con él) y validación física (qué se ha comprobado) son ejes distintos y se muestran juntos.
    const etiquetas = el('div', { class: 'pieza-etiquetas' }, [construirIndicadores(d, 'cabecera', id)]);
    // Herramientas de la pieza: cada una abre un único panel bajo el visor (nunca lo cubre).
    const acciones = el('div', { class: 'pieza-acciones' }, [
      el('button', {
        type: 'button', class: 'accion-herramienta', 'data-panel': 'panel-referencias', 'aria-expanded': 'false', 'aria-controls': 'panel-referencias',
        texto: 'Comparar con comerciales'
      }),
      el('button', {
        type: 'button', class: 'accion-herramienta accion-fabricacion', 'data-panel': 'panel-fabricacion', 'aria-expanded': 'false', 'aria-controls': 'panel-fabricacion',
        texto: 'Preparar fabricación'
      })
    ]);
    // «Ampliar visor» solo oculta la lista lateral de composiciones; en Diseño esa lista no existe, así que no se ofrece.
    // Los controles de cámara del visor pertenecen a cada editor (iframe) y no dependen de este botón.
    if (d.grupo === GRUPO_COMPOSICION || d.grupo === 'Probetas') {
      acciones.append(el('button', {
        type: 'button', class: 'accion-ampliar', 'aria-pressed': 'false', title: 'Oculta la lista de piezas para dar más anchura al visor',
        texto: 'Ampliar visor'
      }));
    }
    const ayuda = seccion.querySelector(':scope > .ayuda-pieza');
    // Contexto: de qué composición vienes (si procede) y qué permite hacer el nivel de este modelo.
    const volver = el('a', { class: 'volver-composicion', href: '#', hidden: true });
    const uso = LIMITE_NIVEL[d.nivel] ? el('p', { class: 'pieza-uso', 'data-nivel': d.nivel, texto: LIMITE_NIVEL[d.nivel] }) : null;
    const titulos = el('div', { class: 'pieza-titulos' }, [volver, el('p', { class: 'eyebrow', texto: tipoVisible(d) }), titulo, etiquetas, ...(uso ? [uso] : [])]);
    const cabecera = el('header', { class: 'pieza-cabecera' }, [titulos, acciones]);
    seccion.setAttribute('aria-labelledby', titulo.id);
    seccion.prepend(cabecera);

    const registro = { marco, enlace: null, borrador: false, cargado: false };
    estados.set(seccion, registro);
    if (!marco) { if (ayuda) cabecera.after(ayuda); return; }

    // El visor se carga al mostrar la pieza: una página con muchos contextos WebGL a la vez los pierde.
    marco.dataset.origen = marco.getAttribute('src');
    marco.removeAttribute('src');
    acciones.append(el('a', {
      class: 'enlace-externo', href: urlMarco(marco, false), target: '_blank', rel: 'noopener',
      'aria-label': d.nivel === 'editable' ? `Abrir el editor de ${d.nombre} en otra pestaña` : `Abrir ${d.nombre} en una pestaña nueva`,
      texto: d.nivel === 'editable' ? 'Abrir editor en otra pestaña ↗' : 'Abrir en pestaña ↗'
    }));
    const cargando = el('p', { class: 'pieza-cargando', role: 'status', texto: 'Cargando vista…' });
    const visor = el('div', { class: 'pieza-visor' }, [marco, cargando]);
    const panel = seccion.querySelector(':scope > .panel');
    const cuerpo = el('div', { class: 'pieza-cuerpo' }, [visor]);
    if (panel) {
      const inspector = el('aside', { class: 'pieza-inspector', 'aria-label': `Notas de ${d.nombre}` });
      if (ayuda) inspector.append(ayuda);
      inspector.append(...panel.childNodes);
      panel.remove();
      reunirDocumentos(inspector);
      cuerpo.append(inspector);
      if (!['bisagra','bisagra-b01'].includes(seccion.id)) cuerpo.dataset.inspector = '';
    } else if (ayuda) {
      // Sin inspector propio, la ayuda queda como subtítulo compacto de la cabecera.
      titulos.append(ayuda);
    }
    // «Dimensiones»: bloque común con resumen. Placa, listones y escuadra lo llevan en su editor; el resto, en la columna lateral.
    if (seccion.dataset.dimensionesPropias === undefined) {
      let inspector = cuerpo.querySelector(':scope > .pieza-inspector');
      if (!inspector) {
        inspector = el('aside', { class: 'pieza-inspector', 'aria-label': `Datos de ${d.nombre}` });
        cuerpo.append(inspector); cuerpo.dataset.inspector = '';
      }
      inspector.prepend(construirDimensiones(seccion));
    }
    seccion.append(cuerpo);
    marco.addEventListener('load', () => {
      if (!marco.getAttribute('src') || marco.getAttribute('src') === 'about:blank') return;
      registro.cargado = true;
      cargando.hidden = true;
      clearTimeout(registro.espera);
      enviarModo(marco);
      if (seccion === activa) actualizarSubbarra();
      if (d.conservar !== undefined) vigilarBorrador(seccion, registro);
      try { marco.contentWindow.dispatchEvent(new Event('resize')); } catch (_) { /* marco aislado */ }
    });
  }

  // Datos disponibles de «Dimensiones» para piezas sin cotas editables: resumen documentado y lo que registra el listado común.
  function construirDimensiones(seccion) {
    const d = seccion.dataset;
    const reg = window.datosDimensionesTaller?.find(pieza => pieza.id === seccion.id);
    const resumen = d.dimensiones || reg?.medidas?.split(/[;.]/)[0] || 'Sin cotas documentadas en el visor';
    const datos = el('dl', { class: 'datos-bloque' });
    const fila = (titulo, texto) => { if (texto) datos.append(el('dt', { texto: titulo }), el('dd', { texto })); };
    fila('Medidas', reg?.medidas || d.dimensiones);
    fila('Qué se puede editar', reg?.interfaz);
    fila('Solo en la fuente', reg?.soloFuente);
    fila('No disponible', reg?.ausencia);
    if (!datos.children.length) fila('Medidas', 'No hay cotas documentadas para este elemento en el Taller.');
    const listado = el('button', { type: 'button', class: 'accion-secundaria', texto: 'Ver listado completo de dimensiones y materiales' });
    listado.addEventListener('click', () => abrirDimensiones.click());
    return window.bloquesTaller.crear({ id: `dimensiones-${seccion.id}`, titulo: 'Dimensiones', resumen, nivel: 3, clave: `${seccion.id}-dimensiones`, contenido: [datos, listado] });
  }

  function urlMarco(marco, integrado) {
    const url = new URL(marco.dataset.origen, location.href);
    if (integrado) {
      url.searchParams.set('integrado', '1');
      if (modoFijo()) url.searchParams.set('fijo', '1');
    } else {
      url.searchParams.delete('integrado');
      url.searchParams.delete('fijo');
    }
    return url.href;
  }

  /* Los enlaces de documentos sueltos de un panel se reúnen en una lista con su tipo. */
  function reunirDocumentos(inspector) {
    const candidatos = [...inspector.querySelectorAll('a.modelo-probeta, a.descarga-probeta')].filter(enlace => {
      const padre = enlace.parentElement;
      if (padre === inspector) return true;
      if (padre.tagName !== 'P' || padre.parentElement !== inspector) return false;
      const resto = [...padre.childNodes].filter(nodo => nodo !== enlace && !(nodo.nodeType === 1 && nodo.matches('a.modelo-probeta, a.descarga-probeta')));
      return resto.every(nodo => nodo.nodeType === 3 && !nodo.textContent.replace(/[\s·]/g, ''));
    });
    if (!candidatos.length) return;
    const lista = el('ul', { class: 'documentos' });
    const padres = new Set();
    for (const enlace of candidatos) {
      const href = enlace.getAttribute('href');
      const tipo = enlace.hasAttribute('download') ? 'descarga' : href.startsWith('#') ? 'interno' : /^https?:/.test(href) ? 'externo' : 'ficha';
      enlace.className = 'documento';
      enlace.dataset.tipo = tipo;
      if (tipo === 'externo') { enlace.target = '_blank'; enlace.rel = 'noopener'; }
      if (enlace.parentElement !== inspector) padres.add(enlace.parentElement);
      lista.append(el('li', {}, [enlace]));
    }
    padres.forEach(padre => { if (!padre.textContent.replace(/[\s·]/g, '')) padre.remove(); });
    inspector.append(el('div', { class: 'pieza-documentos' }, [el('h3', { texto: 'Documentos y accesos' }), lista]));
  }

  /* ── Carga y descarga del visor, modo fijo/apilado ───────────────────── */
  function cargar(seccion) {
    const registro = estados.get(seccion);
    if (!registro || !registro.marco) return;
    const marco = registro.marco;
    if (marco.getAttribute('src')) return;
    const cargando = seccion.querySelector('.pieza-cargando');
    if (cargando) {
      cargando.hidden = false;
      cargando.textContent = 'Cargando vista…';
      registro.espera = setTimeout(() => {
        cargando.textContent = 'La vista tarda en cargar. Las bibliotecas 3D se descargan de internet; si no aparece, comprueba la conexión o ábrela en una pestaña.';
      }, 10000);
    }
    marco.src = urlMarco(marco, true);
  }

  function descargar(seccion) {
    const registro = estados.get(seccion);
    if (!registro || !registro.marco || seccion.hasAttribute('data-conservar')) return;
    if (!registro.marco.getAttribute('src')) return;
    clearTimeout(registro.espera);
    registro.cargado = false;
    registro.marco.removeAttribute('src');
  }

  function enviarModo(marco) {
    try { marco.contentWindow.postMessage({ tipo: 'taller-modo', fijo: modoFijo() }, '*'); } catch (_) { /* sin marco */ }
  }

  function aplicarModo() {
    raiz.classList.toggle('taller-fijo', modoFijo());
    for (const registro of estados.values()) {
      const marco = registro.marco;
      if (!marco || !registro.cargado) continue;
      if (modoFijo()) { marco.style.height = ''; marco.removeAttribute('scrolling'); }
      enviarModo(marco);
    }
  }

  // El marco informa de su altura solo en modo apilado; así hay un único escritor de su tamaño.
  window.addEventListener('message', evento => {
    const registro = [...estados.values()].find(item => item.marco && item.marco.contentWindow === evento.source);
    const altura = evento.data && evento.data.tipo === 'taller-altura' && evento.data.altura;
    if (!registro || modoFijo() || !Number.isFinite(altura) || altura <= 0 || altura > 100000) return;
    const estable = `${Math.ceil(altura) + 2}px`;
    if (registro.marco.style.height !== estable) {
      registro.marco.style.height = estable;
      registro.marco.scrolling = 'no';
    }
  });

  /* ── Borrador: el aviso se ve en la navegación aunque la pieza esté oculta ── */
  function vigilarBorrador(seccion, registro) {
    try {
      const doc = registro.marco.contentDocument;
      const campos = ['estado', 'persistencia'].map(nombre => doc.getElementById(nombre)).filter(Boolean);
      const evaluar = () => {
        const api = registro.marco.contentWindow.fabricacionTaller;
        if (typeof api?.estado === 'function') {
          registro.borrador = Boolean(api.estado().sucio);
          marcarBorrador(seccion, registro);
          return;
        }
        const [estado = '', persistencia = ''] = ['estado', 'persistencia'].map(nombre => (doc.getElementById(nombre) || {}).textContent || '');
        registro.borrador = estado.includes('cambios sin guardar') || estado.includes('última vista válida') || persistencia.includes('solo en esta página');
        marcarBorrador(seccion, registro);
      };
      const observador = new MutationObserver(evaluar);
      campos.forEach(campo => observador.observe(campo, { childList: true, characterData: true, subtree: true }));
      registro.marco.contentWindow.addEventListener('taller-editor-actualizado', evaluar);
      evaluar();
    } catch (_) {
      // Si el navegador aísla los archivos locales, el aviso de la propia vista sigue visible.
    }
  }

  function marcarBorrador(seccion, registro) {
    if (!registro.enlace) return;
    registro.enlace.classList.toggle('con-borrador', registro.borrador);
    const aviso = registro.enlace.querySelector('.nav-borrador');
    if (aviso) aviso.hidden = !registro.borrador;
    actualizarTitulo();
    if (seccion === activa) actualizarEstadoBorrador();
  }

  window.addEventListener('beforeunload', evento => {
    if ([...estados.values()].some(registro => registro.borrador)) {
      evento.preventDefault();
      evento.returnValue = '';
    }
  });

  /* ── Fabricación bajo demanda y visor ampliado ───────────────────────── */
  // Los paneles de herramientas son únicos y van después del visor: se desplazan en el flujo y nunca lo cubren.
  // Solo uno abierto a la vez; el estado se conserva al cambiar de pieza.
  const panelesHerramienta = ['panel-referencias', 'panel-fabricacion'].map(id => document.getElementById(id)).filter(Boolean);
  let panelAbierto = null;
  function colocarFabricacion() {
    const cabecera = activa?.querySelector(':scope > .pieza-cabecera');
    if (!cabecera) { panelesHerramienta.forEach(panel => { panel.hidden = true; }); return; }
    let destino = activa.querySelector(':scope > .pieza-cuerpo') || cabecera;
    for (const panel of panelesHerramienta) {
      if (destino.nextElementSibling !== panel) destino.after(panel);
      destino = panel;
      panel.hidden = panel.id !== panelAbierto;
    }
    document.getElementById('nombre-pieza-fabricacion').textContent = activa.dataset.titulo || activa.dataset.nombre;
    document.querySelectorAll('.accion-herramienta').forEach(boton => boton.setAttribute('aria-expanded', String(boton.dataset.panel === panelAbierto)));
    if (panelAbierto === 'panel-referencias') window.referenciasTaller?.mostrar(activa);
  }
  function abrirPanel(id, enfocar) {
    const anterior = panelAbierto;
    panelAbierto = id;
    colocarFabricacion();
    if (!enfocar) return;
    if (id) document.getElementById(id).querySelector('h3')?.focus();
    else activa?.querySelector(`.accion-herramienta[data-panel="${anterior}"]`)?.focus();
  }
  document.addEventListener('click', evento => {
    const herramienta = evento.target.closest('.accion-herramienta');
    if (herramienta) abrirPanel(panelAbierto === herramienta.dataset.panel ? null : herramienta.dataset.panel, true);
    else if (evento.target.closest('.cerrar-herramienta')) abrirPanel(null, true);
    else if (evento.target.closest('.accion-ampliar')) ampliarVisor(!raiz.classList.contains('visor-amplio'), true);
  });
  panelesHerramienta.forEach(panel => panel.addEventListener('keydown', evento => { if (evento.key === 'Escape') abrirPanel(null, true); }));

  function ampliarVisor(amplio, guardar) {
    raiz.classList.toggle('visor-amplio', amplio);
    document.querySelectorAll('.accion-ampliar').forEach(boton => {
      boton.setAttribute('aria-pressed', String(amplio));
      boton.textContent = amplio ? 'Mostrar lista de piezas' : 'Ampliar visor';
    });
    if (guardar) try { localStorage.setItem(CLAVE_AMPLIO, amplio ? '1' : '0'); } catch (_) { /* preferencia opcional */ }
    try { estados.get(activa)?.marco?.contentWindow?.dispatchEvent(new Event('resize')); } catch (_) { /* marco aislado */ }
  }

  /* ── Navegación ──────────────────────────────────────────────────────── */
  const esDiseno = seccion => seccion.dataset.grupo !== GRUPO_COMPOSICION && seccion.dataset.grupo !== 'Probetas';
  const seccionesDiseno = secciones.filter(esDiseno);
  const seccionesComposicion = secciones.filter(seccion => seccion.dataset.grupo === GRUPO_COMPOSICION);
  const gruposDe = lista => lista.reduce((grupos, seccion) => (grupos.includes(seccion.dataset.grupo) ? grupos : [...grupos, seccion.dataset.grupo]), []);
  let filtro, filtroNivel, estadoFiltro, botonLimpiar, botonAbrir, nombreActual, contenidoBarra, catalogo;

  function construirIndiceProbetas() {
    const indice = document.getElementById('indice-probetas');
    const estado = document.getElementById('estado-probetas');
    if (!indice || !estado) return;
    const probetas = secciones.filter(seccion => seccion.dataset.grupo === 'Probetas');
    const filtroNivel = el('select', { id: 'filtro-nivel-probetas' }, [
      el('option', { value: '', texto: 'Todos los niveles' }),
      ...Object.keys(NIVELES).map(nivel => el('option', { value: nivel, texto: ETIQUETA_NIVEL[nivel] }))
    ]);
    const etiquetaFiltro = el('label', { class: 'filtro-nivel-probetas' }, [el('span', { texto: 'Filtrar por nivel' }), filtroNivel]);
    indice.before(el('div', { class: 'filtros-probetas' }, [etiquetaFiltro]));
    const tarjetas = [];
    for (const seccion of probetas) {
      const datos = seccion.dataset;
      const enlace = el('a', {
        href: `#${seccion.id}`,
        'aria-label': `Abrir ${datos.nombre} en el Taller`
      }, [
        el('span', { texto: 'Abrir probeta' }),
        el('span', { class: 'nav-borrador', hidden: true, texto: 'Cambios sin guardar' })
      ]);
      estados.get(seccion).enlace = enlace;
      const tarjeta = el('article', { class: 'ficha tarjeta-probeta', 'data-nivel': datos.nivel }, [
        el('h3', { texto: datos.nombre }),
        el('p', { class: 'subtitulo-probeta', texto: subtituloVisible(datos) }),
        construirIndicadores(datos, 'ficha', seccion.id),
        enlace
      ]);
      tarjetas.push(tarjeta);
      indice.append(tarjeta);
    }
    const actualizarFiltro = () => {
      const nivel = filtroNivel.value;
      let visibles = 0;
      tarjetas.forEach(tarjeta => {
        const coincide = !nivel || tarjeta.dataset.nivel === nivel;
        tarjeta.hidden = !coincide;
        if (coincide) visibles += 1;
      });
      estado.textContent = visibles
        ? `${visibles} de ${probetas.length} probetas · nivel ${nivel || 'todos'}.`
        : 'No hay probetas con ese nivel.';
    };
    filtroNivel.addEventListener('change', actualizarFiltro);
    actualizarFiltro();
  }

  function listaNavegacion(lista, etiqueta) {
    const navegacion = el('nav', { 'aria-label': etiqueta });
    for (const grupo of gruposDe(lista)) {
      const items = el('ul', { class: 'nav-lista' });
      lista.filter(seccion => seccion.dataset.grupo === grupo).forEach(seccion => {
        const d = seccion.dataset;
        const enlace = el('a', { href: `#${seccion.id}`, 'data-id': seccion.id }, [
          el('span', { class: 'nav-estado', 'data-nivel': d.nivel, 'aria-hidden': 'true' }),
          el('span', { class: 'nav-texto' }, [
            el('span', { class: 'nav-nombre', texto: d.nombre }),
            el('span', { class: 'nav-sub', texto: subtituloVisible(d) }),
            construirIndicadores(d, 'lista', seccion.id),
            el('span', { class: 'nav-borrador', hidden: true, texto: 'Cambios sin guardar' })
          ])
        ]);
        estados.get(seccion).enlace = enlace;
        items.append(el('li', {}, [enlace]));
      });
      navegacion.append(el('section', { class: 'nav-grupo nav-grupo-modelos' }, [el('h2', { texto: grupo }), items]));
    }
    return navegacion;
  }

  function construirNavegacion() {
    // Vista Piezas: catálogo de Diseño con su buscador y su filtro por nivel.
    filtro = el('input', { type: 'search', id: 'filtro-piezas', placeholder: 'Buscar modelo o pieza', autocomplete: 'off', spellcheck: 'false' });
    filtroNivel = el('select', { id: 'filtro-nivel-piezas' }, [
      el('option', { value: '', texto: 'Todos los niveles' }),
      ...Object.keys(NIVELES).map(nivel => el('option', { value: nivel, texto: ETIQUETA_NIVEL[nivel] }))
    ]);
    estadoFiltro = el('span', { class: 'filtro-estado', role: 'status', 'aria-live': 'polite' });
    botonLimpiar = el('button', { type: 'button', class: 'accion-secundaria', texto: 'Limpiar filtros', hidden: true });
    const buscador = el('div', { class: 'buscador' }, [
      el('label', { for: 'filtro-piezas', texto: 'Buscar pieza' }), filtro,
      el('label', { class: 'filtro-nivel', for: 'filtro-nivel-piezas' }, [el('span', { texto: 'Nivel del modelo' }), filtroNivel]),
      el('div', { class: 'filtro-resultado' }, [estadoFiltro, botonLimpiar])
    ]);
    catalogo = document.getElementById('catalogo-piezas');
    catalogo.append(buscador, listaNavegacion(seccionesDiseno, 'Piezas del taller'),
      el('p', { class: 'nota-niveles', texto: 'Nivel = uso del modelo. La validación física se indica aparte, en la cabecera de cada pieza.' }));
    filtro.addEventListener('input', aplicarFiltro);
    filtroNivel.addEventListener('change', aplicarFiltro);
    filtro.addEventListener('keydown', evento => { if (evento.key === 'Escape') limpiarFiltro(); });
    botonLimpiar.addEventListener('click', () => { limpiarFiltro(); filtro.focus(); });

    // Lateral: solo las composiciones (las piezas de Diseño se eligen en Piezas) y la información técnica.
    nombreActual = el('strong', { id: 'pieza-actual' });
    botonAbrir = el('button', { type: 'button', class: 'abrir-piezas', 'aria-expanded': 'false', 'aria-controls': 'lista-piezas' }, [
      el('span', { texto: 'Modelo seleccionado' }), nombreActual, el('span', { class: 'abrir-flecha', 'aria-hidden': 'true', texto: '▾' })
    ]);
    const grupoDimensiones = el('section', { class: 'nav-grupo nav-grupo-dimensiones' }, [el('h2', { texto: 'Información técnica' }), abrirDimensiones]);
    abrirDimensiones.classList.add('boton-dimensiones-nav');
    const pie = el('div', { class: 'barra-pie' }, [grupoDimensiones]);
    contenidoBarra = el('div', { id: 'lista-piezas', class: 'barra-contenido' }, [
      el('div', { class: 'barra-lista' }, [listaNavegacion(seccionesComposicion, 'Composiciones del taller')])
    ]);
    barra.append(botonAbrir, contenidoBarra, pie);
    botonAbrir.addEventListener('click', () => abrirLista(botonAbrir.getAttribute('aria-expanded') !== 'true'));
    abrirLista(false);
    document.getElementById('abrir-dimensiones-piezas')?.addEventListener('click', () => abrirDimensiones.click());
  }

  function abrirLista(abierta) {
    botonAbrir.setAttribute('aria-expanded', String(abierta));
    barra.classList.toggle('abierta', abierta);
  }

  function limpiarFiltro() { filtro.value = ''; filtroNivel.value = ''; aplicarFiltro(); }

  function aplicarFiltro() {
    const terminos = normalizar(filtro.value).split(/\s+/).filter(Boolean);
    let visibles = 0;
    catalogo.querySelectorAll('.nav-grupo-modelos').forEach(grupo => {
      let enGrupo = 0;
      grupo.querySelectorAll('li').forEach(item => {
        const enlace = item.firstElementChild;
        const texto = normalizar(`${enlace.querySelector('.nav-nombre').textContent} ${enlace.querySelector('.nav-sub').textContent} ${enlace.querySelector('.indicadores').textContent} ${enlace.dataset.id} ${enlace.querySelector('.nav-nivel').dataset.nivel}`);
        const coincide = terminos.every(termino => texto.includes(termino)) && (!filtroNivel.value || enlace.querySelector('.nav-nivel').dataset.nivel === filtroNivel.value);
        item.hidden = !coincide;
        if (coincide) enGrupo += 1;
      });
      grupo.hidden = enGrupo === 0;
      visibles += enGrupo;
    });
    const total = seccionesDiseno.length;
    botonLimpiar.hidden = !terminos.length && !filtroNivel.value;
    estadoFiltro.textContent = !terminos.length && !filtroNivel.value ? '' : visibles ? `${visibles} de ${total} elementos · nivel ${filtroNivel.value || 'todos'}` : 'Sin coincidencias.';
  }

  document.addEventListener('click', evento => {
    const enlace = evento.target.closest('a[href^="#"]');
    if (!enlace || evento.defaultPrevented || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey || evento.button || enlace.target === '_blank' || enlace.hasAttribute('download')) return;
    if (enlace === saltar) {
      evento.preventDefault();
      enfocarContenido();
      return;
    }
    if (![...secciones, ...vistas].some(seccion => `#${seccion.id}` === enlace.hash)) return;
    evento.preventDefault();
    // Los enlaces de Fabricación llevan a la pieza con «Preparar fabricación» abierto (mismo panel que el botón de la cabecera).
    if (enlace.dataset.preparar !== undefined) panelAbierto = 'panel-fabricacion';
    abrirLista(false);
    if (location.hash !== enlace.hash) history.pushState(null, '', enlace.hash);
    mostrarVista(true);
  });

  /* ── Selección de la pieza visible ───────────────────────────────────── */
  let activa = null;
  function actualizarTitulo() {
    const hayBorrador = [...estados.values()].some(registro => registro.borrador);
    const nombre = !panelDimensiones.hidden ? 'Dimensiones y materiales' : vistaGeneral?.querySelector('h2')?.textContent || activa?.dataset.nombre;
    document.title = `${hayBorrador ? '● ' : ''}${nombre ? `${nombre} · ` : ''}${TITULO}`;
  }

  function mostrarPieza() {
    const seleccion = secciones.find(seccion => `#${seccion.id}` === location.hash) || ultimaPieza || secciones[0];
    secciones.forEach(seccion => {
      const esta = seccion === seleccion;
      seccion.hidden = !esta;
      const enlace = estados.get(seccion).enlace;
      if (enlace) {
        if (esta) enlace.setAttribute('aria-current', 'page');
        else enlace.removeAttribute('aria-current');
      }
      if (esta) cargar(seccion); else descargar(seccion);
    });
    // Si vienes de una composición, la pieza ofrece volver a ella; abrir otra composición reinicia el contexto.
    if (seleccion.dataset.grupo === GRUPO_COMPOSICION) composicionOrigen = null;
    else if (activa && activa !== seleccion && activa.dataset.grupo === GRUPO_COMPOSICION) composicionOrigen = activa;
    const volver = seleccion.querySelector('.volver-composicion');
    if (volver) {
      volver.hidden = !composicionOrigen;
      if (composicionOrigen) {
        volver.href = `#${composicionOrigen.id}`;
        volver.textContent = `← Volver a la composición «${composicionOrigen.dataset.nombre}»`;
      }
    }
    activa = seleccion;
    ultimaPieza = activa;
    espacio.classList.toggle('sin-lateral', esDiseno(activa));
    // Diseño y Composiciones reabren la última pieza vista de su área.
    if (activa.dataset.grupo === GRUPO_COMPOSICION) enlaceComposiciones.setAttribute('href', `#${activa.id}`);
    else if (activa.dataset.grupo !== 'Probetas') { enlaceDiseno.setAttribute('href', `#${activa.id}`); enlaceEditor.setAttribute('href', `#${activa.id}`); } // setAttribute: asignar .hash vuelve absoluto el href y el manejador de clics (a[href^="#"]) deja de interceptarlo
    nombreActual.textContent = activa.dataset.nombre;
    colocarFabricacion();
    actualizarTitulo();
    principal.scrollTop = 0;
    // Los visores calculan su tamaño al recibir resize, también al mostrarse de nuevo.
    try {
      const marco = estados.get(activa).marco;
      if (marco && marco.contentWindow) marco.contentWindow.dispatchEvent(new Event('resize'));
    } catch (_) { /* los enlaces directos siguen disponibles */ }
    const enlaceActivo = estados.get(activa).enlace;
    if (modoFijo() && enlaceActivo?.closest('.barra-piezas') && enlaceActivo.scrollIntoView) enlaceActivo.scrollIntoView({ block: 'nearest' });
  }

  function destinoContenido() {
    if (!panelDimensiones.hidden) return document.getElementById('titulo-dimensiones');
    return vistaGeneral?.querySelector('h2') || activa?.querySelector('h2') || principal;
  }

  function actualizarSalto() {
    const destino = destinoContenido();
    destino.tabIndex = -1;
    saltar.hash = `#${destino.id}`;
  }

  function enfocarContenido() {
    const destino = destinoContenido();
    destino.tabIndex = -1;
    destino.focus({ preventScroll: true });
    if (!modoFijo()) destino.scrollIntoView({ block: 'start' });
  }

  // La sección activa se deduce de lo que se muestra, no de la URL: así coincide siempre con la vista.
  /* ── Asistente «Nuevo proyecto» ──────────────────────────────────────────
   * Es una vista general más (#nuevo-proyecto): comparte enrutado, historial y barra con el resto.
   * Cancelar es un enlace a la ruta desde la que se abrió; las piezas con borrador (data-conservar) siguen cargadas. */
  // Límites reales: el Taller no crea proyectos ni piezas nuevas; solo hay destinos existentes.
  const TIPOS_NUEVO = {
    robotica: {
      limite: 'Crear un proyecto de robótica todavía no es posible en el Taller: no hay asistente ni almacenamiento de proyectos nuevos. El proyecto abierto sigue siendo Prototipo 00.',
      destinos: [['#composicion-caja', 'Ver la caja de la base del Prototipo 00'], ['#inventario', 'Consultar el inventario']]
    },
    objeto: {
      limite: 'Crear un objeto o conjunto nuevo todavía no es posible en el Taller: solo se consultan las composiciones existentes del Prototipo 00, que no se pueden duplicar como proyecto nuevo.',
      destinos: [['#composicion-caja', 'Ver las composiciones existentes']]
    }
  };
  const AVISO_PIEZA = 'Has elegido «Pieza independiente». El Taller aún no crea piezas nuevas ni las guarda como proyecto aparte: este es el editor de la placa P00-P, la única pieza editable con visor y versiones guardadas en este navegador.';
  let origenNuevo = '#placa';
  let avisoPendiente = '';

  function mostrarAviso(texto) {
    document.getElementById('texto-aviso-nuevo-proyecto').textContent = texto || '';
    avisoNuevo.hidden = !texto;
  }

  function reiniciarNuevoProyecto() {
    formNuevo.reset();
    continuarNuevo.disabled = true;
    document.getElementById('ayuda-continuar').hidden = false;
    limiteNuevo.hidden = true;
    limiteNuevo.replaceChildren();
  }

  formNuevo.addEventListener('change', () => {
    continuarNuevo.disabled = !formNuevo.elements['tipo-proyecto'].value;
    document.getElementById('ayuda-continuar').hidden = !continuarNuevo.disabled;
    limiteNuevo.hidden = true;
  });
  formNuevo.addEventListener('submit', evento => {
    evento.preventDefault();
    const tipo = formNuevo.elements['tipo-proyecto'].value;
    if (!tipo) return;
    if (tipo === 'pieza') {
      avisoPendiente = AVISO_PIEZA;
      history.pushState(null, '', '#placa');
      mostrarVista(true);
      return;
    }
    const datos = TIPOS_NUEVO[tipo];
    limiteNuevo.replaceChildren(
      el('h3', { texto: 'Aún no disponible' }), el('p', { texto: datos.limite }),
      el('ul', {}, datos.destinos.map(([href, texto]) => el('li', {}, [el('a', { href, texto })])))
    );
    limiteNuevo.hidden = false;
    limiteNuevo.focus();
  });
  document.getElementById('cerrar-aviso-nuevo-proyecto').addEventListener('click', () => { mostrarAviso(''); activa?.querySelector('h2')?.focus(); });

  function seccionPrincipal() {
    if (!panelDimensiones.hidden) return 'fabricacion';
    if (vistaGeneral) return SECCION_DE_VISTA[vistaGeneral.id];
    if (!activa) return null;
    if (activa.dataset.grupo === GRUPO_COMPOSICION) return 'composiciones';
    return activa.dataset.grupo === 'Probetas' ? 'pruebas' : 'diseno';
  }

  // Guardado: el modelo lo admite si su vista integrada expone guardarVersion (hoy, la placa P00-P).
  function apiGuardado(seccion) {
    try { const api = estados.get(seccion)?.marco?.contentWindow?.fabricacionTaller; return typeof api?.guardarVersion === 'function' ? api : null; } catch (_) { return null; }
  }

  /* Estado del borrador, siempre visible junto a «Guardar versión» (no depende de ayudas emergentes):
   * guardando · fallo · cambios sin guardar · versión guardada (con su ruta) · sin cambios. */
  function actualizarEstadoBorrador() {
    const registro = activa && estados.get(activa);
    if (!registro || formGuardar.hidden) { estadoGuardar.hidden = true; return; }
    const g = registro.guardada;
    let estado, texto, exportar = false;
    if (registro.guardando) { estado = 'guardando'; texto = 'Guardando en el repositorio…'; }
    else if (registro.fallo) { estado = 'error'; texto = `${registro.fallo}`; exportar = true; }
    else if (registro.borrador) {
      estado = 'pendiente'; exportar = true;
      texto = `Borrador con cambios sin guardar.${g ? ` Última versión guardada: V${g.numero} en ${g.ruta}.` : ' Guarda una versión o exporta una copia antes de salir.'}`;
    } else if (g) { estado = 'guardado'; texto = `V${g.numero} guardada en ${g.ruta}. Falta hacer commit y push.`; }
    else { estado = 'limpio'; texto = 'Sin cambios pendientes.'; }
    estadoGuardar.dataset.estado = estado;
    textoEstadoGuardar.textContent = texto;
    botonCopiaGuardar.hidden = !exportar;
    estadoGuardar.hidden = false;
  }

  function actualizarSubbarra() {
    const diseno = seccionPrincipal() === 'diseno' && panelDimensiones.hidden;
    navDiseno.hidden = !diseno;
    navDiseno.querySelectorAll('a').forEach(enlace => {
      const actual = enlace.dataset.sub === 'piezas' ? vistaGeneral?.id === 'piezas' : Boolean(activa && esDiseno(activa));
      if (actual) enlace.setAttribute('aria-current', 'page'); else enlace.removeAttribute('aria-current');
    });
    const api = diseno && activa && esDiseno(activa) ? apiGuardado(activa) : null;
    const visible = Boolean(api);
    if (visible && formGuardar.hidden) notaGuardar.value = api.nota();
    formGuardar.hidden = !visible;
    actualizarEstadoBorrador();
    medirCabecera();
  }

  // «Guardar versión» escribe un archivo en el repositorio a través del servicio local; el resultado queda en el estado visible.
  formGuardar.addEventListener('submit', async evento => {
    evento.preventDefault();
    const pieza = activa;
    const api = pieza && apiGuardado(pieza);
    const registro = estados.get(pieza);
    if (!api || !registro || registro.guardando) return;
    api.establecerNota(notaGuardar.value);
    registro.guardando = true; registro.fallo = '';
    botonGuardar.disabled = true;
    actualizarEstadoBorrador();
    try {
      const resultado = await api.guardarVersion();
      if (resultado.guardada) registro.guardada = { numero: resultado.numero, ruta: resultado.ruta };
      else if (resultado.fallo) registro.fallo = resultado.mensaje;
      else registro.fallo = '';
    } catch (error) {
      registro.fallo = `No se pudo guardar: ${error.message} El borrador se conserva; puedes exportar la copia JSON.`;
    } finally {
      registro.guardando = false;
      botonGuardar.disabled = false;
      actualizarEstadoBorrador();
    }
  });
  // La nota de la subbarra forma parte del borrador: se refleja en el editor al escribir, para que cuente como cambio pendiente.
  notaGuardar.addEventListener('input', () => { const api = activa && apiGuardado(activa); if (api) api.establecerNota(notaGuardar.value); });
  botonCopiaGuardar.addEventListener('click', () => { const api = activa && apiGuardado(activa); if (api) api.exportarCopia(); });

  function actualizarBarraPrincipal() {
    const actual = seccionPrincipal();
    // El asistente no es una de las seis secciones: se marca su botón y ninguna sección.
    if (vistaGeneral?.id === 'nuevo-proyecto' && panelDimensiones.hidden) accesoNuevo.setAttribute('aria-current', 'page');
    else accesoNuevo.removeAttribute('aria-current');
    enlacesVistas.forEach(enlace => {
      if (enlace.dataset.vista === actual) enlace.setAttribute('aria-current', 'page');
      else enlace.removeAttribute('aria-current');
    });
    actualizarSubbarra();
  }

  // Una misma transición sirve para enlaces, URL inicial y navegación Atrás/Adelante.
  function mostrarVista(enfocar = false) {
    if (!panelDimensiones.hidden) {
      cerrarDimensiones.click();
      if (enfocar) enfocarContenido();
      return;
    }
    const anterior = vistaGeneral;
    vistaGeneral = vistas.find(vista => `#${vista.id}` === location.hash) || null;
    vistas.forEach(vista => { vista.hidden = vista !== vistaGeneral; });
    espacio.hidden = Boolean(vistaGeneral);
    generales.hidden = !vistaGeneral;
    if (vistaGeneral) {
      for (const seccion of secciones) {
        seccion.hidden = true;
        estados.get(seccion).enlace?.removeAttribute('aria-current');
        descargar(seccion);
      }
      activa = null;
      colocarFabricacion();
      if (vistaGeneral !== anterior) generales.scrollTop = 0;
      actualizarTitulo();
    } else mostrarPieza();
    rutaActual = location.hash;
    if (vistaGeneral?.id === 'nuevo-proyecto') {
      if (anterior?.id !== 'nuevo-proyecto') reiniciarNuevoProyecto();
      cancelarNuevo.setAttribute('href', origenNuevo);
    } else {
      origenNuevo = activa ? `#${activa.id}` : (vistaGeneral ? `#${vistaGeneral.id}` : '#placa');
    }
    mostrarAviso(avisoPendiente);
    avisoPendiente = '';
    actualizarBarraPrincipal();
    actualizarSalto();
    if (enfocar) enfocarContenido();
  }

  secciones.forEach(construirPieza);
  construirIndiceProbetas();
  construirNavegacion();
  consultaFijo.addEventListener('change', aplicarModo);
  const cambiarRuta = () => { if (location.hash !== rutaActual) mostrarVista(true); };
  window.addEventListener('hashchange', cambiarRuta);
  window.addEventListener('popstate', cambiarRuta);
  // dimensiones-taller.js conserva el renderizado; esta capa coordina el retorno y el foco.
  // Pulsar de nuevo el botón de la cabecera vuelve a la vista anterior.
  abrirDimensiones.addEventListener('click', evento => {
    if (abrirDimensiones.getAttribute('aria-expanded') === 'true') {
      evento.stopImmediatePropagation();
      cerrarDimensiones.click();
      return;
    }
    generales.hidden = true;
    abrirDimensiones.setAttribute('aria-expanded', 'true');
    actualizarBarraPrincipal();
    actualizarSalto();
    actualizarTitulo();
  });
  cerrarDimensiones.addEventListener('click', () => {
    abrirDimensiones.setAttribute('aria-expanded', 'false');
    mostrarVista();
    if (vistaGeneral) enfocarContenido(); // sin lista de piezas visible, el foco vuelve al título de la sección
  });
  // Fabricación reutiliza el panel de dimensiones existente.
  document.getElementById('abrir-dimensiones-fabricacion')?.addEventListener('click', () => abrirDimensiones.click());
  const cabecera = document.querySelector('.cabecera-taller');
  const subbarra = document.getElementById('subbarra');
  function medirCabecera() {
    raiz.style.setProperty('--alto-cabecera-solo', `${cabecera.offsetHeight}px`);
    // En estrecho la subbarra se desplaza con la página y no resta alto al visor.
    raiz.style.setProperty('--alto-cabecera', `${cabecera.offsetHeight + (getComputedStyle(subbarra).position === 'sticky' ? subbarra.offsetHeight : 0)}px`);
  }
  if (window.ResizeObserver) { const observador = new ResizeObserver(medirCabecera); observador.observe(cabecera); observador.observe(subbarra); }
  window.addEventListener('resize', medirCabecera);
  medirCabecera();
  try { ampliarVisor(localStorage.getItem(CLAVE_AMPLIO) === '1', false); } catch (_) { ampliarVisor(false, false); }
  aplicarModo();
  mostrarVista();
})();
