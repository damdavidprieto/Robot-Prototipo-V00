# Catálogo de baterías comerciales para robot pequeño

**Revisión:** 05/12/2026
**Estado:** catálogo comparativo; no hay batería seleccionada ni comprada.
**Ámbito:** robots pequeños, como referencia inicial por debajo de 10 kg. La masa por sí sola no determina la batería: importan el ciclo de trabajo, la tensión del bus, el consumo medio y los picos de corriente.

## Resumen

El catálogo conserva cinco packs compactos de 75–100 Wh y amplía la comparación con seis opciones LiFePO₄ de 89,6–256 Wh, todas con precio publicado inferior a 150 €. La Green Cell 7 Ah queda como mínimo económico de referencia; las opciones más atractivas por precio/capacidad son Green Cell 12 Ah y 20 Ah, mientras que LIVEN 15 Ah publica mayor corriente continua por euro. Son datos de vendedores, no ensayos propios. No hay elección de compra todavía.

## Alternativas ampliadas por debajo de 150 €

| Modelo | Tensión / capacidad | Energía | Descarga publicada | Masa / dimensiones publicadas | Precio observado | Valor preliminar |
|---|---:|---:|---|---|---:|---|
| [Green Cell LFPGC12V7AH](greencell-lfpgc12v7ah-89-6wh.md) | 12,8 V / 7 Ah | 89,6 Wh | 7 A estándar; 15 A pico | 0,94 kg; 151 × 65 × 95 mm | 40,60 € | Escalón mínimo barato; continuo justo para dos motores nominales del antecedente. |
| [Green Cell LFPGC12V10AH](greencell-lfpgc12v10ah-128wh.md) | 12,8 V / 10 Ah | 128 Wh | 10 A estándar; 15 A pico | 1,26 kg; 155 × 100 × 100 mm | 47,31 € | Poco más cara que 7 Ah y más energía; corriente aún limitada para picos de tracción. |
| [Green Cell LFPGC12V12AH](greencell-lfpgc12v12ah-153-6wh.md) | 12,8 V / 12 Ah | 153,6 Wh | 12 A estándar; 24 A pico | 1,46 kg; 151 × 99 × 95 mm | 50,15 € | Buena relación precio/energía; pico publicado, duración no especificada. |
| [LIVEN LVIF15-12/30](liven-lvif15-12-30-180wh.md) | 12,8 V / 15 Ah | 180 Wh | 30 A continuo; 40 A/15 s | 1,7 kg; 152 × 99 × 94 mm | 85,00 € | Mejor margen de corriente anunciado; confirmar precio final, bornes y compatibilidad del cargador. |
| [Green Cell LFPGC12V20AH](greencell-lfpgc12v20ah-256wh.md) | 12,8 V / 20 Ah | 256 Wh | 20 A estándar; 30 A pico | 2,32 kg; dimensiones discrepantes: 181 × 76 × 170 vs 185 × 80 × 170 mm | 85,90 € | Mejor coste por Wh observado; más pesada y corriente inferior a LIVEN. |
| [NX AML9133](nx-aml9133-153-6wh.md) | 12,8 V / 12 Ah | 153,6 Wh | 24 A DC; la página también indica 30 A «<3 s» | 1,6 kg; 151 × 98 × 94 mm | 94,23 € | Alternativa compacta de tracción; confirmar la interpretación de la cifra de pico y garantía. |

Los precios anteriores son los publicados por los vendedores consultados el 05/12/2026. Mauser muestra IVA portugués al 23 % y avisa que el precio/datos pueden variar; comprobar precio final, impuestos aplicados, transporte y stock en el carrito. LIVEN aparece a 85 € con IVA peninsular incluido; comprobar el modelo y los bornes de la unidad entregada. Coste aproximado por Wh: Green Cell 12 Ah ≈0,33 €/Wh; Green Cell 20 Ah ≈0,34 €/Wh; Green Cell 10 Ah ≈0,37 €/Wh; Green Cell 7 Ah ≈0,45 €/Wh; LIVEN ≈0,47 €/Wh; AML9133 ≈0,61 €/Wh. Es una división de precio anunciado entre energía nominal, sin portes ni coste de cargador.

## Selección para continuar

- **Mínimo económico:** Green Cell 7 Ah / 89,6 Wh a 40,60 €. Útil como referencia ligera para pruebas limitadas; no ofrece margen razonable para dos motores en bloqueo.
- **Mejor compra por energía publicada:** Green Cell 12 Ah / 153,6 Wh a 50,15 €. Duplica prácticamente la energía con un sobreprecio moderado; los 12 A estándar y pico de 24 A requieren confirmar perfil, duración del pico y disponibilidad de la ficha técnica.
- **Más energía por euro:** Green Cell 20 Ah / 256 Wh a 85,90 €. Buena autonomía potencial si caben 2,32 kg y las dimensiones; el vendedor da 20 A estándar y 30 A pico, no significa que soporte sostenidamente todos los picos del robot.
- **Más corriente anunciada:** LIVEN 15 Ah / 180 Wh a 85 €. El vendedor declara 30 A continuos y 40 A durante 15 s, por lo que es la candidata con mayor margen de corriente del grupo de precio bajo. La ficha de la página presenta datos de bornes contradictorios entre el texto y su tabla: pedir confirmación por escrito antes de compra.
- **Alternativa de tracción con documentación pendiente:** NX AML9133 a 94,23 €. La página mezcla “24 A DC” y “30 A (<3 s)” bajo campos poco claros; no contabilizar 30 A como continuo.

Para el antecedente de dos motores NFP, 26 A de bloqueo combinado es un escenario de fallo/pico y no debe convertirse en corriente de trabajo. LIVEN es la única candidata de esta tabla que anuncia 30 A continuos, pero esto no valida la alimentación simultánea de motores, servos y control ni sustituye drivers con limitación de corriente, fusible y corte.

| Orden de interés | Modelo | Química / tensión | Energía nominal | Corriente publicada | Masa / dimensiones | Precio observado | Lectura para el robot |
|---:|---|---|---:|---|---|---:|---|
| 1 | [NX AML9131](nx-aml9131-96wh.md) | LiFePO₄ / 12,8 V | 96 Wh | 15 A DC; hasta 20 A <3 s, según vendedor | 1,1 kg; 151 × 65 × 94 mm | 64,22 €; disponible al consultar | Mejor equilibrio preliminar energía/corriente/precio en tienda española; garantía publicada de solo 6 meses, confirmar. |
| 2 | [PaqPOWER PQ-LFP1275A](paqpower-pq-lfp1275a-96wh.md) | LiFePO₄ / 12,8 V | 96 Wh | 15 A | 0,94 kg; 151 × 65 × 91 mm | Sin precio público; solicitar cotización | Alternativa compacta con IP65 y datos del fabricante; canal de venta/precio no comprobado. |
| 3 | [SLS XTRON 3S 8000 mAh](sls-xtron-3s-8000mah-88-8wh.md) | LiPo / 11,1 V nominal | 88,8 Wh | 200 A declarados por el comercio (25C) | 0,534 kg; 165 × 65 × 24 mm | 84,70 € | Mucha corriente y muy ligera, pero requiere cargador balanceador, medición por celda y protecciones externas; no es la opción sencilla. |
| 4 | [Bosch GBA 18V 5,0 Ah](bosch-gba-18v-5ah-90wh.md) | Li-ion / 18 V nominal | 90 Wh | Corriente máxima no publicada en la ficha consultada | 0,62 kg; 74 × 114 × 56 mm | 112,53 € en tienda Bosch | Pack compacto de ecosistema consolidado; exige convertidores para buses de 12 V y 7,4 V, y verificar descarga admisible. |
| 5 | [Q-Batteries 12-7.5](q-batteries-12-7-5-96wh.md) | LiFePO₄ / 12,8 V | 96 Wh | 7,5 A continuo; 15 A <3 s según ficha | 1,10 kg; 151 × 65 × 98 mm | 39,90 € observado, sin stock en AKKUman | Económica y documentada, pero corriente demasiado ajustada para dos motores medianos; no priorizar para una base con actuadores. |

Los datos comerciales son una fotografía de las páginas consultadas el 05/12/2026; pueden variar. El precio no incluye necesariamente envío. Los modelos de 96 Wh están dentro del rango pedido. El SLS de 88,8 Wh y el Bosch de 90 Wh también. Las cifras de corriente de LiPo son la especificación anunciada por el vendedor, no una medición independiente.

## Criterio de energía

Como comparación de planificación —no especificación de fabricante— se usa **80 % de energía nominal aprovechable × 90 % de eficiencia del sistema = 72 % entregado a las cargas**. En consecuencia:

| Energía nominal | Energía entregada estimada | Carga media compatible con 1 h, por energía |
|---:|---:|---:|
| 88,8 Wh | ≈64 Wh | ≈64 W |
| 90 Wh | ≈65 Wh | ≈65 W |
| 96 Wh | ≈69 Wh | ≈69 W |

Como referencia aparte, el prototipo de rueda del proyecto registra dos motores NFP que juntos pueden consumir hasta 7 A a carga nominal (≈84 W a 12 V). Si esa carga nominal se mantuviera de forma continua, la estimación energética sería de unos **46 minutos con 88,8 Wh, 46 minutos con 90 Wh y 49 minutos con 96 Wh**, antes de añadir servos y electrónica. No es una predicción de autonomía: la carga nominal de motor no equivale al promedio del ciclo y el consumo real aún no se ha medido. Para lograr una hora con esos motores, el promedio total tendría que quedar por debajo de ≈64–69 W según el pack, dejando además margen para servos y control.

La cifra de autonomía se calcula con vatios medios medidos en los bornes de batería. No sustituye la comprobación de amperios máximos, respuesta del BMS, tensión y temperatura. A 20 W medios, una opción de 96 Wh daría unas 3,45 h bajo este supuesto; a 50 W, unas 1,38 h; a 70 W, cerca de 1 h. El robot del proyecto aún no tiene ese consumo medido.

## Compatibilidad con el robot

- El proyecto previo contiene candidatos NFP de **12 V** y servos FEETECH con bus de **7–8,4 V**. Una batería LiFePO₄ de 12,8 V cargada llega a unos 14,6 V; no conectar directamente esos motores o servos sin confirmar límites. Prever controlador/regulación compatible para tracción y un regulador independiente para servos.
- El prototipo de rueda documenta para dos NFP hasta **7 A / 84 W a carga nominal** y 26 A de bloqueo combinado. El margen energético de 75–100 Wh no implica una hora a esa carga; medir un ciclo real y presupuestar servos/electrónica.
- El candidato NX entrega 15 A DC según el vendedor. Es suficiente en energía para una hora bajo carga media de hasta ≈69 W en el escenario de cálculo, pero no garantiza picos de dos motores al bloqueo: la suma de bloqueo publicada para dos NFP es 26 A, antes de contar electrónica o actuadores. Debe haber limitación de corriente y estrategia de corte en los drivers.
- La batería más adecuada para un diseño ligero podría ser distinta si se elige un bus de 18 V, 3S LiPo o 12,8 V LFP. Conviene fijar primero motores/drivers y luego medir el ciclo representativo.
- Revisar protección fusible cerca del positivo, seccionador, polaridad, conectores, retención mecánica, aislamiento, cableado, monitorización de baja tensión, temperatura y método de carga. El BMS incorporado no sustituye estas medidas del sistema.
- No está verificado que ninguno de estos modelos permita cargar el robot mientras opera, conectarse a un umbilical o encajar en el cassette previsto.

## Criterio de autonomía y compatibilidad

La tabla histórica de 75–100 Wh se conserva para comparar packs compactos, no como recomendación de compra única. La estimación común del proyecto es **80 % de energía nominal aprovechable × 90 % de eficiencia = 72 % entregado a las cargas**. En ese escenario, 128 Wh dan ≈92 Wh útiles; 153,6 Wh ≈111 Wh; 180 Wh ≈130 Wh; y 256 Wh ≈184 Wh. El cálculo de una hora divide esa energía por la potencia media medida; no es una promesa de autonomía.

El antecedente de dos motores NFP registra hasta ≈84 W en carga nominal y 26 A de bloqueo combinado. Una batería de 12 A no podrá sostener 26 A; el BMS puede cortar con picos de arranque. La LIVEN declara 30 A continuos, pero hace falta confirmar los datos de esa variante y los límites reales de los controladores. El Green Cell de 20 Ah da energía por euro, no el mayor margen de corriente. Antes de elegir, medir ciclos reales y dimensionar los picos del sistema.

Las LiFePO₄ de 12,8 V pueden cargarse hasta 14,4–14,8 V según la ficha concreta. No alimentar directamente motores o servos hasta verificar sus rangos; prever regulación y buses separados. Seleccionar cargador compatible con el pack exacto, fusible cercano al positivo, seccionador, sujeción, aislamiento y monitorización térmica/eléctrica.

Los packs históricos NX AML9131, PaqPOWER, SLS XTRON, Bosch y Q-Batteries se conservan en la tabla inicial y sus fichas. Para la siguiente compra, cotizar primero Green Cell 12 Ah si el requisito prioritario es bajo precio y energía; LIVEN 15 Ah si el criterio principal es la corriente; Green Cell 20 Ah si prima la autonomía dentro de 150 €. La decisión final espera a datos medidos de motores, drivers, servos, masa, espacio y cargador.

La misión candidata de Prototipo 00 mantiene en su README un ejemplo de **40 Wh para 30 minutos**. Este catálogo amplía la comparación hasta 256 Wh sin alterar aquel escenario ni aprobar por sí solo un pack.

## Fuentes comunes de diseño

- Motores candidatos NFP 12 V, 3,5 A a carga nominal y 13 A al bloqueo por motor: [ficha de NFPshop](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en).
- Servos FEETECH SCS15: rango de alimentación publicado 4–8,4 V; 270 mA sin carga a 7,4 V y 2,5 A al bloqueo: [ficha de producto](https://evelta.com/scs15-7-4v-15kg-smart-control-digital-robot-servo-motor-ttl/).
- La configuración concreta, número de motores/servos y su uso durante una prueba de 1 h todavía deben fijarse antes de seleccionar el pack final.

## Fichas

- [Green Cell LFPGC12V7AH — 12,8 V, 7 Ah, 89,6 Wh](greencell-lfpgc12v7ah-89-6wh.md)
- [Green Cell LFPGC12V10AH — 12,8 V, 10 Ah, 128 Wh](greencell-lfpgc12v10ah-128wh.md)
- [Green Cell LFPGC12V12AH — 12,8 V, 12 Ah, 153,6 Wh](greencell-lfpgc12v12ah-153-6wh.md)
- [LIVEN LVIF15-12/30 — 12,8 V, 15 Ah, 180 Wh](liven-lvif15-12-30-180wh.md)
- [Green Cell LFPGC12V20AH — 12,8 V, 20 Ah, 256 Wh](greencell-lfpgc12v20ah-256wh.md)
- [NX AML9133 — 12,8 V, 12 Ah, 153,6 Wh](nx-aml9133-153-6wh.md)

- [NX AML9131 — 12,8 V, 7,5 Ah, 96 Wh](nx-aml9131-96wh.md)
- [PaqPOWER PQ-LFP1275A — 12,8 V, 7,5 Ah, 96 Wh](paqpower-pq-lfp1275a-96wh.md)
- [SLS XTRON 3S 8000 mAh — 11,1 V, 88,8 Wh](sls-xtron-3s-8000mah-88-8wh.md)
- [Bosch GBA 18V 5,0 Ah — 18 V, 90 Wh](bosch-gba-18v-5ah-90wh.md)
- [Q-Batteries 12-7.5 — 12,8 V, 7,5 Ah, 96 Wh](q-batteries-12-7-5-96wh.md)
