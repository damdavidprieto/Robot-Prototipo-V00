# Referencias de torso humanoide y aplicación al robot

**Investigación:** 10/12/2026  
**Estado:** análisis documental; no se han importado modelos, modificado CAD, dimensionado una pieza definitiva ni validado mediante impresión o ensayo.  
**Alcance:** Poppy Torso, InMoov y pib; aplicación a Robot Modular 01 y relación con Prototipo 00.

## Resumen ejecutivo

Las tres referencias aportan ideas distintas:

- **Poppy Torso:** la mejor referencia de arquitectura mecánica modular para un torso articulado. Separa pecho, columna, conjunto de rotación y brazos; identifica actuadores, cableado y piezas en una guía de montaje.
- **InMoov:** la mejor referencia de construcción imprimible a escala humana, segmentación de piezas, montaje de carcasas y verificación de tolerancias. Sus valores de laminado son propios de sus piezas y no deben copiarse como receta para el robot.
- **pib:** la referencia más útil para estudiar un torso de sobremesa con cuello, brazos y manos accionadas por tendones, además de integración de control y sensores. Su complejidad es alta para el estado actual del proyecto.

La recomendación es **tomar patrones de diseño, no replicar ninguno de los tres robots**. Para Robot Modular 01, conservar la columna y los hombros estructurales de aluminio; usar impresión 3D para adaptadores desmontables, carcasas y piezas de articulación cuidadosamente ensayadas. La siguiente pieza de aprendizaje debería ser un módulo superior sin carga funcional: interfaz a columna, cuello sencillo y reserva de cableado. El movimiento de los hombros queda después de recalcular el par con las masas reales.

Prototipo 00 tiene ahora una misión candidata distinta —una base móvil para transportar una carga pasiva— y un taller centrado en placas, uniones y piezas impresas. Estas referencias no convierten un torso humanoide en requisito de Prototipo 00 ni justifican cambiar su bastidor. La conexión entre ambos debe decidirse explícitamente.

## 1. Estado del diseño propio que importa para esta comparación

### Robot Modular 01

El documento [Robot modular 01 — Humanoide sobre ruedas](../diseno_robot_modular_01.md) describe:

- Una base móvil con dos ruedas motrices y una rueda loca.
- Una columna vertebral 4040 de 400 mm y dos perfiles de hombro 2040 de 200 mm, con anchura nominal conjunta de 440 mm.
- Perfiles de aluminio como estructura portante; chapas auxiliares y canalización de cableado exterior.
- Dos grados de libertad mecánicos por hombro, con FEETECH SCS15-C022 y horquillas candidatas OT3657 de aluminio de 2 mm. Las piezas, fijaciones, recorridos y cargas siguen pendientes de validación física.
- La cabeza está reservada como volumen e interfaz, pero no tiene componentes elegidos.
- En la estimación actual, un eje de hombro consume aproximadamente 0,43 N·m en un caso estático frente a 0,44 N·m nominales del servo a 6 V, antes de completar la carga real. La propia documentación señala que el margen es insuficiente para concluir aptitud.

Esto cambia la lectura de las referencias: sus dimensiones, número de motores y carcasas no son una base de dimensionado para este diseño. La articulación propia ya está cerca del par nominal en el caso calculado. Añadir peso en cabeza, brazo, pantalla o carcasa sin rehacer el cálculo empeoraría el margen.

### Prototipo 00

[Prototipo 00](../../laboratorio/prototipo-00/README.md) sigue siendo una plataforma móvil económica para una carga pasiva, supervisada. Sus requisitos y configuraciones contienen hipótesis por resolver. La A1 tiene 256 × 256 × 256 mm nominales y el taller usa 246 × 246 mm como referencia de planta con margen; esa envolvente facilita imprimir módulos pequeños, pero no confirma que una pieza quepa con brim, soportes u orientación real.

Para P00, las tres referencias sirven como biblioteca de ideas de ensamblaje y servicio. No aportan evidencia para sustituir los perfiles de aluminio por un esqueleto enteramente impreso ni para añadir brazos articulados a la misión candidata.

## 2. Comparativa

| Referencia | Qué es | Aportes transferibles | Lo que no conviene trasladar tal cual |
|---|---|---|---|
| **Poppy Torso** | Parte superior del Poppy Humanoid, fijada a una mesa. La documentación oficial la describe con 13 motores y ofrece BOM y guía de montaje. El pecho, la columna y el conjunto de doble rotación incluyen piezas impresas; usa servos Dynamixel. | Módulos separados; ejes perpendiculares resueltos como subensambles; identificación única de motores; fijaciones y cables definidos por etapa; guía de montaje que evita orientar mal los brazos. | La arquitectura se diseñó alrededor de Dynamixel y sus patrones. Las cifras de par, posiciones de tornillos, dimensiones y piezas no corresponden al SCS15, a horquillas OT3657 ni al perfil 4040. El soporte de mesa por ventosa no equivale a una base móvil. |
| **InMoov** | Proyecto humanoide imprimible por partes, con archivos STL y guías de montaje para torso y hombros. La guía oficial aconseja imprimir primero un calibrador de encaje y ajustar tolerancias según impresora y laminador. | Calibradores pequeños antes de imprimir el conjunto; carcasas partidas; piezas numeradas y montadas por subensambles; acceso planificado para tornillos, servos y cableado; usar brim en piezas grandes cuando proceda. | El tamaño, los servos, los espesores y la estructura fueron desarrollados para InMoov. La página menciona 30 % de relleno y 2,5 mm de paredes como orientación para sus piezas, no como criterio de resistencia universal. La licencia de los archivos de hardware indica uso no comercial: revisar los términos de cada descarga antes de reutilizar o publicar derivados. |
| **pib** | Robot humanoide imprimible de torso superior con cabeza, cuello, brazos y manos. El proyecto publica guía de construcción, listas y recursos de control; la documentación actual presenta el torso superior como robot de sobremesa o banco. | Separar cabeza/cuello, tronco, brazos y manos; ordenar la ruta de montaje; reservar canales de cable; explorar tendones para aligerar dedos y reducir motores distales; diseñar módulos de servicio reemplazables. | Es un sistema completo con hardware y electrónica propios. Las cifras de grados de libertad y masas que circulan en catálogos secundarios no se usan aquí para dimensionar el proyecto. Las licencias pueden variar entre repositorios/paquetes; confirmar la licencia del archivo exacto antes de derivar o redistribuir. Las manos tendinosas agregan tensión, fricción, ajuste y mantenimiento. |

### Selección de la mejor referencia según la pregunta

- **¿Cómo modular un torso con ejes articulados?** Poppy.
- **¿Cómo imprimir y encajar piezas grandes sin descubrir el error al final?** InMoov.
- **¿Cómo pensar un torso de sobremesa completo, cableado y manos ligeras?** pib.
- **¿Cuál debe definir la geometría del robot propio?** El diseño propio, sus perfiles comerciales, sus actuadores y las cargas medidas.

## 3. Ideas aplicables al diseño propio

### 3.1 Arquitectura del cuerpo

Conviene separar el futuro conjunto superior en módulos con interfaces visibles:

1. **Interfaz base–columna:** placa o escuadras desmontables que conecten el cuerpo con el perfil estructural existente.
2. **Columna/canal de servicios:** ruta de cable con salida accesible en hombros y cabeza.
3. **Módulo de hombros:** cada lado se desmonta sin desarmar la columna completa.
4. **Brazo superior, codo y antebrazo:** subensambles independientes, aunque al principio sean barras pasivas.
5. **Cuello/cabeza:** módulo opcional que no cargue la estructura más allá de lo calculado.
6. **Paneles exteriores:** cubiertas reemplazables que no formen parte de la ruta resistente.

Esta arquitectura permite sustituir una pieza impresa o probar otro actuador sin reimprimir todo el torso. Poppy y pib respaldan especialmente la separación de subensambles; InMoov, la división de carcasas y el acceso de montaje.

### 3.2 Ruta de carga

Para Robot Modular 01, la ruta primaria debería seguir siendo:

**brazo → soporte de articulación → perfil 2040 → unión en T → columna 4040 → base móvil**

Los paneles impresos pueden cubrir, guiar o posicionar. No deben convertirse en eslabones estructurales por accidente. Alrededor de un eje motorizado, la pieza debe transferir la carga a una estructura definida y ofrecer apoyo suficiente; el eje estriado del servo no debe soportar por sí solo momentos laterales del brazo.

Las referencias imprimibles enseñan cómo integrar motores en carcasas, pero no eliminan la necesidad de comprobar:
- par estático y dinámico;
- flexión y torsión del perfil y de las horquillas;
- juego del eje y apoyo pasivo;
- extracción de tornillos y herramientas;
- fallos del material entre capas;
- masa y centro de gravedad del robot en distintas posturas.

### 3.3 Articulaciones y grados de libertad

El diseño propio ya plantea dos ejes de hombro perpendiculares. Poppy ofrece un buen ejemplo de resolver rotaciones mediante una subunidad dedicada, mientras que InMoov sirve para estudiar carcasas y soportes. La prioridad no debería ser añadir más ejes, sino probar cada eje existente en este orden:

1. Confirmar con medidas el envolvente, agujeros, discos y espacio entre alas.
2. Fabricar un calibrador y una pieza de interfaz sin motor.
3. Montar un eje sin brazo y medir juego, interferencias y acceso.
4. Añadir el brazo pasivo con su masa y centro de gravedad pesados.
5. Calcular el par continuo, de arranque y de sostén con cable y accesorios.
6. Probar movimiento lento en banco, con soporte mecánico que impida una caída.
7. Autorizar más rango o carga solo después de observar temperatura, deformación y holgura.

La cifra actual de 0,43 N·m frente a 0,44 N·m nominales a 6 V indica que el caso estimado está prácticamente en el valor nominal. No es una reserva utilizable ni una validación. Hace falta aclarar si el cálculo contempla peso del servo distal, brazo completo, cable, aceleración, rozamiento, orientación desfavorable y margen de seguridad. Si no queda margen, hay que reducir brazo/masa o elegir otra solución de accionamiento; cambiar la carcasa no crea par.

### 3.4 Manos: una ampliación, no el primer prototipo

pib es especialmente interesante por sus manos accionadas por tendones. Este enfoque puede reducir el peso situado en los dedos, pero añade:

- tendones, guías, radios de curvatura y puntos de roce;
- tensión ajustable y retensado;
- retorno o apertura cuando el cable pierde tensión;
- tolerancia a desgaste, pelusa y polvo;
- acceso para reparar el tendón sin desarmar el brazo;
- acoplamiento entre dedos y calibración de la mano.

No conviene incorporarlo mientras los requisitos no definan qué objeto debe agarrarse, con qué fuerza y bajo qué control. Primero se debería decidir si el robot necesita una mano funcional o si basta una pinza, una bandeja o un extremo intercambiable. Para la misión de transporte de Prototipo 00, la mano no parece necesaria; para Robot Modular 01 queda como posible evolución.

### 3.5 Cableado y mantenimiento

Las guías de Poppy e InMoov muestran que el cableado debe planearse durante la geometría, no añadirse al final. Para la estructura propia:

- conservar el tubo corrugado TC-21 en la columna según el diseño vigente, con derivaciones TC-14/TC-10 solo después de conocer número y diámetro de cables;
- dejar bucle de servicio entre tramos móviles, sin tensar el cable en los extremos de recorrido;
- definir radios de curvatura y protección contra roce en cada eje;
- separar alimentación de motores de señales cuando el cableado final lo requiera;
- permitir desconectar cada brazo en una unión accesible;
- evitar que una tapa o un tornillo aplaste el cable;
- marcar extremos, conectores, motor e ID en el propio plan de montaje.

La lista de Poppy con nombres/IDs de motores ofrece una buena práctica de trazabilidad. El sistema propio puede adoptar un registro equivalente sin adoptar el protocolo Dynamixel.

### 3.6 Impresión, tolerancias y materiales

**Idea útil de InMoov:** imprimir primero un calibrador que mida las uniones reales. Para este proyecto, un calibrador debería cubrir holgura de horquilla, paso de M3/M4, patrón del servo, acoplamiento con la ranura del perfil y acceso a la herramienta. El valor de expansión horizontal indicado por InMoov depende de su impresora y su diseño; no se debe copiar como ajuste global de Bambu Studio.

Aplicación al flujo actual:
- usar PLA en prototipos de forma, taladros, encajes y carcasas de acuerdo con la guía de materiales del taller;
- pasar a PETG para comparar una pieza funcional cuando exista una hipótesis concreta sobre impacto, flexión o temperatura;
- conservar la orientación de impresión como variable del diseño, especialmente para orejas, agujeros y paredes junto al tornillo;
- dimensionar con perímetros, geometría, orientación, radios y material reales, no con solo un porcentaje de relleno;
- laminar cada pieza en Bambu Studio y guardar perfil, orientación, material y tiempo;
- imprimir probetas antes de fabricar todas las partes;
- comprobar dimensiones y deformación tras el ensayo, no limitarse a que las piezas encajen.

La guía de materiales actual ya recuerda que las estimaciones del taller no están validadas para capacidad estructural. Un buen encaje tampoco demuestra resistencia a fatiga, fluencia, calor ni ciclos de servo.

### 3.7 Envolvente y división de piezas para la A1

Con la reserva XY del taller (246 × 246 mm como referencia, pendiente de verificar en el laminador), una cubierta a escala humana probablemente tendrá que dividirse. Las uniones entre segmentos deben:
- alinear con pasadores o superficies de referencia;
- sujetarse con tornillos accesibles, insertos o tuercas cautivas según probetas;
- evitar que una costura atraviese la zona de máxima flexión;
- permitir desmontar la tapa sin retirar el actuador;
- incluir holgura para expansión y variación de impresión;
- estar numeradas por lado, capa y revisión.

InMoov demuestra la utilidad de ensamblar piezas grandes desde impresoras pequeñas, pero no implica que la escala de sus piezas sea adecuada para la A1 o que la segmentación concreta se pueda trasladar.

### 3.8 Estabilidad del robot sobre ruedas

Los tres ejemplos incluyen configuraciones que se apoyan en mesa/banco o tienen una base diferente a la propia. Para Robot Modular 01, un torso elevado desplaza el centro de gravedad; extender un brazo genera un momento que puede descargar una rueda o volcar la base. Antes de motorizar:
- medir masa y centro de gravedad por módulos;
- revisar estabilidad con cada brazo extendido y con cargas en la mano;
- comprobar la reacción en las tres ruedas;
- limitar velocidad/aceleración de la base durante el movimiento de brazos;
- validar la unión del hombro y la unión en T bajo la peor postura;
- usar una parada física de tracción y ensayar en un área controlada.

No usar el soporte de ventosa de Poppy como modelo de anclaje para la plataforma móvil sin rediseñar el conjunto.

## 4. Qué tomar y qué descartar de cada referencia

### Poppy Torso: adoptar

- Interfaz modular torso–columna–brazos.
- Ejes ortogonales como subensamble separado.
- Lista de actuadores con nombre e ID.
- Cable asignado por módulo y secuencia de montaje ilustrada.
- Tornillos y orientación definidos antes del montaje.

**No copiar:** actuadores, cotas de horquilla, patrones de tornillo, trayectorias de carga, software ni base de mesa como si fueran compatibles con el robot propio.

### InMoov: adoptar

- Calibrador antes de imprimir un conjunto.
- Piezas grandes divididas en subconjuntos reparables.
- Brim/soportes y ajuste de tolerancia solo tras inspeccionar la pieza concreta.
- Guías visuales para montaje, orientación y orden de tornillos.

**No copiar:** escala, porcentajes de relleno y paredes como valores de diseño estructural; servos y alojamientos; configuración completa de hombro; ni archivos derivados sin comprobar la cláusula no comercial.

### pib: adoptar

- Pensar la cabeza, cuello, tronco, brazos y manos como módulos con mantenimiento posible.
- Reservar volumen y rutas de servicio para electrónica y sensores.
- Estudiar cableado y tendones como subsistemas con su propio ajuste.
- Usar las instrucciones y listas de piezas para estimar trabajo y herramientas.

**No copiar:** control, motores, electrónica, escala o número de articulaciones como requisito; mano tendinosa antes de definir tarea; modelos o firmware sin verificar versiones/licencias.

## 5. Recomendación concreta para el taller

### Primer resultado recomendable

Un **módulo superior pasivo y desmontable** para Robot Modular 01:

- una interfaz a la cara superior de la columna 4040;
- una cubierta de torso ligera dividida en piezas imprimibles, sin ser portante;
- un soporte de cuello fijo o un único giro manual, sin servo en la primera versión;
- canal de cable vacío con tapa desmontable;
- puntos de anclaje accesibles para desarrollar después cabeza y hombros;
- sin manos, pantalla, cámara ni carga suspendida todavía.

Antes de modelarlo se deben resolver anchura/altura deseadas, envolvente con hombros, peso objetivo del módulo, centro de gravedad, patrón de fijación y si la cubierta es estética o funcional. No fijar dimensiones basándose solo en imágenes.

### Secuencia de trabajo

1. **Cerrar el límite del proyecto:** confirmar si el torso corresponde a Robot Modular 01, a Prototipo 00 o si será un módulo que se traslada entre ambos.
2. **Recuperar cotas reales:** medir perfiles, tornillería, horquillas OT3657, servo SCS15-C022, discos y espacios de herramienta.
3. **Crear una interfaz no estructural de prueba:** un calibrador de patrón y holgura para perfil, horquilla y carcasa.
4. **Diseñar envolvente en OpenSCAD:** conservar como referencia la estructura de aluminio; mantener por separado carcasa, soporte y pieza de carga.
5. **Imprimir y medir calibradores:** registrar orientación, material, laminado, dimensiones y fotografías.
6. **Probar el ajuste sin motorizar:** comprobar montaje, herramienta, cable y desmontaje.
7. **Recalcular articulaciones:** usar masas medidas y centros de gravedad; resolver la falta de margen del hombro antes de mover el brazo.
8. **Validar estabilidad:** comprobar base, rueda de apoyo, centro de gravedad y fijaciones con cada módulo instalado.
9. **Actualizar la documentación y el CAD canónico** únicamente después de revisar resultados y acordar qué queda seleccionado.

## 6. Dudas que siguen abiertas

- ¿El torso impreso pertenece a Robot Modular 01 (humanoide sobre ruedas) o se plantea como futuro accesorio de Prototipo 00?
- ¿Qué escala física se quiere y qué espacio debe ocupar junto a la base existente?
- ¿La cabeza será carcasa vacía, soporte de cámara/sensores, o tendrá movimiento?
- ¿Los brazos deben moverse, sujetar algo, señalar o solo dar forma humanoide?
- ¿Una mano con dedos es realmente necesaria frente a una pinza o extremo intercambiable?
- ¿Qué actuadores finales se usarán y qué par continuo verificable ofrecen?
- ¿Qué masa máxima puede tener cada módulo y el cuerpo completo?
- ¿Qué fijaciones (M3/M4/M5) y qué interfaz quedan normalizadas?
- ¿Se requiere publicar o distribuir piezas derivadas? Eso cambia qué licencias hay que respetar.
- ¿Qué ensayos definirán aceptación: holgura, carga, ciclos, temperatura y deformación?

## 7. Fuentes y nivel de confianza

Consultadas el 10/12/2026. Se priorizaron las guías oficiales para descripción y montaje. Las cifras resumidas por catálogos de terceros no se toman como especificación de diseño.

### Poppy Torso

- [Presentación oficial de Poppy Torso](https://docs.poppy-project.org/en/getting-started/) — la describe como parte superior del Poppy Humanoid con 13 grados de libertad.
- [BOM oficial](https://docs.poppy-project.org/en/assembly-guides/poppy-torso/bom.html) — piezas impresas del pecho, columna y conjunto de doble rotación; lista actuadores y elementos de montaje.
- [Guía de montaje del tronco](https://docs.poppy-project.org/en/assembly-guides/poppy-torso/trunk_assembly) — ejes, motores, cableado y orden de montaje.
- [Guía de montaje de brazos](https://docs.poppy-project.org/en/assembly-guides/poppy-torso/arms_assembly) — nombres/IDs de motores y proceso por subconjuntos.
- [Repositorio oficial](https://github.com/poppy-project/poppy-torso) — archivos STL y licencias del proyecto. La documentación del proyecto indica Creative Commons BY-SA para hardware y GPLv3 para software; el nombre Poppy está protegido y requiere permiso para ciertos usos.

### InMoov

- [Guía oficial de hombros y torso](https://inmoov.fr/shoulder-and-torso/) — recomienda probar el calibrador antes del conjunto y explica el ajuste de tolerancia; sus parámetros se refieren a ese diseño y deben verificarse localmente.
- [Visor oficial de partes](https://inmoov.fr/inmoov-stl-parts-viewer/?bodyparts=Torso) — catálogo visual de piezas.
- La web/descarga asociada al proyecto indica Creative Commons con cláusula no comercial para el hardware. Confirmar versión exacta y atribución en cada archivo descargado antes de publicar o usar comercialmente.

### pib

- [Sitio del proyecto](https://pib.rocks/) — descripción del robot imprimible.
- [Guía oficial de construcción](https://pib.rocks/build/) — lista de impresión e instrucciones de montaje del torso superior.
- [FAQ oficial](https://pib.rocks/faq/) — funciones, componentes y configuración de torso superior.
- [GitHub oficial](https://github.com/pib-rocks) — revisar el repositorio y licencia específicos de cada archivo/modelo: la licencia puede no ser idéntica en todos los repositorios.
- [Guía de montaje de pib#4](https://pib.rocks/wp-content/uploads/2026/01/pib4_building-instructions_Upper-Body.pdf) — referencia de montaje para la versión de instrucciones enlazada; verificar número de revisión antes de usar cotas.

## 8. Conclusión

La referencia que más encaja con la **arquitectura** del Robot Modular 01 es Poppy; la que más enseña sobre **encaje e impresión por partes** es InMoov; y la que abre más ideas para **servicio, electrónica y manos** es pib. Ninguna resuelve automáticamente las cargas ni los actuadores propios.

El siguiente avance sensato es diseñar y medir primero la interfaz y una envolvente pasiva. La articulación del hombro debe quedar condicionada a un recálculo con masas reales, porque el margen de par documentado ya es mínimo. Mantener el torso como un módulo investigado y el P00 como su proyecto separado evita que una inspiración visual se convierta sin decisión en un requisito mecánico.



## 9. Nueva referencia: huesos anatómicos imprimibles

### Fuentes de modelos anatómicos

- [Educational Atlas](https://bonehub.github.io/Educational-Atlas/) — modelos del esqueleto masculino y femenino segmentados hueso por hueso a partir de CT; ofrece STL y STEP/IGES. La ficha declara licencia CC BY 4.0, permite adaptar con atribución y limita su finalidad a educación, no diagnóstico. Es la opción más directa para obtener formas óseas individuales y abrirlas en herramientas de CAD.
- [Dataset Visible Human 3D Models](https://huggingface.co/datasets/hamidalavi/visible-human-3d-models) — datos de los que el atlas publica los modelos; revisar ficha, versión y atribución al descargar.
- [Z-Anatomy](https://github.com/z-anatomy/Models-of-human-anatomy) — atlas editable en Blender basado en modelos anatómicos abiertos, organizado por estructuras y nomenclatura. Útil para inspeccionar relaciones entre columna, costillas, pelvis y extremidades; no asumir que cada malla está preparada para laminado.
- [Registro de Z-Anatomy en Zenodo](https://zenodo.org/records/4953712) — versión publicada del atlas en Blender, licenciada CC BY 4.0.
- [NIH 3D](https://3d.nih.gov/) — catálogo adicional de modelos biomédicos; se puede descargar STL para impresión, pero la licencia depende de cada ficha, así que hay que comprobarla individualmente.

### Qué significa «fiel»

Una malla segmentada de CT conserva más rasgos de una anatomía concreta que un hueso estilizado o modelado para una figura. Aun así, representa un sujeto y una resolución determinados: no es una anatomía universal ni un componente mecánico listo. Las articulaciones no incluyen automáticamente ligamentos, cartílago ni geometría de ejes; algunas mallas necesitarán reparación, orientación, escala y división para impresión. Para este proyecto sirven como referencia morfológica, no como especificación médica ni como prueba de carga.

Para una columna superior de inspiración anatómica, las piezas iniciales de interés serían vértebras cervicales y torácicas, con una selección de costillas, esternón y escápulas solo si ayudan a resolver la envolvente del torso y el paso de cables. No es necesario imprimir todo el esqueleto. La escala, el número de vértebras y los segmentos deben elegirse por la función y el volumen disponible en la A1.

## 10. Candidata: columna vertebral articulada para el robot

### Viabilidad y precedentes

La idea es mecánicamente viable como proyecto experimental. Hay investigaciones de columnas robóticas con unidades vértebra–disco accionadas por cable, y prototipos continuos con discos rígidos impresos y tramos flexibles entre ellos. Una investigación reciente sobre una columna compliant para humanoides describe cinco vértebras impresas en PETG con elementos flexibles de TPU y tendones; sirve como precedente de arquitectura, no como diseño validado para nuestro robot. Véanse [Robotic Vertebral-Disc Unit with Cable-Driven Mechanism](https://pmc.ncbi.nlm.nih.gov/articles/PMC11429531/), [Compliant spine mechanism for humanoid robotics](https://pmc.ncbi.nlm.nih.gov/articles/PMC12749162/) y [Soft Robotic System with Continuum Manipulator](https://www.mdpi.com/2076-0825/13/8/298).

### Concepto inicial recomendado

Prototipar un **segmento corto de 3–5 vértebras**, no una columna humana completa:

- Vértebras impresas rígidas con forma exterior inspirada en los modelos CT; sus cuerpos y apófisis podrían alojar los anclajes, guías y topes.
- Discos intervertebrales flexibles o bisagras elastoméricas reemplazables entre vértebras.
- Cuatro tendones longitudinales alrededor del perímetro, en dos pares antagonistas, con guías integradas. Diferenciar claramente el tendón de flexión adelante/atrás del de inclinación lateral.
- Actuación agrupada en la base para reducir masa en la parte alta; los carretes, reductoras, sensores de posición y retención deben dimensionarse después de conocer las cargas.
- Topes mecánicos que limiten recorrido y eviten que un cable roto deje caer el torso.
- Cable central o ruta dedicada para sensores y energía, con alivio de tensión y holgura en los movimientos. No utilizar un tendón de movimiento como único cable de seguridad.
- Módulos abiertos o desmontables para ajustar tensión y sustituir un disco sin desmontar todo el torso.

Primer objetivo: flexión y extensión moderadas en un banco de prueba. La inclinación lateral sería la segunda función. Dejar la torsión axial, la cabeza motorizada y los brazos montados para fases posteriores: combinarlas al principio aumenta la dificultad de control, el cableado y los momentos sobre los anclajes.

### Compatibilidad con el diseño existente

El diseño de Robot Modular 01 reserva una columna 4040 de 400 mm como ruta estructural y soporte de hombros. Si esa columna permanece rígida, una hilera externa de vértebras decorativas solo se movería localmente y no produciría flexión funcional del torso. Si se quiere que la columna vertebral haga de articulación portante, el 4040 ya no puede atravesar rígidamente el segmento móvil: habría que sustituirlo por una arquitectura articulada o dividir el bastidor en módulos con anclajes y una ruta de carga calculada.

Esto constituye una **variante de arquitectura**, no un cambio ya aprobado. Afectaría a los hombros 2040, su unión en T, el centro de gravedad, la ruta eléctrica y el momento que recibe cada servo. La estimación actual del hombro ya tiene un margen de par casi nulo; no se deben colocar brazos pesados sobre la nueva columna hasta volver a calcular y probar cada caso.

Una solución conservadora para el primer ensayo es una columna articulada autónoma, fijada a un banco y sin sostener los brazos. Mantener el 4040 del robot intacto permite comparar el prototipo articulado como subsistema separado. Si se exige que el torso móvil sostenga brazos, tendrá que probarse como estructura completa con masa simulada, retención secundaria, parada y límites de recorrido.

### Riesgos y preguntas de diseño

- ¿La columna sostiene cabeza, pecho, brazos o solo una carcasa ligera?
- ¿Qué carga vertical y qué momento debe resistir en flexión y en inclinación lateral?
- ¿Qué amplitud, velocidad y rigidez se quieren? La anatomía humana no fija automáticamente el recorrido seguro del robot.
- ¿Debe mantener una postura sin consumir corriente? Eso exige freno, autobloqueo o geometría estable; un tendón flexible no lo garantiza.
- ¿Qué pasa si se afloja, se rompe o se atasca un tendón, o si un servo pierde alimentación?
- ¿Cómo se evita el pellizco entre vértebras y la colisión con cables, costillas o paneles?
- ¿Cómo se medirán ángulo, tensión de cables, temperatura y deformación?
- ¿Qué piezas serán portantes y cuáles solo cubrirán el mecanismo?

No dimensionar cable, servo, disco o recorrido sin especificar masa del torso, brazo de palanca, aceleración, orientación, materiales, geometría del tendón y factor de seguridad. La impresión en PETG/TPU se debe ensayar con probetas y ciclos: los precedentes publicados no validan los parámetros de nuestra A1, filamento o geometría.

### Camino de prototipo

1. Descargar un conjunto pequeño de vértebras del atlas y guardar nombre de fuente, versión, escala y licencia.
2. Inspeccionar en Blender la región seleccionada; decidir qué anatomía se conserva y qué zonas deben engrosarse para alojar guías y fijaciones.
3. Diseñar en OpenSCAD una interfaz mecánica propia alrededor de la forma anatómica, con topes y reemplazo de discos.
4. Imprimir una sola vértebra y un par de discos/casquillos de prueba; medir holgura, capas, deformación y paso de tendones.
5. Montar tres vértebras en un útil sujeto al banco; mover manualmente y probar el retorno sin carga superior.
6. Instalar un único actuador con sensor y límite de corriente; medir recorrido, tensión, repetibilidad y temperatura.
7. Repetir con masa simulada y carga lateral antes de unirlo al cuerpo del robot.
8. Comparar resultados con los requisitos y solo entonces decidir si reemplaza parte de la columna 4040.

### Estado de la idea

**Idea registrada como candidata de investigación; no seleccionada como geometría ni como cambio al diseño canónico.** La ruta más prometedora es una columna corta segmentada con tendones y discos flexibles, basada visualmente en vértebras anatómicas descargables. El reto principal no es imprimir huesos con buena forma: es hacer que el conjunto articulado soporte y controle las cargas de pecho y brazos sin perder estabilidad ni margen de par.

