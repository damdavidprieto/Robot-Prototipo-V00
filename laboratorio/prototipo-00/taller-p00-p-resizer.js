(() => {
  'use strict';
  const iniciar=()=>{
    const vista=document.getElementById('vista');
    if(!vista)return;
    document.querySelectorAll('[data-resize-vista]').forEach(button=>button.addEventListener('click',()=>{
      const axis=button.dataset.resizeVista,step=Number(button.dataset.step);
      if(!['height','width'].includes(axis)||![-1,1].includes(step))return;
      const rect=vista.getBoundingClientRect();
      if(axis==='height'){
        const max=Math.min(window.innerHeight*.8,900),min=Math.min(240,max),next=Math.max(min,Math.min(max,rect.height+step*80));
        vista.style.height=`${next}px`;
      }else{
        const contenedor=vista.parentElement;
        const max=Math.max(0,Math.min(window.innerWidth-32,contenedor?.clientWidth||window.innerWidth));
        const min=Math.min(320,max),next=Math.max(min,Math.min(max,rect.width+step*80));
        vista.style.width=`${next}px`;
      }
    }));
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar();
})();
