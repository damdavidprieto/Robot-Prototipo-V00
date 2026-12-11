/* Bisagra P00-B01. Coordenadas de montaje: X eje, N hacia dentro, V hacia arriba. */
(function(root){
  'use strict';
  const eje=-3.5, paso=8, radio=3.2, pasador=3.2;
  const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
  const circulo=(x,y,r)=>Array.from({length:48},(_,i)=>{
    const a=2*Math.PI*i/48;return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
  const axial=(perfil,desde,hasta,huecos=[])=>({plano:'nv',perfil,desde,hasta,huecos});
  const suelo=(perfil,desde,hasta,huecos=[])=>({plano:'xn',perfil,desde,hasta,huecos});
  const pared=(perfil,desde,hasta,huecos=[])=>({plano:'xv',perfil,desde,hasta,huecos});
  const tambor=(a,b)=>axial(circulo(eje,0,radio),a,b,[circulo(eje,0,pasador/2)]);
  const fijo=[], movil=[];
  for(const x of [-paso,paso]){
    fijo.push(tambor(x-2.75,x+2.75));
    fijo.push(axial([[-1.85,-2.5],[8.1,-2.5],[8.1,3],[11,3],[11,5.5],[7.3,5.5],[7.3,-.4],[-1.85,-.4]],x-2.75,x+2.75));
    fijo.push(suelo(rect(x-3.5,9,x+3.5,18.5),3,6,[circulo(x,13,1.7)]));
  }
  fijo.push(suelo(rect(-11.5,17,11.5,20),3,6));
  movil.push(tambor(-3.75,3.75));
  movil.push(axial([[-1.85,.4],[11.2,.4],[11.2,9],[8.6,9],[8.6,2.7],[-1.85,2.7]],-3.75,3.75));
  movil.push(pared(rect(-11.5,6.5,11.5,14),8,11,[circulo(-paso,10,1.7),circulo(paso,10,1.7)]));
  const hojas={fija:fijo,movil};
  function asiento(rol,centro) {
    const esBase=rol==='base', y=esBase?13:10, mitad=esBase?12:4.5;
    return {
      resaltes:[-paso,paso].map(dx=>({x:centro+dx,y,d:8,altura:3,piloto:3})),
      recorte:rect(centro-mitad,-.1,centro+mitad,esBase?8.5:5)
    };
  }
  function scad(rol) {
    function extruir(p) {
      const molde=()=> 'linear_extrude('+String(p.hasta-p.desde)+') difference(){ polygon('+JSON.stringify(p.perfil)+');'+
        p.huecos.map(h=>'polygon('+JSON.stringify(h)+');').join('')+'}';
      if(p.plano==='nv')return 'multmatrix([[0,0,1,'+p.desde+'],[1,0,0,0],[0,1,0,0],[0,0,0,1]]) '+molde();
      if(p.plano==='xv')return 'translate([0,'+p.hasta+',0]) rotate([90,0,0]) '+molde();
      return 'translate([0,0,'+p.desde+']) '+molde();
    }
    const variante=rol==='fija'?hojas.fija:hojas.movil;
    return '// P00-B01 · mm · montaje de estudio; pasador nominal Ø3 mm.\nunion(){\n'+variante.map(extruir).join('\n')+'\n}\n';
  }
  function vista(rol,THREE,material) {
    const grupo=new THREE.Group();
    for(const tramo of hojas[rol]){
      const vector=pt=>new THREE.Vector2(...pt);
      const forma=new THREE.Shape(tramo.perfil.map(vector));
      forma.holes=tramo.huecos.map(contorno=>new THREE.Path(contorno.map(vector)));
      const geo=new THREE.ExtrudeGeometry(forma,{depth:tramo.hasta-tramo.desde,bevelEnabled:false});
      const mesh=new THREE.Mesh(geo,material.clone());
      if(tramo.plano==='nv')mesh.applyMatrix4(new THREE.Matrix4().set(
        0,0,1,tramo.desde, 1,0,0,0, 0,1,0,0, 0,0,0,1));
      else if(tramo.plano==='xv'){mesh.rotation.x=Math.PI/2;mesh.position.y=tramo.hasta;}
      else mesh.position.z=tramo.desde;
      grupo.add(mesh);
    }
    return grupo;
  }
  const api={eje,hojas,asiento,scad,vista};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.bisagraP00=api;
})(typeof window!=='undefined'?window:globalThis);
