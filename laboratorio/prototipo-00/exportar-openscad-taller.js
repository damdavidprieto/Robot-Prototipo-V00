/* Envia únicamente un identificador de catálogo y parámetros estructurados al servicio local. */
(() => {
  'use strict';
  const panel=document.getElementById('openscad-export');
  const button=document.getElementById('exportar-stl-openscad');
  const state=document.getElementById('estado-openscad');
  const links=document.getElementById('descargas-openscad');
  if(!panel||!button||!state||!links)return;
  const endpoint='http://127.0.0.1:43127';
  const dinamicos=new Set(['placa-p00-p','liston','bastidor','esqueleto','placas-horizontales','placa-lateral','bisagra-escalada-b01','bisagra-escalada-b02']);
  let secuencia=0, revision=0;
  let disponible=false,ocupado=false;
  const activa=()=>document.querySelector('#contenido > .pieza:not([hidden])');
  function robotParams(frame){
    try{
      const doc=frame?.contentDocument;if(!doc?.getElementById('angle'))return null;
      const n=id=>Number(doc.getElementById(id).value),b=id=>Boolean(doc.getElementById(id)?.checked);
      return {angulo1:n('angle'),apertura:n('opening'),codo:n('elbow'),separacion:n('explode'),retranqueo:n('inset'),giro_columna:n('yaw'),extraer_cassette:n('extract'),separar_traccion:n('driveExplode'),paneles:b('panelsToggle')};
    }catch(_){return null;}
  }
  function consultarMarco(frame){
    return new Promise((resolve,reject)=>{
      const solicitud=`openscad-${Date.now()}-${++secuencia}`;
      const limite=setTimeout(()=>{window.removeEventListener('message',recibir);reject(Error('El editor no respondió con sus parámetros OpenSCAD.'));},5000);
      function recibir(event){
        const d=event.data;
        if(event.source!==frame.contentWindow||d?.tipo!=='taller-openscad-respuesta'||d.solicitud!==solicitud)return;
        clearTimeout(limite);window.removeEventListener('message',recibir);
        if(!d.ok)reject(Error(d.error||'El editor no pudo leer sus parámetros.'));else resolve(d.modelo);
      }
      window.addEventListener('message',recibir);
      try{frame.contentWindow.postMessage({tipo:'taller-openscad-comando',accion:'consultar',solicitud},'*');}
      catch(error){clearTimeout(limite);window.removeEventListener('message',recibir);reject(error);}
    });
  }
  async function modeloActual(){
    const pieza=activa(),frame=pieza?.querySelector('iframe[data-taller]');
    if(!pieza)return null;
    let modelo=null;
    try { modelo=frame?.contentWindow?.modeloTallerOpenSCAD?.()||null; }
    catch(error){ if(error.name!=='SecurityError')throw error; modelo=null; }
    if(!modelo&&dinamicos.has(pieza.dataset.scadModel)&&frame)modelo=await consultarMarco(frame);
    if(modelo)return modelo;
    if(dinamicos.has(pieza.dataset.scadModel))throw Error('El editor está cargando o no expone sus parámetros. Espera a que aparezcan los controles y vuelve a exportar.');
    if(pieza.dataset.scadModel==='robot-modular-v00'){
      const parametros=robotParams(frame);
      if(!parametros)throw Error('El visor V00 está aislado en otro proyecto. Para sincronizar su pose, ábrelo desde un origen web compartido; no exportaré una pose por defecto como si fuera la seleccionada.');
      return {id:'robot-modular-v00',parametros};
    }
    return {id:pieza.dataset.scadModel,parametros:{}};
  }
  async function comprobarServicio(){
    try{const r=await fetch(`${endpoint}/health`);const d=await r.json();disponible=Boolean(r.ok&&d.ok);if(disponible)state.textContent=`Servicio OpenSCAD disponible · ${d.version}.`;
      else state.textContent=d.error||'OpenSCAD local no disponible.';
    }catch(_){disponible=false;state.textContent='Inicia el servicio local del Taller para exportar STL; consulta README-openscad.md.';}
    button.disabled=!disponible||ocupado||panel.hidden;
  }
  button.addEventListener('click',async()=>{
    if(ocupado)return;
    links.replaceChildren();let payload;
    const revisionExportada=revision;
    try{payload=await modeloActual();if(!payload?.id)throw Error('Esta ficha aún no declara su modelo OpenSCAD.');if(revisionExportada!==revision)throw Error('La pieza cambió durante la exportación. Vuelve a generar el STL.');}
    catch(error){state.textContent=error.message;return;}
    ocupado=true;button.disabled=true;state.textContent='OpenSCAD está generando el STL…';
    try{
      const response=await fetch(`${endpoint}/export/stl`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const result=await response.json();if(!response.ok)throw Error(result.error||'Falló la generación del STL.');
      if(revisionExportada!==revision)throw Error('La pieza cambió durante la exportación. Vuelve a generar el STL.');
      const resumen=document.createElement('span');resumen.textContent=`${result.label} · salida ${result.outputDirectory}`;links.append(resumen);
      for(const item of result.artifacts){
        const a=document.createElement('a');a.href=item.download;a.textContent=`Descargar ${item.name}.stl · ${item.dimensionsMm.join(' × ')} mm`;a.className='modelo-probeta';links.append(a);
      }
      const fuera=result.artifacts.some(a=>a.dimensionsMm[0]>246||a.dimensionsMm[1]>246||a.dimensionsMm[2]>256);
      state.textContent=`STL generado por ${result.artifacts.length>1?'el conjunto OpenSCAD':'OpenSCAD'} con los parámetros actuales.${fuera?' La envolvente indicada supera la zona de referencia A1 en alguna orientación; revisa pieza por pieza en Bambu Studio.':' La caja envolvente cabe nominalmente en 246 × 246 × 256 mm; confirma orientación, adhesión y laminado en Bambu Studio.'}`;
    }catch(error){state.textContent=error.message;}
    finally{ocupado=false;button.disabled=!disponible||panel.hidden;}
  });
  function sincronizar(){revision++;const pieza=activa(),espacio=document.querySelector('.espacio-taller');panel.hidden=!pieza||Boolean(espacio?.hidden);if(panel.hidden)return;links.replaceChildren();button.disabled=!disponible||ocupado;}
  window.addEventListener('message',evento=>{
    if(evento.data?.tipo==='taller-bisagra-actualizada'&&evento.source===activa()?.querySelector('iframe[data-taller]')?.contentWindow)sincronizar();
  });
  const observer=new MutationObserver(sincronizar);
  observer.observe(document.querySelector('.espacio-taller'),{attributes:true,attributeFilter:['hidden']});
  document.querySelectorAll('#contenido > .pieza').forEach(p=>observer.observe(p,{attributes:true,attributeFilter:['hidden']}));
  window.addEventListener('hashchange',sincronizar);window.addEventListener('taller-editor-actualizado',sincronizar);
  sincronizar();comprobarServicio();
})();
