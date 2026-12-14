'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const modelo=require('../modelo-p00-p.js');
const bisagra=require('../bisagra-integrada-p00.js');
const openscad=process.env.OPENSCAD_PATH;
const THREE=process.env.THREE_CJS?require(process.env.THREE_CJS):null;

const placa=()=>({ancho:120,fondo:80,espesor:5,taladros:[],encajes:{},resaltes:[]});

test('valida centros, roles y convivencia con bisagras desmontables',()=>{
  const b={lado:'inferior',rol:'positivo',centro:60};
  assert.deepEqual(modelo.validar({...placa(),bisagrasIntegradas:[b]}),[]);
  assert.deepEqual(modelo.validar({...placa(),bisagrasIntegradas:[{...b,centro:10.75}]}),[]);
  assert.deepEqual(modelo.validar({...placa(),bisagrasIntegradas:[{...b,centro:109.25}]}),[]);
  assert.deepEqual(modelo.validar({...placa(),bisagrasIntegradas:[{...b,rol:'negativo',centro:3.75}]}),[]);
  assert.deepEqual(modelo.validar({...placa(),bisagrasIntegradas:[{...b,rol:'negativo',centro:76.25}]}),[]);
  assert.ok(modelo.validar({...placa(),bisagrasIntegradas:[{...b,centro:10}]}).some(e=>/Bisagra integrada inferior/.test(e)));
  assert.ok(modelo.validar({...placa(),bisagrasIntegradas:[{...b,centro:109.5}]}).some(e=>/Bisagra integrada inferior/.test(e)));
  assert.ok(modelo.validar({...placa(),bisagrasIntegradas:[{...b,rol:'otro'}]}).some(e=>/Configuración de bisagra integrada/.test(e)));
  assert.ok(modelo.validar({...placa(),bisagrasIntegradas:[b],montajesBisagra:[{lado:'inferior',rol:'base',centro:60,version:'exterior'}]}).some(e=>/no ambos/.test(e)));
});

test('posiciona la bisagra integrada en cada lado y aumenta la envolvente',()=>{
  const configs=['inferior','derecho','superior','izquierdo'].map(lado=>({
    lado,rol:'positivo',centro:lado==='inferior'||lado==='superior'?60:40
  }));
  const p={...placa(),bisagrasIntegradas:configs};
  assert.deepEqual(modelo.validar(p),[]);
  assert.deepEqual(bisagra.lados,['inferior','derecho','superior','izquierdo']);
  assert.deepEqual(unionesLimites(p),[132,92,7]);
});

function unionesLimites(p){return require('../uniones-p00-p.js').limites(p);}

test('el SCAD diferencia la horquilla positiva y el nudillo negativo con pasos de pasador',()=>{
  const positiva=bisagra.scad({lado:'inferior',rol:'positivo',centro:60},5,120,80);
  const negativa=bisagra.scad({lado:'inferior',rol:'negativo',centro:60},5,120,80);
  assert.equal((positiva.solido.match(/cylinder\(h=/g)||[]).length,2);
  assert.equal((negativa.solido.match(/cylinder\(h=/g)||[]).length,1);
  assert.equal(positiva.cortadores.length,2);
  assert.equal(negativa.cortadores.length,1);
  for(const lado of bisagra.lados)assert.match(bisagra.scad({lado,rol:'positivo',centro:lado==='inferior'||lado==='superior'?60:40},5,120,80).solido,/rotate/);
});

test('el visor coloca nudillos y puentes en los cuatro bordes',{skip:!THREE&&'Definir THREE_CJS con Three.js r128'},()=>{
  const configs=['inferior','derecho','superior','izquierdo'].map(lado=>({
    lado,rol:lado==='inferior'||lado==='superior'?'positivo':'negativo',
    centro:lado==='inferior'||lado==='superior'?60:40
  }));
  const grupo=bisagra.mallas(configs,120,80,5,THREE,new THREE.MeshStandardMaterial());
  const caja=new THREE.Box3().setFromObject(grupo);
  assert.equal(grupo.children.length,4);
  const positivos=grupo.children[0].children;
  assert.equal(positivos[0].position.x,49.25);
  assert.equal(positivos[1].position.x,52);
  assert.equal(positivos[2].position.x,65.25);
  assert.equal(positivos[3].position.x,68);
  [caja.min.x,caja.min.y,caja.min.z,caja.max.x,caja.max.y,caja.max.z]
    .forEach((valor,i)=>assert.ok(Math.abs(valor-[-6,-6,-1,126,86,6][i])<1e-8));
  const alinear=bisagra.mallas([{lado:'derecho',rol:'positivo',centro:69.25}],120,80,5,THREE,new THREE.MeshStandardMaterial());
  assert.equal(new THREE.Box3().setFromObject(alinear).max.y,80);
  grupo.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
  alinear.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
});

test('OpenSCAD produce una malla cerrada con bisagras integradas en los cuatro bordes',{skip:!openscad&&'Definir OPENSCAD_PATH'},()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'p00-integrada-')),scad=path.join(dir,'placa.scad'),stl=path.join(dir,'placa.stl');
  const p={...placa(),bisagrasIntegradas:[
    {lado:'inferior',rol:'positivo',centro:60},{lado:'derecho',rol:'negativo',centro:40},
    {lado:'superior',rol:'positivo',centro:60},{lado:'izquierdo',rol:'negativo',centro:40}
  ]};
  try{
    function render(source,args=[],nombre='placa'){
      const destino=path.join(dir,`${nombre}.stl`);
      execFileSync(openscad,['-o',destino,...args,source],{stdio:'pipe',timeout:120000});
      const data=fs.readFileSync(destino),vertices=[];
      if(data.length>=84&&84+data.readUInt32LE(80)*50===data.length){
        for(let i=84;i<data.length;i+=50)for(let j=0;j<3;j++)vertices.push([0,1,2].map(k=>data.readFloatLE(i+12+j*12+k*4)));
      }else for(const match of data.toString('utf8').matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g))vertices.push(match.slice(1).map(Number));
      assert.ok(vertices.length>0&&vertices.length%3===0,'OpenSCAD debe generar un STL válido');
      const edges=new Map();
      for(let i=0;i<vertices.length;i+=3)for(let j=0;j<3;j++){
        const a=vertices[i+j].join(','),b=vertices[i+(j+1)%3].join(','),key=a<b?`${a}/${b}`:`${b}/${a}`;
        edges.set(key,(edges.get(key)||0)+1);
      }
      assert.ok([...edges.values()].every(n=>n===2),'STL debe ser una malla cerrada');
      const bounds=[0,1,2].map(axis=>Math.max(...vertices.map(v=>v[axis]))-Math.min(...vertices.map(v=>v[axis])));
      fs.unlinkSync(destino);
      return bounds;
    }
    fs.writeFileSync(scad,modelo.scad(p));
    assert.deepEqual(render(scad).map(n=>Math.round(n*1e5)/1e5),[132,92,7]);
    const reforzada={...placa(),encajes:{superior:'lengueta'},refuerzoInteriorEncajes:true,
      fijacionVerticalEncajes:true,bisagrasIntegradas:[p.bisagrasIntegradas[0]]};
    fs.writeFileSync(scad,modelo.scad(reforzada));
    render(scad,[],'reforzada');
    const codigo=fs.readFileSync(path.join(__dirname,'..','openscad-local-server.cjs'),'utf8');
    const inicio=codigo.indexOf('function finite('),fin=codigo.indexOf('\nfunction findOpenSCAD()',inicio);
    const construir=vm.runInNewContext(codigo.slice(inicio,fin)+'\nMODELS["placa-p00-p"].build');
    const params=construir(p)[0].params,args=Object.entries(params).flatMap(([k,v])=>['-D',`${k}=${JSON.stringify(v)}`]);
    assert.deepEqual(render(path.join(__dirname,'..','p00-p-canonico.scad'),args,'canonico').map(n=>Math.round(n*1e5)/1e5),[132,92,7]);
  }finally{
    if(fs.existsSync(stl))fs.unlinkSync(stl);
    if(fs.existsSync(scad))fs.unlinkSync(scad);
    fs.rmdirSync(dir);
  }
});
