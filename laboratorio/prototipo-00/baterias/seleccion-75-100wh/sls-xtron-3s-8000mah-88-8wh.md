# SLS XTRON 3S 8000 mAh — LiPo de 88,8 Wh

**Estado:** alternativa de alto rendimiento para una arquitectura RC controlada; no recomendada como opción de uso sencillo.  
**Consulta comercial:** 05/12/2026.

## Datos publicados por el comercio

| Parámetro | Valor |
|---|---|
| Marca / modelo | SLS XTRON 8000 mAh 3S1P 25C/50C |
| Química / configuración | LiPo, 3 celdas en serie |
| Tensión nominal | 11,1 V |
| Capacidad / energía nominal calculada | 8 Ah / 88,8 Wh (11,1 × 8) |
| Descarga continua declarada | 25C = 200 A (especificación publicitaria del producto; no verificada en ensayo independiente) |
| Descarga breve declarada | 50C = 400 A |
| Carga máxima publicada | 4C = 32 A |
| Masa | ≈534 g, incluido cable y conector |
| Dimensiones | ≈165 × 65 × 24 mm |
| Conectores | XT90 antichispa y balanceador XH 3S |
| Precio | 84,70 € IVA incluido; entrega anunciada de 1–3 días al consultar |

## Ventajas y condiciones de uso

Es la opción de menor masa entre las encontradas y su ficha da corrientes muy superiores a las de los packs LFP compactos. Sin embargo, la página no anuncia un BMS integrado. Para uso en robot hacen falta cargador balanceador compatible, monitorización de las tres celdas, corte individual por baja tensión, protección frente a sobrecorriente/cortocircuito, fusible y procedimiento de carga/almacenamiento para LiPo. El rating C no equivale a corriente segura continua garantizada en el robot.

11,1 V es tensión nominal de pack, no tensión fija. Validar rango completo de voltaje y que drivers/reguladores mantengan dentro de límites los motores, electrónica y rail de servos. No conectar al prototipo sin análisis eléctrico de la arquitectura.

## Fuentes

- [Ficha SLS XTRON y precio del comercio](https://www.stefansliposhop.de/en/batteries/sls-multirotor-uav/sls-xtron/sls-xtron-8000mah-3s1p-11-1v-25c-50c::2195.html)
- El comercio enlaza desde la ficha sus [precauciones de seguridad LiPo](https://www.stefansliposhop.de/); abrir y seguir el manual específico de este pack antes de cualquier compra o carga.
