# Prototipo Rueda V00

**Guardado el 29 de noviembre de 2026.** Montaje mecánico de referencia del robot, de la banda de goma al motor, con una unidad por cada lado.

## Montaje

[Visor 3D de la V00](rueda_al_motor_3d.html) · [Despiece](rueda_al_motor_3d.png) · [Detalle de la unión al motor](rueda_union_motor_detalle.png)

El motor hace girar directamente el buje-eje integrado. Los dos KFL003 por lado soportan su tramo Ø17 y se fijan al chasis. La brida del buje centra la rueda en el resalte Ø26 y se atornilla al plato de PETG con cuatro M5 pasantes, arandelas de reparto y tuercas. La tira EPDM cubre el perímetro de la rueda y queda pendiente el ensayo de adhesión y de la junta.

| Elemento por lado | Configuración de la V00 |
|---|---|
| Motor | NFP-GM37-555-1221 con encoder, 12 V CC, 21 W, reductora 90:1 de 24 mm. Catálogo a 12 V: 83 rpm en vacío, 58 rpm a carga nominal y 2,647 N·m por motor. |
| Unión motor–buje | Alojamiento ciego con referencia provisional de salida Ø6 × 12 mm y 7 mm de inserción en el visor. Fijación lateral por definir según el perfil real del eje. |
| Buje-eje integrado | Pieza metálica prevista, con tramo Ø17 para los rodamientos, centrado Ø26 y brida Ø72 × 5 mm. Cuatro pasos Ø5,5 para M5 en círculo Ø56. |
| Apoyo del eje | Dos DHM KFL003 Ø17, ref. 04030205. |
| Rueda | Cuerpo PETG Ø250 × 50 mm, seis radios y plato de 14 mm hacia el chasis. [STL de la probeta](rueda_impresa_250_probeta.stl) con paso Ø26 y los cuatro agujeros de la brida pendientes. |
| Banda | Greendale EP2X50BND, 50 × 2 mm. Unos 0,785 m por rueda sobre el asiento Ø250; Ø254 nominal con goma. |

El [STL del buje corto](buje_motriz_brida_17_probeta.stl) se conserva para comprobar la brida y el centrado. El buje-eje integrado de la V00 está representado en el visor y requiere un plano propio.

## Prestaciones estimadas

- Dos ruedas, radio nominal de 127 mm y transmisión directa. A 58 rpm, 0,77 m/s (2,78 km/h). A 83 rpm en vacío, velocidad equivalente de 1,10 m/s (3,97 km/h).
- Empuje nominal teórico de 20,8 N por rueda, 41,7 N entre las dos. En una subida de 10°, a 12 kg totales se estiman 24 N y a 15 kg, 30 N, suponiendo un coeficiente de rodadura de 0,03 y marcha recta a velocidad constante. La adherencia, la capacidad estructural y el arranque requieren ensayo.
- Tracción a 12 V: hasta 0,9 A (10,8 W) con las ruedas levantadas y hasta 7 A (84 W) a carga nominal entre los dos motores. La ficha indica 13 A de bloqueo por motor. Objetivo del robot de 0,3 m/s habitual y 0,6 m/s máxima regulada.

## Coste de referencia

Contando solo motores a 29,50 € por unidad y un rollo EPDM de 10 m a 31,40 €, el desembolso estimado es de **60,90 € para un lado** o **90,40 € para las dos ruedas**, antes de portes. La goma utilizada representa unos 2,47 € por rueda. El precio de la variante exacta de motor queda por confirmar en el carrito.

## Pendientes para fabricar

1. Verificar diámetro, perfil y longitud útil de la salida del motor exacto.
2. Cerrar el plano y el material del buje-eje, incluida la fijación al motor para giro reversible, la retención axial y el acceso al apriete.
3. Definir pletina del motor y fijaciones de los KFL003. Comprobar alineación y secuencia de montaje.
4. Incorporar los cuatro taladros al STL de la rueda, comprobar la carga sobre el PETG y ensayar la fijación de la banda.
5. Verificar el requisito de 100 mm de despeje con carga. La base dibujada para esta rueda da 97 mm nominales sin carga.

[Motor NFP](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en) · [Rodamiento DHM](https://www.dhm-online.com/en/ball-bearing-with-bracket/280-bearing-with-an-aluminium-diamond-shape-flange-unit-kfl003.html) · [Banda Greendale](https://www.greendalerubber.nl/en/epdm-skirtingboard-2x50mm)
