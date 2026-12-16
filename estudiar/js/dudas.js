/* PESTAÑA DUDAS (t12). Pedido de Luca, 13/12/2026: «necesito una pestaña de dudas donde solo estén las dudas que estamos agregando
   en el chat y las que me equivoco de múltiple opción».
   - DUDAS: lo que se aclaró en el chat, escrito corto (qué es, ejemplo, regla para recordar). Cada duda nueva del chat se agrega al
     final de esta lista, con su fecha. Es solo para leer: no cuenta para la meta.
   - «Múltiple opción que fallaste»: la arma window.amErradas() (arranques.js) con las ⚡ y la teoría (df, cm, an, t) que tienen al menos
     un error, la falla más reciente primero, con la respuesta correcta y el porqué.
   - Mismo pedido: se ocultan las pestañas Código, Oído y Errores. Errores sigue existiendo (ahí está la conexión con GitHub: token,
     sincronización y notas como issues); se entra desde el botón «⚙️ GitHub y progreso» al pie de Dudas. */
const DUDAS=[
 {f:"13/12",t:"Fórmula y sentencia",a:`<b>Fórmula:</b> cualquier expresión bien formada: P(x), f(x) =′ c, (∀x)P(x).
<b>Sentencia:</b> fórmula <b>sin variables libres</b>. Con M sola ya vale o no vale.
• P(c): sentencia (c tiene valor fijo, c^M).
• (∀x)P(x): sentencia (x ligada: se recorren todos los elementos, no se elige uno).
• P(x): fórmula, NO sentencia: su valor depende de a qué apunte x (eso lo da una asignación, no M).
• (∀x)R(x, y): NO es sentencia (y libre). (∀x)(∃y)R(x, y): sí.
<b>Prueba rápida:</b> cada variable, ¿tiene un ∀ o ∃ de su nombre que la cubra? Si alguna no, no es sentencia.`},
 {f:"13/12",t:"Tipo de similaridad, estructura y asignación",a:`<b>Tipo de similaridad:</b> el idioma, sin significado. ⟨1; 1; 1⟩ = un predicado unario P, una función unaria f, una constante c.
<b>Estructura M:</b> un universo U y qué es cada símbolo. Ej. U = {a, b}, P^M = {a}, f^M(a) = b, f^M(b) = a, c^M = a.
<b>Asignación:</b> a cada <b>variable</b> le da un elemento de U (x ↦ b). M no la trae; hace falta solo para variables libres.
Ej.: con esa M y x ↦ b, P(f(x)) pregunta si f^M(b) = a está en P^M: sí, vale.`},
 {f:"13/12",t:"Libre, ligada y FV",a:`<b>Ligada:</b> la aparición está en el alcance de un ∀x o ∃x de su mismo nombre. <b>Libre:</b> no.
En (∀y)R(x, y) la x está libre: el ∀y liga solo a y.
<b>FV(φ)</b> = variables con al menos una aparición libre:
• atómica: todas sus variables (FV(R(x, y)) = {x, y});
• ¬, ∧, ∨, →: se unen (FV(φ ∧ ψ) = FV(φ) ∪ FV(ψ));
• cuantificador: saca su variable (FV((∀x)φ) = FV(φ) − {x}).
En P(x) ∧ (∀x)Q(x): una x libre alcanza ⇒ x ∈ FV.
<b>x ∉ FV(φ)</b>: x no aparece libre en φ (no aparece, o está toda ligada): φ no habla de un x en particular.`},
 {f:"13/12",t:"I∀: cuándo se puede generalizar",a:`Condición: x ∉ FV(hipótesis no canceladas). Si una hipótesis abierta tiene x libre, x es un elemento <b>particular</b> y generalizar no vale.
<b>Sí vale:</b>
<pre>(∀y)P(y)      premisa
──────── E∀ (∗ x libre para y en P(y))
  P(x)
──────── I∀   (x ∉ FV((∀y)P(y)) ✓)
(∀x)P(x)</pre><b>No vale:</b>
<pre>Q(x)    (∀y)(Q(y) → P(y))   premisas
          ──────────── E∀
          Q(x) → P(x)
───────────────────── E→
        P(x)
      ──────── I∀ ✗  (x ∈ FV(Q(x)))
      (∀x)P(x)</pre>«Juan es estudiante y todo estudiante estudia» no da «todos estudian».`},
 {f:"13/12",t:"Las 4 reglas de cuantificadores y su anotación",a:`<b>E∀:</b> (∀x)φ ⟶ φ[t/x]. (∗) <b>t libre para x en φ</b> (sobre el cuerpo, sin el ∀). Ej. Jul26: «f(x) libre para x en ¬P(x)».
<b>I∃:</b> φ[t/x] ⟶ (∃x)φ. (∗) <b>t libre para x en φ</b>. Ej. 2P26: «f(c,y) libre para x en P(x)».
<b>I∀:</b> φ ⟶ (∀x)φ. (∗) <b>x ∉ FV(hipótesis no canceladas)</b>.
<b>E∃:</b> de (∃x)φ y una derivación de ψ desde [φ]ⁿ ⟶ ψ, cancelando [φ]ⁿ. (∗) <b>x ∉ FV de ψ y de las hipótesis abiertas, salvo [φ]</b>. Ej. 2P26: «x ∉ FV({(∃x)(∃y)P(x,y), φ1, φ3})».
<b>Regla para recordar:</b> las que <b>ponen un término</b> (E∀, I∃) piden «t libre para x». Las que usan x como <b>cualquiera o testigo</b> (I∀, E∃) piden «x ∉ FV». Solo E∃ cancela (lleva número).`},
 {f:"13/12",t:"E∃: por qué repite la fórmula y qué son las hipótesis abiertas (Feb26 3b)",a:`E∃ no cambia la fórmula: su trabajo es <b>cancelar</b> el supuesto [P(z)]¹ cuando lo que concluís ya no depende de z.
Antes de cerrar, z no puede quedar libre: por eso primero I∃ la esconde: f(h(z)) =′ g(f(z)) ⟶ (∃w)f(h(w)) =′ g(f(w)). Después E∃(1) repite esa fórmula y cancela [P(z)]¹.
<b>Hipótesis abierta:</b> una hoja todavía no cancelada: las premisas (φ1, φ2) y los supuestos [ ] hasta que su regla los cierra.
(∗5) mira z ∉ FV de la conclusión, de φ1 y de φ2. [P(z)]¹ no va: es la que se cancela en ese paso.
<b>Ojo:</b> I∀ NO mira la conclusión (en (∀x)φ la x ya está ligada); mira solo las hipótesis abiertas. La que mira la conclusión es E∃.`},
 {f:"13/12",t:"Varios modelos no quiere decir «no completo» (primer orden)",a:`<b>Proposicional:</b> dos valuaciones distintas difieren en alguna letra pi ⇒ con dos modelos, Γ no decide pi. Ahí sí: Γ consistente es completo ⇔ <b>una sola</b> valuación.
<b>Primer orden:</b> dos estructuras distintas pueden cumplir <b>las mismas sentencias</b>. Siempre pasa con las <b>isomorfas</b> (la misma estructura con otros nombres: M con U = {a}, P = {a} y M′ con U = {b}, P = {b}). Th({M}) es maximal y tiene infinitos modelos.
<b>Lo que prueba «no completo»:</b> dos modelos que <b>difieren en una sentencia σ</b>. Entonces ni σ ni ¬σ se deriva.`},
 {f:"13/12",t:"Feb26 4c: Cons(α) no es consistente maximal",a:`α = (∀x)P(f(x)), β = P(c). De 4a: M_a ⊨ α y M_a ⊭ β. De 4b: M_b ⊨ α y M_b ⊨ β.
<b>Camino 1 (dos modelos que difieren en β):</b> M_a y M_b son modelos de α y no coinciden en β ⇒ α no decide β ⇒ Cons(α) no es completo ⇒ no es maximal. (Decir solo «tiene más de un modelo» NO alcanza.)
<b>Camino 2 (una σ que no decide):</b> M_a ⊭ β ⇒ α ⊭ β ⇒ β ∉ Cons(α). M_b es modelo de Cons(α) ∪ {β} ⇒ es consistente. Agregar β (que no está) sigue consistente ⇒ no es maximal.`},
 {f:"13/12",t:"La σ que separa dos modelos: el tamaño",a:`Γ = {(∀x)P(x)} con un modelo de 1 elemento y otro de 2 (P = todo U en los dos).
σ = (∃x)(∃y)¬(x =′ y) («hay al menos dos») vale en el de 2 y no en el de 1 ⇒ Γ no decide σ ⇒ no completo ⇒ no maximal.
<b>Con igualdad, el tamaño se dice con una sentencia:</b> «al menos 2»: (∃x)(∃y)¬(x =′ y) · «a lo sumo 1»: (∀x)(∀y)(x =′ y).
Sin =′ no se puede: hay que buscar la σ en P, f o c.`},
 {f:"13/12",t:"Los maximales de primer orden son las Th({M})",a:`<b>Para toda M, Th({M}) es maximal</b> (no hace falta nada especial de M): M es su modelo y decide toda σ.
<b>Todo Γ maximal es Th({M})</b>: Γ consistente ⇒ tiene un modelo M ⇒ Γ ⊆ Th({M}) ⇒ como Th({M}) es consistente y Γ es maximal, Γ = Th({M}).
<b>Ojo:</b> la igualdad la da ser MAXIMAL, no ser teoría. Cons(∅) es teoría, tiene modelos y no es Th({M}) (no tiene P(c) ni ¬P(c)).
<b>Pisadita:</b> Th(K) con K ≠ ∅ es consistente: ⊥ no vale en ninguna M.`},
 {f:"13/12",t:"Formas de probar que algo es maximal (primer orden)",a:`1. <b>Es Th({M})</b> de una sola estructura → siempre maximal.
2. <b>Es Cons(Δ)</b> → Δ consistente y completo (todos los modelos de Δ coinciden en cada σ; típico: Δ fija tamaño, P, f, c).
3. <b>Es Th(K)</b> → todas las M de K coinciden en cada σ (ej. isomorfas) ⇒ Th(K) = Th({M}).
4. <b>Teoría + consistente + completo.</b>
5. <b>Definición:</b> consistente y, para toda σ, σ ∈ Γ o ¬σ ∈ Γ.
6. <b>Contiene un maximal y es consistente</b> → es ese.
<b>Refutar:</b> dos modelos que difieren en una σ · una σ que no decide · estrictamente dentro de un consistente · inconsistente · no es teoría.
<b>La pregunta que decide:</b> ¿qué deja libre? Si nada → probar (1, 2, 3). Si algo → esa es la σ.`},
 {f:"13/12",t:"Cons(Δ) maximal ⇔ Δ consistente y completo (dos pruebas)",a:`<b>Con ⊢:</b> ⇐ Cons(Δ) deriva lo mismo que Δ ⇒ consistente; Δ completo ⇒ Δ ⊢ σ o Δ ⊢ ¬σ ⇒ σ o ¬σ ∈ Cons(Δ) ⇒ maximal. ⇒ Cons(Δ) consistente y Δ ⊆ Cons(Δ) ⇒ Δ consistente; σ o ¬σ ∈ Cons(Δ) ⇒ Δ ⊢ σ o Δ ⊢ ¬σ.
<b>Con modelos:</b> Cons(Δ) = Th(Mod(Δ)). Mod(Δ) ≠ ∅ ⇒ consistente. Δ completo = <b>todos los modelos de Δ coinciden en σ</b> ⇒ σ o ¬σ ∈ Th(Mod(Δ)).
<b>Ojo:</b> «completo = un solo modelo» es de proposicional. En primer orden es «todos los modelos coinciden en cada σ».
Usar la de ⊢ si la letra da derivaciones; la de modelos si da estructuras.`},
 {f:"13/12",t:"Th({M}) no es lo mismo que Th(Mod(Γ))",a:`<b>Th({M})</b>: Th de UNA estructura ⇒ siempre maximal (M decide toda σ).
<b>Th(Mod(Γ))</b>: Th de una CLASE (todos los modelos de Γ) = Cons(Γ) ⇒ maximal solo si <b>todos los modelos coinciden en cada σ</b> (Γ completo).
<b>Regla para recordar: mirá qué hay adentro del Th.</b> {M} → maximal. Mod(Γ) o K → ¿todas coinciden? Si una σ las separa, no.
<b>Cons(Δ) es un Th(K)</b> con K = Mod(Δ). Por eso «Cons(Δ) maximal ⇔ Δ completo» y «Th(K) maximal ⇔ las M de K coinciden» son la misma regla.
<b>Dic24 4b:</b> Th(Mod({α, β})) = Cons({α, β}). α y β no hablan de c ⇒ M1 (U = {◦}, P = {◦}, c = ◦) cumple P(c) y M2 (U = {◦, •}, P = {•}, c = ◦) no. Ni P(c) ni ¬P(c) ⇒ no maximal.`},
 {f:"14/12",t:"Qué es K",a:`<b>K es una bolsa de estructuras.</b> Con tipo solo P: M1: U = {a}, P = {a} · M2: U = {a, b}, P = {a} · M3: U = {a, b}, P = ∅.
K = {M1, M2} es una K; «todas las estructuras de 2 elementos» es otra (infinita).
<b>Th(K)</b> = lo que vale en TODAS las de la bolsa:
• (∃x)P(x) vale en M1 y M2 ⇒ ∈ Th({M1, M2}).
• (∀x)P(x) vale en M1, no en M2 ⇒ ∉. ¬(∀x)P(x) falla en M1 ⇒ ∉. No lo decide ⇒ no maximal.
<b>De dónde salen:</b> casi siempre K = Mod(Γ), todas las M que cumplen Γ. Mod({(∃x)P(x)}) tiene a M1 y M2, no a M3.
<b>Proposicional:</b> lo mismo con valuaciones. Th({v}) = {φ | v(φ) = 1}.`},
 {f:"14/12",t:"Maximal con la definición: por qué Th({M}) sí y Th(Mod(Γ)) no",a:`<b>Definición:</b> maximal = consistente y, para cualquier σ ∉ Γ, Γ ∪ {σ} es inconsistente.
<b>Th(Mod(Γ)) es lo que es verdad en TODOS los modelos.</b>
• Nunca tiene σ y ¬σ juntas (ningún modelo cumple las dos) ⇒ consistente (si Γ tiene modelo).
• Cuando los modelos <b>no se ponen de acuerdo</b> sobre σ, deja afuera las dos. Queda lugar para agregar σ o ¬σ sin chocar ⇒ <b>no es maximal</b>.
<b>Th({M})</b>: un solo modelo, nunca hay desacuerdo: de cada par σ, ¬σ entra una. Si σ falta, ¬σ ya está y agregar σ choca ⇒ <b>maximal</b>.
<b>Dic24:</b> P(c) ∈ Th({M1}) ⇒ Th({M1}) ∪ {¬P(c)} inconsistente. Pero ni P(c) ni ¬P(c) ∈ Th(Mod({α, β})), y Th(Mod({α, β})) ∪ {¬P(c)} tiene modelo M2 ⇒ consistente ⇒ no maximal.
<b>En una frase:</b> maximal es no dejar ninguna σ sin decidir; Th de la bolsa deja sin decidir justo aquello en lo que los modelos no coinciden.`},




 {f:"12/12",t:"¿Cuántos maximales contienen a Γ? Uno por valuación (Dic25 4a)",a:`Cada v con v(Γ) = 1 da un maximal {φ | v(φ) = 1} que contiene a Γ, y valuaciones distintas dan maximales distintos.
Dic25 4a: Γ = {pi ↔ pi+1} lo cumplen solo v0 (todo 0) y v1 (todo 1) ⇒ exactamente <b>dos</b> maximales contienen a Γ.
Uno solo ⇔ Γ completo (una sola valuación).`},
 {f:"12/12",t:"Teorías que no son completas: no solo Cons(∅)",a:`Cons(∅) (las tautologías) es el más simple, pero cualquier Cons de algo que no fije todas las letras sirve: Cons({p0}) no decide p1.
Y {p0, p1, …} es completo pero <b>no</b> teoría (no tiene p0 ∧ p1).`},

 {f:"14/12",t:"Hipótesis abiertas: cuáles son y cómo se cancelan",a:`<b>Abiertas en un punto</b> = las <b>premisas del problema</b> (nunca se cancelan) + las <b>suposiciones [φ]</b> de más arriba que ninguna regla cerró todavía.
<b>Qué reglas cancelan</b> (abren una suposición y la cierran al bajar):
· <b>I→</b>: [φ]¹ … ψ ⇒ φ → ψ, cancela [φ]¹.
· <b>I¬</b>: [φ]¹ … ⊥ ⇒ ¬φ, cancela [φ]¹.
· <b>RAA</b>: [¬φ]¹ … ⊥ ⇒ φ, cancela [¬φ]¹.
· <b>E∨</b>: φ ∨ ψ, [φ]¹ … χ, [ψ]¹ … χ ⇒ χ, cancela [φ]¹ y [ψ]¹.
· <b>E∃</b>: (∃x)φ, [φ]¹ … ψ ⇒ ψ, cancela [φ]¹.
Ninguna otra cancela (I∀ y E∀ tampoco: I∀ solo MIRA las abiertas).
<b>El número</b> de la regla se escribe en la hoja que cierra: [φ]¹ ↔ I→¹.
<b>Desde dónde:</b> una [φ]¹ está cancelada solo <b>debajo</b> de su regla. Entre la hoja y esa regla sigue abierta.
<b>Cómo mirarlas en un nodo:</b> subí por cada rama hasta las hojas; una hoja es abierta salvo que una regla entre la hoja y el nodo la haya cancelado.
<b>Por qué importa el orden:</b> con [P(x)]¹ … Q(x), hacer I∀ antes de I→¹ está mal (P(x) abierta, x libre). Primero I→¹ da P(x) → Q(x), ya sin [P(x)] abierta, y ahí I∀ da (∀x)(P(x) → Q(x)).`},
 {f:"14/12",t:"Truquitos de examen: las ideas que no salen del teórico",a:`Sale de contar los 11 exámenes del proyecto (doc «estadisticas/logica-patrones-resolucion.md»). Cada uno tiene su múltiple opción en esta pestaña.
<b>1. Testigos triviales.</b> Fórmulas: ⊥, ¬⊥, p0. Conjuntos: ∅, {⊥}, {p0, p1, …}, Cons(∅). Valuaciones: todo 0, todo 1. <i>Antes de probar, pruebo los típicos.</i>
<b>2. Universo unitario.</b> Rompe «hay al menos dos»; ahí toda F es la identidad. En un universo chico, si no existe, pruebo todas las F.
<b>3. F que intercambia dos elementos</b> (◦ ↔ •): sin puntos fijos y se deshace sola. Con tres, la cíclica.
<b>4. Completo ⇔ una sola valuación</b> (proposicional): existe y es única.
<b>5. No maximal: una σ que no decide</b> (dos modelos que difieren en σ), o Cons ∪ {σ} sigue consistente.
<b>6. {φ | v(φ) = 1} es consistente maximal:</b> una v, un maximal.
<b>7. Simplificar Γ antes de pensar:</b> pi → ¬pi eq ¬pi; (pi → pi+1) ∧ (¬pi → ¬pi+1) eq pi ↔ pi+1.
<b>8. Todo maximal contiene los teoremas</b> (¬⊥ ∈ Γ), y Cons(Δ) también.
<b>9. Th({M}) es maximal;</b> lo que está estrictamente adentro de un consistente no es maximal.
<b>10. Deducción natural, meta α ∨ β:</b> RAA suponiendo ¬(α ∨ β), y adentro I∨ de un lado.
<b>11. Inducción, refutar:</b> el contraejemplo está en los elementos más chicos.`},
 {f:"14/12",t:"Maximal y Th(K): más estructuras, menos sentencias",a:`<b>Th(K)</b> = las sentencias verdaderas en TODA estructura de K: lo que todas tienen en común.
<b>El mareo:</b> «abarca todo porque tiene todas sus derivaciones» describe a una <b>teoría</b>. <b>Maximal</b> es además no dejar lugar: agregar cualquier σ que no esté lo vuelve inconsistente.
<b>K = universos de hasta 2 elementos</b> (solo =′): σ = «hay al menos dos» falla en la de 1 y vale en la de 2 ⇒ ni σ ni ¬σ en Th(K). Th(K) ∪ {σ} tiene modelo (la de 2) ⇒ consistente ⇒ <b>no es maximal</b>.
<b>Th({M1}) frente a Th(K):</b> son conjuntos distintos. Th({M1}) es la hoja completa de un alumno; Th(K) son las respuestas en que todos coinciden, con blancos. Th(K) ⊊ Th({M1}).
<b>Cuándo Th(K) sí es maximal:</b> si las M de K coinciden en toda σ (exactamente 2 elementos, solo =′). Si el lenguaje tiene P, ya pueden diferir.
<b>Versitos:</b> «Más estructuras, menos sentencias.» «Si entra algo sin romper, no era maximal.»`},
];
(function(){const b=document.createElement("button");b.id="t12";b.className="btn tab";b.textContent="Dudas";
 const nav=document.querySelector("nav.tabs"),t11=$("t11");if(nav){if(t11&&t11.nextSibling)nav.insertBefore(b,t11.nextSibling);else nav.appendChild(b)}
 ["t4","t5","t8"].forEach(id=>{const x=$(id);if(x)x.hidden=true});/* Código, Oído y Errores, ocultas (13/12) */
 /* 14/12 noche — REPETICIÓN ESPACIADA en Dudas (Luca: «mi prioridad es que funcione intensamente el spaced repetition: algo que contesto
    siempre bien tiene que aparecer mucho menos seguido porque ya lo aprendí. Quiero estos últimos dos días para fortalecer mis dudas
    actuales y no las pasadas»). Reemplaza la cola «du1», donde una tarjeta acertada salía de la cola y en «Otra vuelta» volvía TODO igual.
    20:40 (Luca: «no lo manejes con horas porque es posible que me quede sin tarjetas si acierto todas»): el espaciado es por POSICIONES
    en una cola que nunca se vacía, no por horas.
    - Estado «du2» (sincronizado, sync.js): {q: cola de ids, c: por tarjeta {b: caja 0–4, ok, no}}.
    - Al responder, la tarjeta vuelve a la cola a una distancia que depende de su caja: mal → caja 0, 3 tarjetas después;
      caja 1 → 6 después; 2 → 15; 3 → 35; 4 (aprendida) → al final de la cola.
    - Bien → sube una caja. Bien en una tarjeta NUEVA (nunca vista) → salta a la caja 2.
    - Dudas ACTUALES = error en los últimos 2 días (log de errores «err1», por el texto de la pregunta) o tarjeta nueva del chat: arrancan en
      caja 0, adelante. Lo fallado antes y acertado después arranca en caja 2; lo siempre acertado, en caja 3, atrás.
    - Una falla en otra pestaña (Decisiones, Métodos rápidos) posterior a la última respuesta en Dudas la vuelve caja 0 y la trae adelante. */
 /* 21:15 (Luca: «me bajaron 24 tarjetas a caja 0»): no bajó ninguna (las 24 eran las nuevas sin contestar), pero estaban TRABADAS: con una
    cola en la que cada respuesta saca la primera y mete una en la posición 15, todo lo que está más atrás de la 15 no avanza nunca.
    Ahora cada tarjeta tiene un TURNO (d) en un contador de respuestas (n): vuelve en el turno n + distancia, y sale siempre la de turno
    más bajo (a igualdad, la caja más baja). Las de atrás avanzan solas y la cola sigue sin vaciarse nunca. */
 let DSEC="jugar",DS=null,DCUR=null;const DK2="du2",H=3600e3,GAP=[3,6,15,35];
 const dLd=()=>{try{DS=JSON.parse(localStorage.getItem(DK2)||"null")}catch(e){DS=null}if(!DS||typeof DS!="object"||!DS.c){DS=null;return}
  if(DS.n==null){/* migración desde la cola: el orden actual pasa a ser el turno */const q=Array.isArray(DS.q)?DS.q:[];DS.n=0;
   q.forEach((id,i)=>{if(DS.c[id])DS.c[id].d=i});Object.values(DS.c).forEach(e=>{if(e.d==null)e.d=q.length});delete DS.q}};
 const dSv=()=>{try{localStorage.setItem(DK2,JSON.stringify(DS))}catch(e){}};
 /* ids con error en los últimos 2 días → hora del último error, desde el log de errores (guarda el texto de la pregunta, no el id) */
 function dRecientes(){const out=new Map();let L=[];try{L=(JSON.parse(localStorage.getItem("err1")||"{}").log)||[]}catch(e){}
  const lim=Date.now()-2*24*H,cards=LGARR.filter(c=>/^(df|cm|an|t)\d/.test(c.id));
  L.forEach(x=>{if(x.w!="ar"||!x.t||x.t<lim)return;const m=/· ([a-z]+\/[A-Za-z0-9]+)$/.exec(x.g||"");const put=id=>out.set(id,Math.max(out.get(id)||0,x.t));if(m){put("mr:"+m[1]);return}
   const c=cards.find(c=>x.q&&c.t.endsWith(" · "+x.q));if(c)put(c.id)});return out}
 /* qué tarjetas entran en Dudas: las de amDudasIds (falladas alguna vez + dudas del chat) y cualquiera fallada en los últimos 2 días */
 /* 15/12 (Luca: «vamos a limpiar la categoría Dudas, que ya la aprendí, y focalizarnos en anotaciones y caminos de deducción»): lo que
    estaba en Dudas se ARCHIVA (DS.ar = id → hora) y deja de salir. Vuelve solo si lo fallás en otra pestaña DESPUÉS de archivado.
    Las tarjetas nuevas (an12–an19, df93–df106) entran solas, en caja 0. */
 /* 15/12 (Luca: «fijate en anotaciones y en pineados si quedó alguna duda pendiente para agregar»): todo lo FIJADO 📌 (A.pin en Decisiones,
    MA.pin en ⚡) entra a Dudas aunque esté archivado: si lo fijaste, todavía es una duda. */
 const dFijadas=()=>{let a={},m={};try{a=(JSON.parse(localStorage.getItem("ar1")||"{}").pin)||{}}catch(e){}try{m=(JSON.parse(localStorage.getItem("mr1")||"{}").pin)||{}}catch(e){}return Object.keys(a).filter(id=>LGARR.some(c=>c.id==id))/* las retiradas (p. ej. df46) no */.concat(Object.keys(m).map(k=>"mr:"+k))};
 function dPool(){const d=amDudasIds(),r=dRecientes(),ar=(DS&&DS.ar)||{},fij=dFijadas();
  return{ids:[...new Set(d.bad.concat(d.chat,[...r.keys()]))].filter(id=>!ar[id]||(r.get(id)||0)>ar[id]).concat(fij.filter(id=>!(DS&&DS.c[id]))).filter(id=>!/^an\d/.test(id))/* 15/12 23:00 (Luca: «quitá de Dudas las tarjetas de anotaciones de cuantificadores»): van a la pestaña ∀∃ (cuantif.js) */,r,fij}}
 function dArchivar(){if(!DS||DS.lim15)return;const now=Date.now();DS.ar=DS.ar||{};Object.keys(DS.c).forEach(id=>{DS.ar[id]=now;delete DS.c[id]});DS.lim15=1}
 const dMete=(id,dist)=>{DS.c[id].d=DS.n+dist};
 const dDist=b=>b>=4?2*Object.keys(DS.c).length/* aprendida: al final */:GAP[b];
 const dOrden=()=>Object.keys(DS.c).sort((a,b)=>DS.c[a].d-DS.c[b].d||DS.c[a].b-DS.c[b].b);
 function dSembrar(){let st={},mst={};try{st=(JSON.parse(localStorage.getItem("ar1")||"{}").st)||{}}catch(e){}try{mst=(JSON.parse(localStorage.getItem("mr1")||"{}").st)||{}}catch(e){}
  DS=DS||{v:3,n:0,c:{}};dArchivar();
  Object.keys(DS.c).forEach(id=>{if(/^an\d/.test(id)||!id.startsWith("mr:")&&!LGARR.some(c=>c.id==id))delete DS.c[id]})/* 15/12: las retiradas salen enseguida, no cuando les toca el turno */;
  const P=dPool();const nuevas=[];
  P.ids.forEach(id=>{if(DS.ar&&DS.ar[id]&&!DS.c[id])delete DS.ar[id]})/* volvió por una falla nueva: sale del archivo */;
  P.ids.forEach(id=>{if(DS.c[id])return;const s=id.startsWith("mr:")?mst[id.slice(3)]:st[id];let b;
   if(P.r.has(id)||!s||!s[1]||P.fij.includes(id))b=0;else if(s[0]<s[1])b=2;else b=3;DS.c[id]={b,ok:0,no:0,nueva:!s||!s[1]?1:0,uf:P.r.get(id)||0};nuevas.push(id)/* uf: la falla que ya la puso en caja 0 no la vuelve a mover */});
  /* las que entran: caja 0 adelante (las fallas recientes antes que las nunca vistas), las demás atrás por caja */
  const rec=id=>P.r.get(id)||0;
  nuevas.sort((a,b)=>DS.c[a].b-DS.c[b].b||rec(b)-rec(a));
  let cero=nuevas.filter(id=>DS.c[id].b==0);const resto=nuevas.filter(id=>DS.c[id].b>0);
  /* 15/12: las nuevas se intercalan por tipo (anotaciones an…, caminos df…), para no hacer un tipo entero y después el otro */
  {const g={};cero.forEach(id=>{const k=id.replace(/\d+$/,"");(g[k]=g[k]||[]).push(id)});const L=Object.values(g),out=[];for(let i=0;L.some(l=>i<l.length);i++)L.forEach(l=>{if(i<l.length)out.push(l[i])});cero=out}
  cero.forEach((id,i)=>DS.c[id].d=DS.n+i);resto.forEach((id,i)=>DS.c[id].d=DS.n+dDist(DS.c[id].b)+i);
  P.r.forEach((t,id)=>{const e=DS.c[id];if(e&&!nuevas.includes(id)&&t>Math.max(e.uf||0,e.ua||0)+5000){e.b=0;e.uf=t;dMete(id,0)}});
  dSv()}
 const dCuenta=()=>{const E=Object.values(DS.c);return{act:E.filter(e=>e.b<=1).length,apr:E.filter(e=>e.b>=4).length,tot:E.length}};
 /* 14/12 20:51 (Luca: «quiero un contador de cuántas tarjetas llevo en caja 4; es mi meta para terminar mi repaso»): barra de meta arriba.
    20:59 (Luca: «quiero que aparezca para cada tarjeta el número de caja, y la cantidad de tarjetas por caja»): una píldora por caja con su
    cantidad (la de la tarjeta actual, resaltada) y «📦 Esta tarjeta: caja N». La cabecera se vuelve a poner si la tarjeta se redibuja al responder. */
 const hdr=()=>{const k=dCuenta(),pc=k.tot?Math.round(100*k.apr/k.tot):0,cj=[0,1,2,3].map(i=>Object.values(DS.c).filter(e=>e.b==i).length);return`<div class="card" data-duhdr="1"><div class="row between"><b>❓ Dudas · repetición espaciada</b><span class="mut">dudas actuales ${k.act}</span></div><div style="margin-top:8px"><div class="row between"><b>🎯 Meta: caja 4</b><b>${k.apr} / ${k.tot}</b></div><div style="height:10px;border-radius:5px;background:#e5e7eb;margin-top:4px;overflow:hidden"><div style="height:100%;width:${pc}%;background:#16a34a"></div></div><div class="row" style="gap:4px;margin-top:6px;flex-wrap:wrap">${[0,1,2,3,4].map(i=>`<span style="padding:2px 8px;border-radius:10px;font-size:.85em;${DCUR&&DS.c[DCUR]&&DS.c[DCUR].b==i?"background:#1d4ed8;color:#fff":"background:#e5e7eb;color:#111827"}/* 21:05: color de letra explícito (en modo oscuro quedaba blanco sobre gris claro) */">caja ${i}: <b>${i<4?cj[i]:k.apr}</b></span>`).join("")}</div>${DCUR&&DS.c[DCUR]?`<div style="margin-top:6px"><b>📦 Esta tarjeta: caja ${DS.c[DCUR].b}</b> <span class="mut">· bien ${DS.c[DCUR].ok} · mal ${DS.c[DCUR].no}</span></div>`:""}</div><div class="row" style="gap:6px;margin-top:6px"><button class="btn" data-du="leer">📖 Leer las dudas</button><button class="btn" data-du="gh">⚙️ GitHub</button></div></div>`};
 /* la tarjeta se redibuja al responder (arranques.js) y borra la cabecera: se vuelve a poner */
 new MutationObserver(()=>{if(TAB!=12||DSEC!="jugar"||!DCUR||!DS||V.querySelector("[data-duhdr]"))return;V.insertAdjacentHTML("afterbegin",hdr())}).observe(V,{childList:true});
 window.AMNEXTDU=ok=>{dLd();if(DS&&DCUR&&DS.c[DCUR]){const e=DS.c[DCUR],now=Date.now();
   if(ok){e.ok++;e.b=e.nueva&&e.b==0?2:Math.min(4,e.b+1)}else{e.no++;e.b=0;e.uf=now}
   e.ua=now;e.nueva=0;DS.n++;dMete(DCUR,ok?dDist(e.b):GAP[0]);dSv()}DCUR=null;duOpen()};
 function duJugar(){dLd();/* siempre desde localStorage: la sincronización (sync.js, clave du2) puede haberla traído de otro dispositivo */dSembrar();window.AMNEXT=window.AMNEXTDU;
  for(const x of dOrden()){const ok=x.startsWith("mr:")?amJugarMR(x.slice(3)):amJugar(x);if(ok){DCUR=x;V.insertAdjacentHTML("afterbegin",hdr());return}delete DS.c[x];dSv()}
  V.innerHTML=hdr()+`<div class="card"><b>No hay dudas cargadas.</b></div>`}
 function duLeer(){window.AMNEXT=null;const er=typeof amErradas=="function"?amErradas():{n:0,h:""};
  V.innerHTML=`<div class="card"><div class="row between"><b>📖 Dudas para leer</b><button class="btn pri" data-du="jugar">▶ Volver a la práctica</button></div></div>`
  +DUDAS.slice().reverse().map(d=>`<details class="card"><summary><b>${esc(d.t)}</b> <span class="mut">· ${esc(d.f)}</span></summary><div style="margin-top:8px;white-space:pre-line;line-height:1.45">${d.a}</div></details>`).join("")
  +`<details class="card"><summary><b>❌ MO que fallaste (${er.n})</b></summary></details>`+er.h}
 function duOpen(){if(DSEC=="leer")duLeer();else duJugar()}
 window.duOpen=duOpen;
 V.addEventListener("click",ev=>{if(TAB!=12)return;const x=ev.target.closest("[data-du]");if(!x)return;const a=x.dataset.du;if(a=="gh"){tab(5);return}DSEC=a;duOpen()});
 {const _tab=tab;tab=function(i){const y=$("t12");if(y)y.className="btn tab"+(i==12?" on":"");if(i!=12){window.AMNEXT=null;return _tab(i)}_tab(5);TAB=12;
   ["t0","t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11"].forEach(j=>{const z=$(j);if(z)z.className="btn tab"});if(y)y.className="btn tab on";duOpen()}}
 b.onclick=()=>tab(12)})();
