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
  let versiones = [], dirty = false, falla = false, renderer, scene, camera, controls, pieza, ultimo, grid, revisionStorage = null;
  const editorTaladros=window.editorTaladrosP00P.crear({contenedor:holes,onChange:cambiar});
  try { const raw=localStorage.getItem(key); revisionStorage=raw; if(raw){const data=JSON.parse(raw);if(!Array.isArray(data)||data.some(v=>!versionValida(v))||new Set(data.map(v=>v.numero)).size!==data.length)throw Error();versiones=data;} } catch(e){falla=true;persist.textContent='No se pudieron leer las revisiones: no se sobrescribirá el almacenamiento. Exporta una copia.';}
  function descargar(s,n,t){const u=URL.createObjectURL(new Blob([s],{type:t})),a=document.createElement('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
  function leer(){
    const p={...structuredClone(datosConservados),ancho:$('ancho').valueAsNumber,fondo:$('fondo').valueAsNumber,espesor:$('espesor').valueAsNumber,
      encajes:Object.fromEntries(lados.map(lado=>[lado,$('encaje-'+lado).value]).filter(([,tipo])=>tipo)),
      refuerzoInteriorEncajes:$('refuerzo-interior-encajes').checked,
      holguraEncajeMm:$('holgura-encaje').valueAsNumber,
      resaltes:structuredClone(resaltes),taladros:editorTaladros.leer(),filamentoCodigo:filamentoPieza?.codigo??null};
    delete p.montajeBisagra;delete p.resaltesBisagra;delete p.recortesBisagra;
    const rol=$('rol-bisagra-placa').value;
    if(rol){
      const centro=$('centro-bisagra-placa').valueAsNumber;
      const version=$('version-bisagra-placa').value;
      p.montajeBisagra={rol,centro,version};
      if(Number.isFinite(centro)){
        const modelo=version==='interior'?window.bisagraInteriorP00:window.bisagraP00;
        const asiento=modelo.asiento(rol,centro);
        p.resaltesBisagra=asiento.resaltes;
        if(asiento.recorte)p.recortesBisagra=[asiento.recorte];
      }
    }
    return p;
  }
  function cargar(p){
    datosConservados=structuredClone(p);
    filamentoPieza=cama.filamentosPropuestos.find(item=>String(item.codigo)===String(p.filamentoCodigo))||null;
    $('refuerzo-interior-encajes').checked=p.refuerzoInteriorEncajes===true;
    campos.forEach(k=>$(k).value=p[k]);editorTaladros.cargar(p.taladros);
    lados.forEach(lado=>{$('encaje-'+lado).value=p.encajes?.[lado]||'';});$('holgura-encaje').value=p.holguraEncajeMm??.2;resaltes=structuredClone(p.resaltes||[]);
    $('rol-bisagra-placa').value=p.montajeBisagra?.rol||'';
    $('version-bisagra-placa').value=p.montajeBisagra?(p.montajeBisagra.version||'exterior'):'interior';
    $('centro-bisagra-placa').value=p.montajeBisagra?.centro??p.ancho/2;
    if(p.montajeBisagra)$('bisagra-placa').open=true;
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
    for(const h of p.taladros.concat((uniones.reforzado(p)?[]:fs).map(f=>({...f.agujero,diametro:f.agujero.d})),uniones.resaltesDe(p).map(b=>({...b,diametro:b.d})))) {
      const [cx,cy]=punto([h.x,h.y]);el('circle',{cx,cy,r:uniones.diametroEnvolvente(h)*e/2,fill:'#182334'});
    }
  }
  function dibujar(p) {
    if(!scene)return;
    const geo=uniones.malla(p,THREE);
    if(pieza){scene.remove(pieza);pieza.geometry.dispose();pieza.material.dispose();}
    pieza=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:filamentoPieza?.hexVista||cama.colorVistaPorCodigo(10103),roughness:.72}));
    pieza.position.set(-p.ancho/2,-p.fondo/2,-p.espesor/2);
    scene.add(pieza);if(grid){grid.position.z=-p.espesor/2-5;if(grid.userData.marcoNominal)grid.userData.marcoNominal.position.z=grid.position.z+.08;}
    ultimo=p;
  }
  function actualizar(){const p=leer(), errores=model.validar(p), margen=$('margen').valueAsNumber;
    if(!Number.isFinite(margen)||margen<cama.margenXYmm||margen>=90)errores.push(`La reserva XY debe estar entre ${cama.margenXYmm} y menos de 90 mm por lado.`);
    $('centro-bisagra-placa').disabled=!p.montajeBisagra;
    $('version-bisagra-placa').disabled=!p.montajeBisagra;
    $('descarga-bisagra-placa').hidden=!p.montajeBisagra;
    const esMovil=p.montajeBisagra?.rol==='lateral', rol=esMovil?'móvil':'fija';
    const codigo=p.montajeBisagra?.version==='interior'?'p00-b02':'p00-b01';
    $('descarga-bisagra-placa').href=codigo+'-hoja-'+(esMovil?'movil':'fija')+'.scad';
    $('descarga-bisagra-placa').textContent='Descargar hoja '+rol;
    const limites=uniones.limites(p),planta=cama.comprobarRectanguloXY(limites[0],limites[1],Number.isFinite(margen)&&margen>=0?margen:cama.margenXYmm);
    // El estado vivo solo lleva el borrador y los errores; la referencia A1 se actualiza en silencio.
    $('resumen-a1').textContent=`Bambu Lab A1: volumen nominal ${cama.volumenNominalMm.x} × ${cama.volumenNominalMm.y} × ${cama.volumenNominalMm.z} mm; zona XY de diseño ${cama.zonaReferenciaXYmm} × ${cama.zonaReferenciaXYmm} mm con reserva de ${margen} mm por lado. Envolvente candidata con esa reserva: ${planta.cabe&&limites[2]<=cama.volumenNominalMm.z?(planta.orientacion||'alineada'):'fuera'}. Confirma orientación y laminado en Bambu Studio.`;
    mostrarEstado(errores);
    if(!errores.length){
      const roscados=p.taladros.filter(h=>h.tipo==='roscado').length;
      $('cotas').textContent=`X ${p.ancho} × Y ${p.fondo} × Z ${p.espesor} mm · ${p.taladros.length} taladros${roscados?' · '+roscados+' roscas impresas':''} · ${uniones.perfiles(p).length} encajes${uniones.reforzado(p)&&uniones.perfiles(p).length?' · enganche '+uniones.espesorEncaje(p)+' mm · saliente interior '+(uniones.espesorEncaje(p)-p.espesor)+' mm · cierre lateral pendiente':''}`;
      try{croquis(p);dibujar(p);}catch(error){errores.push('No se pudo actualizar la geometría: '+error.message);mostrarEstado(errores);}
      if(!errores.length){describirCambio(ultimoValido,p);ultimoValido=structuredClone(p);}
    }
    erroresActuales=errores;
    window.dispatchEvent(new Event('taller-editor-actualizado'));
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
    if(antes.refuerzoInteriorEncajes!==despues.refuerzoInteriorEncajes)cambios.push(`Refuerzo interior de encajes ${despues.refuerzoInteriorEncajes?'activado':'desactivado'}`);
    if(JSON.stringify(antes.montajeBisagra||null)!==JSON.stringify(despues.montajeBisagra||null))cambios.push('Montaje de bisagra modificado');
    if(antes.filamentoCodigo!==despues.filamentoCodigo)cambios.push('Material asignado modificado');
    if(!cambios.length)return;
    nota.textContent=`Último cambio: ${cambios.slice(0,3).join(' · ')}${cambios.length>3?` · y ${cambios.length-3} más`:''}`;
    // Resalta brevemente el control afectado; el croquis y la vista 3D ya muestran la geometría nueva.
    controles.filter(Boolean).forEach(control=>{const destino=control.closest('label')||control;destino.classList.remove('campo-cambiado');void destino.offsetWidth;destino.classList.add('campo-cambiado');});
  }
  function mostrarEstado(errores){
    status.classList.toggle('estado-error', errores.length>0);
    const texto=errores.length?`Hay ${errores.length} ${errores.length===1?'error':'errores'}. Corrige los campos marcados; se conserva la última geometría válida.`:(dirty?'Borrador con cambios sin guardar.':'Borrador inicial o versión guardada.');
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
      if(/reserva XY/.test(error))marcar($('margen'),error);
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
  $('form').addEventListener('input',evento=>{if(evento.target.id==='nota'){dirty=true;window.dispatchEvent(new Event('taller-editor-actualizado'));return;}cambiar();});
  $('agregar').onclick=()=>{editorTaladros.agregar(undefined,{enfocar:true});cambiar();};
  document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{if(dirty&&!confirm('El preset cambiará solo ancho, fondo y espesor. Se conservarán taladros, encajes, resaltes y montaje. ¿Continuar?'))return;const d={maximo:[246,246,5],recomendado:[120,80,5],amplio:[160,120,5]}[b.dataset.preset],actual=leer();cargar({...actual,ancho:d[0],fondo:d[1],espesor:d[2]});dirty=true;actualizar();});
  function lista(){
    const div=$('versiones');div.replaceChildren();
    versiones.slice().reverse().forEach(v=>{
      const box=document.createElement('div');box.className='panel';
      const t=document.createElement('p');t.textContent=`P00-P V${v.numero} · ${v.fecha} · ${v.nota||'sin nota'}`;box.append(t);
      const b=document.createElement('button');b.type='button';b.textContent='Usar como borrador';b.setAttribute('aria-label',`Usar P00-P V${v.numero} como borrador`);
      b.onclick=()=>{if(dirty&&!confirm('Hay cambios sin guardar. ¿Sustituir el borrador?'))return;cargar(v.parametros);$('nota').value=v.nota||'';dirty=true;actualizar();};box.append(b);
      const scad=document.createElement('button');scad.type='button';scad.textContent='Exportar SCAD';scad.setAttribute('aria-label',`Exportar SCAD de P00-P V${v.numero}`);
      scad.onclick=()=>{try{descargar(model.scad(v.parametros),`P00-P-V${v.numero}.scad`,'text/plain');}catch(error){persist.textContent=error.message;}};box.append(scad);div.append(box);
    });
  }
  // Los atajos abren la sección plegable de destino antes de desplazarse a ella.
  document.querySelector('.atajos-taller').addEventListener('click',evento=>{
    const enlace=evento.target.closest('a[href^="#"]');const destino=enlace&&document.querySelector(enlace.hash);
    if(destino?.tagName==='DETAILS')destino.open=true;
  });
  $('stl').onclick=()=>{const persist=$('estado-stl'),p=leer(),m=$('margen').valueAsNumber;const errores=model.validar(p);if(errores.length){persist.textContent=errores.join(' ');return;}if(!Number.isFinite(m)||m<cama.margenXYmm||m>=90){persist.textContent=`Corrige la geometría; la reserva mínima de proyecto es ${cama.margenXYmm} mm por lado.`;return;}const limites=uniones.limites(p),planta=cama.comprobarRectanguloXY(limites[0],limites[1],m);if(!planta.cabe){persist.textContent=`La envolvente XY no cabe en la zona de diseño de ${cama.volumenNominalMm.x-2*m} × ${cama.volumenNominalMm.y-2*m} mm con ${m} mm de margen por lado. El fraccionado aún no está disponible.`;return;}if(limites[2]>cama.volumenNominalMm.z){persist.textContent=`La envolvente Z (${limites[2]} mm) supera el volumen nominal de la A1 (${cama.volumenNominalMm.z} mm).`;return;}if(!window.THREE){persist.textContent='Biblioteca 3D no disponible. Guarda la versión para exportar SCAD.';return;}
    let geo;
    try {
      geo=uniones.malla(p,THREE);
      descargar(uniones.stl(geo),'P00-P-borrador-placa.stl','model/stl');
      persist.textContent=`STL exportado en mm. Orientación candidata ${planta.orientacion||'alineada'}; confirma ajuste, adhesión, material y laminado en Bambu Studio. Las roscas impresas requieren una probeta antes de usarse.`;
    } catch(e) { persist.textContent=e.message; }
    finally { geo?.dispose(); }
  };
  function versionValida(v){
    return v&&Number.isSafeInteger(v.numero)&&v.numero>0&&typeof v.fecha==='string'&&Number.isFinite(Date.parse(v.fecha))&&
      (v.nota===undefined||typeof v.nota==='string')&&!model.validar(v.parametros).length;
  }
  $('form').onsubmit=e=>{
    e.preventDefault();const p=leer(),errores=model.validar(p);
    if(errores.length){actualizar();persist.textContent='No se ha guardado: corrige los campos marcados.';document.querySelector('#form [aria-invalid="true"]')?.focus();return;}
    const numero=versiones.reduce((n,x)=>Math.max(n,x.numero),0)+1;
    if(!Number.isSafeInteger(numero)){persist.textContent='No se pueden generar más números de revisión. Exporta una copia JSON.';return;}
    const v={numero,fecha:new Date().toISOString(),nota:$('nota').value,parametros:p};versiones.push(v);
    try{
      if(falla||localStorage.getItem(key)!==revisionStorage)throw Error();
      const nuevo=JSON.stringify(versiones);localStorage.setItem(key,nuevo);revisionStorage=nuevo;
      persist.textContent=`P00-P V${v.numero} guardada en este navegador.`;dirty=false;
    }catch(error){dirty=true;persist.textContent='No se pudo guardar: revisión disponible solo en esta página. Exporta la copia JSON.';}
    lista();actualizar();
  };
  $('copiar').onclick=()=>descargar(JSON.stringify({esquema:1,pieza:'P00-P',versiones,borrador:leer(),notaBorrador:$('nota').value},null,2),'P00-P-copia.json','application/json');
  $('importar').onchange=async e=>{
    const archivo=e.target.files?.[0];if(!archivo)return;
    try{
      const data=JSON.parse(await archivo.text());
      if(!data||data.esquema!==1||data.pieza!=='P00-P'||!Array.isArray(data.versiones)||data.versiones.some(v=>!versionValida(v)))
        throw Error('Copia inválida; no se ha importado nada.');
      const ids=new Set(versiones.map(v=>v.numero));
      if(data.versiones.some(v=>ids.has(v.numero))||new Set(data.versiones.map(v=>v.numero)).size!==data.versiones.length)
        throw Error('Existen números de versión en conflicto; no se ha importado nada.');
      if(falla||localStorage.getItem(key)!==revisionStorage)throw Error('Almacenamiento inaccesible o modificado en otra pestaña; no se ha importado nada.');
      const combinado=versiones.concat(data.versiones),nuevo=JSON.stringify(combinado);
      localStorage.setItem(key,nuevo);revisionStorage=nuevo;versiones=combinado;
      persist.textContent='Copia importada sin sobrescribir versiones.';lista();
      if(data.borrador&&!model.validar(data.borrador).length&&(!dirty||confirm('La copia contiene un borrador. ¿Sustituir el borrador actual?'))){
        cargar(data.borrador);$('nota').value=typeof data.notaBorrador==='string'?data.notaBorrador.slice(0,200):'';dirty=true;actualizar();
      }
    }catch(error){persist.textContent=error.message||'Copia inválida; no se ha importado nada.';}
    finally{e.target.value='';}
  };
  $('anteriores').onclick=()=>{const destino=$('legado');destino.replaceChildren();try{const previo=JSON.parse(localStorage.getItem('robot-laboratorio-placas-v1')||'{"esquema":1,"disenos":[]}');if(previo.esquema!==1||!Array.isArray(previo.disenos))throw Error();for(const diseno of previo.disenos){if(!Array.isArray(diseno.versiones))throw Error();for(const v of diseno.versiones){const boton=document.createElement('button');boton.type='button';boton.textContent=`${diseno.nombre} · versión ${v.numero} → borrador`;boton.onclick=()=>{if(dirty&&!confirm('Hay cambios sin guardar. ¿Sustituir el borrador?'))return;try{cargar(model.convertirAnterior(v.parametros));dirty=true;actualizar();}catch(e){persist.textContent='Versión anterior incompatible: se conserva intacta.';}};destino.append(boton);}}if(!destino.children.length)destino.textContent='No hay diseños anteriores guardados en este navegador.';}catch(e){destino.textContent='No se pudieron leer los diseños anteriores. No se han modificado.';}};
  try{if(!window.THREE||!THREE.OrbitControls)throw Error();const view=$('vista');renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));view.append(renderer.domElement);let inicio=null;renderer.domElement.addEventListener('pointerdown',e=>{inicio={x:e.clientX,y:e.clientY,id:e.pointerId};});renderer.domElement.addEventListener('pointercancel',()=>{inicio=null;});renderer.domElement.addEventListener('pointerup',e=>{if(!$('colocar-taladro').checked||e.button!==0||!inicio||inicio.id!==e.pointerId||erroresActuales.length||Math.hypot(e.clientX-inicio.x,e.clientY-inicio.y)>4||!pieza||!ultimo){inicio=null;return;}inicio=null;const r=renderer.domElement.getBoundingClientRect();const raton=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);const ray=new THREE.Raycaster();ray.setFromCamera(raton,camera);const hit=ray.intersectObject(pieza)[0];if(hit){editorTaladros.agregar({x:Math.round((hit.point.x+ultimo.ancho/2)*10)/10,y:Math.round((hit.point.y+ultimo.fondo/2)*10)/10,diametro:5});cambiar();}});$('error3d').hidden=true;scene=new THREE.Scene();scene.background=new THREE.Color(0x1b2320);grid=window.rejillaTallerP00(THREE,scene,{tamano:cama.zonaReferenciaXYmm,limiteNominalMm:cama.volumenNominalMm.x,z:-8});camera=new THREE.PerspectiveCamera(42,1,1,10000);camera.up.set(0,0,1);camera.position.set(150,-175,150);controls=new THREE.OrbitControls(camera,renderer.domElement);controls.enableDamping=true;scene.add(new THREE.HemisphereLight(0xffffff,0x354455,1.2));const light=new THREE.DirectionalLight(0xffffff,.8);light.position.set(50,-60,200);scene.add(light);function size(){const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}window.addEventListener('resize',size);if(window.ResizeObserver)new ResizeObserver(size).observe(view);size();document.querySelectorAll('[data-vista]').forEach(b=>b.onclick=()=>{const v=b.dataset.vista;if(v==='acercar')camera.position.sub(controls.target).multiplyScalar(.8).add(controls.target);else if(v==='alejar')camera.position.sub(controls.target).multiplyScalar(1.25).add(controls.target);else camera.position.set(...({superior:[0,0,300],frontal:[0,-300,1],lateral:[300,0,1],centrar:[150,-175,150],'3d':[150,-175,150]})[v]);if(v!=='acercar'&&v!=='alejar')controls.target.set(0,0,0);controls.update();});function loop(){requestAnimationFrame(loop);controls.autoRotate=$('rotar').checked;controls.update();renderer.render(scene,camera);}loop();}catch(e){$('error3d').textContent='No se pudo iniciar WebGL o cargar las bibliotecas. Utiliza el croquis y los campos.';document.querySelectorAll('[data-vista], #rotar, #colocar-taladro').forEach(control=>{control.disabled=true;});}
  window.fabricacionTaller=Object.freeze({
    leer:()=>structuredClone(leer()),
    estado:()=>({sucio:dirty,errores:erroresActuales.slice()}),
    materialActual:()=>filamentoPieza?.codigo||null,
    material(filamento){
      const elegido=cama.filamentosPropuestos.find(item=>String(item.codigo)===String(filamento?.codigo));
      if((elegido||null)===filamentoPieza)return;
      filamentoPieza=elegido||null;
      if(pieza)pieza.material.color.set(elegido?.hexVista||cama.colorVistaPorCodigo(10103));
      dirty=true;actualizar();
    },
    exportar3mf(){
      const p=leer(), errores=model.validar(p), margen=$('margen').valueAsNumber;
      if(errores.length)throw Error(errores.join(' '));
      if(!filamentoPieza)throw Error('Selecciona el filamento de la placa.');
      if(!Number.isFinite(margen)||margen<cama.margenXYmm||margen>=90)throw Error('Corrige la reserva XY de impresión.');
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
  lista();actualizar();
})();
