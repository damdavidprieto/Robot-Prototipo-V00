/* Servicio local, limitado al catálogo OpenSCAD del Taller 3D. No acepta comandos ni rutas del cliente. */
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');
const bisagraEscalada = require('./bisagra-escalada.js');

const ROOT = __dirname;
const OUTPUT = path.join(ROOT, 'output', 'openscad-stl');
const PORT = 43127;
const LIMIT_BYTES = 128 * 1024;
const TIMEOUT_MS = 180000;
const NAME = /^[a-z0-9-]+$/;
const jobs = new Map();
function raizRepositorio() { for (let dir = ROOT; ; dir = path.dirname(dir)) { if (fs.existsSync(path.join(dir, '.git'))) return dir; if (dir === path.dirname(dir)) return ROOT; } }
// Revisiones de piezas guardadas como JSON en el repositorio (ver revisiones-taller.cjs).
const revisiones = require('./revisiones-taller.cjs').crear({ base: ROOT, raizRepo: raizRepositorio() });

function finite(value, name, min, max) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) throw Error(`Parámetro ${name} fuera de rango (${min}–${max}).`);
  return value;
}
function bool(value, name) { if (typeof value !== 'boolean') throw Error(`Parámetro ${name} debe ser booleano.`); return value; }
function array(value, name, max, width) {
  if (!Array.isArray(value) || value.length > max || value.some(row => !Array.isArray(row) || row.length < width || row.some(n => typeof n !== 'number' || !Number.isFinite(n)))) throw Error(`Parámetro ${name} tiene una forma inválida.`);
  return value;
}
function safeParams(input, fields) {
  const out = {};
  for (const [name, validate] of Object.entries(fields)) {
    if (Object.hasOwn(input, name)) out[name] = validate(input[name]);
  }
  for (const name of Object.keys(input)) if (!Object.hasOwn(fields, name)) throw Error(`Parámetro no admitido: ${name}.`);
  return out;
}
const numeric = (name, min, max) => value => finite(value, name, min, max);
const boolean = name => value => bool(value, name);
const MODELS = Object.freeze({
  'placa-p00-p': { label: 'Placa P00-P', build: p => {
    const encajes = p.encajes || {};
    const modos = ['inferior','derecho','superior','izquierdo'].map(k => encajes[k] === 'lengueta' ? 1 : encajes[k] === 'canal' ? 2 : 0);
    const holes = (p.taladros || []).map((h,i) => {
      if (!h || typeof h !== 'object') throw Error(`Taladro ${i+1} inválido.`);
      const d = finite(h.diametro, `taladros[${i}].diametro`, 0.5, 40);
      const tipo = h.tipo === 'roscado' ? 2 : h.tipo === 'piloto' ? 1 : 0;
      const av = h.avellanado && typeof h.avellanado === 'object' ? h.avellanado : {};
      const radial = Number.isFinite(h.holguraRadial) ? finite(h.holguraRadial, 'holguraRadial', 0, 1) : 0.15;
      const pitch = Number.isFinite(h.paso) ? finite(h.paso, 'paso', 0.2, 4) : 1.2;
      const csd = Number.isFinite(av.diametro) ? finite(av.diametro, 'avellanado.diametro', d, 40) : 0;
      const cs = Number.isFinite(av.profundidad) ? finite(av.profundidad, 'avellanado.profundidad', 0, 20) : 0;
      return [finite(h.x, `taladros[${i}].x`, -5000, 5000), finite(h.y, `taladros[${i}].y`, -5000, 5000), d, tipo, pitch, radial, csd, cs];
    });
    if ((p.resaltes !== undefined && !Array.isArray(p.resaltes)) ||
        (p.resaltesBisagra !== undefined && !Array.isArray(p.resaltesBisagra))) throw Error('Lista de resaltes inválida.');
    const todosResaltes = [...(p.resaltes || []), ...(p.resaltesBisagra || [])];
    const bosses = todosResaltes.map((b,i) => [finite(b.x,`resaltes[${i}].x`,-5000,5000),finite(b.y,`resaltes[${i}].y`,-5000,5000),finite(b.diametro??b.d,`resaltes[${i}].diametro`,0.5,80),finite(b.altura,`resaltes[${i}].altura`,0,100),finite(b.piloto??0,`resaltes[${i}].piloto`,0,40)]);
    const polys = (list,name) => (list||[]).map((poly,i) => array(poly,`${name}[${i}]`,128,2).map(pt => [finite(pt[0],`${name}.x`,-5000,5000),finite(pt[1],`${name}.y`,-5000,5000)]));
    if(p.bisagrasIntegradas!==undefined&&!Array.isArray(p.bisagrasIntegradas))throw Error('Lista de bisagras integradas inválida.');
    const ancho=finite(p.ancho??120,'ancho',1,3000),fondo=finite(p.fondo??80,'fondo',1,3000),espesor=finite(p.espesor??5,'espesor',0.4,3000);
    const ladosBisagra=['inferior','derecho','superior','izquierdo'],vistos=new Set();
    const bisagras = (p.bisagrasIntegradas||[]).map((b,i) => {
      if(!b||!['inferior','derecho','superior','izquierdo'].includes(b.lado)||!['positivo','negativo'].includes(b.rol))
        throw Error(`Bisagra integrada ${i+1} no válida.`);
      if(vistos.has(b.lado))throw Error(`Borde duplicado en bisagras integradas: ${b.lado}.`);
      vistos.add(b.lado);
      if(p.montajeBisagra?.lado===b.lado||(Array.isArray(p.montajesBisagra)&&p.montajesBisagra.some(m=>m?.lado===b.lado)))
        throw Error(`No combines dos tipos de bisagra en el borde ${b.lado}.`);
      const longitud=b.lado==='inferior'||b.lado==='superior'?ancho:fondo;
      const centro=finite(b.centro,`bisagrasIntegradas[${i}].centro`,10.950001,longitud-10.950001);
      if(espesor!==5)throw Error('La bisagra integrada requiere una placa de 5 mm de espesor.');
      const lado=ladosBisagra.indexOf(b.lado),rol=b.rol==='positivo'?1:2;
      return [lado,rol,centro];
    });
    if(bisagras.length>4)throw Error('Demasiadas bisagras integradas.');
    const out = {
      ancho, fondo, espesor,
      encajes: modos, holgura_encaje: Number.isFinite(p.holguraEncajeMm) ? finite(p.holguraEncajeMm,'holguraEncajeMm',0,1) : 0.2,
      max_separacion: p.separacionEncajesMm === undefined ? 100 : finite(p.separacionEncajesMm,'separacionEncajesMm',25,3000),
      refuerzo_interior: p.refuerzoInteriorEncajes === true,
      fijacion_vertical_encajes: p.fijacionVerticalEncajes === undefined ? false : bool(p.fijacionVerticalEncajes, 'fijacionVerticalEncajes'), taladros: holes, resaltes: bosses,
      recortes: polys(p.recortes,'recortes'), recortes_bisagra: polys(p.recortesBisagra,'recortesBisagra'),
      bisagras_integradas: bisagras
    };
    if ((p.taladros||[]).length > 128 || todosResaltes.length > 128) throw Error('Demasiados taladros o resaltes.');
    return [{source:'p00-p-canonico.scad', params:out}];
  }},
  'liston': { label: 'Listón P00', build: p => {
    const clean = safeParams(p, {
      largo: numeric('largo',1,3000), ancho:numeric('ancho',0.4,3000), alto:numeric('alto',0.4,3000),
      cortadores:v=>array(v,'cortadores',128,8).map((c,i)=>[
        finite(c[0],`cortadores[${i}].x`,-3000,6000),finite(c[1],`cortadores[${i}].y`,-3000,6000),finite(c[2],`cortadores[${i}].z`,-3000,6000),
        finite(c[3],`cortadores[${i}].eje`,0,2),finite(c[4],`cortadores[${i}].d`,0.5,100),finite(c[5],`cortadores[${i}].profundidad`,0.1,3000),
        finite(c[6],`cortadores[${i}].asiento`,0,120),finite(c[7],`cortadores[${i}].profAsiento`,0,100),Number.isFinite(c[8])?finite(c[8],`cortadores[${i}].direccion`,-1,1):1
      ])
    });
    return [{source:'liston-taller-canonico.scad',params:clean}];
  }},
  'cajon-p00': { label: 'Cajón bajo escritorio P00', build: p => {
    const clean=safeParams(p,{
      ancho:numeric('ancho',80,246),fondo:numeric('fondo',80,246),alto:numeric('alto',30,256),
      grosor:numeric('grosor',2,12),pestaña:numeric('pestaña',0,60),
      taladros:v=>(v||[]).map((h,i)=>[
        finite(h.x,`taladros[${i}].x`,0,246),finite(h.y,`taladros[${i}].y`,0,246),
        finite(h.diametro,`taladros[${i}].diametro`,0.5,40)
      ])
    });
    return [{source:'p00-cajon-canonico.scad',params:clean}];
  }},
  'escuadra': {label:'Escuadra P00-E', build:p=>[{source:'p00-e-escuadra-canonico.scad',params:safeParams(p,{
    ancho:numeric('ancho',20,246),ala_suelo:numeric('ala_suelo',10,246),ala_pared:numeric('ala_pared',10,256),
    espesor:numeric('espesor',2,30),separacion:numeric('separacion',8,200),
    distancia_interior:numeric('distancia_interior',5,200),diametro_paso:numeric('diametro_paso',1,20),
    tipo_agujero:v=>{if(!['pasante','piloto'].includes(v))throw Error('Tipo de agujero inválido.');return v;}
  })}]},
  'bisagra-interior': {label:'Bisagra interior P00-B02',build:()=>[
    {source:'p00-b02-hoja-fija.scad',name:'hoja-fija'},{source:'p00-b02-hoja-movil.scad',name:'hoja-movil'},
    {source:'p00-b02-pasador.scad',name:'pasador'},{source:'p00-b02-seguro.scad',name:'seguro'}]},
  'bisagra-b01': {label:'Bisagra P00-B01 anterior',build:()=>[
    {source:'p00-b01-hoja-fija.scad',name:'hoja-fija'},{source:'p00-b01-hoja-movil.scad',name:'hoja-movil'},{source:'p00-b01-pasador.scad',name:'pasador'}]},
  'bisagra-escalada-b01': {label:'Bisagra P00-B01 escalada',build:p=>{
    const { escala } = safeParams(p,{escala:numeric('escala',0.1,20)});
    if (escala === undefined) throw Error('Se requiere la escala de la bisagra.');
    return bisagraEscalada.piezasScad('bisagra',escala).map(pieza=>({name:pieza.nombre,contenido:pieza.contenido}));
  }},
  'bisagra-escalada-b02': {label:'Bisagra P00-B02 escalada',build:p=>{
    const { escala } = safeParams(p,{escala:numeric('escala',0.1,20)});
    if (escala === undefined) throw Error('Se requiere la escala de la bisagra.');
    return bisagraEscalada.piezasScad('bisagra-interior',escala).map(pieza=>({name:pieza.nombre,contenido:pieza.contenido}));
  }},
  'cuna-motor': {label:'Cuna P00-SM01 V0.7',build:()=>[{source:'p00-sm01-cuna-v07.scad',params:{}}]},
  'abrazadera-motor': {label:'Abrazadera P00-SM01 V0.3',build:()=>[{source:'p00-sm01-abrazadera-v03.scad',params:{}}]},
  'bastidor': {label:'Caja con bastidor C00',build:p=>[{source:'composicion-bastidor-canonica.scad',params:safeParams(p,{
    separacion:numeric('separacion',0,100),placa_separada:numeric('placa_separada',0,12),ver_tapa:boolean('ver_tapa'),ver_paredes:boolean('ver_paredes'),ver_suelo:boolean('ver_suelo'),ver_bastidor:boolean('ver_bastidor')
  })}]},
  'esqueleto': {label:'Esqueleto C00-ESQ',build:p=>[{source:'composicion-esqueleto-canonica.scad',params:safeParams(p,{
    separacion:numeric('separacion',0,80),pieza_separada:numeric('pieza_separada',0,12),extraer_tornillos:numeric('extraer_tornillos',0,40),ver_tornillos:boolean('ver_tornillos')
  })}]},
  'placas-horizontales': {label:'Placas superior e inferior C00-PLH',build:p=>[{source:'composicion-placas-horizontales-canonica.scad',params:safeParams(p,{
    separacion:numeric('separacion',0,60),ver_tapa:boolean('ver_tapa'),ver_suelo:boolean('ver_suelo')
  })}]},
  'placa-lateral': {label:'Placa lateral C00-LAT',build:p=>[{source:'composicion-placa-lateral-canonica.scad',params:safeParams(p,{
    ancho:numeric('ancho',1,3000),espesor:numeric('espesor',0.4,3000),alto:numeric('alto',1,3000),lado:v=>{if(!['izquierda','derecha'].includes(v))throw Error('Lado inválido.');return v;},
    separacion:numeric('separacion',0,100),ver_tornillos:boolean('ver_tornillos')
  })}]},
  'motor-nfp': {label:'Envolvente de motor NFP',build:()=>[{source:'motor-nfp-canonico.scad',params:{}}]},
  'robot-modular-v00': {label:'Robot modular V00 · referencia',build:p=>[{source:'robot-modular-v00-canonico.scad',params:safeParams(p,{
    angulo1:numeric('angulo1',-45,90),apertura:numeric('apertura',-20,45),codo:numeric('codo',0,90),separacion:numeric('separacion',0,100),retranqueo:numeric('retranqueo',20,45),giro_columna:numeric('giro_columna',-90,90),extraer_cassette:numeric('extraer_cassette',0,100),separar_traccion:numeric('separar_traccion',0,100),paneles:boolean('paneles')
  })}]},
  'probeta-pr01': {label:'Probeta P00-PR01 taladros',build:()=>[{source:'probetas/P00-PR01-taladros.scad',params:{}}]},
  'probeta-pr02': {label:'Probeta P00-PR02 encaje',build:()=>[{source:'probetas/P00-PR02-encaje.scad',params:{}}]},
  'probeta-pr03': {label:'Probeta P00-PR03 barra',build:()=>[{source:'probetas/P00-PR03-barra.scad',params:{}}]},
  'probeta-pr04': {label:'Probeta P00-PR04 unión',build:()=>[{source:'probetas/P00-PR04-union-concepto.scad',params:{}}]},
  'probeta-pr05': {label:'Probeta P00-PR05 asiento',build:()=>[{source:'probetas/P00-PR05-asiento-motor.scad',params:{}}]},
  'probeta-pr06': {label:'Probeta P00-PR06 placa-listón V0.2',build:()=>[{source:'probetas/P00-PR06-placa-liston-v02.scad',params:{}}]},
  'probeta-pr07': {label:'Probeta P00-PR07 unión-listones V0.2',build:()=>[{source:'probetas/P00-PR07-union-listones-v02.scad',params:{}}]},
  'probeta-pr08': {label:'Probeta P00-PR08 empalme-listón V0.1',build:()=>[{source:'probetas/P00-PR08-empalme-liston-v01.scad',params:{}}]}
});

function findOpenSCAD() {
  const local = process.env.LOCALAPPDATA || '';
  const candidates = [process.env.OPENSCAD_PATH,
    path.join(process.env.ProgramFiles || 'C:\\Program Files','OpenSCAD','openscad.exe'),
    path.join(local,'OpenSCAD-2021.01','openscad-2021.01','openscad.exe')].filter(Boolean);
  return candidates.find(file => fs.existsSync(file));
}
const OPENSCAD = findOpenSCAD();
function setHeaders(req,res) {
  const origin=req.headers.origin;
  if (origin && origin!=='null' && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) { res.writeHead(403);res.end('Origen local no autorizado.');return false; }
  res.setHeader('Access-Control-Allow-Origin',origin||'null');
  res.setHeader('Vary','Origin');
  res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  res.setHeader('Cache-Control','no-store');
  return true;
}
function json(res,status,body){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(body));}
function parseBody(req){return new Promise((resolve,reject)=>{let size=0,data='';req.on('data',chunk=>{size+=chunk.length;if(size>LIMIT_BYTES){reject(Error('Solicitud demasiado grande.'));req.destroy();return;}data+=chunk;});req.on('end',()=>{try{resolve(JSON.parse(data));}catch{reject(Error('JSON inválido.'));}});req.on('error',reject);});}
function runOpenSCAD(source,out,params){
  return new Promise((resolve,reject)=>{
    const args=['-o',out,'--render'];
    for(const [key,value] of Object.entries(params||{})) args.push('-D',`${key}=${JSON.stringify(value)}`);
    args.push(source);
    const child=spawn(OPENSCAD,args,{cwd:ROOT,windowsHide:true,shell:false,stdio:['ignore','pipe','pipe']});
    let output='';const collect=chunk=>{if(output.length<25000)output+=chunk.toString();};
    child.stdout.on('data',collect);child.stderr.on('data',collect);
    const timer=setTimeout(()=>{child.kill();reject(Error('OpenSCAD excedió el límite de 180 segundos.'));},TIMEOUT_MS);
    child.on('error',error=>{clearTimeout(timer);reject(error);});
    child.on('close',code=>{clearTimeout(timer);if(code!==0)reject(Error(`OpenSCAD falló (${code}). ${output.slice(-5000)}`));else resolve(output);});
  });
}
function stlBounds(file){
  const b=fs.readFileSync(file);if(b.length<84)throw Error('OpenSCAD no produjo un STL válido.');
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  let count=0;
  if(b.toString('ascii',0,5)==='solid'){
    const text=b.toString('utf8');const re=/vertex\s+([-+\deE.]+)\s+([-+\deE.]+)\s+([-+\deE.]+)/g;let m;
    while((m=re.exec(text))!==null){for(let k=0;k<3;k++){const v=Number(m[k+1]);min[k]=Math.min(min[k],v);max[k]=Math.max(max[k],v);}count++;}
    count=Math.floor(count/3);
  }else{
    count=b.readUInt32LE(80);if(84+count*50>b.length)throw Error('STL incompleto.');
    for(let i=0,o=84;i<count;i++,o+=50)for(let j=0;j<3;j++)for(let k=0;k<3;k++){const v=b.readFloatLE(o+12+k*4);min[k]=Math.min(min[k],v);max[k]=Math.max(max[k],v);}
  }
  if(!count||min.some(v=>!Number.isFinite(v)))throw Error('El STL está vacío o sus vértices son inválidos.');
  return {triangles:count,dimensionsMm:max.map((v,i)=>Number((v-min[i]).toFixed(3)))};
}
function resolveSource(relative){const source=path.resolve(ROOT,relative);if(!source.startsWith(ROOT+path.sep)||!fs.existsSync(source))throw Error('Fuente OpenSCAD no disponible dentro del taller.');return source;}

const server=http.createServer(async(req,res)=>{
  if(!setHeaders(req,res))return;
  if(req.method==='OPTIONS'){res.writeHead(204);res.end();return;}
  const url=new URL(req.url,'http://127.0.0.1');
  if(req.method==='GET'&&url.pathname==='/health'){
    if(!OPENSCAD){json(res,503,{ok:false,error:'No se localizó openscad.exe. Define OPENSCAD_PATH al iniciar el servicio.'});return;}
    try {const output=await new Promise((resolve,reject)=>{const c=spawn(OPENSCAD,['--version'],{windowsHide:true,shell:false});let text='';c.stdout.on('data',x=>text+=x);c.stderr.on('data',x=>text+=x);c.on('error',reject);c.on('close',code=>code===0?resolve(text.trim()):reject(Error('OpenSCAD CLI no responde.')));});json(res,200,{ok:true,version:output});} catch(e){json(res,503,{ok:false,error:e.message});}return;
  }
  if(await revisiones.manejar(req,res,url,json))return;
  if(req.method==='GET'&&url.pathname==='/catalog'){json(res,200,{models:Object.entries(MODELS).map(([id,m])=>({id,label:m.label}))});return;}
  if(req.method==='GET'&&url.pathname.startsWith('/download/')){
    const [, ,jobId,name]=url.pathname.split('/');
    if(!NAME.test(jobId||'')||!NAME.test(name||'')){json(res,404,{error:'Descarga no encontrada.'});return;}
    const job=jobs.get(jobId),file=job?.get(name);
    if(!file||!fs.existsSync(file)){json(res,404,{error:'El STL ya no está disponible en esta sesión del servicio.'});return;}
    res.writeHead(200,{'Content-Type':'model/stl','Content-Disposition':`attachment; filename="${name}.stl"`});fs.createReadStream(file).pipe(res);return;
  }
  if(req.method!=='POST'||url.pathname!=='/export/stl'){json(res,404,{error:'Ruta no disponible.'});return;}
  if(!OPENSCAD){json(res,503,{error:'OpenSCAD CLI no disponible.'});return;}
  try{
    const body=await parseBody(req);if(!body||typeof body!=='object'||Array.isArray(body)||!Object.hasOwn(body,'id')||!Object.hasOwn(body,'parametros'))throw Error('Se requiere identificador y objeto de parámetros.');
    if(typeof body.id!=='string'||!Object.hasOwn(MODELS,body.id))throw Error('Modelo fuera del catálogo del Taller 3D.');
    const model=MODELS[body.id];if(!body.parametros||typeof body.parametros!=='object'||Array.isArray(body.parametros))throw Error('Parámetros inválidos.');
    const parts=model.build(body.parametros);if(!parts.length||parts.length>8)throw Error('Conjunto de piezas inválido.');
    fs.mkdirSync(OUTPUT,{recursive:true});
    const jobId=`${Date.now()}-${crypto.randomBytes(5).toString('hex')}`;
    const dir=path.join(OUTPUT,jobId);fs.mkdirSync(dir,{recursive:false});
    const artifacts=[];const job=new Map();
    for(let i=0;i<parts.length;i++){
      const part=parts[i],name=(part.name?`${body.id}-${part.name}`:body.id+(parts.length>1?`-pieza-${i+1}`:''));
      const source=part.contenido===undefined?resolveSource(part.source):path.join(dir,`${name}.scad`);
      if(part.contenido!==undefined)fs.writeFileSync(source,part.contenido,'utf8');
      const file=path.join(dir,`${name}.stl`),log=await runOpenSCAD(source,file,part.params||{}),bounds=stlBounds(file);
      job.set(name,file);artifacts.push({name,download:`http://127.0.0.1:${PORT}/download/${jobId}/${name}`,...bounds,log:log.slice(-1500)});
    }
    jobs.set(jobId,job);while(jobs.size>30)jobs.delete(jobs.keys().next().value);
    json(res,200,{id:body.id,label:model.label,jobId,artifacts,outputDirectory:path.relative(ROOT,dir).replaceAll(path.sep,'/')});
  }catch(error){json(res,400,{error:error.message||'No se pudo exportar la malla.'});}
});

server.listen(PORT,'127.0.0.1',()=>{
  console.log(`Taller OpenSCAD en http://127.0.0.1:${PORT}`);
  console.log(OPENSCAD?`CLI: ${OPENSCAD}`:'OpenSCAD no localizado: configura OPENSCAD_PATH.');
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
