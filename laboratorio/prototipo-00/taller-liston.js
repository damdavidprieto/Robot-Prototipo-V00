(() => {
  'use strict';
  const $=id=>document.getElementById(id), entradas=['largo','ancho','alto'];
  const bloques=window.bloquesTaller;
  if(!bloques)throw Error('Falta el sistema compartido de bloques del Taller.');
  [['dimensiones','liston-dimensiones'],['edicion-taladros','liston-taladros'],['empalme','liston-empalme'],['preparar-impresion','liston-impresion'],['salida','liston-salida']]
    .forEach(([id,clave])=>bloques.preparar($(id),clave));
  let taladros=[], escena, camara, renderer, controles, grupo, rejilla, piezaEditable=null, ayudasTaladros=null;
  const marco=window.geometriaCajaBastidorP00().marco;
  const impresora=window.tallerImpresionA1;
  if(!impresora)throw Error('Falta la referencia compartida de impresión Bambu Lab A1.');
  const piezasEsqueleto=[...marco.listones,...marco.montantes];
  let presetActual=null, borradorPersonal=null;
  let filamentoPieza=null;
  const introduccion=document.querySelector('.introduccion-liston'), introduccionPersonal=introduccion.textContent;
  const valores=()=>Object.fromEntries(entradas.map(id=>[id,Number($(id).value)]));
  function revisarCama(p=valores()){
    const planta=impresora.comprobarRectanguloXY(p.largo,p.ancho);
    return {...planta,cabe:planta.cabe&&p.alto<=impresora.volumenNominalMm.z,altura:impresora.volumenNominalMm.z};
  }
  function dibujarCroquis(p=valores()){
    const svg=$('croquis'),ns='http://www.w3.org/2000/svg';
    svg.replaceChildren();
    const crear=(nombre,atributos)=>{const nodo=document.createElementNS(ns,nombre);Object.entries(atributos).forEach(([clave,valor])=>nodo.setAttribute(clave,String(valor)));svg.append(nodo);return nodo;};
    const cotasValidas=entradas.every(id=>Number.isFinite(p[id])&&p[id]>0);
    if(!cotasValidas)return;
    const escala=Math.min(290/p.largo,180/p.ancho),x=(360-p.largo*escala)/2,y=(230-p.ancho*escala)/2;
    const punto=([px,py])=>[x+px*escala,y+(p.ancho-py)*escala];
    svg.setAttribute('aria-label',`Croquis del listón: ${p.largo} por ${p.ancho} por ${p.alto} milímetros${taladros.length?`, ${taladros.length} taladros`:''}.`);
    crear('rect',{x,y,width:p.largo*escala,height:p.ancho*escala,fill:'#c6deea',stroke:'#324659'});
    for(const h of taladros.filter(h=>h.cara==='superior')){
      if(!Number.isFinite(h.x))continue;
      const radio=Math.max(0,exterior(h)),[cx,cy]=punto([h.x,transversal(h,p)]);
      crear('circle',{cx,cy,r:radio*escala/2,fill:'#182334'});
    }
  }
  function dimensionarAlMaximoA1(){
    const p=valores(), zona=impresora.zonaReferenciaXYmm;
    if(presetActual){
      return;
    }
    if(!Number.isFinite(p.ancho)||p.ancho<=0||p.ancho>zona){
      return;
    }
    const largoAlineado=zona;
    const largoDiagonal=zona*Math.SQRT2-p.ancho;
    const paso=Number($('largo').step)||1;
    const largo=Math.min(Number($('largo').max),Math.floor((Math.max(largoAlineado,largoDiagonal)+1e-9)/paso)*paso);
    if(largo<Number($('largo').min)){
      return;
    }
    const taladroFuera=taladros.find(h=>h.x+exterior(h)/2>largo-2);
    if(taladroFuera){
      return;
    }
    $('largo').value=String(largo);
    actualizar();
  }
  const modeloTaladros=window.modeloTaladrosListon;
  if(!modeloTaladros)throw Error('Falta el modelo de agujeros del listón.');
  const {exterior,transversal}=modeloTaladros;
  function validar(listaTaladros=taladros){
    const p=valores();
    for(const id of entradas){const el=$(id), n=p[id];if(!el.value||!Number.isFinite(n)||n<Number(el.min)||n>Number(el.max))return `Revisa ${id}: debe estar entre ${el.min} y ${el.max} mm.`;}
    if(!revisarCama(p).cabe)return `La pieza excede la envolvente de referencia de la Bambu Lab A1 (${impresora.volumenNominalMm.x} × ${impresora.volumenNominalMm.y} × ${impresora.volumenNominalMm.z} mm, con ${impresora.margenXYmm} mm de margen XY). Revisa dimensiones u orientación.`;
    return modeloTaladros.validar(p,listaTaladros);
  }
  function lista(){
    const foco=document.activeElement,indiceFoco=foco?.closest('tr')?.dataset.indice,campoFoco=foco?.dataset.campo;
    const cuerpo=$('taladros');cuerpo.replaceChildren();
    taladros.forEach((h,i)=>{
      const tr=document.createElement('tr');tr.dataset.indice=i;
      function celda(control){const td=document.createElement('td');td.append(control);tr.append(td);}
      function selector(campo,opciones,valor,etiqueta){
        const select=document.createElement('select');select.dataset.campo=campo;select.setAttribute('aria-label',`${etiqueta} del taladro ${i+1}`);
        for(const [opcion,texto] of opciones){const item=document.createElement('option');item.value=opcion;item.textContent=texto;select.append(item);}
        select.value=String(valor);select.addEventListener('change',()=>editarTaladro(i,campo,select.value));return select;
      }
      celda(selector('cara',[['superior','Superior'],['lateral','Lateral Y = 0']],h.cara,'Cara'));
      const x=document.createElement('input');x.dataset.campo='x';x.type='number';x.min='0';x.step='0.5';x.value=String(h.x);x.setAttribute('aria-label',`Posición X del taladro ${i+1} en mm`);x.addEventListener('change',()=>editarTaladro(i,'x',x.value));celda(x);
      const v=document.createElement('input');v.dataset.campo='v';v.type='number';v.min='0';v.step='0.5';v.value=String(transversal(h,valores()));v.setAttribute('aria-label',`Posición transversal del taladro ${i+1} en mm`);v.addEventListener('change',()=>editarTaladro(i,'v',v.value));celda(v);
      celda(selector('d',[['3.4','Ø3,4'],['4.5','Ø4,5'],['5.5','Ø5,5']],h.d,'Diámetro'));
      celda(selector('avellanado',[[true,'Avellanado 90°'],[false,'Solo paso']],h.avellanado,'Alojamiento'));
      const td=document.createElement('td'),b=document.createElement('button');b.type='button';b.textContent='Eliminar';b.setAttribute('aria-label',`Eliminar taladro ${i+1}`);b.onclick=()=>{taladros.splice(i,1);actualizar();const filas=$('taladros').children;(filas[Math.min(i,filas.length-1)]?.querySelector('input,select')||$('agregar')).focus();};td.append(b);tr.append(td);cuerpo.append(tr);
    });
    if(indiceFoco!==undefined&&campoFoco)cuerpo.querySelector(`tr[data-indice="${indiceFoco}"] [data-campo="${campoFoco}"]`)?.focus();
  }
  function editarTaladro(i,campo,valor){
    const anterior=taladros[i];if(!anterior)return;
    const copia={...anterior},nuevo={...anterior};
    if(campo==='x'||campo==='v'){
      const n=valor===''?NaN:Number(valor);if(!Number.isFinite(n)){lista();$('estado').textContent='Introduce una posición válida.';return;}nuevo[campo]=n;
    }else if(campo==='d')nuevo.d=Number(valor);
    else if(campo==='cara')nuevo.cara=valor;
    else if(campo==='avellanado')nuevo.avellanado=valor==='true';
    taladros[i]=nuevo;
    const error=validar();
    if(error){taladros[i]=copia;lista();$('estado').textContent=error;return;}
    actualizar();
  }
  function agregarTaladro(taladro,mensaje=''){
    taladros.push(taladro);
    const error=validar();
    if(error){taladros.pop();$('estado').textContent=error;return false;}
    actualizar();
    if(mensaje)$('estado').textContent=`${mensaje} ${$('estado').textContent}`;
    return true;
  }
  function dibujar(){
    if(!grupo)return;while(grupo.children.length){const o=grupo.children[0];grupo.remove(o);o.traverse(n=>{n.geometry?.dispose();n.material?.dispose();});}
    piezaEditable=null;
    const {largo,ancho,alto}=valores(), material=new THREE.MeshStandardMaterial({color:filamentoPieza?.hexVista||impresora.colorVistaPorCodigo(10103),roughness:.7});
    if(presetActual){
      grupo.add(window.mallaBastidorP00(THREE,marco,presetActual,material));
      if(presetActual.empalme?.tipoTramo==='hembra'&&$('cubrir-cabeza').checked){
        const [x,y,z,w,d,h]=presetActual.caja, ejeX=presetActual.eje==='x';
        const min=presetActual.empalme.retencion.caraExterior==='min';
        const cubierta=new THREE.Mesh(new THREE.BoxGeometry(ejeX?20:5,ejeX?5:20,h),new THREE.MeshStandardMaterial({color:0x9ab8c9,transparent:true,opacity:.8,roughness:.7}));
        cubierta.position.set(ejeX?x+10:x+(min?-2.5:w+2.5),ejeX?y+(min?-2.5:d+2.5):y+10,z+h/2);
        grupo.add(cubierta);
      }
    }
    else {
      const caja=new THREE.Mesh(new THREE.BoxGeometry(largo,ancho,alto),material);caja.position.set(largo/2,ancho/2,alto/2);piezaEditable=caja;grupo.add(caja);
      for(const h of taladros){const marca=new THREE.Mesh(new THREE.CircleGeometry(exterior(h)/2,32),new THREE.MeshBasicMaterial({color:0x17221e,side:THREE.DoubleSide}));
        if(h.cara==='superior')marca.position.set(h.x,transversal(h,{ancho,alto}),alto+.04);else{marca.rotation.x=Math.PI/2;marca.position.set(h.x,-.04,transversal(h,{ancho,alto}));}grupo.add(marca);}
    }
    posicionar('3d');
  }
  function posicionar(vista){
    if(!controles)return;const {largo,ancho,alto}=valores(),c=presetActual?.caja;
    const cx=c?c[0]+c[3]/2:largo/2,cy=c?c[1]+c[4]/2:ancho/2,cz=c?c[2]+c[5]/2:alto/2,d=Math.max(largo,ancho,alto);
    if(rejilla){rejilla.position.set(cx,cy,c?c[2]-5:-5);if(rejilla.userData.marcoNominal)rejilla.userData.marcoNominal.position.set(rejilla.position.x,rejilla.position.y,rejilla.position.z+.08);}
    controles.target.set(cx,cy,cz);
    if(vista==='acercar')camara.position.sub(controles.target).multiplyScalar(.8).add(controles.target);
    else if(vista==='alejar')camara.position.sub(controles.target).multiplyScalar(1.25).add(controles.target);
    else {const puntos={superior:[cx,cy-.01,cz+d*1.6],frontal:[cx,cy-d*1.6,cz],lateral:[cx+d*1.6,cy,cz],centrar:[cx+d*.8,cy-d*.9,cz+d*.8],'3d':[cx+d*.8,cy-d*.9,cz+d*.8]};camara.position.set(...puntos[vista]);}
    controles.update();
  }
  function actualizar(){lista();const error=validar(),p=valores(),cama=revisarCama(p),huella=cama.huella?cama.huella.map(v=>Number(v.toFixed(1))).join(' × '):'—';$('estado').textContent=error||`${taladros.length} taladros.`;$('resultado-ajuste').textContent=error?'Corrige las dimensiones para comprobar el ajuste.':`Huella XY candidata ${huella} mm, orientación ${cama.orientacion||'no disponible'}${cama.cabe?'':' · no cabe en la zona de diseño'}; confirmar en Bambu Studio.`;bloques.resumen('preparar-impresion',`${impresora.fabricante} ${impresora.modelo}${error?'':cama.cabe?' · cabe':' · no cabe'}`);$('descargar').disabled=!!error;
    $('empalme').hidden=!presetActual?.empalme;
    bloques.resumen('edicion-taladros',taladros.length?`${taladros.length} ${taladros.length===1?'taladro':'taladros'}`:'Sin taladros');
    bloques.resumen('salida',error?'No disponible · corrige las dimensiones':presetActual?`SCAD de ${presetActual.id}`:'SCAD del listón');
    if(presetActual?.empalme){const e=presetActual.empalme,r=e.retencion;bloques.resumen('empalme',`${r.id} · ${e.tipoTramo==='macho'?'lengüeta con piloto ciego':'alojamiento con paso y asiento'}`);
      $('detalle-empalme').textContent=`${presetActual.id} · ${e.tipoTramo==='macho'?'lengüeta con piloto ciego':'alojamiento con paso y asiento de cabeza'} · pareja ${presetActual.liston} · ${r.id}. Centro a ${r.posicionSolape} mm del inicio del solape; cara exterior ${r.caraExterior==='min'?'mínima':'máxima'} de la sección. La marca ámbar del visor indica la cabeza en la hembra; la marca oscura, la boca del piloto en el macho.`;}
    const cota=id=>Number.isFinite(p[id])?String(p[id]).replace('.',','):'—';
    const dimensionesInvalidas=entradas.some(id=>!$(id).value||!Number.isFinite(p[id])||p[id]<Number($(id).min)||p[id]>Number($(id).max));
    const bloqueDimensiones=$('dimensiones');
    bloqueDimensiones.classList.toggle('con-aviso',dimensionesInvalidas);
    entradas.forEach(id=>$(id).toggleAttribute('aria-invalid',dimensionesInvalidas&&(!$(id).value||!Number.isFinite(p[id])||p[id]<Number($(id).min)||p[id]>Number($(id).max))));
    bloques.resumen('dimensiones',`Longitud ${cota('largo')} · Lado Y ${cota('ancho')} · Lado Z ${cota('alto')} mm${presetActual?' · '+presetActual.id:''}${dimensionesInvalidas?' · revisar cotas':''}`);
    $('cotas').textContent=presetActual?`${presetActual.id} · ${cota('largo')} × ${cota('ancho')} × ${cota('alto')} mm · huecos conceptuales`: `X ${cota('largo')} × Y ${cota('ancho')} × Z ${cota('alto')} mm · ${taladros.length} taladros`;
    dibujarCroquis(p);
    if(!error)dibujar();
    ayudasTaladros?.actualizar();
    window.dispatchEvent(new Event('taller-editor-actualizado'));
  }
  $('agregar').onclick=()=>{const x=$('posicion').valueAsNumber,v=$('transversal').valueAsNumber,d=Number($('diametro').value);if(!Number.isFinite(x)||!Number.isFinite(v)){ $('estado').textContent='Introduce posiciones válidas.';return;}agregarTaladro({cara:$('cara').value,x,v,d,avellanado:$('alojamiento').value==='avellanado'});};
  $('vaciar').onclick=()=>{taladros=[];actualizar();};
  $('sugerir').onclick=()=>{const anterior=taladros, p=valores(), d=Number($('diametro').value);taladros=[];if(validar()){taladros=anterior;actualizar();return;}
    const margen=Math.max(10,d/2+2), disponibles=p.largo-2*margen, cantidad=Math.min(8,Math.max(2,Math.floor(disponibles/25)+1));
    for(let i=0;i<cantidad;i++)taladros.push({cara:i%2?'lateral':'superior',x:Math.round((margen+disponibles*i/(cantidad-1))*10)/10,d,avellanado:$('alojamiento').value==='avellanado'});
    const error=validar();if(error){taladros=anterior;lista();$('estado').textContent=`No se puede proponer esta distribución: ${error}`;return;}actualizar();};
  const destinoAyudas=document.createElement('div');
  const caraAyudas=document.createElement('p');
  destinoAyudas.append(caraAyudas);
  $('estado').before(destinoAyudas);
  const nuevosDesdePuntos=puntos=>puntos.map(h=>({cara:h.cara,x:h.x,v:h.y,d:h.d,avellanado:h.avellanado}));
  ayudasTaladros=window.ayudasAgujeros.crear({
    contenedor:destinoAyudas,
    inicial:{x:15,y:10,margen:3},
    leer:()=>{
      const p=valores(),cara=$('cara').value;
      return {ancho:p.largo,fondo:cara==='superior'?p.ancho:p.alto,
        taladros:taladros.filter(h=>h.cara===cara).map(h=>({x:h.x,y:transversal(h,p),diametro:exterior(h)}))};
    },
    plantilla:()=>{
      const h={cara:$('cara').value,d:Number($('diametro').value),avellanado:$('alojamiento').value==='avellanado'};
      return {...h,diametro:exterior(h)};
    },
    validar:(_p,nuevos)=>{const error=validar(taladros.concat(nuevosDesdePuntos(nuevos)));return error?[error]:[];},
    aplicar:nuevos=>{if(presetActual)return;taladros.push(...nuevosDesdePuntos(nuevos));actualizar();}
  });
  const actualizarCaraAyudas=()=>{
    caraAyudas.textContent=$('cara').value==='superior'?'Patrón en la cara superior: X/Y.':'Patrón en la cara lateral: X/Z.';
    ayudasTaladros.actualizar();
  };
  ['cara','diametro','alojamiento'].forEach(id=>$(id).addEventListener('change',actualizarCaraAyudas));
  actualizarCaraAyudas();
  entradas.forEach(id=>$(id).addEventListener('input',actualizar));
  $('cubrir-cabeza').addEventListener('change',dibujar);
  const selectorPreset=$('preset-esqueleto');
  for(const p of piezasEsqueleto){const o=document.createElement('option');o.value=p.id;o.textContent=p.eje?`Listón ${p.nivel} ${p.lado} · pieza entera ${p.longitudImpresion} × 20 × 20 mm`:`Montante ${p.lados.x} ${p.lados.y} · 90 × 20 × 20 mm`;selectorPreset.append(o);}
  selectorPreset.onchange=()=>{
    if(selectorPreset.value){
      if(!presetActual)borradorPersonal={dimensiones:valores(),taladros:taladros.map(h=>({...h}))};
      presetActual=piezasEsqueleto.find(p=>p.id===selectorPreset.value);
      const largo=presetActual.eje?presetActual.longitudImpresion:presetActual.caja[5];
      $('largo').value=largo;$('ancho').value=20;$('alto').value=20;taladros=[];
      introduccion.textContent=`Miembro ${presetActual.id} del esqueleto P00, continuo entre montantes. Las cotas y los pilotos extremos son hipótesis y siguen sin validar para fabricación.`;
    }else{
      presetActual=null;
      if(borradorPersonal){for(const [id,n] of Object.entries(borradorPersonal.dimensiones))$(id).value=n;taladros=borradorPersonal.taladros;borradorPersonal=null;}
      introduccion.textContent=introduccionPersonal;
    }
    $('colocar-taladro').checked=false;
    $('colocar-taladro').disabled=!!presetActual;
    for(const id of entradas)$(id).disabled=!!presetActual;
    $('dimensionar-a1').disabled=!!presetActual;
    $('edicion-taladros').hidden=!!presetActual;
    $('ayuda-personal').hidden=!!presetActual;
    $('aviso-personal').hidden=!!presetActual;
    $('aviso-preset').hidden=!presetActual;
    actualizar();
  };
  $('dimensionar-a1').addEventListener('click',dimensionarAlMaximoA1);
  $('descargar').onclick=()=>{if(validar())return;const scad=modeloTaladros.scad(valores(),taladros);
    const a=document.createElement('a'),url=URL.createObjectURL(new Blob([scad],{type:'text/plain'}));a.href=url;a.download='liston-union.scad';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  const descargarPersonal=$('descargar').onclick;
  function scadEsqueleto(p){
    const largo=p.eje?(p.eje==='x'?p.caja[3]:p.caja[4]):p.caja[5];
    const cortes=[];
    const cilindro=(pos,rot,profundidad,diametro)=>`translate([${pos.join(',')}]) rotate([${rot.join(',')}]) cylinder(h=${profundidad},d=${diametro});`;
    if(p.eje){
      const z=p.eje==='x'?6:14;
      for(const fijacion of marco.fijaciones.filter(f=>f.liston===p.id)){
        const inicio=fijacion.id.endsWith('-1'),piloto=fijacion.piloto;
        cortes.push(cilindro([inicio?-.02:largo+.02,10,z],inicio?[0,90,0]:[0,-90,0],piloto.profundidad+.02,piloto.diametro));
      }
    }else{
      for(const f of marco.fijaciones.filter(f=>f.montante===p.id)){
        const x=f.exterior[2]-p.caja[2],paso=f.pasoMontante;
        const ejeX=Math.abs(f.direccion[0])===1;
        const positivo=ejeX?f.direccion[0]>0:f.direccion[1]>0;
        const cara=positivo?-.02:20.02;
        const pos=ejeX?[x,cara,10]:[x,10,cara];
        const rot=ejeX?(positivo?[-90,0,0]:[90,0,0]):(positivo?[0,0,0]:[180,0,0]);
        cortes.push(cilindro(pos,rot,20.04,paso.diametro));
        cortes.push(cilindro(pos,rot,paso.alojamientoProfundidad+.02,paso.alojamientoDiametro));
      }
    }
    const forma=`difference(){\n  cube([${largo},20,20]);\n  ${cortes.join('\n  ')}\n}`;
    const impresion=p.eje?revisarCama({largo,ancho:20,alto:20}):null;
    return `// ${p.id} · preset conceptual del esqueleto P00. No validado para FDM ni fabricación.\n// Dos pilotos extremos Ø2,5 × 14 mm: hipótesis PR07, no validados para FDM ni material concreto.\n// No se añade empalme L-E1: el listón se modela entero.\n// A1: cama nominal 256 × 256 mm; referencia XY ${impresora.zonaReferenciaXYmm} × ${impresora.zonaReferenciaXYmm} mm con ${impresora.margenXYmm} mm de margen por lado. Orientación candidata ${impresion?.orientacion||'por comprobar'}; validar el SCAD en Bambu Studio.\n$fn=64;\n${forma}\n`;
  }
  $('descargar').onclick=()=>{
    if(!presetActual)return descargarPersonal();
    const a=document.createElement('a'),url=URL.createObjectURL(new Blob([scadEsqueleto(presetActual)],{type:'text/plain'}));
    a.href=url;a.download=`${presetActual.id}-conceptual.scad`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  try{
    if(!window.THREE||!THREE.OrbitControls)throw Error('Biblioteca 3D no disponible');
    escena=new THREE.Scene();escena.background=new THREE.Color(0x1b2320);rejilla=window.rejillaTallerP00(THREE,escena,{tamano:impresora.zonaReferenciaXYmm,x:60,y:10,z:-5});camara=new THREE.PerspectiveCamera(42,1,.1,2000);camara.up.set(0,0,1);
    renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));$('vista').append(renderer.domElement);
    escena.add(new THREE.HemisphereLight(0xffffff,0x40525c,1.3));const luz=new THREE.DirectionalLight(0xffffff,.8);luz.position.set(80,-100,150);escena.add(luz);
    grupo=new THREE.Group();escena.add(grupo);controles=new THREE.OrbitControls(camara,renderer.domElement);controles.enableDamping=true;
    document.querySelectorAll('[data-vista]').forEach(b=>b.onclick=()=>posicionar(b.dataset.vista));
    $('rotar').addEventListener('change',e=>{controles.autoRotate=e.target.checked;});
    $('colocar-taladro').addEventListener('change',()=>{
      if($('colocar-taladro').checked)$('estado').textContent='Modo de colocación activo: pulsa una cara larga del listón; la tabla permite ajustar el taladro.';
    });
    let inicioTaladro=null;
    renderer.domElement.addEventListener('pointerdown',e=>{inicioTaladro={x:e.clientX,y:e.clientY,id:e.pointerId};});
    renderer.domElement.addEventListener('pointerup',e=>{
      const inicio=inicioTaladro;inicioTaladro=null;
      if(!$('colocar-taladro').checked||presetActual||e.button!==0||!inicio||inicio.id!==e.pointerId||Math.hypot(e.clientX-inicio.x,e.clientY-inicio.y)>4||!piezaEditable)return;
      const error=validar();if(error){$('estado').textContent=error;return;}
      const r=renderer.domElement.getBoundingClientRect(),raton=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),rayo=new THREE.Raycaster();
      rayo.setFromCamera(raton,camara);
      const impacto=rayo.intersectObject(piezaEditable,false)[0];if(!impacto)return;
      const normal=impacto.face?.normal,cara=normal&&normal.z>.8?'superior':normal&&normal.y<-.8?'lateral':null;
      if(!cara){$('estado').textContent='Pulsa la cara superior (+Z) o el lateral frontal (Y = 0). Los alojamientos se abren en esas caras.';return;}
      let punto;
      try{punto=ayudasTaladros.ajustar({x:Math.round(impacto.point.x*2)/2,y:Math.round((cara==='superior'?impacto.point.y:impacto.point.z)*2)/2});}
      catch(error){$('estado').textContent=error.message;return;}
      const d=Number($('diametro').value),avellanado=$('alojamiento').value==='avellanado';
      agregarTaladro({cara,x:punto.x,v:punto.y,d,avellanado},`Taladro colocado en la cara ${cara}, X=${punto.x} mm.`);
    });
    renderer.domElement.addEventListener('pointercancel',()=>{inicioTaladro=null;});
    function ajustar(){const v=$('vista');if(!v.clientWidth)return;camara.aspect=v.clientWidth/v.clientHeight;camara.updateProjectionMatrix();renderer.setSize(v.clientWidth,v.clientHeight,false);}window.addEventListener('resize',ajustar);ajustar();
    function animar(){requestAnimationFrame(animar);controles.autoRotate=$('rotar').checked;controles.update();renderer.render(escena,camara);}animar();
  }catch(e){$('vista').textContent='No se pudo iniciar el visor 3D; puedes editar y descargar el SCAD.';document.querySelectorAll('[data-vista], #rotar, #colocar-taladro').forEach(c=>{c.disabled=true;});}
  window.fabricacionTaller=Object.freeze({
    clavePieza:()=>presetActual?'liston:'+presetActual.id:'liston',
    materialActual:()=>filamentoPieza?.codigo||null,
    motivo3mf:()=>presetActual||taladros.length?'El 3MF directo del listón admite piezas lisas. Para conservar los taladros, descarga el SCAD y genera su malla en OpenSCAD.':validar(),
    material(filamento){
      const elegido=impresora.filamentosPropuestos.find(item=>String(item.codigo)===String(filamento?.codigo));
      if((elegido||null)===filamentoPieza)return;
      filamentoPieza=elegido||null;
      if(!validar())dibujar();
    },
    exportar3mf(){
      const error=validar();if(error)throw Error(error);
      if(!filamentoPieza)throw Error('Selecciona el filamento del listón.');
      if(presetActual||taladros.length)throw Error('Este listón contiene taladros de estudio: descarga el SCAD y genera su malla en OpenSCAD para conservar todos los cortes. La salida 3MF directa del listón admite por ahora piezas lisas.');
      if(!window.THREE)throw Error('La biblioteca geométrica no está disponible.');
      const p=valores(), geo=new THREE.BoxGeometry(p.largo,p.ancho,p.alto);
      try{
        const triangulos=window.exportador3MFA1.triangulosDeGeometria(THREE,geo);
        const blob=window.exportador3MFA1.crear({triangulos,nombre:'Listón personalizado',impresora,filamento:filamentoPieza});
        const url=URL.createObjectURL(blob), enlace=document.createElement('a');
        enlace.href=url;enlace.download=`liston-${filamentoPieza.codigo}.3mf`;enlace.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
      }finally{geo.dispose();}
    }
  });
  window.modeloTallerOpenSCAD=()=>{
    const p=valores();if(validar())throw Error(validar());
    const cortadores=[];
    if(presetActual?.eje){
      for(const fijacion of marco.fijaciones.filter(f=>f.liston===presetActual.id)){
        const inicio=fijacion.id.endsWith('-1'),piloto=fijacion.piloto;
        cortadores.push([inicio?-.02:p.largo+.02,10,presetActual.eje==='x'?6:14,0,piloto.diametro,piloto.profundidad,0,0,inicio?1:-1]);
      }
    }else if(presetActual){
      for(const f of marco.fijaciones.filter(item=>item.montante===presetActual.id)){
        const x=f.exterior[2]-presetActual.caja[2],paso=f.pasoMontante,ejeX=Math.abs(f.direccion[0])===1,positivo=ejeX?f.direccion[0]>0:f.direccion[1]>0;
        const cara=positivo?-.02:20.02,pos=ejeX?[x,cara,10]:[x,10,cara],axis=ejeX?0:2,dir=ejeX?(positivo?-1:1):(positivo?1:-1);
        cortadores.push([...pos,axis,paso.diametro,20.04,0,0,dir]);
        cortadores.push([...pos,axis,paso.alojamientoDiametro,paso.alojamientoProfundidad+.02,0,0,dir]);
      }
    }else for(const h of taladros){
      cortadores.push(modeloTaladros.cortador(h,p));
    }
    return {id:'liston',parametros:{...p,cortadores}};
  };
  actualizar();
})();
