/* Empaqueta una malla en 3MF Core para abrirla y laminarla en Bambu Studio. */
(function (root) {
  'use strict';

  const encoder = new TextEncoder();
  const tablaCrc = Uint32Array.from({ length: 256 }, (_, indice) => {
    let valor = indice;
    for (let bit = 0; bit < 8; bit++) valor = valor & 1 ? 0xedb88320 ^ (valor >>> 1) : valor >>> 1;
    return valor >>> 0;
  });

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) crc = tablaCrc[(crc ^ byte) & 255] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function concatenar(partes) {
    const salida = new Uint8Array(partes.reduce((total, parte) => total + parte.length, 0));
    let posicion = 0;
    for (const parte of partes) { salida.set(parte, posicion); posicion += parte.length; }
    return salida;
  }

  function empaquetarZip(archivos) {
    const locales = [], centrales = [];
    let desplazamiento = 0;
    for (const [nombre, texto] of archivos) {
      const nombreBytes = encoder.encode(nombre), contenido = encoder.encode(texto), crc = crc32(contenido);
      const local = new Uint8Array(30 + nombreBytes.length), localVista = new DataView(local.buffer);
      localVista.setUint32(0, 0x04034b50, true);
      localVista.setUint16(4, 20, true); localVista.setUint16(6, 0, true); localVista.setUint16(8, 0, true);
      localVista.setUint16(10, 0, true); localVista.setUint16(12, 0x21, true);
      localVista.setUint32(14, crc, true); localVista.setUint32(18, contenido.length, true); localVista.setUint32(22, contenido.length, true);
      localVista.setUint16(26, nombreBytes.length, true); localVista.setUint16(28, 0, true);
      local.set(nombreBytes, 30); locales.push(local, contenido);

      const central = new Uint8Array(46 + nombreBytes.length), centralVista = new DataView(central.buffer);
      centralVista.setUint32(0, 0x02014b50, true);
      centralVista.setUint16(4, 20, true); centralVista.setUint16(6, 20, true);
      centralVista.setUint16(8, 0, true); centralVista.setUint16(10, 0, true);
      centralVista.setUint16(12, 0, true); centralVista.setUint16(14, 0x21, true);
      centralVista.setUint32(16, crc, true); centralVista.setUint32(20, contenido.length, true); centralVista.setUint32(24, contenido.length, true);
      centralVista.setUint16(28, nombreBytes.length, true); centralVista.setUint16(30, 0, true);
      centralVista.setUint16(32, 0, true); centralVista.setUint16(34, 0, true);
      centralVista.setUint16(36, 0, true); centralVista.setUint32(38, 0, true); centralVista.setUint32(42, desplazamiento, true);
      central.set(nombreBytes, 46); centrales.push(central);
      desplazamiento += local.length + contenido.length;
    }
    const directorio = concatenar(centrales), fin = new Uint8Array(22), finVista = new DataView(fin.buffer);
    finVista.setUint32(0, 0x06054b50, true); finVista.setUint16(4, 0, true); finVista.setUint16(6, 0, true);
    finVista.setUint16(8, archivos.length, true); finVista.setUint16(10, archivos.length, true);
    finVista.setUint32(12, directorio.length, true); finVista.setUint32(16, desplazamiento, true); finVista.setUint16(20, 0, true);
    return new Blob([...locales, directorio, fin], { type: 'application/vnd.ms-package.3dmanufacturing-3dmodel+zip' });
  }

  function triangulosDeGeometria(THREE, geometria, matriz = new THREE.Matrix4()) {
    const posicion = geometria?.attributes?.position;
    if (!posicion) throw new Error('La geometría no contiene vértices exportables.');
    const indice = geometria.index, cantidad = indice ? indice.count : posicion.count;
    if (cantidad % 3 !== 0) throw new Error('La geometría no contiene triángulos completos.');
    const triangulos = [], punto = new THREE.Vector3();
    for (let i = 0; i < cantidad; i += 3) {
      const triangulo = [];
      for (let j = 0; j < 3; j++) {
        const vertice = indice ? indice.getX(i + j) : i + j;
        punto.fromBufferAttribute(posicion, vertice).applyMatrix4(matriz);
        if (![punto.x, punto.y, punto.z].every(Number.isFinite)) throw new Error('La geometría contiene coordenadas no válidas.');
        triangulo.push([punto.x, punto.y, punto.z]);
      }
      // Una transformación reflejada invierte el orden de las caras.
      if(matriz.determinant()<0)triangulo.reverse();
      triangulos.push(triangulo);
    }
    return triangulos;
  }

  function triangulosDeObjeto(THREE, objeto, incluir = () => true) {
    objeto.updateMatrixWorld(true);
    const triangulos = [];
    objeto.traverse(nodo => {
      if (!nodo.isMesh || !nodo.geometry || !incluir(nodo)) return;
      for (const triangulo of triangulosDeGeometria(THREE, nodo.geometry, nodo.matrixWorld)) triangulos.push(triangulo);
    });
    if (!triangulos.length) throw new Error('No hay malla de pieza exportable en esta vista.');
    return triangulos;
  }

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, caracter => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[caracter]);
  }

  function crear({ triangulos, nombre, impresora, filamento }) {
    if (!Array.isArray(triangulos) || !triangulos.length) throw new Error('La pieza no tiene triángulos para exportar.');
    if (!filamento || !Number.isInteger(Number(filamento.codigo)) || !/^#[0-9a-f]{6}$/i.test(filamento.hexVista || ''))
      throw new Error('Selecciona un filamento del catálogo A1 antes de exportar.');

    const vertices = [], indices = new Map(), caras = [];
    const claveVertice = punto => punto.map(valor => Number(valor.toFixed(5))).join(',');
    function indiceDe(punto) {
      const ajustado = punto.map(valor => Number(valor.toFixed(5))), clave = claveVertice(ajustado);
      if (indices.has(clave)) return indices.get(clave);
      const indice = vertices.length; indices.set(clave, indice); vertices.push(ajustado); return indice;
    }
    for (const triangulo of triangulos) {
      if (!Array.isArray(triangulo) || triangulo.length !== 3 || triangulo.some(punto => !Array.isArray(punto) || punto.length !== 3 || !punto.every(Number.isFinite)))
        throw new Error('La lista de triángulos contiene coordenadas no válidas.');
      const cara = triangulo.map(indiceDe);
      if (new Set(cara).size < 3) throw new Error('La malla contiene una cara degenerada tras ajustar la precisión. Revisa el modelo en OpenSCAD.');
      caras.push(cara);
    }
    if (!caras.length) throw new Error('La malla no contiene caras válidas para exportar.');
    const aristas = new Map();
    for (const cara of caras) {
      const [a,b,c] = cara.map(indice => vertices[indice]);
      const ab = b.map((valor,eje) => valor-a[eje]), ac = c.map((valor,eje) => valor-a[eje]);
      if (Math.hypot(ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],ab[0]*ac[1]-ab[1]*ac[0]) < 1e-10)
        throw new Error('La malla contiene una cara sin superficie. Revisa el modelo en OpenSCAD.');
      for (let i=0;i<3;i++) {
        const desde=cara[i], hasta=cara[(i+1)%3], clave=desde<hasta?`${desde}/${hasta}`:`${hasta}/${desde}`;
        const dato=aristas.get(clave)||[0,0];dato[0]++;dato[1]+=desde<hasta?1:-1;aristas.set(clave,dato);
      }
    }
    if ([...aristas.values()].some(([cantidad,sentido]) => cantidad!==2 || sentido!==0))
      throw new Error('La malla no tiene todas sus aristas cerradas y orientadas. Usa el SCAD para revisar la geometría.');

    const minimo = vertices.reduce((actual, punto) => actual.map((valor, eje) => Math.min(valor, punto[eje])), [Infinity, Infinity, Infinity]);
    const coordenadas = vertices.map(punto => punto.map((valor, eje) => Number((valor - minimo[eje]).toFixed(5))));
    const formato = valor => Number(valor.toFixed(5)).toString();
    const color = filamento.hexVista.toUpperCase();
    const material = `${filamento.material} · ${filamento.color} · Bambu ${filamento.codigo}`;
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:taller="https://robot-prototipo.local/3mf/metadata">` +
      `<metadata name="Title">${escapar(nombre)}</metadata>` +
      `<metadata name="Application">Taller 3D · Prototipo 00</metadata>` +
      `<metadata name="taller:Printer">${escapar(impresora.fabricante)} ${escapar(impresora.modelo)}</metadata>` +
      `<metadata name="taller:Filament">${escapar(filamento.material)}</metadata>` +
      `<metadata name="taller:FilamentColor">${escapar(filamento.color)}</metadata>` +
      `<metadata name="taller:FilamentCode">${escapar(filamento.codigo)}</metadata>` +
      `<resources><basematerials id="1"><base name="${escapar(material)}" displaycolor="${color}"/></basematerials>` +
      `<object id="2" type="model" name="${escapar(nombre)}"><mesh><vertices>` +
      coordenadas.map(punto => `<vertex x="${formato(punto[0])}" y="${formato(punto[1])}" z="${formato(punto[2])}"/>`).join('') +
      `</vertices><triangles>` + caras.map(cara => `<triangle v1="${cara[0]}" v2="${cara[1]}" v3="${cara[2]}" pid="1" p1="0"/>`).join('') +
      `</triangles></mesh></object></resources><build><item objectid="2"/></build></model>`;
    const tipos = `<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`;
    const relaciones = `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`;
    return empaquetarZip([['[Content_Types].xml', tipos], ['_rels/.rels', relaciones], ['3D/3dmodel.model', xml]]);
  }

  root.exportador3MFA1 = Object.freeze({ crear, triangulosDeGeometria, triangulosDeObjeto });
})(typeof window !== 'undefined' ? window : globalThis);
