# Nomenclatura y versiones · Prototipo 00

05/12/2026 · Registro mantenido por el orquestador. Propuesta de convención: las sesiones proponen IDs y versiones y el orquestador los registra; ninguna sesión edita el catálogo. «Estado» distingue propuesta, modelo implementado y ensayo físico (ninguno hasta que exista un registro relleno de la [plantilla](probetas/plantilla-registro-ensayo.md)).

## Esquema

| Tipo | Patrón | Ejemplos existentes |
|---|---|---|
| Pieza | `P00-<letras>[nn]` | P00-P placa, P00-E escuadra, P00-SM01 soporte de motor, P00-B01/B02 bisagras |
| Probeta | `P00-PRnn` + versión `Vx.y`; archivo `P00-PRnn-nombre-vNN.scad` | [catálogo](probetas/catalogo-probetas.json) |
| Composición | `C00-<familia>` + variante | C00-CAJA |
| Versión | `Vx.y`; una versión nueva es un archivo nuevo, las anteriores se conservan | |
| Cabecera SCAD | `// P00-PRnn Vx.y · título · mm · PROPUESTA|ANTECEDENTE sin ensayo físico` | comprobada por `comprobar-probetas.cjs` |

## Variantes de la caja C00-CAJA (300 × 250 × 100 mm)

| Variante | Qué es | Piezas y probetas | Estado | Archivos |
|---|---|---|---|---|
| **BASTIDOR** | Listones 20 × 20 mm permanentes y placas de 5 mm desmontables; sin laterales abatibles. Es la dirección vigente. | P00-P, PR06, PR07 | Propuesta, sin ensayo | [composicion-bastidor.md](composicion-bastidor.md) |
| **ENCAJES** | Placas con lengüeta, canal y escuadras P00-E. Composición anterior. | P00-P, P00-E, PR02, PR04 | Antecedente | [composicion-caja.md](composicion-caja.md) |
| **BISAGRAS** | Laterales abatibles; variante aparte, no se combina con BASTIDOR sin decidirlo. | P00-B01 (referencia), P00-B02 (en revisión) | B02 con bloqueos abiertos de la auditoría; congelada | [composicion-caja.md](composicion-caja.md) |

## Reglas

1. ID nuevo o versión nueva: lo propone la sesión que diseña y lo registra el orquestador en el catálogo antes de enlazarlo en el taller.
2. Nunca se sobrescribe una versión: se añade otra y se marca la anterior como antecedente.
3. Todo texto debe diferenciar propuesta, función implementada y ensayo físico; no se afirma validación sin un registro de ensayo.
4. Pendiente de unificar: los IDs de las piezas P00-P/E/B/SM se registran hoy solo en sus fichas; falta un catálogo equivalente al de probetas.
