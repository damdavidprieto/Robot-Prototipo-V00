// Comprueba coherencia del catálogo de probetas. No renderiza SCAD (no hay OpenSCAD en este equipo):
// valida cabeceras, parámetros y aserciones simples, enlaces y que ningún texto afirme ensayo o validación.
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const impresora=require('../impresion-a1.js');
const dir=path.join(__dirname,'probetas');
const leer=f=>fs.readFileSync(f,'utf8');
const cat=JSON.parse(leer(path.join(dir,'catalogo-probetas.json')));
let avisos=[], comprobadas=0;

// --- 1. Catálogo frente a archivos ---
assert.equal(cat.convencion.ensayo_fisico,'ninguno','El catálogo no debe declarar ensayos físicos');
const scadCatalogo=new Set();
for(const p of cat.probetas){
  assert.match(p.id,/^P00-PR\d\d$/,p.id);
  assert.equal(p.versiones.filter(v=>v.vigente).length,1,`${p.id}: debe haber exactamente una versión vigente`);
  for(const v of p.versiones){
    assert.ok(['antecedente','propuesta'].includes(v.estado_diseno),`${p.id} V${v.version}: estado`);
    const f=path.join(dir,v.archivo); assert.ok(fs.existsSync(f),`Falta ${v.archivo}`);
    assert.ok(fs.existsSync(path.resolve(dir,v.ficha)),`Falta ficha ${v.ficha}`);
    scadCatalogo.add(v.archivo);
    const cab=leer(f).split(/\r?\n/)[0];
    const m=cab.match(/^\/\/ (P00-PR\d\d) V(\d+\.\d+) · .+ · mm · (PROPUESTA|ANTECEDENTE) sin ensayo físico/);
    assert.ok(m,`${v.archivo}: cabecera no normalizada: ${cab}`);
    assert.equal(m[1],p.id,`${v.archivo}: ID de cabecera`); assert.equal(m[2],v.version,`${v.archivo}: versión de cabecera`);
    assert.equal(m[3].toLowerCase(),v.estado_diseno==='propuesta'?'propuesta':'antecedente',`${v.archivo}: estado de cabecera`);
    if(v.version!=='0.1'||/-v\d\d\./.test(v.archivo)) assert.match(v.archivo,new RegExp(`^${p.id}-.+-v${v.version.replace('.','')[0]}${v.version.split('.')[1]}\\.scad$|^${p.id}-.+\\.scad$`));
    comprobadas++;
  }
}
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.scad'))) assert.ok(scadCatalogo.has(f),`${f} no está en el catálogo`);

// --- 2. Parámetros y aserciones simples de cada SCAD ---
function sinComentarios(t){return t.replace(/\/\/[^\n]*/g,'');}
function evaluar(t){
  const cod=sinComentarios(t); let prof=0, top='';
  for(const c of cod){ if(c==='{'||c==='(')prof++; if(c==='}'||c===')')prof--; if(prof===0&&c!=='}')top+=c; else if(prof===0)top+=';'; else top+=prof>0&&c!=='\n'?' ':''; }
  // Reconstruye sentencias de nivel superior respetando paréntesis y llaves
  const sents=[]; let buf='', d=0;
  for(const c of cod){ if(c==='('||c==='{'||c==='[')d++; if(c===')'||c==='}'||c===']')d--; buf+=c; if(c===';'&&d===0){sents.push(buf.trim());buf='';} if(c==='}'&&d===0){sents.push(buf.trim());buf='';} }
  const env={}, js=e=>e.replace(/len\(/g,'len(').replace(/\bsqrt\(/g,'Math.sqrt(').replace(/\bPI\b/g,'Math.PI');
  const len=a=>a.length; const sin=Math.sin;
  let aserciones=0, noEvaluadas=0;
  for(const s of sents){
    let m=s.match(/^([a-z_][a-z0-9_]*)\s*=\s*([^;]+);$/i);
    if(m){ try{ env[m[1]]=Function(...Object.keys(env),'len','return ('+js(m[2])+')')(...Object.values(env),len); }catch(e){ noEvaluadas++; } continue; }
    m=s.match(/^assert\((.*)\);$/s);
    if(m){ try{ const r=Function(...Object.keys(env),'len','return ('+js(m[1])+')')(...Object.values(env),len); assert.ok(r,'Aserción falsa: '+s); aserciones++; }catch(e){ if(e.name==='AssertionError')throw e; noEvaluadas++; } }
  }
  return {env,aserciones,noEvaluadas};
}
const parametros={};
for(const f of scadCatalogo){ const r=evaluar(leer(path.join(dir,f))); parametros[f]=r.env; if(r.aserciones===0)avisos.push(`${f}: sin aserciones evaluables`); }

// Comprobaciones geométricas específicas de las propuestas del bastidor
const p6=parametros['P00-PR06-placa-liston-v02.scad'];
assert.equal(p6.pilotos.length,p6.posiciones.length);
for(let i=0;i<p6.pilotos.length;i++){
  assert.ok(p6.pilotos[i]<p6.diametro_paso,'piloto menor que el paso');
  assert.ok((p6.seccion_y-p6.pilotos[i])/2>=4,'pared lateral del piloto');
}
assert.ok(p6.seccion_z-p6.profundidad_piloto>=4,'fondo bajo el piloto');
assert.equal(Math.round(p6.profundidad_avellanado*100)/100,1.55,'cono de 90° coherente con V0.1');
assert.ok(p6.espesor_placa-p6.profundidad_avellanado>=3,'espesor de cuello bajo el avellanado');
const p7a=parametros['P00-PR07-union-listones-v01.scad'];
assert.ok(p7a.piloto<p7a.diametro_paso);
assert.ok(p7a.largo_montante-p7a.profundidad_piloto>=4,'fondo bajo el piloto anterior');
const p7=parametros['P00-PR07-union-listones-v02.scad'];
assert.ok(p7.piloto<p7.diametro_paso);
assert.ok(impresora.comprobarRectanguloXY(p7.largo_montante,p7.seccion).cabe&&impresora.comprobarRectanguloXY(p7.largo_liston,p7.seccion).cabe,'cupones PR07 caben en la zona de referencia A1 con orientación candidata');
assert.equal(p7.seccion,20,'PR07 V0.2: sección del esqueleto');
assert.equal(p7.diametro_alojamiento,6,'PR07 V0.2: alojamiento cilíndrico');
assert.equal(p7.profundidad_alojamiento,10,'PR07 V0.2: profundidad de alojamiento');
assert.equal(p7.profundidad_piloto,14,'PR07 V0.2: profundidad de piloto');
assert.ok(p7.largo_liston-p7.profundidad_piloto>=4,'fondo bajo el piloto del listón');
const p8=parametros['P00-PR08-empalme-liston-v01.scad'];
assert.equal(p8.seccion,20,'PR08 conserva la sección del esqueleto');
assert.equal(p8.solape,12,'PR08 conserva el solape L-E1');
assert.equal(p8.lengueta,10,'PR08 conserva la sección de lengüeta');
assert.equal(p8.holgura_nominal,0.4,'PR08 conserva la holgura nominal');
assert.equal(p8.pared,4.8,'pared nominal de la hembra');
assert.equal(p8.profundidad_asiento,1.55,'asiento geométrico de estudio');
assert.ok(p8.profundidad_piloto<p8.lengueta,'piloto ciego en la lengüeta');
assert.ok(impresora.comprobarRectanguloXY(p8.largo_macho+p8.solape,p8.seccion).cabe&&impresora.comprobarRectanguloXY(p8.largo_hembra,p8.seccion).cabe,'cupones PR08 caben en la zona de referencia A1 con orientación candidata');
global.modeloCajaP00=require('./modelo-caja-p00.js');
const esqueleto=require('./geometria-caja-bastidor.js')().marco;
assert.equal(esqueleto.listones.length,8,'ocho listones enteros en el esqueleto A1');
assert.equal(esqueleto.montantes.length,4,'cuatro montantes continuos');
assert.equal(esqueleto.tramos.length,0,'sin tramos divididos predeterminados');
assert.ok(esqueleto.listones.every(p=>p.cabeEnA1PorGeometria),'cada listón tiene una orientación rectangular candidata en la A1');
assert.equal(esqueleto.fijaciones.length,16,'dieciséis fijaciones de extremo');
for(const f of esqueleto.fijaciones){
  assert.equal(f.pasoMontante.diametro,p7.diametro_paso,'paso PR07 V0.2/esqueleto');
  assert.equal(f.pasoMontante.alojamientoDiametro,p7.diametro_alojamiento,'alojamiento PR07 V0.2/esqueleto');
  assert.equal(f.pasoMontante.alojamientoProfundidad,p7.profundidad_alojamiento,'profundidad PR07 V0.2/esqueleto');
  assert.equal(f.piloto.diametro,p7.piloto,'piloto PR07 V0.2/esqueleto');
  assert.equal(f.piloto.profundidad,p7.profundidad_piloto,'profundidad PR07 V0.2/esqueleto');
}
assert.equal(esqueleto.empalmes.length,0,'PR08 opcional fuera del esqueleto A1 predeterminado');
for(const e of esqueleto.empalmes){
  const r=e.union.retencion;
  assert.equal(e.union.solape,p8.solape,'solape PR08/esqueleto');
  assert.equal(e.union.lengueta,p8.lengueta,'lengüeta PR08/esqueleto');
  assert.equal(e.union.holguraNominal,p8.holgura_nominal,'holgura PR08/esqueleto');
  assert.equal(r.posicionSolape,p8.centro_solape,'centro PR08/esqueleto');
  assert.equal(r.paso,p8.diametro_paso,'paso PR08/esqueleto');
  assert.equal(r.cabeza,p8.diametro_cabeza,'asiento PR08/esqueleto');
  assert.equal(r.piloto,p8.piloto,'piloto PR08/esqueleto');
  assert.equal(r.profundidadPiloto,p8.profundidad_piloto,'profundidad PR08/esqueleto');
}
const p5=parametros['P00-PR05-asiento-motor-v02.scad'];
for(const j of p5.juegos) assert.ok(p5.alto-(p5.diametro_nominal+j)/2>=p5.piso_min,'suelo bajo el asiento');
const p5a=parametros['P00-PR05-asiento-motor.scad'];
assert.ok(p5a.diametro===37&&p5a.juego===0.4,'PR05 V0.1 conserva su geometría');
assert.ok(p5.juegos.includes(p5a.juego),'La serie V0.2 incluye el juego de V0.1');
// Referencia geométrica A1: zona XY de 246 mm con margen de 5 mm por lado; el laminado no se valida aquí.
assert.ok(impresora.comprobarRectanguloXY(p6.longitud,p6.seccion_y).cabe&&p6.seccion_z<=impresora.volumenNominalMm.z&&p6.espesor_placa<=impresora.volumenNominalMm.z);
assert.ok(impresora.comprobarRectanguloXY(p5.ancho*p5.juegos.length+p5.hueco*(p5.juegos.length-1),p5.largo).cabe,'PR05 V0.2 cabe en la zona XY de referencia A1');

// --- 3. Enlaces y secciones del taller ---
const html=leer(path.join(__dirname,'taller-3d.html'));
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]); const unicos=new Set(ids);
assert.equal(ids.length,unicos.size,'Ids duplicados: '+ids.filter((x,i)=>ids.indexOf(x)!==i));
// La navegación del Taller se genera desde los atributos data-* de cada sección.
const secciones=[...html.matchAll(/<section\s+id="([^"]+)"[^>]*data-grupo="Probetas"/g)].map(m=>m[1]);
for(const p of cat.probetas) assert.ok(secciones.includes(p.taller),`${p.id}: sin sección de Probetas en el taller`);
for(const m of html.matchAll(/(?:href|src)="(probetas\/[^"#?]+)/g)) assert.ok(fs.existsSync(path.join(__dirname,m[1])),`taller-3d.html enlaza ${m[1]} inexistente`);
for(const p of cat.probetas){
  const vigente=p.versiones.find(v=>v.vigente);
  assert.ok(html.includes('probetas/'+vigente.archivo),`${p.id}: el taller no enlaza la versión vigente ${vigente.archivo}`);
}
const tipos=[...html.matchAll(/visor-probeta\.html\?tipo=([a-z-]+)/g)].map(m=>m[1]);
const visor=leer(path.join(__dirname,'visor-probeta.js'));
for(const t of new Set(tipos)) assert.ok(new RegExp(`['"]?${t}['"]?\\s*:`).test(visor)||visor.includes(`'${t}'`),`visor-probeta.js no reconoce tipo ${t}`);

// --- 4. README y revisión: enlaces locales y ausencia de afirmaciones indebidas ---
for(const f of ['README.md','revision-probetas-2026-12-05.md','revision-probetas-2026-12-06.md','plantilla-registro-ensayo.md']){
  const t=leer(path.join(dir,f));
  for(const m of t.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)){ if(/^https?:/.test(m[1]))continue; assert.ok(fs.existsSync(path.resolve(dir,m[1])),`${f}: enlace roto ${m[1]}`); }
  assert.ok(!/\b(validad[oa]s?|ensayad[oa]s?|aprobad[oa]s?|certificad[oa]s?)\b(?<!no\s\w+)/i.test(t.split('\n').filter(l=>!/\b(no|ni|sin|nunca|ningun[oa]?|pendiente|hasta)\b/i.test(l)).join('\n')),`${f}: afirmación de validación sin negación`);
}
const readme=leer(path.join(dir,'README.md'));
for(const p of cat.probetas){ assert.ok(readme.includes(p.id),`README no cita ${p.id}`); for(const v of p.versiones) assert.ok(readme.includes(v.archivo),`README no enlaza ${v.archivo}`); }

console.log(`Probetas: ${cat.probetas.length} IDs, ${comprobadas} versiones, cabeceras, parámetros, enlaces del taller y README coherentes.`);
if(avisos.length) console.log('Avisos:\n - '+avisos.join('\n - '));
console.log('Límite: sin OpenSCAD no se renderiza ni se exporta STL; no se comprueba manifold, laminado ni impresión.');
