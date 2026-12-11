/* Despiece nominal de la caja de 300 × 250 × 100 mm. */
(function(root) {
  'use strict';
  function caja(ajustes={},escuadras=true) {
    const modulos=[], juntas=[], apoyos=[];
    function placa(id,grupo,ancho,fondo,origen,u,v) {
      const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      const modulo={id,grupo,origen,u,v,n,ancho,fondo,espesor:5,taladros:[],encajes:{},resaltes:[]};
      modulos.push(modulo);
      return modulo;
    }
    function unir(id,nombre,a,ladoA,b,ladoB) {
      const modo=ajustes[id]||'normal';
      if(modo!=='lisa'){
        a.encajes[ladoA]=modo==='invertida'?'canal':'lengueta';
        b.encajes[ladoB]=modo==='invertida'?'lengueta':'canal';
      }
      juntas.push({id,nombre,a:a.id,b:b.id});
    }
    const bases={};
    for(const grupo of ['suelo','tapa']){
      const suelo=grupo==='suelo', placas=[];
      for(let j=0;j<2;j++)for(let i=0;i<2;i++){
        placas.push(placa(grupo+'-'+(j*2+i+1),grupo,150,125,[i*150,suelo?j*125:250-j*125,suelo?0:100],[1,0,0],[0,suelo?1:-1,0]));
      }
      bases[grupo]=placas;
      for(let i=0;i<2;i++){
        unir(grupo+'-x'+i,grupo+' · junta X '+(i+1),placas[2*i],'derecho',placas[2*i+1],'izquierdo');
        unir(grupo+'-y'+i,grupo+' · junta Y '+(i+1),placas[i],'superior',placas[i+2],'inferior');
      }
    }
    const paredes=[
      ['frontal',[150,150],[300,0,5],[-1,0,0]],
      ['trasera',[150,150],[0,250,5],[1,0,0]],
      ['izquierda',[240],[0,5,5],[0,1,0]],
      ['derecha',[240],[300,245,5],[0,-1,0]]
    ];
    for(const [id,segmentos,origenInicial,u] of paredes) {
      const v=[0,0,1];let origen=[...origenInicial],anterior=null;
      for(let i=0;i<segmentos.length;i++){
        const largo=segmentos[i],piezaId=segmentos.length===1?id:`${id}-${i+1}`;
        const a=placa(piezaId,'paredes',largo,90,origen,u,v);
        if(anterior)unir(id,'Pared '+id,anterior,'derecho',a,'izquierdo');
        if(escuadras){
          // La placa lateral única conserva los dos pares de apoyo que antes ocupaban sus módulos.
          const iniciosEscuadra=segmentos.length===1?[45,165]:[45];
          for(const inicio of iniciosEscuadra){
            const origenEscuadra=origen.map((q,j)=>q+inicio*u[j]+10*a.n[j]+5*v[j]);
            apoyos.push({origen:origenEscuadra,u,v:a.n,n:v,id});
          }
          const estaciones=segmentos.length===1?[55,75,175,195]:[55,75];
          for(const x of estaciones){
            a.resaltes.push({x,y:30,d:12,altura:5,piloto:4});
            const px=origen[0]+x*u[0]+35*a.n[0],py=origen[1]+x*u[1]+35*a.n[1];
            const suelo=bases.suelo.find(p=>px>p.origen[0]&&px<p.origen[0]+150&&py>p.origen[1]&&py<p.origen[1]+125);
            suelo.resaltes.push({x:px-suelo.origen[0],y:py-suelo.origen[1],d:12,altura:5,piloto:4});
          }
        }
        anterior=a;origen=origen.map((q,j)=>q+largo*u[j]);
      }
    }
    if(escuadras){
      const hacia=(p,pt,eje)=>eje.reduce((s,v,i)=>s+v*(pt[i]-p.origen[i]),0);
      function resalteEnPared(pt,normal){
        for(const p of modulos.filter(m=>m.grupo==='paredes')){
          if(p.n.some((v,i)=>v!==normal[i]))continue;
          const x=hacia(p,pt,p.u), y=hacia(p,pt,p.v);
          if(x>0 && x<p.ancho && y>0 && y<p.fondo){
            p.resaltes.push({x,y,d:12,altura:5,piloto:4});
            return;
          }
        }
        throw Error('No se encontró la pared para el apoyo de esquina.');
      }
      for(const sx of [1,-1])for(const sy of [1,-1]){
        const x=sx===1?10:290, y=sy===1?10:240;
        apoyos.push({origen:[x,y,50],u:[0,0,1],v:[sx,0,0],n:[0,sy,0]});
        for(const z of [60,80]){
          resalteEnPared([x+25*sx,y-5*sy,z],[0,sy,0]);
          resalteEnPared([x-5*sx,y+25*sy,z],[sx,0,0]);
        }
      }
    }
    return {modulos,juntas,apoyos};
  }
  if(typeof module!=='undefined'&&module.exports)module.exports=caja; else root.modeloCajaP00=caja;
})(typeof window!=='undefined'?window:globalThis);
