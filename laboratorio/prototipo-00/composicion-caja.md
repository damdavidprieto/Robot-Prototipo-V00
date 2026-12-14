# C00-CAJA · caja modular de estudio

La caja de referencia mide 300 × 250 × 100 mm y tiene 14 módulos de 5 mm de espesor. En el Taller 3D puedes inspeccionar una junta, invertir su lengüeta y canal, dejarla lisa, separar las dos placas o volver al conjunto. Guarda la configuración en el navegador y descarga cada pieza en SCAD o STL.

La planta tiene cuatro módulos de suelo y cuatro de tapa de 150 × 125 mm. Las paredes largas llevan cuatro módulos de 150 × 90 mm y las cortas dos placas enteras de 240 × 90 mm, una por lado. La caja conserva 10 juntas coplanares; las placas laterales no tienen junta central. La A1 ofrece 256 × 256 × 256 mm nominales; la comprobación reserva 5 mm por lado XY y cuenta los salientes de las lengüetas. Revisa la orientación y el perfil real en Bambu Studio.

La vista usa PLA Basic blanco jade (código 10100) como referencia visual para las placas de carcasa; el resaltado de selección es solo un estado de interfaz. El color no cierra el material final ni su validación.

Las doce juntas de placas coplanares parten de PR04 V0.2. La lengüeta apoya nominalmente en el canal, con un saliente de 10 mm y 0,4 mm de holgura lateral total. El piloto propuesto deja 1 mm nominal de fondo en la cara exterior. La opción de escuadras incorpora ocho P00-E. Cuatro unen suelo y paredes, y otras cuatro enlazan las esquinas verticales. Cada ala apoya sobre dos resaltes de 5 mm de altura y Ø12 mm, con piloto ciego de estudio Ø4 mm. Las escuadras se descargan por separado y la tornillería queda por seleccionar. Desde fuera queda visible la costura entre placas.

## Accesos

En la composición puedes seleccionar una placa en el visor o en la lista, aislarla y descargarla por separado. En Accesos rectangulares, elige una cara, pulsa el plano o introduce las coordenadas del centro. Define ancho, alto y radio de esquina, y aplica el acceso. El taller reparte el recorte entre las placas afectadas, conserva sus encajes y avisa si coincide con un encaje o resalte o si dejaría un módulo dividido. El plano resalta la fijación que causa el conflicto. Buscar posición cercana mueve el centro y conserva el ancho, el alto y el radio. Puedes editar o quitar los accesos y guardarlos con la configuración de la caja. Cada abertura se define en una cara. Un acceso que doble una esquina requiere recortes separados.

**Proponer ubicaciones** compara posiciones en la cara elegida. Conserva las cotas del hueco y prioriza el espacio libre respecto a bordes, fijaciones y otros accesos, ponderado por la cercanía al centro indicado. Las opciones muestran cuántos módulos se recortan. Las posiciones se proponen en una cuadrícula y requieren que el usuario aplique la elegida. No dimensionan el hueco para una pieza física sin sus medidas.

**Tapa del acceso** añade una cubierta exterior de 3 mm con solape regulable. Puede dividirse sobre las juntas de la cara o para respetar la referencia de 246 mm de planta útil con 5 mm de margen por lado. Cada tramo puede aislarse y exportarse en SCAD o STL. En el visor puedes ocultar las tapas para inspeccionar los huecos. Son cubiertas de estudio. Las uniones entre tramos, las fijaciones al chasis y su resistencia se deben definir según el acceso.

## Laterales abatibles

**Estado de P00-B02:** la bisagra interior es una propuesta en revisión, no un montaje validado. La variante ensayada desplaza la pared 8 mm hacia el interior, pero la composición actual no aplica ese desplazamiento. Aunque se genera el recorte de ventana, quedan por resolver las interferencias entre las piezas y sus apoyos, la fijación de las hojas y la correspondencia del conjunto con el ensayo. No hay STL B02 verificados. El barrido descrito más abajo corresponde exclusivamente a la versión anterior P00-B01.

### Referencia anterior P00-B01

La variante abatible gira las dos placas de cada pared juntas hacia fuera y hacia abajo, hasta dejar el lateral horizontal a 90°. Sustituye las escuadras fijas por dos bisagras inferiores por lateral. Las hojas se plantean por dentro y el eje se sitúa junto al canto exterior inferior para dejar libre el barrido. El visor muestra las dos hojas P00-B01, su pasador de referencia, el marco fijo superior y los tornillos. El accionamiento de un lateral supone que sus tornillos ya se han retirado.

Puedes elegir uno o dos tornillos exteriores de estudio por lateral. La exportación de las placas incluye sus pasos nominales Ø3,4 mm, la holgura superior de 1 mm y los resaltes con piloto ciego y los rebajes de las bisagras. La placa inferior tiene un rebaje ancho para la horquilla fija. La lateral tiene un paso centrado para la hoja que gira. Los recortes de acceso respetan esas zonas. La hoja fija ([SCAD](p00-b01-hoja-fija.scad), [STL](p00-b01-hoja-fija.stl)) y la hoja móvil ([SCAD](p00-b01-hoja-movil.scad), [STL](p00-b01-hoja-movil.stl)) son piezas independientes para un pasador nominal de Ø3 mm. Las mallas STL están cerradas. Se comprobó el barrido geométrico de las hojas y dos fragmentos de placa de 0° a 90° en pasos de 5°. El marco y sus receptores requieren definir las fijaciones. La unión de las hojas se debe probar con la varilla, la tornillería y las piezas impresas. Antes de fabricar el conjunto hay que comprobar las cargas, el acceso a la herramienta, la unión entre módulos y el barrido con la tapa y los componentes reales montados.

Para reutilizar una placa P00-P de 5 mm, entra en **Preparar placa para bisagra** y elige hoja fija o móvil y su centro en cada borde necesario. La versión de bisagra es común a los bordes de la placa. Los centros se miden desde X=0 en el borde inferior, Y=0 en el derecho, X máximo en el superior y Y máximo en el izquierdo. Usa una referencia común para alinear los centros de la pareja. Las revisiones anteriores conservan su montaje en Y=0; las nuevas guardan los bordes configurados.

## Validación pendiente

- Probar la PR04 V0.2 en dos fragmentos y medir enrase, inserción, longitud de tornillo, acceso y material útil de rosca. Ensayar también el apoyo y apriete de P00-E en una esquina.
- Definir el cierre de la tapa superior de la caja y comprobar la distribución de escuadras según cargas. La vista coloca la tapa sobre las paredes.
- Situar batería, motores y cunas, ruedas, columna y cableado con sus dimensiones reales. Medir y ubicar los accesos definitivos con los componentes reales. Verificar interferencias, rigidez y estabilidad.
- La herramienta general de división sigue siendo un estudio de cortes. El despiece con encajes integrado en esta propuesta corresponde a la caja.
