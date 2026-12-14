(() => {
  'use strict';
  const piezas = [
    {
      id:'placa', nombre:'P00-P · Placa', vivo:true,
      interfaz:'Ancho X, fondo Y y espesor Z; taladros lisos, pilotos o roscas impresas experimentales con posición, diámetro y parámetros; encajes por borde y holgura; refuerzo que sobresale 13 mm desde la cara interior; rol, versión y centro de bisagra. Filamento por ficha en la barra común.',
      soloFuente:'modelo-p00-p.js y uniones-p00-p.js derivan perfiles y geometría. Los encajes por borde se reparten simétricamente con separación máxima configurable entre centros (100 mm por defecto). El refuerzo usa altura total H = espesor + 13 mm; sin activarlo se conserva la variante histórica. Las propuestas de resaltes y división no se añaden al sólido principal.',
      a1:'Las geometrías que no caben se notifican. STL y 3MF comprueban margen, huella y altura real, incluido el refuerzo interior. No se exportan módulos divididos; hay que confirmar orientación y laminado en Bambu Studio.',
      montaje:'Las cotas, taladros, encajes por borde, refuerzo interior y preparación de bisagra cambian el modelo guardado o exportado. Proponer resaltes o cortes no modifica por sí mismo la placa principal. La reserva de cada taladro incluye el avellanado cuando existe.',
      vista:'Cámara y rotación solo cambian la vista. «Colocar agujero en la placa» arma la herramienta; el clic sobre la placa sí añade geometría con el tipo y la medida de «Agujero nuevo». Los croquis de resaltes y división son propuestas de inspección.',
      fuentes:[{href:'taller-p00-p.html',texto:'Editor P00-P'},{href:'modelo-p00-p.js',texto:'Modelo P00-P'},{href:'uniones-p00-p.js',texto:'Perfiles y uniones'}]
    },
    {
      id:'liston', nombre:'Listones y montantes', vivo:true,
      interfaz:'En modo personalizado se editan largo, ancho y alto, además de cara, posición, diámetro y alojamiento de cada taladro. El selector aplica uno de los presets del esqueleto y bloquea esos campos.',
      soloFuente:'geometria-caja-bastidor.js aporta largos y posiciones de los presets; taller-liston.js genera el SCAD. Los agujeros de los presets son hipótesis geométricas.',
      a1:'«Dimensionar al máximo de la A1» calcula un largo para el listón personalizado y deja la orientación diagonal a 45° como candidata, no como laminado validado. No es un preset fijo y se desactiva en presets del esqueleto: el listón de 250 × 20 × 20 mm queda como candidato diagonal; los de 200 y 90 mm caben alineados según la referencia.',
      montaje:'Las cotas, taladros y el preset seleccionado cambian el SCAD del listón. El preset conserva sus cotas de montaje y sus pilotos de estudio. «Cubrir cabeza» solo dibuja una placa esquemática.',
      vista:'Cámara, giro continuo y vistas prefijadas solo cambian la vista. «Colocar taladro» solo modifica la pieza al hacer clic sobre ella.',
      fuentes:[{href:'taller-liston.html',texto:'Editor de listones'},{href:'geometria-caja-bastidor.js',texto:'Geometría compartida de presets'}]
    },
    {
      id:'cajon', nombre:'P00-CAJON · Cajón bajo escritorio', vivo:true,
      interfaz:'Ancho X, fondo Y, alto Z, grosor de pared y pestañas laterales. El modelo permite descargar el SCAD completo o comprobar si cabe en la zona A1.',
      soloFuente:'modelo-cajon-p00.js crea una caja monolítica con fondo, paredes, frente, trasera y pestañas opcionales. Los taladros de las pestañas son un diámetro fijo de 5 mm en esta primera versión.',
      a1:'La envolvente incluye las pestañas laterales y se compara con 246 × 246 × 256 mm. «Dimensionar al máximo» establece 246 × 246 mm en planta; el alto y las pestañas se conservan.',
      montaje:'Las cotas modifican el sólido completo y sus pestañas. La pieza no incorpora correderas, tornillos de escritorio, carga ni sistemas de fijación.',
      vista:'Cámara, acercar, alejar y giro continuo solo cambian la vista. El croquis representa planta y pestañas.',
      fuentes:[{href:'taller-cajon.html',texto:'Editor del cajón'},{href:'modelo-cajon-p00.js',texto:'Modelo P00-CAJON'}]
    },
    {
      id:'escuadra', nombre:'P00-E · Escuadra', archivo:'p00-e-escuadra.scad',
      campos:['ancho','ala_suelo','ala_pared','espesor','diametro_paso','separacion','distancia_cara_interior'],
      interfaz:'No tiene cotas editables en el visor.',
      soloFuente:'Parámetros solo en SCAD: ancho, alas, espesor, diámetro de paso, separación y distancia a la cara interior; consulta también la ficha documental.',
      a1:'No hay acción de dimensionado máximo ni preset A1 en esta pieza.',
      montaje:'El visor no cambia la geometría de montaje; los parámetros se editan fuera de la interfaz, en SCAD.',
      vista:'Vistas, giro, acercar y alejar solo modifican cámara.',
      fuentes:[{href:'p00-e-escuadra.scad',texto:'SCAD P00-E'},{href:'p00-e-escuadra.md',texto:'Ficha P00-E'}]
    },
    {
      id:'bisagra', nombre:'P00-B02 · Bisagra interior', api:'bisagraInteriorP00',
      params:[['alturaEje','alturaEje'],['elevacionLateral','elevacionLateral'],['referenciaSuelo','referenciaSuelo'],['zocalo.espesor','zocalo.espesor'],['zocalo.alto','zocalo.alto'],['ejeDesmontable.diametro','ejeDesmontable.diametro'],['ejeDesmontable.diametroCabeza','ejeDesmontable.diametroCabeza'],['retencionDesmontable.diametroExterior','retencionDesmontable.diametroExterior'],['retencionDesmontable.espesor','retencionDesmontable.espesor']],
      interfaz:'Escala uniforme editable en porcentaje; se muestra la envolvente montada y se escalan las dos hojas y la tornillería representada.',
      soloFuente:'La API bisagraInteriorP00 publica los parámetros geométricos nombrados y conserva el pasador desmontable con seguro en C. El visor usa como alternativa un tornillo M3 y una tuerca aproximados; sus cotas no son las de ese pasador. Los SCAD guardados y el barrido del pasador no validan la alternativa M3 del visor.',
      ausencia:'Las cotas del pasador y del seguro corresponden a su variante histórica, no al tornillo y tuerca del visor.',
      a1:'El máximo se calcula sobre la envolvente del conjunto montado dentro de la referencia A1; confirmar orientación y laminado.',
      montaje:'La escala modifica las hojas, agujeros y tornillería representada, pero no adapta la preparación de la placa ni la caja.',
      vista:'«Separar hojas» desplaza hojas, tornillo y tuerca solo para inspección; cámara y rotación también son controles de vista.',
      fuentes:[{href:'bisagra-interior-p00.js',texto:'API P00-B02 vigente'},{href:'p00-b02-pasador.scad',texto:'SCAD anterior'}]
    },
    {
      id:'bisagra-b01', nombre:'P00-B01 · Bisagra exterior', api:'bisagraP00', params:[['eje','eje']],
      interfaz:'Escala uniforme editable en porcentaje; se muestra la envolvente montada y se escalan hojas y pasador.',
      soloFuente:'La API publica la posición del eje y datos de las hojas, pero no una envolvente completa.',
      ausencia:'La preparación de placa P00-P no se adapta automáticamente a la escala.',
      a1:'El máximo se calcula sobre la envolvente del conjunto montado dentro de la referencia A1; confirmar orientación y laminado.',
      montaje:'La escala modifica las hojas, agujeros y pasador, pero no cambia la preparación de la placa.',
      vista:'«Separar hojas» solo desplaza hojas y pasador en la vista; las cámaras y el giro son controles de inspección.',
      fuentes:[{href:'bisagra-p00.js',texto:'API P00-B01'},{href:'p00-b01-hoja-fija.scad',texto:'SCAD hoja fija'},{href:'p00-b01-hoja-movil.scad',texto:'SCAD hoja móvil'}]
    },
    {
      id:'soporte-motor', nombre:'P00-SM01 · Cuna de motor', archivo:'p00-sm01-cuna-v07.scad',
      campos:['largo','ancho','alto','motor_d','juego_d','orejeta_salida','orejeta_espesor','agujero_d','cierre_d','cierre_y','tuerca_entre_caras','tuerca_profundidad'],
      interfaz:'No hay cotas editables en el visor.',
      soloFuente:'Parámetros de la cuna disponibles solo en SCAD y en su ficha; las dimensiones del motor representado son una referencia documental.',
      a1:'No hay acción de dimensionado máximo ni preset A1.',
      montaje:'El visor aislado no altera la geometría de montaje. La cuna y su interfaz siguen conceptuales.',
      vista:'Cámara, giro continuo y zoom solo cambian la vista.',
      fuentes:[{href:'p00-sm01-cuna-v07.scad',texto:'SCAD de la cuna'},{href:'p00-sm01-soporte-motor.md',texto:'Ficha de la cuna'},{href:'ficha-motor-nfp.html',texto:'Ficha del motor'}]
    },
    {
      id:'abrazadera-motor', nombre:'P00-SM01 · Abrazadera', archivo:'p00-sm01-abrazadera-v03.scad',
      campos:['largo','ancho','asiento_d','espesor_arco','pie_alto','extension_pie','cierre_y','cierre_d'],
      interfaz:'No hay cotas editables en el visor.',
      soloFuente:'Parámetros de arco, pies y pasos disponibles solo en SCAD; su acople con la cuna es documental y no está validado.',
      a1:'No hay acción de dimensionado máximo ni preset A1.',
      montaje:'La vista aislada no edita la abrazadera ni cambia su geometría de montaje.',
      vista:'Cámara, giro continuo y zoom solo cambian la vista.',
      fuentes:[{href:'p00-sm01-abrazadera-v03.scad',texto:'SCAD de la abrazadera'},{href:'p00-sm01-soporte-motor.md',texto:'Ficha P00-SM01'}]
    },
    {
      id:'composicion-caja', nombre:'Caja de la base · bastidor integrado', documento:true, archivo:'composicion-bastidor.md',
      interfaz:'No hay cotas de pieza editables en esta composición; reutiliza la geometría compartida.',
      soloFuente:'La envolvente y los módulos se documentan en composicion-bastidor.md y geometria-caja-bastidor.js: caja de 300 × 250 × 100 mm, sección de 20 × 20 mm, cuatro montantes y ocho listones.',
      a1:'No hay acción de dimensionado máximo ni preset. Los listones de 250 × 20 mm tienen orientación diagonal candidata (huella aproximada 191 × 191 mm); los de 200 × 20 mm caben alineados. La orientación y el laminado requieren comprobación.',
      montaje:'La geometría de bastidor y caja es fija; ningún control de esta composición cambia cotas, juntas o fijaciones.',
      vista:'Solo esqueleto, casillas de tapa/paredes/suelo/bastidor/marcas, separación y cámara/zoom cambian visibilidad, desplazamiento de inspección o vista.',
      fuentes:[{href:'composicion-bastidor.html',texto:'Vista enlazada de la caja con bastidor'},{href:'composicion-bastidor.md',texto:'Ficha C00-CAJA y bastidor'},{href:'geometria-caja-bastidor.js',texto:'Geometría compartida'}]
    },
    {
      id:'composicion-esqueleto', nombre:'C00-ESQ · Esqueleto de la caja', documento:true, archivo:'composicion-bastidor.md',
      interfaz:'No hay cotas editables; la geometría se carga desde la fuente compartida.',
      soloFuente:'La ficha y geometria-caja-bastidor.js describen envolvente 300 × 250 × 100 mm, sección de listón 20 × 20 mm, cuatro montantes y ocho listones.',
      a1:'No hay acción de dimensionado máximo. La fuente describe listones de 250 × 20 mm con orientación diagonal candidata (huella aproximada 191 × 191 mm); los de 200 × 20 mm caben alineados. Confirmación de laminado pendiente.',
      montaje:'La composición es fija; no hay controles que cambien las cotas o uniones del esqueleto.',
      vista:'Selector de pieza, separación, reunir, extracción de tornillos, casillas de tornillos y detalle frontal solo aíslan o desplazan elementos para inspección; cámara/zoom solo cambia la vista.',
      fuentes:[{href:'composicion-esqueleto.html',texto:'Vista del esqueleto'},{href:'composicion-bastidor.md',texto:'Ficha de geometría compartida'},{href:'geometria-caja-bastidor.js',texto:'Fuente geométrica'}]
    },
    {
      id:'composicion-placas-horizontales', nombre:'C00-PLH · Placas superior e inferior', medidas:'Cuatro módulos por cara; cada uno de 150 × 125 × 5 mm.',
      interfaz:'No hay cotas editables en la composición.',
      soloFuente:'Las dimensiones de módulo y encajes provienen de modelo-caja-p00.js y composicion-placas-horizontales.js.',
      a1:'No hay acción de dimensionado máximo ni preset. Los módulos de 150 × 125 mm se documentan como alineados dentro de 246 × 246 mm; el laminado requiere comprobación.',
      montaje:'La composición es fija; los controles no cambian cotas, encajes ni geometría exportable.',
      vista:'Mostrar/ocultar tapa o suelo, separación visual de módulos y cámaras solo cambian visibilidad, posición de inspección o cámara.',
      fuentes:[{href:'composicion-placas-horizontales.html',texto:'Vista de placas horizontales'},{href:'modelo-caja-p00.js',texto:'Geometría de módulos'}]
    },
    {
      id:'composicion-placa-lateral', nombre:'C00-LAT · Placa lateral', medidas:'Placa continua 240 × 90 × 5 mm; ocho posiciones de tornillo ilustrativas.',
      interfaz:'No hay cotas de pieza editables.',
      soloFuente:'Las dimensiones y las posiciones de tornillos están fijadas en composicion-placa-lateral.js y su HTML; los tornillos son representaciones de estudio.',
      a1:'No hay acción de dimensionado máximo ni preset. La placa de 240 × 90 mm se describe alineada en la referencia XY de 246 × 246 mm.',
      montaje:'La forma y los ocho puntos ilustrativos son fijos. El selector izquierdo/derecho cambia el lado y la colocación mostrados, no la forma de la placa.',
      vista:'El lado, separación para inspección, visibilidad de tornillos y cámaras cambian colocación, visibilidad o vista; no editan la pieza.',
      fuentes:[{href:'composicion-placa-lateral.html',texto:'Vista de placa lateral'},{href:'composicion-placa-lateral.js',texto:'Fuente de la vista'},{href:'composicion-bastidor.md',texto:'Ficha de composición'}]
    },
    {
      id:'motor-nfp', nombre:'Motor NFP con encoder', medidas:'Representación documental: cuerpo Ø37 × 57 mm, reductora Ø37 × 24 mm, encoder Ø32 × 8 mm y eje Ø6 × 12 mm provisional.',
      interfaz:'No hay cotas editables; el visor reproduce una geometría de referencia.',
      soloFuente:'Las medidas vienen del dibujo histórico del proyecto, no de un CAD del fabricante. La ficha NFP aporta la referencia del componente.',
      a1:'No hay acción de dimensionado máximo ni preset A1; no es una pieza imprimible del taller.',
      montaje:'No hay controles geométricos de montaje en esta ficha.',
      vista:'Cámara, rotación y zoom solo cambian la vista; no hay control de separación.',
      fuentes:[{href:'ficha-motor-nfp.html',texto:'Ficha del motor NFP'}]
    },
    {
      id:'probeta-placa-liston', nombre:'P00-PR06 · Placa y listón V0.2', archivo:'probetas/P00-PR06-placa-liston-v02.scad',
      campos:['longitud','seccion_y','seccion_z','espesor_placa','posiciones','pilotos','profundidad_piloto','diametro_paso','diametro_avellanado'],
      interfaz:'No hay cotas editables en el visor de la probeta.',
      soloFuente:'Dimensiones y pasos están solo en el SCAD V0.2. Su parámetro vista/separacion cambia el arreglo separado o montado del SCAD.',
      a1:'No hay acción de dimensionado máximo ni preset en la interfaz.',
      montaje:'No hay controles de montaje en la interfaz; los parámetros geométricos se cambian editando el SCAD.',
      vista:'El visor solo ofrece cámara y rotación. vista/separacion del SCAD cambia la disposición para inspección, no las cotas de las dos piezas.',
      fuentes:[{href:'probetas/P00-PR06-placa-liston-v02.scad',texto:'SCAD P00-PR06 V0.2'}]
    },
    {
      id:'probeta-union-listones', nombre:'P00-PR07 · Unión de listones V0.2', archivo:'probetas/P00-PR07-union-listones-v02.scad',
      campos:['seccion','largo_montante','largo_liston','altura_liston','diametro_paso','diametro_alojamiento','profundidad_alojamiento','piloto','profundidad_piloto','zona_xy_referencia'],
      interfaz:'No hay cotas editables en el visor de la probeta.',
      soloFuente:'Parámetros del cupón, fijación y referencia XY están en el SCAD V0.2; eje_z se deriva allí. No se editan desde esta interfaz.',
      a1:'El SCAD contiene comprobación estática de encaje hasta 246 × 246 mm, incluida la fórmula diagonal candidata; no ofrece acción para maximizar ni modificar la pieza desde el Taller.',
      montaje:'No hay controles de montaje en la interfaz; los parámetros de los cupones solo se cambian en SCAD.',
      vista:'El visor ofrece cámara y rotación. vista/separacion en el SCAD solo cambia la disposición separada o montada.',
      fuentes:[{href:'probetas/P00-PR07-union-listones-v02.scad',texto:'SCAD P00-PR07 V0.2'},{href:'probetas/P00-PR07-union-listones-v01.scad',texto:'SCAD V0.1 anterior'}]
    },
    {
      id:'probeta-empalme-liston', nombre:'P00-PR08 · Empalme de listón V0.1', archivo:'probetas/P00-PR08-empalme-liston-v01.scad',
      campos:['largo_macho','largo_hembra','seccion','solape','lengueta','holgura_nominal','centro_solape','diametro_paso','diametro_cabeza','piloto','profundidad_piloto'],
      interfaz:'No hay cotas editables en el visor. Es una probeta opcional y no forma parte del esqueleto predeterminado.',
      soloFuente:'Geometría y variable de zona XY están en el SCAD; vista/separacion define solo la colocación separada o montada.',
      a1:'No hay acción de dimensionado máximo ni preset en la interfaz. El SCAD conserva una referencia de 246 mm, pero no ofrece un control para maximizar la pieza.',
      montaje:'No hay controles de montaje en la interfaz; los parámetros del empalme se editan solo en SCAD.',
      vista:'El visor ofrece cámara y rotación; el modo vista/separacion del SCAD solo desplaza las partes para inspección.',
      fuentes:[{href:'probetas/P00-PR08-empalme-liston-v01.scad',texto:'SCAD P00-PR08 V0.1'},{href:'composicion-bastidor.md',texto:'Ficha del esqueleto y estado opcional de PR08'}]
    },
    {
      id:'probeta-asiento', nombre:'P00-PR05 · Asiento de motor', archivo:'probetas/P00-PR05-asiento-motor-v02.scad',
      campos:['largo','ancho','alto','diametro_nominal','juegos','hueco'],
      interfaz:'No hay cotas editables; el visor muestra una aproximación fija.',
      soloFuente:'Las variantes V0.1 y V0.2 publican dimensiones y parámetros en sus SCAD; la ficha visible incluye las dos versiones.',
      a1:'No hay acción de dimensionado máximo ni preset A1.',
      montaje:'No hay controles de montaje ni edición geométrica en el visor.',
      vista:'Cámara y rotación solo cambian la vista.',
      fuentes:[{href:'probetas/P00-PR05-asiento-motor.scad',texto:'SCAD P00-PR05 V0.1'},{href:'probetas/P00-PR05-asiento-motor-v02.scad',texto:'SCAD P00-PR05 V0.2'}]
    },
    {
      id:'probeta-union', nombre:'P00-PR04 · Unión y fijación', archivo:'probetas/P00-PR04-union-concepto.scad',
      campos:['largo','ancho','espesor','avance','ancho_lengua','alto_lengua','holgura_lateral_total','holgura_vertical','diametro_paso','diametro_piloto','diametro_asiento','profundidad_asiento','profundidad_piloto','separacion'],
      interfaz:'No hay cotas editables; el visor muestra la aproximación de dos piezas separadas.',
      soloFuente:'P00-PR04 V0.1 y V0.2 publican cotas y holguras en SCAD; vista/separacion solo cambia la disposición de impresión o inspección.',
      a1:'No hay acción de dimensionado máximo ni preset A1.',
      montaje:'No hay controles de montaje en la interfaz; las variantes se modifican fuera del Taller, en SCAD.',
      vista:'Cámara y rotación solo cambian la vista. La separación del visor está fijada; el parámetro vista/separacion del SCAD solo altera el arreglo de las piezas.',
      fuentes:[{href:'probetas/P00-PR04-union-concepto.scad',texto:'SCAD P00-PR04 V0.1'},{href:'probetas/P00-PR04-union-v02.scad',texto:'SCAD P00-PR04 V0.2'},{href:'probetas/P00-PR04-union-v02.md',texto:'Ficha V0.2'}]
    },
    {
      id:'probeta-taladros', nombre:'P00-PR01 · Taladros de referencia', archivo:'probetas/P00-PR01-taladros.scad',
      campos:['ancho','fondo','espesor','diametros'],
      interfaz:'No hay cotas editables en el visor.',
      soloFuente:'Dimensiones de placa y serie de diámetros disponibles solo en el SCAD.',
      a1:'No hay acción de dimensionado máximo ni preset A1.',
      montaje:'No hay controles de montaje en el visor; es una muestra comparativa, no un diseño de taladro para el robot.',
      vista:'Cámara y rotación solo cambian la vista.',
      fuentes:[{href:'probetas/P00-PR01-taladros.scad',texto:'SCAD P00-PR01'},{href:'probetas/P00-PR01-ficha.pdf',texto:'Ficha P00-PR01'}]
    },
    {
      id:'probeta-encaje', nombre:'P00-PR02 · Lengüeta y canal', archivo:'probetas/P00-PR02-encaje.scad',
      campos:['holgura','ancho_macho','largo','alto','base','separacion'],
      interfaz:'No hay cotas editables en el visor.',
      soloFuente:'Dimensiones y holgura de la probeta están solo en el SCAD.',
      a1:'No hay acción de dimensionado máximo ni preset A1.',
      montaje:'No hay controles de montaje en la interfaz; la probeta no representa todavía una unión atornillada del robot.',
      vista:'Cámara y rotación solo cambian la vista. La separación está fijada en el modelo de la probeta.',
      fuentes:[{href:'probetas/P00-PR02-encaje.scad',texto:'SCAD P00-PR02'},{href:'probetas/P00-PR02-ficha.pdf',texto:'Ficha P00-PR02'}]
    },
    {
      id:'probeta-barra', nombre:'P00-PR03 · Barra de comparación', archivo:'probetas/P00-PR03-barra.scad',
      campos:['largo','ancho','espesor'],
      interfaz:'No hay cotas editables en el visor.',
      soloFuente:'Largo, ancho y espesor están solo en el SCAD.',
      a1:'No hay acción de dimensionado máximo ni preset A1.',
      montaje:'No hay controles de montaje; es una muestra comparativa no normalizada.',
      vista:'Cámara y rotación solo cambian la vista.',
      fuentes:[{href:'probetas/P00-PR03-barra.scad',texto:'SCAD P00-PR03'},{href:'probetas/P00-PR03-ficha.pdf',texto:'Ficha P00-PR03'}]
    },
    {
      id:'robot-modular-v00', nombre:'Robot modular completo V00 · antecedente',
      medidas:'Base de 400 × 400 mm; planchas inferior/superior de 4 y 6 mm; laterales/trasera de 3 mm; cotas documentales de 97 mm a bandeja, 127 mm al eje y 273 mm al plato.',
      interfaz:'No hay cotas dimensionales editables. Geometría y dimensiones son valores documentales o están codificados en el visor histórico.',
      soloFuente:'El visor histórico y su JavaScript contienen los parámetros de articulación, perfiles y componentes; no publica una API dimensional reutilizable.',
      a1:'No hay acción de dimensionado máximo ni preset. La base fija de 400 × 400 mm supera la zona XY de referencia de 246 × 246 mm.',
      montaje:'El deslizador de retranqueo del primer eje mueve su posición dentro del conjunto; los ángulos de ejes y giro de columna cambian la pose, no las cotas de las piezas.',
      vista:'Vistas por subsistema, separación general o de tracción, extracción del cassette y visibilidad de paneles solo cambian la inspección. «Pinzas al frente» y «Poner giros a cero» aplican poses.',
      fuentes:[{href:'../../Robot_Modular/modelos_3d/robot_modular_brazos_pinzas_base.html',texto:'Visor histórico V00 y valores documentales'}]
    }
  ];
  // Los bloques «Dimensiones» de cada pieza (taller-3d.js) reutilizan estos datos documentados.
  window.datosDimensionesTaller = Object.freeze(piezas);
  const tabla = document.getElementById('tabla-dimensiones');
  const filasCobertura = document.getElementById('filas-cobertura');
  const resumen = document.getElementById('resumen-cobertura');
  const panel = document.getElementById('listado-dimensiones');
  const taller = document.querySelector('.espacio-taller');
  const botonAbrir = document.getElementById('abrir-dimensiones');
  const paleta = document.getElementById('paleta-filamentos');
  let solicitudRender = 0;
  function leer(texto, campo) {
    const nombre = campo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const patron = new RegExp('(?:^|[;,{\\n])\\s*(?:const\\s+)?' + nombre + '\\s*[:=]\\s*(\\[[^\\]]+\\]|-?\\d+(?:\\.\\d+)?)', 'm');
    return texto.match(patron)?.[1] || null;
  }
  function leerParametro(api, ruta) {
    return ruta.split('.').reduce((valor, clave) => valor == null ? undefined : valor[clave], api);
  }
  function dimensionesDeFicha(texto) {
    const exterior=texto.match(/envolvente exterior de\s+([\d.]+)\s*×\s*([\d.]+)\s*×\s*([\d.]+)\s*mm/i);
    const placas=texto.match(/placas nominales de\s+([\d.]+)\s*mm/i);
    const listones=texto.match(/listones de sección\s+([\d.]+)\s*×\s*([\d.]+)\s*mm/i);
    if(!exterior || !placas || !listones)return null;
    return `Envolvente exterior: ${exterior[1]} mm × ${exterior[2]} mm × ${exterior[3]} mm · espesor nominal de placa: ${placas[1]} mm · sección de listón: ${listones[1]} mm × ${listones[2]} mm`;
  }
  function linea(articulo, etiqueta, texto) {
    const parrafo = document.createElement('p');
    const fuerte = document.createElement('strong');
    fuerte.textContent = etiqueta + ': ';
    parrafo.append(fuerte, document.createTextNode(texto || 'No documentado en las fuentes inspeccionadas.'));
    articulo.append(parrafo);
  }
  function abrirPieza(enlace) {
    enlace.addEventListener('click', evento => {
      evento.preventDefault();
      cerrar();
      history.pushState(null, '', enlace.hash);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  }
  function ficha(pieza, nominal, calculada) {
    const articulo = document.createElement('article');
    articulo.className = 'dimension-ficha';
    const titulo = document.createElement('h3');
    titulo.textContent = pieza.nombre;
    articulo.append(titulo);
    const estado = pieza.seccion?.dataset?.estado || 'estado no indicado';
    linea(articulo, 'Estado', estado + '. Validación física: no ensayada.');
    linea(articulo, 'Cotas nominales y parámetros leídos', nominal);
    linea(articulo, 'Cotas calculadas', calculada);
    if (pieza.id) {
      const acceso = document.createElement('a');
      acceso.href = '#' + pieza.id;
      acceso.textContent = 'Abrir esta pieza en la navegación';
      abrirPieza(acceso);
      articulo.append(acceso);
    }
    for (const fuente of pieza.fuentes || []) {
      const enlace = document.createElement('a');
      enlace.href = fuente.href;
      enlace.textContent = fuente.texto;
      enlace.target = '_blank';
      enlace.rel = 'noopener';
      articulo.append(enlace);
    }
    return articulo;
  }
  function campoCobertura(lista, etiqueta, texto) {
    const grupo = document.createElement('div');
    grupo.className = 'cobertura-detalle';
    const titulo = document.createElement('dt');
    titulo.textContent = etiqueta;
    const valor = document.createElement('dd');
    valor.textContent = texto || 'No documentado en las fuentes inspeccionadas.';
    grupo.append(titulo, valor);
    lista.append(grupo);
  }
  function filaCobertura(pieza) {
    const ficha = document.createElement('article');
    ficha.className = 'cobertura-ficha';
    const titulo = document.createElement('h4');
    const acceso = document.createElement('a');
    acceso.href = '#' + pieza.id;
    acceso.textContent = pieza.nombre;
    abrirPieza(acceso);
    titulo.append(acceso);
    const estado = document.createElement('p');
    estado.textContent = (pieza.seccion?.dataset?.estado || 'estado no indicado') + ' · #' + pieza.id;
    const detalles = document.createElement('dl');
    detalles.className = 'cobertura-detalles';
    campoCobertura(detalles, 'Editable en la interfaz', pieza.interfaz);
    campoCobertura(detalles, 'Fijado en SCAD, API, código o documentación', pieza.soloFuente);
    campoCobertura(detalles, 'A1 · Ajuste máximo y encaje en XY (246 × 246 mm)', pieza.a1);
    campoCobertura(detalles, 'Montaje y pose', pieza.montaje);
    campoCobertura(detalles, 'Vista e inspección', pieza.vista);
    ficha.append(titulo, estado, detalles);
    return ficha;
  }
  function fichaImpresion() {
    const articulo = document.createElement('article');
    articulo.className = 'dimension-ficha';
    const titulo = document.createElement('h3');
    titulo.textContent = 'Capacidad de impresión · Bambu Lab A1';
    articulo.append(titulo);
    const config = window.tallerImpresionA1;
    linea(articulo, 'Fabricante y modelo', config ? config.fabricante + ' ' + config.modelo : 'Fuente común no cargada.');
    linea(articulo, 'Volumen nominal', config ? config.volumenNominalMm.x + ' × ' + config.volumenNominalMm.y + ' × ' + config.volumenNominalMm.z + ' mm' : 'Ausente.');
    linea(articulo, 'Zona XY de referencia', config ? config.zonaReferenciaXYmm + ' × ' + config.zonaReferenciaXYmm + ' mm, con margen de ' + config.margenXYmm + ' mm por lado' : 'Ausente.');
    linea(articulo, 'Orientación', 'Una huella diagonal es candidata: hay que confirmar adhesión y laminado en Bambu Studio.');
    const fuente = document.createElement('a');
    fuente.href = '../impresion-a1.js';
    fuente.textContent = 'Fuente común de impresión A1';
    fuente.target = '_blank';
    fuente.rel = 'noopener';
    articulo.append(fuente);
    return articulo;
  }
  function renderizarPaleta() {
    paleta.replaceChildren();
    const config=window.tallerImpresionA1;
    if(!config?.filamentosPropuestos){
      paleta.textContent='No se pudo cargar la clave de filamentos propuesta.';
      return;
    }
    for(const filamento of config.filamentosPropuestos){
      const articulo=document.createElement('article'); articulo.className='filamento-ficha';
      const muestra=document.createElement('span'); muestra.className='filamento-muestra';
      muestra.style.backgroundColor=filamento.hexVista;
      muestra.setAttribute('aria-hidden','true'); articulo.append(muestra);
      const detalle=document.createElement('div');
      const nombre=document.createElement('h4'); nombre.textContent=`${filamento.material} · ${filamento.color}`; detalle.append(nombre);
      const codigo=document.createElement('p'); codigo.textContent=`Código de color: ${filamento.codigo}`; detalle.append(codigo);
      const uso=document.createElement('p'); uso.textContent=filamento.uso; detalle.append(uso);
      articulo.append(detalle); paleta.append(articulo);
    }
  }
  async function medidasDePieza(pieza) {
    if (pieza.vivo) {
      return {
        nominal: 'Borrador y cotas actuales consultables en el editor; este panel no lee el estado del iframe.',
        calculada: 'El panel no ejecuta ni mide la geometría del visor.'
      };
    }
    if (pieza.api) {
      const api = window[pieza.api];
      const nominal = pieza.params.map(([nombre, ruta]) => {
        const valor = leerParametro(api, ruta);
        return Number.isFinite(valor) ? nombre + ': ' + valor + ' mm' : null;
      }).filter(Boolean).join(' · ');
      return {
        nominal: nominal || 'API no disponible o sin valores numéricos publicados.',
        calculada: pieza.ausencia || 'La API no publica una envolvente calculada completa.'
      };
    }
    if (pieza.medidas) {
      return { nominal: pieza.medidas, calculada: pieza.calculada || 'La fuente no publica una envolvente calculada adicional.' };
    }
    if (!pieza.archivo) {
      return { nominal: null, calculada: 'No hay dimensiones calculadas publicadas.' };
    }
    try {
      const respuesta = await fetch(pieza.archivo);
      if (!respuesta.ok) throw Error('HTTP ' + respuesta.status);
      const texto = await respuesta.text();
      if (pieza.documento) {
        return {
          nominal: dimensionesDeFicha(texto) || 'La ficha no contiene una envolvente que se pueda extraer automáticamente.',
          calculada: 'La ficha no publica una dimensión calculada reutilizable.'
        };
      }
      const valores = (pieza.campos || []).map(campo => {
        const valor = leer(texto, campo);
        if (valor === null) return null;
        const numericos = valor.startsWith('[')
          ? valor.slice(1, -1).split(',').map(x => x.trim() + ' mm').join(', ')
          : valor + ' mm';
        return campo + ': ' + numericos;
      }).filter(Boolean);
      const noLeidos = (pieza.campos || []).filter(campo => leer(texto, campo) === null);
      return {
        nominal: valores.join(' · ') || null,
        calculada: noLeidos.length
          ? 'Sin extraer ' + noLeidos.join(', ') + '; la fuente usa expresiones o no publica un valor literal.'
          : 'La fuente no calcula una envolvente adicional.'
      };
    } catch (error) {
      return {
        nominal: 'No se pudo leer ' + pieza.archivo + ' (' + error.message + ').',
        calculada: 'No disponible.'
      };
    }
  }
  async function renderizar() {
    const renderActual = ++solicitudRender;
    tabla.replaceChildren();
    filasCobertura?.replaceChildren();
    renderizarPaleta();
    tabla.append(fichaImpresion());
    const secciones = [...document.querySelectorAll('#contenido > section.pieza')];
    const porId = new Map(piezas.map(pieza => [pieza.id, pieza]));
    const faltantes = secciones.filter(seccion => !porId.has(seccion.id));
    if (resumen) {
      resumen.textContent = secciones.length + ' piezas en la navegación actual; cobertura descrita para ' +
        (secciones.length - faltantes.length) + ' de ellas.' +
        (faltantes.length ? ' Falta documentar: ' + faltantes.map(seccion => seccion.dataset.nombre || seccion.id).join(', ') + '.' : '');
    }
    for (const seccion of secciones) {
      if (renderActual !== solicitudRender) return;
      const definicion = porId.get(seccion.id);
      const pieza = definicion
        ? Object.assign({}, definicion, { seccion })
        : {
          id: seccion.id,
          nombre: seccion.dataset.nombre || seccion.id,
          seccion,
          interfaz: 'Pendiente de auditar.',
          soloFuente: 'Pendiente de auditar.',
          a1: 'Pendiente de auditar.',
          montaje: 'Pendiente de auditar.',
          vista: 'Pendiente de auditar.'
        };
      filasCobertura?.append(filaCobertura(pieza));
      const medidas = await medidasDePieza(pieza);
      if (renderActual !== solicitudRender) return;
      tabla.append(ficha(pieza, medidas.nominal, medidas.calculada));
    }
  }
  function abrir(){panel.hidden=false;taller.hidden=true;renderizar();document.getElementById('titulo-dimensiones').focus();}
  function cerrar(){solicitudRender += 1;panel.hidden=true;taller.hidden=false;botonAbrir.focus();}
  document.getElementById('abrir-dimensiones').addEventListener('click',abrir);
  document.getElementById('cerrar-dimensiones').addEventListener('click',cerrar);
})();
