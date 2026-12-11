(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  try{
    if(!window.THREE||!THREE.OrbitControls)throw Error('Three.js no disponible');
    const vista=$('vista'),render=new THREE.WebGLRenderer({antialias:true});
    render.setPixelRatio(Math.min(window.devicePixelRatio||1,2));vista.append(render.domElement);$('estado').hidden=true;
    const escena=new THREE.Scene();escena.background=new THREE.Color(0x1b2320);
    // Reutiliza únicamente los módulos de caja; no construye ni dibuja el esqueleto.
    const geometria=window.modeloCajaP00({},false);
    const camara=new THREE.PerspectiveCamera(42,1,1,5000);camara.up.set(0,0,1);
    const orbit=new THREE.OrbitControls(camara,render.domElement);orbit.enableDamping=true;
    escena.add(new THREE.HemisphereLight(0xffffff,0x40525c,1.2));
    const luz=new THREE.DirectionalLight(0xffffff,.9);luz.position.set(200,-200,350);escena.add(luz);
    window.rejillaTallerP00(THREE,escena,{x:150,y:125,z:-2});

    const grupoPlacas=new THREE.Group();escena.add(grupoPlacas);
    const materialTornillo=new THREE.MeshStandardMaterial({color:0xb6b8b2,metalness:.72,roughness:.3});
    const marcaHuella=new THREE.MeshBasicMaterial({color:0x30352f,side:THREE.DoubleSide});
    const posicionesTornillos=[30,90,150,210].flatMap(x=>[[x,10],[x,80]]);
    const diametroPaso=3.4,diametroVastago=3,diametroCabeza=5.5;
    const profundidadAvellanado=(diametroCabeza-diametroPaso)/2;
    const alturaCabeza=(diametroCabeza-diametroVastago)/2,longitudTornillo=12;
    const ejeTornillo=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1));
    const materialPlaca=new THREE.MeshStandardMaterial({color:window.tallerImpresionA1.colorVistaPorCodigo(10100),roughness:.72});
    const materiales={izquierda:materialPlaca,derecha:materialPlaca};
    const placas=new Map();
    function matrizModulo(modulo){
      return new THREE.Matrix4().set(
        modulo.u[0],modulo.v[0],modulo.n[0],modulo.origen[0],
        modulo.u[1],modulo.v[1],modulo.n[1],modulo.origen[1],
        modulo.u[2],modulo.v[2],modulo.n[2],modulo.origen[2],
        0,0,0,1
      );
    }
    for(const lado of ['izquierda','derecha']){
      const modulos=geometria.modulos.filter(m=>m.id===lado);
      for(const modulo of modulos){
        const taladros=posicionesTornillos.map(([x,y])=>({
          x,y,diametro:diametroPaso,
          avellanado:{diametro:diametroCabeza,profundidad:profundidadAvellanado}
        }));
        const parametros={
          ancho:modulo.ancho,fondo:modulo.fondo,espesor:modulo.espesor,
          taladros,encajes:modulo.encajes||{},resaltes:modulo.resaltes||[],
          recortes:[],recortesBisagra:[],abatible:false
        };
        const malla=window.unionesP00P.malla(parametros,THREE);
        const placa=new THREE.Mesh(malla,materiales[modulo.id]);
        const matriz=matrizModulo(modulo);
        const grupo=new THREE.Group();grupo.matrixAutoUpdate=false;grupo.matrix.copy(matriz);grupo.add(placa);grupoPlacas.add(grupo);
    const vástago=new THREE.Mesh(new THREE.CylinderGeometry(diametroVastago/2,diametroVastago/2,longitudTornillo-alturaCabeza,24),materialTornillo);
    // Cabeza 90° derivada de Ø3 y Ø5,5 máx.; asiento ajustado al paso Ø3,4 para esta vista.
    const cabeza=new THREE.Mesh(new THREE.CylinderGeometry(diametroVastago/2,diametroCabeza/2,alturaCabeza,48),materialTornillo);
        for(const [x,y] of posicionesTornillos){
          const tornillo=new THREE.Group();
          const cuerpo=vástago.clone();cuerpo.quaternion.copy(ejeTornillo);
          cuerpo.position.set(x,y,alturaCabeza+(longitudTornillo-alturaCabeza)/2);tornillo.add(cuerpo);
          const cabezaTornillo=cabeza.clone();cabezaTornillo.quaternion.copy(ejeTornillo);
          cabezaTornillo.position.set(x,y,alturaCabeza/2);tornillo.add(cabezaTornillo);
          // Símbolo hexalobular esquemático; su tamaño no representa una medida de huella.
          const forma=new THREE.Shape();
          for(let i=0;i<12;i++){
            const a=i*Math.PI/6,r=i%2?.58:1.05;
            if(i===0)forma.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);else forma.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);
          }
          forma.closePath();
          const huella=new THREE.Mesh(new THREE.ShapeGeometry(forma),marcaHuella);huella.position.z=-.004;tornillo.add(huella);
          grupo.add(tornillo);
        }
        placas.set(modulo.id,{grupo,modulo,matriz});
      }
    }
    function separar(){
      const lado=$('lado').value,distancia=Number($('separacion').value);
      $('distancia').textContent=`${distancia} mm`;
      for(const [id,p] of placas){
        const activa=id===lado;
        const normal=new THREE.Vector3(...p.modulo.n).negate();
        const origen=new THREE.Vector3(...p.modulo.origen).addScaledVector(normal,activa?distancia:0);
        p.grupo.matrix.copy(p.matriz);p.grupo.matrix.setPosition(origen);p.grupo.matrixWorldNeedsUpdate=true;
        p.grupo.visible=activa;
      }
      for(const p of placas.values())p.grupo.children.slice(1).forEach(tornillo=>{tornillo.visible=$('tornillos-visibles').checked;});
      const modulo=placas.get(lado).modulo;
      $('cotas').textContent=`Lateral ${lado} · pieza única ${modulo.ancho} × ${modulo.fondo} × ${modulo.espesor} mm · 8 posiciones de tornillo ilustrativas.`;
      $('estado-separacion').textContent=distancia
        ? `La placa completa y sus ocho tornillos se desplazan ${distancia} mm hacia el exterior.`
        : 'Placa lateral completa y tornillos en su posición nominal; el esqueleto no aparece en esta composición.';
    }
    function posicion(vista){
      const izquierda=$('lado').value==='izquierda';
      const puntos={
        '3d':izquierda?[-230,-240,220]:[530,-240,220],
        exterior:izquierda?[-420,125,50]:[720,125,50],
        interior:izquierda?[420,125,50]:[-120,125,50],
        superior:[150,125,700]
      };
      orbit.target.set(izquierda?0:300,125,50);
      if(vista==='superior')puntos.superior=[izquierda?0:300,125,700];
      camara.position.set(...puntos[vista]);orbit.update();
    }
    $('lado').onchange=()=>{separar();posicion('3d');};
    $('separacion').oninput=separar;
    $('tornillos-visibles').onchange=separar;
    document.querySelectorAll('[data-camara]').forEach(b=>b.onclick=()=>posicion(b.dataset.camara));
    separar();posicion('3d');
    function ajustar(){const w=vista.clientWidth,h=vista.clientHeight;if(!w||!h)return;camara.aspect=w/h;camara.updateProjectionMatrix();render.setSize(w,h,false);}
    window.addEventListener('resize',ajustar);ajustar();
    function dibujar(){orbit.update();render.render(escena,camara);requestAnimationFrame(dibujar);}dibujar();
  }catch(error){
    $('estado').hidden=false;
    $('estado').textContent='No se pudo iniciar el visor 3D. La descripción de la composición sigue disponible.';
    document.querySelectorAll('[data-camara], #lado, #separacion, #tornillos-visibles').forEach(c=>{c.disabled=true;});
  }
})();
window.modeloTallerOpenSCAD=()=>({id:'placa-lateral',parametros:{
  ancho:240,espesor:5,alto:90,lado:document.getElementById('lado').value,
  separacion:Number(document.getElementById('separacion').value),ver_tornillos:document.getElementById('tornillos-visibles').checked
}});
