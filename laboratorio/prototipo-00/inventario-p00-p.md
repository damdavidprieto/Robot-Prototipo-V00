# Inventario de elementos no impresos — P00-P

**Fecha de consulta:** 03/12/2026 · **Estado:** primera ficha para estudio y revisión independiente. P00-P es la placa de montaje del Prototipo 00. El cierre desmontable acordado se describe en [decisiones de P00-P](propuesta-taller-3d-x0.md). Una ficha de familia comercial no acredita compatibilidad, compra ni existencias en el taller. Identificador interno provisional: **P00-P-F01**.

**Ampliación de mercado:** el [catálogo de tornillería del Prototipo 00](tornilleria/README.md) compara variantes concretas, costes publicados y comercios físicos de Alcalá. Esta ficha inicial conserva su análisis; las fichas nuevas son investigación, no selección.

## P00-P-F01 · Tornillo avellanado formador de rosca para plástico

**Función:** fijar de forma desmontable una unión de módulos impresos con machihembrado, formando rosca en un agujero piloto del módulo receptor. Cabeza enrasada o ligeramente por debajo de la cara útil. El montaje debe definir qué módulo tiene agujero de paso y avellanado y cuál recibe la rosca, sin atravesar una zona crítica ni impedir el cierre.

| Campo | Estado |
|---|---|
| Cantidad por unión y por revisión | Pendiente de geometría, cargas y acceso. |
| Material impreso, orientación y proceso | Pendientes; no extrapolar sin ensayo los datos de piezas moldeadas a impresión FDM. |
| Diámetro y longitud del tornillo | Pendientes de espesor, acoplamiento, agujero ciego o pasante y ficha de variante. |
| Material y acabado del tornillo | Pendientes de selección y entorno. |
| Diámetro y profundidad de piloto, avellanado y paredes | Pendientes de fabricante, material real, geometría y probetas. |
| Existencias físicas, masa y coste total | No verificados. |
| Selección, compra y validación física | Ninguna realizada; supervisor revisará la selección y pruebas. |

### Candidato principal de investigación: Bossard ecosyn® plast BN 82427

Familia de tornillos de montaje directo en termoplásticos con cabeza avellanada plana, huella Pozidriv Z y acero endurecido con recubrimiento zincado. El [catálogo del fabricante](https://media.bossard.com/sg-en/-/media/bossard-group/website/documents/brochures/brochures-products-english/ecosyn-plast-en.pdf) describe la geometría específica de rosca para termoplásticos y da una tabla de dimensiones. La [ficha de familia BN 82427](https://www.bossard.com/global-en/eshop/direct-assembly-screws-for-plastics/ecosyn-plast/p/82427/) permite consultar variantes. La referencia BN identifica una familia comercial; no es una selección de variante. La documentación menciona cabeza conforme a ISO 7050: **esa referencia describe la cabeza**, no prueba que la rosca completa sea ISO 7050.

El catálogo muestra diámetros nominales de 2,2; 2,5; 3; 3,5 y 4 mm, y una matriz de longitudes cuya disponibilidad depende de la variante. A título de ejemplo dimensional, para diámetro nominal 3 mm publica diámetro máximo de cabeza **5,5 mm** y altura máxima **1,65 mm**; no son medidas elegidas para P00-P. Confirmar longitud concreta, ángulo y cotas de la variante, tolerancias y plano actualizado antes de modelar el asiento. El catálogo incluye recomendaciones de piloto y profundidad para materiales concretos basadas en ensayos con piezas moldeadas y recomienda comprobar las primeras piezas; no se asigna un piloto para el plástico impreso aún no decidido. La ficha y catálogo pueden cambiar.

**Precio y disponibilidad:** no se pudo verificar una oferta de una variante concreta para España con IVA, portes, cantidad mínima y stock; pendientes de consulta. Bossard es fabricante/proveedor de referencia, no se acredita acceso de compra ni entrega. Consultar la referencia exacta y una segunda vía compatible antes de cualquier compra.

### Alternativas documentadas

| Familia | Evidencia y diferencia | Pendientes |
|---|---|---|
| [Bossard ecosyn® plast BN 2041](https://www.bossard.com/global-en/eshop/direct-assembly-screws-for-plastics/ecosyn-plast/p/2041/) | Avellanado 90°, huella hexalobular, rosca completa; acero endurecido zincado. Misma familia de montaje directo para plásticos. | Variante y dimensiones completas, herramientas, precio, existencias y envío. |
| [EJOT DELTA PT® WN5454](https://www.ejot.com/Industrial-Fasteners-Division/Products/DELTA-PT%C2%AE/p/VBT_DELTA_PT) | Fabricante describe formación de rosca en termoplásticos; WN5454 es cabeza avellanada plana con huella TORX PLUS/AUTOSERT. WN es denominación propia del fabricante. | Plano y variante exacta, ángulo, medidas, material, herramienta compatible, proveedor y oferta. No asumir intercambiabilidad geométrica. |
| [Bossard ecosyn® plast BN 2042](https://www.bossard.com/global-en/eshop/direct-assembly-screws-for-plastics/ecosyn-plast/p/2042/) | Avellanado 90°, Pozidriv, acero inoxidable A2. | Dimensiones de variante, capacidad y selección con material impreso, oferta y disponibilidad. |

Las familias son **candidatas**, no equivalentes comprobados. No atribuir a un tornillo métrico corriente la capacidad de formar rosca en plástico solo por su diámetro o apariencia.

## Probeta y criterios propuestos — sin ensayar

1. Definir referencia y variante, material y lote, orientación, perímetros, relleno, parámetros de impresión y geometría real de unión. Preparar varias probetas con diámetros piloto y avellanados identificados, elegidos a partir de la ficha específica; registrar cotas diseñadas y medidas, espesor bajo asiento, borde, profundidad y longitud de rosca efectiva. Incluir agujero de paso apropiado en la pieza sujeta y acceso de herramienta.
2. **Ajuste y enrase:** comprobar alineación del machihembrado y cierre sin holgura excesiva ni interferencia; medir protrusión o hundimiento de cabeza respecto a la superficie. El límite numérico y tolerancia de medición deben acordarse antes de aceptar.
3. **Apriete:** con herramienta y método controlados apropiados, registrar par de formación, par de asiento y aparición de daño o pérdida de agarre; determinar ventana de montaje con ensayos sobre muestras separadas, sin fijar un par a partir de esta ficha. Inspeccionar fisuras, delaminación y deformación, especialmente junto al avellanado y borde.
4. **Desmontaje:** definir previamente número de ciclos y criterio mínimo de retención; volver a montar en la rosca formada y registrar par, juego, desgaste y daño en cada ciclo. Valorar insertos u otra unión si el uso repetido degrada el plástico.
5. Registrar fecha, operador, instrumento, resolución e incertidumbre cuando se conozca, número de muestras, resultados, fotografías y desviaciones. El supervisor contrasta el informe antes de seleccionar o declarar aceptable la unión.

### Siguiente dato para decidir

Primero hace falta conocer el **material y la geometría de la zona de unión de P00-P**, en particular el espesor disponible. Después se podrá investigar una medida concreta y diseñar su probeta, sin resolver anticipadamente las demás decisiones de David.

## Selección candidata por montaje (05/12/2026)

Detalle y cálculo en el [informe de encaje de tornillería](informes/tornilleria-encaje-bastidor-2026-12-05.md).

| Montaje | Candidata | Estado |
|---|---|---|
| Placa 5 mm → listón 20 × 20 | Bossard ecosyn® plast BN 2041 Ø3 × 12 (art. 3757661); alternativa Ø3 × 14 (3757662) | Candidata documental; no ensayada ni comprada |
| Listón → montante, cabeza oculta | **Sin encaje** en BN 82427, 2041 ni 2042 (L máx. 25 mm) | Pendiente de decisión de Diseño |
