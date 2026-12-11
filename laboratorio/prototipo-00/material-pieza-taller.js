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
  let ultimaClave=null, ultimoEditor=null, ultimoCodigo, sincronizando=false;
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
  const remotos=new Map();
  function editor() {
    const marco=activa()?.querySelector('iframe[data-taller]');
    try { return marco?.contentWindow?.fabricacionTaller||remotos.get(marco)?.api||null; }
    catch (_) { return remotos.get(marco)?.api||null; }
  }
  function claveActual() {
    const pieza=activa(), api=editor();
    return api?.clavePieza?.()||pieza?.id;
  }
  function sincronizar() {
    if(sincronizando)return;
    sincronizando=true;
    try{
    const pieza = activa();
    panel.hidden = !pieza || ['Componentes', 'Antecedentes', 'Composiciones'].includes(pieza.dataset.grupo) || document.querySelector('.espacio-taller').hidden;
    if (panel.hidden) return;
    document.getElementById('nombre-material-pieza').textContent = pieza.dataset.nombre;
    const api=editor(), clavePieza=claveActual();
    const codigo = asignaciones[clavePieza];
    selector.value = catalogo.some(item => String(item.codigo) === String(codigo)) ? String(codigo) : '';
    const filamento=filamentoActual();
    if(api&&(clavePieza!==ultimaClave||api!==ultimoEditor||selector.value!==ultimoCodigo)){
      ultimaClave=clavePieza;ultimoEditor=api;ultimoCodigo=selector.value;
      api.material(filamento||null);
    }
    const motivo=api?.motivo3mf?.()||'';
    exportar.disabled=!api?.exportar3mf||!filamento||Boolean(motivo);
    exportar.title=motivo;
    const mensaje = falloLectura ? 'No se pudo leer o actualizar el guardado local, o cambió en otra pestaña. Copia las asignaciones de esta sesión en JSON.' :
      !filamento ? 'Elige el filamento de esta pieza.' :
      motivo ? motivo :
      api?.exportar3mf ? '3MF con geometría y material. Abre en Bambu Studio, selecciona A1 y el perfil del filamento y lamina.' :
      'Material asignado a esta ficha. Usa su modelo SCAD para generar la malla en OpenSCAD y abrirla en Bambu Studio; este visor aún no ofrece una malla de fabricación 3MF.';
    if(estado.textContent!==mensaje)estado.textContent=mensaje;
    }finally{sincronizando=false;}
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
    asignaciones[claveActual()] = selector.value || null;
    guardarAsignaciones();
    sincronizar();
  });
  exportar.addEventListener('click', () => {
    try {
      const api = editor(), filamento = filamentoActual();
      if(api?.motivo3mf?.())throw Error(api.motivo3mf());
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
  const observador=new MutationObserver(sincronizar);
  observador.observe(document.querySelector('.espacio-taller'),{attributes:true,attributeFilter:['hidden']});
  document.querySelectorAll('#contenido > .pieza').forEach(pieza=>observador.observe(pieza,{attributes:true,attributeFilter:['hidden']}));
  document.querySelectorAll('iframe[data-taller]').forEach(marco => marco.addEventListener('load', () => {
    remotos.delete(marco);
    try {
      marco.contentWindow.addEventListener('taller-editor-actualizado',sincronizar);
      marco.contentWindow.addEventListener('taller-material-cargado', () => {
        const pieza = marco.closest('.pieza'), codigo = marco.contentWindow.fabricacionTaller?.materialActual?.();
        if(pieza&&(codigo===null||catalogo.some(item=>String(item.codigo)===String(codigo)))){
          const clavePieza=marco.contentWindow.fabricacionTaller?.clavePieza?.()||pieza.id;
          asignaciones[clavePieza]=codigo===null?null:String(codigo);guardarAsignaciones();
        }
        sincronizar();
      });
    } catch (_) { /* La selección por ficha sigue disponible si el marco está aislado. */ }
    sincronizar();
    marco.contentWindow?.postMessage({tipo:'taller-fabricacion-comando',accion:'consultar'},'*');
  }));
  window.addEventListener('message',evento=>{
    if(evento.data?.tipo!=='taller-fabricacion-estado')return;
    const marco=[...document.querySelectorAll('iframe[data-taller]')].find(item=>item.contentWindow===evento.source);
    if(!marco||!marco.getAttribute('src'))return;
    const pieza=marco.closest('.pieza'),datos=evento.data;
    const clavePermitida=datos.clave===null||datos.clave===pieza.id||(pieza.id==='liston'&&typeof datos.clave==='string'&&/^liston:[a-z0-9-]+$/.test(datos.clave));
    if(!clavePermitida||typeof datos.motivo!=='string'||typeof datos.exportable!=='boolean')return;
    let remoto=remotos.get(marco);
    if(!remoto){
      remoto={datos,api:null};
      const enviar=(accion,extra={})=>marco.contentWindow.postMessage({tipo:'taller-fabricacion-comando',accion,...extra},'*');
      remoto.api={clavePieza:()=>remoto.datos.clave||pieza.id,materialActual:()=>remoto.datos.material,
        motivo3mf:()=>remoto.datos.motivo,material:filamento=>enviar('material',{filamento}),
        exportar3mf:()=>enviar('exportar3mf')};
      remotos.set(marco,remoto);
    }
    remoto.datos=datos;
    if(!datos.exportable)remoto.api.exportar3mf=null;
    if(datos.restaurado&&(datos.material===null||catalogo.some(item=>String(item.codigo)===String(datos.material)))){
      asignaciones[datos.clave||pieza.id]=datos.material===null?null:String(datos.material);guardarAsignaciones();
    }
    sincronizar();
    if(activa()===pieza&&typeof datos.resultado==='string')estado.textContent=datos.resultado;
  });
  window.addEventListener('hashchange', sincronizar);
  sincronizar();
})();
