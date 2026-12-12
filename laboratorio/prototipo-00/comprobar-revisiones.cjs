/* Comprobación del guardado de revisiones en archivos (revisiones-taller.cjs) sobre una carpeta temporal. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { crear } = require('./revisiones-taller.cjs');

(async () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'taller-revisiones-'));
  const servicio = crear({ base, raizRepo: base });
  const p = servicio.pieza('placa-p00-p');
  const params = { ancho: 120, fondo: 80, espesor: 5, taladros: [{ x: 15, y: 15, diametro: 5 }] };
  const archivos = () => (fs.existsSync(p.dir) ? fs.readdirSync(p.dir) : []);

  // Un guardado con nota crea exactamente un archivo, con formato versionado y ruta relativa.
  const uno = await servicio.guardar(p, { idSolicitud: crypto.randomUUID(), nota: 'prueba', parametros: params });
  assert.equal(archivos().length, 1);
  assert.match(uno.ruta, /^revisiones\/placa-p00-p\/P00-P-V0001-\d{8}T\d{6}Z-[0-9a-f]{8}\.json$/);
  const doc = JSON.parse(fs.readFileSync(path.join(base, uno.ruta), 'utf8'));
  assert.equal(doc.formato, 'taller-3d-revision');
  assert.equal(doc.version_formato, 1);
  assert.equal(doc.pieza.id, 'placa-p00-p');
  assert.equal(doc.revision.nota, 'prueba');
  assert.deepEqual(doc.parametros, params);

  // Un reintento con el mismo identificador no duplica.
  const idRepetido = crypto.randomUUID();
  const a = await servicio.guardar(p, { idSolicitud: idRepetido, nota: '', parametros: params });
  const b = await servicio.guardar(p, { idSolicitud: idRepetido, nota: '', parametros: params });
  assert.equal(b.repetida, true);
  assert.equal(a.ruta, b.ruta);
  assert.equal(archivos().length, 2);

  // Escrituras simultáneas: cada una un archivo distinto, números únicos y sin pérdidas.
  const antes = archivos().length;
  const resultados = await Promise.all(Array.from({ length: 12 }, (_, i) => servicio.guardar(p, { idSolicitud: crypto.randomUUID(), nota: `n${i}`, parametros: { ...params, espesor: 5 + i / 10 } })));
  assert.equal(archivos().length, antes + 12);
  assert.equal(new Set(resultados.map(r => r.revision.numero)).size, 12);
  assert.equal(new Set(resultados.map(r => r.ruta)).size, 12);
  assert.equal(archivos().filter(n => n.startsWith('.tmp')).length, 0);

  // Datos inválidos: no escribe nada.
  const n0 = archivos().length;
  await assert.rejects(servicio.guardar(p, { idSolicitud: crypto.randomUUID(), nota: '', parametros: { ...params, espesor: 0 } }), e => e.estado === 422);
  await assert.rejects(servicio.guardar(p, { idSolicitud: crypto.randomUUID(), nota: 'x'.repeat(201), parametros: params }), e => e.estado === 422);
  await assert.rejects(servicio.guardar(p, { idSolicitud: 'no valido', nota: '', parametros: params }), e => e.estado === 422);
  assert.throws(() => servicio.pieza('../../etc'), e => e.estado === 404);
  assert.equal(archivos().length, n0);

  // Importación: nuevas, duplicadas (por contenido) e inválidas; los archivos previos se conservan.
  const lote = [
    { numero: 1, fecha: '2026-12-01T10:00:00.000Z', nota: 'a', parametros: params },
    { numero: 2, fecha: '2026-12-02T10:00:00.000Z', nota: '', parametros: { ...params, ancho: 130 } },
    { numero: 3, fecha: 'ayer', nota: '', parametros: params },
    { numero: 4, fecha: '2026-12-04T10:00:00.000Z', nota: '', parametros: { ...params, fondo: -1 } }
  ];
  const r1 = await servicio.importar(p, { fuente: 'navegador', versiones: lote });
  assert.deepEqual([r1.importadas, r1.duplicadas, r1.invalidas], [2, 0, 2]);
  const r2 = await servicio.importar(p, { fuente: 'json', versiones: lote });
  assert.deepEqual([r2.importadas, r2.duplicadas, r2.invalidas], [0, 2, 2]);
  assert.equal(archivos().length, n0 + 2);
  assert.equal(servicio.leerTodas(p).revisiones.filter(r => r.origen.tipo === 'importacion').length, 2);

  // Un archivo corrupto se informa y no oculta el resto.
  fs.writeFileSync(path.join(p.dir, 'P00-P-V9000-20261201T000000Z-deadbeef.json'), '{no es json');
  const lectura = servicio.leerTodas(p);
  assert.equal(lectura.ignorados.length, 1);
  assert.equal(lectura.revisiones.length, n0 + 2);

  fs.rmSync(base, { recursive: true, force: true });
  console.log('Revisiones: un archivo por guardado, reintentos idempotentes, 12 escrituras simultáneas, validación e importación con duplicados correctos.');
})().catch(e => { console.error(e); process.exit(1); });
