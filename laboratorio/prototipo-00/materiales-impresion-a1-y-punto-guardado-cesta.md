# Material de impresión y punto de guardado de la cesta Bambu A1

**Actualizado:** 07/12/2026

**Instantánea de carrito:** precios vistos en la tienda Bambu Lab EU el 06/12/2026.
**Estado:** propuesta de compra reconstruible; no es una lista de materiales aprobada ni una compra realizada.

## Para qué sirve este documento

Conservar en el proyecto Robot el criterio de selección, la forma prevista de usar PLA y PETG, la clave de colores y los datos necesarios para reconstruir la cesta si desaparece. Los precios, existencias, condiciones de la promoción, impuestos y transporte pueden cambiar. Al reconstruirla, comparar la cesta con esta instantánea y actualizar este documento solo cuando se haya observado una nueva cotización.

## Contexto actual del proyecto

- El trabajo inmediato es el **Taller 3D con P00-P como primera pieza**. La geometría, los agujeros, los encajes, las uniones, las holguras y la resistencia aún necesitan diseño y pruebas. El [plan del Taller 3D](plan-taller-p00-p.md) propone validar el modelo y contrastar el STL en un laminador antes de fabricar.
- En el [Prototipo 00](README.md), el bastidor portante se plantea con perfiles de aluminio. Las piezas impresas son módulos, adaptadores, soportes y otras interfaces que todavía deben dimensionarse y validarse.
- Para el robot pequeño siguen abiertas dos alternativas de ruedas: ruedas comerciales de Ø80 mm o cuerpos de rueda impresos de Ø80 mm. La rueda PETG de Ø250 mm descrita en [Rueda V00](../../Robot_Modular/prototipo_rueda_v00/prototipo_rueda_v00.md) es un antecedente distinto; no se debe contar como requisito del Prototipo 00 actual.
- El plan de requisitos previo cita el volumen de la A1 mini como referencia de empaquetado. La cesta de este documento corresponde a una **A1**, no a una A1 mini. Cada pieza se debe orientar y comprobar en el laminador de la impresora elegida; que quepa en el volumen de impresión no demuestra que resista la carga prevista.

## Especificaciones de la A1 aplicadas al Taller 3D

La ficha oficial de [Bambu Lab A1](https://eu.store.bambulab.com/es/products/a1) indica un volumen nominal de **256 × 256 × 256 mm³**, boquilla de acero inoxidable de **0,4 mm** incluida, hotend hasta **300 °C** y cama hasta **100 °C**. Bambu Lab presenta PLA, PETG, TPU y PVA como materiales adecuados para la A1; la temperatura máxima de la máquina no es una recomendación de perfil ni sustituye la ficha del filamento.

El Taller conserva una reserva de **5 mm por lado XY**, por lo que usa **246 × 246 mm** como zona geométrica de referencia. Para rectángulos se comprueban la orientación alineada y una rotación candidata de 45°; una huella diagonal calculada no garantiza que la pieza, la adhesión, el brim o los soportes funcionen en el perfil real. Confirma la orientación y el laminado en **Bambu Studio**. El historial de pedido sigue indicando «Procesando» y no acredita que la máquina o las bobinas hayan llegado.

Aplicación geométrica actual, pendiente de laminado:

- La placa lateral de **240 × 90 × 5 mm** se representa como una sola pieza y cabe alineada dentro de la referencia XY.
- Los listones de **200 × 20 × 20 mm** caben alineados con el margen de referencia. Los listones de **250 × 20 × 20 mm** requieren una orientación diagonal candidata de 45°; su rectángulo de apoyo tendría una huella aproximada de **191 × 191 mm** antes de añadir márgenes. Confirmar esa orientación y los extremos perforados en Bambu Studio.
- Las placas o paños de **300 mm** continúan divididos porque exceden 246 mm en planta; al calcular cada módulo se cuentan los salientes de unión y el margen.
- El empalme L-E1 y PR08 se conservan para estudio comparativo, pero el esqueleto predeterminado usa listones enteros. La cabida nominal no valida unión, material ni resistencia.

Para las primeras correcciones se mantiene el criterio de PLA Basic gris propuesto en esta guía; PETG Basic queda reservado para pruebas funcionales con una pregunta concreta. Las seis bobinas están en el pedido confirmado, no en existencias disponibles. No hay propiedades mecánicas de esos filamentos validadas para las piezas del robot.

Referencias de proyecto: [inventario y estado de P00-P](inventario-p00-p.md), [dirección del robot económico](direccion-robot-economico.md), [diseño del esqueleto de perfiles](../../Robot_Modular/esqueleto_robot_perfiles_aluminio.md).

## Criterio de material

### PLA Basic

Usarlo primero para aprender y corregir: pruebas de geometría, taladros, encajes, holguras, carcasas, guías, plantillas y piezas que no formen parte de una ruta de carga crítica. Es el material previsto para la mayor parte de las iteraciones iniciales de P00-P. Si una pieza va a soportar cargas, el resultado impreso no se considera aprobado por haber encajado: se revisan geometría, orientación, perímetros, relleno, unión y ensayo.

### PETG Basic

Reservarlo para variantes que, después de ajustar la geometría, interese probar por su uso funcional, impacto, flexión o exposición a más calor que una pieza corriente de PLA. No se asigna automáticamente a toda pieza del robot ni se le atribuye una capacidad de carga sin ensayos. La alternativa de rueda impresa puede aumentar su consumo, pero solo si se elige esa configuración y se diseña la rueda actual.

El PETG requiere mayor cuidado frente a la humedad; secarlo conforme a la ficha e indicaciones del fabricante y guardarlo bien cerrado. No asumir que dos polímeros se comportan igual en tornillos formadores de rosca, uniones o paredes finas: el piloto, el espesor y la orientación se validan con probetas.

### Consumo relativo esperado

Es razonable prever **más consumo inicial de PLA que de PETG**: primero se iteran las formas y encajes; el bastidor principal previsto es de aluminio; el PETG se reservaría para un subconjunto de componentes funcionales. La cesta 4 kg PLA / 2 kg PETG se conserva como reserva de trabajo, no como pronóstico de consumo ni BOM calculada. Si el alcance se limita a P00-P, los 2 kg de PETG podrían quedar en reserva. Si se opta por ruedas impresas o se amplía el número de componentes funcionales, el PETG podría consumirse más deprisa.

No hay todavía archivos y laminados definitivos que permitan afirmar cuántas piezas, ni tres copias de cada pieza, saldrán de seis kilos. Estimar con el peso y el tiempo del laminador por pieza y revisión, y añadir margen para probetas, soportes, fallos y reimpresiones.

## Clave de colores propuesta

La clave es una propuesta para distinguir material y familias de piezas. No sustituye a la etiqueta escrita en cada pieza. La elección de color no cambia las propiedades mecánicas.

| Material y color | Uso de organización propuesto |
|---|---|
| PLA gris | Geometría neutra, primeras probetas y piezas de referencia. |
| PLA negro | Piezas interiores o soportes no portantes donde el acabado oscuro convenga. |
| PLA blanco jade | Carcasas o piezas visibles en las que interese inspeccionar marcas y defectos. |
| PLA rojo | Marcas de orientación, zonas de atención o piezas que deban localizarse rápidamente; se aproxima al granate preferido, que no apareció entre las opciones de carrete seleccionadas. |
| PETG azul marino | Primera familia de piezas funcionales candidatas, aún en evaluación. |
| PETG azul Reflex | Variantes, repeticiones o una segunda familia de PETG, identificada con otro tono. |

No se deben asignar funciones definitivas a un color hasta que David apruebe la clave para una revisión concreta. Con la A1 base los colores se imprimen en trabajos separados y requieren cambiar la bobina manualmente; esta configuración no incluye AMS Lite ni cambio automático de color.

## Procedimiento de uso y registro

1. **Probar la geometría en PLA gris.** Registrar la pieza y revisión, dimensiones críticas, holguras, orientación y resultado de encaje. Para P00-P, comenzar por las probetas de agujeros y unión antes de consumir material en piezas grandes.
2. **Iterar en PLA.** Usar negro, blanco jade o rojo según la clave aprobada para piezas de otras familias, variantes visuales o referencias. No usar el color como sustituto del identificador de pieza.
3. **Pasar a PETG solo con una razón funcional.** Anotar qué se está intentando mejorar y qué prueba lo demostrará. Mantener una muestra PLA comparable si la comparación es útil.
4. **Laminado antes de calcular existencias.** Registrar gramos y tiempo por pieza, cantidad de copias, soportes y margen de descarte. Sumar cada revisión; no extrapolar desde el volumen exterior de la pieza.
5. **Ensayar las uniones.** En particular, las roscas formadas en plástico y los encajes desmontables: probar piloto, espesor, orientación, par de montaje, repetición y fallo antes de incorporarlos a un conjunto que soporte carga.
6. **Trazar cada pieza.** Marcar o documentar `ID de pieza – revisión – material – color – orientación – parámetros – masa laminada – resultado del ensayo`. Separar claramente “diseño visual”, “prototipo de ajuste” y “validado para el ensayo descrito”.
7. **Revisar el material y la máquina.** Confirmar en el laminador el perfil correcto de PLA/PETG, la bobina cargada y la orientación de la pieza. No imprimir una configuración de carga real sin revisar primero el diseño y los riesgos del conjunto.

## Punto de guardado de la cesta

### Configuración observada

| Cantidad | Producto | Variante exacta | Precio unitario observado |
|---:|---|---|---:|
| 1 | Impresora Bambu Lab A1 | A1 base; sin AMS Lite ni accesorios añadidos | 239,00 € |
| 1 | PETG Basic | Azul marino, código 30604; 1 kg; filamento con bobina | 10,06 € |
| 1 | PETG Basic | Azul Reflex, código 30603; 1 kg; filamento con bobina | 10,06 € |
| 1 | PLA Basic | Gris, código 10103; 1 kg; filamento con carrete | 10,59 € |
| 1 | PLA Basic | Negro, código 10101; 1 kg; filamento con carrete | 10,59 € |
| 1 | PLA Basic | Rojo, código 10200; 1 kg; filamento con carrete | 10,59 € |
| 1 | PLA Basic | Blanco jade, código 10100; 1 kg; filamento con carrete | 10,59 € |

**Resumen:** 7 líneas/unidades de carrito (A1 + 6 bobinas); 4 kg PLA + 2 kg PETG; los colores de PLA y PETG no se repiten entre materiales.

### Totales de la instantánea del 06/12/2026

| Concepto | Precio promocional | Precio de referencia mostrado | Ahorro mostrado/calculado |
|---|---:|---:|---:|
| 4 bobinas PLA | 42,36 € | 79,96 € | 37,60 € |
| 2 bobinas PETG | 20,12 € | 37,98 € | 17,86 € |
| 6 bobinas en conjunto | 62,48 € | 117,94 € | **55,46 € (≈47,0 %)** |
| A1 + bobinas | **301,48 €** | 356,94 €* | **55,46 €*** |

\* La comparación de conjunto mantiene la A1 a los 239,00 € observados y solo retira los descuentos de filamento. El carrito no mostraba un precio de referencia para la A1, por lo que este documento no atribuye ahorro promocional a la impresora. La cesta indicaba que los impuestos podían recalcularse al finalizar el pedido. No se avanzó al pago, no se aplicó un cupón y no se verificó entrega ni fecha de llegada.

### Cómo reconstruirla si se pierde

1. Abrir la [página oficial de la Bambu Lab A1](https://eu.store.bambulab.com/es/products/a1) y seleccionar la **A1 base**, no el paquete Combo; no añadir AMS Lite ni accesorios si se quiere recuperar esta misma configuración.
2. Añadir las seis bobinas completas de la tabla. Comprobar cada nombre, código de color, material, peso de 1 kg y opción **con bobina/carrete**; no elegir repuesto/refill.
3. Comparar los precios actuales con la instantánea anterior. La oferta puede haber terminado, cambiar de nivel o excluir variantes; no dar por hecho que se conserva el 47 %.
4. La [página oficial de PLA Basic](https://eu.store.bambulab.com/es/products/pla-basic-filament), la [página oficial de PETG Basic](https://eu.store.bambulab.com/es/products/petg-basic-filament) y la [página de promociones de Bambu Lab EU](https://eu.store.bambulab.com/es/pages/christmas-new-year-sale) sirven para volver a localizar las gamas y revisar condiciones. Verificar stock, coste de envío, impuestos y cupones en la cesta actual.
5. Detenerse antes de confirmar el pedido. Este documento es un punto de recuperación y no autorización para comprar.

## Decisiones y pendientes al recuperar

- **Base de trabajo conservada:** A1 base + 4 bobinas PLA distintas + 2 bobinas PETG azules distintas, todas completas de 1 kg.
- **Prioridad de impresión:** primeras probetas y correcciones en PLA; PETG para ensayos funcionales justificados.
- **Pendiente:** decidir qué piezas, en qué revisión y con qué código de color se asignarán a cada bobina.
- **Pendiente:** laminar P00-P, módulos, soportes y ruedas candidatas para obtener masas reales y contrastarlas con los seis kilos disponibles.
- **Pendiente:** verificar selección de rueda del Prototipo 00; no incorporar automáticamente la rueda histórica V00 de 250 mm.
- **Pendiente:** revisar precios, campaña, códigos y envío en la web al reconstruir el carrito. Los valores del 06/12/2026 son históricos.
- **Pendiente:** confirmar la compatibilidad de las piezas con la A1 y sus orientaciones en el laminador antes de imprimir.

## Seguimiento de la cesta y decisión de pago

### 07/12/2026 · Revisión de checkout en Edge

- Se conservan las mismas siete unidades: A1 base, dos PETG Basic azules y cuatro PLA Basic (gris, negro, rojo y blanco jade), bobinas de 1 kg.
- En el checkout, con impuestos recalculados para el destino de envío, los importes de línea visibles eran: A1 **243,02 €**; PETG **10,23 € cada uno**; PLA **10,77 € cada uno**.
- Aparece aplicado un descuento de suscripción de **10,00 €**. El envío figura como **10,00 €**; el total mostrado es **306,56 €**, con **53,22 €** de impuestos incluidos y ahorro total mostrado de **66,37 €**. No guardar aquí el código promocional.
- Plazos publicados en el checkout: **1–3 días laborables para impresoras y AMS** y **4–8 días laborables para los demás artículos**, con la aclaración de que el pedido puede dividirse en varios paquetes si el inventario está en almacenes distintos. Es una ventana estimada, no una fecha de entrega garantizada.
- La opción **Klarna** estaba seleccionada en pantalla y se mostraba el botón «Pagar con Klarna». El texto indicaba que al pulsarlo se redirige a Klarna para completar la compra. No se pulsó ese botón, no se aceptó una oferta de financiación y no se realizó el pedido.
- **Decisión pendiente:** antes de aceptar financiación, revisar en la pantalla de Klarna el producto concreto ofrecido, número e importe de cuotas, calendario, TIN/TAE, comisiones y total a devolver, además de las condiciones por retraso o impago. Klarna indica que la financiación mensual puede tener intereses, que realiza una comprobación de crédito y que los pagos tardíos/fallidos pueden generar cargos; el checkout de Bambu todavía no mostraba esos términos. Referencia: [ayuda oficial de Klarna sobre financiación](https://www.klarna.com/es/ayuda/productos-y-servicios/que-es-la-financiacion-y-como-funciona/).
- **Estado del pedido:** sin confirmar. No consta número de pedido ni fecha de entrega asignada.

La cesta del 06/12/2026 se conserva arriba como instantánea inicial; esta entrada registra el estado posterior del checkout. Al retomarlo, volver a verificar stock, impuestos, cupón, transporte y condiciones de pago antes de cualquier confirmación.

### 07/12/2026 · Solicitud de pago en tres plazos en curso

- **Informado por David:** está rellenando el formulario de Klarna e introduciendo sus datos para solicitar el fraccionamiento en tres pagos.
- Este registro no incluye los datos personales introducidos. La solicitud sigue en curso: no consta todavía aprobación, importe y fecha de cada cuota, TIN/TAE, comisiones, total a devolver ni confirmación del pedido.
- **Siguiente punto de revisión:** anotar solo el resumen financiero que muestre Klarna (sin datos identificativos), comprobar el coste total y las fechas, y distinguir aprobación de financiación de confirmación de compra.

### 07/12/2026 · Compra confirmada

- **Confirmación observada en Edge:** pedido realizado el **07/12/2026 a las 00:12**; el historial marca **Pedido confirmado** a las **00:23** y estado actual **Procesando**.
- **Compra:** 1 Bambu Lab A1 base y 6 bobinas completas de 1 kg: PETG Basic Azul marino (30604) y Azul Reflex (30603); PLA Basic Gris (10103), Negro (10101), Rojo (10200) y Blanco jade (10100).
- **Importes confirmados:** impresora 243,02 €; subtotal de líneas 306,56 €; descuento de suscripción −10,00 €; envío 10,00 €; impuestos 53,22 €; total general y pago neto **306,56 €**. La página muestra además 297 créditos y ahorro total de 66,37 €.
- **Financiación:** David informa que la compra se realizó con Klarna en tres pagos. La página del pedido confirma la compra y el pago neto total, pero no muestra importe, calendario ni coste/TAE de cada cuota. No inferir que sean tres cuotas iguales o sin intereses.
- **Privacidad:** no copiar al repositorio el número de pedido, dirección, teléfono, correo, datos de tarjeta ni identificadores de Klarna.
- **Seguimiento pendiente:** comprobar separadamente en Klarna el calendario y valor de cada pago, el coste total financiado y las condiciones contractuales; revisar después el seguimiento de envío cuando Bambu lo publique. Estado observado en la tienda: **Procesando**, aún no enviado.

### 07/12/2026 · Comprobación de entrega

- Revisión en Edge de la ficha del pedido: continúa en **Procesando**; no aparece fecha de entrega, transportista ni número de seguimiento.
- Búsqueda en Gmail de avisos recientes de Bambu: no apareció un correo de envío o seguimiento.
- Por tanto, **no hay una fecha real de llegada disponible todavía**. Se conserva solo la ventana orientativa mostrada antes del pago: impresora **1–3 días laborables** y filamentos **4–8 días laborables**; si salen de almacenes distintos podrían llegar por separado. Sin fecha de despacho ni tracking no es responsable convertir esa ventana en un día de calendario garantizado.

### 07/12/2026 · Contraste con la política oficial y ausencia del 14 al 17

- **Consulta oficial de Bambu Lab EU:** la política indica que el aviso de envío incluirá el seguimiento, que el número puede tardar hasta 72 horas en activarse y que los transportistas principales son DHL, DPD, DHL Freight y DB Schenker. Recomienda contactar con el transportista con antelación cuando ya exista una ventana de entrega. Fuente: [política oficial de envíos de Bambu Lab EU](https://eu.store.bambulab.com/es/policies/shipping-policy).
- La página pública no da una fecha concreta para este pedido ni una ventana española inequívoca que permita afinar el checkout. Tampoco encontré en la política una opción garantizada para cambiar la dirección o aplazar la entrega antes del despacho.
- **Lo más concreto disponible sigue siendo el checkout:** 1–3 días laborables para la impresora/AMS y 4–8 para los demás artículos, con posible división en paquetes por almacén. Son estimaciones; el estado observado sigue siendo «Procesando» y no hay transportista ni seguimiento.
- La ventana de filamentos se acerca y puede solaparse con la indisponibilidad comunicada del **14 al 17 de diciembre**. No se puede garantizar que el pedido llegue antes, durante o después de esas fechas; la impresora y los filamentos incluso podrían llegar en días distintos.
- **Acción práctica recomendada, pendiente de David:** contactar hoy con soporte desde el pedido y pedir que confirmen si pueden aplazar el despacho/entrega hasta el 18 de diciembre o cambiar el destino antes de que salga. Si lo despachan antes, usar el seguimiento para coordinar con la empresa asignada una nueva fecha o alternativa de entrega. No consta que ninguna de estas opciones esté garantizada; no rechazar el paquete sin consultar, pues la política indica que el coste de devolución por rechazo corre a cargo del cliente.
- No se ha contactado con Bambu Lab ni se ha cambiado dirección, fecha o pedido.

### 07/12/2026 · Seguimiento diario programado

- Se programó en Codex una revisión diaria del estado del pedido hasta el 13/12/2026 inclusive. La tarea consultará Edge solo si el pedido está visible en una sesión ya autenticada; no almacenará credenciales ni efectuará cambios.
- Debe avisar si aparece una fecha que coincida con la ausencia del 14–17, si hay tracking/avance que haga urgente coordinar la entrega, o si no se puede revisar el pedido. No contactará con Bambu ni con el transportista y no modificará el destino.
- Automatización: `20b327bc-f533-4577-8541-037a6ec2324e`.
- Criterio temporal: si el pedido sigue sin una fecha útil o sin una solución clara alrededor del **10/12**, revisar ya con Bambu/transportista si es posible retenerlo hasta el 18 o enviarlo a otro destino. Esperar unos días es razonable mientras siga en preparación, pero no conviene esperar a que el reparto esté encima.
