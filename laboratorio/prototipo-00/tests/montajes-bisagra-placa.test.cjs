'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const os=require('node:os');
const {execFileSync}=require('node:child_process');
const modelo=require('../modelo-p00-p.js');
const uniones=require('../uniones-p00-p.js');
const THREE=process.env.THREE_CJS?require(process.env.THREE_CJS):null;
const openscad=process.env.OPENSCAD_PATH;

const placa=()=>({ancho:120,fondo:80,espesor:5,taladros:[],encajes:{},resaltes:[]});
const montajes=(version,rol)=>['inferior','derecho','superior','izquierdo'].map(lado=>({
  lado,rol,version,centro:lado==='inferior'||lado==='superior'?60:40
}));
function conMontajes(m){
  const p={...placa(),montajesBisagra:m,resaltesBisagra:[],recortesBisagra:[]};
  for(const b of m){
    const asiento=modelo.asientoBisagra(p,b);
    p.resaltesBisagra.push(...asiento.resaltes);
    if(asiento.recorte)p.recortesBisagra.push(asiento.recorte);
  }
  return p;
}

test('sitúa los resaltes de B02 en los cuatro bordes con el centro local indicado',()=>{
  const p=placa(), configs=montajes('interior','base');
  const esperados=[[[53.5,8],[66.5,8]],[[112,33.5],[112,46.5]],
    [[66.5,72],[53.5,72]],[[8,46.5],[8,33.5]]];
  configs.forEach((b,i)=>assert.deepEqual(modelo.asientoBisagra(p,b).resaltes.map(r=>[r.x,r.y]),esperados[i]));
});

test('mantiene válido el montaje anterior y valida cada borde nuevo',()=>{
  assert.deepEqual(modelo.validar({...placa(),montajeBisagra:{rol:'base',centro:60,version:'interior'}}),[]);
  const p=conMontajes(montajes('interior','base'));
  assert.deepEqual(modelo.validar(p),[]);
  assert.ok(modelo.validar({...p,montajesBisagra:[{lado:'derecho',rol:'base',centro:75,version:'interior'}]}).some(e=>/Bisagra derecho/.test(e)));
  assert.ok(modelo.validar({...p,montajesBisagra:[p.montajesBisagra[0],p.montajesBisagra[0]]}).some(e=>/Montajes de bisagra/.test(e)));
  assert.ok(modelo.validar({...p,montajesBisagra:[p.montajesBisagra[0],{...p.montajesBisagra[1],version:'exterior'}]}).some(e=>/Montajes de bisagra/.test(e)));
});

test('el editor conserva centros al cargar y convierte la revisión anterior al borde inferior',()=>{
  const codigo=fs.readFileSync(path.join(__dirname,'..','taller-p00-p.js'),'utf8');
  const inicio=codigo.indexOf('  function leer(){'),fin=codigo.indexOf('  function croquis(',inicio);
  assert.ok(inicio>=0&&fin>inicio);
  const nodos={},$=id=>nodos[id]??=({
    value:'',checked:false,get valueAsNumber(){return this.value===''?NaN:Number(this.value);}
  });
  const ctx={structuredClone,uniones,model:modelo,campos:['ancho','fondo','espesor'],lados:Object.keys(uniones.lados),
    $,editorTaladros:{leer:()=>[],cargar:()=>{}},cama:{filamentosPropuestos:[]},filamentoPieza:null,
    datosConservados:{},resaltes:[],actualizar(){},window:{dispatchEvent(){}},Event:class{}};
  vm.runInNewContext(codigo.slice(inicio,fin),ctx);
  ctx.cargar({...placa(),montajeBisagra:{rol:'base',centro:60,version:'interior'}});
  assert.equal($('rol-bisagra-inferior').value,'base');
  assert.deepEqual(JSON.parse(JSON.stringify(ctx.leer().montajesBisagra)),[{lado:'inferior',rol:'base',centro:60,version:'interior'}]);
  const p=conMontajes(montajes('interior','base'));
  ctx.cargar(p);
  assert.deepEqual(JSON.parse(JSON.stringify(ctx.leer().montajesBisagra)),p.montajesBisagra);
  assert.deepEqual(JSON.parse(JSON.stringify(ctx.leer().resaltesBisagra)),p.resaltesBisagra);
  const integrada={lado:'superior',rol:'negativo',centro:60};
  ctx.cargar({...placa(),bisagrasIntegradas:[integrada]});
  assert.equal($('rol-bisagra-superior').value,'negativo');
  assert.deepEqual(JSON.parse(JSON.stringify(ctx.leer().bisagrasIntegradas)),[integrada]);
});

test('los asientos en todos los bordes producen mallas cerradas', {skip:!THREE&&'Definir THREE_CJS con Three.js r128'},()=>{
  for(const version of ['interior','exterior'])for(const rol of ['base','lateral']){
    const configuraciones=montajes(version,rol);
    for(const lote of [...configuraciones.map(b=>[b]),configuraciones]){
      const p=conMontajes(lote);
      assert.deepEqual(modelo.validar(p),[]);
      const g=uniones.malla(p,THREE);
      try{assert.doesNotThrow(()=>uniones.stl(g),`${version} ${rol} ${lote.map(b=>b.lado)}`);}finally{g.dispose();}
    }
  }
  const p={...conMontajes([{lado:'inferior',rol:'base',version:'interior',centro:60}]),
    encajes:{superior:'lengueta'},refuerzoInteriorEncajes:true,fijacionVerticalEncajes:true,holguraEncajeMm:0};
  assert.deepEqual(modelo.validar(p),[]);
  const g=uniones.malla(p,THREE);
  try{assert.doesNotThrow(()=>uniones.stl(g));}finally{g.dispose();}
});

test('OpenSCAD conserva los asientos de los cuatro bordes', {skip:!openscad&&'Definir OPENSCAD_PATH'},()=>{
  const codigo=fs.readFileSync(path.join(__dirname,'..','openscad-local-server.cjs'),'utf8');
  const inicio=codigo.indexOf('function finite('),fin=codigo.indexOf('\nfunction findOpenSCAD()',inicio);
  assert.ok(inicio>=0&&fin>inicio);
  const construir=vm.runInNewContext(codigo.slice(inicio,fin)+'\nMODELS["placa-p00-p"].build');
  const carpeta=fs.mkdtempSync(path.join(os.tmpdir(),'p00-bisagras-')),salida=path.join(carpeta,'placa.stl'),fuente=path.join(carpeta,'placa.scad');
  function volumenStl(data){
    let suma=0;
    const add=(a,b,c)=>{suma+=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]);};
    if(data.length>=84&&84+data.readUInt32LE(80)*50===data.length){
      for(let i=84;i<data.length;i+=50)add(...[0,1,2].map(j=>[0,1,2].map(k=>data.readFloatLE(i+12+j*12+k*4))));
    }else{
      const v=[...data.toString('utf8').matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].map(m=>m.slice(1).map(Number));
      assert.ok(v.length&&v.length%3===0);
      for(let i=0;i<v.length;i+=3)add(v[i],v[i+1],v[i+2]);
    }
    return Math.abs(suma/6);
  }
  try{
    for(const rol of ['base','lateral']){
      const p=conMontajes(montajes('interior',rol)),params=construir(p)[0].params;
      const args=Object.entries(params).flatMap(([k,v])=>['-D',`${k}=${JSON.stringify(v)}`]);
      execFileSync(openscad,['-o',salida,...args,path.join(__dirname,'..','p00-p-canonico.scad')],{stdio:'pipe',timeout:120000});
      const canonico=volumenStl(fs.readFileSync(salida));
      fs.writeFileSync(fuente,uniones.scad(p));
      execFileSync(openscad,['-o',salida,fuente],{stdio:'pipe',timeout:120000});
      assert.ok(Math.abs(canonico-volumenStl(fs.readFileSync(salida)))<3,rol);
    }
  }finally{
    if(fs.existsSync(salida))fs.unlinkSync(salida);
    if(fs.existsSync(fuente))fs.unlinkSync(fuente);
    fs.rmdirSync(carpeta);
  }
});
