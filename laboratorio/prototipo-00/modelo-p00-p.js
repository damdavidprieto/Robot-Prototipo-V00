/* P00-P: núcleo geométrico inicial, mm. No representa todavía uniones ni genera STL. */
(function (root) {
  'use strict';
  const uniones = typeof module !== 'undefined' && module.exports ? require('./uniones-p00-p.js') : root.unionesP00P;
  function asientoBisagra(p, montaje) {
    const modelos=typeof module!=='undefined'&&module.exports
      ? {interior:require('./bisagra-interior-p00.js'),exterior:require('./bisagra-p00.js')}
      : {interior:root.bisagraInteriorP00,exterior:root.bisagraP00};
    const bisagra=modelos[montaje.version];
    if(!bisagra||!Object.hasOwn(uniones.lados,montaje.lado)||!['base','lateral'].includes(montaje.rol)||!Number.isFinite(montaje.centro))
      throw Error('Configuración de bisagra no válida.');
    const punto={
      inferior:(x,y)=>[x,y], derecho:(x,y)=>[p.ancho-y,x],
      superior:(x,y)=>[p.ancho-x,p.fondo-y], izquierdo:(x,y)=>[y,p.fondo-x]
    }[montaje.lado];
    const asiento=bisagra.asiento(montaje.rol,montaje.centro);
    return {
      resaltes:asiento.resaltes.map(b=>{const [x,y]=punto(b.x,b.y);return {...b,x,y};}),
      recorte:asiento.recorte?.map(([x,y])=>punto(x,y))
    };
  }
  function validar(p) {
    const errores = [];
    if (!p || typeof p !== 'object' || Array.isArray(p)) return ['Falta el diseño.'];
    for (const k of ['ancho', 'fondo', 'espesor']) {
      if (!Number.isFinite(p[k]) || p[k] <= 0 || p[k] > 3000) errores.push(k + ': debe ser mayor que 0 y no superar 3000 mm.');
    }
    if (!Array.isArray(p.taladros)) return errores.concat('Lista de taladros no válida.');
    // No generar perfiles a partir de dimensiones importadas fuera de rango.
    if (errores.length) return errores;
    p.taladros.forEach((h, i) => {
      if (!h || ![h.x, h.y, h.diametro].every(Number.isFinite) || h.diametro <= 0) {
        errores.push('Taladro ' + (i + 1) + ': coordenadas o diámetro no válidos.'); return;
      }
      const diametro=uniones.diametroReserva(h);
      if (h.x - diametro / 2 <= 0 || h.x + diametro / 2 >= p.ancho || h.y - diametro / 2 <= 0 || h.y + diametro / 2 >= p.fondo)
        errores.push('Taladro ' + (i + 1) + ': sale de la placa o toca el borde.');
      for (let j = 0; j < i; j++) {
        const a = p.taladros[j];
        if (a && [a.x, a.y, a.diametro].every(Number.isFinite) && Math.hypot(a.x - h.x, a.y - h.y) <= (uniones.diametroReserva(a) + diametro) / 2)
          errores.push('Taladros ' + (j + 1) + ' y ' + (i + 1) + ': se tocan o se solapan.');
      }
    });
    return errores.concat(uniones.errores(p));
  }
  function convertirAnterior(p) {
    if (!p || !['ancho','alto','espesor','diametro','pasoX','pasoY'].every(k => Number.isFinite(p[k]))) throw new Error('Versión anterior inválida.');
    const taladros = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) taladros.push({ x: (p.ancho + sx * p.pasoX) / 2, y: (p.alto + sy * p.pasoY) / 2, diametro: p.diametro });
    const salida = { ancho: p.ancho, fondo: p.alto, espesor: p.espesor, taladros };
    if (validar(salida).length) throw new Error('La geometría anterior requiere revisión.');
    return salida;
  }
  function scad(p) {
    const fallos = validar(p); if (fallos.length) throw new Error(fallos.join(' '));
    if (uniones.perfiles(p).length || uniones.resaltesDe(p).length || p.recortesBisagra?.length || p.recortes?.length ||
        p.bisagrasIntegradas?.length || p.taladros.some(h=>h.tipo==='roscado'||h.avellanado)) return uniones.scad(p);
    return '// P00-P: mm, estudio geométrico; sin uniones ni tornillos.\n$fn=96;\ndifference() {\n  cube([' + [p.ancho,p.fondo,p.espesor].join(', ') + ']);\n' + p.taladros.map(h => '  translate([' + [h.x,h.y,-1].join(', ') + ']) cylinder(h=' + (p.espesor + 2) + ', d=' + h.diametro + ');').join('\n') + '\n}\n';
  }
  const api = { validar, convertirAnterior, scad, asientoBisagra };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.modeloP00P = api;
})(typeof window !== 'undefined' ? window : globalThis);
