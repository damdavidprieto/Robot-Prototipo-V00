# Probetas conceptuales del Prototipo 00

04/12/2026 · Catálogo independiente para integrar en el taller. Son modelos OpenSCAD paramétricos en milímetros; ninguna pieza se ha impreso, ensayado ni validado. Los PDF son fichas de propósito y registro. No sustituyen la evaluación de la unión, del diseño o de la seguridad.

| ID | Función | Modelo | Ficha |
|---|---|---|---|
| P00-PR01 0.1 | Medir desviación de agujeros y estudiar ajuste geométrico | [SCAD](P00-PR01-taladros.scad) | [PDF](P00-PR01-ficha.pdf) |
| P00-PR02 0.1 | Comparar ajuste entre lengüeta y canal | [SCAD](P00-PR02-encaje.scad) | [PDF](P00-PR02-ficha.pdf) |
| P00-PR03 0.1 | Comparar rigidez y comportamiento según orientación y proceso | [SCAD](P00-PR03-barra.scad) | [PDF](P00-PR03-ficha.pdf) |

## Abrir e integrar

Abrir el SCAD en OpenSCAD, comprobar parámetros en mm, renderizar (F6) y exportar STL; abrir el STL en Bambu Studio, comprobar la escala, orientación, apoyos y envolvente en el perfil real. Las piezas propuestas caben nominalmente en 180 mm por eje, pero no se ha verificado laminado, apoyos ni volumen útil real. En el taller: conservar ID, versión, enlaces al SCAD y al PDF; mostrar como «conceptual, sin validar» y mantener el modelo original como fuente de parámetros. No confundir PR02 con un diseño de unión para el robot: no tiene tornillos ni representa aún la unión de módulos. No sobrescribir revisiones.

Preparar la prueba solo después de seleccionar material y proceso; registrar filamento y lote, boquilla, orientación, capas, perímetros, relleno, temperatura y ambiente, versión del laminador y archivo, masa y observaciones. Identificar piezas y repetir con parámetros conocidos; no inferir resultados para otro filamento u orientación. La herramienta de corte y de medida y sus incertidumbres son responsabilidad del ensayo. Los límites de aceptación, el número de repeticiones y los ensayos con carga se acuerdan antes de cada prueba; no hay criterios aprobados ni resultados físicos en esta carpeta.

La ficha [P00-P-F01](../inventario-p00-p.md) recoge tornillos candidatos, sin medida ni producto seleccionados. La [ficha conceptual de unión y fijación](union-fijacion-concepto.pdf) explica la idea; su modelo específico sigue pendiente. No usar estos agujeros como pilotos definitivos: seleccionar referencia, sustrato y profundidad y preparar probetas específicas.
