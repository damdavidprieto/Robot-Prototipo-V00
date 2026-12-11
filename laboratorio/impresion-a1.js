/* Referencia geométrica compartida para el taller de impresión Bambu Lab A1. */
(function (root) {
  'use strict';
  const nominal = Object.freeze({ x: 256, y: 256, z: 256 });
  const margenXY = 5;
  const filamentosPropuestos = Object.freeze([
    Object.freeze({ material: 'PLA Basic', color: 'Gris', codigo: 10103, uso: 'Geometría neutra, primeras probetas y piezas de referencia.', hexVista: '#85898b' }),
    Object.freeze({ material: 'PLA Basic', color: 'Negro', codigo: 10101, uso: 'Piezas interiores o soportes no portantes donde convenga un acabado oscuro.', hexVista: '#25282a' }),
    Object.freeze({ material: 'PLA Basic', color: 'Blanco jade', codigo: 10100, uso: 'Carcasas y piezas visibles en las que interese inspeccionar marcas y defectos.', hexVista: '#c6ded2' }),
    Object.freeze({ material: 'PLA Basic', color: 'Rojo', codigo: 10200, uso: 'Marcas de orientación, zonas de atención o piezas que deban localizarse rápido.', hexVista: '#c8474d' }),
    Object.freeze({ material: 'PETG Basic', color: 'Azul marino', codigo: 30604, uso: 'Primera familia de piezas funcionales candidatas, aún en evaluación.', hexVista: '#203d66' }),
    Object.freeze({ material: 'PETG Basic', color: 'Azul Reflex', codigo: 30603, uso: 'Variantes, repeticiones o una segunda familia de PETG.', hexVista: '#3188c5' })
  ]);
  function colorVistaPorCodigo(codigo) {
    const filamento = filamentosPropuestos.find(item => String(item.codigo) === String(codigo));
    return filamento ? Number.parseInt(filamento.hexVista.slice(1), 16) : null;
  }
  function comprobarRectanguloXY(largo, ancho, margen = margenXY) {
    if (![largo, ancho, margen].every(Number.isFinite) || largo <= 0 || ancho <= 0 || margen < 0) {
      return { cabe: false, orientacion: null, huella: null, error: 'Medidas inválidas.' };
    }
    const util = nominal.x - 2 * margen;
    if (Math.min(largo, ancho) > util) return { cabe: false, orientacion: null, huella: null, zonaUtil: util };
    if (largo <= util && ancho <= util) {
      return { cabe: true, orientacion: 'alineada', huella: [largo, ancho], zonaUtil: util };
    }
    const diagonal = (largo + ancho) / Math.SQRT2;
    return {
      cabe: diagonal <= util,
      orientacion: diagonal <= util ? 'diagonal a 45°' : null,
      huella: [diagonal, diagonal],
      zonaUtil: util
    };
  }
  const config = Object.freeze({
    fabricante: 'Bambu Lab',
    modelo: 'A1',
    volumenNominalMm: nominal,
    margenXYmm: margenXY,
    zonaReferenciaXYmm: nominal.x - 2 * margenXY,
    boquillaIncluidaMm: 0.4,
    temperaturaMaxHotendC: 300,
    temperaturaMaxCamaC: 100,
    materialesAdecuados: Object.freeze(['PLA', 'PETG', 'TPU', 'PVA']),
    filamentosPropuestos,
    colorVistaPorCodigo,
    comprobarRectanguloXY
  });
  root.tallerImpresionA1 = config;
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
})(typeof window !== 'undefined' ? window : globalThis);
