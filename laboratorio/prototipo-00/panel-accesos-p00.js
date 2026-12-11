(function(root) {
  'use strict';
  root.panelAccesosP00=function({caja,guardar,leer,comprobar}) {
    const $=id=>document.getElementById(id);
    const modelo=root.accesosP00, plano=$('plano-acceso'), lista=$('lista-accesos'), cara=$('cara-acceso');
    const aplicar=$('aplicar-acceso'), eliminar=$('quitar-acceso'), sugerir=$('acercar-acceso'), estado=$('estado-acceso');
    const campos=['x','y','ancho','alto','radio'];
    const opciones=$('propuestas-acceso'), activarTapa=$('crear-cubierta');
    let candidato, contexto, editado='';
    function opcion(el,value,label) {
      const o=document.createElement('option');o.value=value;o.textContent=label;el.append(o);
    }
    for(const [id,f] of Object.entries(modelo.caras))opcion(cara,id,f.nombre);
    function colocar(x,y) {
      $('acceso-x').value=Math.round(x*2)/2;
      $('acceso-y').value=Math.round(y*2)/2;
    }
    function valor(id) { return $('acceso-'+id).valueAsNumber; }
    function redibujar(conservarPropuestas=false) {
      if(conservarPropuestas!==true)opciones.replaceChildren();
      $('datos-cubierta').hidden=!activarTapa.checked;
      const f=modelo.caras[cara.value], ns='http://www.w3.org/2000/svg';
      const params=Object.fromEntries(campos.map(k=>[k,valor(k)]));
      const actual=leer();
      let siguiente=1;
      const ids=new Set(actual.map(a=>a.id));
      while(ids.has(String(siguiente)))siguiente++;
      const id=editado||String(siguiente);
      const acceso={...params,id,cara:cara.value};
      if(activarTapa.checked)acceso.tapa={margen:$('margen-cubierta').valueAsNumber,dividir:$('division-cubierta').value==='juntas'};
      candidato=[...actual.filter(a=>a.id!==id),acceso];
      const escena=caja(), resultado=comprobar(escena,candidato);
      contexto={escena,acceso};
      const visible=campos.every(k=>Number.isFinite(params[k]))&&params.ancho>0&&params.alto>0&&
        params.radio>=0&&params.radio<=Math.min(params.ancho,params.alto)/2;
      const formato=pts=>pts.map(([u,v])=>[u,f.alto-v].join(',')).join(' ');
      function dibujar(tipo,attrs) {
        const n=document.createElementNS(ns,tipo);
        for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
        plano.append(n);
        return n;
      }
      function poly(pts,attrs) {return dibujar('polygon',{points:formato(pts),...attrs});}
      plano.setAttribute('viewBox',`-6 -6 ${f.ancho+12} ${f.alto+12}`);
      plano.replaceChildren();
      for(const p of escena.modulos.filter(m=>modelo.enCara(m,cara.value))){
        const esquinas=[[0,0],[p.ancho,0],[p.ancho,p.fondo],[0,p.fondo]];
        poly(esquinas.map(pt=>modelo.local(f,modelo.mundo(p,pt))),{fill:'#446055',stroke:'#c2d4c8','stroke-width':.8});
      }
      for(const a of actual.filter(a=>a.cara===cara.value&&a.id!==id))
        poly(modelo.perfil(a),{fill:'#151d19',stroke:'#bfd5c5','stroke-width':1});
      if(visible) poly(modelo.perfil(acceso),{fill:resultado.errores.length?'#9b4827':'#86bc92',stroke:'#f1f5ea',
        'stroke-width':1,'stroke-dasharray':'3 2'});
      const tapas=resultado.cubiertas.tapas.get(id)||[];
      for(const pieza of tapas)poly(pieza.plano,{fill:'none',stroke:'#c2aaff','stroke-width':1});
      const bloqueos=new Set(resultado.conflictos.filter(o=>o.acceso===id).map(o=>o.id));
      for(const o of modelo.obstaculos(escena,cara.value)){
        const conflicto=bloqueos.has(o.id);
        const estilo={fill:conflicto?'#ffc474':'#b7ad79','fill-opacity':conflicto?.95:.65,stroke:conflicto?'#fff1c8':'#222c24',
          'stroke-width':conflicto?1.4:.8,'data-obstaculo':o.tipo,'data-conflicto':String(conflicto)};
        const marca=o.puntos?poly(o.puntos,estilo):
          dibujar('circle',{cx:o.centro[0],cy:f.alto-o.centro[1],r:o.radio,...estilo});
        const titulo=document.createElementNS(ns,'title');
        titulo.textContent=o.tipo+' de '+o.pieza;marca.append(titulo);
      }
      aplicar.disabled=resultado.errores.length>0;
      sugerir.hidden=!aplicar.disabled||!visible;
      estado.dataset.conflicto=String(aplicar.disabled);
      estado.textContent=aplicar.disabled?resultado.errores.join(' '):
        'Piezas que recibirán el recorte: '+resultado.afectados.get(id).join(', ')+'.'+(tapas.length?' Tapa: '+tapas.length+(tapas.length===1?' pieza.':' piezas.'):'');
      aplicar.textContent=editado?'Aplicar cambios':'Añadir acceso';
      eliminar.hidden=!editado;
    }
    function actualizarLista() {
      lista.replaceChildren();opcion(lista,'','Nuevo acceso');
      for(const a of leer())opcion(lista,a.id,'Acceso '+a.id+' · '+modelo.caras[a.cara].nombre);
      lista.value=editado;
    }
    function cargar() {
      const a=leer().find(a=>a.id===editado);
      activarTapa.checked=Boolean(a?.tapa);
      $('margen-cubierta').value=a?.tapa?.margen??5;
      $('division-cubierta').value=a?.tapa?.dividir===false?'cama':'juntas';
      if(a) {
        cara.value=a.cara;
        for(const k of campos)$('acceso-'+k).value=a[k];
      } else {
        const f=modelo.caras[cara.value];colocar(f.ancho/2,f.alto===90?70:f.alto/2);
      }
      redibujar();
    }
    lista.onchange=()=>{editado=lista.value;cargar();};
    cara.onchange=()=>{const f=modelo.caras[cara.value];colocar(f.ancho/2,f.alto===90?70:f.alto/2);redibujar();};
    for(const k of campos)$('acceso-'+k).addEventListener('input',redibujar);
    plano.addEventListener('click',e=>{
      const punto=plano.createSVGPoint();
      punto.x=e.clientX;punto.y=e.clientY;
      const inversa=plano.getScreenCTM()?.inverse();if(!inversa)return;
      const {x,y}=punto.matrixTransform(inversa);
      colocar(x,modelo.caras[cara.value].alto-y);redibujar();
    });
    for(const id of ['crear-cubierta','margen-cubierta','division-cubierta'])
      $(id).addEventListener('input',redibujar);
    $('proponer-accesos').onclick=()=>{
      const {escena,acceso}=contexto;
      const sitios=modelo.proponer(escena,leer(),acceso,valores=>!comprobar(escena,valores,true).errores.length);
      opciones.replaceChildren();
      for(const [i,sitio] of sitios.entries()){
        const boton=document.createElement('button');
        boton.type='button';
        boton.textContent='Opción '+(i+1)+' · '+sitio.piezas.length+(sitio.piezas.length===1?' placa':' placas');
        boton.title='Centro '+sitio.x+' × '+sitio.y+' mm';
        boton.setAttribute('aria-pressed','false');
        boton.onclick=()=>{
          $('acceso-x').value=sitio.x;$('acceso-y').value=sitio.y;
          for(const b of opciones.children)b.setAttribute('aria-pressed',String(b===boton));
          redibujar(true);
        };
        opciones.append(boton);
      }
      if(!sitios.length)estado.textContent='No hay ubicaciones propuestas con estas cotas. Ajusta el tamaño o prueba otra cara.';
      else opciones.firstElementChild.click();
    };
    sugerir.onclick=()=>{
      const {escena,acceso}=contexto;
      const propuesta=modelo.sugerir(escena,leer(),acceso,({x,y})=>
        !comprobar(escena,[...leer().filter(a=>a.id!==acceso.id),{...acceso,x,y}],true).errores.length);
      if(!propuesta){
        estado.textContent='No hay posición cercana para estas cotas. Prueba a ajustar el tamaño o elegir otra cara.';
        return;
      }
      $('acceso-x').value=propuesta.x;$('acceso-y').value=propuesta.y;
      redibujar();
      estado.textContent='Posición libre. '+estado.textContent;
      aplicar.focus();
    };
    aplicar.onclick=()=>{
      if(!guardar(candidato))return;
      editado=candidato.at(-1).id;
      actualizarLista();redibujar();
      const piezas=contexto.acceso.tapa?comprobar(caja(),leer()).cubiertas.tapas.get(editado).length:0;
      estado.textContent='Acceso '+editado+' aplicado'+(piezas?' con tapa de '+piezas+(piezas===1?' pieza':' piezas'):'')+
        '. Guarda la configuración para recuperarlo después.';
    };
    eliminar.onclick=()=>{
      const anterior=editado;
      if(!guardar(leer().filter(a=>a.id!==anterior)))return;
      editado='';actualizarLista();cargar();
      estado.textContent='Acceso '+anterior+' eliminado.';
      lista.focus();
    };
    cara.value='trasera';actualizarLista();cargar();
    function abrir({cara:destino,centro,acceso}) {
      $('panel-accesos').open=true;
      editado=acceso??'';
      if(destino)cara.value=destino;
      actualizarLista();
      cargar();
      if(centro){colocar(...centro);redibujar();}
      if(acceso)lista.focus();
      else $('acceso-x').focus();
    }
    return {redibujar,abrir};
  };
})(window);
