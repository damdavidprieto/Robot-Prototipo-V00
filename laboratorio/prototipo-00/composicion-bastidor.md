# Caja con bastidor interno · propuesta de estudio

**Actualización 07/12/2026 · impresora objetivo:** la Bambu Lab A1 tiene un volumen nominal de 256 × 256 × 256 mm. Con la reserva conservadora de 5 mm por lado, la zona XY de referencia es 246 × 246 mm. El modelo actual usa ocho listones enteros de 250 o 200 mm y cuatro montantes; el tramo de 250 × 20 mm requiere una orientación diagonal candidata de 45° (huella aproximada 191 × 191 mm). Las placas laterales de 240 × 90 × 5 mm son enteras; los paneles de 300 mm siguen divididos. Hay que confirmar las orientaciones y laminados en Bambu Studio. PR08 sigue opcional, fuera del esqueleto predeterminado.

05/12/2026. La dirección solicitada es una caja sin laterales abatibles, con placas exteriores desmontables y un bastidor de listones permanente. Las superficies interiores del bastidor deben ser lisas y las fijaciones de sus uniones quedar ocultas. Las cabezas de fijación de las placas deben quedar visibles y enrasadas con las caras exteriores. La composición anterior y sus archivos se conservan como antecedentes.

La caja del Taller usa este esqueleto como componente estructural compartido con la vista «Esqueleto de la caja». La vista propone una envolvente exterior de 300 × 250 × 100 mm, placas nominales de 5 mm y listones de sección 20 × 20 mm. La geometría se obtiene de `modelo-caja-p00.js` y `geometria-caja-bastidor.js`: cuatro montantes de 90 mm y ocho listones a tope, cuatro de 250 mm y cuatro de 200 mm. Se limita a marcos perimetrales y cuatro montantes de esquina, sin travesaños interiores. Las juntas centrales de las placas no tienen apoyo definido: hay que resolverlas sin dar por válida una fijación en el aire. Es un esquema de distribución, no un despiece fabricable. Las marcas de cabezas son orientativas: no representan un patrón aprobado ni tornillos reales.

En las vistas de las placas exteriores se usa como referencia visual PLA Basic blanco jade (código 10100). El bastidor mantiene un tono separado porque su material previsto es aluminio; no se le asigna un código de filamento. Las marcas rojas de atención representan PLA Basic rojo (código 10200) solo como aproximación en pantalla, no como marcas que deban imprimirse.

## Fijaciones y montaje pendientes

La vista señala en rojo —muestra aproximada de PLA Basic rojo, código 10200— posibles entradas para tornillos por las caras exteriores del bastidor: una familia hacia los extremos de los listones laterales y otra hacia los montantes. Las posiciones se han desplazado entre sí para estudiar el acceso; las placas las cubrirían después del montaje. Son marcas de atención, no taladros ni un diseño comprobado. No se ha decidido añadir una pieza de esquina: la unión directa es la primera alternativa para estudiar, siempre que resulte montable y suficientemente resistente.

- Seleccionar una unión de listones que pueda montarse antes de cerrar las caras y deje las cabezas ocultas y las superficies interiores lisas. Definir accesos de herramienta, receptores, secuencia y cómo se asegura su carácter permanente. No se ha demostrado una solución.
- Elegir tornillos comerciales de cabeza avellanada y receptores compatibles, con ficha y longitud concretas. Diseñar el avellanado en cada placa y el anclaje en cada listón; verificar espesor útil, tolerancias, extracción repetida y acceso. Un paso orientativo para M3 no es una rosca ni una selección de producto.
- Los listones se representan ahora enteros para la cama de la A1. Los de 200 × 20 mm caben alineados con el margen de referencia; los de 250 × 20 mm requieren orientación diagonal candidata. La geometría de empalme L-E1 y [PR08 V0.1](probetas/P00-PR08-empalme-liston-v01.scad) se conserva para comparación, sin tornillo, material, ajuste ni resistencia seleccionados o ensayados; ya no forma parte del esqueleto predeterminado.
- Repartir los apoyos y las fijaciones de forma que cada una de las placas divididas se pueda desmontar sin retirar otras. Comprobar interferencias, herramientas, rigidez y cargas con los componentes reales.

No se han generado piezas mecanizadas ni comprobado fabricación, resistencia o montaje físico. El visor no sustituye un modelo de fabricación. Para la relación actual de las probetas con este esqueleto, véase [revisión de probetas 06/12](probetas/revision-probetas-2026-12-06.md); la [revisión del 05/12](probetas/revision-probetas-2026-12-05.md) conserva el estado anterior.

## Rigidez y capacidad de carga estimadas en PLA (05/12/2026)

**Revisión pendiente:** los cálculos que siguen se hicieron para un vano anterior de unos 260 mm. La geometría compartida actual usa listones de 250 y 200 mm entre montantes; sus cifras de carga y flecha no deben aplicarse a esta composición sin recalcular el vano efectivo y las uniones.

**Estado:** estimación analítica de orden de magnitud. **No está ensayada** (`validacionFisica: 'no ensayada'`). Sirve para dimensionar y decidir qué ensayar, no como garantía. Cálculo de la unión tornillo/montante en el [informe de tornillería](informes/tornilleria-encaje-bastidor-2026-12-05.md).

### Hipótesis histórica de material: PLA estándar de impresora FDM

Estos valores genéricos no son propiedades de PLA Basic ni de PETG Basic y no se deben aplicar a los filamentos del pedido. Para la A1, el plan inicial es iterar en PLA Basic gris y reservar PETG Basic para ensayos funcionales justificados; el lote, perfil de laminado, orientación y resultados físicos siguen pendientes.

| Propiedad | Valor de cálculo | Por qué |
|---|---|---|
| Módulo E | 2 500 MPa | Las fichas de PLA dan unos 2,7–3,5 GPa en probeta moldeada; impreso, baja. |
| Resistencia a tracción en el plano XY | ≈ 30 MPa | Orden habitual en las fichas de PLA. |
| Resistencia entre capas (eje Z) | ≈ 15 MPa | La unión entre capas es el punto débil de la impresión. |
| **Tensión admisible de diseño** | **8 MPa** | Unos 30 MPa / 3,75. Cubre la dispersión de impresión, la fluencia del PLA bajo carga mantenida, las cargas de choque y el envejecimiento. |
| Factor de sección eficaz | 0,7 | Listón impreso con ≥ 4 perímetros y ≥ 40 % de relleno, no macizo. |
| Temperatura máxima de servicio | ≈ 45 °C | El PLA se ablanda hacia 55–60 °C (HDT). No dejarlo al sol ni dentro de un coche. |

Estos valores no proceden de una ficha concreta. Hay que sustituirlos por los del filamento y la impresora reales y confirmarlos con probetas. **Orientación:** los listones se imprimen tumbados, con las capas a lo largo del listón, para que la flexión no abra las capas.

### Geometría de cálculo

Listón de 20 × 20 mm: I = 20·20³/12 = 13 333 mm⁴ y W = 1 333 mm³; con el factor de sección eficaz, I ≈ 9 333 mm⁴ y W ≈ 933 mm³. Vano libre del listón largo entre montantes: unos 260 mm. Placa de 5 mm, vano libre de unos 260 × 210 mm. **Criterio de rigidez:** flecha ≤ vano/300, de modo que la deformación no sea perceptible y no fuerce los tornillos de las placas.

### Resultados por modo de carga

| Elemento y modo | Límite por resistencia (σ = 8 MPa) | Límite por rigidez (flecha ≤ L/300) | Qué manda |
|---|---|---|---|
| Montante a compresión (×4, L = 100 mm) | ≈ 2 200 N por montante (≈ 900 kg el conjunto) | Pandeo de Euler ≈ 23 000 N | No limita: lo que manda son las uniones. |
| Listón largo, carga puntual en el centro | P = 4σW/L ≈ 115 N (11,7 kg) | δ = PL³/48EI → ≈ 55 N (**5,6 kg**) | Rigidez |
| Listón largo, carga repartida | ≈ 230 N (23 kg) | δ = 5WL³/384EI → ≈ 89 N (**9 kg**) | Rigidez |
| Placa superior de 5 mm, carga repartida (apoyada en el borde; Roark, β ≈ 0,39, α ≈ 0,065) | ≈ 635 N (65 kg) | ≈ 94 N (**9,6 kg**) | Rigidez |
| Placa superior de 5 mm, carga puntual en el centro (α ≈ 0,155) | — | ≈ 32 N (**3,3 kg**) | Rigidez |
| Tornillo Ø3 × 12 en el listón, extracción (rosca de 7 mm, τ ≈ 10 MPa) | π·d·l·τ ≈ 660 N → **≈ 220 N** de diseño | — | Por fijación |
| Tornillo Ø3, cortante con aplastamiento en la placa de 5 mm | d·t·σ ≈ 300 N → **≈ 100 N** de diseño | — | Por fijación |
| Descuadre lateral de una cara de 300 mm con unos 8 tornillos | ≈ 800 N (≈ 80 kgf) | — | Tornillos de la placa |

### Capacidad recomendada (uso nominal, con un factor dinámico de 2 sobre los límites de rigidez)

- **Carga repartida sobre la tapa superior: hasta unos 4,5 kg.**
- **Carga puntual en el centro de la tapa: hasta unos 1,5 kg.** Con un travesaño central bajo la tapa, ambos valores aumentan aproximadamente al doble.
- Masa total del robot apoyada sobre la base mediante soportes de ruedas o motor cerca de los montantes: holgada frente a los 5 kg del escenario de cálculo, porque la compresión no limita.
- La carga de misión de 1 kg está dentro de la capacidad con margen.

### Por qué queda rígido (y en qué condiciones)

1. **Un marco de listones atornillados por sí solo no es rígido.** Con una o dos fijaciones por unión, las esquinas giran y la caja se descuadra en paralelogramo. Lo que la vuelve rígida son las **placas exteriores atornilladas a todo el perímetro**, que trabajan como paneles a cortante (diafragmas). Por eso las placas son estructurales aunque sean desmontables: **no hay que circular con más de una placa quitada.**
2. **La separación entre tornillos de placa debe ser ≤ 60–80 mm**, con al menos dos por lado y por placa. Si las placas están divididas, cada trozo debe apoyar en listones por sus cuatro bordes: una junta sin apoyo anula el efecto diafragma de esa cara.
3. **Las uniones ocultas listón/montante** solo tienen que mantener el marco en escuadra durante el montaje. Aun así, con los tornillos de catálogo no hay agarre suficiente, así que se necesita una de las alternativas del informe (caja e inserto M3).
4. **Los listones se muestran continuos** porque la cama A1 permite una orientación candidata para ambos largos. El de 250 × 20 × 20 mm necesita girarse aproximadamente 45° en el plano; la orientación debe confirmarse en Bambu Studio. La lengüeta, el alojamiento y la retención L-E1 quedan solo en el modelo/probeta PR08 opcional, no en la composición predeterminada. Falta seleccionar tornillo y material para las uniones a montante, revisar el acceso bajo cada placa y ensayar el conjunto.
5. **La flexión manda sobre la rotura.** El PLA aguanta varias veces más antes de romperse de lo que admite el criterio de rigidez, pero bajo carga mantenida fluye. Por eso se diseña a 8 MPa y por flecha.

### Ensayos que validarían estas cifras

Flexión en tres puntos de un listón impreso real (medir la flecha con 2, 5 y 10 kg). Extracción y apriete repetido del tornillo Ø3 × 12 en una probeta. Descuadre de la caja montada, con y sin una placa. Carga mantenida de 4,5 kg durante 72 h sobre la tapa, midiendo la flecha residual.
