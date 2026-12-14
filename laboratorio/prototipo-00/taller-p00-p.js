(() => {
  'use strict';
  const $ = id => document.getElementById(id), model = window.modeloP00P, key = 'robot-laboratorio-p00p-v1', cama=window.tallerImpresionA1;
  const visorInicial=$('vista'), camarasInicial=$('camaras');
  if(visorInicial&&camarasInicial&&visorInicial.previousElementSibling===camarasInicial)visorInicial.after(camarasInicial);
  if(!cama)throw Error('Falta la referencia compartida de impresión Bambu Lab A1.');
  const campos = ['ancho','fondo','espesor'], holes = $('taladros'), status = $('estado'), persist = $('persistencia');
  const uniones=window.unionesP00P, lados=Object.keys(uniones.lados);
  let resaltes=[];
  let filamentoPieza=null;
  let datosConservados={}, erroresActuales=[];
  let presetActivo=null, borradorPersonal=null, ayudasTaladros=null;
  let versiones = [], dirty = false, falla = false, renderer, scene, camera, controls, pieza, piezaBisagras, ultimo, grid, revisionStorage = null;
  const editorTaladros=window.editorTaladrosP00P.crear({contenedor:holes,onChange:cambiar});
  editorTaladros.panelNuevo($('nuevo-agujero-campos'));
  {
    const ayudas=[...document.querySelectorAll('.ayuda-encaje-boton')].map(boton=>({
      boton, contenedor:boton.closest('.encaje-con-ayuda'), texto:$(boton.getAttribute('aria-describedby')), fija:false
    }));
    const mostrar=(ayuda,visible)=>{ayuda.texto.hidden=!visible;ayuda.boton.setAttribute('aria-expanded',String(visible));};
    ayudas.forEach(ayuda=>{
      const salir=evento=>{
        if(!ayuda.fija&&document.activeElement!==ayuda.boton&&!ayuda.boton.contains(evento.relatedTarget)&&!ayuda.texto.contains(evento.relatedTarget))mostrar(ayuda,false);
      };
      ayuda.boton.addEventListener('mouseenter',()=>mostrar(ayuda,true));
      ayuda.boton.addEventListener('mouseleave',salir);
      ayuda.texto.addEventListener('mouseleave',salir);
      ayuda.boton.addEventListener('focus',()=>mostrar(ayuda,true));
      ayuda.boton.addEventListener('blur',()=>{if(!ayuda.fija&&!ayuda.boton.matches(':hover')&&!ayuda.texto.matches(':hover'))mostrar(ayuda,false);});
      ayuda.boton.addEventListener('click',()=>{
        ayudas.filter(otra=>otra!==ayuda).forEach(otra=>{otra.fija=false;mostrar(otra,false);});
        ayuda.fija=!ayuda.fija;mostrar(ayuda,ayuda.fija);
      });
    });
    document.addEventListener('click',evento=>ayudas.forEach(ayuda=>{
      if(!ayuda.contenedor.contains(evento.target)){ayuda.fija=false;mostrar(ayuda,false);}
    }));
    document.addEventListener('keydown',evento=>{
      if(evento.key==='Escape')ayudas.forEach(ayuda=>{ayuda.fija=false;mostrar(ayuda,false);});
    });
  }
  // Bloques plegables de la placa: «Dimensiones» abierto y los demás cerrados la primera vez; después se recuerda la elección.
  const BLOQUES={dimensiones:'placa-dimensiones','seccion-taladros':'placa-agujeros','estudio-encaje':'placa-encajes','bisagra-placa':'placa-bisagra',historial:'placa-revisiones','estudio-resaltes':'placa-resaltes','plan-division':'placa-division'};
  Object.entries(BLOQUES).forEach(([id,clave])=>window.bloquesTaller.preparar($(id),clave));
  const resumenBloque=(id,texto)=>window.bloquesTaller.resumen(id,texto);
  try { const raw=localStorage.getItem(key); revisionStorage=raw; if(raw){const data=JSON.parse(raw);if(!Array.isArray(data)||data.some(v=>!versionValida(v))||new Set(data.map(v=>v.numero)).size!==data.length)throw Error();versiones=data;} } catch(e){falla=true;persist.textContent='No se pudieron leer las revisiones: no se sobrescribirá el almacenamiento. Exporta una copia.';}
  function descargar(s,n,t){const u=URL.createObjectURL(new Blob([s],{type:t})),a=document.createElement('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
  function leer(){
    const p={...structuredClone(datosConservados),ancho:$('ancho').valueAsNumber,fondo:$('fondo').valueAsNumber,espesor:$('espesor').valueAsNumber,
      encajes:Object.fromEntries(lados.map(lado=>[lado,$('encaje-'+lado).value]).filter(([,tipo])=>tipo)),
      refuerzoInteriorEncajes:$('refuerzo-interior-encajes').checked,
      fijacionVerticalEncajes:$('fijacion-vertical-encajes').checked,
      holguraEncajeMm:$('holgura-encaje').valueAsNumber,
      separacionEncajesMm:$('separacion-encajes').valueAsNumber,
      resaltes:structuredClone(resaltes),taladros:editorTaladros.leer(),filamentoCodigo:filamentoPieza?.codigo??null};
    delete p.montajeBisagra;delete p.montajesBisagra;delete p.resaltesBisagra;delete p.recortesBisagra;
    delete p.bisagrasIntegradas;
    const esIntegrada=v=>v==='positivo'||v==='negativo';
    const integradas=lados.filter(lado=>esIntegrada($('rol-bisagra-'+lado).value)).map(lado=>({
      lado,rol:$('rol-bisagra-'+lado).value,centro:$('centro-bisagra-'+lado).valueAsNumber
    }));
    if(integradas.length)p.bisagrasIntegradas=integradas;
    const montajes=lados.filter(lado=>{const v=$('rol-bisagra-'+lado).value;return v&&!esIntegrada(v);}).map(lado=>({
      lado,rol:$('rol-bisagra-'+lado).value,centro:$('centro-bisagra-'+lado).valueAsNumber,version:$('version-bisagra-placa').value
    }));
    if(montajes.length){
      p.montajesBisagra=montajes;p.resaltesBisagra=[];p.recortesBisagra=[];
      for(const montaje of montajes)if(Number.isFinite(montaje.centro)){
        const asiento=model.asientoBisagra(p,montaje);
        p.resaltesBisagra.push(...asiento.resaltes);
        if(asiento.recorte)p.recortesBisagra.push(asiento.recorte);
      }
    }
    return p;
  }
  function cargar(p){
    datosConservados=structuredClone(p);
    filamentoPieza=cama.filamentosPropuestos.find(item=>String(item.codigo)===String(p.filamentoCodigo))||null;
    $('refuerzo-interior-encajes').checked=p.refuerzoInteriorEncajes===true;
    $('fijacion-vertical-encajes').checked=p.fijacionVerticalEncajes===true;
    campos.forEach(k=>$(k).value=p[k]);editorTaladros.cargar(p.taladros);
    lados.forEach(lado=>{$('encaje-'+lado).value=p.encajes?.[lado]||'';});$('holgura-encaje').value=p.holguraEncajeMm??.2;$('separacion-encajes').value=p.separacionEncajesMm??uniones.separacionMaxima;resaltes=structuredClone(p.resaltes||[]);
    const montajes=p.montajesBisagra||(p.montajeBisagra?[{...p.montajeBisagra,lado:'inferior'}]:[]);
    $('version-bisagra-placa').value=montajes.length?(montajes[0].version||'exterior'):'interior';
    lados.forEach(lado=>{
      const montaje=montajes.find(b=>b.lado===lado);
      const integrada=p.bisagrasIntegradas?.find(b=>b.lado===lado);
      $('rol-bisagra-'+lado).value=montaje?.rol||integrada?.rol||'';
      $('centro-bisagra-'+lado).value=montaje?.centro??integrada?.centro??((lado==='inferior'||lado==='superior'?p.ancho:p.fondo)/2);
    });
    actualizar();
    window.dispatchEvent(new Event('taller-material-cargado'));
  }
  function croquis(p) {
    const svg=$('croquis'), ns='http://www.w3.org/2000/svg';
    svg.replaceChildren();
    const [ancho,fondo]=uniones.limites(p), e=Math.min(290/ancho,180/fondo);
    const x=(360-p.ancho*e)/2,y=(230-p.fondo*e)/2;
    const punto=([px,py])=>[x+px*e,y+(p.fondo-py)*e];
    function el(n,attrs){const v=document.createElementNS(ns,n);Object.entries(attrs).forEach(([k,val])=>v.setAttribute(k,val));svg.append(v);}
    function poligono(pts,fill){el('polygon',{points:pts.map(punto).join(' '),fill,stroke:'#324659'});}
    const {inferior,fs}=uniones.contornos(p);
    poligono(inferior,'#c6deea');
    for(const f of fs)poligono(f.perfil,f.lengua?'#d9a25f':'#7295aa');
    for(const r of p.recortesBisagra||[])poligono(r,'#182334');
    const agujerosEncaje=uniones.reforzado(p)
      ? window.refuerzoEncajesP00.fijaciones(p,fs).map(h=>({...h,diametro:h.d}))
      : fs.map(f=>({...f.agujero,diametro:f.agujero.d}));
    for(const h of p.taladros.concat(agujerosEncaje,uniones.resaltesDe(p).map(b=>({...b,diametro:b.d})))) {
      const [cx,cy]=punto([h.x,h.y]);el('circle',{cx,cy,r:uniones.diametroEnvolvente(h)*e/2,fill:'#182334'});
    }
  }
  function dibujar(p) {
    if(!scene)return;
    const geo=uniones.malla(p,THREE);
    if(pieza){scene.remove(pieza);pieza.geometry.dispose();pieza.material.dispose();}
    if(piezaBisagras){
      scene.remove(piezaBisagras);
      piezaBisagras.traverse(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose();});
      piezaBisagras=null;
    }
    pieza=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:filamentoPieza?.hexVista||cama.colorVistaPorCodigo(10103),roughness:.72}));
    pieza.position.set(-p.ancho/2,-p.fondo/2,-p.espesor/2);
    scene.add(pieza);
    if(p.bisagrasIntegradas?.length){
      piezaBisagras=window.bisagraIntegradaP00.mallas(p.bisagrasIntegradas,p.ancho,p.fondo,p.espesor,THREE,pieza.material);
      piezaBisagras.position.copy(pieza.position);scene.add(piezaBisagras);
    }
    if(grid){grid.position.z=-p.espesor/2-5;if(grid.userData.marcoNominal)grid.userData.marcoNominal.position.z=grid.position.z+.08;}
    ultimo=p;
  }
  function actualizar(){const p=leer(), errores=model.validar(p), margen=cama.margenXYmm;
    lados.forEach(lado=>{
      const centro=$('centro-bisagra-'+lado),largo=lado==='inferior'||lado==='superior'?p.ancho:p.fondo;
      centro.disabled=!$('rol-bisagra-'+lado).value;
      const rol=$('rol-bisagra-'+lado).value;
      if(['positivo','negativo'].includes(rol)&&Number.isFinite(largo)){
        const extremo=window.bisagraIntegradaP00.semilargo(rol),maximo=largo-extremo;
        centro.min=String(extremo);centro.max=String(maximo);
        if(maximo>=extremo&&Number.isFinite(centro.valueAsNumber))
          centro.value=String(Math.max(extremo,Math.min(maximo,centro.valueAsNumber)));
      }else{centro.removeAttribute('min');centro.removeAttribute('max');}
    });
    $('fijacion-vertical-encajes').disabled=!p.refuerzoInteriorEncajes;
    const montajes=p.montajesBisagra||[];
    $('version-bisagra-placa').disabled=!montajes.length;
    const codigo=$('version-bisagra-placa').value==='interior'?'p00-b02':'p00-b01';
    for(const [rol,nombre] of [    ['lateral','movil']]){
      const enlace=$('descarga-bisagra-'+nombre);
      enlace.hidden=!montajes.some(b=>b.rol===rol);
      enlace.href=codigo+'-hoja-'+nombre+'.scad';
    }
    const analisis=errores.length?null:uniones.evaluarImpresion(p,margen);
    const r1=v=>String(Number(v.toFixed(1))).replace('.',',');
    let textoAjuste='Corrige la geometría para comprobar la impresión.';
    let textoSoportes='';
    avisoEncajes=analisis?'':'ajuste pendiente';
    if(analisis){
      const {envolvente,planta,alturaOk,cabe,ladosVoladizo}=analisis;
      const fallos=[!planta.cabe?'la envolvente rectangular supera la zona XY, alineada y a 45°':null,
        !alturaOk?`supera la altura nominal de ${cama.volumenNominalMm.z} mm`:null].filter(Boolean);
      ajusteImpresion=cabe?`cabe · ${planta.orientacion}`:'revisar ajuste';
      textoAjuste=`A1 · envolvente ${envolvente.map(r1).join(' × ')} mm · reserva ${r1(margen)} mm por lado: ${cabe?`cabe en orientación ${planta.orientacion}`:fallos.join(' y ')}. Confirma el ajuste en Bambu Studio.`;
      if(ladosVoladizo.length){
        const bordes=ladosVoladizo.map(lado=>uniones.lados[lado].toLowerCase()).join(', ');
        textoSoportes=`Las lengüetas o nudillos de bisagra (${bordes}) tienen zonas en voladizo; quizá necesiten soportes o una orientación distinta. Revisa la colocación y el laminado en Bambu Studio.`;
      }
      if(Object.keys(p.encajes).length&&(!uniones.reforzado(p)||p.fijacionVerticalEncajes!==true))
        textoSoportes+=(textoSoportes?' ':'')+'El OpenSCAD canónico de esta variante tiene una geometría distinta al visor/STL: revísalo por separado.';
      avisoEncajes=!cabe||textoSoportes?'revisar impresión':'';
    }else ajusteImpresion='ajuste pendiente';
    $('avisos-impresion-encajes').hidden=!Object.keys(p.encajes).length;
    $('ajuste-encajes').textContent=textoAjuste;
    $('ajuste-encajes').classList.toggle('advertencia',!analisis?.cabe);
    $('soportes-encajes').textContent=textoSoportes;
    $('soportes-encajes').hidden=!textoSoportes;
    mostrarEstado(errores);
    if(!errores.length){
      const roscados=p.taladros.filter(h=>h.tipo==='roscado').length;
      $('cotas').textContent=`X ${p.ancho} × Y ${p.fondo} × Z ${p.espesor} mm · ${p.taladros.length} taladros${roscados?' · '+roscados+' roscas impresas':''} · ${uniones.perfiles(p).length} encajes${uniones.reforzado(p)&&uniones.perfiles(p).length?' · enganche '+uniones.espesorEncaje(p)+' mm · saliente interior '+(uniones.espesorEncaje(p)-p.espesor)+' mm'+(p.fijacionVerticalEncajes?' · fijación M3 vertical':' · sin fijación M3 vertical'):''}`;
      try{croquis(p);dibujar(p);}catch(error){errores.push('No se pudo actualizar la geometría: '+error.message);mostrarEstado(errores);}
      if(!errores.length){describirCambio(ultimoValido,p);ultimoValido=structuredClone(p);}
    }
    // Resumen del bloque «Dimensiones» (visible con el bloque cerrado): usa lo escrito aunque aún no sea válido.
    const cota=n=>{const v=$(n).valueAsNumber;return Number.isFinite(v)?String(v).replace('.',','):'—';};
    window.bloquesTaller.resumen('dimensiones',`Ancho ${cota('ancho')} · Fondo ${cota('fondo')} · Espesor ${cota('espesor')} mm`);
    resumenesBloques(p,errores);
    erroresActuales=errores;
    ayudasTaladros?.actualizar();
    window.dispatchEvent(new Event('taller-editor-actualizado'));
  }
  // Resúmenes de los bloques plegables. Un bloque con campos inválidos lo indica aunque esté cerrado.
  let textoEncajes='',ajusteImpresion='',avisoEncajes='';
  function resumenesBloques(p,errores){
    const n=p.taladros?.length??0,roscados=(p.taladros||[]).filter(h=>h.tipo==='roscado').length;
    resumenBloque('seccion-taladros',n?`${n} ${n===1?'agujero':'agujeros'}${roscados?` · ${roscados} con rosca impresa`:''}`:'Sin agujeros');
    if(!errores.length){try{const e=uniones.perfiles(p).length;textoEncajes=e?`${e} ${e===1?'encaje':'encajes'}`:'Sin encajes';}catch(_){/* se conserva el último resumen */}}
    resumenBloque('estudio-encaje',(textoEncajes||'Sin encajes')+(p.encajes&&Object.keys(p.encajes).length&&avisoEncajes?` · ${avisoEncajes}`:''));
    const bisagras=(p.montajesBisagra||[]).length+(p.bisagrasIntegradas||[]).length;
    resumenBloque('bisagra-placa',bisagras?`${bisagras} ${bisagras===1?'borde configurado':'bordes configurados'}`:'No configurada');
    ['dimensiones','seccion-taladros','estudio-encaje','bisagra-placa'].forEach(id=>{
      const bloque=$(id),aviso=Boolean(bloque.querySelector('[aria-invalid="true"]'));
      bloque.classList.toggle('con-aviso',aviso);
      const nodo=bloque.querySelector(':scope > summary .resumen-bloque');
      if(aviso&&nodo&&!nodo.textContent.endsWith(' · revisar campos'))nodo.textContent+=' · revisar campos';
    });
  }
  // «Último cambio»: qué cambió y dónde respecto a la última geometría válida. Texto silencioso (no es región viva).
  let ultimoValido=null;
  const NOMBRES_LADO={inferior:'inferior',derecho:'derecho',superior:'superior',izquierdo:'izquierdo'};
  function describirCambio(antes,despues){
    let nota=$('cambio-reciente');
    if(!nota){nota=document.createElement('p');nota.id='cambio-reciente';nota.className='cambio-reciente';$('cotas').after(nota);}
    if(!antes){nota.textContent='';return;}
    const cambios=[],controles=[];
    [['ancho','Ancho X'],['fondo','Fondo Y'],['espesor','Espesor Z']].forEach(([k,nombre])=>{if(antes[k]!==despues[k]){cambios.push(`${nombre} ${antes[k]} → ${despues[k]} mm`);controles.push($(k));}});
    if(antes.taladros.length!==despues.taladros.length)cambios.push(`Taladros ${antes.taladros.length} → ${despues.taladros.length}`);
    else despues.taladros.forEach((h,i)=>{
      const a=antes.taladros[i];
      for(const [k,nombre,unidad] of [['x','X',' mm'],['y','Y',' mm'],['diametro','Ø',' mm'],['tipo','tipo',''],['paso','paso',' mm'],['holguraRadial','holgura',' mm']])
        if(a[k]!==h[k]&&!(h.tipo!=='roscado'&&(k==='paso'||k==='holguraRadial'))){cambios.push(`Taladro ${i+1}: ${nombre} ${a[k]} → ${h[k]}${unidad}`);controles.push(holes.children[i]?.querySelector(`[data-campo="${k}"]`));}
    });
    lados.forEach(lado=>{const a=antes.encajes?.[lado]||'liso',b=despues.encajes?.[lado]||'liso';if(a!==b){cambios.push(`Encaje ${NOMBRES_LADO[lado]||lado}: ${a} → ${b}`);controles.push($('encaje-'+lado));}});
    if(antes.holguraEncajeMm!==despues.holguraEncajeMm){cambios.push(`Holgura del canal ${antes.holguraEncajeMm} → ${despues.holguraEncajeMm} mm`);controles.push($('holgura-encaje'));}
    if(antes.separacionEncajesMm!==despues.separacionEncajesMm){cambios.push(`Separación máxima de encajes ${antes.separacionEncajesMm} → ${despues.separacionEncajesMm} mm`);controles.push($('separacion-encajes'));}
    if(antes.refuerzoInteriorEncajes!==despues.refuerzoInteriorEncajes)cambios.push(`Refuerzo interior de encajes ${despues.refuerzoInteriorEncajes?'activado':'desactivado'}`);
    if(antes.fijacionVerticalEncajes!==despues.fijacionVerticalEncajes)cambios.push(`Fijación M3 de encajes ${despues.fijacionVerticalEncajes?'activada':'desactivada'}`);
    if(JSON.stringify(antes.montajesBisagra||null)!==JSON.stringify(despues.montajesBisagra||null))cambios.push('Montaje de bisagra modificado');
    if(JSON.stringify(antes.bisagrasIntegradas||null)!==JSON.stringify(despues.bisagrasIntegradas||null))cambios.push('Bisagra integrada modificada');
    if(antes.filamentoCodigo!==despues.filamentoCodigo)cambios.push('Material asignado modificado');
    if(!cambios.length)return;
    nota.textContent=`Último cambio: ${cambios.slice(0,3).join(' · ')}${cambios.length>3?` · y ${cambios.length-3} más`:''}`;
    // Resalta brevemente el control afectado; el croquis y la vista 3D ya muestran la geometría nueva.
    controles.filter(Boolean).forEach(control=>{const destino=control.closest('label')||control;destino.classList.remove('campo-cambiado');void destino.offsetWidth;destino.classList.add('campo-cambiado');});
  }
  function mostrarEstado(errores){
    status.classList.toggle('estado-error', errores.length>0);
    const texto=errores.length?`Hay ${errores.length} ${errores.length===1?'error':'errores'}. Corrige los campos marcados; se conserva la última geometría válida.`:(document.documentElement.classList.contains('integrado')?'':(dirty?'Borrador con cambios sin guardar.':'Borrador inicial o versión guardada.'));
    if(status.textContent!==texto)status.textContent=texto;
    marcarCampos(errores);
  }
  // Mantiene mensajes breves junto a los controles y un resumen corto en la región viva.
  function marcarCampos(errores){
    const invalidos=new Set(), mensajes=new Map();
    const marcar=(control,mensaje)=>{if(!control)return;invalidos.add(control);if(!mensajes.has(control))mensajes.set(control,mensaje);};
    for(const error of errores){
      const campo=/^(ancho|fondo|espesor):/.exec(error);
      if(campo)marcar($(campo[1]),error.replace(':',' · '));
      if(/separación (máxima )?de encajes/i.test(error))marcar($('separacion-encajes'),error);
      const bisagra=/^Bisagra (inferior|derecho|superior|izquierdo):/.exec(error);
      if(bisagra)marcar($('centro-bisagra-'+bisagra[1]),error);
      const integrada=/^Bisagra integrada (inferior|derecho|superior|izquierdo):/.exec(error);
      if(integrada)marcar($('centro-bisagra-'+integrada[1]),error);
      const numeros=/^Taladros? ([\d]+)(?: y ([\d]+))?:/.exec(error);
      if(numeros)for(const n of numeros.slice(1).filter(Boolean)){
        const fila=holes.children[Number(n)-1];
        if(!fila)continue;
        const campo=nombre=>fila.querySelector(`input[data-campo="${nombre}"]`);
        const detalle=/coordenadas o diámetro/.test(error)?'Revisa X, Y y el diámetro.':/sale de la placa/.test(error)?'La huella sale de la placa o toca el borde.':'Este taladro se solapa con otro; ajusta su posición.';
        if(/coordenadas o diámetro/.test(error)){
          // Solo los campos vacíos, o el diámetro no positivo.
          ['x','y','diametro'].map(campo).forEach(input=>{if(!(input.dataset.campo==='diametro'?input.valueAsNumber>0:Number.isFinite(input.valueAsNumber)))marcar(input,detalle);});
        }else if(/sale de la placa/.test(error)){
          // Señala el eje que se sale; si es la reserva de la rosca, ambos.
          const r=(campo('diametro').valueAsNumber||0)/2,x=campo('x').valueAsNumber,y=campo('y').valueAsNumber;
          const ancho=$('ancho').valueAsNumber,fondo=$('fondo').valueAsNumber,ejes=[];
          if(x-r<=0||x+r>=ancho)ejes.push('x');if(y-r<=0||y+r>=fondo)ejes.push('y');
          (ejes.length?ejes:['x','y']).forEach(eje=>marcar(campo(eje),detalle));
        }else ['x','y'].forEach(eje=>marcar(campo(eje),detalle));
      }
    }
    document.querySelectorAll('#form .error-control').forEach(nota=>nota.remove());
    document.querySelectorAll('#form input, #form select').forEach(control=>{
      if(control.closest('.ayudas-agujeros'))return;
      const invalido=invalidos.has(control)||(control.type==='number'&&control.validity&&!control.validity.valid);
      if(invalido){
        const etiqueta=control.closest('label'),fila=control.closest('#taladros > .linea');
        const indice=fila?[...holes.children].indexOf(fila)+1:0;
        const id=`error-${control.id||`taladro-${indice}-${control.dataset.campo||'campo'}`}`;
        const nota=document.createElement('small');nota.className='error-control';nota.id=id;
        nota.textContent=mensajes.get(control)||'Comprueba el valor y los límites indicados.';
        (etiqueta||control.parentElement).append(nota);
        if(!('descripcionBase' in control.dataset))control.dataset.descripcionBase=control.getAttribute('aria-describedby')||'';
        const descripciones=[control.dataset.descripcionBase,id].filter(Boolean).join(' ');
        control.setAttribute('aria-invalid','true');control.setAttribute('aria-describedby',descripciones);control.setAttribute('aria-errormessage',id);
      }else if(control.getAttribute('aria-invalid')){
        control.removeAttribute('aria-invalid');control.removeAttribute('aria-errormessage');
        if('descripcionBase' in control.dataset){
          if(control.dataset.descripcionBase)control.setAttribute('aria-describedby',control.dataset.descripcionBase);else control.removeAttribute('aria-describedby');
          delete control.dataset.descripcionBase;
        }
      }
    });
    [...holes.children].forEach(fila=>fila.classList.toggle('con-error',Boolean(fila.querySelector('[aria-invalid="true"]'))));
  }
  function cambiar(){dirty=true;actualizar();}
  lados.forEach(lado=>{
    $('rol-bisagra-'+lado).addEventListener('change',()=>{
      const rol=$('rol-bisagra-'+lado).value,centro=$('centro-bisagra-'+lado),largo=lado==='inferior'||lado==='superior'?$('ancho').valueAsNumber:$('fondo').valueAsNumber;
      if((rol==='positivo'||rol==='negativo')&&Number.isFinite(largo)){
        const extremo=window.bisagraIntegradaP00.semilargo(rol),maximo=largo-extremo;
        if(maximo>=extremo&&!(centro.valueAsNumber>=extremo&&centro.valueAsNumber<=maximo))centro.value=String(largo/2);
      }
      cambiar();
    });
  });
  $('form').addEventListener('input',evento=>{if(evento.target.id==='preset-caja'||evento.target.closest('.ayudas-agujeros'))return;if(evento.target.closest('#nuevo-agujero')){ayudasTaladros?.actualizar();return;}if(evento.target.id==='nota'){dirty=true;window.dispatchEvent(new Event('taller-editor-actualizado'));return;}cambiar();});
  $('agregar').onclick=()=>{editorTaladros.agregar(undefined,{enfocar:true});cambiar();};
  $('dimensionar-placa-a1').addEventListener('click',()=>{
    if(presetActivo)return;
    const actual=leer();
    cargar({...actual,ancho:cama.zonaReferenciaXYmm,fondo:cama.zonaReferenciaXYmm});
    dirty=true;
    actualizar();
  });
  /* ── Revisiones en archivos del repositorio ───────────────────────────────
   * El servicio local del Taller (openscad-local-server.cjs) escribe un JSON por revisión; el editor nunca elige rutas.
   * Las revisiones antiguas del navegador (localStorage) se conservan y se pueden importar de forma explícita. */
  const SERVICIO='http://127.0.0.1:43127',PIEZA_ID='placa-p00-p';
  let revisionesRepo=[],estadoRepo={cargado:false,error:'',carpeta:'',ignorados:[]},guardando=false,intento=null,cargasHistorial=0;
  const idNuevo=()=>crypto.randomUUID?crypto.randomUUID():[...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');
  async function llamar(ruta,opciones={}){
    const control=new AbortController(),espera=setTimeout(()=>control.abort(),10000);
    let respuesta;
    try{respuesta=await fetch(SERVICIO+ruta,{...opciones,signal:control.signal,...(opciones.body?{headers:{'Content-Type':'application/json'}}:{})});}
    catch(e){throw Error(e.name==='AbortError'?'El servicio local del Taller no respondió en 10 s.':`No se pudo contactar con el servicio local del Taller (${SERVICIO}). Arráncalo con «node openscad-local-server.cjs» en laboratorio/prototipo-00.`);}
    finally{clearTimeout(espera);}
    let datos=null;try{datos=await respuesta.json();}catch(_){/* sin cuerpo JSON */}
    if(!respuesta.ok||!datos?.ok)throw Error(datos?.error?`${datos.error}${datos.detalles?.length?` ${datos.detalles.join(' ')}`:''}`:`El servicio respondió ${respuesta.status}.`);
    return datos;
  }
  function tarjetaRevision({etiqueta,fecha,nota,ruta,parametros,etiquetaBoton}){
    const box=document.createElement('div');box.className='panel';
    const t=document.createElement('p');t.textContent=`${etiqueta} · ${fecha} · ${nota||'sin nota'}`;box.append(t);
    if(ruta){const r=document.createElement('p');r.className='ayuda-campo';const c=document.createElement('code');c.textContent=ruta;r.append('Archivo: ',c);box.append(r);}
    const b=document.createElement('button');b.type='button';b.textContent='Usar como borrador';b.setAttribute('aria-label',`Usar ${etiquetaBoton} como borrador`);
    b.onclick=()=>{if(dirty&&!confirm('Hay cambios sin guardar en el borrador. Si lo sustituyes se perderán, salvo que antes guardes una versión con «Guardar versión» o exportes una copia JSON (Cancelar te deja volver al borrador). ¿Sustituir el borrador?'))return;cargar(parametros);$('nota').value=nota||'';dirty=true;actualizar();persist.textContent=`${etiqueta} cargada como borrador. Guarda una versión nueva para conservar los cambios.`;};box.append(b);
    const scad=document.createElement('button');scad.type='button';scad.textContent='Exportar SCAD';scad.setAttribute('aria-label',`Exportar SCAD de ${etiquetaBoton}`);
    scad.onclick=()=>{try{descargar(model.scad(parametros),`${etiquetaBoton.replace(/\s+/g,'-')}.scad`,'text/plain');}catch(error){persist.textContent=error.message;}};box.append(scad);
    return box;
  }
  function lista(){
    const div=$('versiones');div.replaceChildren();
    const estado=$('estado-historial');
    if(!estadoRepo.cargado)estado.textContent=estadoRepo.error?`No se puede leer el historial del repositorio: ${estadoRepo.error}`:'Leyendo el historial del repositorio…';
    else estado.textContent=`${revisionesRepo.length} ${revisionesRepo.length===1?'revisión guardada':'revisiones guardadas'} en ${estadoRepo.carpeta}.${estadoRepo.ignorados.length?` ${estadoRepo.ignorados.length} archivo(s) no válidos se omiten: ${estadoRepo.ignorados.map(i=>`${i.archivo} (${i.motivo})`).join('; ')}.`:''}`;
    revisionesRepo.slice().reverse().forEach(r=>div.append(tarjetaRevision({
      etiqueta:`P00-P V${r.revision.numero}${r.origen?.tipo==='importacion'?' (importada)':''}`,fecha:r.revision.fecha,nota:r.revision.nota,ruta:r.ruta,parametros:r.parametros,etiquetaBoton:`P00-P V${r.revision.numero}`})));
    const ultima=revisionesRepo.reduce((a,r)=>!a||r.revision.numero>a.revision.numero?r:a,null);
    const fecha=ultima&&Number.isFinite(Date.parse(ultima.revision.fecha))?new Date(ultima.revision.fecha).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'}):ultima?.revision.fecha;
    resumenBloque('historial',!estadoRepo.cargado?(estadoRepo.error?'Historial del repositorio no disponible':'Leyendo historial…'):ultima?`Última: V${ultima.revision.numero} · ${fecha}`:'Sin versiones guardadas');
    const nav=$('versiones-navegador');nav.replaceChildren();
    $('importar-navegador').disabled=!versiones.length;
    if(versiones.length){
      const h=document.createElement('h3');h.textContent='Revisiones guardadas en este navegador (anteriores)';nav.append(h);
      const n=document.createElement('p');n.className='ayuda-campo';n.textContent='Se conservan tal cual. Impórtalas al repositorio para tenerlas en archivos; la importación no las borra ni las modifica.';nav.append(n);
      versiones.slice().reverse().forEach(v=>nav.append(tarjetaRevision({etiqueta:`Navegador V${v.numero}`,fecha:v.fecha,nota:v.nota,parametros:v.parametros,etiquetaBoton:`P00-P navegador V${v.numero}`})));
    }
  }
  async function cargarHistorial(){
    const mia=++cargasHistorial;
    try{const d=await llamar(`/revisiones/${PIEZA_ID}`);if(mia!==cargasHistorial)return;revisionesRepo=d.revisiones;estadoRepo={cargado:true,error:'',carpeta:d.carpeta,ignorados:d.ignorados};}
    catch(e){if(mia!==cargasHistorial)return;revisionesRepo=[];estadoRepo={cargado:false,error:e.message,carpeta:'',ignorados:[]};}
    lista();
  }
  // «Guardar versión» termina cuando el archivo está escrito. Commit y push se hacen aparte.
  async function guardarEnRepositorio(){
    if(guardando)return{guardada:false,mensaje:'Ya se está guardando una versión; espera a que termine.'};
    const p=leer(),errores=model.validar(p);
    if(errores.length){actualizar();persist.textContent='No se ha guardado: corrige los campos marcados.';const invalido=document.querySelector('#form [aria-invalid="true"]');if(invalido){window.bloquesTaller.abrirDestino(invalido);invalido.focus();}return{guardada:false,mensaje:persist.textContent};}
    const nota=$('nota').value,firma=JSON.stringify([nota,p]);
    // Un reintento del mismo borrador reutiliza el identificador: si el archivo ya se escribió, el servicio no lo duplica.
    if(!intento||intento.firma!==firma)intento={firma,id:idNuevo()};
    guardando=true;window.dispatchEvent(new Event('taller-editor-actualizado'));
    persist.textContent='Guardando en el repositorio…';
    try{
      const d=await llamar(`/revisiones/${PIEZA_ID}`,{method:'POST',body:JSON.stringify({idSolicitud:intento.id,nota,parametros:p})});
      intento=null;
      // Se compara lo enviado con el borrador actual: si el usuario editó durante la espera, la revisión escrita
      // es la enviada y el borrador sigue pendiente.
      const coincide=JSON.stringify([$('nota').value,leer()])===firma;
      dirty=!coincide;
      const escrita=`P00-P V${d.revision.numero} ${d.repetida?'ya estaba guardada en':'guardada en'} ${d.ruta}.`;
      persist.textContent=coincide?`${escrita} Falta hacer commit y push.`:`${escrita} Contiene los valores enviados al pulsar «Guardar versión». Borrador con cambios sin guardar: lo editado durante el guardado no está en esa revisión.`;
      actualizar();await cargarHistorial();
      return{guardada:true,pendiente:!coincide,mensaje:persist.textContent,ruta:d.ruta,numero:d.revision.numero};
    }catch(e){
      dirty=true;persist.textContent=`No se pudo guardar: ${e.message} El borrador se conserva; puedes exportar la copia JSON.`;
      return{guardada:false,fallo:true,mensaje:persist.textContent};
    }finally{guardando=false;window.dispatchEvent(new Event('taller-editor-actualizado'));}
  }
  $('form').onsubmit=e=>{e.preventDefault();guardarEnRepositorio();};
  // Un campo inválido en un bloque plegado no se podría enfocar: se abre el bloque antes de que el navegador lo señale.
  $('form').addEventListener('invalid',e=>window.bloquesTaller.abrirDestino(e.target),true);
  function copiaJSON(){return JSON.stringify({esquema:1,pieza:'P00-P',versiones:revisionesRepo.map(r=>({numero:r.revision.numero,fecha:r.revision.fecha,nota:r.revision.nota,parametros:r.parametros})),versionesNavegador:versiones,borrador:leer(),notaBorrador:$('nota').value},null,2);}
  $('copiar').onclick=()=>descargar(copiaJSON(),'P00-P-copia.json','application/json');
  async function enviarImportacion(origen,fuente){
    const salida=$('resultado-importacion');salida.replaceChildren();
    if(!origen.length){salida.textContent='No hay revisiones que importar.';return;}
    salida.textContent=`Importando ${origen.length} revisión(es) al repositorio…`;
    try{
      const d=await llamar(`/revisiones/${PIEZA_ID}/importar`,{method:'POST',body:JSON.stringify({fuente,versiones:origen.map(v=>({numero:v?.numero,fecha:v?.fecha,nota:v?.nota||'',parametros:v?.parametros}))})});
      const resumen=document.createElement('p');resumen.textContent=`Importadas ${d.importadas} · duplicadas (ya estaban en el repositorio) ${d.duplicadas} · no válidas ${d.invalidas}. Los originales no se han modificado ni borrado.`;
      const ul=document.createElement('ul');
      d.resultados.forEach(r=>{const li=document.createElement('li');li.textContent=`V${r.numero_original??'?'} (${r.fecha||'sin fecha'}): ${{importada:`importada como V${r.numero} en ${r.ruta}`,duplicada:'duplicada, no se importa',invalida:`no válida: ${r.motivo}`}[r.estado]}`;ul.append(li);});
      salida.replaceChildren(resumen,ul);
      await cargarHistorial();
    }catch(e){salida.textContent=`No se ha importado nada: ${e.message}`;}
  }
  $('importar-navegador').onclick=()=>enviarImportacion(versiones,'navegador');
  $('importar').onchange=async e=>{
    const archivo=e.target.files?.[0];if(!archivo)return;
    try{
      const data=JSON.parse(await archivo.text());
      let origen;
      if(data?.formato==='taller-3d-revision'&&data.revision)origen=[{numero:data.revision.numero,fecha:data.revision.fecha,nota:data.revision.nota,parametros:data.parametros}];
      else if(data?.esquema===1&&data.pieza==='P00-P'&&Array.isArray(data.versiones))origen=data.versiones.concat(Array.isArray(data.versionesNavegador)?data.versionesNavegador:[]);
      else throw Error('Copia inválida; no se ha importado nada.');
      await enviarImportacion(origen,'json');
      if(data.borrador&&presetActivo){
        $('resultado-importacion').textContent+=' Vuelve a «Placa personalizada» antes de cargar el borrador de la copia.';
      }else if(data.borrador&&!model.validar(data.borrador).length&&(!dirty||confirm('La copia contiene un borrador y el actual tiene cambios sin guardar. Si lo sustituyes se perderán, salvo que antes guardes una versión o exportes una copia JSON. ¿Sustituir el borrador actual?'))){
        cargar(data.borrador);$('nota').value=typeof data.notaBorrador==='string'?data.notaBorrador.slice(0,200):'';dirty=true;actualizar();
      }
    }catch(error){$('resultado-importacion').textContent=error.message||'Copia inválida; no se ha importado nada.';}
    finally{e.target.value='';}
  };
  function versionValida(v){
    return v&&Number.isSafeInteger(v.numero)&&v.numero>0&&typeof v.fecha==='string'&&Number.isFinite(Date.parse(v.fecha))&&
      (v.nota===undefined||typeof v.nota==='string')&&!model.validar(v.parametros).length;
  }
  $('anteriores').onclick=()=>{const destino=$('legado');destino.replaceChildren();try{const previo=JSON.parse(localStorage.getItem('robot-laboratorio-placas-v1')||'{"esquema":1,"disenos":[]}');if(previo.esquema!==1||!Array.isArray(previo.disenos))throw Error();for(const diseno of previo.disenos){if(!Array.isArray(diseno.versiones))throw Error();for(const v of diseno.versiones){const boton=document.createElement('button');boton.type='button';boton.textContent=`${diseno.nombre} · versión ${v.numero} → borrador`;boton.onclick=()=>{if(dirty&&!confirm('Hay cambios sin guardar en el borrador. Si lo sustituyes se perderán, salvo que antes guardes una versión con «Guardar versión» o exportes una copia JSON (Cancelar te deja volver al borrador). ¿Sustituir el borrador?'))return;try{cargar(model.convertirAnterior(v.parametros));dirty=true;actualizar();}catch(e){persist.textContent='Versión anterior incompatible: se conserva intacta.';}};destino.append(boton);}}if(!destino.children.length)destino.textContent='No hay diseños anteriores guardados en este navegador.';}catch(e){destino.textContent='No se pudieron leer los diseños anteriores. No se han modificado.';}};
  try{if(!window.THREE||!THREE.OrbitControls)throw Error();const view=$('vista');renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));view.append(renderer.domElement);let inicio=null;const activos=new Set();renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')activos.clear();activos.add(e.pointerId);inicio=activos.size>1?null:{x:e.clientX,y:e.clientY,id:e.pointerId};});renderer.domElement.addEventListener('pointercancel',e=>{activos.delete(e.pointerId);inicio=null;});renderer.domElement.addEventListener('pointerup',e=>{const variosDedos=activos.size>1;activos.delete(e.pointerId);if(variosDedos||!$('colocar-taladro').checked||e.button!==0||!inicio||inicio.id!==e.pointerId||erroresActuales.length||Math.hypot(e.clientX-inicio.x,e.clientY-inicio.y)>4||!pieza||!ultimo){inicio=null;return;}inicio=null;const r=renderer.domElement.getBoundingClientRect();const raton=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);const ray=new THREE.Raycaster();ray.setFromCamera(raton,camera);const hit=ray.intersectObject(pieza)[0];if(hit){try{const punto=ayudasTaladros.ajustar({x:Math.round((hit.point.x+ultimo.ancho/2)*10)/10,y:Math.round((hit.point.y+ultimo.fondo/2)*10)/10});editorTaladros.agregar({...editorTaladros.plantilla(),...punto});cambiar();}catch(error){status.textContent=error.message;}}});$('error3d').hidden=true;scene=new THREE.Scene();scene.background=new THREE.Color(0x1b2320);grid=window.rejillaTallerP00(THREE,scene,{tamano:cama.zonaReferenciaXYmm,limiteNominalMm:cama.volumenNominalMm.x,z:-8});camera=new THREE.PerspectiveCamera(42,1,1,10000);camera.up.set(0,0,1);camera.position.set(150,-175,150);controls=new THREE.OrbitControls(camera,renderer.domElement);controls.enableDamping=true;scene.add(new THREE.HemisphereLight(0xffffff,0x354455,1.2));const light=new THREE.DirectionalLight(0xffffff,.8);light.position.set(50,-60,200);scene.add(light);function size(){const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}window.addEventListener('resize',size);if(window.ResizeObserver)new ResizeObserver(size).observe(view);size();document.querySelectorAll('[data-vista]').forEach(b=>b.onclick=()=>{const v=b.dataset.vista;if(v==='acercar')camera.position.sub(controls.target).multiplyScalar(.8).add(controls.target);else if(v==='alejar')camera.position.sub(controls.target).multiplyScalar(1.25).add(controls.target);else camera.position.set(...({superior:[0,0,300],frontal:[0,-300,1],lateral:[300,0,1],centrar:[150,-175,150],'3d':[150,-175,150]})[v]);if(v!=='acercar'&&v!=='alejar')controls.target.set(0,0,0);controls.update();});function loop(){requestAnimationFrame(loop);controls.autoRotate=$('rotar').checked;controls.update();renderer.render(scene,camera);}loop();}catch(e){$('error3d').textContent='No se pudo iniciar WebGL o cargar las bibliotecas. Utiliza el croquis y los campos.';document.querySelectorAll('[data-vista], #rotar, #colocar-taladro').forEach(control=>{control.disabled=true;});$('ayuda-visor-boton').disabled=false;$('ayuda-rejilla-boton').disabled=false;}
  // Ayudas del visor (cámara y rejilla/impresora): botón «ⓘ» con ratón o teclado; se cierran con Escape, al pulsar fuera
  // o al volver a pulsar el botón. Solo hay una abierta a la vez. Los datos de la impresora salen de impresion-a1.js.
  {
    const a1=window.tallerImpresionA1;
    if(a1){
      const mm=n=>String(n).replace('.',',');
      $('nombre-impresora').textContent=`${a1.fabricante} ${a1.modelo}`;
      const panelRejilla=$('ayuda-rejilla');
      panelRejilla.querySelector('[data-zona]').textContent=`${mm(a1.zonaReferenciaXYmm)} × ${mm(a1.zonaReferenciaXYmm)}`;
      panelRejilla.querySelector('[data-nominal]').textContent=`${mm(a1.volumenNominalMm.x)} × ${mm(a1.volumenNominalMm.y)}`;
      panelRejilla.querySelector('[data-reserva]').textContent=mm(a1.margenXYmm);
    }
    const ayudas=[['ayuda-visor-boton','ayuda-visor',()=>$('camaras')],['ayuda-rejilla-boton','ayuda-rejilla',()=>$('ayuda-rejilla-boton').parentElement]]
      .map(([b,p,ancla])=>({boton:$(b),panel:$(p),ancla}));
    const fijar=(ayuda,abierta,devolverFoco)=>{
      const {boton,panel,ancla}=ayuda;
      if(abierta)ayudas.forEach(otra=>{if(otra!==ayuda&&!otra.panel.hidden)fijar(otra,false,false);});
      panel.hidden=!abierta;boton.setAttribute('aria-expanded',String(abierta));
      if(abierta){panel.classList.remove('abajo');if(panel.offsetHeight+12>ancla().getBoundingClientRect().top)panel.classList.add('abajo');panel.scrollIntoView({block:'nearest'});}
      if(!abierta&&devolverFoco)boton.focus();
    };
    ayudas.forEach(ayuda=>ayuda.boton.addEventListener('click',()=>fijar(ayuda,ayuda.panel.hidden,false)));
    document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const abierta=ayudas.find(a=>!a.panel.hidden);if(abierta){e.preventDefault();fijar(abierta,false,true);}});
    document.addEventListener('pointerdown',e=>{ayudas.forEach(a=>{if(!a.panel.hidden&&!a.panel.contains(e.target)&&!a.boton.contains(e.target))fijar(a,false,false);});});
  }
  cargarHistorial();
  window.fabricacionTaller=Object.freeze({
    // Guardado desde la subbarra del Taller: usa el mismo envío del formulario (validación, historial y mensaje).
    nota:()=>$('nota').value,
    establecerNota(texto){$('nota').value=String(texto).slice(0,200);$('nota').dispatchEvent(new Event('input',{bubbles:true}));},
    async guardarVersion(){if(!$('form').reportValidity())return{guardada:false,mensaje:'No se ha guardado: corrige los campos marcados.'};return guardarEnRepositorio();},
    exportarCopia(){descargar(copiaJSON(),'P00-P-copia.json','application/json');},
    leer:()=>structuredClone(leer()),
    estado:()=>({sucio:dirty||Boolean(borradorPersonal?.dirty),errores:erroresActuales.slice()}),
    materialActual:()=>filamentoPieza?.codigo||null,
    material(filamento){
      const elegido=cama.filamentosPropuestos.find(item=>String(item.codigo)===String(filamento?.codigo));
      if((elegido||null)===filamentoPieza)return;
      filamentoPieza=elegido||null;
      const color=elegido?.hexVista||cama.colorVistaPorCodigo(10103);
      if(pieza)pieza.material.color.set(color);
      piezaBisagras?.traverse(o=>{if(o.material)o.material.color.set(color);});
      dirty=true;actualizar();
    },
    exportar3mf(){
      const p=leer(), errores=model.validar(p), margen=cama.margenXYmm;
      if(errores.length)throw Error(errores.join(' '));
      if(p.bisagrasIntegradas?.length)throw Error('Exporta la bisagra integrada con «Exportar STL con OpenSCAD» para conservar su unión geométrica.');
      if(!filamentoPieza)throw Error('Selecciona el filamento de la placa.');
      const limites=uniones.limites(p), planta=cama.comprobarRectanguloXY(limites[0],limites[1],margen);
      if(!planta.cabe||limites[2]>cama.volumenNominalMm.z)throw Error('La envolvente de la pieza supera la zona A1 con la reserva actual.');
      if(!window.THREE)throw Error('La biblioteca geométrica no está disponible.');
      const geo=uniones.malla(p,THREE);
      try{
        const triangulos=window.exportador3MFA1.triangulosDeGeometria(THREE,geo);
        const blob=window.exportador3MFA1.crear({triangulos,nombre:'P00-P',impresora:cama,filamento:filamentoPieza});
        descargar(blob,`P00-P-${filamentoPieza.codigo}.3mf`,'application/vnd.ms-package.3dmanufacturing-3dmodel+zip');
      }finally{geo.dispose();}
    }
  });
  window.modeloTallerOpenSCAD=()=>{
    const parametros=leer(),errores=model.validar(parametros);
    if(errores.length)throw Error(errores.join(' '));
    return {id:'placa-p00-p',parametros};
  };
  function iniciarPresetsCaja(){
    const fuente=window.presetsPlacaP00;
    if(!fuente)throw Error('Falta el catálogo compartido de placas de la caja.');
    const placas=fuente.listar();
    const etiqueta=document.createElement('label'),selector=document.createElement('select'),nota=document.createElement('p');
    etiqueta.className='preset-caja';etiqueta.textContent='Preset de la caja';selector.id='preset-caja';
    const personalizada=document.createElement('option');personalizada.value='';personalizada.textContent='Placa personalizada';selector.append(personalizada);
    for(const placa of placas){
      const opcion=document.createElement('option');opcion.value=placa.id;
      const nombre=placa.id.replaceAll('-',' ');
      opcion.textContent=`${nombre[0].toUpperCase()+nombre.slice(1)} · ${placa.ancho} × ${placa.fondo} × ${placa.espesor} mm`;
      selector.append(opcion);
    }
    etiqueta.append(selector);nota.className='ayuda-campo';nota.setAttribute('role','status');
    $('croquis').after(etiqueta,nota);
    const grupo=document.createElement('fieldset');grupo.style.display='contents';
    const primera=$(campos[0]).closest('label');primera.before(grupo);
    campos.forEach(id=>grupo.append($(id).closest('label')));
    grupo.append($('dimensionar-placa-a1'));
    const grupos=[grupo];
    for(const id of ['seccion-taladros','estudio-encaje','bisagra-placa','historial']){
      const contenido=$(id).querySelector(':scope > .bloque-cuerpo');
      const campo=document.createElement('fieldset');campo.style.display='contents';
      while(contenido.firstChild)campo.append(contenido.firstChild);
      contenido.append(campo);grupos.push(campo);
    }
    selector.addEventListener('change',()=>{
      const placa=placas.find(item=>item.id===selector.value);
      if(selector.value&&!placa){selector.value=presetActivo?.id||'';nota.textContent='No se encontró la placa seleccionada.';return;}
      if(placa){
        const parametros=fuente.parametros(placa), errores=model.validar(parametros);
        if(errores.length){selector.value=presetActivo?.id||'';nota.textContent='No se puede cargar el preset: '+errores.join(' ');return;}
        if(!presetActivo){
          borradorPersonal={parametros:leer(),dirty,nota:$('nota').value,
            centrosBisagra:Object.fromEntries(lados.map(lado=>[lado,$('centro-bisagra-'+lado).value])),versionBisagra:$('version-bisagra-placa').value,
            colocacionDeshabilitada:$('colocar-taladro').disabled,colocacionActiva:$('colocar-taladro').checked};
        }
        presetActivo=placa;
        grupos.forEach(campo=>campo.disabled=true);
        $('colocar-taladro').checked=false;$('colocar-taladro').disabled=true;
        cargar(parametros);dirty=true;actualizar();
        const diferencia=placa.id==='izquierda'||placa.id==='derecha'
          ? ' La composición lateral añade ocho agujeros de estudio que no están en este modelo.'
          : /^(frontal|trasera)-/.test(placa.id) ? ' El SCAD del bastidor usa esta pared entera, sin la división del visor.' : '';
        nota.textContent=`${placa.id} · placa del modelo compartido del visor; geometría bloqueada.${diferencia} Para editar, vuelve a «Placa personalizada»; el borrador anterior se conserva en esta sesión.`;
      }else if(presetActivo){
        const anterior=borradorPersonal;
        presetActivo=null;borradorPersonal=null;
        grupos.forEach(campo=>campo.disabled=false);
        $('colocar-taladro').disabled=anterior.colocacionDeshabilitada;$('colocar-taladro').checked=anterior.colocacionActiva;
        $('nota').value=anterior.nota;dirty=anterior.dirty;cargar(anterior.parametros);
        lados.forEach(lado=>{$('centro-bisagra-'+lado).value=anterior.centrosBisagra[lado];});$('version-bisagra-placa').value=anterior.versionBisagra;
        nota.textContent='Borrador personalizado restaurado.';
      }
    });
  }
  const destinoAyudas=document.createElement('div');
  $('nuevo-agujero').after(destinoAyudas);
  ayudasTaladros=window.ayudasAgujeros.crear({
    contenedor:destinoAyudas,
    leer,
    plantilla:editorTaladros.plantilla,
    validar:(p, nuevos)=>model.validar({...p,taladros:p.taladros.concat(nuevos)}),
    aplicar:nuevos=>{if(presetActivo)return;nuevos.forEach(h=>editorTaladros.agregar(h));cambiar();}
  });
  iniciarPresetsCaja();lista();actualizar();
})();
