# Análisis preliminar — 0.1

03/12/2026. Cifras ilustrativas, no ensayos ni selección final. Función propuesta: llevar una carga pequeña en bandeja, en suelo interior liso y supervisado; primero conducción manual. Sin datos de carga útil ni recorrido no se puede optimizar.

## Alternativas

| Alternativa | Ventajas | Costes y límites | Estado |
|---|---|---|---|
| V00 histórico, Ø250 | Diseño y referencias existentes, mayor capacidad de superar irregularidades | Pieza excede cama, transmisión y estructura costosas; 97 mm de despeje dibujado frente a 100 mm previos | Referencia histórica |
| Base compacta diferencial, ruedas comerciales pequeñas, chasis impreso por módulos | Menos fabricación especial; bandeja e interfaces reutilizables | Despeje y pendiente probablemente menores; soportes, tracción y ruedas requieren selección y ensayo | Candidata a estudiar |
| Base compacta, ruedas impresas en una pieza y banda comercial | Personalización y posible ahorro; piezas dentro del volumen | Adherencia, unión de banda, fatiga, tolerancias y carga requieren prueba; filamento y fallos cuestan | Candidata a estudiar |

Un cuerpo humanoide y brazos motorizados se aplazan en esta propuesta: añaden masa, momento y coste sin demostrar utilidad para transportar una bandeja. La apariencia o brazos pasivos pueden estudiarse después. No modifica las decisiones históricas.

## Cálculos de sensibilidad

Ejemplo arbitrario: masa total 5 kg, pendiente 0°, coeficiente de resistencia a la rodadura 0,03, aceleración 0,2 m/s², rueda de radio 0,04 m. Fuerza aproximada F = m g (sin θ + Crr cos θ) + m a = 2,47 N; par ideal por rueda = F r / 2 = 0,049 N·m. A 10° con los mismos supuestos F ≈ 10,96 N y par ideal ≈ 0,219 N·m por rueda. No incluye pérdidas de transmisión, diferencias de carga, giros, arranque en obstáculo ni margen; no utilizar para elegir motor sin estos datos. La pendiente no garantiza estabilidad ni adherencia.

Para 0,3 m/s con Ø80 mm, velocidad de rueda ≈ 72 rpm; a 100 rpm ≈ 0,42 m/s, sin deslizamiento. Una rueda Ø80 no puede proporcionar 100 mm de despeje entre suelo y chasis situado bajo su eje: evaluar geometría real y obstáculos. Cinemática diferencial ideal: v = r(ωd + ωi)/2; giro = r(ωd − ωi)/b, con r radio y b separación entre ruedas. Deslizamiento y desigualdad de radios degradan odometría. Referencia universitaria: [Modern Robotics, cap. 13.1](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/) y [13.4](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/), consultados 03/12/2026.

Energía: autonomía aproximada t = energía nominal Wh × fracción utilizable × eficiencia / potencia media W. Ejemplo puramente ilustrativo: 40 Wh × 0,8 × 0,85 / 20 W = 1,36 h; no es una batería elegida ni autonomía medida. La potencia simultánea máxima y el pico de bloqueo son distintos de la potencia media. Para V00 histórico dos motores a 13 A de bloqueo implican 26 A de referencia a 12 V, sin otras cargas; la corriente real depende de tensión, temperatura y limitación. No dimensionar fusible o cable solo con ese número.

## Control, energía y parada

Microcontrolador candidato para encoders, control periódico, límites de velocidad y vigilancia de comunicaciones; un ordenador o móvil externo puede dar órdenes de alto nivel. Raspberry Pi integrada añade consumo y coste, pero permite procesamiento local; móvil reutilizado depende de interfaces y alimentación; Ollama se contempla en equipo externo o hardware dimensionado, nunca en el lazo de parada. Se compararán potencia medida, latencia y coste completo.

Propuesta conceptual: batería con protección y seccionamiento adecuados → distribución protegida → rama de potencia de motores con elemento físico de corte → controladores; convertidor y control alimentados según estrategia de parada. Dos accionamientos físicos de parada accesibles y canal umbilical independiente del software de alto nivel; analizar fallos comunes, enclavamiento, reinicio deliberado, pérdida de comunicación, retroalimentación, alimentación regenerativa, arco y parada por inercia. La redundancia no está demostrada por duplicar pulsadores. El umbilical requiere alivio de tracción, conectores, protección contra tropiezos, recorrido y conducta ante desconexión. Aún no hay esquema implementable ni nivel de seguridad asignado.

Para batería, BMS, cargador, fusibles, conductores, conectores y convertidores faltan tensión y límites reales, simultaneidad, curva de carga, corrientes transitorias, ambiente y capacidad de interrupción. Cargar solo con cargador y protección compatibles con la batería concreta; validar previamente con fichas y ensayo apropiado.

Evaluación de riesgos y normativa aplicable pendientes según uso, lugar y jurisdicción. [ISO 12100:2010](https://www.iso.org/standard/12100), consultada 03/12/2026, ofrece metodología de evaluación; ISO indica revisión en curso. Identificar también versiones aplicables de ISO 13850, ISO 13849 y requisitos de baterías y eléctricos antes de su empleo; no se declara conformidad.
