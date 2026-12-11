# Revisión de probetas · esqueleto de la caja

06/12/2026. La caja del Taller usa el mismo patrón de cuatro montantes, ocho listones divididos en 16 tramos y ocho empalmes L-E1 que la composición «Esqueleto de la caja». Esta nota actualiza la [revisión del 05/12](revision-probetas-2026-12-05.md) para el empalme; conserva sus modelos y su cronología.

| Interfaz | Modelo actual | Estado de diseño | Ensayo físico |
|---|---|---|---|
| Placa de 5 mm → listón | [PR06 V0.2](P00-PR06-placa-liston-v02.scad) | Propuesta de pasos y pilotos; no fija tornillo | Ninguno |
| Extremo de listón ↔ montante | [PR07 V0.2](P00-PR07-union-listones-v02.scad), [V0.1 anterior](P00-PR07-union-listones-v01.scad) | V0.2 reproduce el sentido del esqueleto: cabeza alojada en montante, piloto ciego en listón | Ninguno |
| Empalme longitudinal de cada listón | [PR08 V0.1](P00-PR08-empalme-liston-v01.scad) | Cupón L-E1 de sección 20 × 20 mm, lengüeta 10 × 10 × 12, alojamiento 10,4 × 10,4 × 12 y retención transversal de estudio | Ninguno |

PR07 V0.2 reproduce la dirección de fijación de los listones X del esqueleto: paso Ø3,4 mm y alojamiento cilíndrico Ø6 × 10 mm en el montante; piloto ciego Ø2,5 × 14 mm en el extremo del listón. Usa fragmentos cortos y deja V0.1 como antecedente. La cara exterior, la distancia a borde y la rosca útil deben comprobarse en cada montaje; BN 2041 Ø3 × 20 es solo candidato documental condicionado al alojamiento.

PR08 reproduce la **sección y los huecos propuestos** en `geometria-caja-bastidor.js` y en los presets SCAD del editor de listón. Usa dos fragmentos cortos de 40 mm para aislar la interfaz; no reproduce las longitudes de 80 + 170 ni 60 + 140 mm del esqueleto. Permite mostrar las caras exteriores `min` y `max`, además de vistas separada y montada. Los valores paso Ø3,4, asiento cónico 90° Ø6,5 y piloto Ø2,5 × 6 mm siguen siendo hipótesis; no son cotas de ficha ni seleccionan tornillo, material, orientación, par o carga admisible.

La pared nominal de la hembra mide 4,8 mm y el asiento geométrico profundiza 1,55 mm. Esas cuentas solo comprueban cabida nominal; no verifican tolerancias, rosca útil, acceso real bajo la placa, grietas o resistencia. Para planear un ensayo hay que identificar material y proceso de impresión y una variante de tornillo con ficha vigente. Después, comparar cupones de holgura/piloto definidos y medidos, registrar enrase, daño y desmontaje sin atribuirles capacidad estructural. Ninguna probeta se ha impreso, medido ni ensayado.

La composición histórica `composicion-caja.html` con escuadras se conserva como antecedente. La caja vigente del Taller es `composicion-bastidor.html`, que carga `geometria-caja-bastidor.js` y `malla-bastidor-p00.js`, los mismos módulos de esqueleto usados por `composicion-esqueleto.html` y por el editor de listón.

## Actualización 07/12/2026 · cama A1 y piezas vigentes

La referencia de impresión pasa a Bambu Lab A1, con volumen nominal 256 × 256 × 256 mm y reserva de trabajo de 5 mm por lado XY (zona de referencia 246 × 246 mm). El esqueleto y la caja usan ahora ocho listones enteros (cuatro de 250 × 20 × 20 mm y cuatro de 200 × 20 × 20 mm) y cuatro montantes; no hay empalmes L-E1 en el montaje predeterminado. Los listones de 250 mm requieren orientación diagonal candidata; confirmar huella, adhesión y laminado en Bambu Studio. Las aserciones de PR07/PR08 evalúan sus cupones con la zona de referencia A1 mediante una caja rectangular alineada o a 45°; no demuestran orientación del contorno real, laminado ni impresión. PR08 queda como estudio opcional de la unión anterior, sin impresión ni ensayo físico.

Las paredes laterales de 240 × 90 × 5 mm también se modelan como piezas únicas. Las placas largas de 300 mm continúan divididas. PLA Basic gris es el material propuesto para iteraciones iniciales y PETG Basic para pruebas funcionales justificadas; ambas familias siguen pendientes de recepción y no tienen propiedades mecánicas validadas para esta geometría.
