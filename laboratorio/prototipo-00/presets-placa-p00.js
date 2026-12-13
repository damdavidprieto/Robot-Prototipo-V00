(function (root) {
  'use strict';
  const crearCaja = typeof module !== 'undefined' && module.exports
    ? require('./modelo-caja-p00.js') : root.modeloCajaP00;
  if (typeof crearCaja !== 'function') throw Error('Falta el modelo compartido de la caja P00.');

  function listar() {
    return crearCaja({}, false).modulos;
  }
  function parametros(placa) {
    return {
      ancho: placa.ancho, fondo: placa.fondo, espesor: placa.espesor,
      taladros: structuredClone(placa.taladros),
      encajes: structuredClone(placa.encajes),
      resaltes: structuredClone(placa.resaltes),
      refuerzoInteriorEncajes: false
    };
  }
  const api = Object.freeze({ listar, parametros });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.presetsPlacaP00 = api;
})(typeof window !== 'undefined' ? window : globalThis);
