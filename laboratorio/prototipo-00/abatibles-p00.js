/* Variante abatible de estudio. Las bisagras proponen el eje y el espacio de montaje. */
(function(root){
  'use strict';
  const bisagra=typeof module!=='undefined'&&module.exports?require('./bisagra-p00.js'):root.bisagraP00;
  function aplicar(caja,cantidad,version='exterior') {
    const interior=version==='interior';
    const modelo=interior?(typeof module!=='undefined'&&module.exports?
      require('./bisagra-interior-p00.js'):root.bisagraInteriorP00):bisagra;
    if(!modelo)throw Error('No se pudo cargar el modelo de bisagra interior.');
    const referencia=modelo.referenciaSuelo||0;
    const elevacion=(modelo.elevacionLateral||0)-referencia;
    const alturaEje=(modelo.alturaEje||0)-referencia;
    const cotaCierre=78-elevacion;
    const zocalos=[];
    const lados=[];
    for(const lado of ['frontal','trasera','izquierda','derecha']){
      const placas=caja.modulos.filter(p=>p.id===lado||p.id.startsWith(lado+'-'));
      if(!placas.length)throw Error('Faltan las placas del lateral '+lado+'.');
      const a=placas[0], largo=placas.reduce((s,p)=>s+p.ancho,0);
      const origen=a.origen.slice();
      const situar=(x,y,n=0)=>origen.map((v,i)=>v+x*a.u[i]+y*a.v[i]+n*a.n[i]);
      const eje=situar(0,alturaEje,modelo.eje);
      const cierres=cantidad===1?[largo/2-15]:[largo*.22,largo*.78];
      const bisagras=[largo*.25,largo*.75];
      const herrajes={lado,eje,u:a.u,v:a.v,n:a.n,largo,situar,cierres,bisagras,modelo,referencia};
      let inicio=0;
      for(const p of placas){
        p.fondo-=1+elevacion;
        p.origen=p.origen.map((v,i)=>v+elevacion*p.v[i]);
        p.abatible=lado;
        const xLocal=x=>x-inicio;
        const incluye=x=>xLocal(x)>0&&xLocal(x)<p.ancho;
        p.taladros.push(...cierres.filter(incluye).map(x=>({x:xLocal(x),y:cotaCierre,diametro:3.4})));
        for(const x of bisagras.filter(incluye)){
          const {resaltes,recorte}=modelo.asiento('lateral',xLocal(x));
          p.resaltes.push(...resaltes);
          if(recorte)(p.recortesBisagra??=[]).push(recorte);
        }
        p.reservasAcceso=[
          ...bisagras.filter(incluye).map(x=>({tipo:'bisagra',x:xLocal(x),y:8,ancho:29,alto:16})),
          ...cierres.filter(incluye).map(x=>({tipo:'cierre',x:xLocal(x),y:cotaCierre,ancho:15,alto:14})),
          {tipo:'holgura del canto superior',x:p.ancho/2,y:89.5-elevacion,ancho:p.ancho,alto:1}
        ];
        if(elevacion)p.reservasAcceso.push({tipo:'zócalo fijo y holgura',x:p.ancho/2,y:-elevacion/2,ancho:p.ancho,alto:elevacion});
        if(modelo.zocalo){
          const z=modelo.zocalo, ancho=z.espesor||z.ancho||z.fondo, alto=z.alto||z.altura;
          if(Number.isFinite(ancho)&&Number.isFinite(alto)&&ancho>0&&alto>0){
            zocalos.push({id:'zocalo-'+p.id,grupo:p.grupo,zocalo:true,origen:situar(inicio,0,z.desfase||0),u:p.u,v:p.v,n:p.n,
              ancho:p.ancho,fondo:alto,espesor:ancho,taladros:[],encajes:{},resaltes:[]});
          }
        }
        inicio+=p.ancho;
      }
      for(const x of bisagras){
        const {resaltes,recorte}=modelo.asiento('base',x);
        const [px,py]=situar(x,0,resaltes[0]?.y||13);
        const piso=caja.modulos.find(p=>p.grupo==='suelo'&&px>p.origen[0]&&px<p.origen[0]+p.ancho&&
          py>p.origen[1]&&py<p.origen[1]+p.fondo);
        piso.baseBisagra=true;
        const local=(u,n)=>situar(u,0,n).slice(0,2).map((q,i)=>q-piso.origen[i]);
        for(const b of resaltes){
          const [x,y]=local(b.x,b.y);
          piso.resaltes.push({...b,x,y});
        }
        if(!recorte)continue;
        const puntos=recorte.map(([u,n])=>local(u,n));
        (piso.recortesBisagra??=[]).push(puntos);
        const xs=puntos.map(pt=>pt[0]), ys=puntos.map(pt=>pt[1]);
        const [a,b]=[Math.min(...xs),Math.max(...xs)], [c,d]=[Math.min(...ys),Math.max(...ys)];
        (piso.reservasAcceso??=[]).push({tipo:'paso de bisagra',x:(a+b)/2,y:(c+d)/2,ancho:b-a,alto:d-c});
      }
      lados.push(herrajes);
    }
    caja.modulos.push(...zocalos);
    return lados;
  }
  const api={aplicar};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.abatiblesP00=api;
})(typeof window!=='undefined'?window:globalThis);
