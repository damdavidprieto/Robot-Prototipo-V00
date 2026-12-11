# Probetas conceptuales del Prototipo 00

**Revisión actual 07/12/2026:** [esqueleto compartido y probeta de empalme L-E1](revision-probetas-2026-12-06.md). La [revisión del 05/12](revision-probetas-2026-12-05.md) conserva la auditoría anterior y sus decisiones históricas.

04/12/2026 · Catálogo independiente para integrar en el taller. Son modelos OpenSCAD paramétricos en milímetros; ninguna pieza se ha impreso, ensayado ni validado. Los PDF son fichas de propósito y registro. No sustituyen la evaluación de la unión, del diseño o de la seguridad.

Tres estados distintos: **diseño** (propuesta vigente o antecedente conservado), **modelo** (SCAD y vista en el taller) y **ensayo físico** (ninguna probeta ha sido impresa ni ensayada). Catálogo legible por máquina: [catalogo-probetas.json](catalogo-probetas.json); se contrasta con `node ../comprobar-probetas.cjs`. Plantilla para registrar una prueba real: [plantilla-registro-ensayo.md](plantilla-registro-ensayo.md).

| ID | Función | Versiones (modelo) | Ficha | Diseño | Ensayo físico |
|---|---|---|---|---|---|
| P00-PR06 | Fijación desmontable de placa a listón, con receptores de piloto en serie | [V0.2](P00-PR06-placa-liston-v02.scad) · [V0.1](P00-PR06-placa-liston-v01.scad) | [Revisión](revision-probetas-2026-12-05.md) | Propuesta | Ninguno |
| P00-PR07 | Extremo listón/montante, cabeza bajo placa | [V0.2](P00-PR07-union-listones-v02.scad) · [V0.1 anterior](P00-PR07-union-listones-v01.scad) | [Revisión](revision-probetas-2026-12-06.md) | Propuesta | Ninguno |
| P00-PR08 | Estudio opcional de un empalme L-E1 anterior; no se usa en el esqueleto A1 actual | [V0.1](P00-PR08-empalme-liston-v01.scad) | [Revisión](revision-probetas-2026-12-06.md) | Propuesta histórica | Ninguno |
| P00-PR01 | Medir desviación de agujeros y estudiar ajuste geométrico | [V0.1](P00-PR01-taladros.scad) | [PDF](P00-PR01-ficha.pdf) | Propuesta | Ninguno |
| P00-PR02 | Comparar ajuste entre lengüeta y canal | [V0.1](P00-PR02-encaje.scad) | [PDF](P00-PR02-ficha.pdf) | Antecedente | Ninguno |
| P00-PR03 | Comparar rigidez y comportamiento según orientación y proceso | [V0.1](P00-PR03-barra.scad) | [PDF](P00-PR03-ficha.pdf) | Propuesta | Ninguno |
| P00-PR05 | Estudiar el asiento de la reductora; V0.2 compara tres juegos | [V0.2](P00-PR05-asiento-motor-v02.scad) · [V0.1](P00-PR05-asiento-motor.scad) | [Ficha y procedimiento](../p00-sm01-soporte-motor.md) | Propuesta | Ninguno |
| P00-PR04 | Unión de placas con lengüeta, canal y tornillo (caja anterior) | [V0.2](P00-PR04-union-v02.scad) · [V0.1](P00-PR04-union-concepto.scad) | [V0.2](P00-PR04-union-v02.md) · [PDF V0.1](union-fijacion-concepto.pdf) | Antecedente | Ninguno |

PR06, PR07 V0.2 y PR08 estudian interfaces diferentes de la caja con bastidor. PR07 V0.2 reproduce el sentido de entrada listón/montante mostrado en el esqueleto, mientras V0.1 conserva la dirección anterior. PR08 reproduce la sección del empalme propuesto. PR02 y PR04 pertenecen a la composición anterior y se conservan. Ninguna muestra valida la caja ni un tornillo comercial.

## Abrir e integrar

Abrir el SCAD en OpenSCAD, comprobar parámetros en mm, renderizar (F6) y exportar STL; abrir el STL en Bambu Studio, comprobar la escala, orientación, apoyos y envolvente con la A1 (256 × 256 × 256 mm nominales; reserva de referencia de 5 mm por lado XY). La comprobación geométrica rectangular considera orientación alineada y una candidata a 45°; no valida el contorno real, adhesión, laminado ni volumen útil del perfil. En el taller: conservar ID, versión, enlaces al SCAD y al PDF; mostrar como «conceptual, sin validar» y mantener el modelo original como fuente de parámetros. No confundir PR02 con un diseño de unión para el robot: no tiene tornillos ni representa aún la unión de módulos. No sobrescribir revisiones.

Preparar la prueba solo después de seleccionar material y proceso; registrar filamento y lote, boquilla, orientación, capas, perímetros, relleno, temperatura y ambiente, versión del laminador y archivo, masa y observaciones. Identificar piezas y repetir con parámetros conocidos; no inferir resultados para otro filamento u orientación. La herramienta de corte y de medida y sus incertidumbres son responsabilidad del ensayo. Los límites de aceptación, el número de repeticiones y los ensayos con carga se acuerdan antes de cada prueba; no hay criterios aprobados ni resultados físicos en esta carpeta.

La ficha [P00-P-F01](../inventario-p00-p.md) recoge tornillos candidatos, sin medida ni producto seleccionados. La [ficha conceptual de unión y fijación](union-fijacion-concepto.pdf) explica el principio general de dos piezas superpuestas; PR04 explora una posible adaptación a lengüeta y canal, no reproduce exactamente el dibujo de la ficha. El modelo ofrece vista separada y montada, un paso con asiento cónico y un piloto ciego. No incluye el tornillo. Sus cotas son arbitrarias para visualizar el concepto, no representan una variante comercial ni son instrucciones de impresión o montaje. La holgura vertical deja separación bajo la lengüeta y el piloto inicial es muy somero: no se ha demostrado contacto, agarre ni capacidad de apriete. Antes de preparar una probeta física hay que seleccionar referencia y material, definir el apoyo y la longitud de acoplamiento, dimensionar piloto y asiento con la ficha aplicable y revisar el diseño. No usar estos agujeros como pilotos definitivos.

PR04 V0.2: [dos fragmentos con apoyo nominal y cierre interior](P00-PR04-union-v02.scad) · [ficha](P00-PR04-union-v02.md). Antecedente para el bastidor actual; V0.1 conservada y ninguna de las dos está validada.
