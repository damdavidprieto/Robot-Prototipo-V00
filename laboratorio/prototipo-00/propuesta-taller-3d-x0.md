# P00-P y el Taller 3D

> **Actualización 07/12/2026:** esta propuesta original tomaba la A1 mini como referencia. El objetivo actual es Bambu Lab A1, con volumen nominal 256 × 256 × 256 mm y una reserva de trabajo de 5 mm por lado XY; usa 246 × 246 mm para piezas planas y confirma orientaciones en Bambu Studio.

## Decisión acordada con David

- **P00-P · Placa de montaje del Prototipo 00** es el nombre de la primera pieza. Sustituye el identificador provisional X0 de la propuesta original.
- **Un solo diseño paramétrico:** la geometría de los taladros se configura en P00-P. Se sustituye la división anterior entre una versión lisa y otra perforada. El historial de revisiones sigue siendo independiente de la configuración de los taladros.
- Las dimensiones se editan en los tres ejes: **X = ancho, Y = fondo y Z = espesor**, en milímetros.
- **Exportación para impresión:** se debe poder abrir en Bambu Studio la geometría que muestra el editor, con las dimensiones correctas, para prepararla para la Bambu Lab A1. Se propone STL como primera salida.
- **Taladros parametrizables:** se pueden añadir y quitar individualmente, incluyendo cero para una placa lisa. Cada taladro tiene su diámetro y su posición X e Y.
- **Colocación de taladros:** se puede pulsar sobre la placa para añadir uno y ajustar después su posición X/Y y diámetro mediante campos numéricos. Debe existir una forma de añadirlos y editarlos con teclado y sin depender del visor 3D.
- **Cámara:** abrir en vista 3D inclinada, con vistas superior, frontal y lateral. Reutilizar la interacción del visor original del robot: arrastrar con el ratón para girar la vista y usar la rueda para acercar o alejar. Añadir una casilla «Rotar continuamente», desactivada al abrir, y mantener controles visibles para acercar, alejar y restablecer la vista. Distinguir la pulsación para añadir un taladro de un arrastre de cámara.
- **Cotas visibles:** ancho, fondo y espesor se muestran sobre la pieza al abrir, con un control para ocultarlos y volver a mostrarlos.
- **Peso y resistencia:** ofrecer estimaciones de masa y resistencia, con hipótesis, unidades y condiciones de cálculo visibles. La masa requiere geometría, material y parámetros de impresión; hasta contar con ellos, mostrarla pendiente o proporcionar un rango con supuestos explícitos. Las estimaciones de resistencia necesitan una carga, apoyos, orientación de impresión y propiedades aplicables. Identificar también los límites de las uniones y evitar presentar el cálculo como una carga admitida o ensayo físico. Usar datos del laminador y ensayos cuando estén disponibles.
- **Primer caso de carga:** placa apoyada en sus bordes con un peso introducido por el usuario en el centro. Concretar el modelo de apoyos y las propiedades necesarias antes de calcular, mostrar la deformación y esfuerzos estimados cuando los datos lo permitan, y mantener explícitos los límites del modelo, especialmente para placas fraccionadas y uniones impresas.
- **Material opcional durante el diseño:** se puede dejar sin seleccionar y elegir al preparar la impresión. Mostrar como pendientes las estimaciones que dependen del material. La comprobación de tolerancias, agujero piloto, unión y resistencia se realizará para el filamento y el proceso seleccionados.
- **Material para simulación:** permitir seleccionar un material hipotético para estimar masa y comportamiento mecánico sin fijar el material definitivo de impresión. Identificar claramente el material y las propiedades asumidas, y conservar como pendientes las comprobaciones para el filamento, orientación y proceso definitivos.
- **Peso y coste de filamento:** mostrar la masa estimada en gramos y el coste aproximado de filamento cuando haya material, precio y parámetros suficientes. Indicar las hipótesis de impresión y permitir sustituir la estimación por los datos del laminador. Mantener el coste pendiente si falta el precio.
- **Guardado de versiones:** los cambios se mantienen como borrador hasta pulsar «Guardar versión». El guardado crea una nueva revisión conservando las anteriores; la vista distingue los cambios pendientes de una revisión guardada.
- **Nombre de versiones:** numeración automática visible P00-P V1, V2, V3… y nota opcional por versión. Esta convención sustituye para P00-P la propuesta anterior X0-R01.
- **Recuperar versiones:** cualquier versión guardada se puede abrir para consultar y usar como base de un borrador. Al guardar ese borrador se crea otra versión; se conservan todas las anteriores. Si hay cambios sin guardar, pedir al usuario que los resuelva antes de sustituir el borrador.
- **Almacenamiento:** guardar diseños y versiones en el navegador y ofrecer exportación de una copia completa. Permitir importar y recuperar esa copia sin sobrescribir versiones existentes silenciosamente. Si el almacenamiento falla, informar y conservar el borrador disponible para exportación.
- **Entrada al taller:** abrir una placa nueva sin taladros ni machihembrados, con un botón visible para abrir los diseños guardados. Los tres presets estarán disponibles con un clic.
- **Preparar para impresión:** botón que comprueba la geometría y la envolvente de cada módulo frente al volumen A1 de 256 × 256 × 256 mm, avisa de conflictos o datos pendientes y descarga un STL por módulo. Reservar 5 mm por lado XY. Confirmar orientación, márgenes y laminado en Bambu Studio.
- **Cama de la A1 y fraccionado:** comprobar la envolvente orientada de cada módulo frente a 256 × 256 mm nominales de cama, contando salientes del machihembrado y el margen del perfil de laminado. La zona de referencia con 5 mm por lado es 246 × 246 mm. Si la pieza completa no cabe con una orientación candidata, el editor debe permitir fraccionarla en módulos con machihembrado compatible. Mostrar el conjunto y sus módulos por separado, y exportar un modelo de impresión por módulo. Validar que el fraccionado no corta un taladro ni invade el espacio necesario alrededor de este. El ajuste y la resistencia de la unión requieren comprobación.
- **Cierre desmontable:** fijar los módulos con un tornillo comercial de cabeza avellanada que forme su propia rosca en un agujero piloto de la pieza impresa. Dimensionar agujero piloto, asiento y longitud de acoplamiento según la referencia elegida, material y probeta impresa. La cabeza queda enrasada o ligeramente por debajo de la cara útil. El tornillo debe pertenecer a un estándar o a una familia comercial documentada, con disponibilidad comprobable. La medida y referencia exactas quedan por seleccionar. Comprobar en una probeta el espesor restante, acceso, enrase, apriete, resistencia del alojamiento y desgaste al desmontar.
- **Inventario de elementos no impresos:** la sesión de diseño mantiene una lista por revisión con función, cantidad, referencia comercial, norma o ficha, dimensiones, alternativas y proveedores, disponibilidad y coste fechado. Registrar por separado candidatos, selección y comprobación física. La primera referencia a buscar es el tornillo avellanado formador de rosca para plástico. Supervisión revisa la evidencia de ajuste y montaje antes de cerrar la selección.
- **Frecuencia de desmontaje baja:** se prevé separar módulos ocasionalmente, por ejemplo para sustituir uno. La probeta debe comprobar que la rosca conserva su sujeción después de desmontar y volver a montar. El número de ciclos de ensayo queda por definir.
- **Colocación de los cortes:** el Taller 3D propone el fraccionado para la A1 y permite mover los cortes. Tras cada ajuste se comprueba de nuevo que los módulos caben contando la unión y el margen, y que los cortes respetan los taladros. Mostrar qué módulo o corte requiere corrección si el ajuste deja de ser válido.
- **Propuesta automática de cortes:** cuando la placa supere la envolvente disponible de impresión, generar y mostrar automáticamente una propuesta de división. El usuario puede ajustar los cortes y revisar las uniones antes de exportar. Si no se encuentra una división válida que respete las restricciones, mostrar el conflicto y mantener la exportación pendiente de corrección.
- **Vistas de módulos:** ofrecer «Placa montada» y «Piezas separadas» para revisar el encaje y cada módulo previsto para impresión. Identificar los módulos en ambas vistas y mantener la correspondencia con los archivos exportados.
- **Geometría inicial de unión:** lengüeta recta y ranura compatible para alinear los módulos; los tornillos los mantienen unidos. Las dimensiones y la holgura de encaje se determinarán con la geometría y una probeta impresa.
- **Uniones por lado:** cada uno de los cuatro lados se configura de forma independiente como **sin unión**, **lengüeta** o **ranura**. Al abrir el diseño inicial no hay machihembrados. Los tres presets conservan sus tamaños y condiciones previstas; el máximo A1 tiene en cuenta el saliente de unión usado para calcularlo. La selección de un preset debe mostrar claramente sus uniones y permitir modificarlas. Cualquier división automática o manual de una placa crea las uniones necesarias entre sus módulos, que se muestran para revisión.
- **Tornillos de unión:** al activar una lengüeta o ranura, el Taller 3D propone automáticamente posiciones para los tornillos y permite ajustarlas. Debe señalar conflictos con taladros, bordes y otras uniones. La selección del tornillo y las dimensiones del alojamiento siguen sujetas a ficha y probeta.
- **Detalle de tornillería comercial:** indicar cantidad por unión y total de la versión, referencia exacta o estado candidato, fabricante, geometría, medidas, material, huella de herramienta, documentación y enlaces de adquisición con precio, moneda, impuestos, portes, cantidad de compra, disponibilidad y fecha cuando estén verificados. El coste total es pendiente si faltan datos; distinguir la cantidad usada del paquete comprado. Mostrar el modelo real de la variante seleccionada cuando exista una fuente fiable y licencia apta; etiquetar como aproximado cualquier modelo alternativo. La búsqueda y las comprobaciones físicas se registran en el inventario.
- **Visualización de tornillos:** mostrar los tornillos por defecto al activar una unión y ofrecer un control para ocultarlos y volver a mostrarlos en la placa y en las vistas de montaje y despiece. Mantener identificada la referencia y el estado del modelo mostrado.
- **Cuándo fraccionar:** si la placa cabe en plano se presenta entera por defecto. El fraccionado manual sigue disponible para ensayar una unión o preparar módulos reemplazables.

### Tamaños predefinidos propuestos por supervisión

Se proponen tres opciones seleccionables para el mismo diseño paramétrico. Cargar una opción rellena las cotas iniciales y deja que David las edite. El «máximo A1» se calcula por módulo; una placa ensamblada puede ocupar más que la cama.

| Opción | Cuerpo útil X × Y × Z | Criterio |
|---|---|---|
| Máximo A1 | Calculado para cada orientación. Ejemplo: 238 × 246 mm en planta con 5 mm de margen a cada lado y 8 mm de saliente de lengüeta total en X. | Restar de cada eje nominal de 256 mm ambos márgenes y la suma de salientes de ese eje. Espesor editable y sujeto a validación de la unión. Confirmar huella y zonas disponibles en Bambu Studio. |
| Modular recomendado | 120 × 80 × 5 mm. | Primera placa candidata en una pieza. Retícula interna de 20 mm. El espesor es de exploración, pendiente de comprobar para una unión avellanada. |
| Modular amplio | 160 × 120 × 5 mm. | Misma retícula, con 40 mm más por eje para ensayar un montaje más amplio. Los 5 mm tienen el mismo alcance de exploración. |

Para la primera placa, supervisión propone cuatro taladros pasantes Ø5,5 mm sobre un rectángulo centrado de 80 × 40 mm, a 20 mm de los bordes. Ø5,5 mm es una referencia de holgura normal para tornillería M5 según ISO 273; la retícula de 20 mm es una convención de P00-P. La compatibilidad con accesorios comerciales B6 se comprobará con la referencia concreta. Los tornillos formadores de rosca de la unión tienen su propio agujero piloto. Sus dimensiones, avellanado y agarre quedan pendientes de la ficha y la probeta. [Inventario de elementos no impresos](inventario-p00-p.md).

**Decisión de partida de David:** P00-P se abre vacía, sin taladros. Los tres tamaños predefinidos están accesibles con un clic y sus cotas permanecen editables. El tamaño modular recomendado de 120 × 80 × 5 mm es el valor inicial propuesto. La retícula de 20 mm es una convención del proyecto inspirada en los perfiles comerciales de la serie 20; no se presenta la placa completa como norma de mercado ni se da por comprobado el encaje con una referencia concreta. El patrón de cuatro taladros es una sugerencia opcional, sin activar al abrir. El espesor y los ajustes de la unión siguen pendientes de ficha y probeta.

El resto del documento conserva la propuesta inicial para revisarla decisión a decisión. Si aparece X0 o un patrón concreto de taladros, debe leerse como referencia del borrador anterior.

03/12/2026 · Borrador para revisar. La figura, las cotas y la función de X0 son propuestas. Su interfaz de montaje se definirá cuando sepamos qué pieza debe sujetar y sobre qué superficie se fijará.

## Alcance e identidad

El primer entregable del **Prototipo 0** es una sola pieza editable. Propuesta: **X0 · Placa de montaje**, una placa plana con cuatro taladros pasantes, inicialmente simétricos. Permite poner a prueba todo el recorrido de diseño con una geometría que el laboratorio ya sabe parametrizar. El montaje final, la carga y los materiales siguen abiertos. Si la primera necesidad es ajustar insertos y tornillos, **X0 · Probeta de fijación** sería una alternativa con un propósito de ensayo más preciso. **X0 · Soporte de motor** requeriría escoger y medir antes el motor.

| Qué se nombra | Propuesta | Alternativa |
|---|---|---|
| Proyecto visible | Prototipo 0 | Conservar «Prototipo 00» en títulos ya publicados dentro del repositorio como denominación previa. |
| Vista de trabajo | Taller 3D | Editor 3D si se prefiere un nombre que describe la acción. |
| Pieza | X0 · Placa de montaje | Pieza X0 mientras se decide su función. El identificador X0 permanece. |
| Revisión y archivos | X0-R01, X0-R02. Archivos con prefijo `P00-X0-R01`. | Mantener P00 como código interno ya propuesto para el proyecto. El prefijo identifica prototipo, pieza y revisión. |

«Rueda V00» identifica el conjunto histórico. En la cabecera se lee **Prototipo 0 / X0 · Placa de montaje / Borrador basado en R01** o **R01 guardada**, según el estado. Antes del primer guardado aparece «Borrador inicial».

## Requisito de la vista

**David debe poder abrir X0, saber qué revisión está viendo, cambiar una cota en milímetros, comprobar su efecto en el modelo, guardar una revisión nueva y volver a una anterior sin perder trabajo.** También debe poder abrir su ficha y descargar la geometría de esa misma revisión.

| Área | Comportamiento requerido para X0 |
|---|---|
| Primera vista | Pieza centrada y completa en perspectiva. Identidad, estado, visor, cotas principales y «Guardar versión» a la vista. En escritorio, visor y panel de trabajo juntos. En móvil, una columna con controles junto al visor y desplazamiento normal de la página. |
| Explorar | Botones de 3D, vista superior, frontal y lateral, acercar, alejar, centrar y activar cotas. Giro con puntero o táctil. Vistas y zoom utilizables con teclado y foco visible. Si falla el 3D, quedan disponibles un croquis 2D acotado y la ficha. |
| Editar | Ancho, fondo, espesor, diámetro de taladros y distancias entre centros. Mostrar las unidades junto al campo. Indicar el error junto al valor y conservar el último modelo válido, rotulado, si un taladro sale de la placa o se solapa. Mostrar un aviso de encaje A1 sin confundirlo con aprobación de impresión. |
| Medir | Consultar ancho, fondo, espesor, diámetro y distancias entre centros seleccionando referencias por nombre. Mostrar los extremos de la medida en el croquis o el 3D. Aplazar medición entre puntos arbitrarios y edición por arrastre. |
| Ficha | Función, estado, revisión, unidades, geometría, origen y caras de referencia. Interfaz de montaje, componente compañero, fijación, acceso de herramienta y tolerancia de encaje cuando se conozcan. Material, orientación, masa, duración y coste de impresión con fuente y estado. Desde la ficha se vuelve a la misma revisión. |
| Inventario | Una referencia interna X0 con enlace al archivo y a su revisión. Distinguir cantidad prevista, existencia en taller y posibles orígenes. Cada origen, cuando exista, lleva proveedor, referencia, precio y fecha, o identificación del proceso de fabricación. Los campos sin evidencia dicen «Pendiente». |
| Revisiones | El borrador se distingue de lo guardado. Guardar crea R01, R02, etc., con fecha y nota breve opcional. Abrir una revisión previa como borrador conserva las otras y pide resolver cambios pendientes. Confirmar guardado solo tras persistir; ante un fallo, mantener el borrador y ofrecer copia. |
| Archivo | Una revisión de parámetros en mm es la fuente común. El 3D, el croquis, la ficha y los modelos se derivan de ella. Exportar JSON para copia y recuperación, OpenSCAD para CAD y un modelo preparado para abrir en el laminador. Comprobar sus dimensiones en Bambu Studio y validar la importación de copias sin sobrescribir revisiones. |

**Datos iniciales de demostración**, tomados del editor existente: 100 × 80 × 5 mm, cuatro taladros Ø5 mm y distancias entre centros de 70 × 50 mm. Son valores de trabajo para probar la vista. Un Ø5 dibujado no acredita holgura para un tornillo M5. La compatibilidad con la A1 se declara primero como encaje geométrico con la reserva XY y, cuando se compruebe el archivo en el perfil real con orientación, soportes y márgenes, como resultado de laminado. Masa, coste, ajuste y resistencia se registrarán con el grado de evidencia que corresponda.

## Plan de ejecución

1. **Definir X0.** Acordar qué debe sujetar y si la primera revisión es una placa funcional o una muestra de montaje. Levantar las medidas de interfaz y documentar las incógnitas. El equipo puede usar la muestra geométrica para el trabajo digital mientras esa función se decide.
2. **Unificar los datos.** Reutilizar la lógica de placa, validación e historial del editor actual. Crear una estructura de datos con ID, revisión, unidades, parámetros, estado y procedencia. Vincular X0 a una ficha y una entrada de inventario. Verificar que cambiar una cota modifica de forma coherente todos los resultados.
3. **Construir el Taller 3D.** Integrar visor, croquis y cotas de X0 en el laboratorio existente. Implementar vistas, zoom, medida por referencias, edición y mensajes de error. Priorizar elementos visibles y etiquetas claras. Comprobar escritorio, 320 px, teclado y ausencia de 3D.
4. **Cerrar el flujo de revisiones.** Guardar dos revisiones, recuperar la primera como borrador sin modificar la segunda, probar fallo de guardado y restauración desde JSON. Abrir OpenSCAD en una herramienta independiente y comprobar unidades y cotas. Probar conflictos de revisión si se abre el editor en dos pestañas.
5. **Revisar el resultado.** David realiza el recorrido sin instrucciones previas. Diseño comprueba coherencia de las salidas. Supervisión contrasta medidas e interfaces. UX observa dónde duda David y ajusta etiquetas y recorrido. Si se propone fabricar, registrar laminado y después una probeta de ajuste cuando corresponda.

## Prueba de aceptación

Abrir X0 y reconocer su revisión. Cambiar el ancho de 100 a 110 mm y comprobar ese valor en la vista, el croquis, la ficha y el CAD; introducir una cota incompatible y corregirla. Guardar R02, volver a R01, comprobar que muestra 100 mm y que R02 conserva los 110 mm. Reabrir la copia JSON en un perfil que no tenga ese historial y verificar ambas revisiones. Completar las operaciones principales por teclado y en móvil, y consultar cotas sin WebGL. El primer hito acredita un flujo digital reproducible para una pieza. La fabricación y la resistencia requieren sus propias comprobaciones.

Aplazado: ensamblaje completo, catálogo paramétrico de múltiples familias, comparación visual de revisiones, simulación estructural y selección de motor o batería para el vehículo.

## Aportaciones y referencias

- Diseño propone una placa como primera pieza y una fuente paramétrica común. [Diseñar el robot](t3-thread://v2/90616a29-a24e-4ecc-bef7-b8f478e2c361/mcp:launch:58eb5ba4a29e748c77412c9e0468bf484b852a16437b916de1ecaa7e71f00364)
- Supervisión pide referencias de interfaz, coherencia medible y verificación independiente del CAD. [Revisar el robot](t3-thread://v2/90616a29-a24e-4ecc-bef7-b8f478e2c361/mcp:launch:2c306b701c8d494f3d743415e46ad867eb328e5e315e37db8acf7fef3ac8e2ff)
- UX propone los controles visibles, el flujo editar, comprobar y guardar y la recuperación de errores. [Mejorar la interfaz](t3-thread://v2/90616a29-a24e-4ecc-bef7-b8f478e2c361/mcp:launch:3dd2b691ea3b1172019a7bd60999a8261c99392cc9840ab13c847fc30de760be)

Punto de partida: [editor de placas](../versiones-piezas.js), [dirección UX](../ux/001-direccion-ux.md) y [base de diseño del prototipo](README.md).
