# Taller 3D · Subbarra de Diseño

12/12/2026. **Cambio funcional. Prevalece el Taller actual.** Las imágenes orientan la ubicación y el recorrido. Reutiliza los componentes, estilos y paneles existentes. Las cotas, iconos, revisiones y detalles de composición de las maquetas son ilustrativos.

Añade una barra horizontal secundaria de menor altura debajo de la principal. Deja su contenido vacío en Composiciones, Prototipos, Pruebas, Inventario y Fabricación. En Diseño coloca Piezas y Editor a la izquierda.

| Acceso | Origen y destino | Motivo |
|---|---|---|
| Piezas | Nuevo acceso en la subbarra. Abre el catálogo del lateral actual con su buscador y filtro por nivel. Conserva los destinos de los demás recursos. | Separa la búsqueda de la edición. Al elegir una pieza, abre Editor. |
| Editor | Nuevo acceso en la subbarra. Recupera la última pieza seleccionada y su visor. Mantén los enlaces directos y la llegada a P00-P desde Nuevo proyecto → Pieza independiente → Continuar. | Permite volver a trabajar sobre la pieza sin seleccionarla de nuevo. |
| Guardar versión | Pasa del editor interno de P00-P al extremo derecho de la subbarra. Visible solo en Editor si el modelo admite guardado. Reutiliza la nota opcional, validaciones, confirmación e historial. Deja una sola acción visible. | Permite guardar desde cualquier punto de la edición. |

Mantén Comparar con comerciales, Material y exportación y Ampliar visor en la cabecera de la pieza. Dimensiones, taladros, encajes y revisiones siguen junto al visor.

Comprueba en el preview los filtros, el retorno al editor con selección y borrador conservados, la navegación con teclado en ancho estrecho y, en un perfil de prueba, que guardar con nota genera una sola revisión.

## Maquetas

![Diseño en la vista Piezas](01-piezas.png)

![Diseño en la vista Editor con Guardar versión](02-editor.png)

## Estado de la implementación (12/12/2026)

Implementado en `prototipo-00/taller-3d.{html,css,js}` y `taller-p00-p.{js,html}`, `taller-visual.css`.

| Acceso | Qué se hizo |
|---|---|
| Piezas (`#piezas`) | Vista nueva con el catálogo de Diseño (grupos Piezas, Componentes y Antecedentes), su buscador y el filtro por nivel, que salieron del lateral. Incluye el acceso a «Dimensiones y materiales». Elegir una pieza abre su vista en Editor. |
| Editor | Enlace a la última pieza de Diseño abierta (por defecto la placa). Los enlaces directos `#placa`, `#liston`, etc. siguen igual, y Nuevo proyecto → Pieza independiente → Continuar abre `#placa`. |
| Guardar versión | Pasó al extremo derecho de la subbarra, con la nota opcional a su izquierda. Se muestra solo en Editor y solo si la vista de la pieza expone `guardarVersion` (hoy, la placa P00-P). Usa el envío del formulario de P00-P: mismas validaciones, historial y mensaje. Dentro del editor integrado se ocultaron el botón y la nota; queda el mensaje de resultado. |
| Comparar con comerciales, Material y exportación, Ampliar visor | Sin cambios, en la cabecera de la pieza. |

Composiciones y probetas mantienen el lateral (ahora solo con las composiciones y «Información técnica»). Fuera de Diseño, la subbarra queda vacía.

Límites: solo la placa admite guardar; listón y escuadra no. En ancho estrecho (≤ 760 px) la subbarra se desplaza con la página para no restar alto al visor, así que Guardar versión no queda fija en pantalla. La subbarra está vacía y ocupa altura fuera de Diseño. Pendiente: móvil real, lector de pantalla y revisión visual con capturas.

## Actualización: guardado en archivos del repositorio

«Guardar versión» ya no guarda en `localStorage`: escribe un JSON nuevo en `laboratorio/prototipo-00/revisiones/placa-p00-p/` mediante el servicio local. El resultado (ruta o motivo del fallo) aparece en un aviso bajo la subbarra. Detalles, formato y límites en [`prototipo-00/README-revisiones.md`](../../../prototipo-00/README-revisiones.md).

## Actualización: cabecera del editor de la placa

«Material y exportación» pasa a llamarse **Preparar fabricación** (el panel muestra la pieza abierta, «Placa de montaje», y los enlaces de Fabricación abren el mismo panel). «Abrir en pestaña ↗» pasa a **Abrir editor en otra pestaña ↗** en las piezas editables, como enlace secundario al final de las acciones. **Ampliar visor** ya no aparece en las piezas de Diseño, donde no hay lista lateral que ocultar; se conserva en Composiciones y Probetas. Los controles de cámara y de tamaño del visor pertenecen al editor integrado y no cambian.

## Actualización: textos de cabecera y estado del borrador

- Se retiran «Modelo editable: cambia sus parámetros…» y «El borrador se mantiene al cambiar de pieza…». El significado de cada nivel pasa a una ayuda «?» junto al indicador (ratón, foco de teclado o pulsación; Escape la cierra; el texto queda como descripción para lectores). Siguen visibles bajo el título las limitaciones de «Estudio» («No es una pieza lista para fabricar») y «Anterior», y los detalles propios de cada pieza.
- El estado del borrador está siempre visible en la subbarra, junto a «Guardar versión»: sin cambios · cambios sin guardar (con «Exportar copia JSON») · guardando · versión guardada con su ruta · fallo del servicio con el borrador conservado.
- Los avisos al sustituir un borrador con cambios (revisión, preset, copia JSON) explican que se pierde salvo guardar una versión o exportar una copia. El aviso del navegador al salir de la página es el estándar y no admite texto propio.

## Actualización: visor de la placa

Se retira la línea superior del visor («Vista de la placa» · «Arrastra para girar · rueda para acercar»); el visor conserva su nombre accesible. Junto a los controles de cámara hay un botón **ⓘ** que abre una ayuda breve (girar, acercar y alejar, mover la vista, controles de cámara y teclado). Se cierra con Escape, al pulsar fuera o al volver a pulsar el botón, y devuelve el foco al botón. En ancho estrecho se abre hacia abajo si no hay espacio sobre los controles.

## Actualización: agujeros de la placa

«Colocar agujero en la placa» usa el panel **Agujero nuevo** (tipo y medida) tanto al pulsar la placa como con el botón «Añadir agujero». Cada fila permite editar tipo, medida y diámetro. Tipos: agujero liso (Ø de paso; M2–M6 con paso medio ISO 273: 2,4 · 2,9 · 3,4 · 4,5 · 5,5 · 6,6 mm, y habituales 3, 4, 5, 6, 8, 10 mm), agujero para roscar con herramienta (Ø de broca de roscado: 1,6 · 2,05 · 2,5 · 3,3 · 4,2 · 5 mm) y rosca impresa **experimental** (Ø nominal M2–M6 con su paso 0,4 · 0,45 · 0,5 · 0,7 · 0,8 · 1 mm; núcleo = Ø nominal − 1,0825 × paso; hueco libre = Ø nominal + 2 × holgura radial, 0,15 mm por defecto). Son valores orientativos, sin validación en impresión. Los diseños guardados no cambian de formato: la medida mostrada se deduce de tipo, diámetro y paso.

## Actualización: índice, rejilla e impresora y cabecera en una línea

- Índice del editor: «Ir a sección» con Dimensiones, Agujeros, Encajes de borde, Revisiones y copias y Estudio de división (abre las secciones plegadas). Se retiran «Guardar versión» (subbarra) y «Preparar fabricación» (cabecera de la pieza); el bloque «Preparar impresión A1», con la reserva XY y el STL de placa entera, sigue en el editor.
- Rejilla e impresora: la nota permanente se sustituye por la etiqueta «Impresora: Bambu Lab A1» y una ayuda «ⓘ» junto a los controles del visor (zona de diseño 246 × 246 mm, volumen XY nominal 256 × 256 mm, reserva de 5 mm por lado). Las cifras salen de `impresion-a1.js`.
- Cabecera de la pieza: título, nivel con su ayuda y validación física en una línea cuando hay espacio; si no, los indicadores pasan debajo. El detalle de validación ocupa su propia línea.

Límites: el pellizco con dedos reales sigue sin probarse (solo eventos táctiles sintéticos) y los diámetros de agujeros y roscas requieren probetas físicas.

## Actualización: bloque «Dimensiones» en todas las piezas

Todas las piezas llevan un bloque desplegable «Dimensiones» con el estilo de «Ir a sección»: cerrado muestra un resumen en la cabecera y abierto, sus datos; se abre por defecto y se recuerda la elección de cada bloque en el navegador (`bloques-taller.js`).
- Placa P00-P: croquis, ancho, fondo y espesor, tamaños predefinidos y referencia de impresora; el resumen se actualiza al editar. Listones y escuadra: su bloque va dentro del editor (campos o medidas).
- Resto de piezas y composiciones: columna lateral con el resumen documentado y lo que registra el listado común de `dimensiones-taller.js` (qué se puede editar, qué solo está en la fuente, qué no está disponible). Donde no hay cotas documentadas se dice así.
- «Ir a sección» (placa y listón) abre el bloque si está plegado.
Pendiente: las cotas de las piezas de consulta y estudio son las documentadas, no se leen del modelo; las probetas PR01–PR03 y la bisagra B02 no tienen cotas publicadas.

## Actualización: bloques plegables del editor de la placa y de los listones

- Placa P00-P: «Dimensiones» (abierto la primera vez), «Agujeros», «Encajes de borde», «Preparar placa para bisagra», «Revisiones y copias», «Proponer resaltes interiores» y «Estudio de división» usan el mismo bloque (`bloques-taller.js`, `.bloque-desplegable`). Cerrados muestran un resumen vivo; la elección de cada bloque se recuerda en el navegador.
- «Ir a sección» abre el bloque de destino antes de desplazarse; se añade «Preparar placa para bisagra». Un campo inválido dentro de un bloque cerrado abre el bloque al intentar guardar y el resumen añade «revisar campos».
- Listones: «Taladros pasantes», «Empalme · retención L-E1» (solo si el preset lo tiene) y «Salida» (abierto por defecto: contiene la descarga del SCAD).

## Actualización: sin «Ir a sección» en placa y listones

Se retira el índice «Ir a sección» de la placa P00-P y de los listones: sus secciones son bloques plegables siempre visibles en el panel. «Preparar impresión» pasa a ser un bloque más (resumen «Bambu Lab A1 · reserva XY …»; dentro, la reserva XY y «Preparar STL de placa entera»). «Preparar fabricación» de la cabecera sigue siendo el flujo de material y exportación 3MF de la pieza abierta. Los enlaces directos con # abren el bloque de destino.

## Actualización: ajuste de impresión y estado del borrador

- «Dimensiones» de la placa ya no repite la ficha de la A1 ni «Borrador inicial o versión guardada». La etiqueta «Impresora: Bambu Lab A1» y su ayuda junto al visor se mantienen.
- El resultado variable de ajuste y orientación (envolvente, si cabe, orientación) está en «Preparar impresión», junto a la reserva XY, en la placa y en los listones; el resumen cerrado añade «cabe / no cabe».
- En el Taller integrado el estado del borrador lo muestra la subbarra; el editor solo conserva sus avisos de error. Abierto fuera del Taller sigue mostrando el estado.
- Escuadra y composición de caja: la nota de la A1 pasa a un bloque «Preparar impresión» de consulta.
