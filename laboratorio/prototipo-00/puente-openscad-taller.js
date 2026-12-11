/* Canal de parámetros estructurados para iframes con origen opaco (file://). */
(() => {
  'use strict';
  window.addEventListener('message',event=>{
    if(event.source!==window.parent||event.data?.tipo!=='taller-openscad-comando'||event.data.accion!=='consultar')return;
    const respuesta={tipo:'taller-openscad-respuesta',solicitud:event.data.solicitud};
    try{
      if(typeof window.modeloTallerOpenSCAD!=='function')throw Error('Esta vista no ofrece parámetros OpenSCAD.');
      respuesta.ok=true;respuesta.modelo=window.modeloTallerOpenSCAD();
    }catch(error){respuesta.ok=false;respuesta.error=error.message||'No se pudieron leer los parámetros.';}
    window.parent.postMessage(respuesta,'*');
  });
})();
