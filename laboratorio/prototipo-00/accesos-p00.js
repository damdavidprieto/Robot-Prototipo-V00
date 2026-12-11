/* Posición de los accesos en la cara exterior, en mm desde su esquina inferior. */
(function(root) {
  'use strict';
  const uniones=typeof module!=='undefined'&&module.exports?require('./uniones-p00-p.js'):root.unionesP00P;
  const caras={
    frontal:{nombre:'Frontal',ancho:300,alto:90,origen:[0,0,5],u:[1,0,0],v:[0,0,1]},
    trasera:{nombre:'Trasera',ancho:300,alto:90,origen:[0,250,5],u:[1,0,0],v:[0,0,1]},
    izquierda:{nombre:'Izquierda',ancho:240,alto:90,origen:[0,5,5],u:[0,1,0],v:[0,0,1]},
    derecha:{nombre:'Derecha',ancho:240,alto:90,origen:[300,5,5],u:[0,1,0],v:[0,0,1]},
    suelo:{nombre:'Suelo',ancho:300,alto:250,origen:[0,0,0],u:[1,0,0],v:[0,1,0]},
    tapa:{nombre:'Tapa',ancho:300,alto:250,origen:[0,0,100],u:[1,0,0],v:[0,1,0]}
  };
  const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
  function perfil({x,y,ancho,alto,radio:r}) {
    const l=x-ancho/2, d=x+ancho/2, b=y-alto/2, t=y+alto/2;
    if(!r)return rect(l,b,d,t);
    const centros=[[d-r,b+r],[d-r,t-r],[l+r,t-r],[l+r,b+r]];
    const puntos=[];
    for(const [i,[cx,cy]] of centros.entries())for(let j=0;j<=8;j++){
      const a=(i-1)*Math.PI/2+j*Math.PI/16;
      const pt=[cx+r*Math.cos(a),cy+r*Math.sin(a)].map(q=>Math.round(q*1e7)/1e7);
      if(!puntos.some(q=>q[0]===pt[0]&&q[1]===pt[1]))puntos.push(pt);
    }
    return puntos;
  }
  function cajaDelPerfil(p) {
    return [0,1].map(i=>[Math.min(...p.map(q=>q[i])),Math.max(...p.map(q=>q[i]))]);
  }
  const toca=(a,b)=>a.every(([lo,hi],i)=>lo<=b[i][1]+1e-6&&hi>=b[i][0]-1e-6);
  const local=(p,xyz)=>[p.u,p.v].map(eje=>eje.reduce((n,v,i)=>n+v*(xyz[i]-p.origen[i]),0));
  const mundo=(p,[u,v])=>p.origen.map((q,i)=>q+u*p.u[i]+v*p.v[i]);
  const enCara=(p,cara)=>p.id===cara||p.id.startsWith(cara+'-');
  function obstaculos(caja,cara) {
    const f=caras[cara];
    return caja.modulos.filter(p=>enCara(p,cara)).flatMap(p=>[
      ...uniones.perfiles(p).map((perfil,i)=>({
        id:p.id+'-encaje-'+i,pieza:p.id,tipo:'encaje',puntos:perfil.perfil.map(pt=>local(f,mundo(p,pt)))
      })),
      ...(p.reservasAcceso||[]).map((b,i)=>({
        id:p.id+'-reserva-'+i,pieza:p.id,tipo:b.tipo,
        puntos:rect(b.x-b.ancho/2,b.y-b.alto/2,b.x+b.ancho/2,b.y+b.alto/2).map(pt=>local(f,mundo(p,pt)))
      })),
      ...p.resaltes.map((b,i)=>({
        id:p.id+'-resalte-'+i,pieza:p.id,tipo:'resalte',centro:local(f,mundo(p,[b.x,b.y])),radio:b.d/2
      }))
    ]);
  }
  function chocaPoligono(a,b) {
    return [a,b].every(p=>p.every(([x,y],i)=>{
      const [u,v]=p[(i+1)%p.length], dx=x-u,dy=y-v, largo=Math.hypot(dx,dy);
      const proyectar=([px,py])=>(dy*px-dx*py)/largo;
      const aa=a.map(proyectar), bb=b.map(proyectar);
      return Math.max(...aa)>=Math.min(...bb)-1e-6&&Math.max(...bb)>=Math.min(...aa)-1e-6;
    }));
  }
  function chocaCirculo(p,[x,y],r) {
    let exterior=false;
    for(const [i,[a,b]] of p.entries()){
      const [c,d]=p[(i+1)%p.length], dx=c-a,dy=d-b,largo=dx*dx+dy*dy;
      if(dx*(y-b)-dy*(x-a)<0)exterior=true;
      const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/largo));
      if(Math.hypot(x-a-t*dx,y-b-t*dy)<=r+1e-6)return true;
    }
    return !exterior;
  }
  function envolvente(o) {
    if(o.puntos)return cajaDelPerfil(o.puntos);
    return o.centro.map(v=>[v-o.radio,v+o.radio]);
  }
  function sugerir(caja,accesos,acceso,aceptar=()=>true) {
    const f=caras[acceso.cara];
    if(!f||![acceso.x,acceso.y,acceso.ancho,acceso.alto,acceso.radio].every(Number.isFinite)||
        acceso.ancho<2||acceso.alto<2||acceso.radio<0||acceso.radio>Math.min(acceso.ancho,acceso.alto)/2||
        acceso.ancho>f.ancho||acceso.alto>f.alto)return null;
    const cerca=[...obstaculos(caja,acceso.cara).map(envolvente),
      ...accesos.filter(a=>a.id!==acceso.id&&a.cara===acceso.cara).map(a=>cajaDelPerfil(perfil(a)))];
    const punto=[acceso.x,acceso.y], margen=[acceso.ancho/2,acceso.alto/2];
    const cotas=[f.ancho,f.alto].map((total,i)=>{
      const m=margen[i];
      const opciones=cerca.flatMap(v=>[Math.floor((v[i][0]-m-.1)*2)/2,Math.ceil((v[i][1]+m+.1)*2)/2]);
      return [...new Set([Math.max(m,Math.min(total-m,punto[i])),m,total-m,...opciones])]
        .filter(x=>x>=m&&x<=total-m);
    });
    const opciones=cotas[0].flatMap(x=>cotas[1].map(y=>({x,y,distancia:Math.hypot(x-punto[0],y-punto[1])})));
    opciones.sort((a,b)=>a.distancia-b.distancia);
    const previos=accesos.filter(a=>a.id!==acceso.id);
    return opciones.find(({x,y,distancia})=>distancia>1e-6&&
      !aplicar(caja,[...previos,{...acceso,x,y}]).errores.length&&aceptar({x,y}))||null;
  }
  function proponer(caja,lista,acceso,aceptar=()=>true) {
    const f=caras[acceso.cara];
    if(!f||![acceso.x,acceso.y,acceso.ancho,acceso.alto,acceso.radio].every(Number.isFinite)||
        acceso.ancho<2||acceso.alto<2||acceso.radio<0||acceso.radio>Math.min(acceso.ancho,acceso.alto)/2)return [];
    const ext=acceso.tapa?.margen||0;
    const hx=acceso.ancho/2+ext, hy=acceso.alto/2+ext;
    if(2*hx>f.ancho||2*hy>f.alto)return [];
    const previos=lista.filter(a=>a.id!==acceso.id);
    const zonas=[...obstaculos(caja,acceso.cara).map(envolvente),
      ...previos.filter(a=>a.cara===acceso.cara).map(a=>cajaDelPerfil(perfil(a)))];
    function coordenadas(inicio,fin,preferida){
      const pasos=Math.max(1,Math.ceil((fin-inicio)/10));
      return [...new Set([Math.max(inicio,Math.min(fin,preferida)),
        ...Array.from({length:pasos+1},(_,i)=>Math.round((inicio+(fin-inicio)*i/pasos)*2)/2)])]
        .filter(p=>p>=inicio&&p<=fin);
    }
    const muestras=coordenadas(hx,f.ancho-hx,acceso.x).flatMap(x=>
      coordenadas(hy,f.alto-hy,acceso.y).map(y=>{
        const borde=Math.min(x-hx,y-hy,f.ancho-x-hx,f.alto-y-hy);
        const despeje=Math.min(borde,...zonas.map(([[l,r],[b,t]])=>
          Math.hypot(Math.max(l-x-hx,x-hx-r,0),Math.max(b-y-hy,y-hy-t,0))));
        const distancia=Math.hypot(x-acceso.x,y-acceso.y);
        return {x,y,despeje,puntuacion:distancia*.35-Math.min(despeje,20)};
      }));
    muestras.sort((a,b)=>a.puntuacion-b.puntuacion||b.despeje-a.despeje);
    const libres=[];
    for(const {x,y,despeje} of muestras) {
      if(libres.some(p=>Math.hypot(x-p.x,y-p.y)<15))continue;
      const valores=[...previos,{...acceso,x,y}], comprobado=aplicar(caja,valores);
      if(comprobado.errores.length||!aceptar(valores))continue;
      libres.push({x,y,despeje,piezas:comprobado.afectados.get(acceso.id)});
      if(libres.length===3)break;
    }
    return libres;
  }
  function aplicar(caja, accesos) {
    const errores=[], afectados=new Map(), activos=[], recortes=new Map(), conflictos=[], ids=new Set();
    for(const a of accesos) {
      if(typeof a?.id!=='string'||!a.id.trim()||ids.has(a.id)){
        errores.push('Cada acceso necesita un identificador de texto único.');continue;
      }
      ids.add(a.id);
      const cara=Object.hasOwn(caras,a?.cara)?caras[a.cara]:null;
      if(!cara||![a.x,a.y,a.ancho,a.alto,a.radio].every(Number.isFinite)||
        a.ancho<2||a.alto<2||a.radio<0||a.radio>Math.min(a.ancho,a.alto)/2){
        errores.push('Revisa el tamaño del acceso y el radio de las esquinas.');continue;
      }
      const etiqueta='Acceso '+a.id;
      const puntos=perfil(a), limites=cajaDelPerfil(puntos);
      const [[x0,x1],[y0,y1]]=limites;
      if(x0<0||y0<0||x1>cara.ancho||y1>cara.alto){
        errores.push(etiqueta+' sale de la cara '+cara.nombre.toLowerCase()+'.');continue;
      }
      if(activos.some(b=>b.cara===a.cara&&toca(b.limites,limites)&&chocaPoligono(puntos,b.puntos))){
        errores.push(etiqueta+' toca otro acceso. Separa sus contornos.');continue;
      }
      const bloqueos=obstaculos(caja,a.cara).filter(o=>toca(limites,envolvente(o))&&
        (o.puntos?chocaPoligono(puntos,o.puntos):chocaCirculo(puntos,o.centro,o.radio)));
      if(bloqueos.length){
        conflictos.push(...bloqueos.map(o=>({...o,acceso:a.id})));
        const referencias=[...new Set(bloqueos.map(o=>o.tipo+' de '+o.pieza))];
        errores.push(etiqueta+' coincide con '+referencias.join(' y ')+'.');
        continue;
      }
      const piezas=[];
      for(const p of caja.modulos.filter(m=>enCara(m,a.cara))){
        const region=puntos.map(pt=>local(p,mundo(cara,pt)));
        const bounds=cajaDelPerfil(region), base=rect(0,0,p.ancho,p.fondo);
        if(!toca(bounds,[[0,p.ancho],[0,p.fondo]]))continue;
        const anteriores=recortes.get(p.id)||[];
        const candidato=[...anteriores,region];
        const {inferior,superior}=uniones.contornos(p);
        if(uniones.recortar(inferior,[...(p.recortesBisagra||[]),...candidato]).length!==1||uniones.recortar(superior,[...(p.recortesBisagra||[]),...candidato]).length!==1) {
          errores.push(etiqueta+' dejaría '+p.id+' sin material o en varias piezas.');continue;
        }
        const area=anillo=>Math.abs(anillo.reduce((s,[x,y],i)=>{
          const [u,v]=anillo[(i+1)%anillo.length];return s+x*v-y*u;
        },0))/2;
        const superficie=rs=>uniones.recortar(base,rs).reduce((s,p)=>s+area(p.exterior)-p.huecos.reduce((m,h)=>m+area(h),0),0);
        if(superficie(anteriores)-superficie(candidato)>1e-5)piezas.push({p,candidato});
      }
      if(!piezas.length && !errores.some(e=>e.startsWith(etiqueta+' ')))errores.push(etiqueta+' no recorta ninguna placa.');
      activos.push({...a,limites,puntos});
      afectados.set(a.id,piezas.map(({p})=>p.id));
      for(const {p,candidato} of piezas)recortes.set(p.id,candidato);
    }
    return {errores,afectados,recortes,conflictos};
  }
  const api={caras,perfil,aplicar,obstaculos,sugerir,proponer,local,mundo,enCara};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.accesosP00=api;
})(typeof window!=='undefined'?window:globalThis);
