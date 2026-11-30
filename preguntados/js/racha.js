// ═════════ RACHA DE ESTUDIO (mismo sistema que el juego de astrofísica; pedido de Luca, 29/11) ═════════
// Depende de preguntas.js, juego.js (guardado, $) y progreso.js (preguntasActivas, preguntaAcertada).
//
// - Qué cuenta: AVANCE = preguntas acertadas por PRIMERA VEZ, en cualquier modo (Progreso, Solo, VS). Volver a acertar
//   una pregunta ya acertada no suma. (Si ya se acertaron todas, cualquier acierto cuenta, para no cortar la racha.)
// - Meta diaria RECALCULADA (decisión de Luca, 29/11): lo que falta acertar dividido los días de estudio que quedan hasta
//   FECHA_LIMITE (fin de julio, antes de la 1ª prueba de la OUA en agosto). Días de estudio = días restantes × 5/7.
//   Se fija al empezar el día y no cambia durante ese día. Cálculo de referencia (29/11): 476 preguntas entre marzo y
//   julio ≈ 22 por semana ≈ 5 por día de estudio.
// - La racha no exige días seguidos: se mantiene mientras en toda ventana de 7 días se cumpla la meta al menos 5 días
//   (2 comodines por semana). El número de la racha = días cumplidos desde que empezó.
// - La llama 🔥 está gris hasta los 3 días de racha y se enciende a color desde ahí (como en TikTok).

const FECHA_LIMITE = "2027-07-31";
const DIAS_POR_SEMANA = 5;
const DIAS_LLAMA_COLOR = 3;
const META_TRAS_LIMITE = 5; // pasada la fecha límite (hasta que se actualice), meta fija
// Mínimo 1 por día (pedido de Luca, 30/11): aunque falten pocas preguntas, la división se redondee a 0 o ya se hayan
// acertado todas. Si no quedan preguntas nuevas, cualquier acierto cuenta (ver registrarAvance).
const META_MINIMA = 1;

function fechaLocal(desfase = 0) {
  const d = new Date(); d.setDate(d.getDate() + desfase);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function diasEntre(a, b) {
  const [a1, a2, a3] = a.split("-").map(Number), [b1, b2, b3] = b.split("-").map(Number);
  return Math.round((Date.UTC(b1, b2 - 1, b3) - Date.UTC(a1, a2 - 1, a3)) / 864e5);
}

/** Preguntas que todavía no se acertaron nunca. */
function preguntasSinAcertar() { return preguntasActivas().filter(p => !preguntaAcertada(p.id)).length; }

/** Meta de hoy: lo que falta (incluidas las acertadas hoy) / días de estudio hasta la fecha límite. */
function calcularMetaHoy(hechasHoy) {
  const faltan = preguntasSinAcertar() + hechasHoy;
  const diasRestantes = diasEntre(fechaLocal(), FECHA_LIMITE) + 1;
  if (diasRestantes <= 0) return META_TRAS_LIMITE;
  if (faltan === 0) return META_MINIMA;
  const diasEstudio = Math.max(1, Math.ceil(diasRestantes * DIAS_POR_SEMANA / 7));
  return Math.max(META_MINIMA, Math.ceil(faltan / diasEstudio));
}

function cargarRacha() {
  const d = { fecha: fechaLocal(), hechasHoy: 0, metaHoy: 0, diasCumplidos: [], mejorRacha: 0, ...guardado.leer("racha", {}) };
  if (d.fecha !== fechaLocal() || !d.metaHoy) { d.fecha = fechaLocal(); d.hechasHoy = 0; d.metaHoy = calcularMetaHoy(0); }
  d.diasCumplidos = d.diasCumplidos.filter(f => diasEntre(f, fechaLocal()) <= 400);
  return d;
}
let racha = cargarRacha();
function guardarRacha() { guardado.escribir("racha", racha); }

/** Racha: se recorre hacia atrás desde hoy y se corta cuando una ventana de 7 días tiene más faltas que las permitidas.
 *  Hoy, si no se cumplió todavía, no cuenta como falta (salvo hoyEsFalta, para saber si hoy es imprescindible). */
function calcularRacha(dias, hoyEsFalta = false, detalle = false) {
  const hechos = new Set(dias), permitidas = 7 - DIAS_POR_SEMANA, estado = [];
  let n = 0, inicio = -1;
  for (let d = 0; d <= 400; d++) {
    estado[d] = hechos.has(fechaLocal(-d)) ? true : (d === 0 && !hoyEsFalta ? null : false);
    let faltas = 0;
    for (let k = d; k >= Math.max(0, d - 6); k--) if (estado[k] === false) faltas++;
    if (faltas > permitidas) break;
    if (estado[d] === true) { n++; inicio = d; }
  }
  if (!detalle) return n;
  let usados = 0;
  for (let k = 1; k <= Math.min(6, inicio); k++) if (estado[k] === false) usados++;
  return { racha: n, comodinesRestantes: Math.max(0, permitidas - usados) };
}
function metaCumplidaHoy() { return racha.diasCumplidos.includes(fechaLocal()); }

/** Lo llama progreso.js (anotarRespuesta) en cada acierto. nueva = primera vez que se acierta esa pregunta. */
function registrarAvance(nueva) {
  if (racha.fecha !== fechaLocal()) racha = cargarRacha();
  if (!nueva && preguntasSinAcertar() > 0) return;
  racha.hechasHoy++;
  if (racha.hechasHoy >= racha.metaHoy && !metaCumplidaHoy()) {
    racha.diasCumplidos.push(fechaLocal());
    racha.mejorRacha = Math.max(racha.mejorRacha, calcularRacha(racha.diasCumplidos));
    avisoMeta();
  }
  guardarRacha();
  mostrarRacha();
}

function avisoMeta() {
  const t = document.createElement("div");
  t.className = "toast-racha";
  t.textContent = "🔥 ¡Meta de hoy cumplida!";
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function mostrarRacha() {
  if (racha.fecha !== fechaLocal()) { racha = cargarRacha(); guardarRacha(); }
  const { hechasHoy, metaHoy, mejorRacha, diasCumplidos } = racha;
  const n = calcularRacha(diasCumplidos);
  const cumplida = metaCumplidaHoy();
  const hechas = Math.min(hechasHoy, metaHoy), faltan = metaHoy - hechas;
  const imprescindible = !cumplida && n > 0 && calcularRacha(diasCumplidos, true) < n;
  const totalCom = 7 - DIAS_POR_SEMANA;
  const comodines = n === 0 ? totalCom : (imprescindible ? 0 : calcularRacha(diasCumplidos, false, true).comodinesRestantes);
  const letras = ["D", "L", "M", "M", "J", "V", "S"], semana = [];
  for (let d = 6; d >= 0; d--) {
    const dia = new Date(); dia.setDate(dia.getDate() - d);
    semana.push({ letra: letras[dia.getDay()], hecho: diasCumplidos.includes(fechaLocal(-d)), hoy: d === 0 });
  }
  const falta = faltan === 1 ? "falta 1 acierto nuevo" : `faltan ${faltan} aciertos nuevos`;
  const mensaje = cumplida ? "¡Día de hoy cumplido! Vuelve mañana 💪"
    : n === 0 ? `Acierta ${metaHoy} ${metaHoy === 1 ? "pregunta nueva" : "preguntas nuevas"} hoy para empezar una racha`
    : imprescindible ? `⚠️ No te quedan comodines: hoy tienes que jugar o se corta la racha (te ${falta})`
    : `Te ${falta} para sumar hoy. Si hoy no puedes, se usa un comodín 🃏`;
  const total = preguntasActivas().length, acertadas = total - preguntasSinAcertar();
  const llama = n >= DIAS_LLAMA_COLOR;
  const html = `
    <div class="racha-fila"><span class="racha-fuego ${llama ? "" : "apagado"}">🔥</span><strong>${n} ${n === 1 ? "día" : "días"}</strong>
      ${mejorRacha > 0 ? `<span class="racha-mejor">· mejor: ${mejorRacha}</span>` : ""}
      <span class="racha-comodines" title="Días que puedes faltar en una semana sin perder la racha">${"🃏".repeat(comodines)}<span class="gastado">${"🃏".repeat(totalCom - comodines)}</span></span></div>
    <div class="racha-semana" title="Para mantener la racha: ${DIAS_POR_SEMANA} de cada 7 días">
      ${semana.map(x => `<span class="racha-dia ${x.hecho ? "hecho" : ""} ${x.hoy ? "hoy" : ""}">${x.letra}</span>`).join("")}</div>
    <div class="racha-meta"><div class="racha-puntos">${Array.from({ length: metaHoy }, (_, i) => `<span class="racha-punto ${i < hechas ? "lleno" : ""}"></span>`).join("")}</div>
      <span>Hoy: ${hechas}/${metaHoy}</span></div>
    <div class="racha-mensaje">${mensaje}</div>
    <div class="racha-mensaje racha-ayuda">Avance: ${acertadas}/${total} preguntas acertadas · la meta diaria se ajusta para terminar antes del 31 de julio</div>
    ${llama ? "" : `<div class="racha-mensaje">${DIAS_LLAMA_COLOR - n === 1 ? "Falta 1 día" : `Faltan ${DIAS_LLAMA_COLOR - n} días`} de racha para encender la llama</div>`}`;
  document.querySelectorAll(".racha-card").forEach(el => { el.innerHTML = html; });
}
guardarRacha();
mostrarRacha();
