# Taller 3D — navegación profesional por secciones

**Fecha:** 2026-12-12
**Estado:** arquitectura principal acordada con David; arquitectura secundaria en propuesta; no implementado por este documento.

## Objetivo de producto

Preparar una herramienta profesional y usable para diseñar robots desde proyectos pequeños con Arduino hasta humanoides. El usuario debe poder avanzar de pieza a composición, prototipo, pruebas, inventario y fabricación sin perder el contexto ni el trabajo. El viewport debe ser el componente dominante en las tareas espaciales, especialmente en Diseño y Composiciones, y verse bien dentro del navegador.

## Decisiones acordadas

### Barra principal persistente

Las seis áreas principales son:

1. **Diseño** — crear, consultar y editar piezas.
2. **Composiciones** — ensamblar piezas y subconjuntos, ordenar la jerarquía del robot y reutilizar módulos.
3. **Prototipos** — llevar variantes e iteraciones, guardar versiones y compararlas.
4. **Pruebas** — cálculos, probetas y ensayos, con evidencia y condiciones.
5. **Inventario** — componentes, electrónica, motores, tornillería, materiales y herramientas.
6. **Fabricación** — preparar modelos, seleccionar material/perfil y exportar para producir.

La identidad «Taller 3D» y el proyecto activo permanecen en la cabecera. La sección activa debe ser inequívoca. Sustituir los antiguos rótulos «Taller», «Probetas», «Inventario» y «Prestaciones» mediante un mapeo explícito, conservando rutas, capacidades y datos existentes. No eliminar funciones huérfanas: asignarlas a un destino o registrarlas como pendientes.

### Barra secundaria contextual

Bajo la barra principal habrá una barra horizontal más baja que cambia con el área activa. Navega entre subsecciones; no sustituye los controles de acción del contenido. Los rótulos iniciales son propuestas para contrastar con las vistas y funciones reales:

| Área | Subsecciones propuestas |
|---|---|
| Diseño | Piezas · Editor · Parámetros |
| Composiciones | Ensamblajes · Árbol del robot · Encajes |
| Prototipos | Versiones · Variantes · Comparar |
| Pruebas | Cálculos · Probetas · Ensayos |
| Inventario | Componentes · Materiales · Herramientas |
| Fabricación | Preparar · Materiales · Exportar |

Si una subsección no corresponde a una vista real, no inventar una función ni mostrar un enlace vacío: indicar el hueco, proponer dónde encaja y conservar accesible el trabajo existente. En Inventario, «Materiales» son existencias; en Fabricación, selección/perfil de producción.

### Organización de información

Mantener la jerarquía **robot → subsistemas → composiciones → piezas**. Mostrar el nivel del modelo —editable, consulta, estudio, anterior— por separado de la validación física. Una etiqueta de nivel no demuestra que la pieza esté probada o fabricada.

## Modelo de interacción por área

- **Diseño:** biblioteca de piezas y filtros; viewport central dominante; inspector y parámetros próximos; acciones ligadas a la pieza seleccionada.
- **Composiciones:** árbol de estructura y conjuntos, viewport central amplio, controles para disposición, uniones y encajes; selección coherente entre árbol y geometría.
- **Prototipos:** versiones y variantes trazables, comparación comprensible y origen de cada cambio visible; no confundir “versión guardada” con validación física.
- **Pruebas:** cálculos, probetas y ensayos relacionados con la revisión probada. Separar supuestos, resultados calculados, mediciones y conclusiones; conservar condiciones y unidades.
- **Inventario:** catálogo buscable y ordenable de componentes y herramientas, con cantidad y estado claros; distinguir “previsto”, “en stock” y “sin verificar”.
- **Fabricación:** preparación, selección de material/perfil, orientación y exportación. Indicar límites comprobados; no afirmar laminado, ajuste, resistencia o impresión si no se verificó.

Usar gramática visual compartida —contexto, tipografía, espaciado, estados activos, jerarquía y controles— sin forzar a que las seis áreas tengan el mismo cuerpo. Una tabla de inventario no debe imitar un viewport; una vista de fabricación no debe ocultar sus advertencias bajo controles de diseño.

## Responsive, accesibilidad y calidad visual

- Mantener ambas barras descubribles y operables con teclado en escritorio, tablet y móvil. Adaptar el menú en anchuras estrechas sin depender de un desplazamiento horizontal oculto.
- Mantener el viewport como foco en Diseño y Composiciones, dando espacio suficiente al inspector y a las acciones sin solapar ni recortar el modelo.
- Comprobar foco visible, orden lógico, nombres accesibles, contraste y zoom; no comunicar estado solo con color ni reducir texto para que quepa.
- En el navegador, comprobar alturas, scroll, paneles, viewport, mensajes y cambio de sección. Probar también el estado sin WebGL si aplica.

## Guía de revisión e implementación

1. Inspeccionar preview y código actuales; inventariar rutas, pestañas, acciones, piezas, datos, almacenamiento y funciones existentes.
2. Mapear cada elemento actual a una de las seis áreas o documentar por qué aún no tiene destino. Distinguir hallazgo observado, recomendación, propuesta y decisión de David.
3. Validar que cada etiqueta de navegación conduzca a una vista funcional; no confundir acciones de edición con destinos de navegación.
4. Implementar conservando identificadores, enlaces directos, borradores, versiones y formatos. Evitar duplicar fuentes de verdad.
5. Revisar visualmente escritorio y móvil; probar teclado, foco, rutas principales, cambio de área y recuperación de borradores. Informar qué se probó en realidad y qué sigue pendiente.
6. Presentar la solución en el preview para revisión de David. La maqueta adjunta es referencia de jerarquía y composición, no una pantalla que se deba copiar literalmente.

## Maqueta conceptual

![Seis secciones propuestas para el Taller 3D](figuras/taller-3d-seis-secciones-ux-2026-12-12.png)

La composición general de seis áreas y una secundaria más baja fue aprobada como dirección. Los nombres de las subsecciones de la tabla siguen siendo propuestas pendientes de revisar al analizar cada sección. La imagen no acredita que exista la interfaz descrita.
