// ═════════ MODO PROGRESO (en la interfaz: «Aprendizaje»): árbol de progreso tipo Duolingo con preguntas en formato Preguntados ═════════
// Depende de preguntas.js (TEMAS, PREGUNTAS, ORDEN_TEORIA, RETIRADAS, esDePrueba) y de juego.js (irA, guardado, temaPorId, abrirTeorico).
//
// DECISIONES DIDÁCTICAS (pedido de Luca, 28/11, siguiendo el skill «práctica tipo Duolingo»):
// - Un único banco de preguntas (PREGUNTAS), el mismo de la ruleta. Cada pregunta está atada a una sección del teórico (p.ref).
// - Un solo árbol para toda la materia; los temas se distinguen por color y se pueden filtrar, pero las aristas entre temas
//   se ven siempre.
// - Tres niveles por tema, cada uno previa del siguiente:
//   1. CONCEPTO (un nodo por sección del teórico, en el orden de ORDEN_TEORIA): todas las preguntas de esa sección, con el
//      resumen de la sección como pista cerrada.
//   2. REPASO DEL TEMA: 10 preguntas del tema, sin teoría a la vista. Prioriza las pendientes (falladas) y las menos vistas.
//   3. PRUEBA DEL TEMA, estilo OUA: las preguntas reales de pruebas OUA del tema, completadas hasta 8 con otras del tema,
//      sin teoría.
//   Al final, un SIMULACRO de la 1ª etapa que mezcla todos los temas (15 preguntas, primero las reales).
// - Previas entre temas: un tema empieza cuando terminaste los conceptos de los temas que necesita (PREVIAS_TEMA).
// - SUBIDA DE DIFICULTAD (pedido de Luca, 8/12; RIGE DESDE el 16/12, ver DESDE_REGLAS_ESTRICTAS: no se le cambian las reglas
//   a mitad de camino a quien ya estaba jugando. Antes de esa fecha vale lo de la línea siguiente.
//   Reglas hasta el 15/12: la previa se cumple con el bloque terminado, con o sin errores (sin errores = ⭐); la fallada
//   vuelve al final del bloque; el resumen va abierto arriba de cada pregunta de concepto. Motivo del cambio: una alumna con insuficiente pasó 24 bloques en una hora, porque cualquier
//   bloque se terminaba fallando y reintentando la misma pregunta con la respuesta recién vista, y el resumen estaba
//   abierto arriba de cada pregunta):
//   · Un bloque se APRUEBA solo con el 100 %: todas bien al primer intento y sin abrir la pista. Aprobado = ⭐; es lo único
//     que cumple una previa. Los registros viejos «terminado con errores» quedan como no aprobados (vuelven a bloquear).
//   · Una pregunta fallada NO vuelve en el mismo bloque (sería memoria de corto plazo): queda pendiente y vuelve por
//     repetición espaciada («Para repasar», «Repasar errores»).
//   · Si no aprueba, puede reintentar enseguida; el bloque trae primero las pendientes, en otro orden.
//   · En las tarjetas de concepto el resumen «en pocas palabras» va CERRADO, como pista. Si se abre antes de responder,
//     la respuesta no cuenta como acierto (se anota como fallada, para repasarla) y el bloque no se aprueba.
// - «No sé» cuenta como error y muestra la teoría de esa pregunta en la misma tarjeta.
// - Sin reloj: es para aprender. El reloj queda para la ruleta.
// - El modo se llama «Aprendizaje» en la interfaz (pedido de Luca, 30/11); en el código sigue siendo «progreso».
// - REPETICIÓN ESPACIADA dentro de los bloques de concepto (pedido de Luca, 30/11): cada (n − 1) preguntas del bloque,
//   con n = meta diaria de la racha (mínimo 1), se intercala una pregunta vieja marcada «🔁 Para repasar», así quien entra
//   solo a cumplir la meta tiene al menos un repaso. Se elige la pregunta más «vencida» según su intervalo de repaso
//   (INTERVALOS_REPASO, por aciertos seguidos: fallada → ya; 1 → 1 día; 2 → 3; 3 → 7; 4 → 16; 5 o más → 35 días).
//   Si no hay ninguna vencida, no se intercala nada (repasar antes de tiempo rinde menos). Los repasos no cuentan para
//   terminar ni para dominar el bloque, pero sí actualizan su intervalo (anotarRespuesta).
//   El PRIMER repaso de la sesión va después de (n − 1) preguntas, y los siguientes cada max(1, n − 1). Así, con n = 1
//   el paquete arranca con 1 repaso y sigue con la nueva: quien entra solo a cumplir la meta hace 1 repaso + 1 nueva.
// - REPASO DEL DÍA (botón del árbol): solo preguntas vencidas, de la más vencida a la menos. Cuando ya no queda nada por
//   aprender (todas acertadas alguna vez), la meta es 1 y cualquier acierto la cumple, así que alcanza con 1 repaso; en
//   ese caso el botón aparece siempre (si no hay vencidas, ofrece las más próximas a vencer).
//
// DECISIONES TÉCNICAS:
// - Una sola fuente de verdad por concepto de estado: registroBloque, estaTerminado, estaDominado, previasCumplidas,
//   estadoNodo y preguntaPendiente. Todo el código las llama; nadie lee el estado guardado por su cuenta.
// - Los id son fijos: un nodo de concepto es "c:<tema>:<sección>" (no depende de textos); una pregunta, su id del banco.
//   No renombrar ids de secciones ni reordenar el banco (ver el aviso en preguntas.js).
// - Estado en localStorage, clave «ruletaOUA.progreso».

const PREVIAS_TEMA = {
  orientacion: ["diurno"], estaciones: ["diurno"], luna: ["diurno"],
  eclipses: ["luna"], calendario: ["estaciones", "luna"], sistema: ["distancias"]
};
const N_REPASO = 10, N_PRUEBA = 8, N_SIMULACRO = 15;

const preguntasActivas = () => PREGUNTAS.filter(p => !RETIRADAS.has(p.id));
const preguntaPorId = id => PREGUNTAS.find(p => p.id === id);

// ───── El árbol (se calcula de los datos: al sumar secciones o temas se actualiza solo) ─────
function construirArbol() {
  const nodos = [];
  const ultimoConcepto = {};
  for (const t of TEMAS) {
    t.teoria.forEach((s, i) => {
      const id = `c:${t.id}:${s.id}`;
      const previas = i > 0 ? [`c:${t.id}:${t.teoria[i - 1].id}`]
        : (PREVIAS_TEMA[t.id] || []).map(pt => `c:${pt}:${temaPorId(pt).teoria.at(-1).id}`);
      nodos.push({ id, tipo: "concepto", tema: t.id, seccion: s.id, titulo: s.titulo, previas });
      ultimoConcepto[t.id] = id;
    });
  }
  for (const t of TEMAS) {
    nodos.push({ id: `r:${t.id}`, tipo: "repaso", tema: t.id, titulo: `Repaso: ${t.nombre}`, previas: [ultimoConcepto[t.id]] });
    nodos.push({ id: `p:${t.id}`, tipo: "prueba", tema: t.id, titulo: `Prueba OUA: ${t.nombre}`, previas: [`r:${t.id}`] });
  }
  nodos.push({ id: "s:final", tipo: "simulacro", tema: null, titulo: "Simulacro de la 1ª etapa", previas: TEMAS.map(t => `p:${t.id}`) });
  const porId = Object.fromEntries(nodos.map(n => [n.id, n]));
  const prof = id => porId[id].prof ??= Math.max(-1, ...porId[id].previas.map(prof)) + 1;
  nodos.forEach(n => prof(n.id));
  return { nodos, porId };
}
const ARBOL = construirArbol();

// ───── Estado guardado y funciones de estado (única fuente de verdad) ─────
let progreso = guardado.leer("progreso", { b: {}, q: {} });
function guardarProgreso() { guardado.escribir("progreso", progreso); }

/** Registro de un bloque: { visto: fecha, fin: terminado, ok: terminado sin errores alguna vez }. */
function registroBloque(id) { return progreso.b[id] || {}; }
/** Terminado = se respondieron todas sus preguntas (con o sin errores). Es lo que cumple las previas. */
/** Fecha desde la que rigen las reglas estrictas del 8/12 (aprobar con 100 %, sin reintento en el bloque, pista cerrada). */
const DESDE_REGLAS_ESTRICTAS = "2026-12-16";
function reglasEstrictas() {
  const d = new Date();
  const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return hoy >= DESDE_REGLAS_ESTRICTAS;
}
/** Terminado: hasta el 15/12, terminado con o sin errores; desde el 16/12, aprobado (100 % al primer intento y sin pista). */
function estaTerminado(id) { const r = registroBloque(id); return reglasEstrictas() ? !!r.ok : !!r.fin; }
/** Dominado = alguna vez se terminó sin ningún error (con las reglas estrictas, coincide con terminado). */
function estaDominado(id) { return !!registroBloque(id).ok; }
function previasCumplidas(nodo) { return nodo.previas.every(estaTerminado); }
/** "dominado" | "terminado" | "empezado" | "disponible" | "bloqueado" */
function estadoNodo(nodo) {
  if (estaDominado(nodo.id)) return "dominado";
  if (estaTerminado(nodo.id)) return "terminado";
  if (!previasCumplidas(nodo)) return "bloqueado";
  return registroBloque(nodo.id).visto ? "empezado" : "disponible";
}
/** Registro de una pregunta: { s: aciertos seguidos, f: fallos totales, v: última vez vista }. */
function registroPregunta(id) { return progreso.q[id] || { s: 0, f: 0, v: 0 }; }
/** Pendiente = se falló alguna vez y todavía no se acertó dos veces seguidas. */
function preguntaPendiente(id) { const r = registroPregunta(id); return r.f > 0 && r.s < 2; }
/** Acertada = se respondió bien al menos una vez (campo a; s > 0 cubre lo guardado antes de existir a). Es el «avance» de la racha. */
function preguntaAcertada(id) { const r = registroPregunta(id); return (r.a || 0) > 0 || r.s > 0; }
// ───── Repetición espaciada ─────
const INTERVALOS_REPASO = [0, 1, 3, 7, 16, 35]; // días, según aciertos seguidos (s)
const DIA_MS = 864e5;
/** Cuán vencida está una pregunta para repasar: ≥ 1 = vencida (más alto = más urgente); 0 = nunca vista. */
function vencimiento(id) {
  const r = registroPregunta(id);
  if (!r.v) return 0;
  const intervalo = INTERVALOS_REPASO[Math.min(r.s, INTERVALOS_REPASO.length - 1)] * DIA_MS;
  if (intervalo === 0) return Date.now() - r.v > 60e3 ? 100 : 0; // fallada: vencida (salvo que se acabe de ver)
  return (Date.now() - r.v) / intervalo;
}
/** La pregunta más vencida, fuera de las que se excluyen (las del bloque y las ya repasadas en esta sesión). */
function elegirRepaso(excluir) {
  let mejor = null, max = 1;
  for (const p of preguntasActivas()) {
    if (excluir.has(p.id)) continue;
    const v = vencimiento(p.id);
    if (v >= max) { mejor = p; max = v; }
  }
  return mejor;
}
/** Cuántas preguntas del bloque van antes del próximo repaso: n − 1 antes del primero (0 si n = 1), y
 *  max(1, n − 1) entre uno y otro, con n = meta diaria. */
function cadaCuantasRepaso(primero) {
  const n = typeof racha !== "undefined" ? racha.metaHoy : 5;
  return primero ? Math.max(0, n - 1) : Math.max(1, n - 1);
}
/** Preguntas para el «Repaso del día»: las vencidas, de la más vencida a la menos. Si ya no queda nada por aprender,
 *  también las que todavía no vencieron (para poder sostener la racha con 1 repaso). */
function listaRepasoDia() {
  const todoAprendido = typeof preguntasSinAcertar === "function" && preguntasSinAcertar() === 0;
  return preguntasActivas().map(p => [vencimiento(p.id), p])
    .filter(([v]) => todoAprendido ? v > 0 : v >= 1)
    .sort((a, b) => b[0] - a[0]).map(x => x[1]);
}

/** Indicador visible en cada pregunta (pedido de Luca, 30/11): si es nueva, si ya se vio sin acertar o si ya se acertó,
 *  para que quede claro qué suma a la racha (solo suman las que todavía no se acertaron). Se calcula al mostrarla. */
function etiquetaAvance(id) {
  if (preguntaAcertada(id)) return `<p class="avance-preg acertada">✔ Ya la acertaste antes · no suma a la racha</p>`;
  if (registroPregunta(id).v) return `<p class="avance-preg pendiente">↩️ Ya la viste, pero todavía no la acertaste · si la aciertas, suma a la racha</p>`;
  return `<p class="avance-preg nueva">🆕 Pregunta nueva · si la aciertas, suma a la racha</p>`;
}
function anotarRespuesta(id, ok) {
  const nueva = ok && !preguntaAcertada(id);
  const r = { ...registroPregunta(id) };
  if (ok) { r.s++; r.a = (r.a || 0) + 1; } else { r.s = 0; r.f++; }
  r.v = Date.now();
  progreso.q[id] = r;
  if (ok && typeof registrarAvance === "function") registrarAvance(nueva);
}

// ───── Qué preguntas tiene cada bloque ─────
const mezclarAzar = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
// Prioridad para elegir: pendientes, después nunca vistas, después las vistas hace más tiempo.
function priorizar(lista) {
  return mezclarAzar(lista).sort((a, b) => {
    const pa = preguntaPendiente(a.id) ? 0 : registroPregunta(a.id).v ? 2 : 1;
    const pb = preguntaPendiente(b.id) ? 0 : registroPregunta(b.id).v ? 2 : 1;
    return pa - pb || (pa === 2 ? registroPregunta(a.id).v - registroPregunta(b.id).v : 0);
  });
}
function preguntasDelBloque(nodo) {
  const act = preguntasActivas();
  if (nodo.tipo === "concepto") return (reglasEstrictas() ? priorizar : mezclarAzar)(act.filter(p => p.tema === nodo.tema && p.ref === nodo.seccion));
  if (nodo.tipo === "repaso") return priorizar(act.filter(p => p.tema === nodo.tema)).slice(0, N_REPASO);
  if (nodo.tipo === "prueba") {
    const reales = act.filter(p => p.tema === nodo.tema && esDePrueba(p));
    const otras = priorizar(act.filter(p => p.tema === nodo.tema && !esDePrueba(p)));
    return mezclarAzar([...mezclarAzar(reales), ...otras].slice(0, N_PRUEBA));
  }
  const reales = mezclarAzar(act.filter(esDePrueba));
  return mezclarAzar([...reales, ...priorizar(act)].filter((p, i, l) => l.indexOf(p) === i).slice(0, N_SIMULACRO));
}

// ───── Pantalla del árbol ─────
let filtroTema = "todos", nodoSeleccionado = null;

function abrirArbol() {
  irA("arbol");
  pintarArbol();
}

function pintarArbol() {
  const total = ARBOL.nodos.length;
  const term = ARBOL.nodos.filter(n => estaTerminado(n.id)).length;
  const dom = ARBOL.nodos.filter(n => estaDominado(n.id)).length;
  $("arbol-resumen").textContent = reglasEstrictas() ? `⭐ Aprobados ${dom}/${total}` : `Terminados ${term}/${total} · ⭐ Dominados ${dom}`;
  const pend = preguntasActivas().filter(p => preguntaPendiente(p.id)).length;
  $("repasar-errores").hidden = pend === 0;
  $("repasar-errores").textContent = `🔁 Repasar errores (${pend})`;
  const rep = listaRepasoDia().length;
  $("repaso-dia").hidden = rep === 0;
  $("repaso-dia").textContent = `🔁 Repaso del día (${Math.min(rep, N_REPASO)})`;
  $("arbol-filtros").innerHTML = `<button class="chip-f${filtroTema === "todos" ? " sel" : ""}" data-f="todos">Todos</button>` +
    TEMAS.map(t => `<button class="chip-f${filtroTema === t.id ? " sel" : ""}" data-f="${t.id}" style="--c:${t.color}">${t.icono}</button>`).join("");

  const filas = [];
  for (const n of ARBOL.nodos) (filas[n.prof] ||= []).push(n);
  const ordenTema = id => id ? TEMAS.findIndex(t => t.id === id) : 99;
  filas.forEach(f => f.sort((a, b) => ordenTema(a.tema) - ordenTema(b.tema)));
  const cont = $("arbol");
  cont.innerHTML = `<svg class="aristas" id="aristas"></svg>` + filas.map(f => `<div class="fila">${f.map(n => {
    const t = n.tema ? temaPorId(n.tema) : null;
    const est = estadoNodo(n);
    const ico = est === "bloqueado" ? "🔒" : n.tipo === "concepto" ? t.icono : n.tipo === "repaso" ? "🔁" : n.tipo === "prueba" ? "📝" : "🏆";
    const atenuado = filtroTema !== "todos" && n.tema !== filtroTema ? " atenuado" : "";
    return `<button class="nodo ${est} t-${n.tipo}${atenuado}" data-n="${n.id}" style="--c:${t ? t.color : "#ffc83d"}" title="${n.titulo}">
      <span class="burbuja">${ico}</span><span class="etiqueta">${n.titulo}</span></button>`;
  }).join("")}</div>`).join("");
  requestAnimationFrame(dibujarAristas);
  if (filtroTema !== "todos") {
    const primero = cont.querySelector(`.nodo:not(.atenuado):not(.bloqueado):not(.dominado)`) || cont.querySelector(`.nodo:not(.atenuado)`);
    if (primero) primero.scrollIntoView({ block: "center", inline: "center" });
  }
}

function dibujarAristas() {
  const cont = $("arbol"), svg = $("aristas");
  if (!svg) return;
  const base = cont.getBoundingClientRect();
  svg.setAttribute("width", cont.scrollWidth);
  svg.setAttribute("height", cont.scrollHeight);
  const centro = id => {
    const r = cont.querySelector(`[data-n="${CSS.escape(id)}"] .burbuja`).getBoundingClientRect();
    return [r.left - base.left + cont.scrollLeft + r.width / 2, r.top - base.top + cont.scrollTop + r.height / 2];
  };
  let s = "";
  for (const n of ARBOL.nodos) for (const pid of n.previas) {
    const [x1, y1] = centro(pid), [x2, y2] = centro(n.id);
    const hecha = estaTerminado(pid) ? " hecha" : "";
    const cruza = ARBOL.porId[pid].tema !== n.tema ? " cruza" : "";
    s += `<path class="arista${hecha}${cruza}" d="M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}"/>`;
  }
  svg.innerHTML = s;
}

$("arbol-filtros").addEventListener("click", e => {
  const b = e.target.closest("[data-f]");
  if (!b) return;
  filtroTema = b.dataset.f;
  pintarArbol();
});
$("arbol").addEventListener("click", e => {
  const b = e.target.closest("[data-n]");
  if (b) mostrarFichaNodo(ARBOL.porId[b.dataset.n]);
});
window.addEventListener("resize", () => { if (pantallaActual === "arbol") dibujarAristas(); });

function mostrarFichaNodo(n) {
  nodoSeleccionado = n;
  const est = estadoNodo(n);
  const t = n.tema ? temaPorId(n.tema) : null;
  const tipo = { concepto: "Concepto", repaso: "Repaso del tema", prueba: "Prueba estilo OUA", simulacro: "Simulacro" }[n.tipo];
  const cant = n.tipo === "concepto" ? preguntasDelBloque(n).length : n.tipo === "repaso" ? N_REPASO : n.tipo === "prueba" ? N_PRUEBA : N_SIMULACRO;
  const rb = registroBloque(n.id);
  const estricta = reglasEstrictas();
  const estTxt = { dominado: estricta ? "⭐ Aprobado" : "⭐ Dominado", terminado: "✔ Terminado (con errores)", disponible: "Disponible", bloqueado: "🔒 Bloqueado",
    empezado: estricta && rb.int ? `✖ No aprobado (mejor intento: ${rb.mejor || 0}/${rb.int})` : "Empezado" }[est];
  const faltan = n.previas.filter(p => !estaTerminado(p)).map(p => ARBOL.porId[p].titulo);
  const f = $("ficha-nodo");
  f.style.setProperty("--c", t ? t.color : "#ffc83d");
  f.innerHTML = `<button class="cerrar" id="ficha-cerrar" aria-label="Cerrar">✕</button>
    <p class="ficha-tipo">${t ? t.icono + " " + t.nombre + " · " : ""}${tipo}</p>
    <h3></h3>
    <p class="ficha-estado">${estTxt} · ${cant} preguntas${estricta ? " · se aprueba con todas bien" : ""}</p>
    ${faltan.length ? `<p class="ficha-previas">Antes conviene ${estricta ? "aprobar" : "terminar"}: <span></span></p>` : ""}
    ${n.tipo === "concepto" ? `<button class="btn chico" id="ficha-teorico">📖 Leer en el teórico</button>` : ""}
    <button class="btn primario" id="ficha-jugar">${est === "bloqueado" ? "Practicar igual" : estaTerminado(n.id) ? "Practicar de nuevo" : "Practicar"}</button>`;
  f.querySelector("h3").textContent = n.titulo;
  if (faltan.length) f.querySelector(".ficha-previas span").textContent = faltan.join(" · ");
  f.hidden = false;
  $("ficha-cerrar").onclick = () => { f.hidden = true; };
  $("ficha-jugar").onclick = () => { f.hidden = true; iniciarBloque(n); };
  if (n.tipo === "concepto") $("ficha-teorico").onclick = () => { f.hidden = true; abrirTeorico(n.tema, n.seccion); };
}

// ───── Jugar un bloque ─────
let sesion = null;

function iniciarBloque(nodo) {
  const preguntas = preguntasDelBloque(nodo);
  if (!preguntas.length) return;
  progreso.b[nodo.id] = { ...registroBloque(nodo.id), visto: Date.now() };
  guardarProgreso();
  // Sin tarjeta de lectura al empezar (pedido de Luca, 28/11): el desarrollo completo se lee con «📖 Leer en el teórico»
  // de la ficha del nodo, para que se familiaricen con el teórico; en cada pregunta queda el resumen corto arriba.
  sesion = { nodo, cola: preguntas.slice(), total: preguntas.length, hechas: 0, errores: 0, fallidas: [], conPista: 0, estricta: reglasEstrictas(),
    desdeRepaso: 0, huboRepaso: false, repasadas: new Set(preguntas.map(p => p.id)) };
  irA("bloque");
  siguienteTarjeta();
}

function iniciarRepasoErrores() {
  const pend = priorizar(preguntasActivas().filter(p => preguntaPendiente(p.id))).slice(0, N_REPASO);
  if (!pend.length) return;
  sesion = { nodo: { id: null, tipo: "errores", titulo: "Repasar errores" }, cola: pend, total: pend.length, hechas: 0, errores: 0, fallidas: [], estricta: reglasEstrictas() };
  irA("bloque");
  siguienteTarjeta();
}
$("repasar-errores").onclick = iniciarRepasoErrores;

function iniciarRepasoDia() {
  const lista = listaRepasoDia().slice(0, N_REPASO);
  if (!lista.length) return;
  sesion = { nodo: { id: null, tipo: "repasoDia", titulo: "Repaso del día" }, cola: lista, total: lista.length, hechas: 0, errores: 0, fallidas: [], estricta: reglasEstrictas() };
  irA("bloque");
  siguienteTarjeta();
}
$("repaso-dia").onclick = iniciarRepasoDia;

function siguienteTarjeta() {
  if (!sesion.cola.length) return terminarBloque();
  // Repaso intercalado (solo en bloques de concepto, entre medio: nunca después de la última pregunta).
  let p = null;
  sesion.esRepaso = false;
  sesion.pista = false;
  if (sesion.nodo.tipo === "concepto" && sesion.desdeRepaso >= cadaCuantasRepaso(!sesion.huboRepaso)) {
    p = elegirRepaso(sesion.repasadas);
    sesion.desdeRepaso = 0;
    sesion.huboRepaso = true; // aunque no haya vencidas: el próximo intento espera max(1, n − 1) preguntas
    if (p) { sesion.esRepaso = true; sesion.repasadas.add(p.id); }
  }
  if (!p) p = sesion.cola.shift();
  sesion.actual = p;
  sesion.respondida = false;
  const t = temaPorId(p.tema);
  const sec = t.teoria.find(s => s.id === p.ref);
  $("bloque-titulo").textContent = sesion.nodo.titulo;
  $("bloque-barra").style.width = (sesion.hechas / sesion.total * 100) + "%";
  const tar = $("bloque-tarjeta");
  tar.style.setProperty("--c", t.color);
  // Concepto + pregunta: en los nodos de concepto la explicación de la sección va arriba, abierta.
  const concepto = sesion.nodo.tipo === "concepto" && !sesion.esRepaso
    ? !sesion.estricta ? `<details class="concepto" open><summary>📖 ${sec.titulo} · en pocas palabras</summary><p>${sec.texto}</p></details>`
    : `<details class="concepto pista"><summary>💡 Pista: ${sec.titulo} en pocas palabras <small>(si la abres, esta no cuenta)</small></summary><p>${sec.texto}</p></details>` : "";
  tar.innerHTML = `<div class="cabeza-tema">${t.icono} ${t.nombre}</div>${sesion.esRepaso || sesion.nodo.tipo === "repasoDia" ? `<p class="avance-preg repaso">🔁 Para repasar · una pregunta que ya viste antes</p>` : etiquetaAvance(p.id)}${concepto}
    <p class="pregunta"></p><div class="opciones"></div>
    <button class="btn nose">🤷 No sé</button><div class="feedback" hidden></div>`;
  tar.querySelector(".pregunta").textContent = p.p;
  const op = tar.querySelector(".opciones");
  mezclarAzar(p.ops.map((_, i) => i)).forEach((iOriginal, pos) => {
    const b = document.createElement("button");
    b.className = "opcion";
    b.dataset.original = iOriginal;
    b.innerHTML = `<span class="letra">${"ABCD"[pos]}</span><span></span>`;
    b.lastChild.textContent = p.ops[iOriginal];
    b.onclick = () => responderBloque(iOriginal);
    op.appendChild(b);
  });
  tar.querySelector(".nose").onclick = () => responderBloque(null, true);
  const pista = tar.querySelector("details.pista");
  if (pista) pista.addEventListener("toggle", () => { if (pista.open && !sesion.respondida) sesion.pista = true; });
  window.scrollTo(0, 0);
}

function responderBloque(iOriginal, noSe) {
  if (!sesion || sesion.respondida) return;
  sesion.respondida = true;
  const p = sesion.actual, acerto = iOriginal === 0;
  const ok = acerto && !sesion.pista; // con la pista abierta, el acierto no cuenta: queda para repasar
  anotarRespuesta(p.id, ok);
  if (!sesion.esRepaso) { // el repaso intercalado no cuenta para el bloque
    sesion.hechas++;
    sesion.desdeRepaso++;
    if (!ok) {
      sesion.errores++;
      if (acerto) sesion.conPista++;
      if (!sesion.fallidas.includes(p)) sesion.fallidas.push(p);
      // Reglas estrictas: no vuelve en este bloque (vuelve por repetición espaciada). Antes: vuelve al final del bloque.
      if (!sesion.estricta) { sesion.cola.push(p); sesion.hechas--; }
    }
  }
  guardarProgreso();
  const tar = $("bloque-tarjeta");
  tar.querySelectorAll(".opcion").forEach(b => {
    b.disabled = true;
    const o = +b.dataset.original;
    if (o === 0) b.classList.add("correcta");
    else if (o === iOriginal) b.classList.add("incorrecta");
  });
  tar.querySelector(".nose").hidden = true;
  const fb = tar.querySelector(".feedback");
  fb.className = "feedback " + (acerto ? "bien" : "mal");
  fb.innerHTML = `<p class="fb-titulo">${ok ? "✅ ¡Correcto!" : acerto ? "✅ Correcto, pero con pista: no cuenta" : noSe ? "📖 Repasemos" : "❌ Incorrecto"}</p><p class="fb-exp"></p>`;
  fb.querySelector(".fb-exp").textContent = p.exp;
  if (!acerto) {
    const pista = tar.querySelector("details.pista");
    if (pista) pista.open = true; // después de responder, la pista se abre sola para estudiar
    const t = temaPorId(p.tema), sec = t.teoria.find(s => s.id === p.ref);
    // «No sé» y los errores muestran la teoría de esa pregunta en la misma tarjeta (si no estaba ya arriba).
    if (sesion.nodo.tipo !== "concepto" || sesion.esRepaso) {
      const d = document.createElement("details");
      d.className = "concepto";
      d.open = !!noSe;
      d.innerHTML = `<summary>📖 ${sec.titulo}</summary><p>${sec.texto}</p>`;
      fb.appendChild(d);
    }
    const v = document.createElement("p");
    v.className = "fuente";
    v.textContent = sesion.estricta || sesion.esRepaso ? "Va a volver a aparecer pronto para repasar." : "Esta pregunta vuelve al final del bloque.";
    fb.appendChild(v);
  }
  if (p.fuente) { const f = document.createElement("p"); f.className = "fuente"; f.textContent = "Fuente: " + p.fuente; fb.appendChild(f); }
  const sig = document.createElement("button");
  sig.className = "btn primario";
  sig.textContent = sesion.cola.length ? "Continuar" : "Terminar";
  sig.onclick = siguienteTarjeta;
  fb.appendChild(sig);
  fb.hidden = false;
  $("bloque-barra").style.width = (sesion.hechas / sesion.total * 100) + "%";
  fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function terminarBloque() {
  const s = sesion, n = s.nodo;
  const bien = s.total - s.fallidas.length;
  // Sin reglas estrictas el bloque se termina siempre; «aprobado» acá solo decide qué se muestra.
  const aprobado = s.estricta === false ? true : s.errores === 0;
  if (n.id) {
    const r = registroBloque(n.id);
    progreso.b[n.id] = { ...r, fin: r.fin || aprobado, ok: r.ok || s.errores === 0, visto: Date.now(),
      int: s.total, mejor: Math.max(r.mejor || 0, bien) };
    guardarProgreso();
  }
  $("bloque-barra").style.width = "100%";
  const tar = $("bloque-tarjeta");
  tar.style.setProperty("--c", n.tema ? temaPorId(n.tema).color : "#ffc83d");
  const desbloqueados = n.id && aprobado ? ARBOL.nodos.filter(x => x.previas.includes(n.id) && previasCumplidas(x)) : [];
  const pistas = s.conPista ? ` (${s.conPista} con pista)` : "";
  const titulo = !n.id ? "✔ Repaso terminado" : !s.estricta ? (s.errores === 0 ? "⭐ ¡Sin errores!" : "✔ Bloque terminado")
    : aprobado ? "⭐ ¡Aprobado!" : "✖ Todavía no aprobado";
  tar.innerHTML = `<div class="cabeza-tema">${titulo}</div>
    <div class="resumen-bloque">
      <p class="puntaje">${bien}/${s.total}</p>
      <p class="detalle">bien al primer intento${s.estricta ? " y sin pista" : ""}</p>
      <p class="detalle">${s.errores === 0 ? "Respondiste todo bien." : `Tuviste ${s.errores} ${s.errores === 1 ? "error" : "errores"}${pistas}. ${n.id && s.estricta ? "Para aprobar hay que acertar todas. " : ""}Las falladas vuelven para repasar hasta que las aciertes dos veces seguidas.`}</p>
      ${desbloqueados.length ? `<p class="detalle">🔓 Se habilitó: <b></b></p>` : ""}
      ${n.id && !aprobado ? `<button class="btn primario" id="reintentar">🔁 Reintentar</button>` : ""}
      ${n.id && !aprobado && n.tipo === "concepto" ? `<button class="btn chico" id="leer-teorico">📖 Leer en el teórico</button>` : ""}
      <button class="btn ${n.id && !aprobado ? "" : "primario"}" id="volver-arbol">Volver al árbol</button>
    </div>`;
  if (desbloqueados.length) tar.querySelector(".resumen-bloque b").textContent = desbloqueados.map(x => x.titulo).join(" · ");
  $("volver-arbol").onclick = abrirArbol;
  if ($("reintentar")) $("reintentar").onclick = () => iniciarBloque(n);
  if ($("leer-teorico")) $("leer-teorico").onclick = () => abrirTeorico(n.tema, n.seccion);
  sesion = null;
}

$("bloque-salir").onclick = () => {
  if (sesion && sesion.hechas < sesion.total && !confirm("¿Salir del bloque? Lo que respondiste queda guardado, pero el bloque no cuenta como aprobado.")) return;
  sesion = null;
  abrirArbol();
};
$("abrir-arbol").onclick = abrirArbol;
$("arbol-volver").onclick = () => irA("inicio");

// Enlace ?practicar=c:<tema>:<sección> (desde la página del teórico): abre ese bloque directamente.
(function practicarDesdeEnlace() {
  const id = new URLSearchParams(location.search).get("practicar");
  if (id && ARBOL.porId[id]) iniciarBloque(ARBOL.porId[id]);
})();
