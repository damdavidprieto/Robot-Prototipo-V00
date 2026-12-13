(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const resultado = $('resultado-resaltes'), dibujo = $('croquis-resaltes');
  function placa() {
    return window.fabricacionTaller.leer();
  }
  // Solo reescribe el aviso si cambia: una región viva repetida se anunciaría en cada pulsación.
  const AVISO = 'Parámetros modificados: vuelve a proponer las posiciones.';
  const resumen = t => window.bloquesTaller?.resumen('estudio-resaltes', t);
  resumen('Sin propuesta');
  function limpiar() { if (resultado.textContent !== AVISO) { resultado.textContent = AVISO; resumen('Sin propuesta'); } dibujo.replaceChildren(); }
  $('form').addEventListener('input', limpiar);
  window.addEventListener('taller-editor-actualizado', limpiar);
  $('form').addEventListener('click', e => { if (e.target.closest('button')) limpiar(); });
  $('versiones').addEventListener('click', limpiar);
  $('legado').addEventListener('click', limpiar);
  $('importar').addEventListener('change', limpiar);
  new MutationObserver(limpiar).observe($('taladros'), {childList:true});
  $('borde-resaltes').addEventListener('change', limpiar);
  $('diametro-resalte').addEventListener('input', limpiar);
  $('proponer-resaltes').addEventListener('click', () => {
    dibujo.replaceChildren();
    const p = placa(), d = $('diametro-resalte').valueAsNumber, borde = $('borde-resaltes').value;
    const errores = window.modeloP00P.validar(p);
    if (errores.length || !Number.isFinite(d) || d <= 0) {
      resultado.textContent = 'Corrige la placa y el diámetro antes de proponer posiciones.'; resumen('Sin propuesta'); return;
    }
    const horizontal = borde === 'inferior' || borde === 'superior';
    const largo = horizontal ? p.ancho : p.fondo;
    const fijo = borde === 'inferior' || borde === 'izquierdo' ? 25 : (horizontal ? p.fondo : p.ancho) - 25;
    const puntos = [largo / 2 - 10, largo / 2 + 10].map(v => horizontal ? {x:v,y:fijo} : {x:fijo,y:v});
    const r = d / 2;
    const fuera = puntos.some(q => q.x-r <= 0 || q.x+r >= p.ancho || q.y-r <= 0 || q.y+r >= p.fondo);
    const existentes = window.unionesP00P.resaltesDe(p);
    const solape = d >= 20 || puntos.some(q =>
      p.taladros.some(h => Math.hypot(q.x-h.x,q.y-h.y) <= r+window.unionesP00P.diametroReserva(h)/2) ||
      existentes.some(b => Math.hypot(q.x-b.x,q.y-b.y) <= r+b.d/2));
    if (fuera || solape) {
      resultado.textContent = 'No cabe esta propuesta: el resalte toca un borde, otro resalte o un taladro existente. Cambia las medidas, el borde o el diámetro.'; resumen('No cabe la propuesta'); return;
    }
    resultado.textContent = `Propuesta: ${puntos.map((q,i) => `${i+1}: X ${q.x} · Y ${q.y} mm`).join('; ')}. Ø exterior ${d} mm; patrón nominal de P00-E, pendiente de comprobar.`;
    resumen('2 posiciones propuestas · borde ' + borde);
    const ns='http://www.w3.org/2000/svg', escala=Math.min(300/p.ancho,200/p.fondo), x=(360-p.ancho*escala)/2, y=20;
    function el(nombre,attrs) { const n=document.createElementNS(ns,nombre); Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v)); dibujo.append(n); }
    el('rect',{x,y,width:p.ancho*escala,height:p.fondo*escala,fill:'#c6deea',stroke:'#324659'});
    for (const h of p.taladros) el('circle',{cx:x+h.x*escala,cy:y+(p.fondo-h.y)*escala,r:window.unionesP00P.diametroEnvolvente(h)*escala/2,fill:'#182334'});
    for (const b of existentes) el('circle',{cx:x+b.x*escala,cy:y+(p.fondo-b.y)*escala,r:b.d*escala/2,fill:'none',stroke:'#324659'});
    for (const q of puntos) el('circle',{cx:x+q.x*escala,cy:y+(p.fondo-q.y)*escala,r:r*escala,fill:'#d9a25f',stroke:'#57351a','stroke-width':2});
  });
})();
