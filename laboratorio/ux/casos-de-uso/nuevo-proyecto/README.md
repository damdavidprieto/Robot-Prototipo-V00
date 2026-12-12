# Taller 3D · Abrir el asistente de nuevo proyecto

12/12/2026. David aprobó estas dos maquetas como referencias del recorrido. El encargo para T3 es funcional.

## Comportamiento que debe implementar T3

1. Colocar **+ Nuevo proyecto** en la barra horizontal de la cabecera, junto al nombre del proyecto activo y antes de las seis secciones. El acceso debe seguir localizable en anchos estrechos.
2. Al pulsarlo, mostrar **¿Qué quieres diseñar?** en el área de trabajo, bajo la cabecera. La barra principal sigue visible y operable, con sus seis secciones.
3. Ofrecer **Robótica**, **Pieza independiente** y **Objeto o conjunto**. La selección de la placa en la maqueta ilustra el recorrido, sin fijar una opción por defecto.
4. **Cancelar** devuelve al trabajo que estaba abierto. **Continuar** avanza con el tipo elegido. Para una pieza independiente, el recorrido de referencia continúa en Diseño con el asistente de la pieza y el visor. Al salir del asistente, conservar el trabajo previo y gestionar los cambios pendientes según el comportamiento de borradores del Taller.

## Referencia visual

**Prevalece la interfaz actual del Taller 3D.** Revisar la cabecera y el espacio de trabajo que ya están implementados. Usar sus componentes y estilos para integrar el botón y la vista del asistente. Conservar la estética vigente: colores, tipografía, iconos, densidad y estructura visual. Ajustar la disposición solo donde haga falta para que el acceso, la navegación y el asistente sean utilizables.

Las imágenes orientan la ubicación, la jerarquía y el comportamiento. Sus acabados, ilustraciones y cotas son ejemplos de maqueta. Para dar el cambio por terminado, comprobar que el botón se encuentra, la barra funciona con el asistente abierto, se puede seleccionar un tipo con teclado y Cancelar devuelve al punto de partida.

## Maquetas

![Cabecera del Taller con el botón Nuevo proyecto junto al proyecto activo](01-barra-nuevo-proyecto.png)

![Selector de tipo de proyecto con la barra principal visible](02-asistente-barra-visible.png)

## Estado de la implementación (12/12/2026)

Implementado en `prototipo-00/taller-3d.{html,css,js}`: botón «+ Nuevo proyecto» (enlace `#nuevo-proyecto`) en la cabecera y vista «¿Qué quieres diseñar?» con tres opciones, «Cancelar» y «Continuar». Sin opción preseleccionada; «Continuar» se habilita al elegir. El asistente no es una de las seis secciones: mientras está abierto se marca su botón y ninguna sección. «Cancelar» es un enlace a la ruta desde la que se abrió (`#placa` si se entra por enlace directo); las piezas con borrador conservado siguen cargadas.

| Tipo | Qué hace «Continuar» hoy | Límite mostrado en la interfaz |
|---|---|---|
| Pieza independiente | Abre Diseño con el editor de la placa P00-P y un aviso | El Taller no crea piezas nuevas ni las guarda como proyecto aparte; las versiones pertenecen a la placa P00-P |
| Robótica | Muestra «Aún no disponible» y enlaces a la caja del Prototipo 00 y al inventario | No hay asistente ni almacenamiento de proyectos nuevos |
| Objeto o conjunto | Muestra «Aún no disponible» y enlace a las composiciones existentes | No hay creación de conjuntos nuevos |

Pendiente: crear y guardar un proyecto o una pieza nuevos (nombre, forma base, borrador), no definido en el Taller actual; ilustraciones de las tarjetas (se usan glifos de texto); revisión en móvil real y con lector de pantalla. En 320 px la cabecera ocupa unos 175 px porque el botón, la marca y las seis secciones ocupan tres filas.
