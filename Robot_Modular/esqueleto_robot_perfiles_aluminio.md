# Sistema modular de robótica — Esqueleto y uniones metálicas

**Versión:** 0.13 · **Fecha:** 27 de noviembre de 2026  
**Estado:** selección de perfiles registrada; inventario orientativo y familia comercial pendientes de validación física. Chapas: selección confirmada de aluminio en tres espesores comerciales (0,5 / 1 / 1,5 mm); fleje perforado de acero como auxiliar. Soportes de carga pendientes de dimensionamiento. Tubos corrugados: tres diámetros seleccionados para canalización exterior. Tuerca de martillo M5 tipo B ranura 6 seleccionada; verificar físicamente el perfil 4040. Tornillos M5 DIN 7380 de 6, 8 y 12 mm incorporados como selección de catálogo; validar longitud efectiva en cada montaje. Escuadra universal BR20STS y horquilla comercial Otronic OT3657 seleccionadas; placas de unión pendientes. Montaje y resistencia de la horquilla pendientes de validación. Único eje articular seleccionado: perno DIN 931 M5 con tuerca autoblocante DIN 985 M5; longitud nominal de 70 mm pendiente de validar físicamente.

## 1. Objetivo

Crear una biblioteca de componentes desmontables y reutilizables para construir robots de complejidad creciente: humanoides, plataformas móviles, robots tipo R2-D2 y otros formatos. Los perfiles de aluminio constituyen el núcleo resistente del esqueleto.

Materiales del sistema: perfiles de aluminio para las cargas principales; tubos de PVC para estructuras secundarias y canalización; piezas impresas en 3D para adaptadores y soportes; fleje perforado y chapas finas para fijaciones auxiliares y revestimientos; chapas de aluminio de hasta 1,5 mm para adaptadores apoyados en perfiles, previa validación.

## 2. Selección de perfiles

Unidad modular nominal: 20 mm. Material: aluminio extruido anodizado. Montaje desmontable, sin soldadura. Familia de referencia para compra: Motedis tipo B, ranura T de 6 mm. No mezclar familias sin verificar geometría y accesorios.

| Referencia | Sección (mm) | Función prevista | Ranuras en proveedor de referencia |
|---|---|---|---:|
| AL-2020 | 20 × 20 | Extremidades ligeras, sensores, soportes secundarios | 4 |
| AL-2040 | 20 × 40 | Brazos, piernas, travesaños, chasis intermedio | 6 |
| AL-4040 | 40 × 40 | Núcleos, bases, pelvis y soportes reforzados | 4 |

El diseño preliminar contemplaba ocho ranuras para 4040; el 4040 Motedis tipo B de referencia tiene cuatro, de 12 mm de profundidad, frente a los 5,5 mm de 2020 y 2040. Esta variante comercial es candidata, no una sustitución aprobada de la configuración de ocho ranuras. Verificar encaje, posición de ranuras, longitud de tornillos y fijaciones antes de comprar; si se necesitan ocho ranuras, buscar una variante de la misma familia o reconsiderar la familia completa.

El 2040 tiene diferente rigidez según la orientación. Las cargas admisibles, flexión, torsión, uniones y fatiga deberán calcularse por robot. No se asignan cargas máximas sin fichas técnicas y diseño.

## 3. Longitudes normalizadas

| Perfil | 100 mm | 200 mm | 400 mm |
|---|---|---|---|
| 2020 | AL-2020-100 | AL-2020-200 | AL-2020-400 |
| 2040 | AL-2040-100 | AL-2040-200 | AL-2040-400 |
| 4040 | AL-4040-100 | AL-4040-200 | AL-4040-400 |

Se propone empezar con estas nueve referencias y añadir otras solo cuando un proyecto lo requiera. El proveedor permite corte de 2020 y 2040; para el 4040 ofrece principalmente longitudes estándar y configuración de corte de barra completa. Las longitudes normalizadas no implican disponibilidad comercial individual confirmada.

## 4. Interfaces y montaje

- Tornillería estructural de ranura M5 como propuesta inicial, usando tuercas compatibles tipo B ranura 6; comprobar longitud, agarre y carga.
- Distinguir tornillería de ranura de roscado axial: los perfiles 2020 y 2040 de referencia admiten rosca axial M6; verificar el 4040 por separado.
- Escuadras, placas de unión y adaptadores impresos en 3D; usar refuerzos metálicos donde existan cargas significativas.
- Articulaciones y ejes tendrán especificaciones propias. No usar el eje de un motor como soporte estructural sin comprobar cargas.
- Desbarbar los cortes y proteger extremos y cableado.

## 5. Costes de referencia

Precios Motedis España consultados el 27/11/2026, con IVA del 21 %. Intervalos obtenidos de dos capturas de precios «desde» de la misma categoría; no constituyen una cotización ni un máximo garantizado. Precios por barra calculados proporcionalmente al metro, antes de corte, mecanizado, desperdicio y transporte.

| Perfil | €/m | 100 mm | 200 mm | 400 mm |
|---|---:|---:|---:|---:|
| 2020 | 4,78–5,28 € | 0,48–0,53 € | 0,96–1,06 € | 1,91–2,11 € |
| 2040 | 8,65–9,53 € | 0,87–0,95 € | 1,73–1,91 € | 3,46–3,81 € |
| 4040 | 16,08–19,63 € | 1,61–1,96 € | 3,22–3,93 € | 6,43–7,85 € |

## 6. Inventario inicial propuesto (no aprobado todavía)

| Perfil | 100 mm | 200 mm | 400 mm | Total barras | Metros | Coste material |
|---|---:|---:|---:|---:|---:|---:|
| 2020 | 4 | 4 | 4 | 12 | 2,8 | 13,38–14,78 € |
| 2040 | 2 | 2 | 2 | 6 | 1,4 | 12,11–13,34 € |
| 4040 | 1 | 1 | 1 | 3 | 0,7 | 11,26–13,74 € |
| **Total** | **7** | **7** | **7** | **21** | **4,9** | **36,75–41,87 €** |

Los totales se calculan antes de redondear. No se incluyen accesorios ni envío. Si hay que adquirir barras completas para cortarlas, el desembolso será superior. Este inventario favorece el prototipado ligero; no es una lista de materiales para un robot concreto.

## 7. Fuentes comerciales y técnicas

- [Familia tipo B ranura 6](https://www.motedis.es/es/Tipo-B-ranura-6/Perfiles-de-aluminio)
- [Perfil 2020](https://www.motedis.es/es/Perfil-20x20-Tipo-B-Ranura-6)
- [Perfil 2040](https://www.motedis.es/es/Perfil-20x40-Tipo-B-Ranura-6)
- [Perfil 4040](https://www.motedis.es/es/Perfil-40x40-Tipo-B-ran-6)
- [Tuerca martillo M5 tipo B ranura 6](https://www.motedis.es/es/Tuerca-cabeza-martillo-tipo-B-ranura-6-M5)

## 8. Pendientes

1. Confirmar variante definitiva del 4040 y compatibilidad real de accesorios entre los tres perfiles.
2. Definir catálogo de uniones rígidas y articulaciones universales.
3. Solicitar presupuesto de cortes y transporte para las cantidades elegidas.
4. Validar rigidez y resistencia según las dimensiones y cargas de cada prototipo.


## 9. Pletinas rígidas tipo Mecano (propuesta histórica, descartada para uso auxiliar)

**No vigente:** se conserva esta propuesta para trazabilidad. No constituye la selección actual de chapas y pletinas. Ver sección 10.

Objetivo: disponer de piezas planas, rígidas, desmontables y reutilizables para unir perfiles, fabricar soportes y construir mecanismos. Se prioriza la compatibilidad con los perfiles seleccionados, no con el Mecano clásico (paso de 12,7 mm).

### 9.1. Interfaz propuesta

- Retícula nominal entre centros: 20 mm. Agujeros pasantes para tornillos M5 (diámetro propuesto 5,5 mm para fabricación propia; verificar tolerancias y geometría de cada pieza comercial).
- Pletinas de una fila: ancho nominal 20 mm. Placas de dos filas: ancho nominal 40 mm. Se admiten dimensiones comerciales de 18/38 mm si el patrón de agujeros es correcto.
- Espesor inicial: 3 mm en aluminio; acero zincado de 2–3 mm como alternativa cuando se requiera mayor rigidez. No se presupone equivalencia de resistencia. Espesores superiores según cálculo de cargas.
- Las placas planas no sustituyen a las escuadras de unión entre planos distintos. Los pivotes requieren ejes, casquillos o rodamientos adecuados; los agujeros de montaje no son por sí solos cojinetes.
- La compatibilidad con el 4040 candidato no está confirmada: su ranura centrada en cada cara puede exigir una placa distinta, agujeros adicionales o un adaptador. Validar también las uniones mixtas 2020/2040/4040 y los desfases entre ejes de ranura.

### 9.2. Catálogo preliminar

| Ref. nominal | Dimensiones nominales | Patrón | Uso |
|---|---|---|---|
| PL-R-040 | 20 × 40 mm | 1 × 2 | Unión corta |
| PL-R-060 | 20 × 60 mm | 1 × 3 | Unión y soporte |
| PL-R-080 | 20 × 80 mm | 1 × 4 | Unión larga y mecanismos |
| PL-P-040 | 40 × 40 mm | 2 × 2 | Unión ancha |
| PL-P-080 | 40 × 80 mm | 2 × 4 | Refuerzos y soportes |
| PL-P-100 | 100 × 100 mm | 5 × 5 | Plataforma multiuso, fabricación a medida pendiente |
| PL-L | 60 × 60 mm | Forma L | Esquinas coplanarias |
| PL-T | 60 × 60 mm | Forma T | Ramificaciones coplanarias |
| PL-TRI | Por definir | Triangular | Refuerzos diagonales |

### 9.3. Precios comerciales de referencia (27/11/2026)

Precios «desde» del catálogo Motedis España con IVA del 21 %. No constituyen presupuesto de compra; el configurador, las cantidades mínimas, la variante y los gastos de envío pueden modificar sustancialmente el coste. En particular, la ficha del 20×80 muestra otra configuración a 46,37 € por 10 unidades; comprobar cesta antes de comprar.

| Referencia comercial | Precio desde |
|---|---:|
| 20 × 40 × 3 mm, 2 agujeros | 0,34 € |
| 20 × 60 × 3 mm, 3 agujeros | 0,70 € |
| 20 × 80 × 3 mm, 4 agujeros | 0,88 € |
| 38 × 38 × 3 mm, cuadrada | 0,89 € |
| 38 × 78 × 3 mm, rectangular | 1,17 € |
| 58 × 58 × 3 mm, en L | 1,10 € |
| 58 × 58 × 3 mm, en T | 1,10 € |

La ficha del 20×60 y la del 20×80 contemplan montaje M5 con tuerca martillo tipo B, ranura 6. Para las demás placas comprobar ficha técnica, número de agujeros, diámetro y paso antes de adquirirlas. Placas de 100×100 y triangulares: sin precio ni referencia comercial seleccionada.

Fuentes:
- https://www.motedis.es/es/Placas-de-conexion
- https://www.motedis.es/es/Placa-de-conexion-de-aluminio-acero-con-laser-20x60x3-3-agujeros-20er
- https://www.motedis.es/es/Placa-de-conexion-20x80x3-Laser-cut
- https://www.hta3d.com/es/placa-de-union-exterior-en-l-para-perfiles-de-aluminio-serie-20,-60-60-mm-1
- https://kapycad.com/es/academy/standards/meccano-erector

**Propuesta sustituida:** el usuario ha indicado que estas piezas no serán portantes y deben ser baratas y deformables. No se han comprado componentes.


## 10. Chapas y pletinas auxiliares de acero (antecedente; fleje aún candidato)

Requisito inicial del usuario: acero blando, barato y que pueda doblarse; no destinado a soportar cargas estructurales. Las cargas principales corresponden a los perfiles de aluminio y sus uniones resistentes, que se definirán por separado.

### 10.1. Materiales candidatos

| Referencia propuesta | Material y formato | Espesor | Coste comercial orientativo |
|---|---|---:|---:|
| AUX-F17 | Fleje perforado de acero galvanizado, 17 mm × 10 m | 0,8 mm | 4,10–6,03 € por rollo |
| AUX-CH06 | Chapa lisa de acero bruto, 500 × 250 mm | 0,6 mm | 7,99 € |
| AUX-CP055 | Chapa perforada cuadrada, 500 × 250 mm | 0,55 mm | 17,95 € |

Preferir acero bajo en carbono apto para conformado, galvanizado si se necesita resistencia a la corrosión. El grado exacto del acero de los productos comerciales no se ha verificado. Evitar piezas de acero templado. Espesores orientativos de 0,5–0,8 mm, sujetos a ensayo de doblado manual.

Fleje Cofan: paso de 20 mm y agujeros de 7 mm, usar arandelas adecuadas para M5 y comprobar fijación. El paso de la alternativa INDEX de Obramat no está confirmado. A 4,10 € por 10 m, una pieza de 100 mm cuesta unos 0,041 € sin desperdicio ni portes.

Chapa lisa: perforar según necesidades, preferentemente con retícula de 20 mm y agujeros nominales de 5,5 mm si se utiliza M5. La chapa perforada comercial no tiene necesariamente la retícula ni diámetro adecuados; comprobarlos.

Aplicaciones: guías de cables, carcasas, formas curvas, revestimientos y fijaciones ligeras no portantes. No usar como articulación, soporte de motores, unión resistente o elemento sujeto a flexiones repetidas. Cortar con tijeras de chapa apropiadas, doblar con alicates o tornillo de banco, desbarbar y proteger bordes; usar guantes y gafas.

Precios consultados el 27/11/2026, sin transporte; no son presupuesto firme.

- https://www.obramat.es/productos/cinta-perforada-17-x-0-8-mm-galvanizada-index-10-m-10501764.html
- https://vichome.es/products/rollo-de-cinta-perforada-de-acero-galvanizado-medidas-17-mm-x-0-8-mm-x-10-m
- https://www.cofan.es/es/detalle-producto/7740/rollo-de-cinta-perforada-de-acero-galvanizado-%7C-medidas-17-mm-x-08-mm-x-10-m/
- https://www.leroymerlin.es/productos/chapa-acero-bruto-0-6mm-500x250mm-10208226.html
- https://bricodepot.es/v/chapas-perforadas

**Pendiente:** elegir formatos y cantidades, comprobar calidad del acero y facilidad de conformado, verificar agujeros y fijaciones.


## 11. Chapas de aluminio — tres espesores normalizados (selección confirmada)

Se prioriza el aluminio frente a la chapa de acero por ligereza y facilidad de trabajo. Se conserva el fleje perforado de acero galvanizado de la sección 10 como candidato económico para usos auxiliares. Las chapas de acero anteriores quedan como alternativas, no como inventario principal.

| Referencia | Espesor | Aleación/estado preferentes | Uso | Masa aprox. por 500 × 250 mm | Precio de referencia |
|---|---:|---|---|---:|---|
| AL-CH-05 | 0,5 mm | EN AW-1050A O (blando) | Carcasas, formas curvas, revestimientos | 169 g | 8,79 € |
| AL-CH-10 | 1 mm | EN AW-1050A O/H14, según conformado | Pletinas fabricadas a medida, soportes ligeros, sensores y electrónica | 338 g | 14,29 € |
| AL-CH-15 | 1,5 mm | EN AW-1050A (preferentemente O si se requiere conformado); 5754 H22 como alternativa resistente a validar | Adaptadores y placas de montaje apoyados sobre perfiles; candidato para VESA reforzado | 506 g | 16,99 € (referencia anterior, sin nueva verificación) |

Formato de comparación propuesto: 500 × 250 mm; puede comprarse la chapa ya cortada a medida. Masas calculadas con densidad nominal 2700 kg/m³; pueden variar por aleación. Los precios de Leroy Merlin corresponden a referencias dimensionales, no a grados metalúrgicos verificados, y no incluyen transporte.

- 0,5 mm: tijeras de chapa, alicates, conformado manual de piezas pequeñas.
- 1 mm: tijeras adecuadas o sierra, tornillo de banco y alicates.
- 1,5 mm: sierra o tijeras aptas para ese espesor, taladro y limado; para plegados amplios, tornillo de banco con útil de plegado o plegadora. Preferir montaje plano sobre perfiles para evitar plegados difíciles.
- Perforaciones auxiliares: retícula de 20 mm y agujeros de 5,5 mm nominales para M5 cuando corresponda. Para monitor utilizar patrón VESA real y los tornillos y longitudes especificados por el fabricante (frecuentemente M4 en VESA 75/100); no confundirlo con la retícula modular.
- La chapa de 1,5 mm no tiene una capacidad de carga certificada por su espesor. Para un monitor, prever dos travesaños de aluminio, preferiblemente próximos a las filas de fijaciones VESA, y fijar la chapa al bastidor en varios puntos. Evitar grandes luces sin apoyo y voladizos. Validar aleación, dimensiones, voladizo, masa y centro de gravedad del monitor, fijaciones, deformación, vibraciones, estabilidad y cargas dinámicas. Los perfiles soportarán la carga principal. Para un monitor real, priorizar adaptador VESA comercial con capacidad declarada si no se dimensiona y comprueba la placa propia.
- Desbarbar aristas, usar protección ocular y guantes al manipular chapa (no guantes junto a herramientas rotativas).

Fuentes comerciales (27/11/2026):
- https://www.leroymerlin.es/productos/chapa-metalica-de-aluminio-de-25x50-cm-y-0-5-mm-espesor-11118541.html
- https://www.leroymerlin.es/productos/chapa-metalica-de-aluminio-de-25x50-cm-y-1-mm-espesor-13850382.html
- Precio de 1,5 mm: referencia de 16,99 € mencionada en la comparación anterior de Leroy Merlin para 500 × 250 mm; ficha concreta y disponibilidad pendientes de verificación.

**Revisión 0.5:** el usuario considera excesivos los 3 mm y prefiere reforzar mediante los perfiles del esqueleto. Se propone sustituir los 3 mm por 1,5 mm; no se considera validada la capacidad de carga del conjunto. La selección de espesores se confirma en la revisión 0.6. Los espesores de 3 mm de la sección histórica 9 no forman parte del catálogo de chapas actual.

Pendiente: verificar aleación y estado metalúrgico reales del producto, verificar precio de 1,5 mm, ensayar doblado y dimensionar cualquier soporte portante. No se han realizado compras.

### 11.1. Normalización comercial — revisión 0.6

Selección confirmada por el usuario: 0,5 / 1 / 1,5 mm. Son espesores comerciales habituales. El catálogo de [BJ Aluminox — chapa de aluminio](https://bjaluminox.com/product/chapa-2/) fue identificado en la consulta anterior como referencia de disponibilidad de los tres espesores en aluminio 1050; comprobar stock, estado metalúrgico y formato de corte antes de comprar. Otros espesores comerciales existen, pero no se incorporan al catálogo inicial.

- Material preferente: aluminio bruto 1050A, liso, sin anodizar, estado O (blando) cuando se priorice el conformado manual. El estado H14 puede considerarse para piezas auxiliares y una aleación más resistente para adaptadores cuando el cálculo lo requiera.
- Formato inicial de referencia: 500 × 250 mm por chapa.
- Priorizar refuerzo mediante perfiles y travesaños antes de aumentar espesores.
- Coste orientativo de una chapa de cada espesor: 40,07 € (8,79 + 14,29 + 16,99 €); masa total aproximada: 1,013 kg. Sin portes. El precio de 1,5 mm sigue pendiente de nueva verificación.
- Presupuesto combinado de los perfiles del inventario propuesto y las tres chapas: 76,82–81,94 €. Con un rollo de fleje de acero de 4,10 €: 80,92–86,04 €. No incluye accesorios, cortes ni transporte. No implica aprobación del inventario ni compra.

La disponibilidad de los espesores no certifica la resistencia de un soporte de monitor. La aleación y el montaje concretos deberán comprobarse antes de ponerlo en servicio.


## 12. Canalización de cables — tubos corrugados (selección confirmada)

Tubos corrugados flexibles de polipropileno negro, con abertura longitudinal, instalados preferentemente por el exterior de los perfiles. Las medidas exteriores son las referencias de los productos seleccionados, no un estándar universal para cualquier fabricante.

| Referencia | Ø interior | Ø exterior | Perfil preferente | Rollo | Precio habitual de referencia | Oferta anterior |
|---|---:|---:|---|---:|---:|---:|
| TC-10 | 10 mm | 13 mm | 2020 | 5 m | 4,51 € | 4,51 € |
| TC-14 | 14,3 mm | 18,5 mm | 2040 | 5 m | 5,90 € | 4,98 € |
| TC-21 | 21 mm | 25 mm | 4040 | 5 m | 7,90 € | 6,64 € |
| **Total** | | | | **15 m** | **18,31 €** | **16,13 €** |

Precios de la consulta anterior del 27/11/2026, sin transporte; oferta anunciada hasta el 29/11/2026. No se han vuelto a verificar en esta revisión. Comprobar IVA final, disponibilidad y dimensiones antes de comprar. Los tamaños quedan confirmados por el usuario; las cantidades de compra siguen siendo orientativas.

Fuentes comerciales:
- https://mauser.es/095-0406/tubo-corrugado-pp-10mm-c-abertura-lateral-preto-5m
- https://mauser.es/095-0955/tubo-corrugado-pp-14-3mm-con-abertura-lateral-negro-5m
- https://mauser.es/095-3365/tubo-corrugado-pp-21mm-con-abertura-lateral-negro-5m

### 12.1. Principios de integración

- Priorizar el recorrido exterior, paralelo al perfil. Fijar con abrazaderas o clips compatibles con el diámetro exterior del tubo, tuercas en T y tornillería M5 compatible; no perforar el perfil para fijar el cableado de forma habitual.
- No usar los orificios axiales ni las ranuras T como canalización habitual: pueden alojar fijaciones, dificultan derivaciones, inspección y sustitución, y pueden presentar bordes cortantes. Un paso interior puntual solo se considerará si se verifica que está libre, protegido y accesible.
- Los tubos se pueden intercambiar entre perfiles si hay espacio suficiente; considerar el volumen de abrazaderas y accesorios y el radio de curvatura.
- Proteger los pasos por chapa con pasacables o protectores de borde; disponer de alivio de tracción en conectores y derivaciones.
- En articulaciones, prever holgura controlada y cables aptos para flexión repetida. Evitar pellizcos, tracción y roces. La funda corrugada no garantiza por sí sola la vida a fatiga de los cables.
- Separar alimentación de señales sensibles cuando corresponda y dimensionar según el diámetro real de cables y conectores, disipación y radio mínimo de curvatura.
- Pendiente: seleccionar abrazaderas para los tres diámetros exteriores y verificar su compatibilidad con las ranuras de cada perfil.

### 12.2. Presupuesto acumulado orientativo

Perfiles (inventario propuesto), tres chapas, fleje y 15 m de tubos corrugados: **99,23–104,35 €** a precios habituales, o **97,05–102,17 €** con la oferta anterior. Sin transporte, cortes, fijaciones ni otros accesorios. No implica aprobación del inventario completo ni compra.


## 13. Sistema de unión — tuerca de martillo M5 (seleccionada)

- Referencia de proyecto: UN-TM-M5-B6.
- Referencia comercial Motedis: S6BHASNM5, tuerca de cabeza de martillo M5, tipo B, ranura 6 mm.
- Material: metal, según ficha del proveedor. Montaje frontal: gira 90° al apretar; permite instalar accesorios sin desmontar el bastidor.
- Compatibilidad nominal: perfiles Motedis 2020 y 2040 tipo B ranura 6 (profundidad 5,5 mm); 4040 tipo B ranura 6 (profundidad 12 mm) candidato, comprobar encaje y giro con una muestra antes de comprar en cantidad.
- No confundir ranura 6 tipo B con ranura 6 tipo I, ni con ranuras de 5, 8 o 10 mm. M5 solo describe la rosca.
- Precio consultado 27/11/2026: 18,82 € por 100 unidades con IVA, sin transporte. Cantidad propuesta, no compra realizada.
- Verificar longitud de tornillo según espesor de la pieza y profundidad de ranura, giro completo y agarre efectivo. Para uniones portantes o dinámicas, verificar cargas y valorar tuercas pesadas u otros conectores dimensionados.
- Para prototipos, el usuario dispone de pistola de silicona caliente y bridas; reservarlas para fijaciones provisionales y auxiliares no portantes.

Fuentes: https://www.motedis.es/es/Tuerca-cabeza-martillo-tipo-B-ranura-6-M5 ; https://www.motedis.es/es/Perfil-20x20-Tipo-B-Ranura-6 ; https://www.motedis.es/es/Perfil-20x40-Tipo-B-Ranura-6 ; https://www.motedis.es/es/Perfil-40x40-Tipo-B-ran-6

Presupuesto acumulado orientativo con 100 tuercas: 118,05–123,17 €, sin portes, cortes ni tornillos.


## 14. Sistema de unión — tornillos M5 (revisión 0.9)

Selección para el catálogo solicitada por el usuario: tornillos de cabeza alomada con hexágono interior DIN 7380 / ISO 7380-1, acero zincado, clase 8.8 según ficha comercial (mínimo 8.8), rosca métrica M5 de paso 0,8 mm, llave Allen de 3 mm. La longitud nominal se mide desde debajo de la cabeza. Se proponen tres longitudes normalizadas, no una longitud universal para todas las uniones.

| Referencia interna | Referencia comercial Motedis | Longitud | Uso orientativo | Precio por 100 uds. |
|---|---|---:|---|---:|
| UN-T-M5-06 | DIN7380-vz-M5x6 | 6 mm | Chapas de 0,5–1,5 mm, fleje y abrazaderas finas, con arandela si el montaje lo requiere | 8,07 € |
| UN-T-M5-08 | DIN7380-vz-M5x8 | 8 mm | Escuadras y accesorios de espesor adecuado | 8,07 € |
| UN-T-M5-12 | DIN7380-vz-M5x12 | 12 mm | Adaptadores impresos en 3D, separadores y piezas gruesas; no para chapa fina directamente en ranuras poco profundas | 8,07 € |
| **Total propuesto** | | | **300 tornillos** | **24,21 €** |

Precios consultados el 27/11/2026, IVA del 21 % incluido, sin transporte. Los lotes de 100 por longitud son una referencia presupuestaria, no una cantidad aprobada. También se venden unidades sueltas con recargo de preparación.

### 14.1. Compatibilidad y montaje

- Tuerca de martillo seleccionada: Motedis S6BHASNM5, tipo B ranura 6, rosca M5. La rosca es compatible; la longitud efectiva se verifica en cada montaje.
- Motedis especifica DIN 7380 M5x8 y la tuerca anterior en el kit de su ángulo de conexión 20 galvanizado (BR20STS). Esta comprobación se limita a ese conjunto comercial; no supone que todas las escuadras admitan M5x8.
- Calcular la penetración en el perfil restando a la longitud bajo cabeza el espesor total exterior (pieza, arandela, separadores). En 2020/2040 la profundidad nominal es 5,5 mm; el 4040 candidato declara 12 mm. La profundidad nominal no sustituye a la medida real del espacio libre, posición y espesor de la tuerca. Comprobar que hay suficiente rosca engranada, que la tuerca gira y apoya correctamente y que el tornillo no hace tope antes de inmovilizar la pieza.
- Ejemplo: M5x6 sobre chapa de 0,5 mm y arandela de 1 mm deja 4,5 mm de penetración nominal. M5x12 sobre esa misma combinación deja 10,5 mm y no es adecuado para una ranura de 5,5 mm. Son ejemplos geométricos, no validación del agarre.
- En el 4040, probar la tuerca, el giro y las longitudes con una muestra física antes de comprar en cantidad. No se ha realizado ensayo físico.
- Arandelas planas M5: candidatas para repartir la presión en chapas finas y flejes; especificación y cantidades pendientes.
- El M5 del sistema de ranuras no sustituye a los tornillos axiales del perfil, a los tornillos VESA especificados por el fabricante del monitor ni a los ejes de articulación. Para fijaciones portantes o dinámicas, dimensionar las uniones y aplicar los límites de par del conjunto; la clase del tornillo no certifica la resistencia de la ranura o la tuerca.

Fuentes comerciales:
- https://www.motedis.es/es/Tornillo-DIN-7380/M5x6
- https://www.motedis.es/es/Tornillo-DIN-7380/M5x8
- https://www.motedis.es/es/Tornillo-DIN-7380/M5x12
- https://www.motedis.es/es/Angulo-de-conexion-20-galvanizado
- https://www.motedis.es/es/Tuerca-cabeza-martillo-tipo-B-ranura-6-M5

### 14.2. Presupuesto acumulado

Presupuesto anterior con perfiles, chapas, fleje, tubos y 100 tuercas: 118,05–123,17 €. Con los tres lotes de 100 tornillos: **142,26–147,38 €**. Sin portes, cortes, arandelas, escuadras ni otros accesorios. Inventario orientativo; no se ha realizado ninguna compra.


## 15. Sistema de unión — escuadra universal (seleccionada)

- Referencia interna: UN-E20. Referencia Motedis: BR20STS, ángulo de conexión 20 galvanizado. Acero galvanizado, 90°, dos agujeros.
- Kit B6 especificado por fabricante: dos tornillos DIN 7380 M5 × 8 y dos tuercas de cabeza de martillo M5 tipo B ranura 6 por escuadra; ambas referencias ya seleccionadas.
- Compatible nominalmente con 2020, 2040 y 4040 de la familia B6; verificar el encaje real, apriete y posición de ranuras, especialmente en 4040 (cuatro ranuras de 12 mm de profundidad). No confundir con las escuadras B6 de fundición que requieren M4 ni con escuadras de 40 mm de otras familias.
- Montaje desmontable por las ranuras, sin perforar perfiles. Usar varias escuadras y/o refuerzos según geometría y esfuerzos; no se ha validado una carga admisible del conjunto.
- Precio consultado 27/11/2026: 9,28 € por 10 unidades con IVA, sin tornillería ni transporte. Stock indicado como limitado, cantidad disponible sin confirmar.
- Inventario propuesto: 30 escuadras (27,84 €; requieren 60 tornillos M5 × 8 y 60 tuercas M5 B6). Cantidad no confirmada; no se ha comprado material.
- Placas de unión planas: pendientes de selección; no se incorporan aún.

Fuente: https://www.motedis.es/es/Angulo-de-conexion-20-galvanizado

Presupuesto acumulado orientativo con 30 escuadras: **170,10–175,22 €**, sin portes, cortes ni otros accesorios.

### 15.1. Aplicación confirmada en el robot modular 01

Unión en T entre una columna 4040 × 400 mm y dos hombros 2040 × 200 mm: cuatro escuadras BR20STS (dos por hombro), ocho tornillos M5 × 8 y ocho tuercas de martillo M5 B6. Solución desmontable sin modificar perfiles; validar ajuste real en 4040 y cargas. El diseño específico se mantiene en [diseno_robot_modular_01.md](diseno_robot_modular_01.md), versión 0.7.


## 16. Sistema articular — horquilla corta comercial en U (seleccionada)

- Referencia interna: ART-U-40. Referencia comercial: Otronic OT3657 / ND051, EAN 8720618827944.
- Dimensiones aproximadas del servo compatible anunciadas: 40 × 20 × 36 mm; aluminio duro de serie 6000, espesor 2 mm. No se presupone el orden de las cotas ni la separación interior sin plano o medición.
- Diseñada para servos estándar (por ejemplo MG995, SG5010); no implica que se haya elegido un servo ni que la pieza sirva para cualquier carga o eje independiente.
- Aplicación: el usuario selecciona la OT3657 como horquilla móvil tanto para U1 como para U2 en el montaje con SCS15-C022. El encaje mecánico de ambas queda pendiente. En el croquis anterior con KP05 se representaba como horquilla fija.
- Tamaño elegido por la escala del servo compatible con la del perfil 2040 (20 × 40 mm). La orientación definitiva, coincidencia de agujeros, acceso al tornillo, espacio para el giro y posibilidad de fijación mediante M5 B6 deben verificarse con el plano o una muestra. Si no coinciden, usar un adaptador apropiado; no dar por hecho que admite M5 ni agrandar agujeros sin verificar resistencia.
- Precio de referencia consultado el 28/11/2026: 2,50 €/unidad con IVA anunciado, sin transporte. Cuatro unidades para U1 y U2 de ambos hombros: 10,00 €.
- Fuente: https://www.otronic.es/es/soporte-de-montaje-corto-en-forma-de-u-para-servo
- Presupuesto acumulado orientativo del catálogo con cuatro horquillas: **180,10–185,22 €**, sin portes, cortes, actuadores, adaptadores ni fijaciones de los ejes.

Diseño específico: [diseno_robot_modular_01.md](diseno_robot_modular_01.md), v0.7. La horquilla está seleccionada como referencia de prototipo, no validada para esfuerzos dinámicos.


## 17. Sistema articular — único eje seleccionado y tuerca correspondiente (confirmado)

- ART-E-M5: perno de acero zincado clase 8.8 DIN 931 / ISO 4014, M5 × 0,8; longitud bajo cabeza candidata 70 mm. Referencia Kramp 931570, EAN 5700038145227. La ficha declara 16 mm roscados y, por diferencia, 54 mm nominales sin rosca (la transición de rosca reduce la longitud lisa útil).
- ART-T-M5: tuerca autoblocante DIN 985 M5, clase 8, con inserto de nailon. Una por perno. Arandelas planas M5 y separador/casquillo de longitud adecuada según medición, pendientes de dimensionar.
- Única referencia de eje articular activa, confirmada por el usuario. Se mantienen los tornillos cortos DIN 7380 y las tuercas de martillo para fijación a perfiles, que no son ejes. El tramo liso debe coincidir con todas las superficies de giro y apoyo; no utilizar la rosca como superficie de deslizamiento. Mantener el giro libre sin comprimir las paredes de la horquilla: dimensionar separadores, casquillos y holgura axial; la tuerca debe engranar completamente en la rosca, incluyendo el inserto de bloqueo. No es un eje de precisión; verificar diámetro real, juego, resistencia y desgaste.
- La OT3657 es para servos; 40 × 20 × 36 mm son cotas del servo compatible, no cotas exteriores confirmadas de la horquilla. Verificar orificios coaxiales, ancho exterior, distancia libre y diámetro antes de confirmar el perno o cualquier mecanizado. Si el tramo liso resulta excesivo, ajustar la longitud dentro de la familia DIN 931 tras medir la horquilla; no se seleccionan otros tipos de eje. No validar cargas sin ensayo/dimensionamiento.
- Precio anunciado 27/11/2026: 0,16 €/perno en oferta (habitual 0,25 €); tuerca 0,02 €/ud. Dos conjuntos: 0,36 € en oferta, excluidas arandelas, casquillos, separadores y portes. El proveedor indica envase/redondeo de 100 pernos: confirmar venta suelta. Coste proporcional, no presupuesto de compra cerrado.
- Fuente: https://agricolatrivino.com/producto/tornillo-cabeza-hexagonal-din931-m5x70-acero-zincado-8-8-kramp/
- Presupuesto histórico del croquis con KP05, con dos horquillas, dos pernos y dos tuercas al precio de oferta: 175,46–180,58 €. El presupuesto de las cuatro horquillas del montaje motorizado se recoge en §16.


## 18. Interfaz de hombro — soporte KP05 y placa adaptadora (en evaluación)

**Revisión 0.14 - 28/11/2026.** El croquis previo estudia una unión móvil entre dos horquillas mediante KP05 y placa adaptadora. El primer eje motorizado usa el apoyo pasivo del SCS15-C022 en el modelo de encaje descrito más abajo. KP05 y placa continúan como propuestas.

- KP05 (Olimex) se describe como soporte pillow block para eje de 5 mm. Es distinto de KP005, que en catálogos industriales suele ser una unidad para eje de 25 mm.
- La ficha comercial de Olimex da 53 × 27 × 13 mm, dos agujeros de montaje Ø5 mm separados 40 mm y eje de 5 mm. Antes de seleccionar la placa hay que confirmar estas cotas en la muestra y medir la horquilla OT3657: separación interior, ancho exterior, posición y diámetro de sus agujeros.
- La placa debe unir el alojamiento a la horquilla móvil sin modificar la horquilla ni los perfiles en la primera iteración. Material y espesor permanecen pendientes; no se asigna capacidad portante sin dimensionamiento.
- El eje M5 DIN 931 ya registrado solo podrá reutilizarse si el diámetro real, tramo liso, longitud y sistema de retención encajan con el aro interior y evitan precarga. La compatibilidad nominal M5/5 mm no basta para validar el montaje.
- Estado de catálogo: **propuesta bajo verificación; sin aprobación de componente, placa, compra ni carga estructural**.
- Comprobación geométrica preliminar: la OT3657 no publica el hueco interior ni sus cotas exteriores. Si el hueco real rondara los 20 mm y el ancho de 27 mm del KP05 quedara entre sus alas, existiría una interferencia teórica de 7 mm. La alerta es condicional; medir la horquilla y confirmar la orientación antes de cerrar el diseño.
- El KP05 aporta un solo eje de giro en esta arquitectura; no resuelve por sí mismo los dos grados de libertad perpendiculares previstos para el hombro. La U2 y su fijación a la placa tampoco están seleccionadas.
- El patrón publicado del KP05 (dos agujeros Ø5 separados 40 mm) cabe geométricamente en una placa propuesta de 60 × 40 mm si los centros se colocan sobre el lado de 60 mm. Esto no verifica el diámetro final de los taladros, la fijación de la placa a U2 ni la resistencia del espesor de 3 mm.
- El perno DIN 931 M5 × 70 tiene 16 mm de rosca anunciada y unos 54 mm nominales sin rosca; la coincidencia M5/5 mm no acredita el ajuste del aro interior ni que el tramo liso cubra el paquete. Mantener como candidato sin aprobar como eje.

Fuente de identificación: https://www.olimex.com/Products/Robot-CNC-Parts/Bearings/BEARING-KP05/

Croquis preliminar de interfaz: [planos/placa_adaptadora_KP05_borrador.svg](planos/placa_adaptadora_KP05_borrador.svg). No equivale a plano aprobado para fabricación.

Croquis de conjunto del hombro con KP05: [planos/hombro_estado_con_KP05_borrador.svg](planos/hombro_estado_con_KP05_borrador.svg). Geometría conceptual; el montaje del alojamiento, la placa y U2 sigue pendiente de verificación.

Modelo 3D interactivo del conjunto hasta los hombros: [modelos_3d/hombro_KP05_interactivo.html](modelos_3d/hombro_KP05_interactivo.html). Diferencia por color perfiles, horquillas, ejes, tuercas, rodamientos, escuadras y placas. La vista retrae 25 mm las articulaciones hacia el interior del hombro; el valor se puede ajustar y no es una cota aprobada. La U1 se representa aproximadamente porque su ficha comercial no da cotas de fabricación; la U2 y la placa siguen como propuestas.

### Actuación del hombro - candidato elegido para desarrollar el diseño

La OT3657 cita expresamente MG995 y SG-5010 como servos compatibles y publica una envolvente aproximada de 40 × 20 × 36 mm. La ficha no da las cotas exteriores de la horquilla, así que la compatibilidad debe confirmarse con la pieza física.

| Candidato | Tamaño publicado | Par anunciado | Realimentación/control | Precio consultado 28/11/2026 | Estado |
|---|---:|---:|---|---:|---|
| SG-5010 180° | 41 × 21 × 40 mm | 5,5 kg·cm a 4,8 V; 6,5 kg·cm a 6 V | Posición por PWM; sin lectura de encoder indicada | 5,45 € | Alternativa económica; no seleccionado |
| MG995 180° | 40 × 19 × 43 mm | 9,4 kg·cm a 4,8 V; 11 kg·cm a 6 V | Posición por PWM; sin lectura de encoder indicada | 9,35 € | Referencia de comparación; no seleccionado |
| FEETECH SCS15-C022 | 40,2 × 20,2 × 40 mm | 14,2 kg·cm bloqueo; 4,5 kg·cm nominal a 6 V (15,6/5 kg·cm a 7,4 V) | Bus UART/TTL; retorno de posición por potenciómetro, 220°/1024 pasos; posición programable | 20 € en Robot-Maker | **Candidato elegido por el usuario para desarrollar el diseño; encaje y carga pendientes** |
| ROBOTIS DYNAMIXEL XC330-M288-T | 20 × 34 × 26 mm | 0,93 N·m de bloqueo a 5 V (1,10 N·m a 6 V) | Encoder absoluto 12 bits; control PID; posición, velocidad y corriente; posición 0–360° | 93,84 € IVA incl. en Generation Robots | Alternativa digital avanzada; no aprobado ni seleccionado |

#### Alternativas económicas para prototipo

| Alternativa | Precio consultado | ¿Conserva U1 y la interfaz del SCS15? | Uso razonable |
|---|---:|---|---|
| FEETECH SCS0009 | 9,60 € | **No.** Microformato 23,2 × 12,1 × 25,25 mm; necesita otro soporte y solo anuncia 2,3 kg·cm de bloqueo a 6 V | Pruebas de bus/protocolo o un eje pequeño sin carga de brazo; no sustituye al SCS15 en el hombro |
| FEETECH SG-5010 | 5,45 € | **Sí, según la compatibilidad publicada por OT3657.** Mantiene el formato estándar de montaje, pero no usa bus FEETECH ni devuelve posición por telemetría; engranajes plásticos | Opción más barata para comprobar físicamente U1, recorrido, holguras y colisiones. No valida precisión, electrónica ni carga de trabajo del SCS15 |
| MG996R genérico | 7,20 € IVA incl. | **Formato estándar aproximado.** No usa bus FEETECH ni devuelve posición por telemetría; revisar dimensiones y patrón real | Otra maqueta mecánica económica; la OT3657 cita MG995, no MG996R, así que comprobar antes el encaje |
| FEETECH SCS215 | Precio consultado no comparable aquí | **No.** 45,2 × 24,7 × 35 mm; más ancho que la envolvente de U1 | No usar como sustituto directo; implicaría rediseñar la horquilla |

Conclusión de compra para prototipo: no se ha encontrado un actuador FEETECH con bus, realimentación, cuerpo y montaje equivalentes al SCS15 que sea claramente más barato. El SCS0009 es la opción inteligente más barata de la misma familia, pero no conserva el montaje ni el par. Para validar la geometría mecánica con la misma horquilla, el SG-5010 (citado expresamente por OT3657) es la opción más barata; no reproduce la electrónica ni la realimentación. El MG996R es otra alternativa de formato estándar, pero la horquilla cita MG995, no MG996R. El precio mostrado para SCS15 en Robot-Maker ha bajado a 20 € en la consulta más reciente (antes figuraba 24 €); confirmar al comprar.

Los pares de bloqueo no son una carga de trabajo admisible. La ficha del SCS15-C022 declara a 6 V 4,5 kg·cm de par nominal (0,441 N·m) y 14,2 kg·cm de bloqueo. Como estimación estática en un brazo horizontal, la masa puntual equivalente en la punta es m = τ/(g·r): con r = 300 mm, unos 0,150 kg (150 g) al par nominal; a 200 mm, 225 g; a 100 mm, 450 g. Son cifras ideales de carga total en ese radio, no carga útil añadible: incluyen cualquier masa del brazo, horquilla móvil, cableado y objeto. Para un prototipo con margen, limitar la carga externa total a aproximadamente un tercio del par nominal da unos 50 g a 300 mm, 75 g a 200 mm o 150 g a 100 mm, antes de descontar el peso propio. Si el brazo extendido pesa demasiado, la carga útil en la punta puede ser cero. A 7,4 V la ficha indica 5 kg·cm nominales; no usar esa cifra hasta confirmar la variante, fuente y cableado. Las aceleraciones y golpes reducen más la capacidad. Hay que pesar cada tramo y su carga y calcular el momento real antes de definir carga nominal del robot.

El SCS15 permite posiciones intermedias y devuelve posición medida, además de velocidad/carga/voltaje/temperatura según el protocolo. Su sensor es un potenciómetro de 1024 pasos sobre unos 220° (resolución nominal aproximada 0,215°), no un encoder absoluto de alta resolución; holgura y precisión real deben ensayarse.

#### Encaje del primer eje con el SCS15-C022

En el visor del brazo completo, orientar hacia atrás la carcasa, el soporte y el conector de cada servo del primer eje. Los discos motriz y pasivo quedan en los lados opuestos respecto al croquis anterior. El preajuste «Brazos al frente» representa 90° en el eje 1 y cero en el eje 2 y el codo. El recorrido y la capacidad de sostener esa postura quedan pendientes de validación física.

El [visor 3D](modelos_3d/hombro_SCS15_primer_eje.html) usa el C022 con su salida estriada de 25 dientes y el apoyo pasivo coaxial. Un soporte fijo une sus orejas al perfil 2040. La OT3657 se dibuja como horquilla móvil unida a los dos discos. Su orientación y la del soporte permiten alinear el giro con el perfil y dejar el eje a 30 mm del extremo en el modelo.

El plano del C022 indica 46,5 mm en el montaje con los dos discos. La separación entre las alas de la OT3657 se ha supuesto en 47,5 mm para visualizar el montaje, con dos calces de 0,5 mm. El adaptador fijo, los calces y las fijaciones siguen como propuestas. Para cerrar el encaje hay que medir el hueco, el patrón de agujeros de ambos discos, el paso libre para los tornillos y el cable, y comprobar el recorrido en la pieza real. El KP05 y el perno pasante corresponden al croquis previo. La necesidad de un soporte externo adicional depende de la carga en el eje.

La ficha de Otronic indica chapa de 2 mm y una envolvente aproximada de 40 × 20 × 36 mm para el servo compatible. Falta una cota publicada del hueco entre alas y un plano acotado de sus agujeros. FEETECH indica estriado 25T, Ø5,9 mm, y tornillo central M3 × 6 para la salida. El patrón de unión disco-ala se debe comprobar aparte en ambos lados, junto con el contenido del kit.

#### Segundo eje del hombro con U2 seleccionada

El [modelo de dos ejes](modelos_3d/hombro_SCS15_dos_ejes.html) añade un SCS15-C022 unido al puente de U1 por un adaptador y girado 90° respecto al primero. El centro del segundo giro se sitúa 54 mm por debajo del primero en reposo. Su disco motriz y su apoyo pasivo sujetan U2 por ambos lados. La OT3657 está seleccionada para U2 y se dibuja con la misma separación supuesta de 47,5 mm que U1. El adaptador y sus cuatro fijaciones son esquemáticos. La interfaz con el brazo, el cable entre ambos ejes y la capacidad de carga quedan por verificar.

**Estado de decisión:** Otronic OT3657 seleccionada para U1 y U2. FEETECH SCS15 elegido para desarrollar el diseño. El visor usa dos SCS15-C022 por hombro. El encaje, los adaptadores y la compra quedan pendientes. El KP05 sigue como opción de apoyo externo si la carga final lo requiere.

**Codo de un eje (propuesta):** por codo, un SCS15-C022 (unos 58 g), una OT3657 candidata, un soporte fijo al perfil 2020 B6 de 150 mm y una fijación desmontable de la horquilla al 2020 B6 de 100 mm del antebrazo. Verificar el juego de discos disponible, el patrón real de U y el recorrido. Dos servos y dos horquillas adicionales quedarían pendientes de aprobación para ambos codos. [Visor 3D con brazo de 150 mm](modelos_3d/brazo_SCS15_con_codo.html) · [Croquis anterior con brazo de 200 mm](planos/codo_SCS15_propuesta.png).

**Interfaz al primer tramo del brazo (propuesta):** dos perfiles 2020 B6 cortados a 150 mm, unos 66 g por tramo según la [ficha Motedis de cuatro ranuras](https://www.motedis.com/daten/Technical/PDF%20datas/Profiles/20%20B-Type%20Slot%206/20x20%20B-type%20slot%206.pdf). Una escuadra por brazo cortada a 18 mm de ancho desde un angular comercial desigual 30 × 15 × 2 mm [Alumisan, ref. 1087](https://alumisan.com/biblioteca/Catalogo-Aluminio_Chapa-Bobina-Perfil-ALUMISAN-.pdf). El ala de 30 mm fija el 2020 en dos puntos con M5 y tuercas B6. El ala de 15 mm apoya por fuera en el puente de U2. Pendientes los dos agujeros del ala corta, su tornillería y la comprobación de rigidez y holgura.

Fuentes: [OT3657](https://www.otronic.es/es/soporte-de-montaje-corto-en-forma-de-u-para-servo), [SG-5010](https://www.otronic.es/es/servo-sg-5010-180-grados), [MG995](https://www.otronic.es/es/servo-mg995-180-grados), [FEETECH SCS15-C022: ficha técnica](https://evelta.com/content/datasheets/501-SCS15.pdf), [Robot-Maker: características y precio del SCS15](https://www.robot-maker.com/shop/moteurs-et-actionneurs/287-servomoteur-scs15-287.html), [FEETECH SCS0009: ficha oficial](https://www.feetechrc.com/Data/feetechrc/upload/file/20200612/6372755788264385048955364.pdf), [FEETECH: comparación y precio SCS0009](https://www.robot-maker.com/shop/blog/105_Comparateur-des-servomoteurs-feetech.html), [MG996R: precio y datos](https://tienda.bricogeek.com/servomotores/1684-servomotor-digital-mg996r.html), [SCS215: ficha de dimensiones](https://pages.switch-science.com/comparison/files/feetech/serial-scs/SCS215_datasheet.pdf), [ROBOTIS XC330-M288-T](https://emanual.robotis.com/docs/en/dxl/x/xc330-m288/), [Generation Robots: precio](https://www.generationrobots.com/en/403889-dynamixel-xc330-m288-t-servo.html).


### Pinza en V pasiva (propuesta)

El [visor 3D](modelos_3d/brazo_SCS15_con_codo.html) incorpora una pinza en cada antebrazo y un detalle de las fijaciones.

Por mano: dos tiras de [polipropileno compacto CEPLASA de 0,8 mm](https://www.corteamedida.com/tienda/polipropileno-compacto/pp-compacto-translucido/) de 60 × 14 mm, cuatro [tornillos de cabeza alomada M5 × 6](https://www.motedis.es/es/Tornillo-DIN-7380/M5x6), cuatro [tuercas de martillo B6 M5 Motedis S6BHASNM5](https://www.motedis.es/es/Tuerca-cabeza-martillo-tipo-B-ranura-6-M5) y cuatro arandelas planas M5 ISO 7089 (5,3 × 10 × 1 mm). Probar el apriete en la ranura de 5,5 mm de profundidad con una muestra. Un retal rígido forma el tope bajo de descarga sobre la mesa. Los dedos flexan como un resorte. El brazo aporta el movimiento para agarrar y retirar la pinza. La propuesta prescinde de un actuador dedicado en la mano y queda pendiente de validación.

## 19. Suministro local de perfiles modulares — candidato

MiniTec España, C/ Carlos Jiménez Díaz, 7, Polígono La Garena, Alcalá de Henares; teléfono 91 656 26 52. Suministra perfiles de aluminio modulares. Su catálogo público muestra series 30 y 45 y secciones como 23 × 23, 16 × 30 y 30 × 30 mm. No se ha confirmado compatibilidad con la familia seleccionada para este catálogo: tipo B, ranura 6, secciones 20 × 20, 20 × 40 y 40 × 40.

**Estado:** proveedor local candidato; no sustituye la selección Motedis tipo B6 ni autoriza mezclar accesorios. Consultar a MiniTec por secciones, ranura, perfiles cortados y venta a particulares; comparar geometría completa antes de decidir.

Referencia de compra con compatibilidad más clara: Motedis publica perfiles 20 × 20 y 20 × 40 tipo B ranura 6 y servicio de corte a medida; el catálogo también lista 40 × 40 tipo B ranura 6. Revisar existencias y precio al comprar.

**Alcance geográfico:** MiniTec está en el polígono de La Garena, no en el centro urbano. Sacosa, Paseo de los Curas 25, anuncia perfilería de aluminio para construcción/acabados; no hay confirmación de que suministre el perfil estructural ranurado B6 del proyecto. No clasificarla como sustituto sin medir ranura, sección y accesorios. Fuente: https://sacosa.es/ceramica-y-banos/perfileria/

## 20. Requisitos de base y tracción del Robot Modular 01 (seguimiento; no es catálogo aprobado)

- Requisitos comunicados por el usuario: dos ruedas motrices con dos motores y una rueda loca; uso interior sobre suelo liso sin umbrales; velocidad habitual de 0,3 m/s, límite regulado de 0,6 m/s; pendiente mínima de 10° y mejora deseable; autonomía objetivo de 24 h con movimiento frecuente.
- Longitud útil objetivo del umbilical: 3 m. Se requiere alimentar el robot y cargar la batería instalada a la vez. Calibre, caída de tensión, conectores, alivio de tracción y fuente se dimensionarán con las corrientes finales.
- Base elevada con caja nominal de 400 × 400 mm. Eje motriz 115 mm delante de la columna. Contacto de la rueda loca 230 mm detrás en su posición de arrastre. Con Caujolle Ø300 se estudiaron 560 mm de vía y 648 mm de ancho exterior. La variante impresa del visor dibuja 532 y 582 mm respectivamente. Los largueros 2040 se dividen en el paso de la tracción y se refuerzan con un puente superior.
- Planchas de aluminio consideradas como elementos resistentes y de cerramiento: placa superior portante de 6 mm, bandeja inferior de 4 mm, paneles laterales y trasero de 3 mm atornillados como paneles de cortante y tapa frontal extraíble de 3 mm. La tapa frontal cerrada puede contribuir a la rigidez; abierta, deja una discontinuidad. Aleación, tornillería, patrón de fijación, espesor y capacidad estructural siguen sin validar.
- El visor muestra la Eementor tumbada en estudio y conserva la envolvente para la BullTron. Representa 158 mm de caja, 176 mm de bandeja a plato y 273 mm de suelo a plato para la variante impresa. [Visor 3D del montaje](modelos_3d/robot_modular_brazos_pinzas_base.html).
- El plato giratorio se representa con giro limitado de ±90° y un bucle conceptual para el umbilical. Rodamiento, actuador, tope, retención del cassette, contactos por presión, tapa y cargador continúan sin seleccionar.
- Montaje 3D integrado, partiendo del visor de los brazos y manteniendo las dos pinzas pasivas en V: [robot_modular_brazos_pinzas_base.html](modelos_3d/robot_modular_brazos_pinzas_base.html). El control permite revisar la base, variar el giro de columna y extraer visualmente la batería. No valida estabilidad, rigidez, pendiente, autonomía ni interferencias.
- Cytron marca la WL-SPG-80 como descatalogada. Se conserva como referencia geométrica de Ø80 mm con banda de goma, llanta ABS y alojamiento para eje en D de 6 mm. El encaje en el eje NFP y la carga admisible quedan pendientes. [Ficha Cytron](https://my.cytron.io/p-plastic-wheel-for-spg30-spg50-80mm). La banda de 28 mm y el buje de 30 mm correspondían al visor de la versión anterior.
- Motorreductor del montaje nuevo: NFP-GM37-555-EN 12 V / 21 W, 90:1 y encoder, dos unidades. Confirmar eje, disponibilidad y precio de la variante.
- Comprobaciones pendientes: eje y carga de la rueda, masa y par sostenido de los motores, capacidad del controlador, carga sobre la rueda loca, tensión del motor con batería, flexión/pandeo de las placas, uniones atornilladas, centro de masas en posturas de brazos, pendiente de 10° y consumo para 24 h.

### Despeje y protección de tracción

La cara inferior de la bandeja que protege los motores debe quedar al menos a **100 mm del suelo con el robot cargado**. Los motores y sus bridas deben quedar por encima de esa bandeja. La versión Ø280 usaba 110 mm nominales y el estudio Ø300 estima 120 mm. La variante impresa mostrada en el visor queda en 97 mm nominales.

El montaje de Ø80 mm fue el estudio anterior, con 41 mm de suelo a bandeja. El visor integrado representa la variante con rueda impresa, banda EPDM y KFL003.

La versión anterior de Ø280 empleaba dos ruedas neumáticas Deli S-374 11×4.00-4 TL 6PR, con llantas Sonamia S006945 y cámaras Keiyama CA04-400-9090. Fue la referencia previa al estudio de la Caujolle Ø300.

| Componente comercial | Cant. | Características | Precio unitario de referencia |
|---|---:|---|---:|
| [Neumático Deli S-374 6PR, Keiyama PA04-400-DEL07](https://www.keiyama.eu/pneus/tondeuse-autoportee/pneu-gazon-deli-s-374-11x4-00-4-tl-6pr.html) | 2 | Ø280 × 107 mm nominales, 11×4.00-4 | 19,80 € TTC |
| [Llanta Sonamia S006945](https://www.bati-avenue.com/jante-2-10x4-4n1-75-52x70n-25-km-h-div-s006945.html) | 2 | Acero 2.10×4 TT, centrado Ø52 mm, 4 agujeros Ø8,5 mm en círculo Ø70 mm | 34,20 € TTC |
| [Cámara Keiyama CA04-400-9090](https://www.keiyama.eu/chambre-a-air-11x4-00-4-valve-coudee-90-90.html) | 2 | 11×4.00-4, válvula acodada | 7,20 € TTC |
| [DHM KFL003, ref. 04030205](https://www.dhm-online.com/en/ball-bearing-with-bracket/280-bearing-with-an-aluminium-diamond-shape-flange-unit-kfl003.html) | 4 | Ø17 mm, soporte con brida y rodamiento, dos por rueda en la variante económica elegida | 8,66 € con IVA, sin envío |
| [Rodamiento SKF 6003-2RSH](https://www.skf.com/group/products/rolling-bearings/ball-bearings/deep-groove-ball-bearings/productid-6003-2RSH) | 4 | Ø17 × Ø35 × 10 mm, referencia histórica del visor con cartuchos | Presupuesto de referencia |
| [Rueda loca Blickle LE-VE 80R](https://www.blickle.fr/roues-roulettes/gamme-standard/roulettes-caoutchouc-standard/roulettes-caoutchouc-standard-series-ve) | 1 | Ø80 × 25 mm, altura 102 mm, platina 100 × 85 mm, calce nominal de 8 mm | Pendiente |

Subtotal de neumáticos, llantas y cámaras **122,40 €** antes de envío, bujes, ejes, apoyos y montaje. Precios publicados por los comercios franceses. Deli publica el tamaño con llanta de referencia de 2.75 pulgadas. Keiyama admite la llanta 2.10×4, que en esta referencia requiere cámara. La anchura y el radio de rodadura reales se medirán en la rueda montada y cargada. Confirmar presión admisible del conjunto con neumático, llanta y cámara. [Ficha Deli](https://delitire.com/website/product/s-374/) · [Catálogo Sonamia](https://sonamia.fr/wp-content/uploads/2022/04/BF-BKT-2024-INTERcouv-v1-16022024-digital.pdf).

Cotas de referencia de la versión Ø280. Bandeja protectora a **110 mm del suelo**, ejes a **140 mm**, y cara superior del plato a **286 mm**. Entre la parte baja de la brida del NFP y la cara interior de la bandeja de 4 mm quedan 5 mm nominales. Huella de caja 400 × 400 mm, vía motriz 520 mm, ancho exterior de neumáticos 627 mm, separación lateral nominal de neumático a caja 6,5 mm por lado. Con carga, ajustar el calce trasero para nivelar y comprobar el mínimo de 100 mm.

### Ruedas de carretilla como alternativa comercial

| Componente | Estado | Cant. | Precio publicado |
|---|---|---:|---:|
| [Caujolle S2700P 300 R20 Premium, ficha 731](https://caujolle-ruedas.es/ruedas-inflables/731-rueda-de-carretilla-de-mano-inflada-diametro-de-300-mm-carga-de-150-kg-y-eje-de-20-mm-s2700p-neu-400-4.html) | Alternativa de respaldo, unión motriz pendiente | 2 | 34,98 € unidad con IVA, 69,96 € la pareja antes de portes |

Rueda neumática 4.00-4 de Ø300 × 88 mm, cubo de 74 mm, cojinete de rodillos Ø20 mm y llanta de polipropileno. En el estudio anterior se comparó con la Deli/Sonamia de Ø280. El ahorro bruto es de **52,44 €** frente a la pareja anterior de 122,40 €. Solo se reduce el presupuesto total si el sobrecoste de adaptar la transmisión y nivelar el apoyo trasero queda por debajo de esa cifra, frente al presupuesto Ø280. Los presupuestos Ø280 de este documento quedan como referencia hasta cotizar la adaptación. [Replanteo en el diseño principal](diseno_robot_modular_01.md#ruedas-caujolle-ø300-como-alternativa).

### Rueda impresa seleccionada para el prototipo

| Componente | Cantidad | Estado y fuente |
|---|---:|---|
| Cuerpo de rueda impreso en PETG, Ø250 mm | 2 | Seleccionado para el prototipo. [Wheelwright](https://github.com/kai-kircher/zoomm) como referencia paramétrica. [Probeta STL](modelos_3d/rueda_impresa_250_probeta.stl) y [visor](modelos_3d/rueda_impresa_250_vista.html). CAD con taladros de la brida y validación pendientes. |
| Banda comercial de EPDM 50 × 2 mm | 2 tramos | Seleccionada. [Greendale EP2X50BND](https://www.greendalerubber.nl/en/epdm-skirtingboard-2x50mm). Ø254 mm una vez montada. |
| Buje motriz metálico con brida para eje Ø17 mm | 2 | Tipo elegido. Referencia exacta, fijación al eje y patrón de tornillos pendientes. [STL de prueba del buje Ø17](modelos_3d/buje_motriz_brida_17_probeta.stl) y [vista 3D del buje](modelos_3d/buje_motriz_brida_17_vista.html). Reproduce la brida ilustrativa de Ø72 × 5 mm, 32 mm de largo total, alojamiento nominal de Ø17 mm y cuatro taladros Ø5,5 en círculo Ø56. Solo para comprobar el encaje. La pieza motriz definitiva y su bloqueo al eje siguen pendientes. |

Candidato de compra para el buje motriz: [brida Mädler 14090120](https://www.maedler.de/Article/14090120) y [casquillo 1210 de Ø17, ref. 62250317](https://www.maedler.de/Article/62250317). Precio publicado conjunto 16,75 € por rueda antes de portes y pendiente de confirmar IVA en destino. Ø120 exterior, centrado Ø80, seis taladros Ø7,5 en círculo Ø100 y masa de 1,157 kg por lado. Queda por adaptar el centro impreso y evaluar si compensa el peso frente a un buje compacto.

Diámetro exterior de 254 mm y 97 mm nominales de despeje. [Cálculos y concepto](diseno_robot_modular_01.md#rueda-impresa-con-banda-de-goma-seleccionada).

### Inventario de referencias de batería

La **Eementor EE-LFP1220 de 20 Ah y 1,9 kg** es la referencia elegida para el primer prototipo. La BullTron Mover de 5 kg fija la envolvente máxima de diseño de esta base y se conserva como opción mediana. La Xmart de unos 10 kg es el ejemplo grande del inventario. La masa del cassette y sus conexiones se contabiliza aparte.

| Clase | Modelo de ejemplo | Masa de la batería | Capacidad nominal a 12,8 V | Dimensiones publicadas (largo × ancho × alto) | Descarga máxima publicada |
|---|---|---:|---:|---|---:|
| Pequeña, hasta unos 2 kg | Eementor EE-LFP1220, referencia del primer prototipo | 1,9 kg | 20 Ah / 256 Wh | 182 × 78 × 175 mm | 20 A (37,5 A durante 3 s) |
| Mediana, hasta unos 5 kg | BullTron Mover 50 Ah, envolvente máxima de esta base | 5 kg | 50 Ah / 640 Wh | 196 × 132 × 167 mm | 50 A continuos |
| Grande, referencia de inventario | Xmart XMB LiFe-12.8-100, seleccionada como ejemplo grande | ≈10 kg | 100 Ah / 1.280 Wh | 260 × 168 × 220 mm hasta terminales | 100 A |

[Catálogo Eementor](https://energy.eementor.co/pages/deep-cycle-batteries) · [Ficha BullTron](https://www.bulltron.de/batterien-12v/lifepo4-12-v-50ah-mover) · [Ficha Xmart](https://www.xmart-ups.com/manuales/MAN-BATT-LFP-12.8-100AH-ES.pdf).

- **Presupuesto de la Eementor:** 90 € provisionales para la batería. El precio y el envío quedan sujetos a cotización de Eementor. Se toma como referencia de coste el precio publicado de 89,99 € de una [ECO-WORTHY de 20 Ah y 2,2 kg](https://de.eco-worthy.com/products/12v-20ah-tragbarer-lifepo4-lithium-batterie).
- **Autonomía de la Eementor:** unas 2 h 12 min con los dos motores de tracción a 84 W en conjunto, partiendo de carga completa, con un 90 % de rendimiento y un 20 % de reserva. Los brazos y la electrónica se calculan aparte.
- **Encaje de la Eementor:** sus 175 mm de alto de pie superan los 148 mm interiores nominales entre planchas de la caja, antes de sumar las guías y la retención. Tumbada sobre su cara de 182 × 175 mm, su envolvente tendría 78 mm de alto. El montaje depende de que Eementor autorice esa orientación y de comprobar la retención, la salida de cables y los contactos del cassette. El visor muestra la Eementor tumbada dentro de la envolvente reservada para la BullTron.

BullTron publica 196 × 132 × 167 mm y admite el montaje tumbado. En la base se coloca centrada, con 196 × 167 mm en planta y 132 mm de altura. El cassette tiene un fondo propuesto de 224 × 200 mm y sale por la abertura frontal de 260 mm. Los terminales y el recorrido de cable quedan en el lateral. La ubicación exacta de los terminales y el conjunto de guías, retención y contactos por presión requieren comprobación con las piezas.

**Cotas nominales del visor.** Caja de 158 mm desde debajo de la bandeja hasta la cara superior de la placa fija. Hay 12 mm reservados para el rodamiento y 6 mm para el plato giratorio. En la variante impresa del visor, la bandeja está a 97 mm y el plato a 273 mm del suelo. Con la Caujolle son 120 y 296 mm, respectivamente. La distancia de bandeja a plato es de 176 mm en ambos estudios. Las cotas con carga se comprobarán en el montaje.

Con los supuestos de planificación del 80 % de energía nominal y el 90 % de rendimiento, la mediana aporta unos 461 Wh a las cargas. Para alcanzar 24 h el robot completo tendría que promediar como máximo 19,2 W. Consumos y escenarios en el [diseño principal](diseno_robot_modular_01.md#formatos-de-batería-y-autonomía-preliminar).

### Presupuesto de la base coaxial Ø280

Estimación de materiales para un prototipo documental, con Eementor de 20 Ah y dos NFP 90:1. Los precios comerciales son referencias publicadas en euros antes de portes. Los rangos para mecanizado, electricidad y estructura son partidas de planificación pendientes de cotizar. Consulta del 29 de noviembre de 2026.

| Partida | Coste orientativo | Referencia o alcance |
|---|---:|---|
| Dos ruedas motrices | 122,40 € | Neumáticos Deli S-374, llantas Sonamia y cámaras Keiyama de la tabla anterior |
| Dos NFP 12 V / 21 W, 90:1 | 59,00 € | [NFPshop](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en), 29,50 € publicados para la familia, variante exacta pendiente |
| Cuatro SKF 6003-2RSH | ~28 € | [RS](https://fr.rs-online.com/web/p/roulements-a-billes/4419997) |
| Rueda loca Blickle LE-VE 80R | 17,76 € | [Precio publicado](https://roulementdunet.com/9735-roulette-pivotante-200kg-en-caoutchouc.html), [ficha Blickle](https://www.blickle.es/ruedas-industriales/programa-estandar/ruedas-de-goma-estandar/ruedas-de-goma-estandar-serie-ve) |
| Batería Eementor EE-LFP1220 | ~90 € | Reserva de presupuesto, pendiente de oferta del modelo exacto |
| Chasis y caja | 120–200 € | Planchas de aluminio, perfiles, corte, taladros, fijaciones, tapa y cassette |
| Dos transmisiones mecánicas | 130–320 € | Ejes Ø17, bujes de brida, cartuchos, acoplamientos y retenciones. Incluye previsión de mecanizado |
| Control de tracción y distribución de la base | 130–210 € | Controladores, reguladores, control, protección y cableado. [Pololu en TME](https://www.tme.eu/fr/details/pololu-2991/controleurs-de-moteur-modulaires/pololu/g2-high-power-motor-driver-18v17/) es una referencia de presupuesto |
| Cargador LiFePO₄ | 25–50 € | Recarga independiente |
| **Total base móvil** | **720–1.100 €** | Con placa fija, batería, tracción y cargador |
| Giro de columna | +50–130 € | Apoyo giratorio, actuador, control y topes, pendientes de selección |
| Umbilical de 3 m con datos, alimentación y recarga | +65–150 € | Incremento estimado sobre la recarga independiente, pendiente de dimensionar |
| **Total con giro y umbilical** | **840–1.380 €** | Antes de portes y del montaje final |

El presupuesto cubre la base. Brazos, pinzas, columna y electrónica de alto nivel se contabilizan aparte. Las partidas con mayor incertidumbre son los bujes, los cartuchos y sus mecanizados. [Prestaciones y comprobaciones en el diseño principal](diseno_robot_modular_01.md#prestaciones-y-mejoras-de-la-base-coaxial-ø280).

### Variante económica de la base móvil (propuesta)

Este presupuesto de referencia usa ruedas Deli/Sonamia Ø280, los dos NFP 90:1, la Eementor de 20 Ah, la rueda loca, la caja de aluminio y el requisito de 100 mm de despeje con carga. Los precios describen una alternativa de montaje propio antes de portes. Los soportes DHM KFL003 están seleccionados para el prototipo. Su encaje y las demás referencias de esta variante siguen en estudio.

| Partida | Comprando todo el aluminio | Reutilizando perfiles y chapas |
|---|---:|---:|
| Ruedas, motores, rueda loca y batería | ≈289 € | ≈289 € |
| Caja de aluminio, perfiles, fijaciones y cassette | 180–215 € | 25–55 € |
| Dos transmisiones con soportes comerciales | 90–145 € | 90–145 € |
| Control de tracción, reguladores, protección y cableado | 70–110 € | 70–110 € |
| Cargador LiFePO₄ | 25–50 € | 25–50 € |
| **Total orientativo de la base móvil** | **655–810 €** | **500–650 €** |

- **Transmisión seleccionada para el prototipo.** Cuatro [DHM KFL003 de Ø17, referencia 04030205](https://www.dhm-online.com/en/ball-bearing-with-bracket/280-bearing-with-an-aluminium-diamond-shape-flange-unit-kfl003.html), dos por rueda, a 8,66 € por unidad (34,64 € con IVA de referencia, antes de envío). Cada unidad incluye el rodamiento y los prisioneros. Sustituyen a los 6003 sueltos y los cartuchos del presupuesto de referencia. Se prevén 55–110 € para dos ejes Ø17, dos acoplamientos, las pletinas, las fijaciones y dos bujes idénticos para centrado Ø52, patrón Ø70 y giro en ambos sentidos. Total de transmisión, 89,64–144,64 €, redondeado a 90–145 €. La suma de la base ya incluía esta opción. Los rangos de fabricación siguen sujetos a cotización. El [replanteo dimensional](diseno_robot_modular_01.md#prestaciones-y-mejoras-de-la-base-coaxial-ø280) requiere verificar cotas y carga del DHM, la retención axial, el ajuste del acoplamiento y la accesibilidad de tornillos y prisioneros.
- **Alternativa de reserva KP003 de pedestal.** Dos apoyos por lado, Ø17 mm, 9,65 € por unidad según [DHM](https://www.dhm-online.com/en/ball-bearing-with-bracket/1568-bearing-with-an-aluminium-pillow-shape-flange-unit-kp003.html). En el KP003 ASAHI el centro está a 24 mm del pie. Apoyado directamente sobre la bandeja a cota 114 mm dejaría el eje a 138 mm. Un calce de 2 mm alcanzaría la cota nominal con las dimensiones de referencia, pero aún hace falta resolver el anclaje estructural. La ficha web del proveedor mezcla Ø17 mm con un bloque de cotas para Ø10 mm. Pedir plano de la referencia 04030105 antes de descartarlo o montarlo.
- **Control.** Un [Cytron MDD10A](https://opencircuit.es/producto/10amp-5v-30v-dc-motor-driver-2-channels) tiene un precio de referencia de 33 € y cubre los dos canales. Esta opción depende de incorporar y comprobar detección y corte de sobrecorriente por canal, así como protecciones de alimentación. [Ficha de aplicación de Cytron sobre bloqueo y alimentación](https://www.cytron.io/tutorial/motor-driver-power-supply-regenerative-stall-current).
- **Aluminio.** El visor muestra unos 1,34 m netos de 2040 y un conjunto de chapa formado por dos placas de 400 × 400 mm (4 y 6 mm) y seis paños de 3 mm. [Evek](https://evek.red/aluminio/2551-chapa-de-aluminio-12-3mm-almg3-33535-chapa-de-aluminio-placas-de-aluminio-corte-de-chapa-seleccionable-tama-o-deseado.html) publica 35,02 € y 47,27 € para las dos placas y 61,04 € para un formato de 800 × 400 × 3 mm. [Motedis](https://www.motedis.es/es/Tipo-B-ranura-6/Perfiles-de-aluminio) lista el perfil 2040 desde 9,53 €/m. El cálculo con material comprado presupone cortar los paños finos y taladrar en el montaje propio. La reutilización depende de contar con tamaños, espesores y propiedades aptos. El inventario propuesto del robot no acredita existencias físicas.

Prioridad de ahorro: cotizar un solo diseño de buje y soporte para ambos lados, y comprobar el material reutilizable antes de encargar perfiles o planchas. Los rangos no incluyen mano de obra de montaje ni giro de columna o umbilical.

### Opciones adicionales de ahorro (en estudio)

En el presupuesto de referencia, con dos NFP 90:1, cuatro KFL003, ruedas Ø280, batería Eementor de 20 Ah, cargador y el requisito de 100 mm de despeje con carga, el objetivo con compra selectiva de retales y montaje propio es de **600–730 €** antes de portes. Parte de 289,16 € de ruedas, motores, rueda loca y batería. Para sostener el objetivo, las cotizaciones tendrían que situar caja y cassette en 125–170 €, dos transmisiones en 90–110 €, control y protecciones en 70–110 € y cargador en 25–50 €. Son límites de planificación y aún no hay cotizaciones del lote ni de los bujes.

- **Aluminio.** Buscar primero retales identificados para las placas de 400 × 400 mm de 4 mm y 6 mm. Las dos placas suman 82,29 € nuevas según [Evek](https://evek.red/aluminio/2551-chapa-de-aluminio-12-3mm-almg3-33535-chapa-de-aluminio-placas-de-aluminio-corte-de-chapa-seleccionable-tama-o-deseado.html). Para un formato de 800 × 400 mm, el mismo proveedor publica 61,04 € en 3 mm y 41,55 € en 1 mm. La diferencia de 19,49 € es para la plancha entera. Evaluar chapa fina plegada solo en los paños de cerramiento. Primero habría que llevar las cargas al bastidor y a los refuerzos para sustituir la función de cortante de los laterales actuales. Verificar la rigidez de la caja y de la fijación de la columna.
- **Transmisión.** Pedir precio de los dos bujes idénticos y dos ejes Ø17 juntos. El objetivo de 90–110 € para la transmisión deja 55–75 € aproximadamente para ejes, bujes, pletinas, fijaciones y acoplamientos después de los cuatro KFL003 (34,64 €). Comparar un buje torneado sencillo con una brida plana y un casquillo comercial con chaveta. Un ejemplo es el [Taper-Lock 1008 de Ø17](https://adajusa.es/es/casquillos-conicos-taper-lock-para-pinones/7053-casquillo-conico-taper-lock-tamano-1008-8435532870531.html), que exige cubo compatible. Cotejar precio completo, centrado Ø52, PCD Ø70, retención axial, espacio y esfuerzos en giro y frenada antes de cambiar el buje.
- **Ruedas.** Para el prototipo se seleccionó el cuerpo impreso de Ø250 con banda EPDM. El presupuesto de esa variante se calculará con los costes de impresión, el buje y las fijaciones elegidos. La Caujolle Ø300 queda como referencia comercial.
- **Prototipo por fases.** Con una fuente de banco adecuada ya disponible, se pueden aplazar los 90 € de batería y 25–50 € de cargador hasta validar la tracción. El mismo objetivo se convierte en unos 485–590 € para la primera fase con cable, antes de añadir un umbilical definitivo. Dimensionar fuente y protecciones para el controlador y el frenado. La base autónoma conserva su presupuesto con batería.

El límite de 100 mm de despeje debe comprobarse con carga y la pendiente de 10° se mantiene como requisito de ensayo.
