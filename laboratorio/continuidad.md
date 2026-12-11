# Alcance y continuidad — 0.1

Instantánea histórica: 03/12/2026. Encargo confirmado: plataforma modular reutilizable y económica; prototipos prioritariamente compatibles con volumen nominal de impresión 180 × 180 × 180 mm; diseño para montaje, separación entre conceptos, componentes comerciales y piezas impresas. Esa referencia de A1 mini quedó supersedida el 07/12/2026 por la Bambu Lab A1 nominal de 256 × 256 × 256 mm. No se ha comprobado el área útil con márgenes, adhesión ni orientación reales en Bambu Studio. No publicar, comprar ni desplegar sin indicación.

## Decisiones y tensiones

- V00 histórico: base de 400 × 400 mm, ruedas impresas Ø250, tracción diferencial y rueda loca. El STL de rueda es probeta; faltan agujeros y verificaciones. Ø250 excede la zona XY de referencia de 246 mm con margen para la A1. Los visores son representaciones, no planos de fabricación.
- Requisito anterior de despeje de 100 mm y pendiente de 10°: conservar como objetivos históricos por reconciliar; la base dibujada con Ø250 declara 97 mm sin carga. La nueva prioridad de economía y tamaño puede exigir objetivos distintos, pero no se ha acordado eliminarlos.
- Hombro histórico: estimación del primer eje 0,43 N·m frente a 0,44 N·m nominal a 6 V, sin herrajes ni carga. No se ha demostrado aptitud para el brazo completo. Véase diseño 01.
- Propuesta de primera función: transportar una pequeña carga pasiva en una bandeja interior entre dos puntos, inicialmente bajo mando humano. La carga, distancias, umbrales, autonomía y ruta son hipótesis pendientes; no se presupone navegación autónoma ni manipulación.
- Interfaz modular candidata: cuadrícula métrica y fijaciones M3/M4, insertos y/o tuercas cautivas, geometría y esfuerzos por decidir con probetas; M5 B6 mantiene compatibilidad con los perfiles históricos mediante adaptador. No hay interfaz normalizada aprobada aún.

## Visualización como objetivo central

El sitio y los visores son parte central del proyecto y permiten seguir la evolución del robot. [Índice de visores](visores.md): conservar las versiones históricas y vincular cada representación a sus hipótesis, inventario y validación. Cada nueva revisión debe explicitar qué cambió y no sustituir la documentación de ingeniería ni los ensayos.

## Próximos pasos

1. Caracterizar entorno y función: masa y dimensiones de carga, puertas, suelo, obstáculos, pendientes, desniveles, distancia, tiempo y presupuesto. Conciliar 100 mm y 10° antes de elegir ruedas.
2. Verificar físicamente material disponible e impresora; medir consumo y coste real de filamento, descarte, electricidad y tiempo; inventariar sin presumir existencias.
3. Cotizar dos configuraciones completas con equivalentes, IVA, transporte, stock, herramientas, repuestos y cantidades de compra; consultar fichas técnicas y licencia específica de cualquier CAD externo.
4. Dimensionar motor y soporte con fuerza, pendiente, adherencia, aceleración, estabilidad y carga lateral; desarrollar una interfaz y probetas que quepan en la impresora. No fabricar piezas estructurales definitivas sin pruebas.
5. Completar arquitectura eléctrica con componentes reales, corrientes continuas/transitorias y regenerativas, capacidad de corte, protecciones, conductores, carga y mecanismo de parada; analizar fallos y ensayar en banco aislado.
6. Elaborar lista de montaje, riesgos y ensayos con criterios cuantificados acordados; medir masa, potencia, temperatura, distancia de parada y autonomía. Comparar previsiones y resultados con fecha.

## Trabajo desde varias conversaciones

Antes de editar: comprobar `git status`, leer este índice y los cambios de la otra conversación. No sobrescribir modificaciones ajenas; registrar decisiones y dudas aquí, con fecha y enlaces. Esta carpeta es el punto de continuidad compartido solo cuando ambas conversaciones acceden a la misma copia o integran cambios de forma explícita. No se ha hecho commit ni sincronización.

Skills: la revisión no ha identificado todavía una tarea repetitiva y estable que justifique crear una skill propia; reconsiderar al cerrar el flujo de fichas o ensayos.

## Incremento 03/12/2026 — Prototipo 00

David ha nombrado el nuevo robot «Prototipo 00» y desea acordar requisitos y nomenclatura con el asesor. [Borrador 0.1 y comparación](prototipo-00/README.md); nada aprobado ni seleccionado. La Rueda V00 es un antecedente distinto. [Entrega para revisión independiente](prototipo-00/entrega-revision.md).
