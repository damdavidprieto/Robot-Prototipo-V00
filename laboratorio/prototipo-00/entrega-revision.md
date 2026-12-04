# Entrega para revisión independiente — 03/12/2026

Base Git `97524cc`; `laboratorio/` continúa sin seguimiento, compartido con otras sesiones. Esta entrega no altera las auditorías [001](../auditoria/001-estado-inicial.md) y [002](../auditoria/002-criterios-redisenio.md). Los requisitos, nombres internos e hipótesis son propuestas, abiertas a David y al asesor. No se solicita aprobar fabricación o puesta en marcha.

## Archivos

- [Misión, requisitos y comparación 0.1](README.md): misión candidata y dos paquetes con igual alcance, estados de alimentación y parada, criterios y lagunas. No hay costes ni masas totales reproducibles por falta de referencias, cantidades, datos y ofertas; no se considera cerrado H1/H7. No se han ejecutado ensayos de banco ni seleccionado equipos eléctricos; H5/H6 siguen abiertos.
- [Calculadora](../calculos.js): vía inicial 220 mm, relación de pares evaluada en rueda; eficiencia opcional afecta solo al par previo a una transmisión adicional. Se conserva Kt efectiva en rueda. [Casos reproducibles](comprobar-calculos.cjs): `node laboratorio/prototipo-00/comprobar-calculos.cjs`.
- [Visor compacto anterior](../visor-concepto-compacto-01.html): explicita Ø80 y vía 220 mm montada y despiece ilustrativo. [Sitio](../index.html) distingue este modelo del Prototipo 00; [índice](../README.md) y [continuidad](../continuidad.md) enlazan el nuevo trabajo.

## Evidencia y límites

Ejecución Node: avance 0,418879 m/s a 100 rpm y Ø80; giro con rpm opuestas y vía 220 mm 3,807991 rad/s; reposo cero; par de rueda requerido 0,04943 N·m y relación 0,06/0,04943 = 1,214; eficiencia 50 % produce 0,09886 N·m antes de una transmisión adicional y no altera la relación en rueda. Se comprueba entrada negativa. Datos son del escenario histórico de cálculo, no propiedades del nuevo robot. El visor usa ±110 mm, Ø80; no incorpora masa. La calculadora usa masa total 5 kg y despeje hipotético 20 mm, mientras el bloque inferior dibujado está a 55 mm: son supuestos distintos explícitos y no son un despeje físico de montaje. El despiece desplaza ruedas. No se ha comprobado el funcionamiento en navegador, WebGL, interfaces físicas ni piezas.

## Preguntas para revisión

1. ¿La distinción entre par en rueda y par antes de transmisión adicional evita contar pérdidas dos veces y es suficientemente clara en la interfaz?
2. ¿La declaración explícita de dimensiones compartidas y diferencias de masa/despeje permite evitar interpretar el modelo histórico como configuración 00? ¿Conviene eliminar el campo hipotético de despeje o conectar escenarios en revisión posterior?
3. ¿Qué evidencias y criterios faltan para comparar dos configuraciones de extremo a extremo y para abordar la arquitectura de banco? Identificar expresamente la imposibilidad actual de cerrar costes, masas, referencias eléctricas y ensayos.
4. ¿Qué requisitos históricos y umbrales de misión deben elevarse al asesor y a David para su decisión? Los IDs y el nombre de las configuraciones están pendientes de acuerdo.
