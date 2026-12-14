/* Perfil PR04 de estudio. Las medidas se expresan en milímetros. */
(function (root) {
  'use strict';
  const impresora = root.tallerImpresionA1 || (typeof module !== 'undefined' && module.exports ? require('../impresion-a1.js') : null);
  if (!impresora) throw new Error('Falta la referencia compartida de impresión Bambu Lab A1.');
  const refuerzo = root.refuerzoEncajesP00 || (typeof module !== 'undefined' && module.exports ? require('./refuerzo-encajes-p00.js') : null);
  const bisagraIntegrada=root.bisagraIntegradaP00||(typeof module!=='undefined'&&module.exports?require('./bisagra-integrada-p00.js'):null);
  const reforzado=p=>p.refuerzoInteriorEncajes===true;
  const espesorEncaje=p=>reforzado(p)?refuerzo.altura(p):p.espesor;
  const refuerzos=p=>reforzado(p)?refuerzo.zonas(p,perfiles(p)):[];
  const lados = {inferior:'Inferior', derecho:'Derecho', superior:'Superior', izquierdo:'Izquierdo'};
  const avance = 10, ancho = 16, holguraPredeterminada = .2, fondoCiego = 1;
  const paso = 3.4, piloto = 2.4, segmentos = 48, separacionMaxima = 100;
  const separacionMinima = 25, limiteSeparacion = 3000;
  const circulo = (x,y,d) => ({x,y,d});
  const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
  function separacionDe(p) {
    const valor=p.separacionEncajesMm===undefined?separacionMaxima:p.separacionEncajesMm;
    if(!Number.isFinite(valor)||valor<separacionMinima||valor>limiteSeparacion)
      throw Error('La separación máxima de encajes debe estar entre 25 y 3000 mm.');
    return valor;
  }
  function diametroEnvolvente(h) {
    return h?.tipo === 'roscado' ? h.diametro + 2 * (Number.isFinite(h.holguraRadial) ? h.holguraRadial : .15) : h?.diametro;
  }
  // Reserva XY del taladro completo; el cilindro/rosca conserva su diámetro propio.
  function diametroReserva(h) {
    const d=diametroEnvolvente(h);
    return Number.isFinite(h?.avellanado?.diametro) ? Math.max(d,h.avellanado.diametro) : d;
  }
  function perfiles(p) {
    const separacion=separacionDe(p);
    return Object.keys(lados).flatMap(lado => {
      const tipo = p.encajes?.[lado];
      if (!tipo) return [];
      const lengua = tipo === 'lengueta';
      const horizontal = lado === 'inferior' || lado === 'superior';
      const largo = horizontal ? p.ancho : p.fondo;
      if (!Number.isFinite(largo) || largo <= 0) return [];
      const holgura=p.holguraEncajeMm===undefined?holguraPredeterminada:p.holguraEncajeMm;
      const mitad = ancho / 2 + (lengua ? 0 : holgura);
      // Cada borde se recorre en sentido antihorario.
      const punto = {
        inferior:(u,v)=>[u,-v], derecho:(u,v)=>[p.ancho+v,u],
        superior:(u,v)=>[p.ancho-u,p.fondo+v], izquierdo:(u,v)=>[-v,p.fondo-u]
      }[lado];
      const cantidad = Math.max(1, Math.ceil(largo / separacion));
      return Array.from({length:cantidad},(_,i)=>{
        const medio = largo * (i + .5) / cantidad;
        const perfil = [punto(medio-mitad,0), punto(medio-mitad,lengua?avance:-avance),
          punto(medio+mitad,lengua?avance:-avance), punto(medio+mitad,0)];
        return {lado,tipo,lengua,perfil,largo,indice:i+1,centro:medio,
          agujero:circulo(...punto(medio,lengua?avance/2:-avance/2),lengua?paso:piloto)};
      });
    });
  }
  const resaltesDe=p=>[...(p.resaltes||[]),...(p.resaltesBisagra||[])];
  function limites(p) {
    const puntos = rect(0,0,p.ancho,p.fondo).concat(...perfiles(p).map(f=>f.perfil));
    const xs=puntos.map(pt=>pt[0]), ys=puntos.map(pt=>pt[1]);
    const integradas=p.bisagrasIntegradas||[];
    const ancho=p.ancho+6*integradas.filter(b=>b.lado==='derecho'||b.lado==='izquierdo').length;
    const fondo=p.fondo+6*integradas.filter(b=>b.lado==='inferior'||b.lado==='superior').length;
    return [Math.max(Math.max(...xs)-Math.min(...xs),ancho),Math.max(Math.max(...ys)-Math.min(...ys),fondo),
      Math.max(perfiles(p).length?espesorEncaje(p):p.espesor,p.espesor+Math.max(0,...resaltesDe(p).map(b=>b.altura)),integradas.length?7:0)];
  }
  function evaluarImpresion(p,margen) {
    if(!p||![p.ancho,p.fondo,p.espesor].every(v=>Number.isFinite(v)&&v>0&&v<=3000)||
      !Number.isFinite(margen)||margen<impresora.margenXYmm||margen>=90)
      throw Error('Dimensiones de placa o reserva XY no válidas para comprobar la impresión.');
    const envolvente=limites(p), planta=impresora.comprobarRectanguloXY(envolvente[0],envolvente[1],margen);
    const alturaOk=envolvente[2]<=impresora.volumenNominalMm.z;
    const ladosVoladizo=[...new Set([...perfiles(p).filter(f=>f.lengua).map(f=>f.lado),...(p.bisagrasIntegradas||[]).map(b=>b.lado)])];
    return {envolvente,planta,alturaOk,cabe:planta.cabe&&alturaOk,ladosVoladizo};
  }
  function tocaRect(c, puntos) {
    const x=puntos.map(q=>q[0]), y=puntos.map(q=>q[1]);
    const dx=Math.max(Math.min(...x)-c.x,0,c.x-Math.max(...x));
    const dy=Math.max(Math.min(...y)-c.y,0,c.y-Math.max(...y));
    return Math.hypot(dx,dy)<=c.d/2;
  }
  function tocaPoligono(c,puntos) {
    let dentro=false;
    for(let i=0,j=puntos.length-1;i<puntos.length;j=i++) {
      const a=puntos[j],b=puntos[i],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy;
      const t=l2?Math.max(0,Math.min(1,((c.x-a[0])*dx+(c.y-a[1])*dy)/l2)):0;
      if(Math.hypot(c.x-a[0]-t*dx,c.y-a[1]-t*dy)<=c.d/2)return true;
      if((a[1]>c.y)!==(b[1]>c.y)&&c.x<a[0]+(c.y-a[1])*dx/dy)dentro=!dentro;
    }
    return dentro;
  }
  function errores(p) {
    const fallos=[];
    if(!p||typeof p!=='object'||Array.isArray(p)||
      ![p.ancho,p.fondo,p.espesor].every(v=>Number.isFinite(v)&&v>0&&v<=3000))
      return ['Dimensiones de placa no válidas: deben ser positivas y no superar 3000 mm.'];
    if(!Array.isArray(p.taladros))return ['Lista de taladros no válida.'];
    if(p.taladros.some(h=>!h||![h.x,h.y,h.diametro].every(Number.isFinite)||h.diametro<=0))
      return ['Taladros con coordenadas o diámetro no válidos.'];
    if (p.encajes !== undefined && (!p.encajes || typeof p.encajes !== 'object' ||
      Array.isArray(p.encajes) || Object.entries(p.encajes).some(([k,v])=>!Object.hasOwn(lados,k)||!['lengueta','canal',''].includes(v))))
      return ['Encajes de borde no válidos.'];
    if(p.holguraEncajeMm!==undefined&&(!Number.isFinite(p.holguraEncajeMm)||p.holguraEncajeMm<0||p.holguraEncajeMm>1))
      return ['La holgura lateral de los canales debe estar entre 0 y 1 mm por lado.'];
    if(p.separacionEncajesMm!==undefined&&(!Number.isFinite(p.separacionEncajesMm)||p.separacionEncajesMm<separacionMinima||p.separacionEncajesMm>limiteSeparacion))
      return ['La separación máxima de encajes debe estar entre 25 y 3000 mm.'];
    if(p.montajeBisagra && (!['base','lateral'].includes(p.montajeBisagra.rol)||
        !Number.isFinite(p.montajeBisagra.centro)||p.montajeBisagra.centro<=12||
        p.montajeBisagra.centro>=p.ancho-12||p.fondo<18||p.espesor!==5)) {
      fallos.push('El montaje de bisagra requiere una placa de 5 mm de espesor, 18 mm de fondo y más de 12 mm a ambos lados del centro.');
    }
    if(p.montajesBisagra!==undefined){
      if(!Array.isArray(p.montajesBisagra)||p.montajesBisagra.length>4||p.montajeBisagra)
        return [...fallos,'Montajes de bisagra no válidos.'];
      const vistos=new Set();
      const version=p.montajesBisagra[0]?.version;
      for(const b of p.montajesBisagra){
        if(!b||!Object.hasOwn(lados,b.lado)||vistos.has(b.lado)||!['base','lateral'].includes(b.rol)||!['interior','exterior'].includes(b.version)||b.version!==version)
          return [...fallos,'Montajes de bisagra no válidos.'];
        vistos.add(b.lado);
        const horizontal=b.lado==='inferior'||b.lado==='superior';
        const largo=horizontal?p.ancho:p.fondo, profundidad=horizontal?p.fondo:p.ancho;
        if(!Number.isFinite(b.centro)||b.centro<=12||b.centro>=largo-12||profundidad<18||p.espesor!==5)
          fallos.push(`Bisagra ${lados[b.lado].toLowerCase()}: requiere espesor de 5 mm, fondo de 18 mm y más de 12 mm a ambos lados del centro.`);
      }
    }
    fallos.push(...bisagraIntegrada.validar(p.bisagrasIntegradas,p.ancho,p.fondo));
    for(const b of Array.isArray(p.bisagrasIntegradas)?p.bisagrasIntegradas:[]){
      if(p.montajeBisagra?.lado===b.lado||p.montajesBisagra?.some(m=>m.lado===b.lado))
        fallos.push(`Bisagra ${lados[b.lado].toLowerCase()}: elige montaje desmontable o bisagra integrada, no ambos.`);
    }
    if(p.refuerzoInteriorEncajes!==undefined&&typeof p.refuerzoInteriorEncajes!=='boolean')fallos.push('El refuerzo interior debe estar activado o desactivado.');
    if(p.fijacionVerticalEncajes!==undefined&&typeof p.fijacionVerticalEncajes!=='boolean')fallos.push('La fijación vertical de encajes debe estar activada o desactivada.');
    const fs=perfiles(p);
    if(fs.length && (p.ancho<45||p.fondo<45||(!reforzado(p)&&p.espesor<5))) fallos.push('Los encajes requieren al menos 45 × 45 × 5 mm.');
    const orden=Object.keys(lados);
    for(let i=0;i<orden.length;i++){
      const borde=orden[i], actual=fs.filter(f=>f.lado===borde);
      if(!actual.length)continue;
      const primero=actual[0], intervalo=primero.largo/actual.length;
      const mitad=ancho/2+(primero.lengua?0:(p.holguraEncajeMm??holguraPredeterminada));
      if(actual.length>1&&intervalo<=2*mitad+(reforzado(p)?6:0))
        fallos.push(`La separación de encajes en el borde ${lados[borde].toLowerCase()} hace que se toquen. Aumenta la separación máxima.`);
      const siguiente=fs.filter(f=>f.lado===orden[(i+1)%orden.length]);
      if(!primero.lengua&&siguiente.length&&!siguiente[0].lengua){
        const otro=siguiente[0], mitadOtro=ancho/2+(p.holguraEncajeMm??holguraPredeterminada);
        if(intervalo/2-mitad<=avance&&otro.largo/siguiente.length/2-mitadOtro<=avance)
          fallos.push(`La separación de encajes hace que los canales de los bordes ${lados[borde].toLowerCase()} y ${lados[orden[(i+1)%orden.length]].toLowerCase()} se toquen en la esquina. Aumenta la separación máxima.`);
      }
    }
    if(p.resaltes!==undefined && !Array.isArray(p.resaltes)) return [...fallos,'Lista de resaltes no válida.'];
    if(p.resaltesBisagra!==undefined && !Array.isArray(p.resaltesBisagra))return [...fallos,'Resaltes de bisagra no válidos.'];
    for(const clave of ['recortes','recortesBisagra']) {
      if(p[clave]!==undefined && (!Array.isArray(p[clave]) ||
          p[clave].some(r=>!Array.isArray(r)||r.length<3||
            r.some(pt=>!Array.isArray(pt)||pt.length!==2||!pt.every(Number.isFinite))||
            !Number.isFinite(r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-b[0]*a[1];},0))||
            Math.abs(r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-b[0]*a[1];},0))<1e-8)))
        return [...fallos,clave==='recortes'?'Recortes no válidos.':'Rebaje de bisagra no válido.'];
    }
    const zonas=p.taladros.filter(Boolean).map(h=>circulo(h.x,h.y,diametroReserva(h)));
    let celdasRosca=0;
    for (const [i,h] of p.taladros.entries()) {
      if (!h || typeof h !== 'object') continue;
      const tipo=h.tipo||'liso';
      if (!['liso','piloto','roscado'].includes(tipo)) fallos.push('Taladro '+(i+1)+': tipo no válido.');
      if (tipo==='roscado') {
        if (![h.diametro,h.paso,h.holguraRadial].every(Number.isFinite) || h.paso<impresora.boquillaIncluidaMm || h.holguraRadial<0 || h.holguraRadial>1) {
          fallos.push('Taladro '+(i+1)+': define diámetro, paso de al menos '+impresora.boquillaIncluidaMm+' mm y holgura radial entre 0 y 1 mm.');
        } else {
          const cresta=h.diametro-1.082532*h.paso;
          if (cresta<2*impresora.boquillaIncluidaMm) fallos.push('Taladro '+(i+1)+': la cresta de la rosca queda por debajo de dos anchos de boquilla de 0,4 mm.');
          if (p.espesor-(h.avellanado?.profundidad||0)<2*h.paso) fallos.push('Taladro '+(i+1)+': deben quedar al menos dos pasos de rosca después del avellanado.');
          celdasRosca+=Math.max(8,Math.ceil(p.espesor/h.paso*8))*segmentos;
        }
      }
      if (h.avellanado && (![h.avellanado.diametro,h.avellanado.profundidad].every(Number.isFinite) ||
          h.avellanado.diametro<=diametroEnvolvente(h) || h.avellanado.profundidad<=0 || h.avellanado.profundidad>=p.espesor))
        fallos.push('Taladro '+(i+1)+': avellanado no válido para el diámetro y espesor de la placa.');
    }
    if (celdasRosca>100000) fallos.push('El conjunto de roscas supera la resolución segura del visor y exportador; reduce su número o el espesor de la placa.');
    for (const [i,b] of resaltesDe(p).entries()) {
      if(!b || ![b.x,b.y,b.d,b.altura,b.piloto].every(Number.isFinite) || b.d<=b.piloto || b.piloto<=0 || b.altura<=0 || b.altura>impresora.volumenNominalMm.z ||
          b.x-b.d/2<=0 || b.x+b.d/2>=p.ancho || b.y-b.d/2<=0 || b.y+b.d/2>=p.fondo) {
        fallos.push('Resalte '+(i+1)+' fuera de la placa o con medidas no válidas.');
        continue;
      }
      if(zonas.some(q=>Math.hypot(q.x-b.x,q.y-b.y)<=(q.d+b.d)/2)) fallos.push('Un resalte se solapa con otro resalte o taladro.');
      zonas.push(b);
    }
    if(reforzado(p)){
      for(const f of refuerzos(p))if(zonas.some(c=>tocaRect(c,f.perfil)))fallos.push('El refuerzo interior toca un taladro o resalte.');
      for(const r of [...(p.recortes||[]),...(p.recortesBisagra||[])]){
        const c={x:(Math.min(...r.map(q=>q[0]))+Math.max(...r.map(q=>q[0])))/2,y:(Math.min(...r.map(q=>q[1]))+Math.max(...r.map(q=>q[1])))/2,d:Math.hypot(Math.max(...r.map(q=>q[0]))-Math.min(...r.map(q=>q[0])),Math.max(...r.map(q=>q[1]))-Math.min(...r.map(q=>q[1])))};
        if(refuerzos(p).some(f=>tocaRect(c,f.perfil)))fallos.push('Un acceso o rebaje invade la reserva del refuerzo interior.');
      }
    }
    for (const f of fs) if(zonas.some(c=>tocaRect(c,f.perfil))) fallos.push('El encaje '+f.indice+' del borde '+lados[f.lado].toLowerCase()+' toca un taladro o resalte.');
    for(const r of cortes(p)){
      if(zonas.some(c=>tocaPoligono(c,r)))fallos.push('Un acceso o rebaje toca un taladro o resalte.');
      const [x0,x1]=[Math.min(...r.map(q=>q[0])),Math.max(...r.map(q=>q[0]))];
      const [y0,y1]=[Math.min(...r.map(q=>q[1])),Math.max(...r.map(q=>q[1]))];
      if(fs.some(f=>Math.min(...f.perfil.map(q=>q[0]))<=x1&&Math.max(...f.perfil.map(q=>q[0]))>=x0&&
        Math.min(...f.perfil.map(q=>q[1]))<=y1&&Math.max(...f.perfil.map(q=>q[1]))>=y0))
        fallos.push('Un acceso o rebaje toca la reserva de un encaje.');
    }
    if(!fallos.length&&cortes(p).length) {
      try {
        const {inferior,superior}=contornos(p);
        if([inferior,superior].some(c=>recortar(c,cortes(p)).length!==1))
          fallos.push('Los recortes dejan la placa sin material o en varias piezas.');
      } catch (_) {
        fallos.push('No se pudo resolver la geometría de los recortes.');
      }
    }
    return fallos;
  }
  const anillo = c => Array.from({length:segmentos},(_,i)=>{
    const a=2*Math.PI*i/segmentos;
    return [c.x+c.d/2*Math.cos(a),c.y+c.d/2*Math.sin(a)];
  });
  function pasosRosca(longitud,h) { return Math.max(8,Math.ceil(longitud/h.paso*8)); }
  function perfilCresta(fase) {
    const puntos=[[0,0],[.125,0],[.4375,1],[.5625,1],[.875,0],[1,0]];
    for(let i=1;i<puntos.length;i++) if(fase<=puntos[i][0]) {
      const [x0,y0]=puntos[i-1],[x1,y1]=puntos[i];
      return y0+(y1-y0)*(fase-x0)/(x1-x0);
    }
    return 0;
  }
  function radioRosca(h,angulo,z,longitud) {
    const fase=((z/h.paso-angulo/(2*Math.PI))%1+1)%1;
    const fade=Math.max(0,Math.min(1,z/(h.paso/2),(longitud-z)/(h.paso/2)));
    const mayor=diametroEnvolvente(h)/2, menor=(h.diametro-1.082532*h.paso)/2;
    return mayor-(mayor-menor)*perfilCresta(fase)*fade;
  }
  function paredesRosca(posiciones,c,h,z0,z1) {
    const largo=z1-z0, filas=pasosRosca(largo,h);
    for(let j=0;j<filas;j++) {
      const za=j===0?0:largo*j/filas, zb=j+1===filas?largo:largo*(j+1)/filas;
      for(let i=0;i<segmentos;i++) {
        const siguiente=(i+1)%segmentos, aa=2*Math.PI*i/segmentos, ab=2*Math.PI*siguiente/segmentos;
        const pa=radioRosca(h,aa,za,largo), pb=radioRosca(h,ab,za,largo);
        const qa=radioRosca(h,aa,zb,largo), qb=radioRosca(h,ab,zb,largo);
        const a=[c.x+pa*Math.cos(aa),c.y+pa*Math.sin(aa)], b=[c.x+pb*Math.cos(ab),c.y+pb*Math.sin(ab)];
        const d=[c.x+qa*Math.cos(aa),c.y+qa*Math.sin(aa)], e=[c.x+qb*Math.cos(ab),c.y+qb*Math.sin(ab)];
        posiciones.push(...b,z0+za,...a,z0+za,...d,z0+zb,...b,z0+za,...d,z0+zb,...e,z0+zb);
      }
    }
  }
  function cortadorRosca(h,z) {
    // La fase y las transiciones deben coincidir con paredesRosca de la malla.
    const inicio=h.avellanado?.profundidad||0, longitud=z-inicio;
    const filas=pasosRosca(longitud,h), zs=[-.02,...Array.from({length:filas+1},(_,i)=>longitud*i/filas),longitud+.02], puntos=[];
    for(const altura of zs) {
      const local=Math.max(0,Math.min(longitud,altura));
      for(let i=0;i<segmentos;i++) {
        const a=2*Math.PI*i/segmentos, r=radioRosca(h,a,local,longitud);
        puntos.push([h.x+r*Math.cos(a),h.y+r*Math.sin(a),inicio+altura]);
      }
    }
    const caras=[], filasPuntos=zs.length, base=(filasPuntos*segmentos), tapa=base+1;
    for(let j=0;j<filasPuntos-1;j++) for(let i=0;i<segmentos;i++) {
      const s=(i+1)%segmentos, a=j*segmentos+i, b=j*segmentos+s, c=(j+1)*segmentos+s, d=(j+1)*segmentos+i;
      caras.push([a,b,c],[a,c,d]);
    }
    for(let i=0;i<segmentos;i++) {
      const s=(i+1)%segmentos;
      caras.push([base,s,i],[tapa,(filasPuntos-1)*segmentos+i,(filasPuntos-1)*segmentos+s]);
    }
    puntos.push([h.x,h.y,inicio+zs[0]],[h.x,h.y,inicio+zs[zs.length-1]]);
    return 'polyhedron(points='+JSON.stringify(puntos)+',faces='+JSON.stringify(caras)+',convexity=10);';
  }
  function contornos(p) {
    const fs=perfiles(p), esquinas=rect(0,0,p.ancho,p.fondo);
    const inferior=[], superior=[];
    Object.keys(lados).forEach((lado,i)=>{
      inferior.push(esquinas[i]); superior.push(esquinas[i]);
      fs.filter(item=>item.lado===lado).forEach(f=>{
        inferior.push(f.perfil[0],f.perfil[3]); superior.push(...f.perfil);
      });
    });
    return {fs,inferior,superior};
  }
  function recortar(contorno, recortes=[]) {
    if(!recortes.length)return [{exterior:contorno,huecos:[]}];
    const clip=typeof module!=='undefined'&&module.exports ? require('./vendor/polygon-clipping-0.15.7.js') : root.polygonClipping;
    const anillos=clip.difference([contorno],...recortes.map(c=>[c]));
    function ajustar(ring) {
      const datos=ring.slice(0,-1).map(pt=>pt.map(v=>Math.round(v*1e7)/1e7));
      // El recorte simplifica segmentos rectos. Recupera los vértices del encaje
      // para que sus caras coincidan con las aristas de las dos mitades de placa.
      return datos.flatMap((a,i)=>{
        const b=datos[(i+1)%datos.length], dx=b[0]-a[0], dy=b[1]-a[1];
        const internos=contorno.map(q=>({q,t:((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy)}))
          .filter(({q,t})=>t>1e-7&&t<1-1e-7&&Math.abs((q[0]-a[0])*dy-(q[1]-a[1])*dx)<1e-6)
          .sort((aa,bb)=>aa.t-bb.t).map(({q})=>q);
        return [a,...internos];
      });
    }
    return anillos.map(([exterior,...huecos])=>({exterior:ajustar(exterior),huecos:huecos.map(ajustar)}));
  }
  function cortes(p) {return [...(p.recortesBisagra||[]),...(p.recortes||[])];}
  function malla(p, THREE) {
    if(reforzado(p)&&perfiles(p).length)return refuerzo.malla(p,THREE,{perfiles,resaltesDe,anillo,diametroEnvolvente,cortadorRosca,paredesRosca});
    const cortesPieza=cortes(p);
    const {fs,inferior,superior}=contornos(p), z=p.espesor, medio=z/2;
    const perforaciones=p.taladros.map(h=>anillo(circulo(h.x,h.y,diametroEnvolvente(h))));
    const avellanados=p.taladros.map(h=>{
      if(!h.avellanado)return null;
      const {diametro,profundidad}=h.avellanado;
      if(!Number.isFinite(diametro)||diametro<=diametroEnvolvente(h)||!Number.isFinite(profundidad)||profundidad<=0||profundidad>=z)
        throw new Error('Avellanado no válido para el espesor de la placa.');
      return {cara:anillo(circulo(h.x,h.y,diametro)),profundidad};
    });
    const perforacionesExterior=perforaciones.map((a,i)=>avellanados[i]?.cara||a);
    const bosses=resaltesDe(p).map(b=>({altura:b.altura, exterior:anillo(b), interior:anillo(circulo(b.x,b.y,b.piloto))}));
    const posiciones=[];
    function cara(exterior,huecos,altura,arriba) {
      const forma=new THREE.Shape(exterior.map(pt=>new THREE.Vector2(...pt)));
      forma.holes=huecos.map(an=>new THREE.Path(an.map(pt=>new THREE.Vector2(...pt))));
      const geo=new THREE.ShapeGeometry(forma);
      const v=geo.attributes.position;
      const vertices=cortesPieza.length||p.abatible?[exterior,...huecos].flat().map(pt=>pt.map(Math.fround)):[];
      for(let i=0;i<geo.index.count;i+=3) {
        const ids=[geo.index.getX(i),geo.index.getX(i+1),geo.index.getX(i+2)];
        if(!arriba)ids.reverse();
        const triangulo=ids.map(n=>[v.getX(n),v.getY(n)]);
        const borde=triangulo.flatMap((a,j)=>{
          const b=triangulo[(j+1)%3], dx=b[0]-a[0], dy=b[1]-a[1], largo=Math.hypot(dx,dy);
          const intermedios=vertices.map(q=>({q,t:((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(largo*largo)}))
            .filter(({q,t})=>t*largo>1e-5&&(1-t)*largo>1e-5&&
              Math.abs((q[0]-a[0])*dy-(q[1]-a[1])*dx)<1e-5*largo)
            .sort((aa,bb)=>aa.t-bb.t).map(({q})=>q);
          return [a,...intermedios];
        });
        if(borde.length===3){
          for(const pt of borde)posiciones.push(...pt,altura);
        } else {
          // La triangulación puede omitir vértices colineales. Conserva cada
          // arista corta para soldar las tapas a las paredes del recorte.
          const centro=[0,1].map(eje=>triangulo.reduce((s,pt)=>s+pt[eje],0)/3);
          borde.forEach((pt,j)=>posiciones.push(...centro,altura,...pt,altura,...borde[(j+1)%borde.length],altura));
        }
      }
      geo.dispose();
    }
    function paredes(anillo,z0,z1,interior=false) {
      for(let i=0;i<anillo.length;i++){
        const a=anillo[i], b=anillo[(i+1)%anillo.length];
        const [u,v]=interior?[b,a]:[a,b];
        posiciones.push(...u,z0,...v,z0,...v,z1,...u,z0,...v,z1,...u,z1);
      }
    }
    function paredesConicas(exterior,interior,z0,z1) {
      for(let i=0;i<exterior.length;i++){
        const siguiente=(i+1)%exterior.length;
        const a=exterior[i],b=exterior[siguiente],ai=interior[i],bi=interior[siguiente];
        posiciones.push(...b,z0,...a,z0,...ai,z1,...b,z0,...ai,z1,...bi,z1);
      }
    }
    function mitadRecortada(contorno,z0,z1,tapa,arriba,huecos) {
      const [{exterior,huecos:accesos}]=recortar(contorno,cortesPieza);
      cara(exterior,[...huecos,...accesos],tapa,arriba);
      paredes(exterior,z0,z1);
      for(const hueco of accesos)paredes(hueco,z0,z1);
    }
    mitadRecortada(inferior,0,medio,0,false,perforacionesExterior);
    mitadRecortada(superior,medio,z,z,true,
      [...perforaciones,...bosses.map(b=>b.exterior),...fs.filter(f=>f.lengua).map(f=>anillo(f.agujero))]);
    for(let i=0;i<perforaciones.length;i++){
      const h=p.taladros[i],a=perforaciones[i],avellanado=avellanados[i];
      if(avellanado)paredesConicas(avellanado.cara,a,0,avellanado.profundidad);
      if(h.tipo==='roscado')paredesRosca(posiciones,circulo(h.x,h.y,diametroEnvolvente(h)),h,avellanado?.profundidad||0,z);
      else if(avellanado)paredes(a,avellanado.profundidad,z,true);
      else paredes(a,0,z,true);
    }
    for(const f of fs) {
      const a=anillo(f.agujero);
      // El orden del perfil se adapta en ShapeGeometry para las tapas horizontales.
      cara(f.perfil,[a],medio,!f.lengua);
      if(f.lengua) paredes(a,medio,z,true);
      else { paredes(a,fondoCiego,medio,true); cara(a,[],fondoCiego,true); }
    }
    for(const b of bosses) {
      paredes(b.exterior,z,z+b.altura); paredes(b.interior,z,z+b.altura,true);
      cara(b.exterior,[b.interior],z+b.altura,true); cara(b.interior,[],z,true);
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(posiciones,3));
    geo.computeVertexNormals();
    return geo;
  }
  function scad(p) {
    if(reforzado(p)&&perfiles(p).length)return refuerzo.scad(p,{perfiles,resaltesDe,diametroEnvolvente,cortadorRosca,
      bisagrasIntegradas:bisagraIntegrada});
    const {fs,superior}=contornos(p), z=p.espesor;
    const tubo=(c,h,base)=>'translate('+JSON.stringify([c.x,c.y,base])+') cylinder(h='+h+',d='+c.d+');';
    const bosses=resaltesDe(p);
    return [
      '// P00-P en mm. Cara exterior Z=0. Fijaciones de estudio.',
      '$fn='+segmentos+';',
      'difference(){ union(){',
      'cube('+JSON.stringify([p.ancho,p.fondo,z/2])+');',
      'translate([0,0,'+(z/2)+']) linear_extrude('+z/2+') polygon('+JSON.stringify(superior)+');',
      ...bosses.map(b=>tubo(b,b.altura,z)),
      ...(p.bisagrasIntegradas||[]).map(b=>bisagraIntegrada.scad(b,z,p.ancho,p.fondo).solido), '}',
      ...p.taladros.flatMap(h=>[
        h.tipo==='roscado'?cortadorRosca(h,z):tubo(circulo(h.x,h.y,h.diametro),z+.04,-.02),
        h.avellanado?'translate(['+h.x+','+h.y+',0]) cylinder(h='+h.avellanado.profundidad+',d1='+h.avellanado.diametro+',d2='+diametroEnvolvente(h)+');':null
      ].filter(Boolean)),
      ...fs.map(f=>{ const base=f.lengua?z/2-.02:fondoCiego; return tubo(f.agujero,(f.lengua?z:z/2)-base+.02,base); }),
      ...bosses.map(b=>tubo(circulo(b.x,b.y,b.piloto),b.altura+.02,z)),
      ...cortes(p).map(r=>'translate([0,0,-0.02]) linear_extrude('+(z+.04)+') polygon('+JSON.stringify(r)+');'),
      ...(p.bisagrasIntegradas||[]).flatMap(b=>bisagraIntegrada.scad(b,z,p.ancho,p.fondo).cortadores),
      '}',''
    ].join('\n');
  }
  function stl(geo) {
    const pos=geo.attributes.position, n=geo.attributes.normal;
    const aristas=new Map(), lineas=['solid P00-P'];
    for(let i=0;i<pos.count;i+=3) {
      const vertices=[i,i+1,i+2].map(j=>[pos.getX(j),pos.getY(j),pos.getZ(j)].join(' '));
      if(new Set(vertices).size!==3 || Math.hypot(n.getX(i),n.getY(i),n.getZ(i))<.5) throw Error('Se detectó una cara degenerada.');
      for(let j=0;j<3;j++){
        const a=vertices[j],b=vertices[(j+1)%3], k=a<b?a+'/'+b:b+'/'+a;
        const par=aristas.get(k)||[0,0];par[0]++;par[1]+=a<b?1:-1;aristas.set(k,par);
      }
      lineas.push('facet normal '+[n.getX(i),n.getY(i),n.getZ(i)].join(' '),'outer loop',
        ...vertices.map(v=>'vertex '+v),'endloop','endfacet');
    }
    if([...aristas.values()].some(([cantidad,sentido])=>cantidad!==2||sentido!==0))
      throw Error('La malla no cierra. Ajusta las cotas o usa el SCAD para revisar la geometría.');
    return [...lineas,'endsolid P00-P',''].join('\n');
  }
  const api={reforzado,espesorEncaje,refuerzos,lados,perfiles,limites,evaluarImpresion,errores,contornos,recortar,resaltesDe,diametroEnvolvente,diametroReserva,separacionMaxima,malla,scad,stl};
  if(typeof module!=='undefined'&&module.exports)module.exports=api; else root.unionesP00P=api;
})(typeof window!=='undefined'?window:globalThis);
