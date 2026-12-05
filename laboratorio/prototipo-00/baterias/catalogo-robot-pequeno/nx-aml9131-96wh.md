# NX AML9131 — batería LiFePO₄ de 96 Wh

**Estado:** candidata principal para cotizar; no seleccionada para compra.  
**Consulta comercial:** 05/12/2026.

## Identificación y ficha técnica

| Parámetro | Dato publicado |
|---|---|
| Marca / referencia de venta | NX / AML9131 |
| Química | LiFePO₄ |
| Tensión nominal | 12,8 V |
| Capacidad mínima publicada | 7,5 Ah |
| Energía nominal indicada | 96 Wh |
| Corriente de descarga DC | 15 A |
| Pico anunciado | 20 A, durante menos de 3 s, según ficha del vendedor |
| Corriente máxima de carga | 7,5 A |
| BMS | Protección contra cortocircuito, sobrecarga y descarga profunda; balanceo descrito por el vendedor |
| Tamaño | 151 × 65 × 94 mm |
| Masa | 1,1 kg |
| Terminales | Faston F6,35 mm |
| Ciclos | Hasta 3000 a 80 % de profundidad de descarga, según la página comercial |
| Transporte | El vendedor indica UN 38.3 |
| Garantía | 6 meses, según la ficha de tienda consultada; verificar antes de pedir |
| Precio | 64,22 € IVA incluido; aparece en stock al consultar, envío no incluido/por confirmar |

## Encaje preliminar

Los 96 Wh quedan en el centro del rango. Con la hipótesis del proyecto de usar 80 % de la energía nominal y 90 % de eficiencia, se estiman ≈69 Wh a las cargas. Eso permite una carga media teórica de ≈69 W durante una hora. La estimación debe rehacerse con el consumo de la configuración real.

El prototipo de rueda existente estima hasta 84 W para los dos motores a carga nominal. Si se sostuviera esa potencia todo el tiempo, los ≈69 Wh útiles darían alrededor de 49 minutos, antes de añadir servos y electrónica. No implica que el robot vaya a consumir eso de media: falta medir el ciclo real.

La ficha sitúa 15 A como descarga DC y hasta 20 A durante <3 s. Para dos NFP de 12 V que indican 3,5 A nominales y 13 A de bloqueo cada uno, no debe suponerse que el pico del pack soporte dos motores bloqueados a la vez. Limitar corriente en cada driver y diseñar el corte antes de una prueba móvil.

## Tensión, carga y montaje

La batería se anuncia como LiFePO₄ de 12,8 V. La página examinada no muestra en el extracto consultado el voltaje de carga final; no inferirlo solo por química. Solicitar ficha completa y confirmar un cargador CC/CV específico compatible con el número de celdas y el BMS. El máximo de carga de 7,5 A es un límite publicado, no la corriente recomendada.

El terminal Faston de 6,35 mm puede requerir terminales adecuados y una fijación que no cargue mecánicamente las lengüetas. Añadir retención, aislamiento y alivio de tensión en el cassette.

## Precio y fuente

- [All-batteries.es, ficha de producto, precio y stock](https://www.all-batteries.es/catalog/product/view/id/77798/s/bateria-litio-hierro-fosfato-un38-3-96wh-12-8v-7-5ah-f6-35-aml9131/category/4320/)
- Datos de fabricante, UN 38.3 y garantía deben confirmarse en la ficha descargable/listado de fabricante y con el vendedor; la tienda proporciona identificadores equivalentes de varios fabricantes, así que pedir foto de etiqueta y fabricante real del lote.

## Preguntas antes de compra

1. ¿Quién fabrica exactamente la unidad AML9131 entregada y cuál es su revisión de ficha?
2. ¿Los 15 A son continuos y los 20 A son un pico de menos de 3 s? ¿Qué temperatura aplica?
3. ¿Cuál es la tensión CC/CV y corriente de carga recomendada?
4. ¿Qué certificaciones/documentación acompañan al lote y qué garantía cubre la batería?
5. ¿Precio final con transporte a Alcalá de Henares y fecha de fabricación?
