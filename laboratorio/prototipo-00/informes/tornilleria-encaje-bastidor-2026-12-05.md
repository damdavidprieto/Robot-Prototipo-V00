# Informe · Selección de tornillería para el bastidor P00 frente a las fichas disponibles

**Fecha:** 05/12/2026 · **Estado:** análisis documental. Sin ensayos, sin compra y sin cambios de geometría. `validacionFisica: 'no ensayada'`.

**Actualización de trazabilidad 06/12/2026:** esta es la evaluación histórica. La caja vigente del Taller usa la variante de esqueleto descrita en §6. [PR07 V0.2](../probetas/P00-PR07-union-listones-v02.scad) representa ahora su dirección de tornillo listón/montante, y [PR08 V0.1](../probetas/P00-PR08-empalme-liston-v01.scad) aísla el empalme L-E1. Son modelos conceptuales: no cambian la falta de selección de tornillo/material ni aportan ensayo físico. Las menciones a PR07 y a empalmes sin modelo en el análisis del 05/12 se refieren al estado anterior.

## 1. Conclusión

| Montaje | ¿Hay encaje con las fichas? | Pieza propuesta (candidata) |
|---|---|---|
| **A. Placa exterior 5 mm → listón 20 × 20** (cabeza visible, enrasada) | **Sí** | Bossard ecosyn® plast **BN 2041, Ø3 × 12** (art. 3757661) como primera opción; **Ø3 × 14** (3757662) como alternativa de ensayo |
| **B. Listón → montante, cabeza oculta** (bastidor permanente) | **No**, con la geometría actual | Ninguna variante de las fichas. Ver §4 para las alternativas, que requieren decisión de Diseño |

## 2. Fuentes y datos usados

Las variantes se consultaron el 05/12/2026 en el índice público de variantes de Bossard España (el mismo que usa la ficha web). En las tres familias, para Ø nominal 3 y 4 mm:

| Familia | Huella / material | Longitudes Ø3 (mm) | Longitudes Ø4 (mm) | Cabeza Ø3: dk máx. / k máx. | Cabeza Ø4: dk / k |
|---|---|---|---|---|---|
| [BN 82427](https://www.bossard.com/es-es/eshop/tornillos-autorroscantes-para-plastico/ecosyn-plast/p/82427/) | Pozidriv Z · acero cincado | 8, 10, 12, 14, 16, 20, 25 | 8–25 | 5,5 / 1,65 | 8,4 / 2,7 |
| [BN 2041](https://www.bossard.com/es-es/eshop/tornillos-autorroscantes-para-plastico/ecosyn-plast/p/2041/) | Hexalobular · acero cincado | 8, 10, 12, 14, 16, 20, 25 | 8–25 | 5,5 / 1,65 | 8,4 / 2,7 |
| BN 2042 | Pozidriv Z · inoxidable A2 | 8, 10, 12, 16, 20, 25 | 10–25 | 5,5 / 1,65 | 8,4 / 2,7 |
| EJOT DELTA PT® WN5454 | — | No consultable: la web devolvió 403 | — | — | — |

**Longitud máxima disponible en las tres familias: 25 mm.** La ficha y la disponibilidad pueden cambiar. Las cotas son máximas de catálogo, no medidas.

Geometría del bastidor ([composicion-bastidor.md](../composicion-bastidor.md)): envolvente de 300 × 250 × 100 mm, placas de 5 mm, listones de 20 × 20 mm, cuatro montantes de esquina, uniones del bastidor ocultas y caras interiores lisas.

## 3. Montaje A: placa → listón (hay encaje)

- Con la cabeza avellanada dentro de la placa de 5 mm (k = 1,65 < 5 mm), la longitud roscada que entra en el listón es aproximadamente L − 5 mm: **7 mm con L = 12** (≈ 2,3 d) y **9 mm con L = 14** (≈ 3 d). Ambas longitudes caben con holgura en los 20 mm del listón y no lo atraviesan.
- Con el taladro en el eje de una cara de 20 mm, la distancia al borde es de 10 mm (≈ 3,3 d).
- Se prefiere **BN 2041** a BN 82427 por la huella hexalobular: transmite mejor el par y reduce el riesgo de que la herramienta se salga de la huella. Esto importa porque las placas son desmontables y se montarán y desmontarán varias veces. BN 2042 (inoxidable) solo tiene sentido si el entorno lo exige.
- Ø4 no aporta nada aquí: su cabeza de 8,4 mm ocupa demasiado en un listón de 20 mm y en el avellanado de una placa de 5 mm.
- **Pendiente:** el diámetro piloto y la profundidad para el plástico impreso concreto. Las recomendaciones del catálogo se basan en piezas moldeadas, así que se determinarán con probetas (ver [inventario-p00-p.md](../inventario-p00-p.md), procedimiento de ensayo).

## 4. Montaje B: listón → montante oculto (no hay encaje)

Para que la cabeza quede oculta y la cara interior lisa, el tornillo entra por la cara exterior del listón, atraviesa su sección de 20 mm y penetra en el montante.

| Variante más larga | Longitud que atraviesa el listón | Penetración en el montante | En diámetros |
|---|---|---|---|
| Ø3 × 25 | ≈ 20 mm | ≈ 5 mm | ≈ 1,7 d |
| Ø4 × 25 | ≈ 20 mm | ≈ 5 mm | ≈ 1,25 d |

Ningún tornillo de las fichas consigue una penetración de al menos unos 2 d en el montante. Ese criterio es orientativo para el montaje directo en plástico: el valor aplicable al material impreso está sin confirmar, y nada de esta tabla está ensayado. Además, la punta del tornillo no forma rosca completa, así que el agarre real sería todavía menor. Hacen falta al menos unos 6–8 mm útiles en el montante: Ø3 con L ≥ 28–30 mm, longitud que no existe en estas familias.

### Alternativas (requieren decisión de Diseño; no se ha aplicado ninguna)

1. **Caja (contrataladro) en el listón.** Enterrar la cabeza unos 10–12 mm en un alojamiento cilíndrico de Ø ≥ 6 mm, que después tapa la placa exterior. El tramo sujeto baja a unos 8–10 mm, y BN 2041 Ø3 × 16 o × 20 da de 6 a 10 mm de agarre. Es el cambio más pequeño y mantiene la familia elegida, pero modifica la geometría del listón y el asiento de la cabeza deja de ser cónico.
2. **Tornillo métrico M3 con inserto roscado termofijado** en el montante. Permite montar y desmontar sin desgastar el plástico, y se combina con la caja del punto 1. Requiere una ficha nueva del inserto y del tornillo (ISO 10642 o similar, de 25–30 mm).
3. **Otra familia con L ≥ 30 mm** para plástico (por ejemplo, otras gamas de rosca PT o tipo Plastite). Hay que buscar una ficha nueva: no está en el inventario.
4. **Pieza de esquina** (escuadra interior o nudo impreso). Contradice la preferencia actual de unión directa; ver [estudio-esquina-p00e.md](../estudio-esquina-p00e.md).

**Recomendación:** combinar las alternativas 1 y 2 y ensayarlas en una probeta antes de cambiar el modelo. La alternativa 1 por sí sola es la vía más barata si se mantiene el montaje directo en plástico.

## 5. Efecto en el inventario

- La selección del montaje A se añade como candidata en [inventario-p00-p.md](../inventario-p00-p.md). No acredita compra ni existencias.
- El montaje B queda **sin pieza seleccionada** hasta que Diseño decida entre las alternativas del §4.
- La vista del esqueleto no debe presentar como encajados tornillos del montaje B original con cotas de estas fichas; véase la variante conceptual posterior del §6.

## 6. Variante conceptual posterior mostrada en el esqueleto

La composición del esqueleto estudia una dirección distinta a la del montaje B y a la probeta PR07: la cabeza entra desde la cara exterior del **montante**, atraviesa su zona de paso y el tornillo formaría rosca en un **piloto ciego del extremo del listón**. Representa BN 2041 Ø3 × 20 solo como candidato condicionado a rebajar la cabeza unos 10 mm en el montante. En la geometría mostrada, la longitud avellanada de 20 mm incluye 1,65 mm de cabeza: quedan unos 8,35 mm de penetración nominal en el listón, antes de descontar la punta sin rosca completa. Eso no demuestra longitud de rosca efectiva, distancias a borde, ausencia de interferencias ni resistencia. El visor y los presets de Piezas muestran los huecos con cotas de estudio: piloto Ø2,5 × 14 mm de PR07, paso Ø3,4 mm y alojamiento Ø6 × 10 mm. Ninguna de esas cotas está seleccionada para FDM. Esta variante requiere revisar los alojamientos y ensayar antes de seleccionar una referencia para el montaje.

La división posterior de los ocho listones añade ocho empalmes de lengüeta y alojamiento. Los 16 tornillos candidatos anteriores corresponden solo a los extremos listón/montante; **no retienen estos empalmes**. La selección de un sistema de retención para cada empalme y su ensayo siguen pendientes.
