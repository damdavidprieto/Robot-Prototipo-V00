"use strict";

function elemento(etiqueta, contenido, clase) {
  const nodo = document.createElement(etiqueta);
  if (contenido !== undefined) nodo.textContent = contenido;
  if (clase) nodo.className = clase;
  return nodo;
}

const enlaces = [...document.querySelectorAll("nav[aria-label='Secciones'] a")];
function mostrarSeccion() {
  if (!enlaces.length) return;
  if (location.hash === "#diseno") history.replaceState(null, "", "#taller");
  const destino = enlaces.find(enlace => enlace.hash === location.hash) ?? enlaces[0];
  for (const enlace of enlaces) {
    const activo = enlace === destino;
    document.getElementById(enlace.hash.slice(1)).hidden = !activo;
    if (activo) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  }
}
window.addEventListener("hashchange", mostrarSeccion);
mostrarSeccion();

const moneda = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const numero = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 3 });
function precio(min, max) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return "Pendiente";
  return min === max ? moneda.format(min) : [moneda.format(min), moneda.format(max)].join(" a ");
}

function montarInventario() {
  const salida = document.getElementById("fichas");
  const piezas = window.inventarioLaboratorio?.piezas;
  if (!piezas) {
    salida.textContent = "No se pudo cargar el catálogo de piezas.";
    return;
  }
  const busqueda = document.getElementById("buscar");
  const selector = document.getElementById("categoria");
  const recuento = document.getElementById("recuento");
  const soloSeleccionadas = document.getElementById("solo-seleccionadas");
  const estadoLista = document.getElementById("estado-lista");
  const clave = "robot-laboratorio-lista-v1";
  const ids = new Set(piezas.map(pieza => pieza.id));
  let seleccionadas = new Set();
  try {
    const guardadas = JSON.parse(localStorage.getItem(clave) ?? "[]");
    if (Array.isArray(guardadas)) seleccionadas = new Set(guardadas.filter(id => ids.has(id)));
  } catch {
    estadoLista.textContent = "No se pudo recuperar tu lista del navegador.";
  }
  for (const categoria of [...new Set(piezas.map(pieza => pieza.categoria))].sort()) {
    const opcion = elemento("option", categoria);
    opcion.value = categoria;
    selector.append(opcion);
  }
  const normalizar = texto => texto.toLocaleLowerCase("es").normalize("NFD").replace(/\p{Diacritic}/gu, "");
  function mostrarRecuento(visibles) {
    recuento.textContent = visibles.length + " de " + piezas.length + " referencias · " +
      seleccionadas.size + " en tu lista de estudio";
  }
  function actualizar() {
    const consulta = normalizar(busqueda.value.trim());
    const visibles = piezas.filter(pieza => {
      const texto = [pieza.id, pieza.nombre, pieza.categoria, pieza.resumen, ...Object.values(pieza.detalles)];
      return (!soloSeleccionadas.checked || seleccionadas.has(pieza.id)) &&
        (!selector.value || pieza.categoria === selector.value) &&
        normalizar(texto.join(" ")).includes(consulta);
    });
    mostrarRecuento(visibles);
    salida.replaceChildren();
    for (const pieza of visibles) {
      const ficha = elemento("details", undefined, "ficha");
      ficha.append(elemento("summary", pieza.nombre + " · " + pieza.estado));
      ficha.append(elemento("p", pieza.resumen));
      const elegir = elemento("label", undefined, "casilla");
      const casilla = elemento("input");
      casilla.type = "checkbox";
      casilla.checked = seleccionadas.has(pieza.id);
      casilla.setAttribute("aria-label", "Incluir «" + pieza.nombre + "» en mi lista de estudio");
      elegir.append(casilla, "Incluir en mi lista de estudio");
      ficha.append(elegir);
      casilla.addEventListener("change", () => {
        if (casilla.checked) seleccionadas.add(pieza.id);
        else seleccionadas.delete(pieza.id);
        try {
          localStorage.setItem(clave, JSON.stringify([...seleccionadas]));
          estadoLista.textContent = "";
        } catch {
          estadoLista.textContent = "Tu lista solo se conservará mientras esté abierta esta página.";
        }
        if (soloSeleccionadas.checked) {
          actualizar();
          soloSeleccionadas.focus();
        } else mostrarRecuento(visibles);
      });
      const datos = elemento("dl");
      const campos = {
        "Referencia": pieza.id,
        "Versión": pieza.version,
        "Cantidad prevista": pieza.cantidad ?? "Pendiente",
        "Coste estimado por unidad": precio(pieza.precioMin, pieza.precioMax),
        "Masa por unidad": Number.isFinite(pieza.masaG) ? numero.format(pieza.masaG) + " g" : "Pendiente",
        ...pieza.detalles
      };
      for (const [titulo, valor] of Object.entries(campos)) {
        datos.append(elemento("dt", titulo), elemento("dd", valor));
      }
      ficha.append(datos);
      if (pieza.fuentes.length) {
        ficha.append(elemento("h3", "Fuentes y modelos"));
        const lista = elemento("ul");
        for (const fuente of pieza.fuentes) {
          const item = elemento("li");
          const enlace = elemento("a", fuente.titulo);
          enlace.href = new URL(fuente.url, document.querySelector("script[src*='datos-inventario.js']")?.src ?? location.href).href;
          item.append(enlace);
          lista.append(item);
        }
        ficha.append(lista);
      }
      salida.append(ficha);
    }
    if (!visibles.length) salida.append(elemento("p", soloSeleccionadas.checked ?
      "No hay piezas de tu lista que coincidan. Quita el filtro para consultar el catálogo." :
      "Prueba con otro nombre o tipo de pieza."));
  }
  busqueda.addEventListener("input", actualizar);
  selector.addEventListener("change", actualizar);
  soloSeleccionadas.addEventListener("change", actualizar);
  actualizar();
}

function montarCalculos() {
  const formulario = document.getElementById("entradas");
  const salida = document.getElementById("resultados");
  const calculadora = window.calculosLaboratorio;
  if (!calculadora) {
    salida.textContent = "No se pudo cargar la calculadora.";
    return;
  }
  const campos = elemento("fieldset", undefined, "cuadricula");
  campos.append(elemento("legend", "Valores principales"));
  const avanzados = elemento("details", undefined, "panel");
  const camposAvanzados = elemento("div", undefined, "cuadricula");
  avanzados.append(elemento("summary", "Ajustar tracción, estabilidad, energía e impresión"), camposAvanzados);
  const principales = new Set(["masaBase", "carga", "diametro", "velocidadObjetivo", "pendiente", "energia", "potenciaMedia"]);
  const entradas = new Map();
  for (const campo of calculadora.campos) {
    const etiqueta = elemento("label", campo.etiqueta + (campo.unidad ? " (" + campo.unidad + ")" : ""));
    const entrada = elemento("input");
    entrada.type = "number";
    entrada.name = campo.id;
    entrada.value = campo.valor ?? "";
    if (campo.min != null) entrada.min = campo.min;
    if (campo.max != null) entrada.max = campo.max;
    // Los pasos de ajuste no deben limitar las medidas que se pueden introducir.
    entrada.step = "any";
    etiqueta.append(entrada);
    if (campo.ayuda) etiqueta.append(elemento("small", campo.ayuda));
    (principales.has(campo.id) ? campos : camposAvanzados).append(etiqueta);
    entradas.set(campo.id, entrada);
  }
  formulario.append(campos, avanzados);
  formulario.addEventListener("invalid", evento => {
    if (camposAvanzados.contains(evento.target)) avanzados.open = true;
  }, true);
  const aplicar = elemento("button", "Actualizar estimaciones");
  aplicar.type = "submit";
  formulario.append(aplicar);
  salida.setAttribute("aria-live", "polite");
  function actualizar() {
    const valores = Object.fromEntries([...entradas].map(([id, entrada]) =>
      [id, entrada.value === "" ? undefined : entrada.valueAsNumber]));
    const resultados = calculadora.calcular(valores);
    const grupos = new Map();
    salida.replaceChildren();
    for (const dato of resultados) {
      if (!grupos.has(dato.grupo)) {
        const bloque = elemento("section", undefined, "panel");
        bloque.append(elemento("h3", dato.grupo));
        const cuadricula = elemento("div", undefined, "cuadricula");
        bloque.append(cuadricula);
        salida.append(bloque);
        grupos.set(dato.grupo, cuadricula);
      }
      const tarjeta = elemento("div");
      const valor = Number.isFinite(dato.valor) ? numero.format(dato.valor) : dato.valor ?? "Pendiente";
      tarjeta.append(elemento("strong", dato.nombre),
        elemento("div", valor + (dato.unidad ? " " + dato.unidad : ""), "dato"),
        elemento("small", dato.detalle));
      grupos.get(dato.grupo).append(tarjeta);
    }
  }
  formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    actualizar();
  });
  actualizar();
}

montarInventario();
montarCalculos();
const editor = document.getElementById("editor-piezas");
if (!editor) { /* el taller no incluye el editor antiguo */ }
else if (typeof window.montarVersionesPiezas === "function") window.montarVersionesPiezas(editor);
else editor.textContent = "No se pudo cargar el editor de piezas.";
