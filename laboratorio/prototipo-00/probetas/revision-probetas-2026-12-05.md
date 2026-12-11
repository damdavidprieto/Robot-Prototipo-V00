# Revisión de probetas · piezas, composiciones y componentes

05/12/2026. La caja pasa a estudiarse con un bastidor permanente de listones y placas desmontables; esta revisión conserva los modelos y fichas anteriores sin tratarlos como resultados físicos. «Estándar» indica aquí una convención de trabajo común, no una norma certificada ni una medida comercial verificada.

| Probeta | Relación actual | Decisión de revisión | Pendiente |
|---|---|---|---|
| PR01 · taladros | Placas, listones y soportes | Mantener para comparar diámetros impresos; añadir en una revisión futura muestras de pasos y avellanados para la tornillería concreta. | Seleccionar tornillo y material, cotas de cabeza y criterios; no confundir paso con piloto. |
| PR02 · lengüeta y canal | Uniones de encaje históricas | Conservar como referencia, sin asignarla al bastidor nuevo. | Solo reconsiderar si aparece una interfaz de encaje requerida. |
| PR03 · barra | Material y orientación, también informa el estudio de listones | Mantener como comparador no normalizado, sin convertir sus resultados en resistencia del bastidor. | Definir carga, apoyos y variable de comparación. |
| PR04 · unión entre placas | Caja anterior con lengüeta y canal | Conservar V0.1 y V0.2 como antecedentes; no representan la nueva fijación de placas al listón. | Sustituir su aplicación en la caja por una muestra nueva de placa y listón. |
| PR05 · asiento de motor | P00-SM01 y motor NFP histórico | Mantener vinculada al asiento de la reductora. | Confirmar variante y dimensiones reales del motor y ensayar ajuste. |

## Estado por probeta

Tres ejes distintos, que no se mezclan: **diseño** (propuesta o antecedente), **modelo** (qué existe: SCAD y vista del taller) y **ensayo físico** (ninguno en ninguna probeta). El detalle legible por máquina está en [catalogo-probetas.json](catalogo-probetas.json) y lo contrasta `comprobar-probetas.cjs`.

| Probeta | Versión vigente | Diseño | Modelo implementado | Ensayo físico |
|---|---|---|---|---|
| PR01 | V0.1 | Propuesta | SCAD y vista | Ninguno |
| PR02 | V0.1 | Antecedente | SCAD y vista | Ninguno |
| PR03 | V0.1 | Propuesta | SCAD y vista | Ninguno |
| PR04 | V0.2 (V0.1 conservada) | Antecedente | SCAD y vista V0.1 | Ninguno |
| PR05 | V0.2 (V0.1 conservada) | Propuesta | SCAD y vista | Ninguno |
| PR06 | V0.2 (V0.1 conservada) | Propuesta | SCAD y vista | Ninguno |
| PR07 | V0.1 | Propuesta | SCAD y vista | Ninguno |
| Empalme de listón | — | Pendiente de la división de tramos | Ninguno | Ninguno |

## Auditoría del avance previo (05/12/2026)

- PR06 V0.1 es un listón sin receptor: no permite estudiar retención ni desmontajes. Se conserva y se sustituye por V0.2.
- PR06 no tenía vista en el taller ni PR04 V0.2 constaba en la tabla del README. Corregido en esta revisión.
- PR05 V0.1 es una sola sección con un juego de 0,4 mm, mientras la [ficha del soporte de motor](../p00-sm01-soporte-motor.md) pide una serie acotada de diámetros: V0.2 la materializa sin quitar V0.1.
- Cabeceras de los SCAD y versiones en el taller eran inconsistentes; ahora todos los SCAD empiezan con `// P00-PRnn Vx.y · título · mm · estado` (cambio solo de comentario, geometría intacta).
- Las probetas de unión de placas (PR02, PR04) no corresponden al bastidor de listones y placas atornilladas; se conservan como antecedentes.

## Familia propuesta

1. **PR06 V0.2 · placa–listón desmontable:** [modelo](P00-PR06-placa-liston-v02.scad) (V0.1 conservada: [V0.1](P00-PR06-placa-liston-v01.scad)). Listón de 90 × 20 × 20 mm y placa de 5 mm con tres estaciones; cada una combina el paso Ø3,4 mm y el avellanado Ø6,5 mm con un receptor ciego de piloto distinto (Ø2,3 / 2,5 / 2,7 mm, profundidad 12 mm). Los pilotos son hipótesis de exploración, no valores de fabricante: contrastarlos con la ficha del tornillo elegido, que sigue sin seleccionarse. Medir enrase, acceso, retención y desmontajes solo con tornillo y material registrados.
2. **PR07 V0.1 · unión permanente de listones:** [modelo](P00-PR07-union-listones-v01.scad). Un montante de 20 × 20 × 40 mm apoya a tope sobre un listón horizontal de 60 mm; el tornillo entra por la cara exterior del horizontal (cabeza bajo la placa) y termina en un piloto ciego Ø2,5 × 14 mm del montante. Las caras interiores quedan lisas por contacto a tope. Falta comprobar secuencia de montaje, acceso de herramienta y carácter permanente; no se ha comprobado agarre alguno.
3. **Empalme de listón:** sin modelo, a propósito. Se define solo después de seleccionar la solución de división de los tramos que superan la cama. Comparar alineación y montaje; no asumir una capacidad de carga.
4. **PR05 V0.2 · serie de juegos del asiento** ([modelo](P00-PR05-asiento-motor-v02.scad)): tres secciones con juego diametral 0,2 / 0,4 / 0,6 mm sobre 37 mm. El diámetro de 37 mm es el histórico del visor V00, no una medida del ejemplar.

La [plantilla de registro](plantilla-registro-ensayo.md) fija los campos comunes. Cada revisión debe registrar ID y versión, pieza o interfaz a la que corresponde, pregunta, cotas y tolerancias, referencia comercial y ficha cuando aplique, material y orientación, método de medición, resultados y limitaciones. Las dimensiones iniciales de la caja son propuestas compartidas, no resultados. No se han imprimido ni ensayado estas nuevas muestras.
