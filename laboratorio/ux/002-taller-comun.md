# Taller 3D común · incremento de interfaz

03/12/2026. El [Taller 3D](../prototipo-00/taller-3d.html) reúne la placa P00-P editable y la escuadra P00-E V0 de consulta. La sección Diseñar del [laboratorio](../index.html#diseno) enlaza al taller y conserva el editor anterior. Las piezas se seleccionan desde una navegación común con enlace directo, identidad y estado. Cada vista conserva sus controles y archivos originales.

Las dos vistas permanecen abiertas al cambiar de pieza, por lo que la placa mantiene el borrador durante ese cambio. Al intentar salir con cambios pendientes o con una revisión disponible solo en la página, el navegador puede mostrar su confirmación de salida. Conviene guardar o exportar la copia antes de salir. El aviso depende de los mensajes actuales del editor y requiere actualizarse si esos mensajes cambian. Las revisiones P00-P y las del editor anterior mantienen sus claves y formatos.

## Comprobaciones

- En T3 mediante HTTP local, a 1280 × 800 y 320 × 640 CSS px, abrieron ambas vistas y se generaron los dos lienzos 3D. En la escuadra funcionaron los botones superior y acercar.
- Cambiar el ancho de la placa a 131,25 mm, abrir escuadra y volver conservó el valor y el estado de borrador. Enter en el selector abrió escuadra, llevó el foco a su título y Atrás volvió a placa con foco en su título.
- Con la escritura al almacenamiento interceptada, guardar 121,5 mm generó una revisión con esa cota, visible en el historial y conservada al cambiar de pieza. La prueba no escribió en el almacenamiento real. Un evento de salida simulado con cambios pendientes fue cancelado por el aviso.
- A 320 px se detectó desbordamiento de la cuadrícula de placa. Se ajustó su ancho mínimo y la repetición dio 271 px de ancho de documento y 271 px de contenido en el marco.
- Pasaron la comprobación de sintaxis de taller-3d.js y los scripts comprobar-modelo-p00-p.cjs y comprobar-calculos.cjs.

## Límites y continuación

La escuadra ofrece vista, cotas, ficha y descarga de OpenSCAD. Su edición, historial y exportación STL dentro del taller siguen pendientes. El taller de placa continúa en desarrollo según su [estado](../prototipo-00/estado-taller-inicial.md), incluido el fraccionado, las uniones y la verificación independiente del STL. La selección común se amplía añadiendo una pieza y su vista a la navegación, pero cada familia aún mantiene su propio visor y modelo.

Quedan por comprobar el guardado y la restauración reales tras recarga en un perfil de prueba, el diálogo de salida del navegador en una interacción completa, el lector de pantalla, el móvil físico y la apertura mediante file:. Cuando el navegador impida ajustar el tamaño de un marco local, este conserva desplazamiento interno y hay enlaces para abrir cada vista directamente. Las bibliotecas 3D requieren conexión y WebGL. El gesto sobre el lienzo puede interceptar el desplazamiento táctil; verificarlo en un móvil real. No se ha realizado una prueba de usabilidad con David.
