(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  try{
    if(!window.THREE||!THREE.OrbitControls)throw Error();
    const vista=$('vista'),render=new THREE.WebGLRenderer({antialias:true});render.setPixelRatio(Math.min(devicePixelRatio||1,2));vista.append(render.domElement);$('estado').hidden=true;
    const escena=new THREE.Scene();escena.background=new THREE.Color(0x1b2320);
    window.rejillaTallerP00(THREE,escena,{x:150,y:125,z:-2});
    const camara=new THREE.PerspectiveCamera(42,1,1,5000);camara.up.set(0,0,1);const orbit=new THREE.OrbitControls(camara,render.domElement);orbit.enableDamping=true;orbit.target.set(150,125,50);
    escena.add(new THREE.HemisphereLight(0xffffff,0x40525c,1.2));const luz=new THREE.DirectionalLight(0xffffff,.9);luz.position.set(200,-200,350);escena.add(luz);
    const grupos=Object.fromEntries(['tapa','paredes','suelo','bastidor'].map(id=>[id,new THREE.Group()]));Object.values(grupos).forEach(g=>escena.add(g));
    const impresora=window.tallerImpresionA1;
    const placa=new THREE.MeshStandardMaterial({color:impresora.colorVistaPorCodigo(10100),roughness:.8}), liston=new THREE.MeshStandardMaterial({color:0x68869b,roughness:.75}), metal=new THREE.MeshStandardMaterial({color:0x937d5d,roughness:.6});
    function caja(g,x,y,z,w,d,h,material){const m=new THREE.Mesh(new THREE.BoxGeometry(w,d,h),material);m.position.set(x+w/2,y+d/2,z+h/2);g.add(m);}
    const placas=[];
    function modulo(id,nombre,cara,x,y,z,w,d,h,normal){
      const g=new THREE.Group(),marcas=new THREE.Group();caja(g,x,y,z,w,d,h,placa);g.add(marcas);grupos[cara].add(g);
      const n=new THREE.Vector3(...normal), plano=normal[2]?'xy':normal[1]?'xz':'yz';
      const ejes=plano==='xy'?[[x+15,x+w-15],[y+15,y+d-15]]:plano==='xz'?[[x+15,x+w-15],[z+15,z+h-15]]:[[y+15,y+d-15],[z+15,z+h-15]];
      for(const a of ejes[0])for(const b of ejes[1]){const m=new THREE.Mesh(new THREE.CircleGeometry(3,24),metal);
        if(plano==='xy')m.position.set(a,b,normal[2]>0?z+h+.02:z-.02);
        else if(plano==='xz')m.position.set(a,normal[1]>0?y+d+.02:y-.02,b);
        else m.position.set(normal[0]>0?x+w+.02:x-.02,a,b);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),n);marcas.add(m);}
      placas.push({id,g,normal:n,marcas});const o=document.createElement('option');o.value=id;o.textContent=nombre;$('placa-separar').append(o);
    }
    const geometria=window.geometriaCajaBastidorP00();
    // Las mallas exteriores se derivan de modeloCajaP00; las marcas siguen siendo ilustrativas.
    for(const m of geometria.exterior.modulos){
      const puntos=[];
      for(const a of [0,m.ancho])for(const b of [0,m.fondo])for(const c of [0,m.espesor])
        puntos.push(m.origen.map((v,i)=>v+a*m.u[i]+b*m.v[i]+c*m.n[i]));
      const min=[0,1,2].map(i=>Math.min(...puntos.map(p=>p[i])));
      const max=[0,1,2].map(i=>Math.max(...puntos.map(p=>p[i])));
      modulo(m.id,m.id.replaceAll('-',' · '),m.grupo,...min,...max.map((v,i)=>v-min[i]),m.n.map(v=>-v));
    }
    // El bastidor comparte los ocho listones enteros y cuatro montantes del esqueleto.
    for(const m of [...geometria.marco.montantes,...geometria.marco.listones])
      grupos.bastidor.add(window.mallaBastidorP00(THREE,geometria.marco,m,liston));
    // Marcas de estudio en caras exteriores del bastidor, cubiertas por placas.
    const fijaciones=new THREE.Group(),marcaBastidor=new THREE.MeshBasicMaterial({color:impresora.colorVistaPorCodigo(10200),side:THREE.DoubleSide});grupos.bastidor.add(fijaciones);
    function marcaFijacion(x,y,z,n){const m=new THREE.Mesh(new THREE.CircleGeometry(2.4,32),marcaBastidor);m.position.set(x,y,z);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(...n));fijaciones.add(m);}
    for(const x of [11,289])for(const y of [5,245])for(const z of [15,85])marcaFijacion(x,y+(y===5?-.03:.03),z,[0,y===5?-1:1,0]);
    for(const x of [19,281])for(const y of [15,235])for(const z of [5,95])marcaFijacion(x,y,z+(z===5?-.03:.03),[0,0,z===5?-1:1]);
    function visibilidad(){for(const id of Object.keys(grupos))grupos[id].visible=$(id).checked;for(const p of placas)p.marcas.visible=$('cabezas').checked;fijaciones.visible=$('fijaciones-bastidor').checked;}
    for(const id of [...Object.keys(grupos),'cabezas','fijaciones-bastidor'])$(id).onchange=visibilidad;
    function separar(){const distancia=Number($('separacion').value),id=$('placa-separar').value;$('distancia').textContent=distancia+' mm';for(const p of placas)p.g.position.copy(p.normal).multiplyScalar(id==='todas'||id===p.id?distancia:0);}
    $('separacion').oninput=separar;$('placa-separar').onchange=separar;
    visibilidad();separar();
    function posicion(v){const c={general:[500,-390,340],superior:[150,124.9,650],frontal:[150,-500,50],lateral:[750,125,50]};camara.position.set(...c[v]);orbit.update();}
    document.querySelectorAll('[data-vista]').forEach(b=>b.onclick=()=>posicion(b.dataset.vista));$('acercar').onclick=() => camara.position.sub(orbit.target).multiplyScalar(.8).add(orbit.target);$('alejar').onclick=() => camara.position.sub(orbit.target).multiplyScalar(1.25).add(orbit.target);posicion('general');
    function resize(){const w=vista.clientWidth,h=vista.clientHeight;if(!w||!h)return;camara.aspect=w/h;camara.updateProjectionMatrix();render.setSize(w,h,false);}window.addEventListener('resize',resize);resize();
    function dibujar(){orbit.update();render.render(escena,camara);requestAnimationFrame(dibujar);}dibujar();
  }catch(e){
    $('estado').hidden=false;
    $('estado').textContent='No se pudo iniciar el visor 3D. La ficha de la propuesta sigue disponible.';
    document.querySelectorAll('[data-vista], #acercar, #alejar, #solo-esqueleto, .opciones-visor input, #separacion, #placa-separar').forEach(c=>{c.disabled=true;});
  }
})();
window.modeloTallerOpenSCAD=()=>({id:'bastidor',parametros:{
  separacion:Number(document.getElementById('separacion').value),
  placa_separada:Math.max(0,document.getElementById('placa-separar').selectedIndex),
  ver_tapa:document.getElementById('tapa').checked,ver_paredes:document.getElementById('paredes').checked,
  ver_suelo:document.getElementById('suelo').checked,ver_bastidor:document.getElementById('bastidor').checked
}});
