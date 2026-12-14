# Unión de placa con refuerzo interior · variante geométrica

Fecha: 10 de diciembre de 2026. Encargo: espesor general independiente y un saliente mínimo de 13 mm desde la cara interior de la placa.

## Regla aplicada en P00-P

Cara exterior local Z=0. Altura total de la zona de encaje H=espesor de placa + 13 mm, cuando se activa refuerzoInteriorEncajes. Para placas de 3, 5 y 16 mm, las alturas totales son 16, 18 y 29 mm, respectivamente; el saliente desde la cara interior es siempre 13 mm. Sin encajes no se genera refuerzo. El editor permite dimensiones positivas, pero eso no declara imprimible o resistente una placa de cualquier espesor.

La variante se selecciona con «Engrosar los enganches hacia el interior…» en Encajes en los bordes. Está activada para borradores nuevos. Las revisiones anteriores sin la propiedad conservan el perfil previo al cargarlas; el usuario puede activar la nueva variante en un borrador y guardar una nueva revisión. No se modificó localStorage ni ningún JSON guardado.

## Geometría

Cada encaje tiene un apoyo interior que penetra 14 mm en el cuerpo de la placa y deja 3 mm laterales alrededor del ancho de su perfil. Son dimensiones iniciales de estudio. El encaje reparte H en dos mitades: la lengüeta ocupa la superior y el receptor apoya en la inferior. El apoyo conecta la lengüeta elevada con la placa fina. Los refuerzos de distintas juntas se unen geométricamente donde coinciden.

La separación máxima entre centros se puede ajustar entre 25 y 3000 mm; si falta en una revisión se conserva el valor histórico de 100 mm. Los encajes se reparten simétricamente y su separación real puede ser menor. El editor rechaza repartos que hagan tocarse encajes, refuerzos o canales de esquinas.

En la variante con fijación M3 se usan las mismas secciones en el visor y en SCAD/STL. La envolvente de impresión incluye la altura real del refuerzo y de los demás resaltes. Los taladros y resaltes que invaden su reserva se rechazan; los recortes próximos se rechazan conservadoramente mediante sus envolventes. Los taladros normales, avellanados y roscas impresas siguen pasando solo por el espesor general de placa fuera del refuerzo.

Al imprimir con la cara exterior sobre la cama, las lengüetas del visor y del STL del taller quedan en voladizo y pueden necesitar soportes. El aviso de ajuste compara la envolvente completa con la A1 y la reserva XY seleccionada, en posición alineada o a 45°; confirma la orientación y los soportes en Bambu Studio. El OpenSCAD canónico sin la fijación vertical M3 tiene una geometría distinta y debe revisarse por separado.

Los 13 mm se miden desde la cara interior de la placa. Esta cota no define la longitud de rosca del futuro cierre.

## Fijación vertical M3

Los borradores nuevos activan `fijacionVerticalEncajes`: cada lengüeta tiene un paso vertical Ø3,4 mm y cada canal, un piloto ciego Ø2,5 mm para roscar M3 con herramienta. El piloto deja 1 mm de fondo desde la cara exterior. No se modelan la rosca ni el alojamiento de la cabeza: hay que seleccionar una longitud de tornillo que no alcance el fondo y comprobar el acceso, la resistencia y el ajuste con el material real.

Las revisiones anteriores que no incluyen esa propiedad conservan la geometría sin estos agujeros; se pueden activar en el borrador sin modificar la revisión guardada. La variante sin refuerzo conserva su fijación vertical anterior.

## Cierre lateral pendiente

La geometría no incorpora taladro lateral ni rosca para un prisionero. Un cierre lateral necesitaría definir entrada de herramienta, apoyo de punta, longitud roscada, retención contra levantamiento, tolerancias y secuencia de montaje. Un prisionero no sustituye automáticamente la función de apriete de un tornillo con cabeza.

También faltan transiciones/radios y ensayos de flexión del arranque del refuerzo, desgaste y material real. No se ha fabricado ni validado resistencia. El contacto nominal entre ambas mitades no incluye todavía una holgura vertical calibrada.

## Alcance e integración

Cambio en el editor de placa P00-P y su núcleo compartido. Las composiciones de caja y las revisiones históricas, que no solicitan esta variante, conservan su geometría: antes de activarla en la caja deben revisarse interferencias con bastidor, tapas, bisagras y accesos. La nueva propiedad se guarda y exporta con los parámetros de P00-P.

Archivos: refuerzo-encajes-p00.js, uniones-p00-p.js, taller-p00-p.js, taller-p00-p.html y comprobar-refuerzo-encajes.cjs. Copias de los tres archivos preexistentes editados en tmp/antes-refuerzo-interior-20261210-153647. Sin commit ni publicación.

## Verificación

comprobar-refuerzo-encajes.cjs, con Three.js r128: 53 mallas cerradas, lados/tipos y espesores 1, 3, 5, 8, 12 y 16 mm; varios encajes a la vez; taladro, rosca impresa, avellanado y resalte; caras exteriores Z=0, altura correcta y compatibilidad histórica. Doce volúmenes se contrastan con cálculo analítico independiente. Se verifica rechazo de conflictos con el refuerzo. Comprobar-division y comprobar-encaje históricos también pasan.

El comprobador acepta la ruta de Three.js como primer argumento o mediante THREE_CJS; en este equipo se usó la copia r128 de TEMP/p00-three-r128.cjs. La exportación comprueba degeneración, cierre y orientación de aristas; no demuestra ausencia de todas las autointersecciones ni resistencia.

Sin verificar: aspecto real en navegador, render con OpenSCAD, Bambu Studio, laminado e impresión. El control de navegador de este chat venía fallando al crear el entorno de seguridad de Windows.

## Revisión de cota posterior

La regla de 13 mm añadidos a la cara interior sustituye la anterior de 12 mm totales. Se revisó estáticamente su propagación a malla, SCAD y envolvente A1. No se añadieron ni ejecutaron pruebas en esta revisión; los resultados históricos del apartado anterior corresponden a la cota anterior y no validan la geometría nueva.
