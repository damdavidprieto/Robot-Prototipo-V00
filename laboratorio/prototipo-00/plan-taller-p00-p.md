# Plan de trabajo · Taller 3D y placa P00-P

03/12/2026 · Plan de ejecución preparado para revisión. La fuente de las decisiones acordadas es [P00-P y el Taller 3D](propuesta-taller-3d-x0.md); sus apartados iniciales prevalecen sobre el borrador histórico X0. El primer resultado es el taller; el robot económico continúa después.

## Punto de partida

El laboratorio ya incluye un editor de placa, croquis 2D, guardado local y exportación JSON y OpenSCAD. Ese editor solo admite cuatro taladros simétricos; todavía no cumple el diseño acordado ni genera STL. Se conservarán los diseños existentes y se comprobará su compatibilidad antes de cambiar el formato de datos.

## Etapas

1. **Datos y versiones.** Definir el modelo de P00-P en milímetros, validación, migración de versiones anteriores y recuperación sin pérdida. Permitir borradores, notas, versiones numeradas, copia e importación con gestión de conflictos. Comprobar persistencia y fallos de almacenamiento.
2. **Edición y visualización.** Integrar el taller en el laboratorio: placa inicial vacía, tres presets, dimensiones editables, taladros individuales, uniones por lado y vista 3D con cámara, cotas y alternativas accesibles. Verificar límites, edición por teclado y coherencia de las vistas.
3. **Módulos y fabricación.** Proponer cortes solo cuando hagan falta, permitir ajustarlos y visualizar el conjunto y sus módulos. Comprobar el volumen de la Bambu Lab A1 (256 × 256 × 256 mm), salientes, una reserva de 5 mm por lado XY y conflictos. No dividir piezas que quepan con una orientación candidata; generar un STL por módulo solo cuando la geometría sea válida y confirmar orientación y laminado en Bambu Studio.
4. **Tornillería y ficha.** Proponer posiciones ajustables, mostrar tornillos por defecto y detectar conflictos. Registrar cantidades y fuentes; investigar una referencia concreta, precio y modelo con evidencia y fecha. Mantener como pendientes los datos que no puedan comprobarse y las dimensiones que requieran probetas.
5. **Estimaciones.** Añadir material opcional para simulación, masa y coste con sus supuestos, y estudiar el caso de carga central acordado. Solo calcular resistencia cuando el modelo y los datos sean suficientes; identificar expresamente sus límites, en particular para uniones y placas divididas.
6. **Revisión conjunta.** Recorrer diseño, guardado, restauración y exportación; comprobar accesibilidad, tamaño de pantalla, errores, geometría y documentación. Registrar qué funciona, qué queda pendiente y qué requiere comprobación física.

## Criterios de entrega

- La placa nueva abre sin taladros ni machihembrados; los presets están disponibles y son editables.
- Las versiones guardadas se recuperan sin alterar las anteriores y existe copia importable.
- La representación, la ficha y los archivos exportados corresponden a los mismos parámetros; los módulos válidos caben en la envolvente configurada.
- El taller distingue estimaciones y referencias comerciales verificadas de valores pendientes. Ningún cálculo sustituye el laminado ni el ensayo físico.
- Las funciones acordadas se comprueban con casos válidos, inválidos y de recuperación; los límites o tareas no terminadas se indican de forma explícita.

## Decisiones técnicas pendientes

La referencia y tamaño del tornillo, la geometría definitiva de la unión, su holgura, el margen de impresión y las propiedades mecánicas dependen de fuentes y pruebas. Se utilizarán valores identificados como provisionales cuando resulte necesario para desarrollar el taller, sin presentarlos como diseño validado.
