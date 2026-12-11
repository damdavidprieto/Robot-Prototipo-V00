/* Tapas superpuestas desmontables de estudio, con piezas en el plano exterior. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const accesos=node?require('./accesos-p00.js'):root.accesosP00;
  const uniones=node?require('./uniones-p00-p.js'):root.unionesP00P;
  const impresora=node?require('../impresion-a1.js'):root.tallerImpresionA1;
  if(!impresora)throw Error('Falta la referencia compartida de impresión Bambu Lab A1.');
  const normales={frontal:[0,-1,0],trasera:[0,1,0],izquierda:[-1,0,0],derecha:[1,0,0],suelo:[0,0,-1],tapa:[0,0,1]};
  const espesor=3, limiteCama=impresora.zonaReferenciaXYmm;
  const ejes=p=>[0,1].map(i=>[Math.min(...p.map(v=>v[i])),Math.max(...p.map(v=>v[i]))]);
  function dividir(lo,hi,juntas,perpendicular) {
    const cortes=[lo];
    for(const n of juntas.sort((a,b)=>a-b))if(n-cortes.at(-1)>=12&&hi-n>=12)cortes.push(n);
    cortes.push(hi);
    return cortes.slice(1).flatMap((b,i)=>{
      const a=cortes[i], longitud=b-a, maxPartes=Math.max(1,Math.ceil(longitud/limiteCama));
      let n=maxPartes;
      if(perpendicular<=limiteCama){
        for(let candidato=1;candidato<=maxPartes;candidato++){
          if(impresora.comprobarRectanguloXY(longitud/candidato,perpendicular).cabe){n=candidato;break;}
        }
      }
      return Array.from({length:n},(_,j)=>[a+j*(b-a)/n,a+(j+1)*(b-a)/n]);
    });
  }
  function construir(caja,lista){
    const errores=[], piezas=[], tapas=new Map();
    const datos=lista.filter(a=>a.tapa);
    for(const a of datos){
      const f=accesos.caras[a.cara], margen=a.tapa.margen;
      if(!f||!Number.isFinite(margen)||margen<2||margen>20){
        errores.push('La tapa del acceso '+a.id+' necesita un solape de 2 a 20 mm.');continue;
      }
      const figura=accesos.perfil({...a,ancho:a.ancho+2*margen,alto:a.alto+2*margen,radio:a.radio? a.radio+margen:0});
      const [[x0,x1],[y0,y1]]=ejes(figura);
      if(x0<0||y0<0||x1>f.ancho||y1>f.alto){
        errores.push('La tapa del acceso '+a.id+' rebasa la cara. Reduce el solape o mueve el acceso.');continue;
      }
      const interferencia=lista.some(b=>{
        if(b.id===a.id||b.cara!==a.cara)return false;
        const m=b.tapa?.margen||0;
        return Math.abs(a.x-b.x)<(a.ancho+b.ancho)/2+margen+m &&
          Math.abs(a.y-b.y)<(a.alto+b.alto)/2+margen+m;
      });
      if(interferencia){errores.push('La tapa del acceso '+a.id+' invade otro acceso o tapa.');continue;}
      const modulos=caja.modulos.filter(p=>accesos.enCara(p,a.cara));
      const juntas=[0,1].map(i=>[...new Set(modulos.flatMap(p=>
        [accesos.local(f,p.origen)[i],accesos.local(f,accesos.mundo(p,[p.ancho,p.fondo]))[i]]
      ))]);
      const cabeEntera=impresora.comprobarRectanguloXY(x1-x0,y1-y0).cabe;
      const bx=!a.tapa.dividir&&cabeEntera?[[x0,x1]]:dividir(x0,x1,a.tapa.dividir?juntas[0]:[],y1-y0);
      const by=!a.tapa.dividir&&cabeEntera?[[y0,y1]]:dividir(y0,y1,a.tapa.dividir?juntas[1]:[],x1-x0);
      const partes=[];
      for(const [x,X] of bx)for(const [y,Y] of by){
        // El polígono es convexo. Se recorta con los cuatro semiplanos de cada pieza.
        let perfil=figura;
        for(const [eje,limite,signo] of [[0,x,1],[0,X,-1],[1,y,1],[1,Y,-1]]){
          perfil=perfil.flatMap((p,i)=>{
            const q=perfil[(i+1)%perfil.length], dentro=(pt)=>signo*(pt[eje]-limite)>=-1e-8;
            const puntos=dentro(p)?[p]:[];
            if(dentro(p)!==dentro(q)){
              const t=(limite-p[eje])/(q[eje]-p[eje]);
              puntos.push(p.map((v,j)=>j===eje?limite:v+t*(q[j]-v)));
            }
            return puntos;
          }).map(pt=>pt.map(v=>Math.round(v*1e7)/1e7));
          perfil=perfil.filter((p,i)=>{const q=perfil[(i+1)%perfil.length];return p[0]!==q[0]||p[1]!==q[1];});
        }
        if(perfil.length<3)continue;
        const id='cubierta-'+a.id+'-'+(partes.length+1), n=normales[a.cara];
        const origen=accesos.mundo(f,[x,y]);
        partes.push({id,cubierta:true,grupo:a.cara==='tapa'||a.cara==='suelo'?a.cara:'paredes',
          origen,u:f.u,v:f.v,n,espesor,perfil:perfil.map(([u,v])=>[u-x,v-y]),plano:perfil,
          acceso:a.id,cara:a.cara,ancho:X-x,alto:Y-y});
      }
      tapas.set(a.id,partes);piezas.push(...partes);
    }
    return {errores,piezas,tapas};
  }
  function malla(p,THREE){
    const forma=new THREE.Shape(p.perfil.map(pt=>new THREE.Vector2(...pt)));
    return new THREE.ExtrudeGeometry(forma,{depth:p.espesor,bevelEnabled:false});
  }
  function scad(p){
    return '// Tapa de acceso superpuesta, en mm.\nlinear_extrude('+p.espesor+') polygon('+JSON.stringify(p.perfil)+');\n';
  }
  const api={construir,malla,scad};
  if(node)module.exports=api;else root.tapasP00=api;
})(typeof window!=='undefined'?window:globalThis);
