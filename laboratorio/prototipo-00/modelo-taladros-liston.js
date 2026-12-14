(function (root) {
  'use strict';
  const diametroCabeza = d => ({ 3.4: 6.5, 4.5: 8.5, 5.5: 10.5 })[d];
  const exterior = h => h.avellanado ? diametroCabeza(h.d) : h.d;
  const transversal = (h, p) => h.v ?? (h.cara === 'superior' ? p.ancho : p.alto) / 2;
  function validar(p, lista) {
    if (lista.length > 128) return 'El listón admite como máximo 128 taladros.';
    for (let i = 0; i < lista.length; i++) {
      const h = lista[i], r = exterior(h) / 2, lado = h.cara === 'superior' ? p.ancho : p.alto, v = transversal(h, p);
      if (!['superior', 'lateral'].includes(h.cara) || !Number.isFinite(h.x) || !Number.isFinite(v) || ![3.4, 4.5, 5.5].includes(h.d))
        return `El taladro ${i + 1} tiene parámetros inválidos.`;
      if (h.x - r < 2 || h.x + r > p.largo - 2 || v - r < 2 || v + r > lado - 2)
        return `El taladro ${i + 1} no deja 2 mm de margen en la cara o en el extremo.`;
      for (let j = 0; j < i; j++) {
        const otro = lista[j], distancia = h.cara === otro.cara
          ? Math.hypot(h.x - otro.x, v - transversal(otro, p)) : Math.abs(h.x - otro.x);
        if (distancia < (exterior(h) + exterior(otro)) / 2 + 2)
          return `Los taladros ${j + 1} y ${i + 1} están demasiado próximos; deja al menos 2 mm entre sus proyecciones.`;
      }
    }
    return '';
  }
  function cortador(h, p) {
    const asiento = h.avellanado ? diametroCabeza(h.d) : 0;
    const profundidad = h.avellanado ? (asiento - h.d) / 2 : 0;
    return h.cara === 'superior'
      ? [h.x, transversal(h, p), p.alto, 2, h.d, p.alto, asiento, profundidad, -1]
      : [h.x, 0, transversal(h, p), 1, h.d, p.ancho, asiento, profundidad, 1];
  }
  function scad(p, lista) {
    const error = validar(p, lista);
    if (error) throw Error(error);
    const cortes = lista.map(h => {
      const v = transversal(h, p);
      const paso = h.cara === 'superior'
        ? `translate([${h.x},${v},-1]) cylinder(h=${p.alto + 2},d=${h.d});`
        : `translate([${h.x},-1,${v}]) rotate([-90,0,0]) cylinder(h=${p.ancho + 2},d=${h.d});`;
      if (!h.avellanado) return paso;
      const d = diametroCabeza(h.d), profundidad = (d - h.d) / 2;
      const cono = h.cara === 'superior'
        ? `translate([${h.x},${v},${p.alto - profundidad}]) cylinder(h=${profundidad},d1=${h.d},d2=${d});`
        : `translate([${h.x},0,${v}]) rotate([-90,0,0]) cylinder(h=${profundidad},d1=${d},d2=${h.d});`;
      return paso + '\n  ' + cono;
    }).join('\n  ');
    return `// Listón conceptual en mm; taladros pasantes, sin validar.\n$fn=96;\ndifference(){\n  cube([${p.largo},${p.ancho},${p.alto}]);\n  ${cortes}\n}\n`;
  }
  const api = { diametroCabeza, exterior, transversal, validar, cortador, scad };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.modeloTaladrosListon = api;
})(typeof window !== 'undefined' ? window : globalThis);
