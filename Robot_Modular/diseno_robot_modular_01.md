# Robot modular 01 — Humanoide sobre ruedas

**Versión:** 0.7 · **Estado:** columna, dos hombros y concepto de unión en T, dos grados de libertad del hombro y horquilla comercial y eje DIN 931 y tuerca DIN 985 confirmados; validación física pendiente

Documento independiente del catálogo de materiales [esqueleto_robot_perfiles_aluminio.md](esqueleto_robot_perfiles_aluminio.md).

## 1. Objetivo y requisitos

Construir un robot experimental, económico, modular y desmontable con tres secciones:

- **Superior:** cabeza, de momento vacía.
- **Central:** columna vertebral y dos brazos.
- **Inferior:** dos motores independientes, cada uno con su rueda motriz, y una rueda loca giratoria.

La motorización de los brazos, la cabeza, los sensores y la electrónica de control quedan pendientes. Los perfiles de aluminio soportarán las cargas; las chapas serán auxiliares y el cableado discurrirá por tubos corrugados exteriores. La silicona caliente y las bridas se reservarán para prototipos y sujeciones ligeras no estructurales.

## 2. Esquema conceptual

```text
          ┌──────────────┐
          │  CABEZA      │  Reservada, vacía
          └──────┬───────┘
                 │
       ┌─────────┼─────────┐  Dos barras de hombros
       │         │         │
       │         │         │  Brazos
       o         │         o  Codos (pendientes)
       │         │         │  Antebrazos
                 │            Columna vertebral
       ┌─────────┴─────────┐
       │      CHASIS       │
     [R]─M               M─[R]
       └─────────┬─────────┘
                 o            Rueda loca (desplazada longitudinalmente)
```

La rueda loca se representa centrada en la vista frontal; en planta está desplazada respecto al eje de las ruedas motrices.

## 3. Sección superior — cabeza

- Reservar volumen y puntos de anclaje desmontables.
- Propuesta de soporte: dos perfiles 2020 de 100 mm.
- Prever acceso desde la canalización de la columna sin instalar todavía componentes.
- Posibles ampliaciones futuras: cámara, sensores, pantalla o rotación; ninguna seleccionada.

## 4. Sección central — columna y brazos

| Elemento | Perfil (columna y hombros seleccionados; resto propuesto) | Longitud | Cantidad |
|---|---|---:|---:|
| Columna vertebral | 4040 | 400 mm | 1 |
| Hombros independientes | 2040 | 200 mm | 2 |
| Brazos | 2020 | 150 mm | 2 |
| Antebrazos | 2020 | 100 mm | 2 |

- Columna vertebral confirmada: una barra comercial 4040 de 400 mm, sección 40 × 40 mm, tipo B, ranura 6 mm, sin cortes ni perforaciones inicialmente. Las uniones superior e inferior siguen pendientes de diseño; la unión de hombros se ha seleccionado con escuadras BR20STS y requiere validación.
- Hombros: dos barras 2040 de 200 mm, una por lateral de la columna, con sus 40 mm en vertical y 20 mm de profundidad (orientación propuesta). Anchura nominal conjunta 440 mm, sin articulaciones.
- Unión en T seleccionada como solución de diseño: dos escuadras BR20STS por hombro, una encima y otra debajo, centradas en las ranuras correspondientes. Total cuatro escuadras, ocho tornillos DIN 7380 M5 × 8 y ocho tuercas de martillo M5 B6. Probar encaje, acceso de herramienta, rigidez y resistencia antes de motorizar o cargar los brazos; reforzar si es necesario.
- Construir primero la geometría y verificar estabilidad y accesibilidad.
- Hombros: dos grados de libertad y primera horquilla seleccionados (véase §4.2); codos y restantes piezas articulares pendientes. No se presupone que los brazos puedan sostener cargas o permanecer en cualquier posición.
- Canalización principal exterior: TC-21 (diámetro interior 21 mm); derivaciones posibles TC-14 y TC-10 según volumen de cableado.
- Reforzar las uniones de la columna y los hombros mediante perfiles y conectores estructurales adecuados.

### 4.1. Detalle de la unión en T — seleccionada

```text
                  4040
                    │
                  ┌─┼─┐      Escuadras superiores
  2040 × 200 mm ════╪════ 2040 × 200 mm
                  └─┼─┘      Escuadras inferiores
                    │
                    │        Columna de 400 mm
```

Dos hombros con extremo apoyado contra las caras laterales de la columna; dos escuadras de 90° por hombro, con un ala sobre la columna y otra sobre la barra horizontal. Centrar las barras en profundidad para alinear las ranuras de las caras superior e inferior de cada hombro con la ranura lateral de la columna. Cada escuadra requiere dos tornillos M5 × 8 y dos tuercas de martillo B6 M5. No requiere cortes, taladros ni adhesivos en los perfiles. Anchura nominal del conjunto: 440 mm.

La selección cierra el concepto de unión, no su validación estructural. Verificar encaje de las tuercas en el 4040, ausencia de interferencias, apriete, rigidez y cargas antes de montar brazos pesados o motorizarlos.

## 4.2. Hombro — primera pieza de la articulación (seleccionada)

- Dos grados de libertad mecánicos por hombro: flexión/extensión y abducción/aducción. Configuración de trabajo: flexión/extensión primero, apertura lateral después; segundo eje perpendicular y solidario con el conjunto móvil del primero.
- Horquillas U1 y U2 seleccionadas por el usuario: Otronic OT3657 / ND051, de aluminio de 2 mm. Una en cada eje de cada hombro, cuatro en total. Otronic anuncia aproximadamente 40 × 20 × 36 mm para los servos compatibles. El encaje con el SCS15-C022 queda pendiente.
- Montaje previsto en la zona del extremo del perfil 2040 × 200 mm, con el primer eje horizontal paralelo a las barras de la T. La fijación directa M5 B6, orientación y tamaño útil no están confirmados: medir las cotas, agujeros, holguras y comprobar si requiere una placa adaptadora; no modificar los perfiles inicialmente.
- Eje del croquis con KP05: perno M5 de rosca parcial DIN 931, candidato M5 × 70 mm (16 mm roscados, 54 mm nominales sin rosca), con tuerca autoblocante M5 DIN 985. Dos conjuntos, uno por hombro. Longitud y diámetro pendientes de verificar con la horquilla real. En ese croquis se prevén arandelas y casquillo separador para dejar la rosca fuera de la zona de giro. Coste proporcional anunciado: 0,36 € los dos conjuntos, sin accesorios ni portes.
- Los dos giros están montados en el modelo esquemático. Falta validar en pieza real el encaje de horquillas y discos, el recorrido, el juego y la carga. El KP05 y su placa corresponden al croquis previo de §10.
- Fuente: https://www.otronic.es/es/soporte-de-montaje-corto-en-forma-de-u-para-servo
- Actuador de hombro elegido para el diseño (28/11/2026): FEETECH SCS15. El montaje usa el plano de la variante C022, cuya ficha da 40,2 × 20,2 × 40 mm. Control UART/TTL con realimentación por potenciómetro (220°/1024 pasos). A 6 V declara 4,5 kg·cm de par nominal y 14,2 kg·cm de bloqueo. A 7,4 V declara 5 y 15,6 kg·cm respectivamente. Para una masa puntual a 300 mm, 4,5 kg·cm equivalen idealmente a unos 150 g al par nominal, antes de descontar el momento del brazo y las piezas móviles.

### Encaje propuesto del SCS15-C022 en el primer eje

- Fijar la carcasa del servo debajo del 2040 mediante un soporte desmontable que lleve las orejas del servo a la ranura B6. El centro del giro queda 19 mm bajo la cara inferior del perfil y a 30 mm de su extremo exterior en el modelo. El eje es horizontal y paralelo al perfil.
- En el visor del brazo completo, girar 180° la orientación de la carcasa y su soporte en planta, con el cuerpo alargado y el cable hacia la parte trasera del robot. Los discos motriz y pasivo intercambian lados sin cambiar el centro de giro. La postura «Brazos al frente» lleva el eje 1 a 90°, con eje 2 y codo a cero. Comprobar en el montaje real las holguras y el par del eje 1 en esa postura.
- La OT3657 pasa de soporte fijo en el croquis anterior a horquilla móvil en esta propuesta. Un ala se fija al disco de salida estriado 25T (diámetro nominal de la estría 5,9 mm). La otra se une al disco del apoyo pasivo coaxial del servo. El acoplamiento se plantea con tornillos a los discos. Sus patrones y sus fijaciones deben medirse.
- Comprobación documental (28/11/2026). El plano del C022 acota 46,5 mm para la configuración dibujada con ambos discos. En el modelo esa cota representa la distancia entre caras de montaje. Otronic publica el espesor de chapa, 2 mm, y una envolvente aproximada de servo, pero no aporta el hueco entre alas ni el patrón acotado de sus agujeros. Los 47,5 mm entre alas del visor son una hipótesis. Con esas cotas queda 1 mm total, representado como 0,5 mm de calce por lado. La medida real entre caras de apoyo y entre alas determinará el ajuste. Quedan 2,75 mm de retranqueo en el modelo con las cabezas dibujadas.
- FEETECH especifica para la salida 25 dientes, Ø5,9 mm y un tornillo central M3 × 6. Estos datos corresponden a la unión de la salida con su disco. Para unir cada disco a su ala aún faltan el diámetro y la posición de los agujeros de fijación en ambas piezas. Verificar también el contenido del kit de discos antes de comprar.
- El KP05 y el DIN 931 pasante son candidatos del montaje anterior. El primer giro de esta propuesta usa el apoyo pasivo del C022. Su capacidad para soportar las cargas del brazo y la necesidad de añadir un apoyo independiente quedan por comprobar.
- [Visor del primer eje con el servo](modelos_3d/hombro_SCS15_primer_eje.html), con vista del conjunto, despiece, retranqueo ajustable y giro esquemático de ±45°. El soporte fijo, la geometría de OT3657 y la reserva para el cable son aproximaciones. El recorrido físico depende de sus cotas reales. [Plano del fabricante, página 6](https://evelta.com/content/datasheets/501-SCS15.pdf#page=6).

### Segundo eje del hombro

- La carcasa del segundo SCS15-C022 se fija al puente móvil de U1 con un adaptador. Su eje queda a 90° del primero y a 54 mm por debajo en la posición neutra del modelo. Al girar el eje 1 se desplaza todo el módulo del eje 2. En reposo, el eje 2 apunta de delante a atrás y abre el brazo lateralmente.
- El disco de salida 25T y el apoyo pasivo del segundo servo sostienen las dos alas de U2, igual que en el primer eje. Se ha seleccionado la OT3657 para U2. El visor supone 47,5 mm entre alas en ambas horquillas. El adaptador tiene cuatro puntos de fijación ilustrativos en el puente de U1. Medir el patrón disponible antes de decidir si hace falta una contraplaca.
- El puente de U2 queda disponible como interfaz para el brazo. Su unión se definirá aparte. Comprobar el barrido de ambas horquillas, la flexión del cable entre la estructura y U1, el ajuste de los dos apoyos y el momento del conjunto. El eje 1 soportará también la masa del módulo 2 y el brazo.
- [Visor del hombro con dos ejes](modelos_3d/hombro_SCS15_dos_ejes.html), con controles independientes para el giro hacia delante y atrás (±45°) y la apertura lateral (−20° a +45°), además de vista de conjunto y despiece. Estos ángulos corresponden al modelo de estudio.

### Unión de U2 al primer tramo del brazo (propuesta)

- Usar un perfil de aluminio 2020 tipo B, ranura 6, de 150 mm para el tramo entre hombro y codo. Se propone una escuadra en L por brazo, cortada a 18 mm de ancho a partir de un perfil angular desigual de aluminio 30 × 15 × 2 mm. El ala de 30 mm sube por un lateral del 2020 y se sujeta en la misma ranura con dos tornillos M5 y dos tuercas B6 separados a lo largo del perfil. El ala de 15 mm se apoya por fuera en el puente de U2, junto al extremo centrado del 2020, con dos fijaciones propuestas al puente. Medir los agujeros reales de U2 y la holgura interior de la tornillería durante el giro antes de taladrar y cerrar el diseño. Material de partida de referencia: [Alumisan, angular 1087](https://alumisan.com/biblioteca/Catalogo-Aluminio_Chapa-Bobina-Perfil-ALUMISAN-.pdf). El espesor, la rigidez y el patrón final quedan por validar.
- Motedis declara 0,44 kg/m para el 2020 B6 de cuatro ranuras. El tramo de 150 mm pesa unos 66 g. Con el perfil horizontal y arrancando en la cara exterior del puente del visor, su centro de masa queda a 110 mm del eje 2. El par estático de ese perfil solo es de unos 0,071 N·m, cerca del 16 % del par nominal de 0,44 N·m del C022 a 6 V. Para dimensionar ambos ejes deben incluirse el adaptador, las masas móviles correspondientes, el resto del brazo y la inercia. [Ficha del perfil](https://www.motedis.com/daten/Technical/PDF%20datas/Profiles/20%20B-Type%20Slot%206/20x20%20B-type%20slot%206.pdf).

### Codo de un eje con FEETECH SCS15-C022 (propuesta)

- Fijar la carcasa de un SCS15-C022 al extremo del perfil 2020 de 150 mm mediante un soporte atornillado a la ranura B6. El eje queda perpendicular al perfil para flexionar el codo. Una horquilla OT3657 candidata rodea el servo y gira sobre el disco de salida 25T y el apoyo pasivo del lado opuesto. Su puente recibe el perfil 2020 de 100 mm del antebrazo mediante una fijación desmontable. Cada codo lleva un servo. El soporte y las fijaciones quedan pendientes de selección.
- Comprobar el encaje entre discos y horquilla, el paso del cable y el barrido de la U, el adaptador y el antebrazo respecto al perfil del brazo. La flexión de 90° es ilustrativa. El visor permite mover los dos ejes del hombro y el codo por separado. [Visor 3D con brazo de 150 mm](modelos_3d/brazo_SCS15_con_codo.html) · [Croquis anterior con brazo de 200 mm](planos/codo_SCS15_propuesta.png).
- Estimación estática con los perfiles extendidos horizontalmente. El antebrazo desnudo de 44 g, con centro de masa a 85 mm del eje del codo, requiere 0,037 N·m en ese eje. En el eje 2 del hombro, el brazo de 66 g a 110 mm, el servo del codo de 58,2 g a unos 204 mm y el antebrazo de 44 g a 289 mm suman aproximadamente 0,31 N·m frente a 0,44 N·m nominales a 6 V. La geometría incorpora 19 mm ilustrativos entre el extremo del brazo y el eje del codo. La estimación excluye horquillas, adaptadores, tornillos, cable, carga útil y aceleraciones. El hombro necesita una revisión del par antes de aprobar el brazo completo. [Ficha del SCS15-C022](https://evelta.com/content/datasheets/501-SCS15.pdf).
- En la postura horizontal al frente, el eje 1 también levanta el servo del eje 2. Aplicando los 54 mm de separación entre ejes a las distancias anteriores y añadiendo unos 58 g del segundo servo a 54 mm, la estimación para el eje 1 es de 0,43 N·m. Queda cerca de los 0,44 N·m nominales a 6 V antes de añadir las piezas y las cargas excluidas.

### Pinza pasiva en V para el antebrazo (propuesta)

- El [visor 3D](modelos_3d/brazo_SCS15_con_codo.html) muestra una pinza por antebrazo con 38 mm libres por dedo, boca de 29 mm y garganta de 19 mm. La vista «Pinza» acerca las fijaciones. El despiece separa cada dedo con su tornillería. La geometría dibuja los dedos en reposo.
- Dos dedos de polipropileno compacto de 0,8 mm, cortados de dos tiras de 60 × 14 mm. Sujetar un dedo en cada cara lateral opuesta del perfil 2020 B6 de 100 mm, con 22 mm de solape y aproximadamente 38 mm libres. Cada dedo tiene dos fijaciones a su ranura. Por pinza se proponen cuatro tornillos M5 × 6 de cabeza alomada, cuatro tuercas de martillo B6 M5 y cuatro arandelas planas M5 de 1 mm. Comprobar que los tornillos engranan y que aprietan el plástico antes de hacer tope en la ranura.
- Dar a las puntas una entrada abocinada de 28–30 mm y dejar 18–20 mm en la zona de agarre sin carga. Las medidas son iniciales. El primer objeto de prueba es un taco de espuma de 22–24 mm de ancho y unos 30 mm de alto. Ajustar la forma y la rigidez a partir de una prueba manual.
- La pinza usa la flexión de sus dedos como resorte y se abre al avanzar contra un objeto apoyado en un tope. La motricidad procede de los ejes del hombro y el codo. Para descargar, bajar el taco detrás de un tope fijo bajo que intercepte la parte inferior del objeto, mantener los dedos por encima y retirar el brazo. La descarga propuesta depende de esa estación. No se añade un servo a la pinza.
- Pesar los dedos, las fijaciones y el objeto juntos antes de montar. Priorizar un ensayo manual en mesa y, después, una postura con el codo recogido. Con el brazo horizontal al frente, cada 10 g a unos 400 mm añaden 0,039 N·m al eje 1, cuya estimación previa ya es 0,43 N·m. [PP compacto de 0,8 mm](https://www.corteamedida.com/tienda/polipropileno-compacto/pp-compacto-translucido/) · [Perfil 2020 B6](https://www.motedis.es/es/Perfil-20x20-Tipo-B-Ranura-6).

## 5. Sección inferior — chasis y tracción

Propuesta: caja estructural nominal de 400 × 400 mm, formada por perfiles 2040 y planchas de aluminio. Dos ruedas motrices coaxiales, una a cada lado, y una rueda loca centrada hacia el extremo posterior. Cada rueda motriz tendrá su motorreductor y encoder; las interfaces y espesores siguen pendientes de cálculo.

```text
                    FRENTE
                       ↑
           ┌────────────────────┐
           │                    │
  rueda izq. [M1]───┼───[M2] rueda der.
           │        │           │
           │   batería y        │
           │   electrónica      │
           │        o           │  rueda loca
           └────────────────────┘
                    TRASERA
```

La tracción diferencial permitirá avanzar, retroceder y girar mediante velocidades distintas de las dos ruedas. Con velocidades opuestas podrá girar aproximadamente alrededor del punto medio del eje motriz, si la adherencia y la rueda loca lo permiten.

### Propuesta preliminar de base integrada (no aprobada)

- La base se integra directamente bajo el conjunto de columna, hombros, brazos y pinzas del visor [robot_modular_brazos_pinzas_base.html](modelos_3d/robot_modular_brazos_pinzas_base.html). Se conserva el diseño mostrado del hombro, los codos y las dos pinzas pasivas en V.
- Bastidor nominal de 400 × 400 mm con perfiles 2040. El montaje elevado divide los largueros inferiores a la altura del eje y añade un puente por lado. El despiece de perfiles se rehace al cerrar los soportes de tracción. La abertura central delantera de 260 mm permite extraer hacia delante el cassette; así no cruza la rueda loca posterior. El estudio Ø300 tiene 560 mm de vía y 648 mm de ancho exterior. La variante impresa del visor tiene 532 mm de vía y 582 mm de ancho exterior, pendientes de validar. El eje queda 115 mm hacia el frente del centro y la rueda loca centrada 230 mm hacia atrás. Esta última queda fuera del volumen de la caja para despejar la batería. El centroide geométrico del triángulo de apoyo cae bajo el eje de columna, pero el centro de masas real aún no está calculado.
- **Planchas estructurales propuestas:** placa superior portante de 6 mm para repartir la carga del plato giratorio; bandeja inferior de 4 mm; laterales y panel trasero de 3 mm atornillados a los perfiles y planteados como paneles de cortante. La tapa delantera desmontable se propone también en 3 mm y, al estar fijada, cerraría parte de la caja estructural; al retirarla, se interrumpe esa continuidad. Espesores, aleación, patrón y separación de tornillos, rigidez, pandeo y resistencia de las uniones requieren cálculo y validación antes de cortar o comprar.
- La batería instalada en el modelo es la BullTron Mover de 50 Ah y 5 kg, tumbada. Con ella la caja se reduce de 259 a 158 mm y el conjunto desde debajo de la bandeja hasta el plato pasa de 277 a 176 mm. Las cotas y la disposición del cassette se detallan en el apartado de baterías.
- El visor integra la variante con ruedas impresas Ø250 y banda EPDM, cuatro KFL003, dos NFP 90:1 y un apoyo trasero Blickle Ø80. Cada rueda motriz tiene su propio eje apoyado en dos rodamientos. El giro de columna se limita a ±90° y el umbilical de 3 m incluye un recorrido de servicio conceptual.
- La distribución mantiene la masa de batería baja y centrada, pero no certifica el equilibrio en las posturas de los brazos, la pendiente de 10° ni la autonomía. El modelo es para disposición y revisión visual, no un plano de fabricación.

### Estabilidad

- Situar batería y componentes pesados lo más abajo posible.
- La proyección del centro de gravedad debe permanecer dentro del triángulo de contacto de las tres ruedas, con margen suficiente en reposo y durante aceleraciones, frenadas, giros y movimientos de brazos.
- No asumir que una base de 400 mm garantiza estabilidad: verificar posición de ruedas, reparto de masas, altura del centro de gravedad y cargas futuras.
- Los soportes de motores y la unión de la columna al chasis deben ser estructurales; no usar silicona ni bridas como fijación portante.

### Requisitos de movilidad y batería (confirmados por el usuario)

- Uso en interior, sobre suelo liso y sin umbrales. Dos ruedas motrices, cada una con motor, más una rueda loca.
- Cytron marca la WL-SPG-80 como descatalogada. Se conserva como referencia geométrica de Ø80 mm con banda de goma, llanta ABS y alojamiento para eje en D de 6 mm. El encaje en el eje NFP y la carga admisible quedan pendientes. [Ficha Cytron](https://my.cytron.io/p-plastic-wheel-for-spg30-spg50-80mm).
- Velocidad habitual objetivo: 0,3 m/s; límite máximo regulado: 0,6 m/s. Pendiente mínima de diseño: 10°, intentando mejorarla si el coste y la masa lo permiten.
- Autonomía objetivo: 24 h con movimiento frecuente; estimación previa de 12 h acumuladas de movimiento al día. Hay un cálculo energético preliminar, pero el consumo real aún no está medido ni dimensionada la batería definitiva.
- Longitud útil objetivo del umbilical: 3 m, confirmada por el usuario. El calibre de conductores, caída de tensión, conectores, alivio de tracción y fuente externa se dimensionarán con las corrientes finales.
- Propuesta de arquitectura, pendiente de aprobación: un único pack extraíble en formato cassette. La batería debe extraerse mediante una tapa de acceso, quedar encajada/retenida en su alojamiento y conectarse mediante contactos por presión. El usuario quiere que el robot pueda moverse conectado al umbilical, alimentarse por él y cargar la batería instalada a la vez; la carga fuera del robot queda disponible como opción si resulta práctica. Tipo, corriente nominal, polarización, protección contra inversión, aislamiento, gestión de carga/alimentación simultánea y retención de los contactos quedan por diseñar; la Eementor pequeña es la referencia del primer prototipo y la mediana fija la envolvente de la base. La fuente, el cargador y los contactos quedan pendientes.

### Motorreductor de tracción coaxial

- Variante configurada en el montaje Ø280: NFP-GM37-555-EN 12 V / 21 W, 90:1, 83 rpm sin carga, 58 rpm a carga nominal, hasta 3,5 A a carga nominal y 2,6471 N·m nominales según la ficha. La salida real del eje debe medirse antes de elegir el acoplamiento.
- Variante histórica del estudio Ø80: NFP-GM37-555-EN, configuración anunciada de 12 V / 21 W, relación 50:1, 150 rpm sin carga y 105 rpm a carga nominal, par nominal publicado de 1,4706 N·m y encoder magnético Hall incremental AB de 17 PPR por vuelta del motor, multiplicado por la reducción.
- Precio listado: 29,50 € por unidad; confirmar el precio de la variante elegida de 12 V / 21 W y 90:1, además de IVA, envío a España y disponibilidad. El límite de búsqueda fijado por el usuario es 30 € por motor.
- Si se estudia una batería LiFePO₄ de 12,8 V, hay que verificar el rango de tensión admisible del motor candidato de 12 V: la batería cargada supera la tensión nominal del motor. También faltan diseño de cargador, gestión de alimentación/carga simultáneas y protección.
- La ficha consultada no confirma la geometría del eje de salida. Antes de aprobarlo hay que comprobar diámetro, perfil en D y longitud frente a la WL-SPG-80; también falta su masa publicada y verificar el dimensionado del controlador.
- La velocidad de 105 rpm en carga equivale idealmente a unos 0,44 m/s con rueda de 80 mm. A 12 kg, como escenario de cálculo y no como masa fijada, la subida ideal a 10° exige unos 0,41 N·m por motor; pérdidas, aceleración, adherencia, temperatura y masa final reducen el margen.
- Fuentes: [NFPshop: producto, precio y datos de par/velocidad](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en); [encoder integrado](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en); [rueda WL-SPG-80 y eje D de 6 mm](https://my.cytron.io/p-plastic-wheel-for-spg30-spg50-80mm).

### Estudio anterior de diámetro y ancho

El diámetro de 80 mm es una referencia de diseño para el motorreductor NFP candidato 50:1. Con 105 rpm a carga nominal da 0,44 m/s. Para la marcha habitual de 0,3 m/s requiere unas 72 rpm. Los 0,6 m/s son el límite configurado. La rueda de 80 mm necesita unas 143 rpm para alcanzarlo, cerca de las 150 rpm publicadas en vacío.

| Diámetro | Altura del eje sobre el suelo | Velocidad a 105 rpm | Par por rueda en pendiente de 10° con 12 kg |
|---|---:|---:|---:|
| 60 mm | 30 mm | 0,33 m/s | 0,31 N·m |
| 80 mm | 40 mm | 0,44 m/s | 0,41 N·m |
| 100 mm | 50 mm | 0,55 m/s | 0,51 N·m |

El par de la tabla considera gravedad, reparto de esfuerzo por igual entre ambos motores y velocidad estable. La masa de 12 kg es un escenario. La rodadura, los arranques y la adherencia se verifican aparte. Para un mismo par de motor, una rueda de 60 mm entrega un 33 % más de fuerza teórica que una de 80 mm, y una de 100 mm entrega un 20 % menos. Al variar el radio, cambia la distancia al suelo si se conserva la posición del eje respecto al bastidor. La rueda loca requiere reajuste para mantener la caja nivelada.

El modelo dibuja una banda de **28 mm de ancho** y un buje de **30 mm** como envolventes ilustrativas. Falta confirmar las cotas reales de la rueda. El ancho afecta al espacio lateral, la forma de la huella y el arrastre al girar. En suelo liso, la adherencia depende del compuesto, el suelo y la carga sobre las ruedas motrices. Conviene medir el ancho total, el saliente del buje y la posición de la banda respecto al apoyo del eje, porque ese voladizo determina el momento que soporta el reductor.

### Despeje de la base y protección de los motores

La cara inferior de la bandeja que protege los motores debe quedar al menos a **100 mm del suelo con el robot cargado**. Los motores y sus bridas deben quedar por encima de esa bandeja. La versión Ø280 usaba 110 mm nominales y el estudio Ø300 estima 120 mm. La variante impresa mostrada en el visor queda en 97 mm nominales.

El montaje de Ø80 mm fue el estudio anterior, con 41 mm de suelo a bandeja. El visor integrado representa la variante con rueda impresa, banda EPDM y KFL003.

Con motor y rueda sobre el mismo eje, la altura del eje es el radio de la rueda. Con la brida dibujada de radio 21 mm, una bandeja de 4 mm y 5 mm de separación, una altura de bandeja de 100 mm exige un eje a 130 mm y una rueda de al menos Ø260 mm en el cálculo nominal. Una bandeja a 110 mm pide Ø280 mm bajo los mismos supuestos. Las cotas del motor y el radio de rodadura bajo carga se deben medir.

| Configuración en estudio | Cotas y prestaciones nominales | Consecuencia para el montaje |
|---|---|---|
| Ø200 mm con transmisión por correa 2,5:1 y NFP 50:1 | Eje de rueda a 100 mm, eje de motor a 140 mm, bandeja a 110 mm. Quedan 5 mm entre la brida dibujada y la cara interior de la bandeja. Velocidad de 0,44 m/s a las 105 rpm nominales del reductor. | Motor dentro de la caja y rueda con eje propio sobre rodamientos. Polea, correa y guardas se alojarían en los laterales. La polea y sus soportes pueden quedar por debajo de la bandeja, así que hay que comprobar por dónde puede pasar el robot. |
| Ø280 mm con ejes de motor y rueda alineados y NFP 90:1 | Eje a 140 mm, bandeja a 110 mm y los mismos 5 mm interiores. Velocidad de 0,85 m/s a las 58 rpm nominales, limitada a 0,6 m/s por control. | Requiere una rueda mayor, un buje capaz de transmitir el par y un eje con apoyo propio. Permite estudiar una protección sin una transmisión lateral que baje hacia el suelo. |

La configuración coaxial Ø280 corresponde al estudio anterior. En el escenario de 12 kg y 10° se calculan 1,43 N·m por rueda a velocidad constante, antes de rodadura y pérdidas. El 90:1 anuncia 2,65 N·m nominales a 58 rpm. A Ø280, 0,3 m/s corresponde a unas 20,5 rpm y el límite configurado de 0,6 m/s a unas 41 rpm. El rendimiento del robot en pendiente deberá comprobarse con la masa y adherencia reales. [Tabla NFP](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en).

### Ruedas Ø280 del montaje 3D de referencia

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

Ruta del par por cada lado. Motor → acoplamiento flexible → eje Ø17 → buje con unión positiva al eje → brida atornillada a la llanta. Los dos rodamientos soportan el eje en un cartucho fijo al chasis. Se debe verificar el perfil de salida del motor, los apoyos y retenciones axiales, el acceso a los tornillos, el paso lateral, el centrado y la rigidez del bastidor. La llanta se aprieta al buje por su patrón de cuatro agujeros. Estas piezas corresponden al montaje de referencia Ø280.

[Ver la variante impresa en el visor y su despiece de tracción](modelos_3d/robot_modular_brazos_pinzas_base.html).

### Ruedas Caujolle Ø300 como alternativa

Alternativa de respaldo: **dos Caujolle S2700P 300 R20 Premium, referencia comercial 731**, neumático 4.00-4, Ø300 × 88 mm nominales, cubo de 74 mm, alojamiento Ø20 mm con cojinete de rodillos y llanta de polipropileno. El fabricante indica 1,5 bar de inflado de referencia, 150 kg de capacidad y 4 km/h en su uso como rueda libre. Precio publicado de 34,98 € por unidad, 69,96 € la pareja antes de envío. La Deli/Sonamia se conserva como referencia de montaje y presupuesto. [Ficha Caujolle](https://caujolle-ruedas.es/ruedas-inflables/731-rueda-de-carretilla-de-mano-inflada-diametro-de-300-mm-carga-de-150-kg-y-eje-de-20-mm-s2700p-neu-400-4.html).

| Cota o prestación con Ø300 | Cálculo provisional |
|---|---:|
| Altura nominal del eje | 150 mm |
| Despeje nominal de bandeja, conservando 30 mm entre eje y cara inferior y con la base nivelada | 120 mm |
| Calce de estudio para la rueda loca Blickle de 102 mm | 18 mm |
| Altura nominal del plato de columna si se conserva la caja del visor | 296 mm |
| Régimen de rueda a la velocidad límite de 0,60 m/s | 38,2 rpm |
| Velocidad teórica a 58 rpm de carga nominal del NFP 90:1 | 0,91 m/s |
| Par por rueda en subida de 10° a velocidad constante, solo gravedad | 1,53 N·m a 12 kg; 2,30 N·m a 18 kg |

La mayor rueda aumenta un 7,1 % el par requerido para la misma fuerza en el suelo. El requisito sigue siendo un mínimo de 100 mm bajo la bandeja con carga, además de la prueba de rampa a 10°. Ajustar el apoyo trasero con la altura real del eje y las ruedas cargadas. El estudio Ø300 colocaba cada rueda provisionalmente a 280 mm del plano medio para dejar visible la zona del adaptador. Esto da 560 mm de vía y 648 mm de ancho exterior en ese dibujo. Las posiciones deberán reevaluarse al medir el desplazamiento real del cubo.

**Interfaz motriz pendiente.** El cojinete de Ø20 mm permite que la rueda gire libre sobre su eje. Hace falta una unión que transmita par del eje a la llanta en avance, reversa y frenada. Se conservan los NFP 90:1 y los KFL003 de Ø17 como piezas elegidas. El eje de 93 mm y las pletinas calculados para la llanta anterior quedan como referencia hasta resolver la unión y confirmar si cabe mantener Ø17. Medir primero el cubo, la llanta, el desplazamiento lateral de la rueda y el acceso disponible. La carga transmitida por la unión a la llanta de polipropileno debe comprobarse antes de autorizar el montaje. El presupuesto definitivo queda sujeto a esa adaptación.

Con la columna centrada, el visor alinea las pinzas al avance de la base. El botón «Pinzas al frente» recupera esa postura.

### Rueda impresa con banda de goma seleccionada

**Selección del usuario.** Dos cuerpos de rueda impresos en PETG de Ø250 mm, con seis radios en el visor, dos bujes motrices metálicos con brida y eje Ø17 integrado y una banda por rueda de EPDM [Greendale EP2X50BND](https://www.greendalerubber.nl/en/epdm-skirtingboard-2x50mm) de 50 mm de ancho × 2 mm de espesor. La rueda montada mide Ø254 mm y deja 97 mm nominales sin carga bajo la bandeja. El modelo conserva la distancia vertical de 30 mm entre eje y fondo. La rueda loca Blickle se representa en un alojamiento que eleva su plano de montaje 5 mm con respecto al fondo, para que los tres apoyos coincidan con el suelo en el dibujo. El alojamiento y la fijación de la banda se deben diseñar y ensayar.

**Diseño para impresión 3D.** [Wheelwright, repositorio del modelo paramétrico](https://github.com/kai-kircher/zoomm) y [guía de configuración](https://github.com/kai-kircher/zoomm/blob/main/docs/user-guide.md). El repositorio es la referencia de partida. Disponible una [probeta STL de Ø250](modelos_3d/rueda_impresa_250_probeta.stl) con ancho de 50 mm y paso central provisional de Ø26 mm. El [visor de la pieza](modelos_3d/rueda_impresa_250_vista.html) permite mostrar la banda. La probeta se modeló a partir del esquema del robot, con el aro y los seis radios apoyados en la misma cara para imprimir en plano. Pendiente el CAD con los taladros de la brida elegida y la validación estructural.

**Accionamiento directo de la rueda impresa.** El [visor del montaje](modelos_3d/robot_modular_brazos_pinzas_base.html) muestra, por lado, el NFP-GM37-555-1221 de 12 V y 21 W con reductora 90:1, unido al eje Ø17 que forma una sola pieza con el buje y la brida. Los dos KFL003 soportan el eje integrado. La salida del motor entra en el alojamiento ciego del eje integrado. El visor representa una salida provisional de Ø6 × 12 mm, 7 mm de inserción y un tornillo lateral en la zona de solape. Si el eje real tiene plano, la fijación se estudiará sobre él. La pletina del motor se dibuja como envolvente de montaje.

El resalte Ø26 centra la rueda y la brida Ø72 × 5 mm asienta en la cara exterior del plato PETG de 14 mm, orientado hacia el chasis. Cuatro tornillos M5 en círculo Ø56 mm atraviesan la brida y el plato, con arandelas de reparto y tuercas en la cara del PETG. Pendientes el plano del buje, las cotas de salida y las fijaciones del motor real, la capacidad del cierre para par reversible, la alineación y retención axial, el acceso a herramientas y la incorporación de los cuatro agujeros al STL de la rueda. Los STL actuales son probetas para comprobar geometrías parciales.

**Candidato comercial para el buje.** Brida atornillable Mädler [14090120](https://www.maedler.de/Article/14090120) con casquillo cónico Taper-Lock 1210 para eje Ø17, Mädler [62250317](https://www.maedler.de/Article/62250317). La brida de fundición mide Ø120 × 25 mm con resalte de centrado Ø80 y seis agujeros Ø7,5 en círculo Ø100. El casquillo mide 25,4 mm de largo y lleva chavetero de 5 mm. Los precios publicados son 11,12 € y 5,63 € por pieza, 16,75 € por lado antes de portes y pendiente de confirmar IVA en destino. Las dos unidades completas añadirían 2,31 kg de masa de catálogo antes de tornillos. La geometría del visor actual muestra una brida Ø72 y cuatro tornillos en círculo Ø56. Para montar la pieza comercial habría que ampliar el centro impreso, modelar el centrado Ø80 y los seis agujeros en Ø100, usar tornillos pasantes con reparto de carga y comprobar el acceso al apriete y la distancia al KFL003 exterior. El cuerpo impreso no está dimensionado aún para esta brida. Se mantiene como candidato a evaluar frente a un buje compacto de aluminio mecanizado.

Propuesta del usuario para estudiar una llanta impresa de hasta Ø250 mm con banda de caucho. Si se mantiene la distancia actual de 30 mm desde el eje a la cara inferior de la bandeja, una banda radial de 4–6 mm da Ø258–262 mm y un despeje teórico sin carga de 99–101 mm. Con Ø250 mm como límite exterior de la rueda montada, la bandeja quedaría a 95 mm. Se requiere un mínimo real de 100 mm con carga. Para una rueda terminada de Ø250 mm, una caída de 20 mm daría 105 mm nominales, con solo 5 mm para deformación y tolerancias. Eso exige replantear el alojamiento del KFL003 (23 mm de radio vertical de referencia), las bridas de los motores, la bandeja y el calce de la rueda loca. En la geometría actual, Ø280 mm daría 110 mm nominales.

Arquitectura a estudiar para interiores: buje metálico unido al eje Ø17, cuerpo aligerado en PETG atornillado al buje y banda continua de caucho macizo reemplazable. Prever retención lateral y una unión que evite que la goma gire sobre el aro al acelerar, invertir y frenar. Si se usa una tira abierta, evitar el solape y ensayar la junta. Comprobar dimensiones de la impresora, concentricidad, carga radial y lateral, resistencia entre capas, sujeción de la banda y desgaste de una rueda de prueba. Las Caujolle Ø300 se mantienen como alternativa comercial. [Ficha de PETG Prusament](https://prusament.com/wp-content/uploads/2022/10/PETG_Prusament_TDS_2021_10_EN.pdf).

### Formatos de batería y autonomía preliminar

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

| Elemento vertical | Altura |
|---|---:|
| Bandeja inferior de aluminio | 4 mm |
| Guías inferiores, fondo del cassette y apoyo aislante | 7 mm |
| Batería tumbada | 132 mm |
| Retención superior y holgura | 9 mm |
| Placa superior fija | 6 mm |
| **Total caja** | **158 mm** |
| Reserva del rodamiento y plato | 18 mm |
| **Total desde la bandeja hasta el plato** | **176 mm** |

Para comparar se presupuesta el 80 % de la energía nominal y un rendimiento de conversión del 90 %. Las potencias de la tabla representan el consumo medio de todas las cargas del robot. Los resultados son escenarios de planificación pendientes de medición.

| Clase | Energía estimada para las cargas | A 25 W medios | A 40 W medios | Potencia media para 24 h |
|---|---:|---:|---:|---:|
| Pequeña | 184 Wh | 7,4 h | 4,6 h | 7,7 W |
| Mediana | 461 Wh | 18,4 h | 11,5 h | 19,2 W |
| Grande | 922 Wh | 36,9 h | 23,0 h | 38,4 W |

Con 12 h de movimiento y 12 h de reposo, la mediana permitiría unos 30,4 W medios durante el movimiento si en reposo el robot promedia 8 W. Ambas cifras incluyen las cargas que estén activas en cada fase. Si solo la tracción promedia 42 W durante 12 h, necesitaría 504 Wh y excedería el presupuesto de la mediana antes de contar los demás consumos. La tracción candidata indica hasta 3,5 A por motor a 12 V en carga nominal, unos 84 W de entrada entre los dos en ese punto. El consumo a 0,3 m/s en suelo liso sigue pendiente de medición.

Los seis SCS15-C022 declaran 270 mA por unidad a 7,4 V en movimiento sin carga y 2,5 A por unidad en bloqueo. Para evaluar autonomía hay que medir el consumo con los brazos sosteniendo su peso y durante su ciclo real. El límite de 20 A de la batería pequeña requiere comprobar los arranques simultáneos y la limitación de corriente del controlador. La compatibilidad de tensiones y conectores y la carga mediante umbilical quedan pendientes para la instalación.

### Prestaciones y mejoras de la base coaxial Ø280

Evaluación del montaje con la Eementor EE-LFP1220 de 20 Ah y dos NFP-GM37-555-1221 de 12 V con reductora 90:1. Las prestaciones se calculan con 280 mm nominales y se comprobarán en el prototipo cargado.

| Parámetro | Resultado |
|---|---:|
| Marcha habitual prevista | 0,30 m/s a unas 20,5 rpm |
| Límite de control previsto | 0,60 m/s (2,16 km/h) a unas 41 rpm |
| A carga nominal de catálogo, a 12 V | 0,85 m/s (3,06 km/h) a 58 rpm |
| Equivalente teórico con las ruedas en el aire, a 12 V | 1,22 m/s (4,38 km/h) a 83 rpm |

La Eementor aporta 256 Wh nominales y unos 184 Wh a las cargas con el 20 % de reserva y el 90 % de rendimiento presupuestados. A 84 W en los dos motores de tracción (12 V × 3,5 A por unidad), el cálculo da 2 h 12 min. A 92 W en total, con 8 W supuestos para control y auxiliares, da 2 h. Para el robot entero, 25 W medios dan 7 h 22 min y 40 W medios dan 4 h 36 min. Un ciclo ilustrativo con 30 W totales al moverse y 8 W en reposo a partes iguales da 9 h 42 min de sesión y unas 4 h 51 min en movimiento. Con 24 h como objetivo, la batería pequeña admite 7,7 W medios en total. Medir Wh en la toma de batería con un ciclo de avance, giro, parada y movimiento de brazos. El presupuesto de energía en esa toma, antes de conversión, sería de 205 Wh.

| Masa total del robot | Par por rueda a 10°, solo gravedad y velocidad estable |
|---|---:|
| 12 kg | 1,43 N·m |
| 16 kg | 1,91 N·m |
| 18 kg | 2,15 N·m |
| 20 kg | 2,38 N·m |

Cada NFP 90:1 publica 2,65 N·m nominales. A 18 kg, con resistencia a la rodadura supuesta de 0,02 y aceleración de 0,2 m/s² en la rampa, el cálculo ilustrativo sube a 2,64 N·m por motor. La adherencia, el reparto de pesos, las pérdidas de transmisión y la temperatura siguen pendientes de ensayo. Las placas y tapas dibujadas suman unos 6,2 kg por volumen de aluminio antes de recortes. Es prioritario pesar el robot completo y medir la carga en cada uno de los tres apoyos, incluidos los brazos extendidos y distintas orientaciones de columna.

- Conservar el eje independiente sobre dos rodamientos por rueda y un acoplamiento flexible. Reutilizar el mismo diseño de buje y cartucho a ambos lados, acercar el apoyo exterior a la carga de rueda y anclar los cartuchos al bastidor. Medir el eje del NFP y la llanta antes de mecanizar.
- Comprobar el despeje con neumáticos montados, presión de trabajo y robot cargado. Para conservar 100 mm bajo la bandeja con 30 mm de caída respecto al eje, el centro del eje debe quedar al menos a 130 mm del suelo, con la base nivelada. Revisar el paso lateral de 6,5 mm nominales, el recorrido completo de la rueda loca y el calce trasero.
- Aligerar primero el cerramiento donde no forme parte de la transmisión de cargas. Mantener una ruta resistente entre los soportes de los ejes y el plato de columna con perfiles y refuerzos locales. Revisar en particular la unión de los puentes de tracción y la rigidez tras abrir el cassette.
- Usar control con encoders, rampas y límite de corriente calibrado. Cada NFP publica 13 A en bloqueo a 12 V y la Eementor admite 20 A continuos de descarga. Presupuestar simultaneidad de tracción y servos, limitar la tensión aplicada al motor conforme a su ficha y verificar temperatura en la rampa y arranque. Confirmar con Eementor la orientación de montaje tumbada.
- Como alternativa de estudio si falta par en pendiente, NFP lista la versión 150:1 con 35 rpm a carga de catálogo, equivalentes a 0,51 m/s con Ø280. La ficha marca 3,4 N·m máximos para esa relación. Confirmar el par continuo y el encaje antes de plantear el cambio.

[Tabla NFP](https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en) · [Catálogo Eementor](https://energy.eementor.co/pages/deep-cycle-batteries) · [Ficha Deli](https://delitire.com/website/product/s-374/). [Presupuesto de montaje en el inventario](esqueleto_robot_perfiles_aluminio.md#presupuesto-de-la-base-coaxial-ø280).

**Variante económica en estudio.** Mantiene Ø280, los dos NFP 90:1, la batería pequeña y el chasis de aluminio. Presupuesto orientativo de 655–810 € comprando todo el aluminio, o 500–650 € si ya se dispone de las chapas y perfiles aptos. El KFL003 queda elegido como soporte comercial. Bujes idénticos, montaje propio y un controlador de dos canales con corte de sobrecorriente siguen en estudio. [Presupuesto y referencias](esqueleto_robot_perfiles_aluminio.md#variante-económica-de-la-base-móvil-propuesta).

**KFL003 elegido para el prototipo.** Se seleccionan cuatro DHM KFL003, referencia 04030205, de Ø17 mm, dos por rueda. Las unidades con brida incorporan el rodamiento y los prisioneros. Sustituyen en la variante económica los 6003-2RSH y los cartuchos a medida de la versión anterior. La geometría usa la ficha ASAHI como referencia hasta medir la unidad DHM. Cotar el taladro de montaje y verificar la carga y la retención axial antes de fabricar.

| Cota del estudio KFL003 | Resultado por rueda |
|---|---:|
| Envolvente frontal de referencia y paso de tornillos | 71 × 46 mm, paso 56 mm |
| Cara inferior del soporte con orejas horizontales | 117 mm del suelo, 3 mm sobre la cara interior de la bandeja |
| Centros de fijación respecto al centro longitudinal de la base | +87 y +143 mm |
| Desplazamiento del conjunto motor y acoplamiento hacia el centro | 12 mm |
| Centro de la envolvente de cada soporte, desde el plano medio de la base | 198 y 224 mm hacia ese lado |
| Separación nominal entre soportes | 26 mm |
| Envolventes axiales de estudio, reservando 20 mm por soporte | 188–208 mm y 214–234 mm |
| Holguras axiales a acoplamiento, entre soportes y a buje | 2 / 6 / 2 mm |
| Longitud de anteproyecto del eje de tracción Ø17 | 93 mm, frente a 81 mm en el visor anterior |

El acoplamiento pasa a terminar a 186 mm del plano medio y el cubo de rueda sigue comenzando a 236 mm. La longitud de anteproyecto conserva el solape nominal de 9 mm del eje de rueda dentro del acoplamiento esquemático. Confirmar el acoplamiento real, la inserción requerida en sus dos lados y el acceso a tornillos y prisioneros. Las cotas 198 y 224 mm representan el centro de la envolvente reservada. El plano DHM o una medición determinará el plano real de fijación y la posición efectiva de cada rodamiento. Las orejas quedan sobre el hueco entre largueros. Se plantean dos pletinas de apoyo por lado unidas al bastidor y al puente, con una abertura adaptada en el cerramiento. La cara interior de la bandeja queda a cota 114 mm y los elementos de fijación deben respetarla. Con las orejas en vertical, el soporte bajaría a 104,5 mm y se cruzaría con la bandeja.

Se conservan eje a 140 mm, bandeja a 110 mm y vía de 520 mm. La cota mínima del eje con carga sigue siendo 130 mm para garantizar 100 mm bajo la bandeja en una base nivelada. En el cálculo ilustrativo de palanca, con la carga vertical de rueda aplicada a 260 mm del plano medio y los apoyos ideales a 198 y 224 mm, una rueda que soporta 90 N produce reacciones de unos 215 N en el apoyo exterior y 125 N en sentido opuesto en el interior. Sirve para dimensionar fijaciones y pletinas. La carga real varía con la postura, la rampa, las maniobras y la posición real del contacto del neumático.

La velocidad de catálogo a carga nominal sigue en 0,85 m/s, con límite previsto de 0,60 m/s. La autonomía estimada de 2 h 12 min para ambos motores a 84 W se conserva como cálculo eléctrico. El presupuesto de base ya incluía 34,64 € de KFL003. Pendientes la masa final, el ensayo de pendiente y la validación de los soportes. El visor de la variante impresa muestra dos KFL003 por lado, con orejas horizontales y pletinas esquemáticas. El eje Ø17 llega al buje metálico ilustrativo.

[Ficha comercial DHM](https://www.dhm-online.com/en/ball-bearing-with-bracket/280-bearing-with-an-aluminium-diamond-shape-flange-unit-kfl003.html) · [Catálogo dimensional ASAHI](https://www.asahiseiko.co.jp/english/img/cata01_silber.pdf).

**Ahorro adicional estudiado con Ø280.** El presupuesto de referencia de 600–730 € depende de comprar retales aptos, montar en casa y conseguir las dos transmisiones completas por 90–110 €. Los paños de 1 mm son una opción de cerramiento condicionada a mantener la ruta de cargas en el bastidor. La selección de ruedas de carretilla y la primera fase de pruebas con alimentación de banco se detallan en el [inventario](esqueleto_robot_perfiles_aluminio.md#opciones-adicionales-de-ahorro-en-estudio).

### Estimación acumulada de masa (provisional)

Subtotal calculado: aproximadamente 3,0 kg para los perfiles 2040 y 2020 inventariados y los seis servos SCS15 de los brazos. No incluye la columna 4040, horquillas, uniones, cableado, tracción, rueda loca, giro de columna, electrónica ni batería; las dos pinzas se añaden al conjunto visual pero todavía no están pesadas. Se actualizará al añadir o dimensionar componentes; no se fija un límite total de 12 kg.

## 6. Dimensiones preliminares

| Parámetro | Propuesta |
|---|---:|
| Altura total | 600–700 mm |
| Anchura nominal de hombros | 440 mm |
| Longitud de columna | 400 mm |
| Longitud sumada de los perfiles de brazo y antebrazo | 250 mm |
| Anchura nominal de chasis | 400 mm |
| Profundidad nominal de chasis | 400 mm |
| Altura nominal de la caja | 158 mm |
| Despeje de bandeja protectora con carga | 100 mm mínimo. 120 mm nominales en estudio con Ø300 |
| Altura desde la bandeja hasta el plato | 176 mm |
| Altura nominal desde el suelo hasta el plato | 296 mm con Ø300 en estudio |
| Vía motriz y ancho exterior de ruedas | 532 / 582 mm en el visor de la variante impresa. 560 / 648 mm en el estudio Caujolle. |

Estas dimensiones son propuestas de partida, no medidas confirmadas ni planos de fabricación. Los perfiles de 400 mm pueden dar lugar a dimensiones exteriores diferentes según su disposición y uniones. La altura final dependerá también de las ruedas, la base y la cabeza.

## 7. Inventario preliminar

| Componente | Cantidad | Aplicación |
|---|---:|---|
| Perfil 4040 × 400 mm | 1 | Columna |
| Perfil 2040 × 400 mm | 4 | Chasis: cortes preliminares para cinco tramos |
| Perfil 2040 × 200 mm | 2 | Hombros independientes |
| Escuadra BR20STS | 4 | Unión en T (seleccionada) |
| Horquilla U Otronic OT3657 | 4 | U1 y U2 de ambos hombros (seleccionadas, encaje pendiente) |
| Perno DIN 931 M5 × 70 (candidato) y tuerca autoblocante M5 DIN 985 | 2 de cada | Croquis anterior con KP05 |
| Tornillo M5 × 8 y tuerca de martillo M5 B6 | 8 de cada | Unión en T (seleccionada) |
| Perfil 2020 × 150 mm | 2 | Brazos |
| Perfil 2020 × 100 mm | 4 | Dos antebrazos y dos soportes superiores |
| NFP-GM37-555-EN, motorreductor con encoder (candidato provisional) | 2 | Tracción; eje, masa y variante exacta por verificar |
| Cuerpo de rueda impreso en PETG, Ø250 mm | 2 | Seleccionado para el prototipo. [Wheelwright](https://github.com/kai-kircher/zoomm) como diseño paramétrico de partida. CAD específico y validación pendientes. |
| Banda comercial de EPDM 50 × 2 mm | 2 tramos | Seleccionada. [Greendale EP2X50BND](https://www.greendalerubber.nl/en/epdm-skirtingboard-2x50mm). Ø254 mm una vez montada. |
| Buje motriz metálico con brida para eje Ø17 mm | 2 | Tipo elegido. Referencia exacta, fijación al eje y patrón de tornillos pendientes. [STL de prueba del buje Ø17](modelos_3d/buje_motriz_brida_17_probeta.stl) y [vista 3D del buje](modelos_3d/buje_motriz_brida_17_vista.html). Reproduce la brida ilustrativa de Ø72 × 5 mm, 32 mm de largo total, alojamiento nominal de Ø17 mm y cuatro taladros Ø5,5 en círculo Ø56. Solo para comprobar el encaje. La pieza motriz definitiva y su bloqueo al eje siguen pendientes. |
| Caujolle S2700P 300 R20 Premium, ficha 731 | 2 opcionales | Alternativa comercial. Adaptación motriz pendiente |
| Blickle LE-VE 80R | 1 | Tercer punto de apoyo. En el visor con rueda impresa hay un alojamiento de +5 mm respecto a la cara inferior de la bandeja. Nivelar bajo carga. |
| Eementor EE-LFP1220 12,8 V / 20 Ah | 1 para el prototipo | Referencia de 1,9 kg, unos 90 € en presupuesto. Montaje sujeto a confirmar la orientación |
| BullTron Mover 12,8 V / 50 Ah | 1 opcional en lugar de la pequeña | Envolvente máxima de 5 kg, tumbada en cassette frontal |
| Chapa de aluminio 6 mm | 1 pieza 400 × 400 mm | Placa superior portante (propuesta) |
| Chapa de aluminio 4 mm | 1 pieza 400 × 400 mm | Bandeja inferior estructural (propuesta) |
| Chapa de aluminio 3 mm | 4 piezas | Dos laterales, panel trasero y tapa frontal estructural cuando está fijada |

**Total de barras comerciales de perfil previstas: 13.** Salvo las uniones y horquillas seleccionadas de hombros, conectores, tornillería, soportes de motor, articulaciones, chapas y cableado todavía sin cuantificar. No hay un presupuesto definitivo. El inventario inicial del catálogo contemplaba dos barras 2040 de 400 mm, por lo que faltarían dos barras para el chasis propuesto. Los cortes y el aprovechamiento de sobrantes siguen pendientes.

## 8. Próximas decisiones

1. Definir la sección inferior: geometría real del chasis, posición de motores y ruedas, diámetros de rueda y margen de estabilidad.
2. Estimar peso total, carga útil, velocidad deseada y terreno previsto para seleccionar motores y reductoras.
3. Definir uniones estructurales de chasis, columna y hombros, y comprobar compatibilidad de las fijaciones M5 con cada perfil.
4. Diseñar las articulaciones de los brazos antes de elegir sus actuadores.
5. Definir batería, control, seguridad eléctrica y parada de emergencia antes de motorizar el robot.

## 9. Registro de decisiones

- Confirmado por el usuario: robot de tres secciones; cabeza vacía; columna y dos brazos; dos motores con ruedas y una rueda loca.
- Confirmado: columna vertebral 4040 × 400 mm, rígida, de una sola pieza comercial.
- Propuestas pendientes de aprobación: restantes dimensiones y perfiles, geometría del chasis, ubicación de la rueda loca y la batería, y brazos inicialmente sin motorizar.
- Requisitos confirmados para la base: uso interior en suelo liso; velocidad habitual 0,3 m/s y límite regulado de 0,6 m/s; pendiente mínima 10°; autonomía objetivo 24 h con movimiento frecuente; umbilical de 3 m que permite mover y alimentar el robot mientras carga la batería instalada; cassette extraíble tras una tapa, encajado y conectado por presión. El diseño eléctrico y mecánico de la batería y el umbilical sigue pendiente.
- Selección del usuario: dos cuerpos impresos Ø250 con banda EPDM 50 × 2 mm y buje motriz con brida para eje Ø17. Wheelwright es la referencia para el CAD. Pendientes el buje exacto, la fijación de la banda y el despeje con carga.
- Selección del usuario: dos hombros independientes en lugar de un travesaño único; dos perfiles 2040 × 200 mm.
- Escuadra universal seleccionada para el catálogo: BR20STS. Confirmada la solución de unión en T con cuatro escuadras para los dos hombros, pendiente de comprobar físicamente y dimensionar según cargas.
- Catálogo general actualizado a v0.13.
- Confirmados dos grados de libertad mecánicos por hombro y la opción A de horquilla comercial OT3657. Orden de trabajo: flexión/extensión primero; segunda articulación pendiente.

- Confirmado como único eje articular el perno DIN 931 M5 de rosca parcial con una tuerca autoblocante DIN 985 M5 por perno. Longitud de referencia 70 mm, provisional hasta medir la horquilla.

## 10. Unión entre las horquillas del hombro — pendiente de resolver

**Croquis previo del primer eje (28/11/2026).** Esta disposición representa la horquilla fija OT3657 con el KP05 y la placa adaptadora. La propuesta motorizada actual está en §4.2, con el SCS15-C022 y su apoyo pasivo.

- La referencia KP05 de Olimex es un soporte tipo pillow block para eje de 5 mm, de 53 × 27 × 13 mm, con dos agujeros de montaje Ø5 mm separados 40 mm. No debe confundirse con KP005, una serie industrial distinta para eje de 25 mm.
- Arquitectura propuesta a verificar: sujetar el alojamiento del KP05 a la horquilla móvil mediante placa y hacer pasar el eje de giro por el aro interior, retenido en la horquilla fija. Así gira la horquilla móvil respecto de la fija sobre el eje del KP05. El rodamiento por sí solo no aporta el segundo grado de libertad perpendicular.
- La integración del motor debe resolverse antes de cerrar esta arquitectura. Si el servo se aloja dentro de U1, su carcasa ocupa el espacio central donde el croquis actual sitúa KP05 y perno; ese montaje no se considera compatible tal como está dibujado. Hay que disponer el servo y su brazo de salida respecto a U2, y después decidir si el KP05 sirve como apoyo auxiliar y dónde queda.
- No se confirma todavía el uso del perno DIN 931 M5 × 70 como eje del rodamiento. Aunque M5 coincide nominalmente con el agujero anunciado de 5 mm, hay que medir el diámetro real y el ancho del aro interior, comprobar que la zona lisa cubre todos los apoyos y que la tuerca no precarga el rodamiento. La rosca no debe quedar dentro de superficies de giro.
- Antes de cerrar el plano de la placa hay que medir ancho y alto exteriores de ambas horquillas; separación interior; espesor y posición de sus agujeros; y confirmar en la pieza real las cotas del KP05, especialmente la posición del eje y el ancho del aro interior. El patrón nominal de fijación KP05 es Ø5 a 40 mm entre centros, pero hay que comprobar tolerancias y orientación.
- Mantener la placa desmontable y no perforar ni cortar horquillas/perfiles hasta comprobar el plano o medir una muestra. La placa y el rodamiento deben quedar diferenciados como **propuestos, pendientes de aprobación**.
- Verificación posterior: libertad de giro, juego axial/radial, interferencias en todo el recorrido y retención segura del eje. No cargar ni motorizar antes de comprobar el conjunto.

Fuente de identificación del KP05: https://www.olimex.com/Products/Robot-CNC-Parts/Bearings/BEARING-KP05/

Croquis de interfaz: [planos/placa_adaptadora_KP05_borrador.svg](planos/placa_adaptadora_KP05_borrador.svg). Solo fija el patrón publicado del KP05; no define aún el contorno ni el espesor final de la placa.

Croquis de conjunto: [planos/hombro_estado_con_KP05_borrador.svg](planos/hombro_estado_con_KP05_borrador.svg). Representa la relación propuesta entre U1, eje, KP05, placa y U2; no valida todavía el montaje ni los dos grados de libertad.

Modelo 3D interactivo del conjunto hasta los hombros: [modelos_3d/hombro_KP05_interactivo.html](modelos_3d/hombro_KP05_interactivo.html). Usa gris mate para perfiles, negro para horquillas, rojo para ejes, verde para tuercas y amarillo para KP05; permite separar las piezas y ajustar el hueco supuesto de U1. En la vista actual, cada articulación se ha desplazado 25 mm hacia el interior del hombro para mantener el conjunto dentro de la proyección del perfil; es una posición de estudio, no una cota aprobada. La alerta de interferencia es condicional y no sustituye una medición. El perno DIN 931 M5 × 70 sigue sin aprobarse como eje hasta comprobar diámetro real, ajuste en el aro interior, longitud lisa y retención sin precarga. La placa propuesta de 60 × 40 × 3 mm aloja geométricamente el patrón KP05 de 40 mm, pero faltan la unión de placa a U2 y la validación de resistencia.

## 11. Disponibilidad local de perfiles

MiniTec España tiene sede y suministro de perfiles modulares en C/ Carlos Jiménez Díaz, 7, Alcalá de Henares. Su catálogo público se organiza principalmente en series 30 y 45 y muestra secciones como 23 × 23, 16 × 30 y 30 × 30 mm; no se ha confirmado que venda las secciones elegidas 20 × 20, 20 × 40 y 40 × 40 mm con ranura B6 compatible.

La familia base del proyecto sigue siendo Motedis tipo B, ranura 6. No mezclar perfiles ni accesorios de MiniTec sin verificar sección, geometría de ranura, tuercas, escuadras y tornillos. Motedis publica las referencias 20 × 20 y 20 × 40 tipo B ranura 6 y ofrece corte a medida; la referencia 40 × 40 B6 también figura en el catálogo. Proveedor alternativo local: pendiente de compatibilidad y presupuesto, no aprobado.

**Aclaración sobre ubicación:** MiniTec está en La Garena, fuera del centro que solicita el usuario; no cuenta como tienda céntrica. Sacosa, en Paseo de los Curas 25, anuncia perfilería de aluminio para construcción y acabados, pero no se ha confirmado que venda perfil estructural ranurado B6 ni que sea compatible con el robot. Fuente: https://sacosa.es/ceramica-y-banos/perfileria/
