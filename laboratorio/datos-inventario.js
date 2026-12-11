/* Datos documentales a 03/12/2026. Script clásico, sin red ni módulos.
 * Cantidad = unidades previstas en el diseño indicado, nunca existencias.
 * null = desconocido. Precios unitarios EUR históricos cuando se indica.
 * Ningún componente tiene selección final acreditada para la base compacta.
 */
(function () {
  'use strict';
  var catalogo = { titulo: 'Catálogo inicial 0.1', url: 'catalogo.md' };
  var costes = { titulo: 'Costes y fuentes 0.1', url: 'costes-fuentes.md' };
  var analisis = { titulo: 'Análisis preliminar 0.1', url: 'analisis-v01.md' };
  var taller = { titulo: 'Inventario de taller 0.1', url: 'inventario-taller.md' };
  var concepto = { titulo: 'Visor conceptual compacto 01', url: 'visor-concepto-compacto-01.html' };
  var v00 = { titulo: 'Montaje histórico de rueda V00', url: '../Robot_Modular/prototipo_rueda_v00/prototipo_rueda_v00.md' };
  function pieza(id, nombre, categoria, estado, version, cantidad, resumen, detalles, fuentes, min, max) {
    return { id: id, nombre: nombre, categoria: categoria, estado: estado,
      version: version, cantidad: cantidad, resumen: resumen, detalles: detalles,
      fuentes: fuentes, precioMin: min == null ? null : min,
      precioMax: max == null ? null : max, masaG: null };
  }
  window.inventarioLaboratorio = { piezas: [
    pieza('CON-BASE-COMPACTA-01', 'Base modular para transportar una bandeja', 'Estructura', 'Propuesta conceptual', '01 / 0.1', 1,
      'Base de dos ruedas motrices para suelo interior liso, supervisada y con conducción manual inicial.', {
        'Función': 'Transportar una carga pequeña; carga útil y recorrido sin definir.',
        'Medidas': 'Envolvente dibujada del chasis 200 × 140 mm, arbitraria. No garantiza 100 mm de despeje.',
        'Materiales': 'Chasis impreso por módulos propuesto; material, composición y masa pendientes.',
        'Modelo CAD': 'Solo visor conceptual; los dos bloques dibujados no son piezas imprimibles ni tienen uniones diseñadas.',
        'Interfaces y montaje': 'Bandeja, ruedas, motores, apoyos y fijaciones requieren diseño y tolerancias.',
        'Alternativas': 'Ruedas comerciales pequeñas o ruedas impresas con banda comercial. Humanoide y brazos motorizados aplazados en esta propuesta.',
        'Procedencia': 'Estudio local de 03/12/2026; no acredita fabricación, ensayo ni existencia física.',
        'Pendientes': 'Carga, estabilidad, tracción, despeje, impresión con márgenes y coste completo.',
        'Costes': 'Sin presupuesto comparable. No trasladar los rangos históricos de 500–650 € o 655–810 € a esta base.'
      }, [catalogo, concepto, analisis, costes]),
    pieza('CON-BANDEJA-01', 'Bandeja de carga', 'Estructura', 'Propuesta conceptual', '01 / 0.1', 1,
      'Superficie de carga visible en el estudio de volumen.', {
        'Función': 'Sostener la carga pequeña prevista.', 'Medidas': 'Geometría ilustrativa; dimensiones de fabricación y capacidad pendientes.',
        'Materiales': 'Sin seleccionar; masa desconocida.', 'Modelo CAD': 'Volumen en el visor, sin CAD fabricable.',
        'Interfaces y compatibilidad': 'Unión a los módulos, reparto de carga y retención del contenido pendientes.',
        'Alternativas': 'Interfaz reutilizable de bandeja propuesta; ninguna solución cerrada.',
        'Procedencia': 'Concepto compacto local.', 'Pendientes y costes': 'Definir carga, material, fijaciones y coste.'
      }, [concepto, analisis, costes]),
    pieza('CON-RUEDA-COMPACTA-01', 'Rueda motriz pequeña', 'Movimiento', 'Alternativas propuestas; sin producto seleccionado', '01 / 0.1', 2,
      'Dos ruedas para avanzar y girar variando la velocidad de cada lado.', {
        'Medidas': 'Ø80 mm ilustrativo; no es una especificación aprobada.',
        'Materiales': 'Alternativa comercial o cuerpo impreso con banda comercial; material y masa pendientes.',
        'Modelo CAD': 'Cilindros conceptuales; sin modelo imprimible seleccionado.',
        'Interfaces y compatibilidad': 'Eje, buje, fijación y ancho pendientes de escoger motor y rueda.',
        'Alternativas': 'Comercial: menos fabricación especial. Impresa: personalización, con pruebas de banda, fatiga y tolerancias.',
        'Procedencia': 'Análisis preliminar y visor compacto.',
        'Pendientes': 'Carga, adherencia, arranque, obstáculos y despeje. Ø80 mm no proporciona 100 mm de despeje con chasis bajo el eje.',
        'Costes': 'Incluir banda, filamento, mermas y fallos; sin precio conocido.'
      }, [analisis, concepto, costes]),
    pieza('CON-RUEDA-LOCA-01', 'Rueda de apoyo libre', 'Movimiento', 'Propuesta conceptual', '01 / 0.1', 1,
      'Apoyo adicional que acompaña el giro de la base.', {
        'Función': 'Completar el apoyo del chasis.', 'Medidas y materiales': 'Volumen ilustrativo; diámetro real, altura, material y carga pendientes.',
        'Modelo CAD': 'Representación conceptual, sin producto ni CAD fabricable.',
        'Interfaces y compatibilidad': 'Anclaje, altura respecto a las ruedas y reparto de peso pendientes.',
        'Alternativas': 'Sin referencia comercial elegida.', 'Procedencia': 'Visor compacto y lista de compra.',
        'Pendientes y costes': 'Seleccionar apoyo, verificar maniobrabilidad y presupuestar.'
      }, [concepto, costes]),
    pieza('COM-POLOLU-4755-CAND', 'Motor con reductora y sensor de giro Pololu 4755', 'Movimiento', 'Candidato de comparación', 'Referencia 4755', 2,
      'Opción a estudiar para los dos accionamientos; no sustituye al motor histórico por decisión aprobada.', {
        'Función': 'Accionar las ruedas y medir el giro mediante encoder.', 'Datos documentados': 'Reducción 100:1, 12 V y 100 rpm en vacío.',
        'Medidas y materiales': 'Pendientes de contrastar; masa desconocida.', 'Modelo CAD': 'Ningún modelo externo incorporado ni licencia verificada.',
        'Interfaces y compatibilidad': 'Salida mecánica, soportes, encoder y controlador pendientes de dimensionar.',
        'Alternativas': 'NFP histórico: referencia distinta, sin compatibilidad automática.',
        'Procedencia': 'Referencia de fabricante recogida en costes-fuentes, 03/12/2026.',
        'Pendientes': 'No usar el par de bloqueo como par continuo; contrastar carga, corriente, montaje y prestaciones.',
        'Costes': 'Precio, impuestos, portes y stock pendientes; dos unidades son una necesidad conceptual, no una compra.'
      }, [costes, { titulo: 'Pololu 4755: recursos del producto', url: 'https://www.pololu.com/product/4755/resources' }]),
    pieza('COM-PICO2-CAND', 'Placa de control Raspberry Pi Pico 2', 'Control', 'Candidata; no seleccionada', 'Pico 2', null,
      'Microcontrolador candidato para control periódico, encoders y vigilancia de comunicaciones.', {
        'Función': 'Control de bajo nivel y límites de velocidad propuestos.', 'Medidas, materiales y masa': 'No registrados en el catálogo local; pendientes.',
        'Modelo CAD': 'Ningún CAD externo incorporado.', 'Interfaces y compatibilidad': 'Conexión a encoders, drivers y alimentación por definir; no hay cableado implementable.',
        'Alternativas': 'Ordenador o móvil externo para órdenes de alto nivel; Raspberry Pi integrada añade consumo y coste. Ollama fuera del lazo de parada.',
        'Procedencia': 'Ficha del fabricante enlazada por el catálogo; consulta 03/12/2026.',
        'Pendientes': 'Fijación, interfaces, alimentación y programa de control.',
        'Costes': 'Lista del fabricante: 5 USD. No se convierte a EUR sin cambio y condiciones verificadas; no acredita oferta española, IVA, envío ni stock.'
      }, [catalogo, costes, analisis, { titulo: 'Ficha Raspberry Pi Pico 2', url: 'https://pip-assets.raspberrypi.com/categories/1264-raspberry-pi-pico-2-with-headers/documents/RP-008302-DS-2-pico-2-product-brief.pdf' }]),
    pieza('CON-DRIVERS-01', 'Controladores de potencia de los motores', 'Control', 'Necesidad propuesta; sin selección', '01 / 0.1', null,
      'Electrónica que entrega potencia a los dos motores.', {
        'Función': 'Regular los accionamientos según las órdenes de control.', 'Medidas y materiales': 'Desconocidos; ningún modelo elegido.',
        'Modelo CAD': 'No disponible en estas fuentes.', 'Interfaces y compatibilidad': 'Dependen de tensión, corriente continua, picos, motor y estrategia de parada.',
        'Alternativas': 'Sin producto comparado en las fuentes.', 'Procedencia': 'Análisis de control y plantilla de compra.',
        'Pendientes': 'Limitación de corriente, disipación, alimentación regenerativa y análisis de fallos.',
        'Costes': 'Sin precio; cantidad de módulos no fijada por el número de motores.'
      }, [analisis, costes]),
    pieza('CON-ENERGIA-01', 'Alimentación, batería y protecciones', 'Energía', 'Necesidad propuesta; sin selección', '01 / 0.1', null,
      'Conjunto pendiente de batería, BMS, cargador, convertidores y distribución protegida.', {
        'Función': 'Alimentar motores y control con protecciones adecuadas.', 'Medidas y materiales': 'Química, capacidad, envolvente y masa sin seleccionar.',
        'Modelo CAD': 'Sin modelo ni esquema implementable.', 'Interfaces y compatibilidad': 'Cargador y protección compatibles con la batería concreta; conductores y conectores según límites reales.',
        'Alternativas': 'No hay batería elegida: el ejemplo de 40 Wh y 1,36 h es puramente ilustrativo.',
        'Procedencia': 'Análisis preliminar y plantilla de compra.',
        'Pendientes': 'Tensión, simultaneidad, transitorios, ambiente, capacidad de interrupción, autonomía medida y fichas.',
        'Costes': 'Todas las partidas pendientes; no hay precio unitario para este conjunto.'
      }, [analisis, costes]),
    pieza('CON-UMBILICAL-01', 'Mando por cable y corte físico de potencia', 'Parada y mando', 'Propuesta conceptual', '01 / 0.1', null,
      'Canal umbilical y paradas físicas accesibles, todavía sin esquema implementable.', {
        'Función': 'Mando y corte de la rama de potencia de motores; independencia del software de alto nivel propuesta.',
        'Medidas y materiales': 'Longitud de cable, conectores, pulsadores y elemento de corte pendientes.',
        'Modelo CAD': 'Sin esquema ni piezas seleccionadas.', 'Interfaces y compatibilidad': 'Definir alimentación del control, enclavamiento, reinicio deliberado y respuesta a desconexión.',
        'Alternativas': 'Dos accionamientos físicos accesibles propuestos; duplicar pulsadores no demuestra redundancia.',
        'Procedencia': 'Catálogo y análisis de 03/12/2026.',
        'Pendientes': 'Fallos comunes, retroalimentación, regeneración, arco, inercia, alivio de tracción y tropiezos; ensayos y evaluación de riesgos.',
        'Costes': 'Sin presupuesto ni cantidad de componentes cerrada; no se declara nivel de seguridad ni conformidad.'
      }, [catalogo, analisis, costes]),
    pieza('CON-FIJACIONES-01', 'Tornillos, cables, conectores y repuestos', 'Montaje', 'Necesidades; especificaciones pendientes', '0.1', null,
      'Elementos auxiliares necesarios para completar el montaje.', {
        'Función': 'Unir piezas y establecer conexiones eléctricas reproducibles.', 'Medidas y materiales': 'Por definir tras seleccionar piezas; no trasladar M5 de V00 al concepto compacto automáticamente.',
        'Modelo CAD': 'Sin modelos externos incorporados.', 'Interfaces y compatibilidad': 'Roscas, insertos, arandelas, sección de cable, conectores y fusibles según diseño real.',
        'Alternativas': 'Referencias y proveedores pendientes.', 'Procedencia': 'Lista de necesidades del taller y plantilla de compra.',
        'Pendientes': 'Contar existencias por referencia y definir herramientas de crimpado según conectores.',
        'Costes': 'Registrar cantidad comprada frente a consumida, repuestos, IVA y portes; precios desconocidos.'
      }, [taller, costes]),
    pieza('T-P02', 'Tornillo placa→listón Bossard BN 20167 3×12 (EJOT DELTA PT WN 5454), A2', 'Montaje', 'Candidato documentado; no comprado ni ensayado', 'MPN 3265772', null,
      'Tornillo formador de rosca para termoplástico, cabeza avellanada enrasada, para fijar las placas de 5 mm a los listones 20 × 20 del bastidor P00.', {
        'Geometría': 'Ø nominal 3 mm, L 12 mm, paso DELTA PT 1,12 mm (no métrico); cabeza Ø6,0 × 2,3 mm; Torx Plus 10IP.',
        'Material': 'Acero inoxidable A2; sin clase resistente ni par publicados.',
        'Por qué encaja': 'Cabeza dentro de la placa de 5 mm; unos 7 mm de rosca en el listón; huella apta para desmontajes repetidos.',
        'Límites': 'No sirve para la unión oculta listón→montante (demasiado corto). Piloto por probeta en el filamento real.',
        'Procedencia': 'Ficha técnica del repositorio; consulta 05/12/2026.'
      }, [{ titulo: 'Ficha técnica T-P02', url: 'prototipo-00/tornilleria/bossard-bn20167-3265772-3x12.md' }, { titulo: 'Informe de encaje de tornillería', url: 'prototipo-00/informes/tornilleria-encaje-bastidor-2026-12-05.md' }], 0.165, 0.165),
    pieza('TAL-A1', 'Bambu Lab A1 base', 'Taller', 'Pedido confirmado; recepción pendiente', 'A1', 1,
      'Pedido confirmado el 07/12/2026 según el registro del proyecto; la máquina aún no consta como recibida ni disponible.', {
        'Función': 'Impresora objetivo para preparar y comprobar las piezas del Taller 3D.', 'Medidas': 'Volumen nominal 256 × 256 × 256 mm. Con reserva de 5 mm por lado, la referencia XY es 246 × 246 mm; verificar orientaciones en Bambu Studio.',
        'Materiales y compatibilidad': 'Boquilla de acero inoxidable de 0,4 mm incluida; hotend máx. 300 °C y cama máx. 100 °C según Bambu Lab. El pedido registrado incluye PLA Basic gris, negro, rojo y blanco jade, y PETG Basic azul marino y azul Reflex (1 kg cada uno); recepción pendiente y propiedades mecánicas sin validar.',
        'Modelo CAD': 'No se incorpora modelo de la máquina.', 'Alternativas': 'Sin alternativa de equipo seleccionada.',
        'Procedencia': 'Registro de compra del Taller; [especificaciones y estado](prototipo-00/materiales-impresion-a1-y-punto-guardado-cesta.md).', 'Pendientes': 'Confirmar recepción, revisar perfil y orientación, y registrar bobinas/lotes y condiciones de humedad al recibirlos.',
        'Costes': 'Conservar los importes y condiciones de compra en el registro cronológico; no inferir el estado de las cuotas individuales.'
      }, [taller, catalogo, costes, { titulo: 'Registro de compra y materiales A1', url: 'prototipo-00/materiales-impresion-a1-y-punto-guardado-cesta.md' }]),
    pieza('TAL-HERRAMIENTAS-01', 'Herramientas de montaje y comprobación', 'Taller', 'Lista de necesidades; disponibilidad pendiente', '0.1', null,
      'Equipo de taller por comprobar antes de comprar.', {
        'Función': 'Medir, montar, diagnosticar y preparar conexiones.',
        'Contenido': 'Llaves, destornilladores, calibre, útiles M3/M4/M5, multímetro, fuente de banco protegida, soldador, crimpadora y protección ocular adecuada.',
        'Medidas y materiales': 'Modelos, límites y estado pendientes; no hay masas registradas.',
        'Modelo CAD': 'No aplicable al listado de herramientas.', 'Interfaces y compatibilidad': 'Elegir herramientas según fijaciones y conectores reales.',
        'Alternativas': 'Comprobar el equipo disponible antes de seleccionar compras.', 'Procedencia': 'Inventario inicial de taller.',
        'Pendientes y costes': 'Registrar ubicación, cantidad, fecha, evidencia y estado por referencia; precio desconocido.'
      }, [taller, costes]),
    pieza('IMP-RUEDA-V00', 'Rueda impresa grande de referencia histórica', 'Referencia histórica', 'Diseño V00; no seleccionada para compacto', 'V00', 2,
      'Probeta de rueda histórica; excede la referencia XY de 246 mm con margen para la A1.', {
        'Función y medidas': 'Rueda Ø250 × 50 mm, seis radios y plato de 14 mm hacia el chasis; Ø254 nominal con goma.',
        'Materiales': 'PETG propuesto; masa pendiente.', 'Modelo CAD': 'STL local de probeta con paso Ø26; cuatro agujeros de brida pendientes.',
        'Interfaces': 'Brida con cuatro M5 pasantes, arandelas y tuercas propuesta; banda EPDM.',
        'Alternativas': 'Ruedas pequeñas comerciales o impresas en el concepto compacto.', 'Procedencia': 'Montaje histórico de 29/11/2026; dos unidades previstas, sin existencia verificada.',
        'Pendientes': 'Carga sobre PETG, taladros, adhesión y junta de banda; duplicados bajo modelos_3d por cotejar. No declarada fabricable.',
        'Costes': 'Cuerpo impreso sin coste conocido.'
      }, [catalogo, v00, { titulo: 'STL de rueda: probeta', url: '../Robot_Modular/prototipo_rueda_v00/rueda_impresa_250_probeta.stl' }]),
    pieza('IMP-BUJE-PROBETA-V00', 'Probeta corta de unión de rueda y eje', 'Referencia histórica', 'Comprobación geométrica V00', 'V00', null,
      'Probeta de brida y centrado; no equivale al buje-eje funcional metálico.', {
        'Función': 'Comprobar geometría de unión.', 'Medidas': 'Referencia funcional prevista: tramo Ø17, centrado Ø26, brida Ø72 × 5 y cuatro pasos Ø5,5 en círculo Ø56.',
        'Materiales': 'Material de la probeta pendiente; buje-eje funcional previsto en metal.',
        'Modelo CAD': 'STL corto local; el buje-eje integrado requiere plano propio.',
        'Interfaces y compatibilidad': 'Salida de motor Ø6 × 12 provisional, inserción dibujada de 7 mm; verificar eje real y retención.',
        'Alternativas': 'No es una unión seleccionada para la base compacta.', 'Procedencia': 'V00 histórico.',
        'Pendientes y costes': 'Plano, material, giro reversible, retención axial, acceso al apriete, tolerancias y coste. No declarada fabricable.'
      }, [catalogo, v00, { titulo: 'STL de buje corto: probeta', url: '../Robot_Modular/prototipo_rueda_v00/buje_motriz_brida_17_probeta.stl' }]),
    pieza('COM-NFP-V00', 'Motor histórico NFP con reductora y sensor de giro', 'Referencia histórica', 'Referencia V00; variante por confirmar', 'V00', 2,
      'Motor del montaje histórico, sin selección acreditada para la base compacta.', {
        'Datos históricos': 'NFP-GM37-555-1221 con encoder; 12 V CC, 21 W, reducción 90:1 de 24 mm; 83 rpm en vacío, 58 rpm y 2,647 N·m nominales según V00.',
        'Medidas y materiales': 'Salida Ø6 × 12 mm provisional; resto y masa pendientes.', 'Modelo CAD': 'Sin CAD externo incorporado; representado en visor histórico.',
        'Interfaces': 'Fijación lateral, perfil real de eje, soporte y montaje pendientes.',
        'Alternativas': 'Pololu 4755 es candidato distinto, no sustitución aprobada.', 'Procedencia': 'V00 y enlace comercial histórico.',
        'Pendientes': 'Verificar variante exacta, oferta, fijación, corriente y disponibilidad.',
        'Costes': '29,50 €/unidad histórico; no cotización actual. Precio de variante exacta pendiente; portes no incluidos.'
      }, [catalogo, costes, v00, { titulo: 'Motor NFP GM37-555 con encoder', url: 'https://nfpshop.ch/product/37mm-metal-gear-motor-model-nfp-gm37-555-en' }], 29.5, 29.5),
    pieza('COM-KFL003-V00', 'Apoyo con rodamiento para eje de 17 mm', 'Referencia histórica', 'Referencia V00; sin validar para compacto', 'V00', 4,
      'Dos apoyos por lado en el montaje histórico.', {
        'Función': 'Sostener el tramo de eje Ø17 y fijarlo al chasis.', 'Medidas': 'DHM KFL003 Ø17, referencia 04030205; dimensiones restantes por contrastar.',
        'Materiales': 'La fuente enlaza unidad con brida de aluminio; composición completa y masa pendientes.',
        'Modelo CAD': 'Ninguno externo incorporado.', 'Interfaces y compatibilidad': 'Alineación, pletinas, fijación al chasis y secuencia de montaje pendientes.',
        'Alternativas': 'Apoyo para el concepto compacto aún sin seleccionar.', 'Procedencia': 'Catálogo y montaje V00; cuatro unidades históricas previstas.',
        'Pendientes y costes': 'Contrastar ficha, precio actual, disponibilidad y masa; no acredita posesión.'
      }, [catalogo, v00, { titulo: 'DHM KFL003 Ø17', url: 'https://www.dhm-online.com/en/ball-bearing-with-bracket/280-bearing-with-an-aluminium-diamond-shape-flange-unit-kfl003.html' }]),
    pieza('COM-EPDM-V00', 'Banda de goma para rueda histórica', 'Referencia histórica', 'Propuesta de montaje V00', 'V00', 1,
      'Rollo de referencia para cubrir dos ruedas grandes; no banda seleccionada para compacto.', {
        'Función': 'Superficie de contacto con el suelo.', 'Medidas y materiales': 'Greendale EP2X50BND, EPDM 50 × 2 mm; rollo histórico de 10 m. Unos 0,785 m consumidos por rueda Ø250.',
        'Modelo CAD': 'Sin modelo incorporado.', 'Interfaces y compatibilidad': 'Adhesión, junta y fijación al cuerpo PETG pendientes de ensayo.',
        'Alternativas': 'Banda comercial para rueda compacta por seleccionar.', 'Procedencia': 'V00 histórico y proveedor enlazado.',
        'Pendientes': 'Validar adherencia, montaje, disponibilidad y masa.',
        'Costes': '31,40 € por rollo histórico de 10 m; cantidad 1 significa rollo previsto. Consumo proporcional aproximado de 2,47 €/rueda, distinto del desembolso. Portes pendientes.'
      }, [v00, costes, { titulo: 'Banda EPDM Greendale', url: 'https://www.greendalerubber.nl/en/epdm-skirtingboard-2x50mm' }], 31.4, 31.4)
  ] };
}());
