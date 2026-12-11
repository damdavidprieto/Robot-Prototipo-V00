const assert=require('node:assert/strict');
const THREE=require(process.argv[2]||process.env.THREE_CJS||process.env.TEMP+'/p00-three-r128.cjs');
const u=require('./uniones-p00-p.js'),m=require('./modelo-p00-p.js'),d=require('./division-p00-p.js');
const base={ancho:120,fondo:80,espesor:5,taladros:[],refuerzoInteriorEncajes:true};
let count=0;
function revisar(p){
 assert.deepEqual(m.validar(p),[]);
 const geo=u.malla(p,THREE);geo.computeBoundingBox();
 assert.equal(geo.boundingBox.min.z,0);
 const h=Math.max(p.espesor,u.perfiles(p).length?12:0,...u.resaltesDe(p).map(b=>p.espesor+b.altura));
 assert.equal(geo.boundingBox.max.z,h);
 assert.equal(u.limites(p)[2],h);
 let stl;try{stl=u.stl(geo);}catch(e){throw new Error(JSON.stringify(p)+" "+e.message);}assert.match(stl,/solid P00-P/);geo.dispose();
 const scad=m.scad(p);assert.match(scad,/refuerzo interior/);count++;
}
for(const espesor of [1,3,5,8,12,16])for(const lado of Object.keys(u.lados))for(const tipo of ['lengueta','canal'])revisar({...base,espesor,encajes:{[lado]:tipo}});
revisar({...base,encajes:{inferior:'lengueta',derecho:'canal',superior:'canal',izquierdo:'lengueta'}});
revisar({...base,encajes:{derecho:'lengueta'},taladros:[{x:30,y:30,diametro:3}]});
revisar({...base,encajes:{derecho:'canal'},taladros:[{x:30,y:30,diametro:3,tipo:'roscado',paso:.5,holguraRadial:.15}]});
revisar({...base,encajes:{derecho:'canal'},taladros:[{x:30,y:30,diametro:3,avellanado:{diametro:6,profundidad:1.5}}]});
revisar({...base,encajes:{derecho:'lengueta'},resaltes:[{x:30,y:30,d:10,altura:10,piloto:3}]});
const legado={ancho:120,fondo:80,espesor:5,taladros:[],encajes:{derecho:'lengueta'}};
assert.equal(u.limites(legado)[2],5);assert.match(m.scad(legado),/Fijaciones de estudio/);
assert.ok(m.validar({...base,espesor:3,refuerzoInteriorEncajes:false,encajes:{derecho:'lengueta'}}).length);
assert.ok(m.validar({...base,encajes:{derecho:'lengueta'},taladros:[{x:110,y:40,diametro:3}]}).some(e=>e.includes('refuerzo')));
assert.equal(d.proponer({...base,encajes:{derecho:'lengueta'}}).modulos.length,1);
console.log(`Refuerzo interior: ${count} mallas cerradas, alturas, SCAD, taladros y compatibilidad histórica comprobados.`);
function volumen(geo){const a=geo.attributes.position;let total=0;for(let i=0;i<a.count;i+=3){const v=[0,1,2].map(j=>[a.getX(i+j),a.getY(i+j),a.getZ(i+j)]);const [x,y,z]=v[0],[b,c,d]=v[1],[e,f,g]=v[2];total+=(x*(c*g-d*f)+y*(d*e-b*g)+z*(b*f-c*e))/6;}return total;}
for(const espesor of [1,3,5,8,12,16])for(const tipo of ['lengueta','canal']){
 const p={...base,espesor,encajes:{derecho:tipo}},H=Math.max(12,espesor),geo=u.malla(p,THREE);
 const nominal=p.ancho*p.fondo*espesor;
 const esperado=tipo==='lengueta'?nominal+22*14*(H-espesor)+16*10*H/2:nominal+22.4*14*(H-espesor)-16.4*10*H/2;
 assert.ok(Math.abs(volumen(geo)-esperado)<.1,`Volumen ${tipo}, espesor ${espesor}: ${volumen(geo)} != ${esperado}`);geo.dispose();
}
assert.equal(u.espesorEncaje({...base,espesor:16}),16);
assert.equal(u.limites(base)[2],5,'sin encajes no se añade espesor');
assert.ok(m.validar({...base,refuerzoInteriorEncajes:'si'}).length);
console.log('Volúmenes contrastados analíticamente en 12 casos; sin enganches no hay engrosamiento.');
