/* Variante geométrica: refuerzo local hacia Z positivo; cierre lateral aún por diseñar. */
(function(root){
  'use strict';
  const minimo=13, profundidad=14, margenLateral=3;
  const activo=p=>p.refuerzoInteriorEncajes===true;
  // Saliente medido desde la cara interior Z=espesor, no desde Z=0.
  const altura=p=>p.espesor+minimo;
  function fijaciones(p, fs){
    if(p.fijacionVerticalEncajes!==true)return [];
    const mitad=altura(p)/2;
    return fs.map(f=>({
      x:f.agujero.x,y:f.agujero.y,d:f.lengua?3.4:2.5,
      desde:f.lengua?mitad:1,hasta:f.lengua?altura(p):mitad,
      pasante:f.lengua
    }));
  }
  function zonas(p,fs){
    return fs.map(f=>{
      const medio=f.centro, semi=8+(f.lengua?0:(p.holguraEncajeMm??.2))+margenLateral;
      const punto={inferior:(u,v)=>[u,-v],derecho:(u,v)=>[p.ancho+v,u],superior:(u,v)=>[p.ancho-u,p.fondo+v],izquierdo:(u,v)=>[-v,p.fondo-u]}[f.lado];
      return {lado:f.lado,indice:f.indice,perfil:[[medio-semi,-profundidad],[medio+semi,-profundidad],[medio+semi,0],[medio-semi,0]].map(q=>punto(...q))};
    });
  }
  function scad(p,u){
    const fs=u.perfiles(p),H=altura(p),z=p.espesor,bosses=u.resaltesDe(p),tornillos=fijaciones(p,fs);
    const bisagras=(p.bisagrasIntegradas||[]).map(b=>u.bisagrasIntegradas.scad(b,z,p.ancho,p.fondo));
    const extr=(perfil,base,h)=>`translate([0,0,${base}]) linear_extrude(${h}) polygon(${JSON.stringify(perfil)});`;
    const tubo=(c,base,h)=>`translate([${c.x},${c.y},${base}]) cylinder(h=${h},d=${c.d});`;
    return ['// P00-P: mm. Cara exterior Z=0; refuerzo interior. Reserva geométrica: cierre lateral pendiente.',
      '$fn=48;','difference(){ union(){',`cube([${p.ancho},${p.fondo},${z}]);`,
      ...zonas(p,fs).map(f=>extr(f.perfil,0,H)),...fs.filter(f=>f.lengua).map(f=>extr(f.perfil,H/2,H/2)),
      ...bosses.map(b=>tubo(b,z,b.altura)),...bisagras.map(b=>b.solido),'}',
      ...fs.filter(f=>!f.lengua).map(f=>extr(f.perfil,H/2,H/2+.02)),
      ...tornillos.map(h=>tubo(h,h.desde-(h.pasante ? .02 : 0),h.hasta-h.desde+(h.pasante ? .04 : .02))),
      ...p.taladros.flatMap(h=>[h.tipo==='roscado'?u.cortadorRosca(h,z):tubo({x:h.x,y:h.y,d:h.diametro},-.02,z+.04),
        h.avellanado?`translate([${h.x},${h.y},0]) cylinder(h=${h.avellanado.profundidad},d1=${h.avellanado.diametro},d2=${u.diametroEnvolvente(h)});`:null].filter(Boolean)),
      ...bosses.map(b=>tubo({x:b.x,y:b.y,d:b.piloto},z,b.altura+.02)),
      ...[...(p.recortes||[]),...(p.recortesBisagra||[])].map(r=>extr(r,-.02,Math.max(H,z,...bosses.map(b=>z+b.altura))+.04)),
      ...bisagras.flatMap(b=>b.cortadores),
      '}',''].join('\n');
  }
  function malla(p,THREE,u){
    const clip=typeof module!=='undefined'&&module.exports?require('./vendor/polygon-clipping-0.15.7.js'):root.polygonClipping;
    if(!clip)throw Error('Falta la biblioteca de operaciones de polígonos.');
    const fs=u.perfiles(p),H=altura(p),z=p.espesor,bosses=u.resaltesDe(p),tornillos=fijaciones(p,fs),posiciones=[];
    const rect=[[0,0],[p.ancho,0],[p.ancho,p.fondo],[0,p.fondo]];
    const pol=r=>[r],area=r=>r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-b[0]*a[1];},0)/2;
    const limpio=(r,exterior)=>{
      let out=r.map(q=>q.map(v=>Math.round(v*1e7)/1e7));
      if(out.length>1&&out[0][0]===out.at(-1)[0]&&out[0][1]===out.at(-1)[1])out.pop();
      if((area(out)>0)!==exterior)out.reverse();return out;
    };
    const normalizar=mp=>mp.map(poly=>poly.map((r,i)=>limpio(r,i===0)));
    const anilloTornillo=t=>u.anillo(t).map(q=>q.map(v=>Math.round(v*1e7)/1e7));
    const unir=polys=>polys.length?normalizar(clip.union(...polys)):[];
    const diferencia=(a,b)=>a.length?(b.length?normalizar(clip.difference(a,b)):a):[];
    const recortes=[...(p.recortes||[]),...(p.recortesBisagra||[])].map(pol);
    function seccion(h){
      const piezas=[];
      if(h<z)piezas.push(pol(rect));
      if(h<H){
        piezas.push(...zonas(p,fs).map(f=>pol(f.perfil)));
        if(h>=H/2)piezas.push(...fs.filter(f=>f.lengua).map(f=>pol(f.perfil)));
      }
      piezas.push(...bosses.filter(b=>h>=z&&h<z+b.altura).map(b=>pol(u.anillo(b))));
      let s=unir(piezas);
      if(h>=H/2&&h<H)s=diferencia(s,unir(fs.filter(f=>!f.lengua).map(f=>pol(f.perfil))));
      for(const r of recortes)s=diferencia(s,[r]);
      return s;
    }
    const niveles=[...new Set([0,z,H/2,H,...bosses.map(b=>z+b.altura)])].sort((a,b)=>a-b);
    const capas=niveles.slice(0,-1).map((lo,i)=>({lo,hi:niveles[i+1],forma:seccion((lo+niveles[i+1])/2)}));
    const superficies=[];
    function agujeros(h){
      return [...(h<=z?p.taladros.map(t=>pol(u.anillo({x:t.x,y:t.y,d:h===0&&t.avellanado?t.avellanado.diametro:u.diametroEnvolvente(t)}))):[]),
        ...bosses.filter(b=>h>z&&h<=z+b.altura).map(b=>pol(u.anillo({x:b.x,y:b.y,d:b.piloto}))),
        ...tornillos.filter(t=>h>=t.desde&&h<=t.hasta).map(t=>pol(anilloTornillo(t)))];
    }
    for(let i=0;i<niveles.length;i++){
      const bajo=i?capas[i-1].forma:[],encima=i<capas.length?capas[i].forma:[];
      for(const [a,b,arriba] of [[bajo,encima,true],[encima,bajo,false]]){
        let cara=diferencia(a,b);
        for(const hole of agujeros(niveles[i]))cara=diferencia(cara,[hole]);
        superficies.push({forma:cara,h:niveles[i],arriba});
      }
    }
    const vertices=[...capas.flatMap(c=>c.forma.flat(2)),...superficies.flatMap(c=>c.forma.flat(2))].map(q=>q.map(Math.fround));
    function partir(a,b){
      a=a.map(Math.fround);b=b.map(Math.fround);
      const dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy;
      const pts=new Map();
      for(const q of vertices){const t=((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l2;
        if(t>1e-7&&t<1-1e-7&&Math.abs((q[0]-a[0])*dy-(q[1]-a[1])*dx)<1e-6)pts.set(q.join(','),{q,t});}
      return [a,...[...pts.values()].sort((a,b)=>a.t-b.t).map(o=>o.q)];
    }
    function cara(poly,h,arriba){
      const shape=new THREE.Shape(poly[0].map(q=>new THREE.Vector2(...q)));
      shape.holes=poly.slice(1).map(r=>new THREE.Path(r.map(q=>new THREE.Vector2(...q))));
      const geo=new THREE.ShapeGeometry(shape),v=geo.attributes.position;
      for(let i=0;i<geo.index.count;i+=3){
        const ids=[0,1,2].map(j=>geo.index.getX(i+j));if(!arriba)ids.reverse();
        const tri=ids.map(j=>[v.getX(j),v.getY(j)]),borde=tri.flatMap((a,j)=>partir(a,tri[(j+1)%3]));
        if(borde.length===3)for(const q of borde)posiciones.push(...q,h);
        else{const centro=[0,1].map(k=>tri.reduce((s,q)=>s+q[k],0)/3);borde.forEach((q,j)=>posiciones.push(...centro,h,...q,h,...borde[(j+1)%borde.length],h));}
      }
      geo.dispose();
    }
    function pared(r,lo,hi){
      for(let i=0;i<r.length;i++){
        const puntos=[...partir(r[i],r[(i+1)%r.length]),r[(i+1)%r.length]];
        for(let j=0;j<puntos.length-1;j++){const a=puntos[j],b=puntos[j+1];posiciones.push(...a,lo,...b,lo,...b,hi,...a,lo,...b,hi,...a,hi);}
      }
    }
    for(const c of capas)for(const poly of c.forma)for(const ring of poly)pared(ring,c.lo,c.hi);
    for(const s of superficies)for(const poly of s.forma)cara(poly,s.h,s.arriba);
    // Los taladros no invaden el refuerzo: atraviesan solo el espesor de la placa.
    for(const t of p.taladros){
      const radio=u.anillo({x:t.x,y:t.y,d:u.diametroEnvolvente(t)});
      const inicio=t.avellanado?.profundidad||0;
      if(t.avellanado){
        const exterior=u.anillo({x:t.x,y:t.y,d:t.avellanado.diametro});
        for(let i=0;i<radio.length;i++){const j=(i+1)%radio.length;posiciones.push(...exterior[j],0,...exterior[i],0,...radio[i],inicio,...exterior[j],0,...radio[i],inicio,...radio[j],inicio);}
      }
      if(t.tipo==='roscado')u.paredesRosca(posiciones,{x:t.x,y:t.y},t,inicio,z);
      else pared([...radio].reverse(),inicio,z);
    }
    for(const b of bosses){
      const ring=u.anillo({x:b.x,y:b.y,d:b.piloto});pared([...ring].reverse(),z,z+b.altura);cara([ring],z,true);
    }
    for(const t of tornillos){
      const ring=anilloTornillo(t);pared([...ring].reverse(),t.desde,t.hasta);
      if(!t.pasante)cara([ring],t.desde,true);
    }
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(posiciones,3));geo.computeVertexNormals();return geo;
  }
  const api={activo,minimo,altura,zonas,fijaciones,scad,malla};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.refuerzoEncajesP00=api;
})(typeof window!=='undefined'?window:globalThis);
