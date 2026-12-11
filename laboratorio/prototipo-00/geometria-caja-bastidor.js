/*
 * Propuesta de fuente geométrica compartida para las composiciones P00.
 * Dimensiones nominales heredadas del modelo-caja-p00.js observado en el
 * checkout compartido; no son cotas de fabricación ni validación física.
 */
(function (root) {
  'use strict';

  function crear(ajustes = {}) {
    const caja = root.modeloCajaP00;
    if (typeof caja !== 'function') {
      throw new Error('Debe cargarse modelo-caja-p00.js antes de geometria-caja-bastidor.js');
    }
    const exterior = caja(ajustes, false);
    const marco = {
      dimensiones: { ancho: 300, fondo: 250, alto: 100 },
      seccion: { ancho: 20, fondo: 20 },
      estado: 'propuesta conceptual; no fabricable ni ensayada',
      tornilloCandidato: { familia: 'Bossard ecosyn plast BN 2041', diametro: 3, longitud: 20, cabezaDiametro: 5.5, cabezaAltura: 1.65, estado: 'candidato documental, no seleccionado', roscaModelada: false },
      montantes: [],
      listones: [],
      tramos: [], // Compatibilidad con visores antiguos; el esqueleto A1 no usa tramos divididos.
      empalmes: [],
      fijaciones: []
    };

    // Cuatro montantes continuos. Los listones llegan a tope entre ellos.
    for (const [x, ladoX] of [[5, 'izquierdo'], [275, 'derecho']]) {
      for (const [y, ladoY] of [[5, 'frontal'], [225, 'trasero']]) {
        marco.montantes.push({
          id: `montante-${ladoX}-${ladoY}`,
          caja: [x, y, 5, 20, 20, 90],
          lados: { x: ladoX, y: ladoY }
        });
      }
    }
    for (const [z, nivel] of [[5, 'inferior'], [75, 'superior']]) {
      for (const [y, lado] of [[5, 'frontal'], [225, 'trasero']]) {
        marco.listones.push({
          id: `liston-x-${nivel}-${lado}`,
          eje: 'x', nivel, lado,
          caja: [25, y, z, 250, 20, 20]
        });
      }
      for (const [x, lado] of [[5, 'izquierdo'], [275, 'derecho']]) {
        marco.listones.push({
          id: `liston-y-${nivel}-${lado}`,
          eje: 'y', nivel, lado,
          caja: [x, 25, z, 20, 200, 20]
        });
      }
    }
    // Centros y secciones de estudio. Piloto Ø2,5 × 14 de PR07: hipótesis, no selección para FDM.
    for (const liston of marco.listones) {
      const [x, y, z] = liston.caja;
      const ejes = liston.eje === 'x'
        ? [{ exterior: [5, y + 10, z + 6], direccion: [1, 0, 0] }, { exterior: [295, y + 10, z + 6], direccion: [-1, 0, 0] }]
        : [{ exterior: [x + 10, 5, z + 14], direccion: [0, 1, 0] }, { exterior: [x + 10, 245, z + 14], direccion: [0, -1, 0] }];
      for (const [i, eje] of ejes.entries()) marco.fijaciones.push({
        id: `${liston.id}-${i + 1}`, liston: liston.id,
        montante: `montante-${eje.exterior[0] < 150 ? 'izquierdo' : 'derecho'}-${eje.exterior[1] < 125 ? 'frontal' : 'trasero'}`,
        ...eje,
        piloto: { diametro: 2.5, profundidad: 14, estado: 'hipótesis PR07, no ensayada' },
        pasoMontante: { diametro: 3.4, alojamientoDiametro: 6, alojamientoProfundidad: 10, estado: 'estudio geométrico, no validado' }
      });
      const longitud = liston.eje === 'x' ? liston.caja[3] : liston.caja[4];
      const impresora = root.tallerImpresionA1;
      if (!impresora) throw new Error('Debe cargarse impresion-a1.js antes de geometria-caja-bastidor.js');
      const envolvente = impresora.comprobarRectanguloXY(longitud, marco.seccion.ancho);
      liston.longitudImpresion = longitud;
      liston.orientacionImpresionCandidata = envolvente.orientacion;
      liston.huellaImpresionCandidata = envolvente.huella;
      liston.cabeEnA1PorGeometria = envolvente.cabe;
    }
    return { exterior, marco };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = crear;
  else root.geometriaCajaBastidorP00 = crear;
})(typeof window !== 'undefined' ? window : globalThis);
