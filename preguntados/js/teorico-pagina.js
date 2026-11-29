// Página propia del teórico (/preguntados/teorico). Mismos datos que el juego: TEMAS (preguntas.js) y desarrollo (teorico.js).
// Ancla de cada sección: #<tema>-<sección> (por ejemplo #luna-causa). No renombrar ids de secciones: romperían los enlaces.
(function () {
  const libro = `<a href="${LIBRO_URL}" target="_blank" rel="noopener"><i>${LIBRO}</i></a>`;
  document.getElementById("indice").innerHTML = TEMAS.map(t => `
    <details class="indice-tema" style="--c:${t.color}"><summary><a href="#${t.id}">${t.icono} ${t.nombre}</a></summary>
      <ol>${t.teoria.map(s => `<li><a href="#${t.id}-${s.id}">${s.titulo}</a></li>`).join("")}</ol></details>`).join("");
  document.getElementById("teorico").innerHTML = TEMAS.map(t => `
    <article class="teo-tema" id="${t.id}" style="--c:${t.color}">
      <h3>${t.icono} ${t.nombre}</h3>
      ${LIBRO_PAGS[t.id] ? `<p class="teo-libro">📚 Para profundizar: ${libro}, ${LIBRO_PAGS[t.id]}.</p>` : ""}
      ${t.teoria.map(s => `<section class="teo-sec" id="${t.id}-${s.id}">
        <h4><a class="ancla" href="#${t.id}-${s.id}" aria-label="Enlace a esta sección">#</a> ${s.titulo}</h4>
        ${s.desarrollo ? `<div class="teo-desarrollo">${s.desarrollo}</div>` : ""}
        <details class="teo-resumen"${s.desarrollo ? "" : " open"}><summary>En pocas palabras</summary><p>${s.texto}</p></details>
        <div class="teo-pie"><span></span><a class="btn chico teo-practicar" href="../?practicar=${encodeURIComponent(`c:${t.id}:${s.id}`)}">🌳 Practicar este concepto</a></div>
      </section>`).join("")}
    </article>`).join("") +
    `<p class="teo-libro">Referencia: ${libro}. Los textos de este teórico son propios; el libro se usó como estándar de los contenidos.</p>`;
  // Resaltar la sección del enlace.
  function resaltar() {
    document.querySelectorAll(".teo-sec.resaltada").forEach(x => x.classList.remove("resaltada"));
    const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.classList.contains("teo-sec")) { el.classList.add("resaltada"); el.scrollIntoView({ block: "start" }); }
  }
  window.addEventListener("hashchange", resaltar);
  resaltar();
})();
