const assert=require('node:assert/strict');
const m=require('./encaje-p00-p.js');
const p={ancho:120,fondo:80,espesor:5,taladros:[]};
for(const borde of ['izquierdo','derecho','inferior','superior']) for(const tipo of ['lengueta','canal']){
 const s=m.scad({...p,borde,tipo}); assert.match(s,/cara exterior Z=0/);
 assert.match(s,tipo==='lengueta'?/cylinder\(h=2\.52,d=3\.4\)/:/cylinder\(h=1\.52,d=2\.4\)/);
}
assert.throws(()=>m.scad({...p,ancho:40,borde:'derecho',tipo:'canal'}));
assert.throws(()=>m.scad({...p,taladros:[{x:10,y:10,diametro:3}],borde:'derecho',tipo:'canal'}));
console.log('Encaje: ocho variantes, cotas del piloto ciego y restricciones de entrada comprobadas.');
