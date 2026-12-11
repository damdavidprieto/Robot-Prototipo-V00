# Prototipo 00 — base de diseño, borrador 0.1

> **⚠ Bastidor de estudio:** la caja del Taller usa el esqueleto compartido de cuatro montantes y ocho listones enteros. Los tornillos de unión listón→montante siguen como candidatos y no hay ensayo físico. El empalme L-E1 y PR08 son estudios opcionales anteriores, fuera del esqueleto predeterminado. Ver [actualización de probetas](probetas/revision-probetas-2026-12-06.md) e [informe de tornillería](informes/tornilleria-encaje-bastidor-2026-12-05.md). Las estimaciones históricas de rigidez en [composicion-bastidor.md](composicion-bastidor.md#rigidez-y-capacidad-de-carga-estimadas-en-pla-05122026) siguen sin validar para PLA Basic, PETG Basic o la geometría actual.
03/12/2026 · Nombre del nuevo robot indicado por David. **Misión, requisitos, identificadores y configuraciones pendientes de acuerdo** con David y el asesor; cifras de trabajo, no promesas. Los IDs de este documento son provisionales. «Rueda V00» identifica el conjunto histórico y no es el nombre del robot nuevo. Antecedentes conservados: [humanoide](../../Robot_Modular/diseno_robot_modular_01.md), [Rueda V00](../../Robot_Modular/prototipo_rueda_v00/prototipo_rueda_v00.md), [compacto 01](../visores.md). No se adopta su geometría ni los objetivos históricos automáticamente.

La [guía de materiales de impresión y punto de guardado de la cesta Bambu A1](materiales-impresion-a1-y-punto-guardado-cesta.md) conserva el enfoque PLA/PETG, la clave de colores, el procedimiento de uso y la instantánea reconstruible de la cesta.

## Misión candidata M-01

En interior supervisado, transportar una caja pasiva entre dos puntos, con una persona a cargo del mando y de la zona. Carga de ensayo propuesta: **1 kg**, envolvente máxima **150 × 100 × 100 mm**, dentro de la bandeja y retenida sin movimiento peligroso; masa total robot y carga **5 kg solo como escenario de cálculo**, no asignación de masa ni requisito aprobado. Recorrido de ida y vuelta de **20 m** por suelo duro, seco, regular y despejado; puertas ≥ **800 mm**, pendiente **0°**, sin escalones; una junta de hasta **3 mm** queda como hipótesis por comprobar, no capacidad garantizada. Una persona determina el recorrido y puede intervenir directamente. Objetivo de velocidad máxima propuesta **0,3 m/s**; tiempo de servicio útil propuesto **30 minutos** de ciclo representativo, incluyendo paradas. Distancia de parada máxima candidata **0,3 m** desde 0,3 m/s, con carga y suelo descritos: cifra pendiente de evaluación de riesgos y validación, no límite seguro demostrado.

Techo candidato **300 € de desembolso**, incluido IVA, envío, cargador, elementos de parada, consumibles y herramientas no disponibles; no hay evidencia de viabilidad. Plazo, ruido, frecuencia de recorrido y carga real pendientes. El escenario no cancela los objetivos previos de 10°, 100 mm de despeje, 24 h y umbilical de 3 m: son históricos y requieren decisión expresa para esta misión. El trabajo inicial no presupone funcionamiento cerca de terceros ni navegación autónoma.

## Requisitos candidatos y comprobación

| ID provisional | Requisito candidato | Verificación propuesta y estado |
|---|---|---|
| R-M1 | Misión y dimensiones anteriores, 1 kg; ruta 20 m en suelo definido. | Inspeccionar ruta y caja reales, medir distancia y repetir ciclo; sin datos físicos. |
| R-M2 | Velocidad ≤0,3 m/s, parada ≤0,3 m en condiciones descritas. | Medir velocidad y detención con instrumentación y repeticiones acordadas; no ensayado. |
| R-E1 | 30 min útiles; registrar consumo durante ciclo de servicio. | Medir Wh en bornes de batería y capacidad útil; batería sin seleccionar. |
| R-E2 | Batería, BMS y cargador compatibles y protegidos para corrientes simultáneas y transitorias; tensión, Ah y Wh por dimensionar. | Revisar fichas reales, modos de carga y descarga y ensayos controlados; sin selección. |
| R-F1 | Cada pieza impresa orientada cabe en el volumen nominal de la Bambu Lab A1 (256 × 256 × 256 mm); reservar 5 mm por lado XY y contrastar el laminado. | Placas laterales enteras y listones continuos son candidatos geométricos; orientación en diagonal de los listones de 250 mm y laminados pendientes en Bambu Studio. El volumen no garantiza resistencia. |
| R-S1 | Dos vías de parada física con corte de potencia de tracción; estudiar independencia, fallo común y distancia de detención. | Esquema y pruebas de fallos pendientes; ninguna categoría de seguridad declarada. |
| R-S2 | Umbilical de mando y parada, longitud candidata 3 m, con alivio de tracción y estado definido ante desconexión; si alimenta o carga, dimensionar rutas y evitar realimentaciones. | Inspección, diagrama y pruebas independientes pendientes; no afirmar que permita carga y marcha. |
| R-C1 | Control local determinista con límite de velocidad y pérdida de mando; alto nivel y Ollama opcionales, sin autoridad sobre parada física. | Prueba de pérdida de enlace y reloj en banco; arquitectura aún sin implementar. |
| R-€1 | Comparar desembolso completo frente a techo candidato 300 €, mismo tratamiento de IVA, portes, herramientas y repuestos. | Cotizaciones fechadas por configuración pendientes. |
| R-V1 | Revisiones del diseño, inventario, parámetros y modelo trazables; no presentar geometría conceptual como pieza final. | Registro de IDs y revisión; visor de la nueva versión pendiente. |

## Procedimiento de operación propuesto por fases

1. Sin potencia: inspección, zona cerrada, fijación de carga, comprobación de soportes, cable y funcionamiento mecánico de actuadores de parada. Definir responsable y criterios de interrupción.
2. Banco controlado sin movimiento libre: comprobar alimentación, mando, vigilancia, paradas, vías de corte, realimentaciones y rearme; ruedas inmovilizadas o desacopladas de forma apropiada. Sin prueba realizada.
3. Solo tras revisión de riesgos y resultados aceptables: recorrido supervisado, inicialmente sin carga, velocidad reducida y espacio controlado; progresar a carga y velocidad candidatas, medir frenada y energía. No establecer aquí que estas fases estén autorizadas o sean seguras.
4. Después: mejorar instrumentación, autonomía y funciones; cualquier navegación o manipulador requiere requisitos, riesgos y pruebas propios. Ollama puede evaluarse en equipo externo; no sustituye control de bajo nivel.

## Dos configuraciones completas bajo M-01

Ambas son paquetes funcionales conceptuales, no listas de compra finales. Mismos requisitos, masa total de cálculo 5 kg, batería hipotética y electrónica; componentes sin referencia son huecos de diseño, no existencia. Sin seleccionar ganador.

| Grupo | A · ruedas comerciales | B · ruedas impresas y banda |
|---|---|---|
| Estructura | Módulos impresos, tornillería, bandeja y retención; soportes de motor por diseñar. | Igual, adaptando interfaz de rueda y buje; sin asumir que una pieza visual es imprimible. |
| Tracción | 2 motorreductores con encoder; 2 ruedas comerciales Ø80 hipotéticas y 1 rueda loca. Ejes, apoyos y fijación pendientes. | Mismos motorreductores, rueda loca y apoyos; 2 cuerpos impresos Ø80, 2 bandas, bujes y fijaciones por diseñar. |
| Control/sensores | Microcontrolador, drivers de dos motores, encoders, vigilancia de mando, contacto frontal candidato y cableado; referencias por elegir. | Igual en alcance y prestaciones; interfaces de rueda por comprobar. |
| Energía | Batería con BMS, cargador, distribución, fusibles, seccionador y convertidor de lógica. | Mismo alcance y capacidades; distinta masa final por cuantificar. |
| Parada y umbilical | Dos vías físicas de corte de tracción, actuación accesible, umbilical y conectores; no se ha demostrado independencia. | Igual. |
| Montaje y repuestos | Cable, conectores, tornillería, herramientas no disponibles y repuesto de rueda; cantidades pendientes. | Igual, con banda, adhesión/fijación, filamento, descarte y repuesto impreso. |
| Masa total | Desconocida; 5 kg es escenario común, incluye carga. | Desconocida; mismo escenario para sensibilidad, no masa medida. |
| Coste total | Desconocido: productos, cantidades, IVA y portes pendientes. | Desconocido: añadir filamento comprado, merma, banda, fijaciones y pruebas. |
| Energía y montaje | Mismo balance ilustrativo abajo; consumo y horas de montaje por medir. | Igual; desgaste, repetición de impresión y horas por medir. |

Desembolso = suma de unidades de venta efectivamente compradas + IVA + portes + herramientas y repuestos necesarios; separar valor consumido, tiempo humano, uso de equipo y coste de reposición. No asignar cero a partidas desconocidas. Ofertas y segunda fuente para cada referencia, compatibilidad, stock y fecha pendientes en [costes](../costes-fuentes.md). La diferencia puede invertirse si el ahorro de compra de ruedas impresas es menor que la suma de banda, mermas y reposición, o si ruedas comerciales requieren adaptadores caros. Las masas y consumos propios pueden cambiar autonomía y esfuerzos; repetir cálculo al conocerlos.

**Balance común exploratorio:** 40 Wh nominales × 0,8 útil × 0,85 = 27,2 Wh en punto de consumo. A 20 W medios medidos en ese punto, 1,36 h; 30 min consumirían 10 Wh allí, ≈14,7 Wh nominales bajo esas hipótesis. A 12 V nominales, 40 Wh equivaldrían idealmente a 3,33 Ah: no es selección de batería; tensión variable, tasa de descarga, envejecimiento y picos requieren fichas. Para 30 min, la energía nominal mínima aritmética a 20 W y esas fracciones sería 14,7 Wh, sin reserva adicional ni garantía de duración. El ciclo y la potencia son desconocidos; medir antes de especificar batería y cargador.

Los candidatos existentes [COM-POLOLU-4755-CAND y COM-PICO2-CAND](../datos-inventario.js) son solo posibles referencias a investigar, no selección de A ni B. El [visor compacto](../visor-concepto-compacto-01.html) representa únicamente un antecedente, no los paquetes completos de esta revisión. La [calculadora](../index.html#analisis) permite explorar masa base 5 kg y carga 0, Ø80 mm y vía 220 mm: es el escenario histórico compacto de 5 kg totales, no la misión de 1 kg automáticamente ni el diseño 00. El visor no contiene masa: 5 kg es exclusivo del cálculo. El despeje por defecto de 20 mm es un supuesto independiente y no corresponde al chasis dibujado, cuyo bloque inferior está a 55 mm del suelo; no está calculado el despeje real del conjunto y ambos valores carecen de validación. El despiece cambia la vía visual sin modificar la calculadora.

## Alimentación y parada: arquitectura de estudio

Batería → protección de batería y distribución → corte físico de tracción → drivers → motores. Fuente/cargador → entrada de carga y/o bus solo según arquitectura aún por diseñar; lógica y sensores → convertidor con alimentación definida. Umbilical lleva mando y vía(s) de parada según análisis, con detección de desconexión y alivio de tracción. Dos mandos físicos no bastan si comparten un único elemento de corte: evaluar componentes independientes, fallos comunes, contactos soldados y diagnóstico. Una apertura puede quitar par sin inmovilizar la plataforma; frenado, inercia, pendiente y pérdida de alimentación requieren evaluación. Conectar o desconectar batería, cargador o umbilical no debe producir rearranque automático; rearme deliberado tras resolver el fallo. No hay selección de contactores, capacidad de corte, fusibles, cable o BMS, ni validación de redundancia.

| Evento | Comportamiento objetivo para estudio | Prueba pendiente |
|---|---|---|
| Mando presente y habilitación deliberada | Lógica acepta órdenes limitadas; potencia solo en condiciones verificadas. | Probar estados en banco con salidas seguras. |
| Pérdida de mando o alto nivel | Control local ordena parada; no depende de Ollama. | Inyectar timeout y medir respuesta; definir qué ocurre ante fallo del controlador. |
| Accionar cada vía física | Cortar potencia de tracción por ruta correspondiente; evaluar frenado residual. | Comprobar cada ruta por separado y tensión real en drivers, sin movimiento libre. |
| Desconectar umbilical | Pasar a estado de parada definido, impedir rearme automático. | Abrir cada conductor y conector; revisar fallos comunes. |
| Elemento de corte atascado / alimentación alternativa | Detectar o mitigar según arquitectura, sin asumir fallo seguro. | Simular fallo y medir rutas batería/cargador/regeneración. |
| Restablecer alimentación | Mantener parada hasta rearme deliberado y comprobaciones. | Ciclos de reinicio con y sin defecto persistente. |

## Decisiones para David y el asesor

Acordar misión real, carga, recorrido, desniveles, distancia de parada, tiempo útil, presupuesto, necesidad de forma humanoide y alcance de umbilical. Decidir cuáles objetivos históricos se conservan y la nomenclatura definitiva de robot, revisiones, piezas y configuraciones. Hasta entonces M-01, R-*, A y B son identificadores provisionales, no criterios aprobados.

## Investigación de baterías compactas

La [comparativa y las fichas del catálogo de baterías comerciales para robot pequeño](baterias/catalogo-robot-pequeno/README.md) son una investigación de candidatos, no una selección de compra ni un cambio automático del escenario de 40 Wh / 30 minutos de este documento. La compatibilidad final depende de cerrar los motores, los drivers, los convertidores y medir el ciclo real.

## Actualización 10/12/2026 · refuerzo interior de P00-P

El editor de placa incorpora una variante con espesor general independiente y enganches de al menos 12 mm hacia el interior. Conserva los diseños históricos. Es una reserva geométrica; el cierre lateral con los prisioneros M3 está pendiente. Véase [ficha y verificación](refuerzo-interior-encajes.md).
