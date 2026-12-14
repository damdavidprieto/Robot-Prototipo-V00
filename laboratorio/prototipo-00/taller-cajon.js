(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const modelo = window.modeloCajonP00;
  const impresora = window.tallerImpresionA1;
  if (!modelo || !impresora) throw Error('Faltan las fuentes compartidas del cajón.');
  const bloques = window.bloquesTaller;
  [['dimensiones','cajon-dimensiones'],['seccion-taladros','cajon-agujeros'],['preparar-impresion','cajon-impresion'],['salida','cajon-salida']]
    .forEach(([id,clave])=>bloques.preparar($(id),clave));

  const campos = ['ancho','fondo','alto','grosor','pestaña'];
  let editorTaladros;
  const valores = () => ({...Object.fromEntries(campos.map(id => [id, $(id).valueAsNumber])),taladros:editorTaladros?.leer()||[]});
  let escena,camara,renderer,controles,grupo;

  function croquis(p) {
    const svg=$('croquis'),ns='http://www.w3.org/2000/svg';
    svg.replaceChildren();
    const crear=(n,a)=>{const v=document.createElementNS(ns,n);Object.entries(a).forEach(([k,val])=>v.setAttribute(k,val));svg.append(v);};
    if(modelo.validar(p).length)return;
    const e=Math.min(290/p.ancho,180/p.fondo),x=(360-p.ancho*e)/2,y=(230-p.fondo*e)/2;
    crear('rect',{x,y,width:p.ancho*e,height:p.fondo*e,fill:'#c6deea',stroke:'#324659'});
    if(p.pestaña>0){
      crear('rect',{x:x-p.pestaña*e/2,y:y+e*p.fondo*.2,width:p.pestaña*e,height:e*p.fondo*.6,fill:'#7295aa',stroke:'#324659'});
      crear('rect',{x:x+p.ancho*e-p.pestaña*e/2,y:y+e*p.fondo*.2,width:p.pestaña*e,height:e*p.fondo*.6,fill:'#7295aa',stroke:'#324659'});
    }
    for(const h of p.taladros||[]){
      crear('circle',{cx:x+h.x*e,cy:y+(p.fondo-h.y)*e,r:(h.diametro||5)*e/2,fill:'#182334'});
    }
  }
  function dibujar() {
    if(!grupo)return;
    while(grupo.children.length){const m=grupo.children[0];grupo.remove(m);m.geometry?.dispose();m.material?.dispose();}
    const p=valores(),g=p.grosor;
    const material=new THREE.MeshStandardMaterial({color:impresora.colorVistaPorCodigo(10103),roughness:.72});
    const caja=(w,d,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,d,h),material);m.position.set(x+w/2,y+d/2,z+h/2);grupo.add(m);};
    caja(p.ancho,p.fondo,g,0,0,0);
    caja(g,p.fondo,p.alto-g,0,0,g);
    caja(g,p.fondo,p.alto-g,p.ancho-g,0,g);
    caja(p.ancho,g,p.alto-g,0,0,g);
    caja(p.ancho,g,p.alto-g,0,p.fondo-g,g);
    if(p.pestaña>0){
      caja(p.pestaña,g,p.alto*.55,-p.pestaña,p.fondo-g,p.alto-p.alto*.55);
      caja(p.pestaña,g,p.alto*.55,p.ancho,p.fondo-g,p.alto-p.alto*.55);
    }
    for(const h of p.taladros||[]){
      const radio=(h.diametro||5)/2;
      const marca=new THREE.Mesh(new THREE.CircleGeometry(radio,24),new THREE.MeshBasicMaterial({color:0x17221e,side:THREE.DoubleSide}));
      marca.position.set(h.x,h.y,p.alto+0.04);marca.rotation.z=0;grupo.add(marca);
    }
  }
  function actualizar(){
    const p=valores(),errores=modelo.validar(p),env=modelo.envolvente(p);
    $('cotas').textContent=errores.length?'Cotas pendientes de corregir':`X ${p.ancho} × Y ${p.fondo} × Z ${p.alto} mm · pared ${p.grosor} mm · pestañas ${p.pestaña} mm`;
    bloques.resumen('dimensiones',`Ancho ${p.ancho} · Fondo ${p.fondo} · Alto ${p.alto} mm · Pared ${p.grosor} mm`);
    const ajuste=env.cabe?`cabe · envolvente ${env.ancho} × ${env.fondo} × ${env.alto} mm`:`no cabe · envolvente ${env.ancho} × ${env.fondo} × ${env.alto} mm`;
    $('resultado-ajuste').textContent=ajuste+'; confirma orientación y laminado en Bambu Studio.';
    bloques.resumen('preparar-impresion',impresora.modelo+' · '+(env.cabe?'cabe':'no cabe'));
    bloques.resumen('salida',errores.length?'SCAD no disponible':'SCAD del cajón');
    const n=(p.taladros||[]).length;
    bloques.resumen('seccion-taladros',n?`${n} ${n===1?'agujero':'agujeros'}`:'Sin agujeros');
    $('descargar').disabled=errores.length>0;
    croquis(p);
    dibujar();
  }
  campos.forEach(id=>$(id).addEventListener('input',actualizar));
  if(window.editorTaladrosP00P){
    editorTaladros=window.editorTaladrosP00P.crear({contenedor:$('taladros'),onChange:actualizar});
    editorTaladros.panelNuevo($('nuevo-agujero-campos'));
  }
  $('agregar').onclick=()=>{if(editorTaladros){editorTaladros.agregar(undefined,{enfocar:true});actualizar();}};
  $('dimensionar-cajon-a1').addEventListener('click',()=>{
    $('ancho').value=246;$('fondo').value=246;
    actualizar();
    window.dispatchEvent(new Event('taller-editor-actualizado'));
  });
  $('descargar').onclick=()=>{
    const p=valores();
    const scad=modelo.scad(p);
    const blob=new Blob([scad],{type:'text/plain'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='P00-cajon-bajo-escritorio.scad';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  try{
    if(!window.THREE||!THREE.OrbitControls)throw Error();
    escena=new THREE.Scene();escena.background=new THREE.Color(0x1b2320);
    renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));$('vista').append(renderer.domElement);
    camara=new THREE.PerspectiveCamera(42,1,.1,5000);camara.up.set(0,0,1);controles=new THREE.OrbitControls(camara,renderer.domElement);controles.enableDamping=true;
    const p=valores();
    const cx=p.ancho/2,cy=p.fondo/2,cz=p.alto/2,d=Math.max(p.ancho,p.fondo,p.alto);
    controles.target.set(cx,cy,cz);
    camara.position.set(cx+d*.8,cy-d*.9,cz+d*.8);
    camara.lookAt(cx,cy,cz);
    escena.add(new THREE.HemisphereLight(0xffffff,0x40525c,1.2));const luz=new THREE.DirectionalLight(0xffffff,.8);luz.position.set(300,-300,400);escena.add(luz);
    grupo=new THREE.Group();escena.add(grupo);
    window.rejillaTallerP00(THREE,escena,{tamano:246,x:123,y:123,z:-5});
    document.querySelectorAll('[data-vista]').forEach(b=>b.onclick=()=>{
      const p=valores(),cx=p.ancho/2,cy=p.fondo/2,cz=p.alto/2,d=Math.max(p.ancho,p.fondo,p.alto);
      controles.target.set(cx,cy,cz);
      const vistas={superior:[cx,cy,cz+d*1.6],frontal:[cx,cy-d*1.6,cz],lateral:[cx+d*1.6,cy,cz],centrar:[cx+d*.8,cy-d*.9,cz+d*.8],'3d':[cx+d*.8,cy-d*.9,cz+d*.8]};
      if(b.dataset.vista==='acercar')camara.position.sub(controles.target).multiplyScalar(.8).add(controles.target);
      else if(b.dataset.vista==='alejar')camara.position.sub(controles.target).multiplyScalar(1.25).add(controles.target);
      else camara.position.set(...vistas[b.dataset.vista]);
      controles.update();
    });
    $('rotar').onchange=e=>controles.autoRotate=e.target.checked;
    function ajustar(){const v=$('vista'),w=v.clientWidth,h=v.clientHeight;if(!w||!h)return;camara.aspect=w/h;camara.updateProjectionMatrix();renderer.setSize(w,h,false);}
    window.addEventListener('resize',ajustar);
    if(window.ResizeObserver)new ResizeObserver(ajustar).observe($('vista'));
    ajustar();
    controles.update();
    function animar(){requestAnimationFrame(animar);controles.update();renderer.render(escena,camara);}animar();
  }catch(_){$('vista').textContent='No se pudo iniciar el visor 3D; el croquis y el SCAD siguen disponibles.';}
  actualizar();
  window.modeloTallerOpenSCAD=()=>({id:'cajon-p00',parametros:valores()});
})();
