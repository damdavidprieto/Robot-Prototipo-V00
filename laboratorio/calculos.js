/* Modelo educativo ideal. Fuentes y condiciones: analisis-v01.md y costes-fuentes.md. */
(function () {
  "use strict";
  const impresora = window.tallerImpresionA1 || (typeof module !== "undefined" && module.exports ? require("./impresion-a1.js") : null);
  if (!impresora) throw new Error("Debe cargarse impresion-a1.js antes de calculos.js.");
  const campo = (id, etiqueta, unidad, valor, min, max, paso, ayuda) =>
    ({ id, etiqueta, unidad, valor, min, max, paso, ayuda });
  const campos = [
    campo("masaBase", "Masa sin carga", "kg", 5, 0.1, 1000, 0.1, "Escenario ilustrativo: incluye batería y todos los componentes; pesar el conjunto."),
    campo("carga", "Carga transportada", "kg", 0, 0, 1000, 0.1, "Escenario; no representa carga útil admisible."),
    campo("diametro", "Diámetro de rueda", "mm", 80, 1, 2000, 1, "Escenario compacto Ø80; medir diámetro efectivo bajo carga."),
    campo("via", "Separación entre ruedas", "mm", 220, 1, 3000, 1, "Compacto 01 en vista montada: centros a ±110 mm. Escenario ilustrativo, no cota aprobada; el despiece visual cambia la separación."),
    campo("rpmIzquierda", "Rueda izquierda", "rpm", 100, -10000, 10000, 1, "Consigna o medida en rueda. 100 rpm procede de referencia en vacío; no garantiza velocidad bajo carga."),
    campo("rpmDerecha", "Rueda derecha", "rpm", 100, -10000, 10000, 1, "Velocidad de rueda, después de la reductora; sin deslizamiento."),
    campo("velocidadObjetivo", "Velocidad objetivo", "m/s", 0.3, 0, 20, 0.01, "Escenario para calcular rpm y potencia mecánica de avance recto."),
    campo("pendiente", "Pendiente longitudinal", "°", 0, 0, 60, 0.1, "Subida; no modela frenado ni descenso regenerativo."),
    campo("crr", "Resistencia a rodadura", "", 0.03, 0, 1, 0.001, "Supuesto ilustrativo; medir sobre el suelo real."),
    campo("aceleracion", "Aceleración de avance", "m/s²", 0.2, 0, 10, 0.01, "Escenario rectilíneo; excluye giro, choque y arranque ante obstáculos."),
    campo("eficienciaTransmision", "Eficiencia de transmisión adicional", "%", 100, 1, 100, 1, "Solo una transmisión entre un eje intermedio y la rueda; no aplicar a un par ya especificado en rueda."),
    campo("parContinuo", "Par continuo disponible por rueda", "N·m", "", 0.001, 10000, 0.001, "Opcional: dato continuo fiable en salida a la velocidad y temperatura de trabajo; nunca par de bloqueo."),
    campo("kt", "Constante de par efectiva en rueda", "N·m/A", "", 0.0001, 1000, 0.0001, "Opcional: calibración par/corriente en salida, incluidas reductora y pérdidas; no usar Kt del rotor directamente."),
    campo("corrienteVacio", "Corriente en vacío por motor", "A", "", 0, 1000, 0.01, "Opcional: a tensión y velocidad de trabajo; necesaria junto a la constante efectiva."),
    campo("energia", "Energía nominal de batería", "Wh", 40, 0.1, 100000, 0.1, "Ejemplo ilustrativo; ninguna batería seleccionada."),
    campo("utilizable", "Fracción utilizable", "%", 80, 1, 100, 1, "Escenario; depende de batería, BMS, descarga y envejecimiento."),
    campo("eficienciaEnergia", "Eficiencia energética", "%", 85, 1, 100, 1, "Escenario: pérdidas entre batería y punto donde se mide la potencia media. Usar 100% si esta se mide en batería."),
    campo("potenciaMedia", "Potencia media total", "W", 20, 0.01, 100000, 0.1, "Ejemplo, no inferida del par: medir ciclo completo, control y auxiliares incluidos."),
    campo("tension", "Tensión de trabajo", "V", 12, 0.1, 1000, 0.1, "Escenario; permite estimar corriente media desde potencia medida en batería."),
    campo("alturaCG", "Altura del centro de gravedad cargado", "mm", "", 1, 3000, 1, "Opcional: medir con la carga; no usar altura exterior del robot."),
    campo("distanciaBorde", "Distancia del CG al borde cuesta abajo", "mm", "", 1, 3000, 1, "Opcional: proyección del CG al límite real del polígono de apoyos, en dirección de la pendiente; incluye rueda loca."),
    campo("adherencia", "Coeficiente de adherencia", "", "", 0.001, 3, 0.01, "Opcional: ensayo rueda/suelo; varía con suciedad y humedad."),
    campo("fraccionMotriz", "Peso normal en ruedas motrices", "%", "", 1, 100, 1, "Opcional: porcentaje medido para esta carga y pendiente; no asumir reparto uniforme con rueda loca."),
    campo("piezaX", "Envolvente pieza X", "mm", 80, 0.1, 3000, 0.1, "Escenario Ø80; dimensión de impresión orientada, incluidos salientes."),
    campo("piezaY", "Envolvente pieza Y", "mm", 80, 0.1, 3000, 0.1, "Escenario de rueda; no constituye un modelo estructural."),
    campo("piezaZ", "Envolvente pieza Z", "mm", 20, 0.1, 3000, 0.1, "Espesor ilustrativo, no diseño validado."),
    campo("margenImpresion", "Margen por lado XY", "mm", impresora.margenXYmm, 0, 90, 0.5, `Reserva para brim/soportes. Bambu Lab ${impresora.modelo}: volumen nominal ${impresora.volumenNominalMm.x} × ${impresora.volumenNominalMm.y} × ${impresora.volumenNominalMm.z} mm; referencia XY ${impresora.zonaReferenciaXYmm} × ${impresora.zonaReferenciaXYmm} mm con este margen.`),
    campo("despeje", "Despeje previsto bajo el eje", "mm", 20, 0, 2000, 1, "Escenario: comparar con radio; no demuestra que se puedan superar escalones.")
  ];
  function calcular(valores) {
    const v = {}, resultados = [];
    const agregar = (grupo, nombre, valor, unidad, detalle) => resultados.push({ grupo, nombre, valor, unidad, detalle });
    const entrada = valores && typeof valores === "object" ? valores : {};
    campos.forEach(c => {
      const dato = Object.prototype.hasOwnProperty.call(entrada, c.id) ? entrada[c.id] : c.valor;
      if ((dato === "" || dato === null || dato === undefined) && c.valor === "") { v[c.id] = null; return; }
      const n = typeof dato === "number" ? dato : typeof dato === "string" && dato.trim() !== "" ? Number(dato) : NaN;
      if (!Number.isFinite(n) || n < c.min || n > c.max) agregar("Entradas", c.etiqueta, "Entrada inválida", c.unidad, `Introducir un número entre ${c.min} y ${c.max}.`);
      else v[c.id] = n;
    });
    if (resultados.length) return resultados;
    const g = 9.81, masa = v.masaBase + v.carga, r = v.diametro / 2000;
    const theta = v.pendiente * Math.PI / 180;
    const wi = v.rpmIzquierda * Math.PI / 30, wd = v.rpmDerecha * Math.PI / 30;
    const velocidad = r * (wd + wi) / 2, giro = r * (wd - wi) / (v.via / 1000);
    const fuerza = masa * (g * (Math.sin(theta) + v.crr * Math.cos(theta)) + v.aceleracion);
    const parIdeal = fuerza * r / 2, par = parIdeal / (v.eficienciaTransmision / 100);
    agregar("Movimiento", "Velocidad del centro", velocidad, "m/s", "Cinemática ideal sin deslizamiento; rpm en rueda, no rotor.");
    agregar("Movimiento", "Velocidad angular", giro, "rad/s", "Positiva cuando la rueda derecha avanza más rápido.");
    agregar("Movimiento", "Radio de giro firmado", Math.abs(giro) < 1e-12 ? "Recta (radio infinito)" : velocidad / giro, "m", "Respecto al centro del eje; cero significa giro sobre sí mismo.");
    agregar("Movimiento", "Rpm para velocidad objetivo", v.velocidadObjetivo * 30 / (Math.PI * r), "rpm", "Ambas ruedas en avance recto; disponibilidad bajo carga pendiente de ensayo.");
    agregar("Carga y par", "Masa total del escenario", masa, "kg", "No es una capacidad de carga certificada: faltan estructura, fatiga, apoyos y ensayos.");
    agregar("Carga y par", "Fuerza de avance requerida", fuerza, "N", "m·g·(sin θ + Crr·cos θ) + m·a. Reparto ideal entre dos ruedas.");
    agregar("Carga y par", "Par ideal por rueda", parIdeal, "N·m", "F·r/2; sin pérdidas ni margen.");
    agregar("Carga y par", "Par requerido antes de transmisión adicional", par, "N·m", "F·r/(2·eficiencia); solo para un eje anterior a una transmisión adicional, a velocidad correspondiente. No es par en rueda.");
    agregar("Carga y par", "Potencia mecánica de avance", fuerza * v.velocidadObjetivo, "W", "F·v objetivo; no equivale al consumo eléctrico ni al pico de arranque.");
    agregar("Carga y par", "Relación par disponible/requerido", v.parContinuo === null ? "Falta par continuo fiable" : parIdeal === 0 ? "Demanda nula en este escenario" : v.parContinuo / parIdeal, "", "Compara par disponible y requerido en la rueda. Una relación mayor que 1 no valida motor, curva par/velocidad, ciclo térmico, driver ni ensayos.");
    agregar("Corriente", "Corriente aproximada por motor", v.kt === null || v.corrienteVacio === null ? "Faltan Kt efectiva y/o corriente en vacío" : v.corrienteVacio + parIdeal / v.kt, "A", "Modelo local I≈I0+par ideal/Kt efectiva. Kt ya incluye pérdidas de reductora: no duplicarlas. No predice bloqueo ni transitorios.");
    const energia = v.energia * v.utilizable / 100 * v.eficienciaEnergia / 100;
    agregar("Energía", "Energía efectiva en punto de consumo", energia, "Wh", "Energía nominal × fracción utilizable × eficiencia; supuestos, no medición.");
    agregar("Energía", "Autonomía estimada", energia / v.potenciaMedia, "h", "Potencia media total en el mismo punto de consumo; validar con ciclo real. No garantiza recorrido.");
    agregar("Energía", "Corriente media equivalente en batería", v.potenciaMedia / (v.eficienciaEnergia / 100) / v.tension, "A", "P media/(eficiencia·V); tensión constante aproximada. No dimensiona fusible, BMS, driver ni cables.");
    agregar("Corriente", "Bloqueo histórico V00, dos motores", 26, "A", "Solo referencia 2×13 A a 12 V de analisis-v01.md; no corresponde al motor compacto ni se adapta a la tensión introducida. Excluye auxiliares.");
    agregar("Estabilidad", "Ángulo estático de vuelco geométrico", v.alturaCG === null || v.distanciaBorde === null ? "Faltan CG y polígono de apoyos" : Math.atan(v.distanciaBorde / v.alturaCG) * 180 / Math.PI, "°", "atan(distancia al borde/altura CG). Solo estático en la dirección indicada; no es pendiente segura. Aceleración, giro y carga móvil pueden volcar antes.");
    const adherencia = v.adherencia === null || v.fraccionMotriz === null ? null : v.adherencia * masa * g * Math.cos(theta) * v.fraccionMotriz / 100;
    agregar("Estabilidad", "Fuerza de adherencia disponible", adherencia === null ? "Faltan adherencia y/o reparto normal" : adherencia, "N", "μ·m·g·cos θ·fracción motriz. Requiere medición bajo estas condiciones.");
    agregar("Estabilidad", "Comparación de tracción", adherencia === null ? "Sin datos suficientes" : adherencia >= fuerza ? "Demanda dentro del límite ideal" : "Demanda supera adherencia estimada", "", "No garantiza agarre: no modela descarga dinámica de ruedas ni giro.");
    const x = v.piezaX + 2 * v.margenImpresion, y = v.piezaY + 2 * v.margenImpresion;
    const planta = impresora.comprobarRectanguloXY(v.piezaX, v.piezaY, v.margenImpresion);
    agregar("Impresión y medidas", "Envolvente con margen XY", `${x} × ${y} × ${v.piezaZ}`, "mm", `Comparación con Bambu Lab ${impresora.modelo}: orientación introducida, sin búsqueda de rotaciones ni anidado.`);
    const alturaOk = v.piezaZ <= impresora.volumenNominalMm.z;
    const huella = planta.huella ? planta.huella.map(n => Number(n.toFixed(1))).join(" × ") : "sin huella válida";
    agregar("Impresión y medidas", "Orientación geométrica candidata A1", planta.cabe && alturaOk ? `${planta.orientacion || "alineada"} · huella ${huella} mm` : alturaOk ? "Excede la zona XY de referencia" : "Excede la altura nominal de la A1", "", `La referencia XY es ${impresora.zonaReferenciaXYmm} × ${impresora.zonaReferenciaXYmm} mm y la altura nominal es ${impresora.volumenNominalMm.z} mm. Es una caja envolvente rectangular; no demuestra adhesión, orientación de polígonos ni laminado. Confirma la pieza en Bambu Studio. La rueda histórica Ø250 excede la referencia XY de ${impresora.zonaReferenciaXYmm} mm.`);
    agregar("Impresión y medidas", "Radio de rueda", r * 1000, "mm", "Límite geométrico superior del despeje si el chasis está bajo el eje; restar estructura y deformación.");
    agregar("Impresión y medidas", "Coherencia del despeje", v.despeje >= r * 1000 ? "Revisar: despeje igual o mayor que radio" : "Geométricamente posible; verificar modelo", "", "No calcula capacidad para superar obstáculos, estabilidad ni resistencia de la rueda.");
    agregar("Límites y seguridad", "Validación pendiente", "Concepto sin validar", "", "Faltan ensayos de masa/CG, suelo, tracción, frenado, temperaturas, picos eléctricos y carga estructural. Parada física, pérdida de comunicación, batería y protecciones requieren diseño y evaluación de riesgos; no se declara conformidad ni uso seguro.");
    agregar("Costes", "Presupuesto", "Pendiente de configuración y ofertas", "", "costes-fuentes.md contiene referencias históricas y candidatos; no hay presupuesto comparable, precios actuales ni disponibilidad confirmada. Este módulo no inventa costes.");
    return resultados;
  }
  window.calculosLaboratorio = { campos, calcular };
}());
