/* Taller 3D · estructura común.
 * Cada pieza es una <section class="pieza" data-*> en taller-3d.html. Este script genera a partir de ella:
 *   la navegación lateral (grupos, estado, búsqueda), la cabecera de la pieza, el inspector con sus documentos
 *   y la carga diferida del visor. Añadir una pieza = añadir su sección; no hay que tocar este archivo.
 *
 * data-grupo, data-nombre, data-sub  → entrada de la navegación
 * data-tipo, data-titulo             → sobretítulo y encabezado de la pieza
 * data-estado, data-nivel            → etiqueta de estado (editable | consulta | estudio | anterior)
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
  const enlaceTaller = enlacesVistas.find(enlace => enlace.dataset.vista === 'taller');
  const saltar = document.querySelector('.saltar');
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
  // Qué puede hacer quien usa el taller con cada nivel. No dice nada sobre validación física.
  const USO_NIVEL = {
    editable: 'Modelo editable: cambia sus parámetros en el panel de edición, guarda versiones y prepara la exportación.',
    consulta: 'Referencia de consulta: sirve para medir y comparar; no se edita desde el taller.',
    estudio: 'Estudio conceptual: explora la propuesta y sus variantes; no es una pieza lista para fabricar.',
    anterior: 'Versión anterior: se conserva como antecedente; no la combines con las versiones actuales.'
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
    // Nivel del modelo (qué se puede hacer con él) y validación física (qué se ha comprobado) son ejes distintos.
    const etiquetas = el('div', { class: 'pieza-etiquetas' }, [
      el('span', { class: 'estado-pieza', 'data-nivel': d.nivel, 'aria-label': `Nivel del modelo: ${d.nivel}` }, [
        `Nivel: ${NIVELES[d.nivel] || d.nivel}`
      ]),
      el('span', { class: 'estado-validacion' }, [
        el('span', { class: 'estado-validacion-titulo', texto: 'Validación física:' }), d.validacion || VALIDACION_FALLBACK
      ])
    ]);
    // Herramientas de la pieza: cada una abre un único panel bajo el visor (nunca lo cubre).
    const acciones = el('div', { class: 'pieza-acciones' }, [
      el('button', {
        type: 'button', class: 'accion-herramienta', 'data-panel': 'panel-referencias', 'aria-expanded': 'false', 'aria-controls': 'panel-referencias',
        texto: 'Comparar con comerciales'
      }),
      el('button', {
        type: 'button', class: 'accion-herramienta accion-fabricacion', 'data-panel': 'panel-fabricacion', 'aria-expanded': 'false', 'aria-controls': 'panel-fabricacion',
        texto: 'Material y exportación'
      }),
      el('button', {
        type: 'button', class: 'accion-ampliar', 'aria-pressed': 'false', title: 'Oculta la lista de piezas para dar más anchura al visor',
        texto: 'Ampliar visor'
      })
    ]);
    const ayuda = seccion.querySelector(':scope > .ayuda-pieza');
    // Contexto: de qué composición vienes (si procede) y qué permite hacer el nivel de este modelo.
    const volver = el('a', { class: 'volver-composicion', href: '#', hidden: true });
    const uso = el('p', { class: 'pieza-uso', 'data-nivel': d.nivel, texto: USO_NIVEL[d.nivel] || '' });
    const titulos = el('div', { class: 'pieza-titulos' }, [volver, el('p', { class: 'eyebrow', texto: tipoVisible(d) }), titulo, etiquetas, uso]);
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
      'aria-label': `Abrir ${d.nombre} en una pestaña nueva`, texto: 'Abrir en pestaña ↗'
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
      cuerpo.dataset.inspector = '';
    } else if (ayuda) {
      // Sin inspector propio, la ayuda queda como subtítulo compacto de la cabecera.
      titulos.append(ayuda);
    }
    seccion.append(cuerpo);
    marco.addEventListener('load', () => {
      if (!marco.getAttribute('src') || marco.getAttribute('src') === 'about:blank') return;
      registro.cargado = true;
      cargando.hidden = true;
      clearTimeout(registro.espera);
      enviarModo(marco);
      if (d.conservar !== undefined) vigilarBorrador(seccion, registro);
      try { marco.contentWindow.dispatchEvent(new Event('resize')); } catch (_) { /* marco aislado */ }
    });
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
  const seccionesLaterales = secciones.filter(seccion => seccion.dataset.grupo !== 'Probetas');
  const claveGrupos = [];
  seccionesLaterales.forEach(seccion => { if (!claveGrupos.includes(seccion.dataset.grupo)) claveGrupos.push(seccion.dataset.grupo); });
  let filtro, filtroNivel, estadoFiltro, botonLimpiar, botonAbrir, nombreActual, contenidoBarra;

  function construirIndiceProbetas() {
    const indice = document.getElementById('indice-probetas');
    const estado = document.getElementById('estado-probetas');
    if (!indice || !estado) return;
    const probetas = secciones.filter(seccion => seccion.dataset.grupo === 'Probetas');
    const filtroNivel = el('select', { id: 'filtro-nivel-probetas' }, [
      el('option', { value: '', texto: 'Todos los niveles' }),
      ...Object.keys(NIVELES).map(nivel => el('option', { value: nivel, texto: nivel }))
    ]);
    const etiquetaFiltro = el('label', { class: 'filtro-nivel-probetas' }, [el('span', { texto: 'Filtrar por nivel' }), filtroNivel]);
    indice.before(el('div', { class: 'filtros-probetas' }, [etiquetaFiltro]));
    const tarjetas = [];
    for (const seccion of probetas) {
      const datos = seccion.dataset;
      const validacion = datos.validacion || VALIDACION_FALLBACK;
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
        el('span', { class: 'nivel-modelo', 'data-nivel': datos.nivel, texto: `Nivel: ${datos.nivel}` }),
        el('p', { class: 'estado-validacion-ficha', texto: `Validación física: ${validacion}` }),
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

  function construirNavegacion() {
    nombreActual = el('strong', { id: 'pieza-actual' });
    botonAbrir = el('button', { type: 'button', class: 'abrir-piezas', 'aria-expanded': 'false', 'aria-controls': 'lista-piezas' }, [
      el('span', { texto: 'Modelo seleccionado' }), nombreActual, el('span', { class: 'abrir-flecha', 'aria-hidden': 'true', texto: '▾' })
    ]);
    filtro = el('input', { type: 'search', id: 'filtro-piezas', placeholder: 'Buscar modelo o composición', autocomplete: 'off', spellcheck: 'false' });
    filtroNivel = el('select', { id: 'filtro-nivel-piezas' }, [
      el('option', { value: '', texto: 'Todos los niveles' }),
      ...Object.keys(NIVELES).map(nivel => el('option', { value: nivel, texto: nivel }))
    ]);
    estadoFiltro = el('span', { class: 'filtro-estado', role: 'status', 'aria-live': 'polite' });
    botonLimpiar = el('button', { type: 'button', class: 'accion-secundaria', texto: 'Limpiar filtros', hidden: true });
    const buscador = el('div', { class: 'buscador' }, [
      el('label', { for: 'filtro-piezas', texto: 'Buscar pieza o composición' }), filtro,
      el('label', { class: 'filtro-nivel', for: 'filtro-nivel-piezas' }, [el('span', { texto: 'Nivel del modelo' }), filtroNivel]),
      el('div', { class: 'filtro-resultado' }, [estadoFiltro, botonLimpiar])
    ]);
    const navegacion = el('nav', { 'aria-label': 'Piezas y recursos del taller' });
    for (const grupo of claveGrupos) {
      const lista = el('ul', { class: 'nav-lista' });
      seccionesLaterales.filter(seccion => seccion.dataset.grupo === grupo).forEach(seccion => {
        const d = seccion.dataset;
        const validacion = d.validacion || VALIDACION_FALLBACK;
        const enlace = el('a', { href: `#${seccion.id}`, 'data-id': seccion.id }, [
          el('span', { class: 'nav-estado', 'data-nivel': d.nivel, 'aria-hidden': 'true' }),
          el('span', { class: 'nav-texto' }, [
            el('span', { class: 'nav-nombre', texto: d.nombre }),
            el('span', { class: 'nav-sub', texto: subtituloVisible(d) }),
            el('span', { class: 'nav-nivel', 'data-nivel': d.nivel, texto: `Nivel: ${d.nivel}` }),
            // La validación se lee en la cabecera de la pieza; aquí solo la anuncia el lector y la usa la búsqueda.
            el('span', { class: 'nav-validacion solo-lectores', texto: `Validación física: ${validacion}` }),
            el('span', { class: 'nav-borrador', hidden: true, texto: 'Cambios sin guardar' })
          ])
        ]);
        estados.get(seccion).enlace = enlace;
        lista.append(el('li', {}, [enlace]));
      });
      navegacion.append(el('section', { class: 'nav-grupo nav-grupo-modelos' }, [el('h2', { texto: grupo }), lista]));
    }
    // Las vistas principales (Taller, Probetas, Inventario, Prestaciones) se quedan en la barra superior global;
    // aquí solo va la información técnica, separada de esa navegación.
    const grupoDimensiones = el('section', { class: 'nav-grupo nav-grupo-dimensiones' }, [el('h2', { texto: 'Información técnica' }), abrirDimensiones]);
    abrirDimensiones.classList.add('boton-dimensiones-nav');
    // Pie de la barra lateral: información técnica siempre a la vista, también en móvil (fuera de la lista plegable).
    const pie = el('div', { class: 'barra-pie' }, [grupoDimensiones]);
    contenidoBarra = el('div', { id: 'lista-piezas', class: 'barra-contenido' }, [
      buscador, el('div', { class: 'barra-lista' }, [navegacion]),
      el('p', { class: 'nota-niveles', texto: 'Nivel = uso del modelo. La validación física se indica aparte, en la cabecera de cada pieza.' })
    ]);
    barra.append(botonAbrir, contenidoBarra, pie);

    botonAbrir.addEventListener('click', () => abrirLista(botonAbrir.getAttribute('aria-expanded') !== 'true'));
    filtro.addEventListener('input', aplicarFiltro);
    filtroNivel.addEventListener('change', aplicarFiltro);
    filtro.addEventListener('keydown', evento => { if (evento.key === 'Escape') limpiarFiltro(); });
    botonLimpiar.addEventListener('click', () => { limpiarFiltro(); filtro.focus(); });
    abrirLista(false);
  }

  function abrirLista(abierta) {
    botonAbrir.setAttribute('aria-expanded', String(abierta));
    barra.classList.toggle('abierta', abierta);
  }

  function limpiarFiltro() { filtro.value = ''; filtroNivel.value = ''; aplicarFiltro(); }

  function aplicarFiltro() {
    const terminos = normalizar(filtro.value).split(/\s+/).filter(Boolean);
    let visibles = 0;
    barra.querySelectorAll('.nav-grupo-modelos').forEach(grupo => {
      let enGrupo = 0;
      grupo.querySelectorAll('li').forEach(item => {
        const enlace = item.firstElementChild;
        const texto = normalizar(`${enlace.querySelector('.nav-nombre').textContent} ${enlace.querySelector('.nav-sub').textContent} ${enlace.querySelector('.nav-validacion').textContent} ${enlace.dataset.id} ${enlace.querySelector('.nav-nivel').dataset.nivel}`);
        const coincide = terminos.every(termino => texto.includes(termino)) && (!filtroNivel.value || enlace.querySelector('.nav-nivel').dataset.nivel === filtroNivel.value);
        item.hidden = !coincide;
        if (coincide) enGrupo += 1;
      });
      grupo.hidden = enGrupo === 0;
      visibles += enGrupo;
    });
    const total = seccionesLaterales.length;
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
    enlaceTaller.hash = `#${activa.id}`;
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
    enlacesVistas.forEach(enlace => {
      if (enlace.dataset.vista === (vistaGeneral?.id || 'taller')) enlace.setAttribute('aria-current', 'page');
      else enlace.removeAttribute('aria-current');
    });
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
    actualizarSalto();
    actualizarTitulo();
  });
  cerrarDimensiones.addEventListener('click', () => {
    abrirDimensiones.setAttribute('aria-expanded', 'false');
    mostrarVista();
  });
  const cabecera = document.querySelector('.cabecera-taller');
  const medirCabecera = () => raiz.style.setProperty('--alto-cabecera', `${cabecera.offsetHeight}px`);
  if (window.ResizeObserver) new ResizeObserver(medirCabecera).observe(cabecera);
  window.addEventListener('resize', medirCabecera);
  medirCabecera();
  try { ampliarVisor(localStorage.getItem(CLAVE_AMPLIO) === '1', false); } catch (_) { ampliarVisor(false, false); }
  aplicarModo();
  mostrarVista();
})();
