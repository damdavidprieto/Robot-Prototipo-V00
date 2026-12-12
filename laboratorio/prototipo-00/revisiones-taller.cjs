/* Revisiones de piezas del Taller 3D guardadas como archivos JSON del repositorio.
 * Lo usa openscad-local-server.cjs (mismo servicio local, 127.0.0.1:43127). El cliente solo elige una pieza del catálogo
 * y envía datos: nombres, carpetas y rutas las decide este módulo. Cada guardado crea un archivo nuevo y nunca sobrescribe. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const modelo = require('./modelo-p00-p.js');

const FORMATO = 'taller-3d-revision';
const VERSION_FORMATO = 1;
const LIMITE_GUARDAR = 256 * 1024;
const LIMITE_IMPORTAR = 4 * 1024 * 1024;
const MAX_IMPORTAR = 500;
const MAX_REVISIONES = 9999;
const PIEZAS = Object.freeze({
  'placa-p00-p': { nombre: 'Placa P00-P', proyecto: 'prototipo-00', prefijo: 'P00-P', carpeta: 'revisiones/placa-p00-p', validar: p => modelo.validar(p) }
});

class ErrorHttp extends Error {
  constructor(estado, mensaje, detalles) { super(mensaje); this.estado = estado; this.detalles = detalles; }
}

function canonico(valor) {
  if (Array.isArray(valor)) return `[${valor.map(canonico).join(',')}]`;
  if (valor && typeof valor === 'object') return `{${Object.keys(valor).sort().map(k => `${JSON.stringify(k)}:${canonico(valor[k])}`).join(',')}}`;
  return JSON.stringify(valor);
}
const huellaDe = ({ fecha, nota, parametros }) => crypto.createHash('sha256').update(canonico({ fecha, nota: nota || '', parametros })).digest('hex');
const sello = iso => iso.replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
const esFecha = valor => typeof valor === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(valor) && Number.isFinite(Date.parse(valor));

function crear({ base, raizRepo }) {
  const raiz = raizRepo || base;
  let cola = Promise.resolve();
  // Un único escritor a la vez dentro del servicio: la numeración y la detección de duplicados no compiten.
  const enCola = tarea => { const siguiente = cola.then(tarea, tarea); cola = siguiente.catch(() => {}); return siguiente; };

  function pieza(id) {
    if (typeof id !== 'string' || !Object.hasOwn(PIEZAS, id)) throw new ErrorHttp(404, 'Pieza no disponible para guardar revisiones.');
    const datos = PIEZAS[id];
    return { id, ...datos, dir: path.join(base, ...datos.carpeta.split('/')), patron: new RegExp(`^${datos.prefijo}-V(\\d{4,})-(\\d{8}T\\d{6}Z)-([0-9a-f]{8})\\.json$`) };
  }
  const rutaRelativa = archivo => path.relative(raiz, archivo).split(path.sep).join('/');

  function validarDocumento(doc, p) {
    if (!doc || doc.formato !== FORMATO) throw Error('No es una revisión del Taller 3D.');
    if (doc.version_formato !== VERSION_FORMATO) throw Error(`Versión de formato no admitida: ${doc.version_formato}.`);
    if (doc.pieza?.id !== p.id) throw Error('La revisión pertenece a otra pieza.');
    const r = doc.revision;
    if (!r || !Number.isSafeInteger(r.numero) || r.numero < 1 || !esFecha(r.fecha) || typeof r.id !== 'string' || (r.nota !== undefined && typeof r.nota !== 'string')) throw Error('Datos de revisión inválidos.');
    const errores = p.validar(doc.parametros);
    if (errores.length) throw Error(`Parámetros inválidos: ${errores.join(' ')}`);
    return doc;
  }

  function leerTodas(p) {
    const revisiones = [], ignorados = [];
    let nombres = [];
    try { nombres = fs.readdirSync(p.dir); } catch (e) { if (e.code !== 'ENOENT') throw e; }
    for (const archivo of nombres.filter(n => p.patron.test(n)).sort()) {
      try {
        const doc = validarDocumento(JSON.parse(fs.readFileSync(path.join(p.dir, archivo), 'utf8')), p);
        revisiones.push({ archivo, ruta: rutaRelativa(path.join(p.dir, archivo)), ...doc });
      } catch (e) { ignorados.push({ archivo, ruta: rutaRelativa(path.join(p.dir, archivo)), motivo: e.message }); }
    }
    revisiones.sort((a, b) => a.revision.numero - b.revision.numero);
    return { revisiones, ignorados };
  }

  function validarEntrada(entrada, { exigirId }) {
    if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) throw new ErrorHttp(400, 'Solicitud inválida.');
    const nota = entrada.nota === undefined || entrada.nota === null ? '' : entrada.nota;
    if (typeof nota !== 'string' || nota.length > 200) throw new ErrorHttp(422, 'La nota debe ser texto de hasta 200 caracteres.');
    if (!entrada.parametros || typeof entrada.parametros !== 'object' || Array.isArray(entrada.parametros)) throw new ErrorHttp(422, 'Faltan los parámetros del diseño.');
    if (exigirId && (typeof entrada.idSolicitud !== 'string' || !/^[A-Za-z0-9-]{8,64}$/.test(entrada.idSolicitud))) throw new ErrorHttp(422, 'Falta un identificador de solicitud válido.');
    return nota;
  }

  // Escribe un archivo nuevo sin sobrescribir: temporal + enlace duro (falla si el destino existe).
  function escribirNuevo(p, doc, intento) {
    fs.mkdirSync(p.dir, { recursive: true });
    for (let numero = doc.revision.numero, i = 0; i < 200; i++, numero++) {
      doc.revision.numero = numero;
      const nombre = `${p.prefijo}-V${String(numero).padStart(4, '0')}-${sello(doc.revision.fecha)}-${doc.revision.id.replace(/-/g, '').slice(0, 8)}.json`;
      const destino = path.join(p.dir, nombre);
      const temporal = path.join(p.dir, `.tmp-${process.pid}-${crypto.randomBytes(4).toString('hex')}`);
      const texto = `${JSON.stringify(doc, null, 2)}\n`;
      fs.writeFileSync(temporal, texto, { flag: 'wx' });
      try {
        try { fs.linkSync(temporal, destino); }
        catch (e) {
          if (e.code === 'EEXIST') continue;
          if (e.code === 'EPERM' || e.code === 'ENOTSUP' || e.code === 'EXDEV') fs.writeFileSync(destino, texto, { flag: 'wx' }); else throw e;
        }
        return { archivo: nombre, ruta: rutaRelativa(destino), numero };
      } catch (e) { if (e.code === 'EEXIST') continue; throw e; }
      finally { try { fs.unlinkSync(temporal); } catch (_) { /* ya retirado */ } }
    }
    throw new ErrorHttp(409, 'No se pudo reservar un número de revisión libre.');
  }

  function documento(p, { id, numero, fecha, nota, parametros, origen }) {
    return {
      formato: FORMATO, version_formato: VERSION_FORMATO,
      pieza: { id: p.id, nombre: p.nombre, proyecto: p.proyecto },
      revision: { id, numero, fecha, nota },
      origen,
      parametros
    };
  }

  async function guardar(p, entrada) {
    const nota = validarEntrada(entrada, { exigirId: true });
    return await enCola(() => {
      const { revisiones } = leerTodas(p);
      const previa = revisiones.find(r => r.revision.id === entrada.idSolicitud);
      if (previa) return { repetida: true, archivo: previa.archivo, ruta: previa.ruta, revision: previa.revision };
      const errores = p.validar(entrada.parametros);
      if (errores.length) throw new ErrorHttp(422, 'La pieza no es válida; no se ha guardado.', errores);
      if (revisiones.length >= MAX_REVISIONES) throw new ErrorHttp(409, 'Se alcanzó el máximo de revisiones de la pieza.');
      const fecha = new Date().toISOString();
      const numero = revisiones.reduce((n, r) => Math.max(n, r.revision.numero), 0) + 1;
      const origen = { tipo: 'guardado', huella: huellaDe({ fecha, nota, parametros: entrada.parametros }) };
      const doc = documento(p, { id: entrada.idSolicitud, numero, fecha, nota, parametros: entrada.parametros, origen });
      const { archivo, ruta, numero: asignado } = escribirNuevo(p, doc);
      return { repetida: false, archivo, ruta, revision: { ...doc.revision, numero: asignado } };
    });
  }

  async function importar(p, cuerpo) {
    if (!cuerpo || !Array.isArray(cuerpo.versiones)) throw new ErrorHttp(400, 'Solicitud inválida: faltan las versiones.');
    if (cuerpo.versiones.length > MAX_IMPORTAR) throw new ErrorHttp(413, `Se admiten como máximo ${MAX_IMPORTAR} revisiones por importación.`);
    const fuente = ['navegador', 'json'].includes(cuerpo.fuente) ? cuerpo.fuente : 'json';
    return await enCola(() => {
      const existentes = leerTodas(p).revisiones;
      const huellas = new Set(existentes.map(r => r.origen?.huella).filter(Boolean));
      let numero = existentes.reduce((n, r) => Math.max(n, r.revision.numero), 0);
      const resultados = [];
      for (const v of cuerpo.versiones) {
        const original = Number.isSafeInteger(v?.numero) ? v.numero : null;
        try {
          if (!v || typeof v !== 'object') throw Error('Entrada no válida.');
          if (!esFecha(v.fecha)) throw Error('Fecha inválida.');
          const nota = v.nota === undefined ? '' : v.nota;
          if (typeof nota !== 'string' || nota.length > 200) throw Error('Nota inválida.');
          if (!v.parametros || typeof v.parametros !== 'object' || Array.isArray(v.parametros)) throw Error('Faltan los parámetros.');
          const errores = p.validar(v.parametros);
          if (errores.length) throw Error(errores.join(' '));
          const huella = huellaDe({ fecha: v.fecha, nota, parametros: v.parametros });
          if (huellas.has(huella)) { resultados.push({ numero_original: original, fecha: v.fecha, estado: 'duplicada' }); continue; }
          if (existentes.length + resultados.filter(r => r.estado === 'importada').length >= MAX_REVISIONES) throw Error('Se alcanzó el máximo de revisiones.');
          numero += 1;
          const doc = documento(p, {
            id: crypto.randomUUID(), numero, fecha: v.fecha, nota, parametros: v.parametros,
            origen: { tipo: 'importacion', fuente, numero_original: original, huella }
          });
          const escrito = escribirNuevo(p, doc);
          numero = escrito.numero;
          huellas.add(huella);
          resultados.push({ numero_original: original, fecha: v.fecha, estado: 'importada', archivo: escrito.archivo, ruta: escrito.ruta, numero: escrito.numero });
        } catch (e) { resultados.push({ numero_original: original, fecha: typeof v?.fecha === 'string' ? v.fecha : null, estado: 'invalida', motivo: e.message }); }
      }
      const cuenta = estado => resultados.filter(r => r.estado === estado).length;
      return { importadas: cuenta('importada'), duplicadas: cuenta('duplicada'), invalidas: cuenta('invalida'), resultados };
    });
  }

  function leerCuerpo(req, limite) {
    return new Promise((resolve, reject) => {
      let tamano = 0; const trozos = [];
      req.on('data', trozo => { tamano += trozo.length; if (tamano > limite) { reject(new ErrorHttp(413, 'Solicitud demasiado grande.')); req.destroy(); return; } trozos.push(trozo); });
      req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(trozos).toString('utf8'))); } catch { reject(new ErrorHttp(400, 'JSON inválido.')); } });
      req.on('error', reject);
    });
  }

  // Devuelve true si la ruta era de revisiones (y respondió).
  async function manejar(req, res, url, responder) {
    if (url.pathname !== '/revisiones' && !url.pathname.startsWith('/revisiones/')) return false;
    try {
      const partes = url.pathname.split('/').filter(Boolean).slice(1); // tras «revisiones»
      if (req.method === 'GET' && partes.length === 0) {
        responder(res, 200, { ok: true, version_formato: VERSION_FORMATO, piezas: Object.keys(PIEZAS).map(id => { const p = pieza(id); return { id, nombre: p.nombre, carpeta: rutaRelativa(p.dir), revisiones: leerTodas(p).revisiones.length }; }) });
      } else if (req.method === 'GET' && partes.length === 1) {
        const p = pieza(partes[0]);
        const { revisiones, ignorados } = leerTodas(p);
        responder(res, 200, { ok: true, pieza: { id: p.id, nombre: p.nombre, proyecto: p.proyecto }, carpeta: rutaRelativa(p.dir), revisiones, ignorados });
      } else if (req.method === 'POST' && partes.length === 1) {
        const p = pieza(partes[0]);
        const resultado = await guardar(p, await leerCuerpo(req, LIMITE_GUARDAR));
        responder(res, resultado.repetida ? 200 : 201, { ok: true, ...resultado });
      } else if (req.method === 'POST' && partes.length === 2 && partes[1] === 'importar') {
        const p = pieza(partes[0]);
        responder(res, 200, { ok: true, ...(await importar(p, await leerCuerpo(req, LIMITE_IMPORTAR))) });
      } else throw new ErrorHttp(404, 'Ruta de revisiones no disponible.');
    } catch (e) {
      if (e instanceof ErrorHttp) responder(res, e.estado, { ok: false, error: e.message, detalles: e.detalles });
      else responder(res, 500, { ok: false, error: `No se pudo acceder a la carpeta de revisiones: ${e.code || e.message}` });
    }
    return true;
  }

  return { manejar, guardar, importar, leerTodas, pieza };
}

module.exports = { crear, PIEZAS, FORMATO, VERSION_FORMATO, huellaDe };
