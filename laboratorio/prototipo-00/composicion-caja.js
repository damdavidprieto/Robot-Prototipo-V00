(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const uniones=window.unionesP00P, generar=window.modeloCajaP00;
  const impresora=window.tallerImpresionA1;
  if(!impresora)throw Error('Falta la referencia compartida de impresión Bambu Lab A1.');
  const colorPlacaVista=impresora.colorVistaPorCodigo(10100);
  const clave='robot-laboratorio-composicion-caja-v1';
  const ajustes={};
  const accesosModelo=window.accesosP00, tapasModelo=window.tapasP00;
  const idsLados=['frontal','trasera','izquierda','derecha'];
  const activar=$('activar-abatibles'), cierres=$('cierres-abatibles');
  const versionBisagra=$('version-bisagra-caja');
  const cantidad=()=>Number(cierres.value);
  const generarCaja=()=>{
    const modelo=generar(ajustes,!activar.checked&&$('apoyos-caja').checked);
    modelo.abatibles=activar.checked?window.abatiblesP00.aplicar(modelo,cantidad(),versionBisagra.value):[];
    return modelo;
  };
  let accesos=[], panelAccesos, seleccion='frontal-1', guardadoOriginal=null, guardadoLegible=true;
  try {
    guardadoOriginal=localStorage.getItem(clave);
    const anterior=JSON.parse(guardadoOriginal);
    if(anterior!==null&&(typeof anterior!=='object'||Array.isArray(anterior)||
      (anterior.accesos!==undefined&&!Array.isArray(anterior.accesos))))throw Error('Configuración local inválida.');
    for(const {id} of generar().juntas){
      const modo=anterior?.juntas?.[id];
      if(['normal','invertida','lisa'].includes(modo))ajustes[id]=modo;
    }
    $('apoyos-caja').checked=anterior?.escuadras!==false;
    activar.checked=anterior===null||anterior?.abatibles===true;
    cierres.value=anterior?.cierres===1?'1':'2';
    versionBisagra.value=anterior && anterior.versionBisagra!=='interior'?'exterior':'interior';
    if(Array.isArray(anterior?.accesos)){
      const restaurar=accesosModelo.aplicar(generarCaja(),anterior.accesos);
      if(restaurar.errores.length||tapasModelo.construir(generarCaja(),anterior.accesos).errores.length)throw Error();
      accesos=anterior.accesos;
    }
  } catch(e) { guardadoLegible=false;$('guardado-caja').textContent='No se pudo recuperar la configuración local. No se sobrescribirá.'; }
  $('guardar-caja').onclick=()=>{
    try {
      if(!guardadoLegible||localStorage.getItem(clave)!==guardadoOriginal){
        $('guardado-caja').textContent='No se guardó: la configuración local es ilegible o cambió en otra pestaña. Recarga antes de continuar.';return;
      }
      const texto=JSON.stringify({juntas:ajustes,escuadras:$('apoyos-caja').checked,abatibles:activar.checked,cierres:cantidad(),versionBisagra:versionBisagra.value,accesos});
      localStorage.setItem(clave,texto);guardadoOriginal=texto;
      $('guardado-caja').textContent='Configuración guardada en este navegador.';
    } catch(e) { $('guardado-caja').textContent='El navegador no permitió guardar la configuración.'; }
  };
  const selectorJunta=$('junta-caja'), selectorModulo=$('modulo-caja');
  const detalle=$('detalle-caja'), respaldo=$('estado');
  let caja, visibles, escena, renderer, camara, orbita, grupos=[], objetivo;
  const vista=$('vista');
  function opcion(destino,id,texto) {
    const item=document.createElement('option');
    item.value=id;item.textContent=texto;destino.append(item);
  }
  generar().juntas.forEach(j=>opcion(selectorJunta,j.id,j.nombre));
  selectorJunta.value='frontal';
  function descargar(contenido,nombre,tipo){
    const url=URL.createObjectURL(new Blob([contenido],{type:tipo}));
    const enlace=document.createElement('a');
    enlace.href=url;enlace.download=nombre;enlace.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function exportar(stl){
    const cubierta=caja.cubiertas.find(item=>item.id===seleccion);
    if(cubierta){
      const planta=impresora.comprobarRectanguloXY(cubierta.ancho,cubierta.alto);
      if(!planta.cabe||cubierta.espesor>impresora.volumenNominalMm.z){detalle.textContent='La cubierta supera la zona XY de referencia de la A1.';return;}
      if(!stl){descargar(tapasModelo.scad(cubierta),cubierta.id+'.scad','text/plain');detalle.textContent=`SCAD exportado. Orientación candidata ${planta.orientacion||'alineada'}; confirma Bambu Studio.`;return;}
      const geo=tapasModelo.malla(cubierta,THREE);
      try {descargar(uniones.stl(geo),cubierta.id+'.stl','model/stl');detalle.textContent=`STL exportado. Orientación candidata ${planta.orientacion||'alineada'}; confirma adhesión y laminado en Bambu Studio.`;}
      catch(e){detalle.textContent=e.message;}
      finally {geo.dispose();}
      return;
    }
    const p=caja.modulos.find(item=>item.id===seleccion);
    if(!p){
      if(!stl)$('descargar-escuadra').click();
      return;
    }
    const errores=window.modeloP00P.validar(p);
    if(errores.length){detalle.textContent=errores.join(' ');return;}
    const limites=uniones.limites(p), planta=impresora.comprobarRectanguloXY(limites[0],limites[1]);
    if(!planta.cabe||limites[2]>impresora.volumenNominalMm.z){
      detalle.textContent=`La pieza supera la zona XY de referencia de ${impresora.zonaReferenciaXYmm} mm o la altura nominal de la Bambu Lab ${impresora.modelo}.`;return;
    }
    if(!stl){descargar(uniones.scad(p),p.id+'.scad','text/plain');detalle.textContent=`SCAD exportado. Orientación candidata ${planta.orientacion||'alineada'}; confirma Bambu Studio.`;return;}
    const geo=uniones.malla(p,THREE);
    try { descargar(uniones.stl(geo),p.id+'.stl','model/stl');detalle.textContent=`STL exportado. Orientación candidata ${planta.orientacion||'alineada'}; confirma adhesión y laminado en Bambu Studio.`; }
    catch(e){detalle.textContent=e.message;}
    finally {geo.dispose();}
  }
  function matriz({origen,u,v,n}) {
    return new THREE.Matrix4().makeBasis(new THREE.Vector3(...u),new THREE.Vector3(...v),new THREE.Vector3(...n))
      .setPosition(...origen);
  }
  function soporte(apoyo) {
    const grupo=new THREE.Group();
    grupo.applyMatrix4(matriz(apoyo));
    function ala(fondo,vertical){
      const shape=new THREE.Shape();
      shape.moveTo(0,0);shape.lineTo(40,0);shape.lineTo(40,fondo);shape.lineTo(0,fondo);shape.closePath();
      for(const x of [10,30]){
        const h=new THREE.Path();h.absarc(x,vertical?20:25,2.75,0,Math.PI*2,true);shape.holes.push(h);
      }
      const geo=new THREE.ExtrudeGeometry(shape,{depth:5,bevelEnabled:false,curveSegments:24});
      const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:apoyo.id===seleccion?0xd6f88a:0xbe9a65}));
      if(vertical){mesh.rotation.x=Math.PI/2;mesh.position.set(0,5,5);}
      grupo.add(mesh);
    }
    ala(40,false);ala(35,true);
    return grupo;
  }
  function cajaHerraje(g,h,w,d,x,y,z,color) {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,d,h),new THREE.MeshStandardMaterial({color}));
    mesh.position.set(x,y,z);g.add(mesh);
  }
  function herrajes(h) {
    const fijo=new THREE.Group(), movil=new THREE.Group(), tornillos=new THREE.Group(), metal=0xbcbdaf;
    const transform=matriz({origen:h.situar(0,-h.referencia),u:h.u,v:h.n,n:h.v});
    const materialHoja=new THREE.MeshStandardMaterial({color:metal});
    function montarHoja(destino,hoja,x){
      const grupo=h.modelo.vista(hoja,THREE,materialHoja);
      grupo.position.x=x;destino.add(grupo);
    }
    for(const x of h.bisagras){
      montarHoja(fijo,'fija',x);montarHoja(movil,'movil',x);
      const pin=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,26,24),new THREE.MeshStandardMaterial({color:0x988369}));
      pin.rotation.z=Math.PI/2;pin.position.set(x,h.modelo.eje,h.modelo.alturaEje||0);fijo.add(pin);
    }
    materialHoja.dispose();
    const margen=h.largo===300?13:8;
    cajaHerraje(fijo,14,h.largo-2*margen,8,h.largo/2,9,80+h.referencia,0x697f76);
    for(const x of h.cierres){
      const cabeza=new THREE.Mesh(new THREE.CylinderGeometry(3,3,2,20),new THREE.MeshStandardMaterial({color:0xc2b7a3}));
      cabeza.position.set(x,-1,78+h.referencia);tornillos.add(cabeza);
      const vastago=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,12,16),cabeza.material.clone());
      vastago.position.set(x,5,78+h.referencia);tornillos.add(vastago);
    }
    for(const g of [fijo,movil,tornillos]){
      g.applyMatrix4(transform);
    }
    return {fijo,movil,tornillos};
  }
  function angulo(lado){return Number($('giro-'+lado).value)*Math.PI/180;}
  function desplazar() {
    const alcance=$('alcance-caja').value, pareja=alcance==='junta';
    $('mandos-abatibles').hidden=!activar.checked;
    $('apoyos-caja').disabled=activar.checked;
    $('apoyos-caja').parentElement.title=activar.checked?'Las escuadras fijas bloquearían los laterales.':'';
    const gap=alcance==='pieza'?0:$('separar').valueAsNumber;
    $('separacion').value=gap+' mm';
    const a=visibles[0], b=visibles[1];
    const eje=pareja&&escena?new THREE.Vector3(...b.origen).sub(new THREE.Vector3(...a.origen)).normalize():null;
    for(const {grupo,p,orden} of grupos){
      grupo.position.set(0,0,0);
      grupo.quaternion.identity();
      if(eje)grupo.position.addScaledVector(eje,(orden===0?-.5:.5)*gap);
      else {
        grupo.position.z=p.grupo==='tapa'?gap:p.grupo==='suelo'?-gap:0;
        grupo.visible=alcance==='pieza'||((!p.cubierta||$('mostrar-cubiertas').checked)&&(p.grupo?$(p.grupo).checked:$('paredes').checked));
        const lado=caja.abatibles.find(h=>h.lado===(p.abatible||p.cara));
        if(lado&&alcance==='caja'){
          const eje=new THREE.Vector3(...lado.eje);
          const giro=angulo(lado.lado);
          if(p.tornillos)grupo.visible=grupo.visible&&giro===0;
          else {
            grupo.quaternion.setFromAxisAngle(new THREE.Vector3(...lado.u),-giro);
            grupo.position.copy(eje).sub(eje.clone().applyQuaternion(grupo.quaternion));
          }
        }
      }
    }
  }
  function actualizar(reencuadrar=false) {
    caja=generarCaja();
    for(const [i,apoyo] of caja.apoyos.entries())apoyo.id='escuadra-'+(i+1);
    const {recortes,afectados}=accesosModelo.aplicar(caja,accesos);
    caja.accesosPorPieza=afectados;
    caja.cubiertas=tapasModelo.construir(caja,accesos).piezas;
    for(const p of caja.modulos)if(recortes.has(p.id))p.recortes=recortes.get(p.id);
    const junta=caja.juntas.find(j=>j.id===selectorJunta.value);
    const alcance=$('alcance-caja').value, pareja=alcance==='junta';
    $('mandos-abatibles').hidden=!activar.checked;
    $('apoyos-caja').disabled=activar.checked;
    $('apoyos-caja').parentElement.title=activar.checked?'Las escuadras fijas bloquearían los laterales.':'';
    const elegibles=pareja?caja.modulos.filter(p=>p.id===junta.a||p.id===junta.b):caja.modulos.concat(caja.apoyos,caja.cubiertas);
    if(!elegibles.some(p=>p.id===seleccion))seleccion=junta.a;
    visibles=alcance==='pieza'?elegibles.filter(p=>p.id===seleccion):elegibles;
    $('stl-caja').hidden=!caja.modulos.concat(caja.cubiertas).some(p=>p.id===seleccion);
    $('stl-caja').disabled=!window.THREE||$('stl-caja').hidden;
    const modo=ajustes[junta.id]||'normal';
    $('modo-junta').value=modo;
    $('modo-junta').options[0].textContent='Lengüeta en '+junta.a;
    $('modo-junta').options[1].textContent='Lengüeta en '+junta.b;
    selectorModulo.replaceChildren();
    elegibles.forEach(p=>opcion(selectorModulo,p.id,p.cubierta?'Tapa '+p.acceso+' · pieza '+p.id.split('-').at(-1):p.id));
    selectorModulo.value=seleccion;
    $('aislar-caja').setAttribute('aria-pressed',String(alcance==='pieza'));
    $('aislar-caja').textContent=alcance==='pieza'?'Volver a la caja':'Aislar pieza';
    for(const id of ['suelo','paredes','tapa','mostrar-cubiertas'])$(id).disabled=alcance!=='caja'||!escena;
    $('separar').disabled=!escena||alcance==='pieza';
    describir();
    if(!escena)return;
    for(const {grupo} of grupos){
      escena.remove(grupo);
      grupo.traverse(obj=>{obj.geometry?.dispose();obj.material?.dispose();});
    }
    grupos=visibles.map((p,orden)=>{
      if(!p.grupo){
        const grupo=new THREE.Group(), mesh=soporte(p);
        grupo.add(mesh);escena.add(grupo);
        return {p,grupo,orden,mesh};
      }
      const geo=p.cubierta?tapasModelo.malla(p,THREE):uniones.malla(p,THREE);
      const destacado=p.id===junta.a||p.id===junta.b;
      const color=p.id===seleccion?0xd6f88a:colorPlacaVista;
      const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.72}));
      if(destacado||!pareja){
        const bordes=new THREE.LineSegments(new THREE.EdgesGeometry(geo,27),new THREE.LineBasicMaterial({color:0x435b51}));
        mesh.add(bordes);
      }
      mesh.applyMatrix4(matriz(p));
      const grupo=new THREE.Group();grupo.add(mesh);escena.add(grupo);
      return {p,grupo,orden,mesh};
    });
    if(alcance==='caja'&&caja.abatibles.length){
      for(const h of caja.abatibles){
        const {fijo,movil,tornillos}=herrajes(h);
        for(const [componente,p] of [[fijo,{grupo:'paredes'}],[movil,{grupo:'paredes',abatible:h.lado}],
          [tornillos,{grupo:'paredes',abatible:h.lado,tornillos:true}]]){
          const grupo=new THREE.Group();grupo.add(componente);escena.add(grupo);grupos.push({p,grupo});
        }
      }
      const bastidor=new THREE.Group();
      for(const x of [10,290])for(const y of [10,240]){
        const poste=new THREE.Mesh(new THREE.BoxGeometry(10,10,90),new THREE.MeshStandardMaterial({color:0x697f76}));
        poste.position.set(x,y,50);bastidor.add(poste);
      }
      escena.add(bastidor);grupos.push({p:{},grupo:bastidor});
    }
    const cajaVista=new THREE.Box3();
    grupos.forEach(({grupo})=>cajaVista.expandByObject(grupo));
    objetivo=cajaVista.getCenter(new THREE.Vector3());
    if(reencuadrar)posicion('general');
    desplazar();
  }
  function describir() {
    const opciones=$('opciones-pieza-caja');
    const titulo=$('titulo-pieza-caja');
    opciones.replaceChildren();
    function boton(texto,accion){
      const b=document.createElement('button');
      b.type='button';b.textContent=texto;b.onclick=accion;
      return b;
    }
    function selector(id,texto,valores,valor,cambiar){
      const label=document.createElement('label');
      label.className='mando';label.textContent=texto;
      const campo=document.createElement('select');
      campo.id=id;
      for(const [id,nombre] of valores)opcion(campo,id,nombre);
      campo.value=valor;
      campo.onchange=()=>cambiar(campo.value,campo);
      label.append(campo);opciones.append(label);
    }
    const cubierta=caja.cubiertas.find(p=>p.id===seleccion);
    if(cubierta){
      const cara=accesosModelo.caras[cubierta.cara].nombre;
      const tramo=cubierta.id.split('-').at(-1);
      const total=caja.cubiertas.filter(p=>p.acceso===cubierta.acceso).length;
      const cotas=[cubierta.ancho,cubierta.alto,cubierta.espesor].map(v=>Math.round(v*10)/10);
      titulo.textContent='Tapa del acceso '+cubierta.acceso;
      detalle.textContent='Tapa del acceso '+cubierta.acceso+' · '+cara+' · pieza '+tramo+' de '+total+' · '+cotas.join(' × ')+' mm.';
      opciones.append(boton('Editar acceso y tapa',()=>panelAccesos.abrir({acceso:cubierta.acceso})));
      return;
    }
    const p=caja.modulos.find(modulo=>modulo.id===seleccion);
    if(!p){
      titulo.textContent='Escuadra '+seleccion.split('-').at(-1);
      detalle.textContent=seleccion+' · P00-E · 40 × 40 × 40 mm. Disponible en SCAD.';
      const ficha=document.createElement('a');
      ficha.href='p00-e-escuadra.md';ficha.textContent='Consultar ficha de la P00-E';
      opciones.append(ficha);
      return;
    }
    if(p.zocalo){
      titulo.textContent='Zócalo fijo';
      detalle.textContent=p.id+' · '+[p.ancho,p.fondo,p.espesor].join(' × ')+' mm.';
      const ayuda=document.createElement('p');
      ayuda.textContent='Cierra el canto inferior y permanece unido a la base al abrir la pared.';
      opciones.append(ayuda);
      return;
    }
    const caraId=Object.keys(accesosModelo.caras).find(cara=>accesosModelo.enCara(p,cara));
    const cara=accesosModelo.caras[caraId];
    titulo.textContent='Placa '+p.id;
    const cotas=uniones.limites(p).map(v=>Math.round(v*10)/10);
    const errores=window.modeloP00P.validar(p);
    detalle.textContent=errores.length?errores.join(' '):
      cara.nombre+' · '+cotas.join(' × ')+' mm con salientes · '+p.taladros.length+
      (p.taladros.length===1?' taladro':' taladros')+
      (p.recortes?.length?' · '+p.recortes.length+(p.recortes.length===1?' acceso.':' accesos.'):'.');
    if(activar.checked&&(p.abatible||p.recortesBisagra?.length||p.baseBisagra)){
      const codigo=versionBisagra.value==='interior'?'P00-B02':'P00-B01';
      const nota=document.createElement('p');
      nota.textContent=(p.abatible?'Asiento para la hoja móvil ':'Asientos para las hojas fijas ')+codigo+'.';
      opciones.append(nota);
      const enlace=document.createElement('a');
      enlace.href=codigo.toLowerCase()+'-hoja-'+(p.abatible?'movil':'fija')+'.scad';
      enlace.download='';enlace.textContent='Descargar '+(p.abatible?'hoja móvil':'hoja fija');
      opciones.append(enlace);
    }
    if(p.abatible){
      const giro=$('giro-'+p.abatible);
      selector('giro-pieza-caja','Apertura del lateral',
        [['0','Cerrado'],['45','Abatido 45°'],['90','Abatido 90°']],giro.value,valor=>{
          giro.value=valor;girarCaja();$('giro-pieza-caja')?.focus();
        });
    }
    for(const junta of caja.juntas.filter(j=>j.a===p.id||j.b===p.id)){
      const esA=junta.a===p.id, vecino=esA?junta.b:junta.a;
      selector('encaje-pieza-'+junta.id,'Junta con '+vecino,[
        [esA?'normal':'invertida','Lengüeta en esta placa'],
        [esA?'invertida':'normal','Canal en esta placa'],
        ['lisa','Bordes lisos']
      ],ajustes[junta.id]||'normal',(valor,campo)=>{
        if(cambiarJunta(junta.id,valor))$(campo.id)?.focus();
        else campo.value=ajustes[junta.id]||'normal';
      });
    }
    const centro=accesosModelo.local(cara,accesosModelo.mundo(p,[p.ancho/2,p.fondo/2]));
    const acciones=document.createElement('div');
    acciones.className='controles';
    acciones.append(boton('Añadir acceso en esta cara',()=>panelAccesos.abrir({cara:caraId,centro})));
    for(const [id,piezas] of caja.accesosPorPieza)if(piezas.includes(p.id)){
      acciones.append(boton('Editar acceso '+id,()=>panelAccesos.abrir({acceso:id})));
    }
    opciones.append(acciones);
  }
  function posicion(v){
    const direcciones={general:[390,-440,340],superior:[0,-.01,600],frontal:[0,-600,0],lateral:[600,0,0]};
    const abierto=$('alcance-caja').value==='caja'&&caja.abatibles.some(h=>angulo(h.lado)>0);
    const escala=Math.max(1,1.05/(camara.aspect||1))*($('alcance-caja').value==='pieza'?.62:abierto?1.35:1);
    const p=visibles[0];
    const paredInterior=v==='general'&&$('alcance-caja').value==='junta'&&p.grupo==='paredes';
    const direccion=paredInterior?new THREE.Vector3(...p.n).multiplyScalar(340)
      .addScaledVector(new THREE.Vector3(...p.u),115).add(new THREE.Vector3(0,0,180)):
      new THREE.Vector3(...direcciones[v]);
    camara.position.copy(objetivo).add(direccion.multiplyScalar(escala));
    orbita.target.copy(objetivo);orbita.update();
  }
  function seleccionar(id) {
    seleccion=id;
    if($('alcance-caja').value==='caja'){
      const pieza=caja.modulos.concat(caja.cubiertas).find(p=>p.id===id);
      if(pieza?.cubierta)$('mostrar-cubiertas').checked=true;
      $(pieza?.grupo||'paredes').checked=true;
    }
    actualizar($('alcance-caja').value==='pieza');
  }
  function comprobar(modelo,valores,validarMalla=false) {
    const resultado=accesosModelo.aplicar(modelo,valores);
    resultado.cubiertas=resultado.errores.length?{tapas:new Map(),piezas:[],errores:[]}:tapasModelo.construir(modelo,valores);
    resultado.errores.push(...resultado.cubiertas.errores);
    if(resultado.errores.length||!validarMalla||!window.THREE)return resultado;
    for(const p of modelo.modulos) {
      if(!resultado.recortes.has(p.id))continue;
      let geo;
      try {
        geo=uniones.malla({...p,recortes:resultado.recortes.get(p.id)},THREE);
        uniones.stl(geo);
      } catch(e) {
        resultado.errores.push('El recorte de '+p.id+' deja una arista inválida. Desplaza el borde ligeramente.');
      } finally {geo?.dispose();}
    }
    for(const p of resultado.cubiertas.piezas) {
      let geo;
      try {geo=tapasModelo.malla(p,THREE);uniones.stl(geo);}
      catch(e){resultado.errores.push('La división de '+p.id+' deja una arista inválida.');}
      finally {geo?.dispose();}
    }
    return resultado;
  }
  function cambios() { $('guardado-caja').textContent='Cambios sin guardar.'; }
  try {
    if(!window.THREE || !THREE.OrbitControls) throw Error();
    renderer=new THREE.WebGLRenderer({antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));vista.append(renderer.domElement);
    camara=new THREE.PerspectiveCamera(42,1,1,5000);camara.up.set(0,0,1);
    const lienzo=renderer.domElement;
    let inicio;
    lienzo.addEventListener('pointerdown',e=>{inicio=[e.clientX,e.clientY];});
    lienzo.addEventListener('pointerup',e=>{
      if(!inicio||e.button!==0||Math.hypot(e.clientX-inicio[0],e.clientY-inicio[1])>5)return;
      const r=lienzo.getBoundingClientRect(), ray=new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camara);
      const piezas=grupos.filter(item=>item.mesh&&item.grupo.visible);
      const hit=ray.intersectObjects(piezas.map(item=>item.mesh),true).find(h=>h.object.isMesh);
      if(hit){
        let raiz=hit.object;
        while(raiz.parent&&!piezas.some(item=>item.mesh===raiz))raiz=raiz.parent;
        const pieza=piezas.find(item=>item.mesh===raiz);
        if(pieza)seleccionar(pieza.p.id);
      }
    });
    orbita=new THREE.OrbitControls(camara,renderer.domElement);orbita.enableDamping=true;
    escena=new THREE.Scene();escena.background=new THREE.Color(0x1b2320);
    window.rejillaTallerP00(THREE,escena,{x:150,y:125,z:-2});
    escena.add(new THREE.HemisphereLight(0xffffff,0x40525c,1.2));
    const luz=new THREE.DirectionalLight(0xffffff,.9);luz.position.set(190,-220,350);escena.add(luz);
    const ajustar=()=>{
      const w=vista.clientWidth,h=vista.clientHeight;if(!w||!h)return;
      camara.aspect=w/h;camara.updateProjectionMatrix();renderer.setSize(w,h,false);
    };
    window.addEventListener('resize',ajustar);ajustar();respaldo.hidden=true;
    document.querySelectorAll('[data-camara]').forEach(b=>b.onclick=()=>posicion(b.dataset.camara));
    document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{
      camara.position.sub(orbita.target).multiplyScalar(b.dataset.zoom==='acercar'?.8:1.25).add(orbita.target);orbita.update();
    });
    function dibujar(){orbita.update();renderer.render(escena,camara);requestAnimationFrame(dibujar);}
    dibujar();
  } catch(e) {
    escena=null;
    renderer?.domElement.remove();renderer?.dispose();
    respaldo.hidden=false;
    respaldo.textContent='Visor 3D no disponible. Puedes configurar las juntas y descargar el SCAD.';
    document.querySelectorAll('[data-camara],[data-zoom]').forEach(b=>b.disabled=true);
  }
  $('stl-caja').disabled=!window.THREE;
  function descargarPieza(stl){try{exportar(stl);}catch(e){detalle.textContent='No se pudo exportar la pieza: '+e.message;}}
  $('scad-caja').onclick=()=>descargarPieza(false);$('stl-caja').onclick=()=>descargarPieza(true);
  selectorModulo.onchange=()=>seleccionar(selectorModulo.value);
  $('aislar-caja').onclick=()=>{
    const control=$('alcance-caja');
    control.value=control.value==='pieza'?'caja':'pieza';actualizar(true);
  };
  selectorJunta.onchange=()=>actualizar(true);
  $('alcance-caja').onchange=()=>actualizar(true);
  $('apoyos-caja').onchange=()=>{
    const resultado=comprobar(generarCaja(),accesos);
    if(resultado.errores.length){
      $('apoyos-caja').checked=!$('apoyos-caja').checked;
      $('guardado-caja').textContent=resultado.errores.join(' ');return;
    }
    cambios();actualizar();panelAccesos.redibujar();
  };
  function cambiarJunta(junta,valor){
    const anterior=ajustes[junta]||'normal';
    ajustes[junta]=valor;
    const resultado=comprobar(generarCaja(),accesos,true);
    if(resultado.errores.length){
      ajustes[junta]=anterior;
      if(junta===selectorJunta.value)$('modo-junta').value=anterior;
      $('guardado-caja').textContent=resultado.errores.join(' ');return false;
    }
    cambios();actualizar();panelAccesos.redibujar();
    return true;
  }
  $('modo-junta').onchange=()=>cambiarJunta(selectorJunta.value,$('modo-junta').value);
  function cambiarAbatibles(revertir){
    const resultado=comprobar(generarCaja(),accesos);
    if(resultado.errores.length){
      revertir();$('guardado-caja').textContent=resultado.errores.join(' ');return;
    }
    cambios();actualizar(true);panelAccesos.redibujar();
  }
  activar.onchange=()=>cambiarAbatibles(()=>{activar.checked=!activar.checked;});
  let versionAnterior=versionBisagra.value;
  versionBisagra.onchange=()=>{
    cambiarAbatibles(()=>{versionBisagra.value=versionAnterior;});
    versionAnterior=versionBisagra.value;
  };
  let cierreAnterior=cierres.value;
  cierres.onchange=()=>{
    cambiarAbatibles(()=>{cierres.value=cierreAnterior;});
    cierreAnterior=cierres.value;
  };
  function girarCaja(){
    const mando=$('giro-pieza-caja');
    const lateral=caja.modulos.find(p=>p.id===seleccion)?.abatible;
    if(mando&&lateral)mando.value=$('giro-'+lateral).value;
    if(!escena)return;
    if($('alcance-caja').value!=='caja'){$('alcance-caja').value='caja';actualizar(true);}
    else {desplazar();posicion('general');}
  }
  for(const lado of idsLados)$('giro-'+lado).onchange=girarCaja;
  for(const [id,valor] of [['abrir-abatibles','90'],['cerrar-abatibles','0']])
    $(id).onclick=()=>{for(const lado of idsLados)$('giro-'+lado).value=valor;girarCaja();};
  for(const id of ['suelo','paredes','tapa','mostrar-cubiertas'])$(id).onchange=desplazar;
  $('separar').oninput=desplazar;
  actualizar(true);
  panelAccesos=window.panelAccesosP00({
    caja:generarCaja,leer:()=>accesos,comprobar,
    guardar(valores){
      const resultado=comprobar(generarCaja(),valores,true);
      if(resultado.errores.length){
        $('estado-acceso').textContent=resultado.errores.join(' ');
        $('estado-acceso').dataset.conflicto='true';
        $('acercar-acceso').hidden=false;
        $('aplicar-acceso').disabled=true;
        return false;
      }
      accesos=valores;cambios();actualizar();
      return true;
    }
  });
})();
