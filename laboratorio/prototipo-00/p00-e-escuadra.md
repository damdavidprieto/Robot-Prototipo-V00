# P00-E V0 · Escuadra interior para placas P00-P

03/12/2026 · Diseño paramétrico experimental para estudiar la unión desmontable a 90° entre dos placas. [Modelo OpenSCAD](p00-e-escuadra.scad). Las dimensiones, fijaciones y orientación son propuestas; no hay ensayo de resistencia, ajuste ni montaje, y no está seleccionada como soporte de la columna.

## Geometría propuesta

Escuadra en L de **40 mm de ancho**, alas exteriores de **40 × 40 mm**, espesor **5 mm** y cuatro taladros pasantes **Ø5,5 mm**, dos en cada ala. Sus centros están separados 20 mm a lo ancho y a 20 mm de la cara interior opuesta. La retícula de 20 mm y el espesor de 5 mm toman como referencia la placa P00-P; la escuadra es una pieza distinta y no modifica las placas guardadas. Los parámetros se pueden cambiar en el archivo.

En coordenadas del modelo, el ancho ocupa X=0…40 mm; el ala horizontal ocupa Y=0…40 y Z=0…5, y el ala vertical ocupa Y=0…5 y Z=0…40. Los agujeros horizontales están en X=10 y 30, Y=25; los verticales en X=10 y 30, Z=25. Esto deja 10 mm desde el centro al borde lateral y 15 mm al extremo de cada ala. El orificio Ø5,5 sigue la referencia de holgura M5 citada en P00-P; no determina la tolerancia real de impresión ni garantiza el ajuste.

## Montaje y compatibilidad

La escuadra se coloca **dentro de la caja**: el suelo contacta con la cara inferior del ala horizontal y la pared con la cara exterior del ala vertical. Las placas necesitan taladros correspondientes; P00-P se abre vacía, así que hay que añadirlos expresamente. La posición se mide desde las caras reales de contacto, no desde un borde arbitrario; comprobar también que el espesor de placa y el encuentro a tope no interfieran. Se necesitan cuatro fijaciones por escuadra; su cantidad total por caja y distribución se definirán con la estructura y el acceso.

La geometría dibujada es de **paso**, no de rosca: una opción de estudio es tornillo M5, arandelas y tuerca accesible al otro lado de cada placa. La longitud, cabeza y referencia comercial están pendientes de espesores reales y acceso. Para tornillo formador de rosca en plástico sería necesario diseñar su receptor y piloto a partir de la ficha y probarlo; la familia candidata de [tornillería P00-P](inventario-p00-p.md) no es una selección M5 ni queda automáticamente validada para esta unión. Evitar salientes de tuercas en el suelo de marcha y asegurar acceso a herramientas y a la batería. No hay avellanado en este modelo.

## Impresión y comprobación

Su envolvente geométrica nominal es **40 × 40 × 40 mm**, dentro del volumen nominal de 256 × 256 × 256 mm de la Bambu Lab A1. Una orientación candidata apoya una cara lateral de 40 × 40 mm sobre la cama; reservar 5 mm por lado XY y revisar adhesión, soportes, calidad de agujeros y orientación de capas en Bambu Studio. La comprobación de volumen no demuestra imprimibilidad ni resistencia. El modelo no incluye refuerzos triangulares: se añaden solo tras estudiar espacio, carga, acceso y orientación.

Antes de usarla en el robot: comprobar las dimensiones exportadas y el laminado; imprimir una probeta con dos fragmentos de placa; medir los agujeros y el ángulo; comprobar apriete, acceso, interferencias y desmontaje; ensayar cargas representativas, incluyendo vibración y esfuerzo perpendicular a las capas. La unión de la columna y cadera necesita su propio dimensionamiento y refuerzo.

**Masa, coste, material, fijaciones exactas, límite de carga y cantidad necesaria:** pendientes de selección y datos. El archivo SCAD es fuente paramétrica de estudio; no se ha generado ni verificado un STL en esta sesión.
