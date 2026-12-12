# Revisiones de piezas en archivos del repositorio

Estado a 12/12/2026: implementado para la placa P00-P (`placa-p00-p`). Otras piezas no guardan revisiones todavía.

## Dónde y qué se guarda

Cada «Guardar versión» crea **un archivo JSON nuevo** en `laboratorio/prototipo-00/revisiones/placa-p00-p/` (la carpeta se crea al primer guardado). Nombre: `P00-P-V<nº 4 cifras>-<fecha UTC>-<8 hex>.json`. Nunca se sobrescribe ni se borra un archivo.

```json
{
  "formato": "taller-3d-revision", "version_formato": 1,
  "pieza": { "id": "placa-p00-p", "nombre": "Placa P00-P", "proyecto": "prototipo-00" },
  "revision": { "id": "<uuid de la solicitud>", "numero": 1, "fecha": "ISO 8601", "nota": "opcional" },
  "origen": { "tipo": "guardado | importacion", "huella": "sha256 de fecha+nota+parámetros" },
  "parametros": { "...": "mismo objeto que usa el editor (leer())" }
}
```

`parametros` es el formato que el editor ya usaba en sus revisiones y en la copia JSON, así que reconstruye el diseño completo (dimensiones, taladros, encajes, resaltes, material).

## Servicio

Lo atiende `openscad-local-server.cjs` (`node openscad-local-server.cjs` en esta carpeta, 127.0.0.1:43127) con `revisiones-taller.cjs`. El cliente solo envía el ID de pieza y los datos; carpeta, nombre y numeración los decide el servicio.

| Ruta | Acción |
|---|---|
| `GET /revisiones` | Piezas con revisiones y su carpeta |
| `GET /revisiones/placa-p00-p` | Historial leído de los archivos (con `ignorados` si algún archivo no es válido) |
| `POST /revisiones/placa-p00-p` | Guarda una revisión (`idSolicitud`, `nota`, `parametros`) |
| `POST /revisiones/placa-p00-p/importar` | Importa revisiones (`fuente`, `versiones[]`) |

- **Validación:** el servicio repite la validación del modelo de la placa, limita la nota a 200 caracteres y el tamaño de la solicitud.
- **Reintentos:** el cliente reutiliza el `idSolicitud` si reintenta el mismo borrador; si el archivo ya se escribió, el servicio devuelve el existente sin crear otro.
- **Escrituras simultáneas:** se serializan en el servicio; el archivo se escribe como temporal y se enlaza al destino, que falla si ya existe.
- «Guardar versión» termina al escribir el archivo. **El commit y el push se hacen aparte.**

## Importación

Es explícita, desde Diseño → Editor → Revisiones: «Importar revisiones de este navegador al repositorio» (las guardadas antes en `localStorage`) o «Importar copia JSON al repositorio» (copia exportada por el editor, o un archivo de revisión). Cada revisión importada se valida y se escribe como archivo nuevo con su fecha original y `origen.tipo = "importacion"`. Se detecta duplicado por la huella (fecha + nota + parámetros): una revisión ya presente no se vuelve a escribir. El resultado se lista por revisión. El `localStorage` y el JSON de origen no se modifican.

Alcance: solo la placa P00-P; no se importan diseños del editor anterior (`robot-laboratorio-placas-v1`), que siguen consultándose con «Consultar diseños del editor anterior».

## Sin servicio

El editor avisa del motivo («No se pudo contactar con el servicio local…»), conserva el borrador y ofrece «Exportar copia JSON». El historial del repositorio no se puede leer mientras el servicio está parado. Con `file://` el acceso al editor desde la subbarra y al servicio puede quedar bloqueado por el navegador.
