# Dirección del robot económico · Prototipo 00

03/12/2026 · Decisiones y puntos abiertos indicados por David. El desarrollo inmediato sigue siendo el Taller 3D con P00-P como primera pieza; este documento orienta el diseño posterior del robot.

## Punto de partida

- Las dimensiones globales del robot todavía se determinarán según las piezas, las funciones, la estabilidad y el coste.
- Priorizar la reutilización de piezas disponibles. Su existencia, estado y compatibilidad se comprobarán individualmente; no se presupone que una pieza candidata ya esté disponible.
- David dispone de un Arduino y quiere utilizarlo como controlador. El modelo, alimentación, entradas y salidas y su adecuación a los actuadores quedan por comprobar. El control de alto nivel y Ollama mantienen su estudio separado; no se supone que el Arduino ejecute Ollama.
- La base prevista tiene dos ruedas motrices y una rueda loca. Se revisará si las piezas disponibles sirven; motor, reductora, rueda, interfaz y capacidad de carga están pendientes de identificación y ensayo.
- El uso previsto es principalmente en suelo liso de casa, con cierta capacidad para enfrentarse a irregularidades; los obstáculos concretos y las prestaciones siguen por definir. Está en estudio una caja inferior de 300 × 250 × 100 mm exteriores, sin ruedas ni columna; la decisión final está pendiente de comprobar espacio interior, anchura total y estabilidad. Se estudian ruedas motrices de 60 mm; su aptitud y el paso por desniveles no están verificados.
- El cuerpo tendrá una columna vertebral que gira. Su eje, recorrido, accionamiento, soporte, bloqueo y cableado quedan por definir.
- Caja inferior: batería en el interior con acceso trasero para cambiarla y alcanzar conexiones; el Arduino puede colocarse en otro lugar. La columna se fija sobre la caja con anclaje lateral e incorpora el giro de cadera. Resolver la estructura y el acceso sin exigir desmontar la columna, y definir la disposición exacta con las piezas reales. La propuesta de 300 × 250 × 100 mm exteriores continúa pendiente de verificación, no cerrada.
- Incorporará brazos mínimos; su número de articulaciones, función, carga y accionamiento siguen abiertos.
- Tendrá una cabeza cuya forma, contenido y función están por definir.

## Inventario y verificaciones posteriores

Para cada componente reutilizable registrar identificación o fotografías cuando existan, cantidad, estado, medidas, tensión, conexiones y documentación; distinguir datos medidos de hipótesis. Comprobar motor y controlador de potencia, corrientes, batería, carga sobre ruedas, estabilidad, giro de la columna y esfuerzos de los brazos antes de dimensionar la estructura. Registrar también las piezas que falten y sus alternativas con costes comprobables.

La misión candidata y las cifras del [borrador anterior](README.md) siguen siendo hipótesis; no fijan las dimensiones ni sustituyen estas decisiones. Mantener el estudio del umbilical y las dos vías de desactivación física solicitadas previamente; su arquitectura e independencia aún no se han validado.
