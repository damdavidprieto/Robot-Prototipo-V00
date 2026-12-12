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
