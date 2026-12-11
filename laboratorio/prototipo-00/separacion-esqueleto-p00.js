/* Desplazamientos de inspección del esqueleto; no describen una secuencia de montaje. */
(function (root) {
  'use strict';

  function calcular(marco, elegido, distancia) {
    const d = Number(distancia);
    if (!Number.isFinite(d) || d < 0) throw new RangeError('Distancia de separación inválida');
    const posiciones = new Map();
    const signo = lado => ['izquierdo', 'frontal'].includes(lado) ? -1 : 1;
    const montante = m => [2 * signo(m.lados.x) * d, 2 * signo(m.lados.y) * d, 0];
    const liston = l => {
      const fuera = signo(l.lado);
      return l.eje === 'x' ? [0, fuera * d, 0] : [fuera * d, 0, 0];
    };
    for (const m of marco.montantes) posiciones.set(m.id, [0, 0, 0]);
    for (const l of marco.listones) posiciones.set(l.id, [0, 0, 0]);
    if (elegido === 'todas') {
      for (const m of marco.montantes) posiciones.set(m.id, montante(m));
      for (const l of marco.listones) posiciones.set(l.id, liston(l));
      return posiciones;
    }
    const m = marco.montantes.find(p => p.id === elegido);
    if (m) { posiciones.set(m.id, montante(m)); return posiciones; }
    const l = marco.listones.find(p => p.id === elegido);
    if (l) posiciones.set(l.id, liston(l));
    return posiciones;
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = calcular;
  else root.separacionEsqueletoP00 = calcular;
})(typeof window !== 'undefined' ? window : globalThis);
