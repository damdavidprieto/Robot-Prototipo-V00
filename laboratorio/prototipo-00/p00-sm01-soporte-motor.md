# P00-SM01 · soporte conceptual para NFP GM37-555-1221 90:1

## Cuna V0.7 y abrazadera V0.3 · cierres más separados

La [abrazadera V0.3](p00-sm01-abrazadera-v03.scad) y la [cuna V0.7](p00-sm01-cuna-v07.scad) desplazan cada tornillo de cierre 2 mm hacia fuera: centros en Y=1,5 y 50,5 mm, separados 49 mm. Conservan pasos Ø3,4 mm en abrazadera y Ø3,2 mm en cuna, ambos nominales. La cuna añade refuerzos laterales para rodear los alojamientos de tuerca desplazados. Las orejetas y sus agujeros conservan la posición anterior. En planta, el margen nominal entre cada alojamiento hexagonal y el agujero de anclaje más próximo es aproximadamente 2,1 mm; falta verificar la resistencia, las tolerancias, el apoyo de las cabezas y el acceso de herramientas, especialmente por la cercanía de las fijaciones. Las piezas siguen siendo de estudio, no validadas para fabricación o servicio.

## Cuna V0.6 y abrazadera V0.2 · agujeros revisados

La [abrazadera V0.2](p00-sm01-abrazadera-v02.scad) mantiene las posiciones de los tornillos de la cuna V0.6 y extiende 4 mm hacia fuera cada pie. Los pasos de la abrazadera pasan de Ø3,2 a Ø3,4 mm como holgura nominal de estudio para M3; los de la cuna siguen en Ø3,2 mm. Al nivel inferior del pie, el margen nominal más pequeño entre agujero y borde interior es 2,1 mm; hacia el extremo exterior es 5,8 mm. La envolvente de la abrazadera es 24 × 60 × 22,7 mm. La resistencia, holgura real, apoyo de arandelas y acceso a los tornillos de anclaje de las orejetas siguen pendientes de comprobar.

La cuna conserva los alojamientos inferiores de tuerca de V0.6, con margen nominal mínimo muy reducido (0,325 mm): esta revisión **no resuelve ese punto débil**. No usar para cargas de servicio sin rediseño y ensayo. El visor aproxima los agujeros; el SCAD define el corte real.

## Cuna V0.6 y abrazadera V0.1 · conjunto anterior

La [cuna V0.6](p00-sm01-cuna-v06.scad) y la [abrazadera independiente V0.1](p00-sm01-abrazadera-v01.scad) comparten un asiento nominal Ø37,4 mm y dos pasos verticales Ø3,2 mm, centrados en X=12 y Y=3,5/48,5 mm (separación 45 mm). La abrazadera tiene 24 mm de largo y arco de 4 mm de espesor. Son valores de estudio para tornillos M3, no ajustes validados. Los dos pasos Ø4 mm de las orejetas siguen siendo independientes para fijar la cuna a la placa.

La cuna incorpora dos alojamientos hexagonales inferiores nominales de 5,5 mm entre caras y 3 mm de profundidad para tuercas M3: deben colocarse antes de fijar la cuna a la placa. La accesibilidad, tolerancias de impresión, arandelas, longitud de tornillo y montaje real están pendientes. La tuerca queda cerca del borde: comprobar el material residual y rediseñar si no es suficiente; no aplicar cargas de servicio. Sin junta de apriete, la holgura diametral de 0,4 mm no garantiza sujeción. Falta resolver retención axial, giro por reacción, protección del motor y ensayos. La selección y medidas del motor siguen sin confirmar.

## Revisión V0.5 · unión recta de las orejetas

El [modelo V0.5](p00-sm01-cuna-v05.scad) mantiene las dimensiones de estudio y deja recto todo el borde de cada orejeta junto a la cuna; solo redondea las dos esquinas del extremo exterior. El cuerpo y las orejetas forman una sola pieza. Pendientes las mismas comprobaciones de ajuste y resistencia.

## Revisión V0.4 · orejetas redondeadas integradas

El [modelo V0.4](p00-sm01-cuna-v04.scad) mantiene el asiento y añade dos orejetas redondeadas, unidas por solape al cuerpo para formar una sola pieza. La cara inferior es plana y el asiento queda abierto hacia arriba. Valores iniciales: esquinas de radio 4 mm, orejetas de 24 × 12 × 5 mm y pasos Ø4 mm; separación entre centros 63,6 mm y envolvente aproximada 24 × 75,6 × 20 mm. Son medidas paramétricas de estudio, pendientes de ajuste a la placa, tornillería y motor reales. La retención del motor y la resistencia siguen sin validar.

## Revisión V0.3 · propuesta anterior con orejetas

El [modelo V0.3](p00-sm01-cuna-v03.scad) conserva el asiento V0.2 y añade dos orejetas laterales para fijar cada cuna a una placa. Cada orejeta parte de 24 × 12 × 5 mm y tiene un paso vertical Ø4 mm centrado; el conjunto ocupa 24 × 76 × 20 mm. La separación entre centros de los pasos es 64 mm. Son **parámetros de exploración**, no una tornillería seleccionada ni un patrón validado para P00-P: la placa necesita sus propias fijaciones compatibles, por definir. Las orejetas no retienen el motor; falta diseñar su sujeción y retención axial.

La configuración prevista tiene dos ruedas motrices y dos motorreductores, uno a cada lado: se necesitan **dos cunas**, una por motor, si se adopta esta solución. La existencia física y la selección del NFP para el Prototipo 00 no están confirmadas. La posición, orientación, accesibilidad y separación entre ambas dependen de la base, ruedas, ejes y apoyos aún por definir. No hay comprobación de resistencia, interferencias ni ensayo físico; medir el motor y definir las cargas y la unión antes de fabricar.

## Revisión V0.2 · solo cuna, conservada

Por decisión de David, el [modelo V0.2](p00-sm01-cuna-v02.scad) contiene únicamente la cuna, sin base, agujeros ni ranuras. Mide 24 × 52 × 20 mm y su asiento de exploración es Ø37,4 × 24 mm para la reductora representada de Ø37 mm. La fijación a P00-P y la retención del motor están pendientes de diseño y ensayo. Esta revisión se conserva sin alterar y no está validada para fabricación. La probeta PR05 sigue siendo una muestra distinta de 12 mm de largo.

## Revisión anterior V0.1 · conservada como historial

El texto que sigue describe la versión anterior con base, conservada para no perder la revisión. No corresponde a las revisiones posteriores.

04/12/2026 · V0.1, **estudio paramétrico no listo para fabricar ni validado**. [Modelo OpenSCAD](p00-sm01-soporte-motor.scad) y [probeta PR05](probetas/P00-PR05-asiento-motor.scad). La [rueda V00](../../Robot_Modular/prototipo_rueda_v00/prototipo_rueda_v00.md) documenta la variante NFP 90:1 y un reductor de 24 mm de largo; el visor histórico representa Ø37 mm. Son referencias previas del proyecto, no medidas verificadas del ejemplar. Confirmar con el ejemplar y su ficha exacta antes de fabricar.

## Concepto e interfaces

Cuna semicilíndrica abierta para el exterior de la carcasa de reductora, fijada por correas comerciales desmontables que atraviesan la base. No pretende usar un supuesto patrón de tornillos frontal ni apoyar sobre encoder, tapa trasera, cables, eje o partes giratorias. La elección de correas, protección de la carcasa, tensión, fricción y retención axial quedan pendientes. La cuna no sustituye un apoyo de rueda si la carga radial del eje excede la admisible; verificar hoja de datos, reacciones, esfuerzos de giro y alternativas de apoyo externo. No asumir que una abrazadera mantiene la alineación o resiste el par de reacción.

| Referencia | Valor inicial | Estado |
|---|---:|---|
| Envolvente del cuerpo de reductora | Ø37 × 24 mm | Dimensión histórica representada; verificar diámetro, longitud, superficie, salientes y tolerancia. |
| Asiento | Ø37,4 × 24 mm; centro Z 25 mm | Hipótesis: diámetro 37 + 0,4 mm de juego diametral; no ajuste aprobado. |
| Base | 60 × 60 × 5 mm | Propuesta en mm; cabe en la zona XY de referencia de la A1 (246 × 246 mm con 5 mm de margen por lado); laminado pendiente. |
| Fijación a placa | 4 pasos Ø5,5 mm, centros en X/Y 10 y 50 mm | Retícula propuesta de 40 × 40 mm; agujeros por añadir a P00-P, que abre vacía. No prueba compatibilidad con una placa real o tornillo M5. |
| Correas | 4 ranuras 8 × 4 mm | Reserva conceptual, dos extremos por correa. Correas, guiado, espesor, acceso y contacto por definir; no están dibujadas ni incluidas. |
| Motor y apoyo exterior | Eje de motor paralelo al eje X de la base | La forma de su salida, longitud útil, posición de rueda y necesidad de apoyos son pendientes. |

Origen en esquina inferior de la base: X de 0 a 60, Y de 0 a 60 y Z de 0 a 25 mm. Reductora representada entre X=18 y 42, centrada en Y=30 y Z=25. Dejar espacio libre para carcasa, encoder, conector y eje; el modelo **no** incorpora ni verifica esos elementos. Los agujeros de base son pasantes, con tornillos, arandelas y tuercas o receptores por definir. Inspeccionar que las ranuras queden separadas de agujeros y bordes, y que las correas no cubran cables ni se deslicen sobre una junta o superficie prohibida por el fabricante.

## Probeta y secuencia pendiente

PR05 reproduce solo una sección de la cuna: 12 × 48 × 25 mm y asiento Ø37,4, geometría hipotética. No incluye ranuras de correas ni carga de servicio. Antes de probar, identificar el motor, medir con calibre diámetro y superficie admisible, y preparar una serie de diámetros con variaciones acotadas; registrar filamento, orientación, perímetros, temperatura y resultado. Con motor sin alimentar, comparar asiento, interferencias y estabilidad sin forzar ni apoyar sobre eje o encoder. No apretar correas sobre el motor hasta identificar superficies y límites admisibles.

Luego construir una muestra completa y verificar separación de tornillos y ranuras, secuencia de montaje, retención axial, calentamiento, vibración y resistencia de la unión; ensayos de giro solo tras revisión de alimentación y parada en banco. Medir carga sobre eje y deformación del soporte, con criterios, instrumentos y condiciones documentadas. Ningún ensayo se ha realizado. Masa, filamento, duración, coste, tornillería, correas y disponibilidad pendientes; referencia comercial y ficha exacta del motor sujetas a revisión independiente. El volumen exterior nominal no incluye motor, cables, tornillos ni margen de impresión.
