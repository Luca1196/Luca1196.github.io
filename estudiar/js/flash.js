/* FLASHCARDS DE TEORÍA (29/11, pedido de Luca: «necesito una sección de flashcards con el teórico de modelos, valuaciones y demás dudas que se repiten;
   reciclá el código de las flashcards de la sección Memorizar de astrofísica»).
   - Reciclado de astrofisica/app.js (MODO MEMORIZAR): una COLA de ids; al calificar, la tarjeta vuelve a entrar n lugares más adelante
     (POS: Otra vez 1, Difícil 2, Bien 5, Fácil al final). Sin fechas (Luca no quiere vencimientos). Las posiciones se cuentan solo entre
     las tarjetas de la categoría elegida. Atajos: espacio = dar vuelta; 1–4 = calificar.
   - Contenido: las dudas que se repitieron en las exportaciones de errores (términos/fórmulas/valuación, Mod/Th/Cons, ∉ vs ⊬, ∀ vs ∃, ramas del
     tableau, anotaciones de cuantificadores, tipo de similaridad, ⊨ en una valuación). Frente = pregunta corta; dorso = respuesta + nota.
   - Los ids son FIJOS (el progreso se guarda con ellos): no cambiarlos; para corregir una tarjeta se cambia el texto.
   - Pestaña nueva t10 «Flashcards». tab() es del núcleo y conoce 0–9: acá se envuelve para atender el 10 sin tocar el resto.
   - Estado en localStorage «fl1» ({cola}), sincronizado (KEYS de sync.js). */
const FLC=[
 /* términos, fórmulas y valuaciones */
 {id:"f01",c:"Términos y fórmulas",f:"En P(c), ¿qué nombra un elemento del universo?",b:"c, el TÉRMINO. La estructura dice cuál (c^M ∈ U).",n:"Términos: x, c, f(c). P(c) es una fórmula: no nombra nada, afirma algo."},
 {id:"f02",c:"Términos y fórmulas",f:"En una estructura M, ¿qué es una fórmula (una sentencia)?",b:"Algo que vale 1 o 0: verdadera o falsa en M.",n:"P(c) vale 1 si el elemento que nombra c está en P."},
 {id:"f03",c:"Términos y fórmulas",f:"¿Qué es una constante c?",b:"Un nombre para UN elemento fijo, que elige la estructura.",n:"Si cambia la estructura, c puede nombrar a otro, y P(c) puede cambiar de valor. En PROP, ⊥ es otra cosa: una constante lógica."},
 {id:"f04",c:"Términos y fórmulas",f:"¿Qué es v^M?",b:"La valuación que da la estructura M: v^M(φ) = 1 ⇔ M ⊨ φ.",n:"En predicados las valuaciones no desaparecen: la estructura las produce."},
 {id:"f05",c:"Términos y fórmulas",f:"Variable x vs constante c vs ā",b:"x recorre el universo (la mueven ∀ y ∃). c nombra un elemento fijo (viene en el lenguaje). ā es un nombre que se AGREGA para hablar de cada elemento al evaluar.",n:""},
 /* 29/11 (Luca: «¿las fórmulas y los predicados no están en PROP? porque los defino luego» — la clave de su confusión): dos lenguajes distintos. */
 {id:"f06",c:"Términos y fórmulas",f:"¿P(x) o (∀x)P(x) están en PROP?",b:"No. PROP es el lenguaje PROPOSICIONAL: letras p0, p1, …, ⊥ y conectivos. Las fórmulas con términos, predicados y cuantificadores son de OTRO lenguaje: el de predicados (TERM, FORM, SENT).",n:"Son dos lógicas: proposicional (PROP, modelos = valuaciones) y de predicados (FORM, modelos = estructuras). Conectivos, ⊢, Cons, Mod, consistente… existen en las dos."},
 {id:"f07",c:"Términos y fórmulas",f:"¿Por qué en predicados «defino» los símbolos en cada ejercicio?",b:"Porque el lenguaje de predicados no viene fijo: el tipo de similaridad dice qué predicados, funciones y constantes hay, y con eso quedan definidos TERM y FORM de ese ejercicio.",n:"En PROP no hay nada que declarar: las letras ya están. En predicados, cada ejercicio arma su lenguaje."},
 {id:"f08",c:"Términos y fórmulas",f:"¿Qué papel cumple P(c) comparado con una letra p0?",b:"El mismo: es una fórmula atómica que vale 0 o 1. La diferencia es que su valor no se elige: lo calcula la estructura (¿el elemento de c está en P?).",n:"Por eso la tabla de verdad de los conectivos es la misma en las dos lógicas."},
 /* 29/11 (Luca: «me confundo modelo con estructura, por la M»). */
 {id:"f09",c:"Modelos",f:"Estructura vs modelo",b:"ESTRUCTURA = cualquier interpretación del lenguaje (M = ⟨U, …⟩). MODELO es una relación: M es modelo DE Γ si M ⊨ Γ. Todo modelo es una estructura; no toda estructura es modelo de un Γ dado.",n:"Se usa la letra M para las dos cosas. ⟨matrices, ·, I⟩ es una estructura, pero no es modelo de la conmutatividad; ⟨ℕ, +, 0⟩ sí. En PROP igual: toda valuación es una valuación; modelo de Γ es la que hace 1 a Γ."},
 /* modelos */
 {id:"f10",c:"Modelos",f:"«v es modelo de Γ» quiere decir…",b:"v(φ) = 1 para TODA φ ∈ Γ.",n:"Cada fórmula de Γ es una exigencia. Siempre es modelo DE un conjunto."},
 {id:"f11",c:"Modelos",f:"¿PROP es un modelo?",b:"No: PROP es un conjunto de FÓRMULAS. Y no tiene ningún modelo (contiene ⊥: es inconsistente).",n:"Los modelos son valuaciones (PROP) o estructuras (predicados)."},
 {id:"f12",c:"Modelos",f:"Mod(∅) =",b:"Todas las valuaciones.",n:"∅ no exige nada. Es el extremo opuesto de PROP, que no tiene ninguno."},
 {id:"f13",c:"Modelos",f:"Mod(Γ) = ∅ ⇔",b:"Γ es inconsistente.",n:"Corrección (⇐) y completitud (⇒). Dicho al revés: consistente ⇔ tiene modelo."},
 {id:"f14",c:"Modelos",f:"Si Γ ⊆ Δ, ¿qué pasa con Mod?",b:"Mod(Δ) ⊆ Mod(Γ).",n:"Más fórmulas = más exigencias = menos modelos."},
 {id:"f15",c:"Modelos",f:"Mod(Γ ∪ Δ) =",b:"Mod(Γ) ∩ Mod(Δ).",n:"Hay que cumplir las de Γ Y las de Δ."},
 {id:"f16",c:"Modelos",f:"Mod(Cons(Γ)) =",b:"Mod(Γ).",n:"Lo que Γ deriva ya vale en todos sus modelos (corrección): no exige nada nuevo."},
 {id:"f17",c:"Modelos",f:"Th(Mod(Γ)) =",b:"Cons(Γ).",n:"Completitud: vale en todos los modelos ⇔ se deriva. Se usa en Feb26 Ej. 4a y 2P26 Ej. 4b."},
 {id:"f18",c:"Modelos",f:"Si K ⊆ K′, ¿qué pasa con Th?",b:"Th(K′) ⊆ Th(K).",n:"Menos estructuras, más fórmulas verdaderas en todas. Práctico 9, ej. 4; 2P26 Ej. 4b."},
 {id:"f19",c:"Modelos",f:"Th({M}) es…",b:"Consistente maximal.",n:"Lo verdadero en UNA estructura: decide cada sentencia. 2P26 Ej. 4e."},
 /* consistencia */
 {id:"f20",c:"Consistencia",f:"{φ | v(φ) = 1} es…",b:"Consistente maximal, con un único modelo: v.",n:"Contiene TODAS las fórmulas verdaderas en v, no solo las letras (p0, ¬p1, p0 ∨ p7, ¬⊥, …). Jul26 Ej. 4a."},
 {id:"f21",c:"Consistencia",f:"Completo",b:"Para toda φ: Γ ⊢ φ o Γ ⊢ ¬φ (DECIDE derivando). ⇔ hay exactamente una valuación que lo cumple.",n:"Práctico 5, ej. 17; Jul26 Ej. 4c: se prueba existencia y unicidad."},
 {id:"f22",c:"Consistencia",f:"Maximal",b:"Para toda φ: φ ∈ Γ o ¬φ ∈ Γ (lo TIENE adentro). Maximal = completo + teoría.",n:"{p0, p1, …} es completo y no maximal: p0 ∧ p1 no está."},
 {id:"f23",c:"Consistencia",f:"Teoría",b:"Cons(Γ) ⊆ Γ: todo lo que deriva ya está adentro (cerrado por derivación).",n:"No dice nada de ⊥: PROP es teoría e inconsistente; Cons(∅) es teoría y consistente. La única teoría inconsistente es PROP."},
 {id:"f24",c:"Consistencia",f:"φ ∉ Γ vs Γ ⊬ φ",b:"∉ = no está escrita en Γ. ⊬ = no se deriva de Γ. Lo primero no dice nada de lo segundo.",n:"p0 ∧ p1 ∉ {p0, p1}, pero {p0, p1} ⊢ p0 ∧ p1."},
 {id:"f25",c:"Consistencia",f:"¿Cómo se prueba Γ ⊬ φ?",b:"Con una valuación que haga 1 a Γ y 0 a φ.",n:"Contrarrecíproco de corrección: si Γ ⊢ φ, φ valdría en todo modelo de Γ."},
 {id:"f26",c:"Consistencia",f:"φ independiente de Γ",b:"Γ ⊬ φ y Γ ⊬ ¬φ: dos modelos de Γ, uno con φ en 1 y otro con φ en 0.",n:"Ejemplo: {p0} y p1: v con p1 = 0 y w con p1 = 1, las dos con p0 = 1."},
 {id:"f27",c:"Consistencia",f:"¿Cómo se prueba que Γ es consistente?",b:"Con UNA valuación que haga 1 a todo Γ (condición suficiente, lema 1.6.4).",n:"Si es infinito, el método es el mismo."},
 /* lectura */
 {id:"f30",c:"Lectura",f:"(∀x)φ vs (∃x)φ en una estructura",b:"∀: para CADA elemento; se refuta con un contraejemplo. ∃: para ALGUNO; se prueba con un testigo.",n:"Confusión repetida: leer un ∀ como ∃ («alguna valuación» cuando era «toda»)."},
 {id:"f31",c:"Lectura",f:"β ⊨ φ, leído en una valuación v",b:"Si v(β) = 1, entonces v(φ) = 1.",n:"No es al revés, y no es igualdad: si v(β) = 0, v(φ) puede ser cualquiera."},
 {id:"f32",c:"Lectura",f:"α eq β",b:"v(α) = v(β) para TODA valuación v.",n:"Para probar una igualdad de valuaciones se miran todos los casos, también los que dan 0."},
 /* f33 reescrita 29/11 (Luca: «horrible tarjeta teórica»): era un caso de un examen, no un concepto. Ahora es el MÉTODO general para decidir un «si H entonces C». */
 {id:"f33",c:"Lectura",f:"¿Cómo se decide si «si H, entonces C» es verdadera o falsa?",b:"Se supone H, se deduce lo que sale, y se compara con C. Si lo deducido obliga a C → verdadera (se prueba para un caso arbitrario). Si lo deducido contradice C → falsa (se da un contraejemplo: un caso con H y sin C).",n:"C es lo que la afirmación promete; no es un dato. Para «para toda» verdadero: caso arbitrario; para refutarlo: un solo contraejemplo."},
 /* tableaux */
 {id:"f40",c:"Tableaux",f:"¿Qué es una rama?",b:"Un camino desde la raíz hacia abajo: todas sus fórmulas valen A LA VEZ, en una misma valuación.",n:"T.X = X vale 1; F.X = X vale 0."},
 {id:"f41",c:"Tableaux",f:"¿Cuándo se cierra una rama (×)?",b:"Cuando tiene T.X y F.X de la misma fórmula: esa posibilidad es imposible.",n:"Cerrarla es anotar que esa valuación no existe."},
 {id:"f42",c:"Tableaux",f:"Todas las ramas cerradas ⇒",b:"No hay contraejemplo: la consecuencia VALE (⊨).",n:"El tableau buscaba un contraejemplo y todas las posibilidades fallaron."},
 {id:"f43",c:"Tableaux",f:"Queda una rama abierta ⇒",b:"Hay contraejemplo: la consecuencia NO vale (⊭).",n:"Las letras de esa rama dan la valuación."},
 {id:"f44",c:"Tableaux",f:"¿Misma rama o dos ramas?",b:"Si hacen falta LAS DOS cosas → misma rama (T.∧, F.∨, F.→). Si alcanza con UNA → dos ramas (T.∨, T.→, F.∧).",n:"El ¬ no abre nada: T.¬A da F.A; F.¬A da T.A."},
 {id:"f45",c:"Tableaux",f:"F.A → B da…",b:"T.A y F.B, en la misma rama.",n:"Un → es falso solo con antecedente 1 y consecuente 0."},
 {id:"f46",c:"Tableaux",f:"T.A → B da…",b:"Dos ramas: F.A | T.B.",n:"Un → vale si el antecedente es falso o el consecuente verdadero."},
 /* anotaciones */
 {id:"f50",c:"Anotaciones",f:"E∀ e I∃: ¿qué anotación?",b:"t libre para x en φ.",n:"Ponen o sacan un TÉRMINO: no puede quedar atrapado por un cuantificador de adentro."},
 {id:"f51",c:"Anotaciones",f:"I∀: ¿qué anotación?",b:"x ∉ FV(hipótesis abiertas).",n:"x tiene que ser UNA CUALQUIERA: ninguna hipótesis abierta habla de ella."},
 {id:"f52",c:"Anotaciones",f:"E∃: ¿qué anotación?",b:"x ∉ FV(ψ) y x ∉ FV(otras hipótesis abiertas).",n:"x es un TESTIGO desconocido: no sale a la conclusión y nada más habla de él. La que se cancela no cuenta."},
 {id:"f53",c:"Anotaciones",f:"¿Qué es una hipótesis abierta (en una derivación)?",b:"Una hoja que está arriba del paso y que todavía no se canceló.",n:"No tiene que ver con las ramas del tableau."},
 {id:"f54",c:"Anotaciones",f:"¿Cómo se chequea «t libre para x en φ»?",b:"Mirar cada x libre de φ: si alguna está dentro de un ∀z o ∃z con z variable de t, no es libre.",n:"Si t no tiene variables (como c), siempre es libre."},
 {id:"f55",c:"Anotaciones",f:"RI4: ¿en qué sentido va la igualdad?",b:"Con t =′ s se cambia t por s: de φ(t) sale φ(s).",n:"Si tenés h(z) =′ g(z) y querés cambiar g(z) por h(z), primero RI2 la da vuelta."},
 /* tipo */
 {id:"f60",c:"Tipo de similaridad",f:"⟨ ; ; ⟩: ¿qué dice cada bloque?",b:"Predicados (aridades) ; funciones (aridades) ; constantes (CANTIDAD).",n:"⟨−; 1, 2; 1⟩: sin predicados, f de 1 y g de 2 argumentos, una constante. Van separados por ; (no por comas)."},
 {id:"f61",c:"Tipo de similaridad",f:"Estructura para ⟨1; 1; 1⟩",b:"M = ⟨U, P, F, c⟩ con P ⊆ U, F: U → U, c ∈ U.",n:"El tipo dice cuántos y de cuántos lugares; la estructura, qué es cada uno."}];
const FLPOS={otra:1,dificil:2,bien:5,facil:Infinity};
/* META Y RACHA (29/11, Luca: «que las flashcards cuenten para la racha y la meta; se consideran aprendidas cuando elijo "Fácil"»). Cada flashcard es una
   tarjeta más de Lógica en mtCards (nucleo.js); «Fácil» la marca terminada con la MISMA marca que el resto (S2.cf, y la fecha de hoy en S2.mt.fd).
   Una vez aprendida no se desmarca. */
const FLOBJ=FLC.map(x=>({id:"fl:"+x.id,s:"lg",tm:"Lógica · flashcards",g:"Flashcards · "+x.f,steps:[{}]})),flCards=()=>FLOBJ,flOk=id=>!!(S2.cf||{})["fl:"+id];
let FLS=(()=>{let c=[];try{c=(JSON.parse(localStorage.getItem("fl1")||"{}").cola)||[]}catch(e){}const ids=FLC.map(x=>x.id);c=c.filter(i=>ids.includes(i));
 const fal=ids.filter(i=>!c.includes(i));for(let i=fal.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[fal[i],fal[j]]=[fal[j],fal[i]]}return{cola:c.concat(fal)}})(),
 FLCAT="todas",FLA=null,FLV=false,FLN=0;
const flSave=()=>{try{localStorage.setItem("fl1",JSON.stringify(FLS))}catch(e){}},flBy=id=>FLC.find(x=>x.id==id),flIn=id=>FLCAT=="todas"||flBy(id).c==FLCAT,
 flPos=n=>n===Infinity?"al final":"en "+n+(n==1?" lugar":" lugares");
function flOpen(){FLA=flBy(FLS.cola.find(flIn)||"")||null;FLV=false;flDraw()}
function flDraw(){const cats=[...new Set(FLC.map(x=>x.c))],n=FLS.cola.filter(flIn).length,c=FLA;
 let h=`<div class="row" style="gap:8px;flex-wrap:wrap"><select id="flcat" style="font-size:16px;padding:6px">${["todas"].concat(cats).map(k=>`<option value="${esc(k)}"${k==FLCAT?" selected":""}>${k=="todas"?"Todas las categorías":esc(k)}</option>`).join("")}</select><span class="mut">En cola: ${n} · Repasadas: ${FLN} · Aprendidas (Fácil): ${FLC.filter(x=>flOk(x.id)).length}/${FLC.length}</span></div>`;
 if(c){h+=`<div class="card" data-fl="flip" style="cursor:pointer"><div class="lbl">${esc(c.c)}</div><div class="qt">${esc(c.f)}</div>`+
  (FLV?`<hr style="border:0;border-top:1px solid var(--bd)"><div class="qt" style="color:var(--ac)">${esc(c.b)}</div>${c.n?`<div class="lt mut">${esc(c.n)}</div>`:""}`:`<div class="mut" style="text-align:center">Tocá para ver el dorso</div>`)+`</div>`;
  h+=FLV?`<div class="rate" style="margin-top:12px">${[["otra","Otra vez","r0"],["dificil","Difícil","r1"],["bien","Bien","r2"],["facil","Fácil","r3"]].map(([k,t,cl])=>`<button class="btn ${cl}" data-fl="${k}">${t}<span>${flPos(FLPOS[k])}</span></button>`).join("")}</div>`
   :`<button class="btn pri big" data-fl="flip">Mostrar dorso</button>`}
 h+=`<div class="mut" style="font-size:13px;margin-top:10px">Espacio = dar vuelta · 1 Otra vez · 2 Difícil · 3 Bien · 4 Fácil</div>`;
 V.innerHTML=h;const s=$("flcat");if(s)s.onchange=()=>{FLCAT=s.value;flOpen()}}
function flRate(k){if(!FLA)return;const q=FLS.cola,id=FLA.id;q.splice(q.indexOf(id),1);const ix=[];q.forEach((x,i)=>{if(flIn(x))ix.push(i)});
 const n=FLPOS[k],d=n>=ix.length?q.length:ix[n];q.splice(d,0,id);FLN++;flSave();
 if(k=="facil"&&!flOk(id)){/* S2 tiene que ser el estado de Principal (Básico usa otro) */(S2.cf=S2.cf||{})["fl:"+id]=1;const M=S2.mt||(S2.mt={rd:{}}),FD=M.fd||(M.fd={});if(!FD["fl:"+id])FD["fl:"+id]=TD();SV2();mtHoy()/* registra la racha del día aunque hoy no se abra Principal */}
 flOpen()}
document.addEventListener("click",e=>{if(TAB!=10)return;const b=e.target.closest("[data-fl]");if(!b)return;const w=b.dataset.fl;if(w=="flip"){if(FLA&&!FLV){FLV=true;flDraw()}}else flRate(w)});
document.addEventListener("keydown",e=>{if(TAB!=10||e.target.tagName=="SELECT"||e.target.tagName=="TEXTAREA"||e.target.tagName=="INPUT")return;if(e.code=="Space"){e.preventDefault();if(FLA&&!FLV){FLV=true;flDraw()}}else if(FLV){const m={"1":"otra","2":"dificil","3":"bien","4":"facil"}[e.key];if(m)flRate(m)}});
{const _tab=tab;tab=function(i){const b=$("t10");if(b)b.className="btn tab"+(i==10?" on":"");if(i!=10)return _tab(i);_tab(5);if(SWM!=3)swMode(3);/* las flashcards usan el estado de Principal (meta, racha) */TAB=10;["t0","t1","t2","t3","t4","t5","t6","t7","t8","t9"].forEach(j=>{const x=$(j);if(x)x.className="btn tab"});flOpen()};
 const b=$("t10");if(b)b.onclick=()=>tab(10)}/* Botón 📋 en Flashcards (29/11: salía «[undefined]»): inicio.js no conoce la pestaña 10; acá se atiende antes, en captura. */
document.addEventListener("click",e=>{if(TAB!=10||!e.target.closest("#cpc"))return;e.stopImmediatePropagation();e.preventDefault();const t=`[Flashcards · ${FLA?FLA.id+" · "+FLA.c:"sin tarjeta"}]\n`+V.innerText;const b=$("cpc");try{navigator.clipboard.writeText(t).then(()=>{b.textContent="✓";setTimeout(()=>b.textContent="📋",1500)},()=>prompt("Copiá este texto:",t))}catch(_){prompt("Copiá este texto:",t)}},true);
/* _tab(5) limpia el estado de la pestaña anterior (timers, audio) y después se dibuja encima */
