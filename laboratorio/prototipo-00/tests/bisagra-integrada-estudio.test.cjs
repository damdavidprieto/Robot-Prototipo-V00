'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');

const openscad=process.env.OPENSCAD_PATH;
const fuente=path.join(__dirname,'..','p00-p-bisagra-integrada-estudio.scad');

test('las placas de estudio cierran y no interfieren en las posiciones principales', {skip:!openscad&&'Definir OPENSCAD_PATH'},()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'p00-bisagra-estudio-'));
  const salida=path.join(dir,'pieza.stl');
  function render(params) {
    if(fs.existsSync(salida))fs.unlinkSync(salida);
    return spawnSync(openscad,['-o',salida,...params.flatMap(p=>['-D',p]),fuente],{encoding:'utf8',timeout:120000});
  }
  try{
    for(const pieza of ['horquilla','nudillo']){
      const resultado=render([`pieza="${pieza}"`]);
      assert.equal(resultado.status,0,resultado.stderr);
      const texto=fs.readFileSync(salida,'utf8');
      const vertices=[...texto.matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].map(m=>m.slice(1).join(' '));
      assert.ok(vertices.length && vertices.length%3===0);
      const aristas=new Map();
      for(let i=0;i<vertices.length;i+=3)for(let j=0;j<3;j++){
        const extremos=[vertices[i+j],vertices[i+(j+1)%3]].sort(),clave=extremos.join('|');
        aristas.set(clave,(aristas.get(clave)||0)+1);
      }
      assert.ok([...aristas.values()].every(n=>n===2),`${pieza}: malla no cerrada`);
    }
    for(const angulo of [0,45,90]){
      const resultado=render(['comprobar_colision=true',`angulo=${angulo}`]);
      assert.ok(!fs.existsSync(salida) && /empty/i.test(resultado.stderr),`${angulo}°: ${resultado.stderr}`);
    }
    const invalida=render(['espesor=6']);
    assert.match(invalida.stderr,/placa de 5 mm/);
  }finally{
    if(fs.existsSync(salida))fs.unlinkSync(salida);
    fs.rmdirSync(dir);
  }
});
