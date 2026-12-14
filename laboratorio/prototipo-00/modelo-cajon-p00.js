/* P00-CAJON: nucleo geometrico compartido del cajon bajo escritorio. mm. */
(function (root) {
  'use strict';
  const LIMITES = { ancho: [80, 246], fondo: [80, 246], alto: [30, 256], grosor: [2, 12], pestaña: [0, 60] };
  function validar(p) {
    if (!p || typeof p !== 'object') return ['Falta el diseño del cajón.'];
    const errores = [];
    for (const clave of ['ancho', 'fondo', 'alto', 'grosor', 'pestaña']) {
      const [min, max] = LIMITES[clave];
      if (!Number.isFinite(p[clave]) || p[clave] < min || p[clave] > max)
        errores.push(`${clave}: debe estar entre ${min} y ${max} mm.`);
    }
    if (p.grosor * 2 >= p.ancho) errores.push('El grosor deja menos de una pared útil por lado.');
    if (p.grosor * 2 >= p.fondo) errores.push('El grosor deja menos de una pared útil por fondo.');
    if (p.pestaña > p.ancho / 2) errores.push('Las pestañas no deben superar la mitad del ancho.');
    if (p.taladros !== undefined && !Array.isArray(p.taladros)) errores.push('Lista de agujeros no válida.');
    if (p.taladros && p.taladros.some(h => !h || ![h.x,h.y,h.diametro].every(Number.isFinite) || h.diametro <= 0))
      errores.push('Agujero con posición o diámetro no válidos.');
    if (p.taladros) for (const h of p.taladros) {
      if (h.x - h.diametro/2 <= 0 || h.x + h.diametro/2 >= p.ancho ||
          h.y - h.diametro/2 <= 0 || h.y + h.diametro/2 >= p.fondo)
        errores.push('Un agujero sale del cajón o toca el borde.');
    }
    return errores;
  }
  function scad(p) {
    const errores = validar(p);
    if (errores.length) throw Error(errores.join(' '));
    const g = p.grosor;
    const pestaña = p.pestaña;
    const agujero = p.orejaTaladro ? p.orejaTaladro : 5;
    const xHueco = pestaña > 0 ? -pestaña : 0;
    const taladrosCajon=(p.taladros||[]).map(h=>`\n  translate([${h.x},${h.y},-1]) cylinder(h=${p.alto+2},d=${h.diametro});`).join('');
    const pestañas = pestaña > 0
      ? `union(){\n  translate([${xHueco},${p.fondo - g},${p.alto - g - 8}]) cube([${pestaña},${g},${g + 8}]);\n  translate([${p.ancho},${p.fondo - g},${p.alto - g - 8}]) cube([${pestaña},${g},${g + 8}]);\n}`
      : '';
    const taladros = pestaña > 0
      ? `\n  translate([${xHueco + pestaña / 2},${p.fondo - g - 1},${p.alto - 4}]) rotate([-90,0,0]) cylinder(h=${g + 2},d=${agujero});\n  translate([${p.ancho + pestaña / 2},${p.fondo - g - 1},${p.alto - 4}]) rotate([-90,0,0]) cylinder(h=${g + 2},d=${agujero});`
      : '';
    return `// P00-CAJON · cajon monolitico bajo escritorio. mm.\n// Sin validar fisicamente ni ensayar carga, correderas o fijacion.\n$fn=48;\ndifference(){\n  union(){\n    cube([${p.ancho},${p.fondo},${g}]);\n    translate([0,0,${g}]) cube([${g},${p.fondo},${p.alto-g}]);\n    translate([${p.ancho-g},0,${g}]) cube([${g},${p.fondo},${p.alto-g}]);\n    translate([0,${p.fondo-g},${g}]) cube([${p.ancho},${g},${p.alto-g}]);\n    translate([0,0,${g}]) cube([${p.ancho},${g},${p.alto-g}]);\n    ${pestañas}\n      }${taladros}${taladrosCajon}\n}\n`;
  }
  function envolvente(p) {
    const ancho = p.ancho + (p.pestaña > 0 ? p.pestaña * 2 : 0);
    const fondo = p.fondo;
    const alto = p.alto;
    return { ancho, fondo, alto, cabe: ancho <= 246 && fondo <= 246 && alto <= 256 };
  }
  const api = Object.freeze({ validar, scad, envolvente });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.modeloCajonP00 = api;
})(typeof window !== 'undefined' ? window : globalThis);
