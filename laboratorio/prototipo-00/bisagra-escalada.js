(function (root) {
  'use strict';
  const modelos = typeof module !== 'undefined' && module.exports
    ? { bisagra: require('./bisagra-p00.js'), 'bisagra-interior': require('./bisagra-interior-p00.js') }
    : { bisagra: root.bisagraP00, 'bisagra-interior': root.bisagraInteriorP00 };

  function modelo(tipo) {
    if (!Object.hasOwn(modelos, tipo) || !modelos[tipo]) throw Error('Modelo de bisagra no disponible.');
    return modelos[tipo];
  }
  function validar(escala) {
    if (!Number.isFinite(escala) || escala < 0.1 || escala > 20) throw Error('La escala debe estar entre el 10 % y el 2000 %.');
    return escala;
  }
  function envolvente(tipo) {
    const m = modelo(tipo);
    const limites = [[Infinity, -Infinity], [Infinity, -Infinity], [Infinity, -Infinity]];
    const agregar = (eje, valor) => {
      limites[eje][0] = Math.min(limites[eje][0], valor);
      limites[eje][1] = Math.max(limites[eje][1], valor);
    };
    for (const tramo of [...m.hojas.fija, ...m.hojas.movil]) {
      const ejes = tramo.plano === 'nv' ? [1, 2, 0] : tramo.plano === 'xn' ? [0, 1, 2] : [0, 2, 1];
      for (const punto of tramo.perfil) { agregar(ejes[0], punto[0]); agregar(ejes[1], punto[1]); }
      agregar(ejes[2], tramo.desde); agregar(ejes[2], tramo.hasta);
    }
    const piezas = tipo === 'bisagra'
      ? [[[-13, 13], [m.eje - 1.5, m.eje + 1.5], [-1.5, 1.5]]]
      : [[[-6.25, 7.75], [m.eje - 1.5, m.eje + 1.5], [m.alturaEje - 1.5, m.alturaEje + 1.5]],
         [[4.35, 6.75], [m.eje - 5.5 / Math.sqrt(3), m.eje + 5.5 / Math.sqrt(3)],
           [m.alturaEje - 5.5 / Math.sqrt(3), m.alturaEje + 5.5 / Math.sqrt(3)]]];
    for (const pieza of piezas) pieza.forEach((par, eje) => par.forEach(valor => agregar(eje, valor)));
    return limites.map(([min, max]) => max - min);
  }
  function escalaMaxima(tipo, impresora) {
    const [x, y, z] = envolvente(tipo);
    return Math.min(20, impresora.zonaReferenciaXYmm / x, impresora.zonaReferenciaXYmm / y, impresora.volumenNominalMm.z / z);
  }
  function piezasScad(tipo, escala) {
    const m = modelo(tipo), factor = validar(escala);
    const piezas = [
      { nombre: 'hoja-fija', contenido: m.scad('fija') },
      { nombre: 'hoja-movil', contenido: m.scad('movil') }
    ];
    if (tipo === 'bisagra') {
      piezas.push({ nombre: 'pasador', contenido: `$fn=48; translate([0,${m.eje},0]) rotate([0,90,0]) cylinder(d=3,h=26,center=true);` });
    } else {
      piezas.push(
        { nombre: 'tornillo-referencia', contenido: '$fn=48; union(){ translate([1.75,9,16]) rotate([0,90,0]) cylinder(r=1.5,h=12,center=true); translate([-5.25,9,16]) rotate([0,90,0]) cylinder(r=2.75,h=2,center=true); }' },
        { nombre: 'tuerca-referencia', contenido: '$fn=48; translate([4.35,9,16]) rotate([0,90,0]) difference(){ cylinder(r=5.5/sqrt(3),h=2.4,$fn=6); translate([0,0,-0.01]) cylinder(r=1.5,h=2.42); }' }
      );
    }
    return piezas.map(pieza => ({
      nombre: pieza.nombre,
      contenido: `// Escala proporcional ${factor}; pieza conceptual sin validar.\nscale([${factor},${factor},${factor}]) {\n${pieza.contenido}\n}\n`
    }));
  }
  const api = { envolvente, escalaMaxima, piezasScad, validar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.bisagraEscalada = api;
})(typeof window !== 'undefined' ? window : globalThis);
