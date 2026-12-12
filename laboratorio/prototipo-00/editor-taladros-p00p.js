/* Controles de agujeros de P00-P. El editor principal conserva el estado geométrico.
 *
 * Qué significa cada diámetro (los tres tipos ya existían; aquí solo se ayuda a elegirlos):
 *  · liso       → Ø del agujero pasante. Valores orientativos de paso para tornillo (serie media ISO 273).
 *  · piloto     → Ø del agujero que se imprime para roscar después con macho (broca de roscado métrica estándar).
 *  · roscado    → Ø nominal exterior de la rosca (M3 = 3 mm), con paso y holgura radial. Geometría de rosca impresa
 *                 experimental (uniones-p00-p.js): núcleo = Ø nominal − 1,0825 × paso; hueco libre = Ø nominal + 2 × holgura.
 * Ninguno de estos valores está validado en impresión: son punto de partida para una probeta. */
(function (root) {
  'use strict';

  // Medidas métricas. liso: paso medio ISO 273; piloto: broca de roscado estándar; d/paso: rosca métrica gruesa.
  const METRICAS = [
    { id: 'M2', texto: 'M2', d: 2, paso: .4, liso: 2.4, piloto: 1.6 },
    { id: 'M2,5', texto: 'M2,5', d: 2.5, paso: .45, liso: 2.9, piloto: 2.05 },
    { id: 'M3', texto: 'M3', d: 3, paso: .5, liso: 3.4, piloto: 2.5 },
    { id: 'M4', texto: 'M4', d: 4, paso: .7, liso: 4.5, piloto: 3.3 },
    { id: 'M5', texto: 'M5', d: 5, paso: .8, liso: 5.5, piloto: 4.2 },
    { id: 'M6', texto: 'M6', d: 6, paso: 1, liso: 6.6, piloto: 5 }
  ];
  const HABITUALES = [3, 4, 5, 6, 8, 10];
  const TIPOS = [
    ['liso', 'Agujero liso (pasante)'],
    ['piloto', 'Agujero para roscar con herramienta'],
    ['roscado', 'Rosca impresa · experimental']
  ];
  const num = valor => String(Math.round(valor * 100) / 100).replace('.', ',');
  const igual = (a, b) => Number.isFinite(a) && Math.abs(a - b) < 1e-6;
  const PLANTILLA = { diametro: 5, tipo: 'liso', paso: .5, holguraRadial: .15 };

  // Opciones de «Medida» según el tipo. valor: «m:M3» (métrica), «h:5» (habitual) o «personalizada».
  function opciones(tipo) {
    const lista = [['personalizada', 'Personalizada (escribe el diámetro)']];
    if (tipo === 'liso') {
      METRICAS.forEach(m => lista.push([`m:${m.id}`, `Paso para tornillo ${m.texto} · Ø${num(m.liso)} mm`]));
      HABITUALES.forEach(d => lista.push([`h:${d}`, `Medida habitual · Ø${num(d)} mm`]));
    } else if (tipo === 'piloto') {
      METRICAS.forEach(m => lista.push([`m:${m.id}`, `Para roscar ${m.texto} · broca Ø${num(m.piloto)} mm`]));
    } else {
      METRICAS.forEach(m => lista.push([`m:${m.id}`, `${m.texto} × ${num(m.paso)} · Ø nominal ${num(m.d)} mm`]));
    }
    return lista;
  }
  // Valores que impone una opción de «Medida» (null si es personalizada).
  function valoresDe(tipo, valor) {
    if (valor.startsWith('h:')) return { diametro: Number(valor.slice(2)) };
    const m = METRICAS.find(item => `m:${item.id}` === valor);
    if (!m) return null;
    if (tipo === 'liso') return { diametro: m.liso };
    if (tipo === 'piloto') return { diametro: m.piloto };
    return { diametro: m.d, paso: m.paso };
  }
  // Qué opción de «Medida» corresponde a unos valores ya existentes (los diseños guardados no almacenan la opción).
  function opcionDe(tipo, diametro, paso) {
    if (tipo === 'liso') {
      const m = METRICAS.find(item => igual(diametro, item.liso)); if (m) return `m:${m.id}`;
      const h = HABITUALES.find(d => igual(diametro, d)); return h ? `h:${h}` : 'personalizada';
    }
    if (tipo === 'piloto') { const m = METRICAS.find(item => igual(diametro, item.piloto)); return m ? `m:${m.id}` : 'personalizada'; }
    const m = METRICAS.find(item => igual(diametro, item.d) && igual(paso, item.paso)); return m ? `m:${m.id}` : 'personalizada';
  }
  function ayudaDiametro(tipo, diametro, paso, holgura) {
    if (!Number.isFinite(diametro)) return '';
    if (tipo === 'liso') return `Agujero pasante de Ø${num(diametro)} mm.`;
    if (tipo === 'piloto') return `Se imprime un agujero de Ø${num(diametro)} mm para roscarlo después con macho. No lleva rosca en el modelo.`;
    if (!Number.isFinite(paso)) return 'Ø nominal: exterior de la rosca (M3 = 3 mm).';
    const holguraRadial = Number.isFinite(holgura) ? holgura : .15;
    return `Ø nominal ${num(diametro)} mm = exterior de la rosca. Núcleo ≈ Ø${num(diametro - 1.082532 * paso)} mm; hueco libre Ø${num(diametro + 2 * holguraRadial)} mm (holgura radial ${num(holguraRadial)} mm). Rosca impresa experimental.`;
  }

  function crear({ contenedor, onChange }) {
    const metadatos = new WeakMap();
    let plantilla = () => ({ ...PLANTILLA });
    function renumerar() {
      [...contenedor.children].forEach((fila, indice) => {
        fila.setAttribute('aria-label', 'Taladro ' + (indice + 1));
        fila.querySelector('button').setAttribute('aria-label', 'Eliminar taladro ' + (indice + 1));
      });
    }

    function numero(fila, campo, texto, valor, { min = 0, step = 'any', max } = {}) {
      const label = document.createElement('label'), titulo = document.createElement('span'), input = document.createElement('input');
      titulo.textContent = texto; input.type = 'number'; input.min = min; input.step = step; if (max !== undefined) input.max = max;
      input.value = Number.isFinite(valor) ? valor : ''; input.dataset.campo = campo; label.append(titulo, input); fila.append(label);
      return { label, input, titulo };
    }

    // Campos de tipo, medida, diámetro, paso y holgura: los comparten las filas de la tabla y el panel «Agujero nuevo».
    function camposAgujero(fila, h, alCambiar) {
      const modoLabel = document.createElement('label'), modoTitulo = document.createElement('span'), modo = document.createElement('select');
      modoTitulo.textContent = 'Tipo de agujero';
      TIPOS.forEach(([valor, texto]) => { const opcion = document.createElement('option'); opcion.value = valor; opcion.textContent = texto; modo.append(opcion); });
      modo.value = h.tipo || 'liso'; modo.dataset.campo = 'tipo'; modoLabel.append(modoTitulo, modo); fila.append(modoLabel);
      const medidaLabel = document.createElement('label'), medidaTitulo = document.createElement('span'), medida = document.createElement('select');
      medidaTitulo.textContent = 'Medida'; medidaLabel.append(medidaTitulo, medida); fila.append(medidaLabel);
      const diametro = numero(fila, 'diametro', 'Ø (mm)', h.diametro ?? 5, { min: .1, step: .1 });
      const paso = numero(fila, 'paso', 'Paso de rosca (mm)', h.paso ?? .5, { min: .4, step: .05 });
      const holgura = numero(fila, 'holguraRadial', 'Holgura radial (mm)', h.holguraRadial ?? .15, { min: 0, max: 1, step: .05 });
      const info = document.createElement('small'); info.className = 'info-diametro'; info.id = `info-diametro-${Math.random().toString(36).slice(2, 9)}`;
      diametro.input.setAttribute('aria-describedby', info.id); fila.append(info);

      function rellenarMedidas(seleccion) {
        medida.replaceChildren();
        opciones(modo.value).forEach(([valor, texto]) => { const o = document.createElement('option'); o.value = valor; o.textContent = texto; medida.append(o); });
        medida.value = seleccion;
      }
      function pintar() {
        const tipo = modo.value, roscado = tipo === 'roscado';
        paso.label.hidden = !roscado; holgura.label.hidden = !roscado;
        diametro.titulo.textContent = roscado ? 'Ø nominal de la rosca (mm)' : tipo === 'piloto' ? 'Ø del piloto o broca (mm)' : 'Ø del agujero (mm)';
        info.textContent = ayudaDiametro(tipo, diametro.input.valueAsNumber, paso.input.valueAsNumber, holgura.input.valueAsNumber);
      }
      function sincronizarMedida() { medida.value = opcionDe(modo.value, diametro.input.valueAsNumber, paso.input.valueAsNumber); pintar(); }
      rellenarMedidas(opcionDe(modo.value, diametro.input.valueAsNumber, paso.input.valueAsNumber)); pintar();

      modo.addEventListener('change', () => {
        // Si había una métrica elegida (M3), se conserva al cambiar de tipo y se recalcula su diámetro; si no, el diámetro no cambia.
        const previa = medida.value;
        rellenarMedidas(previa.startsWith('m:') ? previa : 'personalizada');
        const v = valoresDe(modo.value, medida.value);
        if (v) { diametro.input.value = v.diametro; if (v.paso !== undefined) paso.input.value = v.paso; }
        sincronizarMedida(); alCambiar();
      });
      medida.addEventListener('change', () => {
        const v = valoresDe(modo.value, medida.value);
        if (v) { diametro.input.value = v.diametro; if (v.paso !== undefined) paso.input.value = v.paso; }
        pintar(); alCambiar();
      });
      [diametro.input, paso.input, holgura.input].forEach(input => input.addEventListener('input', sincronizarMedida));
      return { modo, medida, diametro, paso, holgura };
    }

    function agregar(h, { enfocar = false } = {}) {
      h = h || { x: 30, y: 30, ...plantilla() };
      const fila = document.createElement('div'); fila.className = 'linea'; fila.setAttribute('role', 'group');
      // Los campos editables se superponen al original; conservamos avellanados y datos no expuestos aquí.
      metadatos.set(fila, { ...h });
      numero(fila, 'x', 'X (mm)', h.x ?? 30); numero(fila, 'y', 'Y (mm)', h.y ?? 30);
      camposAgujero(fila, h, onChange);

      const eliminar = document.createElement('button'); eliminar.type = 'button'; eliminar.textContent = 'Eliminar';
      eliminar.onclick = () => {
        const vecina = fila.nextElementSibling || fila.previousElementSibling;
        fila.remove(); renumerar(); onChange();
        const destino = vecina?.querySelector('input') || contenedor.ownerDocument.getElementById('agregar');
        destino?.focus();
      };
      fila.append(eliminar); contenedor.append(fila); renumerar();
      if (enfocar) fila.querySelector('input').focus();
      return fila;
    }

    function leer() {
      return [...contenedor.children].map(fila => ({
        ...metadatos.get(fila), ...Object.fromEntries(
          [...fila.querySelectorAll('input[data-campo], select[data-campo]')]
            .map(campo => [campo.dataset.campo, campo.type === 'number' ? campo.valueAsNumber : campo.value]))
      }));
    }

    function cargar(taladros) { contenedor.replaceChildren(); taladros.forEach(taladro => agregar(taladro)); }

    // Panel «Agujero nuevo»: tipo, medida y diámetro que se aplican al colocar un agujero (clic en la placa o botón «Añadir»).
    function panelNuevo(destino) {
      const caja = document.createElement('div'); caja.className = 'linea nuevo-agujero-campos';
      destino.append(caja);
      const campos = camposAgujero(caja, { ...PLANTILLA }, () => {});
      plantilla = () => {
        const tipo = campos.modo.value, roscado = tipo === 'roscado';
        const h = { tipo, diametro: campos.diametro.input.valueAsNumber };
        if (!Number.isFinite(h.diametro) || h.diametro <= 0) h.diametro = PLANTILLA.diametro;
        if (roscado) {
          h.paso = Number.isFinite(campos.paso.input.valueAsNumber) ? campos.paso.input.valueAsNumber : PLANTILLA.paso;
          h.holguraRadial = Number.isFinite(campos.holgura.input.valueAsNumber) ? campos.holgura.input.valueAsNumber : PLANTILLA.holguraRadial;
        } else { h.paso = PLANTILLA.paso; h.holguraRadial = PLANTILLA.holguraRadial; }
        return h;
      };
      return Object.freeze({ plantilla: () => plantilla() });
    }

    return Object.freeze({ agregar, leer, cargar, panelNuevo, plantilla: () => plantilla() });
  }

  root.editorTaladrosP00P = { crear, METRICAS, opciones, valoresDe, opcionDe };
})(typeof window !== 'undefined' ? window : globalThis);
