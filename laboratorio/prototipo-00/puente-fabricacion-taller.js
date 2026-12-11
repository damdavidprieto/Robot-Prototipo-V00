/* Canal del editor al contenedor, también con marcos file: aislados por el navegador. */
(() => {
  'use strict';
  if(window.parent===window)return;
  const publicar=(resultado,restaurado=false)=>{
    const api=window.fabricacionTaller;
    if(!api)return;
    window.parent.postMessage({tipo:'taller-fabricacion-estado',
      clave:api.clavePieza?.()||null,material:api.materialActual?.()??null,
      exportable:typeof api.exportar3mf==='function',motivo:api.motivo3mf?.()||'',restaurado,
      ...(resultado?{resultado}:{})},'*');
  };
  window.addEventListener('message',evento=>{
    if(evento.source!==window.parent||evento.data?.tipo!=='taller-fabricacion-comando')return;
    const api=window.fabricacionTaller;if(!api)return;
    try{
      if(evento.data.accion==='material')api.material(evento.data.filamento||null);
      else if(evento.data.accion==='exportar3mf'){
        api.exportar3mf();publicar('3MF descargado. Confirma A1, boquilla y perfil de filamento en Bambu Studio antes de laminar.');return;
      }else if(evento.data.accion!=='consultar')return;
      publicar();
    }catch(error){publicar(error.message);}
  });
  window.addEventListener('taller-editor-actualizado',()=>publicar());
  window.addEventListener('taller-material-cargado',()=>publicar(null,true));
  publicar();
})();
