/* Selección común por ficha. El modelo exportable lo proporciona cada editor. */
(() => {
  'use strict';
  const catalogo = window.tallerImpresionA1.filamentosPropuestos;
  const clave = 'robot-taller-materiales-v1';
  const panel = document.getElementById('material-pieza');
  if (!panel) return;
  const selector = document.getElementById('filamento-pieza');
  const estado = document.getElementById('estado-material-pieza');
  const exportar = document.getElementById('exportar-pieza-3mf');
  let asignaciones = {}, falloLectura = false, revisionGuardada = null;
  try {
    revisionGuardada = localStorage.getItem(clave);
    const datos = JSON.parse(revisionGuardada || '{}');
    if (!datos || Array.isArray(datos) || typeof datos !== 'object') throw Error();
    asignaciones = datos;
  } catch (_) { falloLectura = true; }
  for (const filamento of catalogo) {
    const opcion = document.createElement('option');
    opcion.value = filamento.codigo;
    opcion.textContent = `${filamento.material} · ${filamento.color} · ${filamento.codigo}`;
    selector.append(opcion);
  }
  const activa = () => document.querySelector('#contenido > .pieza:not([hidden])');
  const filamentoActual = () => catalogo.find(item => String(item.codigo) === selector.value);
  function editor() {
    try { return activa()?.querySelector('iframe[data-taller]')?.contentWindow?.fabricacionTaller; }
    catch (_) { return null; }
  }
  function sincronizar() {
    const pieza = activa();
    panel.hidden = !pieza || ['Componentes', 'Antecedentes', 'Composiciones'].includes(pieza.dataset.grupo) || document.querySelector('.espacio-taller').hidden;
    if (panel.hidden) return;
    document.getElementById('nombre-material-pieza').textContent = pieza.dataset.nombre;
    const codigo = asignaciones[pieza.id];
    selector.value = catalogo.some(item => String(item.codigo) === String(codigo)) ? String(codigo) : '';
    const api = editor(), filamento = filamentoActual();
    if (api) api.material(filamento || null);
    exportar.disabled = !api?.exportar3mf || !filamento;
    estado.textContent = falloLectura ? 'No se pudo leer o actualizar el guardado local, o cambió en otra pestaña. Copia las asignaciones de esta sesión en JSON.' :
      !filamento ? 'Elige el filamento de esta pieza.' :
      api?.exportar3mf ? '3MF con geometría y material. Abre en Bambu Studio, selecciona A1 y el perfil del filamento y lamina.' :
      'Material asignado a esta ficha. Usa su modelo SCAD para generar la malla en OpenSCAD y abrirla en Bambu Studio; este visor aún no ofrece una malla de fabricación 3MF.';
  }
  function guardarAsignaciones() {
    if (falloLectura) return;
    try {
      if (localStorage.getItem(clave) !== revisionGuardada) throw Error('Las asignaciones cambiaron en otra pestaña.');
      const nuevo = JSON.stringify(asignaciones);
      localStorage.setItem(clave, nuevo); revisionGuardada = nuevo;
    } catch (_) { falloLectura = true; }
  }
  selector.addEventListener('change', () => {
    const pieza = activa();
    if (!pieza) return;
    asignaciones[pieza.id] = selector.value || null;
    guardarAsignaciones();
    sincronizar();
  });
  exportar.addEventListener('click', () => {
    try {
      const api = editor(), filamento = filamentoActual();
      if (!api?.exportar3mf || !filamento) throw Error('Selecciona una pieza exportable y su filamento.');
      api.material(filamento);
      api.exportar3mf();
      estado.textContent = '3MF descargado. Abre en Bambu Studio y confirma A1, boquilla y perfil de filamento antes de laminar.';
    } catch (error) { estado.textContent = error.message; }
  });
  document.getElementById('copiar-materiales').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({esquema:1, impresora:'Bambu Lab A1', asignaciones}, null, 2)], {type:'application/json'}));
    const enlace = document.createElement('a'); enlace.href = url; enlace.download = 'materiales-piezas-a1.json'; enlace.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  new MutationObserver(sincronizar).observe(document.querySelector('.espacio-taller'), {attributes:true, attributeFilter:['hidden'], subtree:true});
  document.querySelectorAll('iframe[data-taller]').forEach(marco => marco.addEventListener('load', () => {
    try {
      marco.contentWindow.addEventListener('taller-material-cargado', () => {
        const pieza = marco.closest('.pieza'), codigo = marco.contentWindow.fabricacionTaller?.materialActual?.();
        if (pieza && catalogo.some(item => String(item.codigo) === String(codigo))) {
          asignaciones[pieza.id] = String(codigo); guardarAsignaciones();
        }
        sincronizar();
      });
    } catch (_) { /* La selección por ficha sigue disponible si el marco está aislado. */ }
    sincronizar();
  }));
  window.addEventListener('hashchange', sincronizar);
  sincronizar();
})();
