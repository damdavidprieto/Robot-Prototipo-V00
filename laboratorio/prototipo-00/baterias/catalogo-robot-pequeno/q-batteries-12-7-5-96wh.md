# Q-Batteries LiFePO₄ 12-7.5 — batería de 96 Wh

**Estado:** alternativa económica para cargas de corriente baja; no recomendada para la tracción candidata sin limitar/verificar consumo.  
**Consulta comercial:** 05/12/2026.

## Datos publicados

| Parámetro | Valor |
|---|---|
| Modelo | Q-Batteries 12-7.5 |
| Química / tensión nominal | LiFePO₄ / 12,8 V |
| Capacidad / energía | 7,5 Ah / 96 Wh |
| Descarga continua | 7,5 A según datasheet del fabricante |
| Pico | 15 A durante menos de 3 s según datasheet |
| Carga | 14,6 V; el datasheet recomienda usar cargador CC/CV específico |
| Masa | 1,10 kg ±3 % |
| Dimensiones | 151 × 65 × 98 mm |
| Terminal | F1/Fast-on, anchura depende de variante; verificar físicamente |
| Precio observado | 39,90 € IVA incluido en AKKUman; figuraba sin disponibilidad. Otra página ofrecía 84,01 €, también sin disponibilidad confirmada |

## Evaluación para robot

La energía cabe en el rango, pero 7,5 A continuos dejan poco margen para un robot con dos motores: el documento del proyecto recoge dos NFP de hasta 3,5 A cada uno a carga nominal, antes de contar reguladores, control y servos. El pico de 15 A es inferior a los 26 A de bloqueo combinados que publica NFP para esos dos motores. El BMS podría cortar en picos, de modo que usar esta referencia exigiría motores más pequeños o un control de corriente muy bien definido y ensayado.

La cifra de autonomía por energía sería similar a otras LFP de 96 Wh; el cuello de botella aquí es la salida de corriente, no los Wh.

## Fuentes

- [Datasheet del fabricante Q-Batteries](https://q-batteries.de/images/lithium/QB_Export_neutral_LiFePO4%2012-7.5.pdf)
- [AKKUman: precio y estado de disponibilidad observado](https://www.akkuman.de/shop/Q-Batteries-Lithium-Akku-12-75-128V-75Ah-96Wh-LiFePO4-Lithium-Eisenphosphat)
- [Klimafy: segunda referencia comercial/precio](https://klimafy.de/photovoltaik/solarbatterien/)
