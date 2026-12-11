(function () {
  'use strict';
  var CLAVE = 'robot-laboratorio-placas-v1';
  var equipoA1 = window.tallerImpresionA1;
  if (!equipoA1) throw new Error('Debe cargarse impresion-a1.js antes de versiones-piezas.js.');
  window.montarVersionesPiezas = function (contenedor) {
    if (!contenedor || !contenedor.appendChild) throw new TypeError('Se requiere un contenedor.');
    var raiz = document.createElement('section');
    var datos = { esquema: 1, disenos: [] }, actual = null, campos = {};
    function nodo(tag, texto, padre) {
      var el = document.createElement(tag);
      if (texto !== undefined) el.textContent = texto;
      if (padre) padre.appendChild(el);
      return el;
    }
    nodo('p', 'Placa rectangular con cuatro taladros pasantes, simétricos respecto al centro. Medidas en mm. Cada guardado crea una versión; las anteriores se conservan.', raiz);
    nodo('p', 'Color de vista propuesto: PLA Basic gris · código 10103. La muestra en pantalla es aproximada.', raiz);
    var aviso = nodo('p', '', raiz); aviso.setAttribute('role', 'status');
    try {
      var guardado = localStorage.getItem(CLAVE);
      if (guardado) {
        var leido = JSON.parse(guardado);
        if (leido.esquema !== 1 || !Array.isArray(leido.disenos) || !leido.disenos.every(function (d) {
          return d && typeof d.id === 'string' && typeof d.nombre === 'string' && Array.isArray(d.versiones) && d.versiones.every(function (v) {
            return v && Number.isInteger(v.numero) && v.numero > 0 && typeof v.fecha === 'string' && v.parametros && ['ancho', 'alto', 'espesor', 'diametro', 'pasoX', 'pasoY'].every(function (k) { return typeof v.parametros[k] === 'number' && Number.isFinite(v.parametros[k]); });
          });
        })) throw new Error('Formato desconocido');
        datos = leido;
      }
    } catch (e) { aviso.textContent = 'No se pudo recuperar el almacenamiento local. Puedes trabajar y exportar JSON; el contenido previo no se sobrescribirá hasta que guardes.'; }
    var selector = nodo('select', undefined, raiz); selector.setAttribute('aria-label', 'Diseño guardado');
    var nuevo = nodo('button', 'Nuevo diseño', raiz); nuevo.type = 'button';
    var form = nodo('form', undefined, raiz);
    form.className = 'panel cuadricula';
    var etiqueta = nodo('label', 'Nombre del diseño ', form);
    var nombre = nodo('input', undefined, etiqueta); nombre.type = 'text'; nombre.maxLength = 100; nombre.value = 'Placa rectangular';
    var definiciones = [ ['ancho', 'Ancho', 100], ['alto', 'Alto', 80], ['espesor', 'Espesor', 5], ['diametro', 'Diámetro de taladro', 5], ['pasoX', 'Distancia entre centros horizontal', 70], ['pasoY', 'Distancia entre centros vertical', 50] ];
    definiciones.forEach(function (d) {
      var label = nodo('label', d[1] + ' (mm) ', form);
      var input = nodo('input', undefined, label); input.type = 'number'; input.step = 'any'; input.required = true; input.min = '0.01'; input.value = d[2]; campos[d[0]] = input;
    });
    var guardar = nodo('button', 'Guardar nueva versión', form); guardar.type = 'submit';
    var estado = nodo('p', '', raiz); estado.setAttribute('role', 'status');
    var compatibilidadA1 = nodo('p', '', raiz);
    nodo('p', 'Bambu Lab ' + equipoA1.modelo + ': volumen nominal ' + equipoA1.volumenNominalMm.x + ' × ' + equipoA1.volumenNominalMm.y + ' × ' + equipoA1.volumenNominalMm.z + ' mm. Para el plano XY, reservar ' + equipoA1.margenXYmm + ' mm por lado (' + equipoA1.zonaReferenciaXYmm + ' × ' + equipoA1.zonaReferenciaXYmm + ' mm de referencia); el encaje geométrico no acredita adhesión, laminado, resistencia ni fabricabilidad.', raiz);
    var dibujo = nodo('div', undefined, raiz);
    var exportar = nodo('button', 'Exportar todos los diseños (JSON)', raiz); exportar.type = 'button';
    nodo('h3', 'Versiones conservadas', raiz);
    var historial = nodo('div', undefined, raiz);
    function parametros() {
      var p = {}; definiciones.forEach(function (d) { p[d[0]] = campos[d[0]].valueAsNumber; }); return p;
    }
    function errores(p) {
      var lista = [];
      if (!Object.keys(campos).every(function (k) { return Number.isFinite(p[k]) && p[k] > 0; })) return ['Todas las medidas deben ser números positivos finitos.'];
      if (p.pasoX + p.diametro >= p.ancho) lista.push('Los taladros deben quedar dentro del ancho, con material hasta el borde.');
      if (p.pasoY + p.diametro >= p.alto) lista.push('Los taladros deben quedar dentro del alto, con material hasta el borde.');
      if (p.pasoX <= p.diametro || p.pasoY <= p.diametro) lista.push('Los taladros deben estar separados entre sí.');
      return lista;
    }
    function descargar(obj, archivo, tipo) {
      var url = URL.createObjectURL(new Blob([obj], { type: tipo }));
      var a = nodo('a', undefined, raiz); a.href = url; a.download = archivo; a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }
    function svg(p) {
      dibujo.replaceChildren();
      var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg');
      s.setAttribute('viewBox', '0 0 360 290'); s.setAttribute('width', '100%'); s.style.maxWidth = '640px'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Croquis acotado de placa con cuatro taladros. Unidades: milímetros.');
      function trazo(tag, attrs, texto) { var e = document.createElementNS(ns, tag); Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); if (texto) e.textContent = texto; s.appendChild(e); }
      var escala = Math.min(250 / p.ancho, 180 / p.alto), w = p.ancho * escala, h = p.alto * escala, x = (360 - w) / 2, y = 40;
      var gris = equipoA1.filamentosPropuestos.find(function (f) { return f.codigo === 10103; });
      trazo('rect', { x: x, y: y, width: w, height: h, fill: gris.hexVista, stroke: '#303b35' });
      [-1, 1].forEach(function (sx) { [-1, 1].forEach(function (sy) { trazo('circle', { cx: x + w / 2 + sx * p.pasoX * escala / 2, cy: y + h / 2 + sy * p.pasoY * escala / 2, r: p.diametro * escala / 2, fill: 'white', stroke: '#243b53' }); }); });
      trazo('line', { x1: x, y1: y + h + 15, x2: x + w, y2: y + h + 15, stroke: '#243b53' });
      trazo('text', { x: 180, y: y + h + 32, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12 }, 'Ancho ' + p.ancho + ' mm');
      trazo('text', { x: 180, y: 20, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12 }, 'Alto ' + p.alto + ' · espesor ' + p.espesor + ' mm');
      trazo('text', { x: 180, y: 267, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12 }, '4 × Ø ' + p.diametro + ' · pasos X/Y: ' + p.pasoX + ' / ' + p.pasoY + ' mm');
      dibujo.appendChild(s);
    }
    function actualizar() {
      var p = parametros(), fallos = errores(p);
      estado.textContent = fallos.length ? fallos.join(' ') : 'Geometría válida. Borrador: guarda para conservar una versión.';
      guardar.disabled = !!fallos.length || !nombre.value.trim();
      var planta = equipoA1.comprobarRectanguloXY(p.ancho, p.alto);
      compatibilidadA1.textContent = fallos.length ? 'A1: pendiente de geometría válida.' : (planta.cabe && p.espesor <= equipoA1.volumenNominalMm.z ? 'A1: orientación ' + (planta.orientacion || 'alineada') + ', huella candidata ' + planta.huella.map(function (n) { return n.toFixed(1); }).join(' × ') + ' mm. Confirma adhesión y laminado en Bambu Studio.' : 'A1: excede la zona XY de referencia o la altura nominal; revisa dimensiones o división.');
      if (!fallos.length) svg(p); else dibujo.replaceChildren();
    }
    function opciones() {
      selector.replaceChildren(); nodo('option', 'Seleccionar diseño…', selector).value = '';
      datos.disenos.forEach(function (d) { nodo('option', d.nombre, selector).value = d.id; }); selector.value = actual ? actual.id : '';
    }
    function cargar(p) { definiciones.forEach(function (d) { campos[d[0]].value = p[d[0]]; }); actualizar(); }
    function versiones() {
      historial.replaceChildren();
      if (!actual || !actual.versiones.length) { nodo('p', 'Todavía no hay versiones en este diseño.', historial); return; }
      actual.versiones.slice().reverse().forEach(function (v) {
        var fila = nodo('div', undefined, historial);
        fila.className = 'panel';
        var p = v.parametros;
        var fecha = new Date(v.fecha);
        nodo('h4', 'Versión ' + v.numero, fila);
        nodo('p', p.ancho + ' × ' + p.alto + ' × ' + p.espesor + ' mm · 4 taladros de Ø' + p.diametro + ' mm · separación ' + p.pasoX + ' × ' + p.pasoY + ' mm', fila);
        if (Number.isFinite(fecha.getTime())) nodo('p', fecha.toLocaleString('es-ES'), fila);
        var abrir = nodo('button', 'Usar como borrador', fila); abrir.type = 'button'; abrir.onclick = function () { cargar(v.parametros); };
        var json = nodo('button', 'Exportar versión JSON', fila); json.type = 'button'; json.onclick = function () { descargar(JSON.stringify({ esquema: 1, diseno: actual.nombre, version: v }, null, 2), 'placa-v' + v.numero + '.json', 'application/json'); };
        var scad = nodo('button', 'Exportar SCAD', fila); scad.type = 'button'; scad.disabled = errores(v.parametros).length > 0;
        scad.onclick = function () {
          var p = v.parametros;
          descargar('// Placa en mm. Versión ' + v.numero + '\n$fn=64;\ndifference() {\n  cube([' + [p.ancho, p.alto, p.espesor].join(',') + '], center=true);\n  for(x=[-1,1]) for(y=[-1,1])\n    translate([x*' + p.pasoX + '/2,y*' + p.pasoY + '/2,0]) cylinder(h=' + (p.espesor + 2) + ',d=' + p.diametro + ',center=true);\n}\n', 'placa-v' + v.numero + '.scad', 'text/plain');
        };
      });
    }
    form.addEventListener('input', actualizar);
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var p = parametros(); if (errores(p).length || !nombre.value.trim()) return;
      if (!actual) { actual = { id: Date.now().toString(36) + Math.random().toString(36).slice(2), nombre: nombre.value.trim(), versiones: [] }; datos.disenos.push(actual); }
      actual.versiones.push({ numero: actual.versiones.reduce(function (n, v) { return Math.max(n, v.numero); }, 0) + 1, fecha: new Date().toISOString(), parametros: p });
      try { localStorage.setItem(CLAVE, JSON.stringify(datos)); aviso.textContent = 'Versión guardada en este navegador. Exporta JSON para conservar una copia externa.'; }
      catch (err) { aviso.textContent = 'No se pudo persistir en localStorage. La versión sigue en esta sesión: exporta JSON antes de salir.'; }
      nombre.readOnly = true; opciones(); versiones(); actualizar();
    });
    selector.onchange = function () { actual = datos.disenos.find(function (d) { return d.id === selector.value; }) || null; nombre.value = actual ? actual.nombre : 'Placa rectangular'; nombre.readOnly = !!actual; if (actual && actual.versiones.length) cargar(actual.versiones[actual.versiones.length - 1].parametros); versiones(); actualizar(); };
    nuevo.onclick = function () { actual = null; nombre.readOnly = false; nombre.value = 'Placa rectangular'; definiciones.forEach(function (d) { campos[d[0]].value = d[2]; }); opciones(); versiones(); actualizar(); nombre.focus(); };
    exportar.onclick = function () { descargar(JSON.stringify(datos, null, 2), 'disenos-placas.json', 'application/json'); };
    contenedor.replaceChildren(raiz); opciones(); versiones(); actualizar();
  };
}());
