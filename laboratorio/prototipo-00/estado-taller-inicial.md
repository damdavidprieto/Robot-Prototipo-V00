# Taller P00-P — incremento inicial sin terminar

03/12/2026. La [vista inicial](taller-p00-p.html) incorpora dimensiones, placa inicialmente sin agujeros, tres tamaños, taladros por campos, croquis y vista 3D, y versiones separadas de las del editor anterior. Puede exportar SCAD y copia JSON de revisiones nuevas. El núcleo [modelo-p00-p.js](modelo-p00-p.js) valida placa y taladros y ofrece conversión pura de geometrías del editor antiguo; la conversión aún no está integrada en la interfaz. El editor anterior y su clave de almacenamiento se conservan.

**No es la entrega acordada:** faltan fraccionado automático y manual, uniones, tornillos visibles, STL, colocación por clic, cotas sobre modelo, importación de diseños anteriores, visualización de módulos, medidas de seguridad de revisiones concurrentes, estimaciones y verificación completa de accesibilidad y navegador. El botón de encaje solo evalúa volumen nominal sin márgenes ni uniones. La función de copia incluye revisiones guardadas, no el borrador actual: no cerrar la página si falla el almacenamiento. No fabricar ni presentar como diseño validado.

Comprobaciones ejecutadas: `node laboratorio/prototipo-00/comprobar-modelo-p00-p.cjs` y `node --check laboratorio/prototipo-00/taller-p00-p.js`. No se ha comprobado el resultado en navegador ni Bambu Studio. Antes de continuar revisar el plan y ejecutar pruebas de interacción, persistencia, fallos y geometría independientes.

## Continuación del incremento

Se añadieron lectura no destructiva de revisiones del editor anterior hacia un borrador, copia JSON con borrador, detección básica de cambios externos en almacenamiento, colocación tentativa de agujeros por clic y exportación STL preliminar de placa entera, condicionada al margen nominal. El STL utiliza la geometría 3D del navegador: no se ha contrastado su escala, malla ni apertura en Bambu Studio. La importación preserva versiones existentes y rechaza números en conflicto. La comprobación de concurrencia no es atómica entre pestañas; necesita un mecanismo transaccional antes de considerarse resuelta.

Siguen sin implementar fraccionado, uniones, tornillos visibles, STL por módulo, datos de material y estimaciones; tampoco se ha comprobado el recorrido real del navegador. La geometría de taladros es solo de estudio. Las pruebas automatizadas del núcleo y de sintaxis no verifican el visor ni el STL. No se ha hecho commit ni push porque el alcance y las verificaciones requeridas siguen incompletos.

## Núcleo de división en desarrollo

Se ha añadido [division-p00-p.js](division-p00-p.js), independiente de la interfaz compartida. Propone cortes en malla de 0,5 mm evitando los taladros y una reserva configurable; identifica módulos y comprueba su huella nominal con margen y reserva de salientes. La búsqueda es discreta: un fallo no demuestra que sea imposible dividir. `node laboratorio/prototipo-00/comprobar-division-p00-p.cjs` comprueba casos básicos, incluidos cortes que invaden taladros y módulos excesivos.

El núcleo no genera todavía geometría de lengüetas o ranuras, tornillos ni STL por módulo y no está integrado en el taller. La reserva de saliente es una envolvente conservadora supuesta, no una unión ni una pieza imprimible. Deben definirse y probarse sólidos compatibles, alojamientos y validación de colisiones antes de habilitar exportación; el ajuste físico sigue pendiente.

## Integración inicial del planificador

La vista P00-P incorpora el núcleo de división mediante [panel-division-p00-p.js](panel-division-p00-p.js). Puede proponer cortes y revisar cortes escritos, usando las cotas y taladros actuales; el panel marca el resultado desactualizado al modificar entradas. Las reservas son hipótesis geométricas. La vista común de placa y escuadra de UX se conserva.

Esta integración aún no crea piezas ni resuelve uniones, tornillos o STL por módulo y no se ha probado en navegador. Los cortes no se guardan en la revisión; el botón de placa entera no corresponde a una placa dividida. No se debe interpretar el resultado como diseño de unión ni como autorización para fabricación.
