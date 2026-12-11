(() => {
  'use strict';
  const clave = 'p00-inventario-taller-v1';
  const base = document.currentScript ? document.currentScript.src : location.href;
  const ruta = archivo => new URL(archivo, base).href;
  const tipos = ['Material', 'Componente', 'Herramienta', 'Equipo'];
  const estados = ['Sin comprobar', 'Pedido confirmado; sin recepción', 'Disponible', 'Reservado', 'Agotado', 'Necesidad', 'Candidato'];
  const inicial = [
    ['Bambu Lab A1 base', 'Equipo', 'Pedido confirmado; sin recepción', 'Volumen nominal 256 × 256 × 256 mm; referencia XY 246 × 246 mm con 5 mm por lado. Boquilla inoxidable 0,4 mm incluida. Pedido confirmado; máquina no recibida ni disponible según el último registro.'],
    ['PLA Basic gris · 10103', 'Material', 'Pedido confirmado; sin recepción', '1 kg, bobina completa; inicio propuesto para iteraciones geométricas. No recibida; lote y propiedades impresas pendientes.'],
    ['PLA Basic negro · 10101', 'Material', 'Pedido confirmado; sin recepción', '1 kg, bobina completa; color de organización propuesto. No recibida; lote y propiedades impresas pendientes.'],
    ['PLA Basic rojo · 10200', 'Material', 'Pedido confirmado; sin recepción', '1 kg, bobina completa; color de organización propuesto. No recibida; lote y propiedades impresas pendientes.'],
    ['PLA Basic blanco jade · 10100', 'Material', 'Pedido confirmado; sin recepción', '1 kg, bobina completa; color de organización propuesto. No recibida; lote y propiedades impresas pendientes.'],
    ['PETG Basic azul marino · 30604', 'Material', 'Pedido confirmado; sin recepción', '1 kg, bobina completa; reservar para pruebas funcionales justificadas. No recibida; lote y propiedades impresas pendientes.'],
    ['PETG Basic azul Reflex · 30603', 'Material', 'Pedido confirmado; sin recepción', '1 kg, bobina completa; segunda variante de organización/prueba. No recibida; lote y propiedades impresas pendientes.'],
    ['Boquillas y consumibles de impresión', 'Componente', 'Necesidad', 'Revisar compatibilidad y existencias.'],
    ['Llaves y destornilladores', 'Herramienta', 'Necesidad', 'Modelos y estado pendientes de comprobar.'],
    ['Calibre', 'Herramienta', 'Necesidad', 'Comprobar disponibilidad y estado.'],
    ['Tornillería', 'Componente', 'Necesidad', 'Referencias y cantidades pendientes de selección.'],
    ['Multímetro y fuente de banco', 'Equipo', 'Necesidad', 'Comprobar disponibilidad y límites.'],
    ['Soldador y herramientas de crimpado', 'Herramienta', 'Necesidad', 'Elegir según las conexiones reales.'],
    ['Protección ocular', 'Equipo', 'Necesidad', 'Comprobar disponibilidad y estado.']
  ].map(([nombre, tipo, estado, notas]) => ({
    nombre, tipo, estado, notas,
    cantidad: estado.startsWith('Pedido confirmado') ? '1' : '',
    unidad: estado.startsWith('Pedido confirmado') ? (tipo === 'Material' ? 'bobina · 1 kg' : 'unidad') : '',
    ubicacion: ''
  }));
  // Selección documental de tornillería (05/12/2026); se añade también a registros guardados que no la tengan.
  const seleccionados = [
    {nombre: 'Tornillo placa→listón · Bossard BN 20167 3×12 (EJOT DELTA PT WN 5454), A2, Torx Plus 10IP', tipo: 'Componente', estado: 'Candidato', cantidad: '', unidad: 'ud', ubicacion: '',
      notas: 'T-P02 · MPN 3265772. Idóneo para fijar placas de 5 mm a listones 20×20 del bastidor: cabeza avellanada Ø6×2,3 enrasada, ~7 mm de rosca en el listón, huella apta para desmontajes repetidos. Ficha: tornilleria/bossard-bn20167-3265772-3x12.md. Informe: informes/tornilleria-encaje-bastidor-2026-12-05.md. No comprado ni ensayado en FDM; piloto por probeta.',
      fichaComercial: 'Documentada'}
  ];
  inicial.push(...seleccionados);
  const form = document.getElementById('inventario-form');
  const fichaLabel = document.createElement('label');
  fichaLabel.textContent = 'Ficha comercial';
  const fichaSelect = document.createElement('select'); fichaSelect.name = 'fichaComercial';
  ['Pendiente', 'Documentada', 'No aplica'].forEach(texto => { const opcion = document.createElement('option'); opcion.value = texto; opcion.textContent = texto; fichaSelect.append(opcion); });
  fichaLabel.append(fichaSelect); form.querySelector('.inventario-campos').append(fichaLabel);
  const referencia = document.createElement('p');
  referencia.append('Componente del proyecto: ');
  const enlaceMotor = document.createElement('a'); enlaceMotor.href = ruta('ficha-motor-nfp.html'); enlaceMotor.textContent = 'Motor NFP histórico: características y costes'; referencia.append(enlaceMotor);
  referencia.append(' · ');
  const enlaceTornillo = document.createElement('a'); enlaceTornillo.href = ruta('tornilleria/bossard-bn20167-3265772-3x12.md'); enlaceTornillo.textContent = 'Tornillo placa→listón T-P02: ficha técnica'; referencia.append(enlaceTornillo);
  form.before(referencia);
  const lista = document.getElementById('inventario-elementos');
  const aviso = document.getElementById('inventario-estado');
  const filtro = document.getElementById('inventario-filtro');
  const cancelar = document.getElementById('inventario-cancelar');
  const titulo = document.getElementById('inventario-form-titulo');
  let elementos, editando = null, guardadoOriginal = null, importacion = 0;
  function valido(e) {
    return e && typeof e.nombre === 'string' && e.nombre.trim().length > 0 && e.nombre.length <= 120 &&
      tipos.includes(e.tipo) && estados.includes(e.estado) &&
      typeof e.cantidad === 'string' && (e.cantidad === '' || (Number.isFinite(Number(e.cantidad)) && Number(e.cantidad) >= 0)) &&
      ['unidad', 'ubicacion', 'notas'].every(k => typeof e[k] === 'string' && e[k].length <= (k === 'notas' ? 1000 : k === 'unidad' ? 30 : 120)) &&
      (e.fichaComercial === undefined || ['Pendiente', 'Documentada', 'No aplica'].includes(e.fichaComercial));
  }
  function leerCopia(texto) {
    const copia = JSON.parse(texto);
    if (!copia || copia.formato !== 'p00-inventario-taller' || copia.version !== 1 || !Array.isArray(copia.elementos) || copia.elementos.length > 10000 || !copia.elementos.every(valido)) throw new Error('Formato o datos no válidos');
    return copia.elementos.map(e => Object.fromEntries(
      ['nombre', 'tipo', 'estado', 'cantidad', 'unidad', 'ubicacion', 'notas', 'fichaComercial']
        .filter(k => e[k] !== undefined).map(k => [k, e[k]])));
  }
  function serializar(datos) { return JSON.stringify({formato: 'p00-inventario-taller', version: 1, elementos: datos}); }
  try {
    guardadoOriginal = localStorage.getItem(clave);
    elementos = guardadoOriginal === null ? inicial : leerCopia(guardadoOriginal);
    if (guardadoOriginal !== null) seleccionados.forEach(sel => { if (!elementos.some(e => e.nombre === sel.nombre)) elementos.push(sel); });
    aviso.textContent = guardadoOriginal === null ? 'Lista inicial de referencia; verifica cada elemento antes de marcarlo como disponible.' : 'Registro cargado de este navegador.';
  } catch (_) {
    elementos = inicial;
    aviso.textContent = 'No se pudo leer el registro guardado. No se sobrescribirá; exporta una copia y revisa el almacenamiento del navegador.';
    guardadoOriginal = undefined;
  }
  function guardar(datos) {
    try {
      if (guardadoOriginal === undefined || localStorage.getItem(clave) !== guardadoOriginal) throw new Error('Registro cambiado o inaccesible');
      const texto = serializar(datos);
      localStorage.setItem(clave, texto);
      guardadoOriginal = texto;
      elementos = datos;
      aviso.textContent = 'Registro guardado en este navegador.';
      return true;
    } catch (_) {
      aviso.textContent = 'No se guardó: el almacenamiento no está disponible o cambió en otra pestaña. Exporta una copia y recarga antes de continuar.';
      return false;
    }
  }
  function cancelarEdicion() { editando = null; form.reset(); titulo.textContent = 'Añadir elemento'; cancelar.hidden = true; }
  function dibujar() {
    lista.replaceChildren();
    let encontrados = 0;
    elementos.forEach((elemento, indice) => {
      if (filtro.value && elemento.tipo !== filtro.value) return;
      encontrados++;
      const tarjeta = document.createElement('article'); tarjeta.className = 'inventario-elemento';
      const nombre = document.createElement('h4'); nombre.textContent = elemento.nombre; tarjeta.append(nombre);
      const detalle = document.createElement('p');
      detalle.textContent = `${elemento.tipo} · ${elemento.estado} · Cantidad: ${elemento.cantidad === '' ? 'desconocida' : elemento.cantidad + (elemento.unidad ? ' ' + elemento.unidad : '')}${elemento.ubicacion ? ' · Ubicación: ' + elemento.ubicacion : ''}`;
      tarjeta.append(detalle);
      const ficha = document.createElement('p'); ficha.textContent = `Ficha comercial: ${elemento.fichaComercial || 'Pendiente'}`; tarjeta.append(ficha);
      if (elemento.notas) { const nota = document.createElement('p'); nota.textContent = elemento.notas; tarjeta.append(nota); }
      const editar = document.createElement('button'); editar.type = 'button'; editar.textContent = 'Editar'; editar.setAttribute('aria-label', `Editar ${elemento.nombre}`);
      editar.addEventListener('click', () => { editando = indice; form.elements.fichaComercial.value = elemento.fichaComercial || 'Pendiente'; Object.keys(elemento).forEach(k => { if (form.elements[k]) form.elements[k].value = elemento[k]; }); titulo.textContent = 'Editar elemento'; cancelar.hidden = false; form.elements.nombre.focus(); });
      const borrar = document.createElement('button'); borrar.type = 'button'; borrar.textContent = 'Eliminar'; borrar.setAttribute('aria-label', `Eliminar ${elemento.nombre}`);
      borrar.addEventListener('click', () => { if (confirm(`¿Eliminar «${elemento.nombre}» del registro?`) && guardar(elementos.filter((_, i) => i !== indice))) { cancelarEdicion(); dibujar(); } });
      tarjeta.append(editar, borrar); lista.append(tarjeta);
    });
    if (!encontrados) lista.textContent = 'No hay elementos para este filtro.';
  }
  form.addEventListener('submit', evento => {
    evento.preventDefault();
    const datos = Object.fromEntries(['nombre', 'tipo', 'estado', 'cantidad', 'unidad', 'ubicacion', 'notas', 'fichaComercial'].map(k => [k, form.elements[k].value.trim()]));
    if (!valido(datos)) { aviso.textContent = 'Revisa los datos del elemento.'; return; }
    const siguiente = elementos.slice();
    if (editando === null) siguiente.push(datos); else siguiente[editando] = datos;
    if (guardar(siguiente)) { cancelarEdicion(); dibujar(); }
  });
  cancelar.addEventListener('click', cancelarEdicion);
  filtro.addEventListener('change', dibujar);
  document.getElementById('inventario-exportar').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(JSON.parse(serializar(elementos)), null, 2)], {type: 'application/json'}));
    const enlace = document.createElement('a'); enlace.href = url; enlace.download = 'inventario-taller-p00.json'; enlace.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById('inventario-importar').addEventListener('change', async evento => {
    const turno = ++importacion;
    const archivo = evento.target.files[0]; if (!archivo) return;
    const anterior = elementos, revision = guardadoOriginal;
    try {
      if (archivo.size > 2_000_000) throw new Error('Archivo demasiado grande');
      const datos = leerCopia(await archivo.text());
      if (turno !== importacion) return;
      if (elementos !== anterior || guardadoOriginal !== revision) {
        aviso.textContent = 'No se importó: el inventario cambió mientras se leía la copia. Vuelve a seleccionarla para revisarla.';
        return;
      }
      if (confirm(`La copia contiene ${datos.length} elementos y sustituirá el registro actual. ¿Continuar?`) && guardar(datos)) { cancelarEdicion(); dibujar(); }
    } catch (_) { if (turno === importacion) aviso.textContent = 'No se importó: el archivo no es una copia válida del inventario.'; }
    finally { if (turno === importacion) evento.target.value = ''; }
  });
  dibujar();
})();
