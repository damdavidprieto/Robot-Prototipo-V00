# Baterías comerciales compactas para robot pequeño (75–100 Wh)

**Revisión:** 05/12/2026  
**Estado:** búsqueda comparativa; no hay batería seleccionada ni comprada.  
**Ámbito:** robots pequeños, como referencia inicial por debajo de 10 kg. La masa por sí sola no determina la batería: importan el ciclo de trabajo, la tensión del bus, el consumo medio y los picos de corriente.

## Resumen

La opción más equilibrada para seguir evaluando es una batería **LiFePO₄ de 12,8 V y 7,5 Ah / 96 Wh con BMS**, concretamente la NX AML9131 como candidata de compra local. El vendedor informa 15 A de descarga DC y hasta 20 A durante menos de 3 s, 1,1 kg, tamaño compacto y un precio consultado de 64,22 € IVA incluido. No es aprobación de compra: falta confirmar por escrito la duración exacta del pico, el perfil de carga, la vida/ciclos garantizados, el plazo de garantía y el envío.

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

## Recomendación provisional

**Seguir con NX AML9131 como primera candidata de evaluación**, porque ofrece 96 Wh, datos de descarga de 15 A y pico anunciado de 20 A, dimensiones y peso compactos, precio visible y disponibilidad publicada en una tienda española. Antes de aprobarla, pedir confirmación escrita de: descarga continua y duración de pico; tensión/corriente de carga; documentación de transporte y conformidad; fecha de fabricación; garantía; y envío a Alcalá de Henares.

Si se necesita más robustez y hay presupuesto/canal B2B, cotizar PaqPOWER. No elegiría el Q-Batteries 12-7.5 para una base de dos motores medianos por su límite continuo publicado de 7,5 A. Reservaría el SLS para una arquitectura RC con alguien que gestione LiPo y su carga/almacenamiento. Bosch solo si se decide diseñar alrededor del bus de 18 V y se verifica su corriente máxima con el fabricante.

La misión candidata de Prototipo 00 mantiene en su README un ejemplo de **40 Wh para 30 minutos**. Esta carpeta amplía la comparación al rango pedido de 75–100 Wh y no altera aquel escenario ni aprueba por sí sola un pack.

## Fuentes comunes de diseño

- Motores candidatos NFP 12 V, 3,5 A a carga nominal y 13 A al bloqueo por motor: [ficha de NFPshop](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en).
- Servos FEETECH SCS15: rango de alimentación publicado 4–8,4 V; 270 mA sin carga a 7,4 V y 2,5 A al bloqueo: [ficha de producto](https://evelta.com/scs15-7-4v-15kg-smart-control-digital-robot-servo-motor-ttl/).
- La configuración concreta, número de motores/servos y su uso durante una prueba de 1 h todavía deben fijarse antes de seleccionar el pack final.

## Fichas

- [NX AML9131 — 12,8 V, 7,5 Ah, 96 Wh](nx-aml9131-96wh.md)
- [PaqPOWER PQ-LFP1275A — 12,8 V, 7,5 Ah, 96 Wh](paqpower-pq-lfp1275a-96wh.md)
- [SLS XTRON 3S 8000 mAh — 11,1 V, 88,8 Wh](sls-xtron-3s-8000mah-88-8wh.md)
- [Bosch GBA 18V 5,0 Ah — 18 V, 90 Wh](bosch-gba-18v-5ah-90wh.md)
- [Q-Batteries 12-7.5 — 12,8 V, 7,5 Ah, 96 Wh](q-batteries-12-7-5-96wh.md)
