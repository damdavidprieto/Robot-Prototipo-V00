/* Controles de taladros de P00-P. El editor principal conserva el estado geométrico. */
(function (root) {
  'use strict';

  const tamanosRosca = [
    ['personalizada','Personalizada',null,null],['M2 × 0,4','M2 × 0,4',2,.4],
    ['M2,5 × 0,45','M2,5 × 0,45',2.5,.45],['M3 × 0,5','M3 × 0,5',3,.5],
    ['M4 × 0,7','M4 × 0,7',4,.7],['M5 × 0,8','M5 × 0,8',5,.8],['M6 × 1','M6 × 1',6,1]
  ];

  function crear({contenedor,onChange}) {
    const metadatos=new WeakMap();
    function renumerar() {
      [...contenedor.children].forEach((fila,indice)=>{
        fila.setAttribute('aria-label','Taladro '+(indice+1));
        fila.querySelector('button').setAttribute('aria-label','Eliminar taladro '+(indice+1));
      });
    }

    function numero(fila,campo,texto,valor,{min=0,step='any',max}={}) {
      const label=document.createElement('label'),titulo=document.createElement('span'),input=document.createElement('input');
      titulo.textContent=texto;input.type='number';input.min=min;input.step=step;if(max!==undefined)input.max=max;
      input.value=Number.isFinite(valor)?valor:'';input.dataset.campo=campo;label.append(titulo,input);fila.append(label);
      return {label,input,titulo};
    }

    function agregar(h={x:30,y:30,diametro:5,tipo:'liso',paso:.5,holguraRadial:.15},{enfocar=false}={}) {
      const fila=document.createElement('div');fila.className='linea';fila.setAttribute('role','group');
      // Los campos editables se superponen al original; conservamos avellanados y datos no expuestos aquí.
      metadatos.set(fila,{...h});
      numero(fila,'x','X (mm)',h.x??30);numero(fila,'y','Y (mm)',h.y??30);
      const diametro=numero(fila,'diametro','Ø liso (mm)',h.diametro??5,{min:.1,step:.1});
      const modoLabel=document.createElement('label'),modoTitulo=document.createElement('span'),modo=document.createElement('select');
      modoTitulo.textContent='Tipo de agujero';
      [['liso','Pasante liso'],['piloto','Piloto para roscar después'],['roscado','Rosca impresa · experimental']].forEach(([valor,texto])=>{
        const opcion=document.createElement('option');opcion.value=valor;opcion.textContent=texto;modo.append(opcion);
      });
      modo.value=h.tipo||'liso';modo.dataset.campo='tipo';modoLabel.append(modoTitulo,modo);fila.append(modoLabel);
      const paso=numero(fila,'paso','Paso de rosca (mm)',h.paso??.5,{min:.4,step:.05});
      const holgura=numero(fila,'holguraRadial','Holgura radial (mm)',h.holguraRadial??.15,{min:0,max:1,step:.05});
      const roscaLabel=document.createElement('label'),roscaTitulo=document.createElement('span'),rosca=document.createElement('select');
      roscaTitulo.textContent='Tamaño métrico orientativo';
      tamanosRosca.forEach(([valor,texto])=>{const opcion=document.createElement('option');opcion.value=valor;opcion.textContent=texto;rosca.append(opcion);});
      roscaLabel.append(roscaTitulo,rosca);fila.append(roscaLabel);

      function sincronizarRosca() {
        const coincide=tamanosRosca.slice(1).find(([, ,diametroNominal,pasoNominal])=>
          Math.abs(diametro.input.valueAsNumber-diametroNominal)<1e-6&&Math.abs(paso.input.valueAsNumber-pasoNominal)<1e-6);
        rosca.value=coincide?coincide[0]:'personalizada';
      }
      function sincronizar() {
        const roscado=modo.value==='roscado';paso.label.hidden=!roscado;holgura.label.hidden=!roscado;roscaLabel.hidden=!roscado;
        diametro.titulo.textContent=roscado?'Ø nominal (mm)':modo.value==='piloto'?'Ø de piloto (mm)':'Ø liso (mm)';
        sincronizarRosca();
      }
      modo.addEventListener('change',()=>{sincronizar();onChange();});
      rosca.addEventListener('change',()=>{
        const seleccionado=tamanosRosca.find(([valor])=>valor===rosca.value);
        if(seleccionado?.[2]){diametro.input.value=seleccionado[2];paso.input.value=seleccionado[3];onChange();}
      });
      diametro.input.addEventListener('input',sincronizarRosca);paso.input.addEventListener('input',sincronizarRosca);sincronizar();

      const eliminar=document.createElement('button');eliminar.type='button';eliminar.textContent='Eliminar';
      eliminar.onclick=()=>{
        const vecina=fila.nextElementSibling||fila.previousElementSibling;
        fila.remove();renumerar();onChange();
        const destino=vecina?.querySelector('input')||contenedor.ownerDocument.getElementById('agregar');
        destino?.focus();
      };
      fila.append(eliminar);contenedor.append(fila);renumerar();
      if(enfocar)fila.querySelector('input').focus();
      return fila;
    }

    function leer() {
      return [...contenedor.children].map(fila=>({...metadatos.get(fila),...Object.fromEntries(
        [...fila.querySelectorAll('input[data-campo], select[data-campo]')]
          .map(campo=>[campo.dataset.campo,campo.type==='number'?campo.valueAsNumber:campo.value]))}));
    }

    function cargar(taladros) { contenedor.replaceChildren();taladros.forEach(taladro=>agregar(taladro)); }
    return Object.freeze({agregar,leer,cargar});
  }

  root.editorTaladrosP00P={crear};
})(typeof window!=='undefined'?window:globalThis);
