/* PESTAÑA «DECISIONES» (t11; antes «Arranques», renombrada el 6/12: Luca pidió que estén TODAS las decisiones clave, también las «¿qué justifica
   este paso?» generadas de los ejercicios, c.jus en logica-examen.js) — 6/12, pedido de Luca: «estas tarjetas de por dónde empezar quiero que tengan su propia sección de múltiple
   opción donde estudiarlas específicamente (además de que aparezcan en Principal como repetición espaciada)».
   - Datos: LGARR (logica-examen.js), las mismas 32 tarjetas de «Práctica · por dónde empiezo». No se duplican: se edita LGARR.
   - Acá SÍ es múltiple opción (excepción pedida por Luca): lo que se entrena es RECONOCER el tipo de enunciado y elegir el arranque, una decisión
     que en el examen se toma sin escribirla. En Principal siguen como fichas, con su repetición espaciada (arrDia en nucleo.js): esta pestaña no
     toca S2.kr ni la meta.
   - Cada tarjeta: el enunciado y dos preguntas seguidas, las dos por TIPO (6/12: con opciones sacadas de otras tarjetas, los símbolos ajenos
     delataban las equivocadas y no se entrenaba nada): 1) ¿qué tipo de enunciado es? 2) ¿cómo se empieza ese tipo? Opciones: la correcta y 3 tipos
     (o arranques) de AMT al azar. AMA: tipo de cada tarjeta y tipos que TAMBIÉN servirían (no se ofrecen nunca: ninguna equivocada puede estar
     bien). Al responder se muestra el caso concreto: qué hay que mostrar y la primera línea de esa prueba.
   - Al elegir: ✓/✗, por qué va la correcta y, si te equivocaste, por qué no va la tuya. La tabla de tipos queda plegada abajo.
   - Cola sin fechas, como las flashcards: bien → vuelve al 60 % de la cola; mal → 3 lugares más adelante. Estado en localStorage «ar1»
     ({cola, st: {id: [aciertos, intentos]}, hoy: [fecha, bien, total]}), sincronizado (KEYS de sync.js). */
(()=>{if(typeof LGARR=="undefined")return;const KEY="ar1";let A=null,Q=null,PM=false/* PM: la tarjeta se está jugando dentro de Principal */;
 /* REPETICIÓN ESPACIADA Y MEZCLA (6/12, Luca: «sí, intercalalas; que funcionen con spaced repetition»). La pestaña usa la MISMA repetición
    espaciada que la tanda de Principal (S2.kr con kDue/krRec, intervalos KRI): responder acá cuenta como un repaso de esa tarjeta. Orden de la cola
    al abrir: (1) las vencidas, las más atrasadas primero; (2) las nuevas, intercalando partes de examen (e…) y pruebas teóricas (a…) para que haya
    que reconocer el tipo; (3) las de justificación (práctica). Una equivocada vuelve 3 lugares después en la misma sesión; una acertada sale hasta
    que vuelva a vencer. Sin nada pendiente, se puede seguir practicando igual. */
 const SWOF={},swOf=c=>SWOF[c.id]||(SWOF[c.id]=SWC.find(x=>x.arr&&x.g.endsWith(" · "+c.t))),
  mezcla=(a,b)=>{const o=[];for(let i=0;i<Math.max(a.length,b.length);i++){if(i<a.length)o.push(a[i]);if(i<b.length)o.push(b[i])}return o},
  armaCola=todo=>{const R=S2.kr||{},D=[],N=[],J=[];LGARR.forEach(c=>{const w=swOf(c);if(!w)return;const due=kDue(w);if(todo||!R[w.id]||due>=0)(c.jus||(window.LGARRFUERA&&LGARRFUERA.has(c.id))?J:R[w.id]?D:N).push([c,due])/* 7/12: las que no son de examen, al final con las de práctica */});
   D.sort((x,y)=>y[1]-x[1]);const ne=N.filter(x=>x[0].id[0]=="e").map(x=>x[0].id),na=N.filter(x=>x[0].id[0]!="e").map(x=>x[0].id);return D.map(x=>x[0].id).concat(mezcla(ne,na),J.map(x=>x[0].id))};
 const ld=()=>{try{A=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){A=null}A=A||{};A.st=A.st||{};A.cola=armaCola(false);const t=TD();if(!A.hoy||A.hoy[0]!=t)A.hoy=[t,0,0]},
  sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch(e){}},by=i=>LGARR.find(c=>c.id==i),
  sl=(c,k)=>c.sl.find(z=>typeof z!="string"&&z[2]==(k==0?"qué mostrar":"primera línea"))/* 0 = qué hay que mostrar, 1 = primera línea (por etiqueta: las de examen tienen antes el veredicto) */,
  TP=c=>c.tp?[c.tp,c.alt||[]]:AMA[c.id]||["inc",[]]/* tipo: en el dato (e1…) o en AMA (a1…) */,
  mez=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 /* Tipos de enunciado → cómo se empieza (la misma tabla que va plegada en las fichas de Principal) */
 /* CRITERIO DE ARRANQUES (7/12, acordado con Luca): dos arranques son distintos si la primera línea usa una HERRAMIENTA distinta:
    (1) abrir la definición del objetivo; (2) usar un resultado que traduce el objetivo (cada resultado es su propio arranque);
    (3) usar la hipótesis o una parte anterior; (4) dar un testigo o contraejemplo; (5) suponer lo contrario. Un tipo no mezcla herramientas. */
/* 8/12 (Luca: «quiero aprenderme las cosas como versitos para estar seguro dentro de un examen sin ayuda ni material»; «lo importante es que estén en la repetición espaciada»): cada arranque es un VERSITO corto y fijo; es la respuesta correcta de su etapa y se repite con la repetición espaciada. */
 const AMT={incons:["que Σ es inconsistente","Inconsistente: no tiene modelos, o derivo ⊥."],nocompl:["que Σ no es completo","No completo: alguna pi sin valor fijo, dos modelos que difieren en ella."],nomax:["que una teoría no es maximal","No maximal: no es completo, hay una σ que no decide."],dosdist:["que no hay dos distintos (unicidad por absurdo)","A lo sumo uno: supongo dos y choco."],compl:["que Σ es completo","Completo: fija cada pi, queda una sola valuación."],consist:["que Σ es consistente","Consistente: doy un modelo."],consmax:["que Cons(Σ) es consistente maximal","Cons maximal: muestro completo."]/* 7/12, Luca: «usar completo para llegar a maximal es un tipo de arranque en sí mismo, porque es muy específico» */,inc:["una inclusión (A ⊆ B)","A en B: tomo uno de A y lo llevo a B."],igu:["una igualdad de conjuntos (A = B)","Igual son dos: la ida y la vuelta."],
  todo:["un «para todo» (toda φ, toda v)","Si dice todo, tomo uno cualquiera."],vacio:["que algo NO existe (vacío, ninguna derivación)","No existe: asumo por absurdo que existe y llego a una contradicción."],
  unico:["que hay exactamente uno","Exactamente uno: tomo uno que cumpla y fuerzo cada pieza."],existe:["que algo existe (⊭, no maximal, una correspondencia)","Existe: propongo un testigo."],
  cons:["una consecuencia Γ ⊨ φ","Γ ⊨ φ: tomo un modelo de Γ."],maxi:["que Γ es consistente maximal (por definición)","Maximal: consistente, y si agrego algo, choca."],
  teo:["que un conjunto es teoría","Teoría: lo que deriva, ya está adentro."],der:["un ⊢ cuando la hipótesis es otra derivación","Si me dan una derivación, derivo."],
  sem:["un ⊢ cuando lo que tengo son modelos","⊢ desde modelos: muestro ⊨; las deducciones están completas (completitud)."],cad:["que sale de una propiedad conocida (maximal, completo, teoría)","Propiedad conocida: maximal ⇒ teoría y completo; completo ⇒ una sola valuación."]/* 6/12 (nota #173: «no puedo saber a priori que sale de algo anterior; si se refiere a usar que es completo, eso tiene que aparecer como opción»): el tipo y el arranque nombran QUÉ propiedad se usa, no «resultados anteriores» */,
  contra:["un «no deriva» difícil de mostrar directo","No deriva, difícil: supongo que sí deriva."],iff:["un ⇔ entre dos afirmaciones","Si y solo si: ida y vuelta."],
  eq:["una equivalencia α eq β","α eq β: v cualquiera, comparo cláusula a cláusula."],
  /* 6/12: tipos que aparecen en las partes de examen (e1…) */
  falsa:["una afirmación general que resulta FALSA","General y falsa: un contraejemplo típico."],
  cadeq:["una equivalencia «con una cadena de equivalencias conocidas»","Cadena de eq: una equivalencia conocida por paso."],
  corr:["un ⊨ que sale más fácil derivando","⊨ derivando: derivo; lo que deduzco es correcto (corrección)."],
  leer:["«dé una estructura» o fórmulas que hay que entender primero","Dé una estructura: leo cada fórmula en palabras."],
  verif:["que una estructura CONCRETA cumple algo","Estructura dada: uso la valuación, cláusula por cláusula (máx, mín, 2.4.5)."],
  casos:["que ninguna de pocas opciones sirve","Pocas opciones: las reviso todas."],
  chain:["una implicación que sale abriendo definiciones","Implicación: supongo la hipótesis y abro definiciones."]},
 AMA={a1:["todo",["igu","inc"]],a2:["vacio",[]],a3:["sem",[]],a4:["inc",[]],a5:["todo",[]],a6:["dosdist",["unico"]],a7:["todo",[]],a8:["inc",["igu"]],a9:["igu",["iff"]],a10:["iff",["igu"]],
  a11:["cad",["unico"]],a12:["der",[]],a13:["vacio",["existe","contra"]],a14:["maxi",["existe"]],a15:["maxi",["existe"]],a16:["inc",[]],a17:["teo",[]],a18:["teo",[]],a19:["inc",[]],
  a20:["contra",["iff"]],a21:["inc",[]],a22:["contra",["existe","vacio"]],a23:["inc",[]],a24:["existe",[]],a25:["existe",[]],a26:["igu",["iff"]],a27:["igu",["cad"]],a28:["inc",[]],
  a29:["eq",["todo"]],a30:["cons",["todo","corr"]]/* 7/12 nota #179: derivar y usar corrección también sirve: no se ofrece como equivocada */,a31:["existe",[]],a32:["consist",["vacio"]]};
 /* EJEMPLO TÍPICO (6/12, nota #174: «los contraejemplos clásicos también deben estar en múltiple opción: las decisiones clave en múltiple opción, y
    en fichas cómo se arma la respuesta»). En las partes que se resuelven con un ejemplo o contraejemplo de la cátedra, una etapa más: ¿cuál elegís?
    AMXP: los ejemplos típicos. AMX: tarjeta → [el que va, los que también servirían (nunca se ofrecen)]. */
 const AMXP={botpar:"el par φ = ⊥, ψ = ¬⊥ (una nunca vale, la otra siempre)",bot1:"⊥ (no vale en ninguna)",taut1:"¬⊥ (vale en todas)",incons:"Γ = {⊥} (sin modelos: implica todo)",
  vacio:"Γ = ∅ (todas las estructuras son modelo)",uno:"un universo de un solo elemento",pvacio:"el predicado P es VACÍO: P = ∅ (ningún elemento cumple P)",ptodo:"el predicado P es TODO el universo: P = U (vale para todos los elementos; U, f y c, cualesquiera)",
  v0:"la valuación que hace 0 a todas las letras",v1:"la valuación que hace 1 a todas las letras",dos:"dos estructuras (o valuaciones) que difieren en un átomo",
  letras:"el conjunto de todas las letras {p0, p1, …}",sentfuera:"una sentencia que NO está en Cons y se puede agregar sin contradicción (justificada con un modelo que la rompe y otro que la cumple)",cons0:"Cons(∅): las tautologías",id:"la función identidad",swap:"el intercambio de dos elementos"},
  AMX={e2:["taut1",[]],e3:["taut1",[]],e4:["bot1",[]],e6:["ptodo",["uno"]],e7:["sentfuera",["dos"]]/* 7/12 nota #184: la decisión es la sentencia (β, de las partes a y b); las dos estructuras son su justificación */,e17:["letras",["v0","v1"]],e18:["taut1",["botpar"]],e32:["swap",[]],e34:["id",[]],
  e39:["uno",[]],e40:["dos",[]],e41:["uno",["ptodo"]],e42:["dos",[]],e44:["uno",["ptodo"]],e53:["letras",[]],e54:["cons0",[]],e55:["incons",["vacio"]],e57:["incons",["vacio"]],
  e59:["botpar",["bot1","taut1"]],e61:["botpar",["bot1","taut1"]],e63:["botpar",["bot1","taut1"]],e64:["incons",[]],e65:["vacio",["dos"]],e67:["botpar",["bot1","taut1","vacio"]],e68:["pvacio",[]]};
 /* ¿QUÉ CAMINO CONVIENE? (7/12, Luca: «son definiciones con dos caminos posibles que dependen de cuál es mejor en cada caso; debo entrenar para
    distinguir esos casos»). Consistente, inconsistente, completo, ⊨, ⊬ se pueden probar por MODELOS (semántica) o por DERIVACIONES (sintaxis); se
    cruza de uno al otro con corrección (⊢ → ⊨) y completitud (⊨ → ⊢). En las tarjetas de AMC hay una etapa: ¿qué camino conviene acá?, con la
    PISTA del enunciado que lo decide. AMC: tarjeta → ["sem" | "sin", pista]. */
 const CAM={sem:"por MODELOS: valuaciones o estructuras (y corrección o completitud si hay que cruzar a ⊢)",sin:"por DERIVACIONES: armo la derivación (y corrección si hay que cruzar a ⊨)"},
  PNS="Pista: hay que mostrar que algo NO se deriva (consistente, ⊬, ∉ Cons); probar «no existe derivación» directo es imposible en la práctica, así que va un modelo que lo rompa y corrección.",
  PVA="Pista: el conjunto está dado por valuaciones o estructuras concretas; mirar cuáles lo satisfacen es directo.",
  PDC="Pista: las fórmulas chocan directo con reglas (⊥, ¬¬⊥, un ∀ que se instancia): la derivación tiene pocas líneas.",
  AMC={e9:["sem",PNS],e12:["sem",PNS],e25:["sem",PNS],a13:["sem",PNS],e13:["sem",PVA],
   e60:["sem","Pista: ⊨ entre fórmulas de PROP sin hipótesis que se combinen: se lee en una valuación cualquiera."],e69:["sem","Pista: ϕ1 dice algo de TODOS los elementos (nadie cumple P): leído en una estructura, ϕ3 sale enseguida."],
   e64:["sem","Pista: Γ = {⊥} no tiene modelos: Γ ⊨ todo vale vacuamente, sin derivar nada."],a2:["sem","Pista: hay que mostrar que NO hay modelos: se supone uno y, por corrección, ⊥ valdría en él."],
   a3:["sem","Pista: la hipótesis habla de modelos (Mod(Γ) = ∅): se muestra Γ ⊨ ⊥ y se cruza con completitud."],a5:["sem",PVA],a6:["sem","Pista: la unicidad es de MODELOS: se suponen dos y se usa que Γ decide cada letra."],
   e10:["sin",PDC],e18:["sin",PDC],e19:["sin",PDC],
   a12:["sin","Pista: la hipótesis da una DERIVACIÓN (de ⊥ desde Γ ∪ {¬φ}): se trabaja con ella (RAA)."],a20:["sin","Pista: los dos lados hablan de ⊢: se arma con I¬ y E¬."],a22:["sin","Pista: «no deriva» por contrarrecíproco: si el subconjunto derivara ⊥, la misma derivación sirve para el grande."]};
 /* SUBRAYAR EL DATO (7/12, Luca: «cuando la explicación dice algo de la letra, que se subraye en la letra; las respuestas correctas siempre deben
    subrayar dónde estaba el dato; sirve además para verificar que esté todo lo necesario en la tarjeta»). Al responder, se marca en el enunciado y
    en la letra la parte que decide la etapa:
    - tipo y arranque: la palabra del enunciado que da el tipo (DATT, por tipo);
    - camino: la pista (AMC[id][2], o la del grupo de la pista);
    - veredicto y ejemplo: la condición que hay que cumplir (lo que viene después de «¿» o «Demuestre»).
    datoRx(c,k) da la expresión; si no aparece en la tarjeta, se avisa en la consola («⚠ dato») y el simulador lo cuenta: es una tarjeta incompleta. */
 const DATT={incons:/inconsistente|⊨ ¬|¬σ/,nocompl:/⊭|maximal|completo/,nomax:/maximal/,dosdist:/un solo|único|exactamente/,compl:/completo/,consist:/consistente/,consmax:/Cons\([^)]*\)[^.]*maximal/,inc:/⊆|están en|contiene| = PROP/,igu:/ = (?!∅)/,todo:/para to(do|da)|\(∀[φv]\)|cualquier|todas|toda |completo|⊨|v\(p\) = 1/,vacio:/no existe|¿Existe|NO|⊬|∅/,unico:/únic[ao]|un solo|exactamente|completo/,existe:/[Ee]xiste|Dé |consistente|⊭|no es (consistente )?maximal|∃|∉|≠ ∅/,
   cons:/⊨/,maxi:/maximal/,teo:/teoría/,der:/⊢|inconsistente/,sem:/Mod\(Γ\) = ∅|sin modelos/,cad:/maximal|completo|∥Γ∥ ⊆ ∥Γ′∥|Γ′? (consistente|maximal)|= Th|∩|Existe/,contra:/consistente|⊬/,iff:/⇔/,eq:/ eq /,
   falsa:/¿.*\?/,cadeq:/equivalencias|eq/,corr:/⊨/,leer:/:=|α|β|φ1|K =|Γ =/,verif:/M1|∈ Mod|M ⊭ φ|→ ψ/,casos:/◦, •, △|tres/,chain:/⊨ φ ↔ ψ|⊭|⇒/},
  PRX={[PNS]:/consistente|⊭ ⊥|⊬|∉ Cons/,[PVA]:/v1\(pi\) = 0|pi → ¬pi|\(pi → pi\+1\)|valuaci[óo]n|un solo modelo|completo/,[PDC]:/¬¬⊥|⊥|\(∀x\)¬P\(x\)|¬φ/},
  reE=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),datoRx=(c,k)=>/^[AMP]\d+$/.test(k)?/⊨|⊢|⊭|∥|consistente|completo|maximal|teoría|Cons|Th|Existe|¿|φ|ϕ|Γ/:/^x\d$/.test(k)?/⊢|⊨|no es consistente maximal|inconsistente/:/^s\d$/.test(k)?DATT[SUB[c.id][+k[1]][0]]||/completo|consistente/:k=="ho"?new RegExp(reE(c.t.replace(/^arranque: [^·]*· /,"").replace(/\.$/,""))):k=="hf"||k=="hg"||k=="hh"?(HIP[c.id]?new RegExp(HIP[c.id].map(reE).join("|")):HFD[c.id]||/$^/):k=="cam"?(AMC[c.id]&&(AMC[c.id][2]||PRX[AMC[c.id][1]]))||/consistente|completo|⊨|⊢/:k=="vf"||k=="cx"||k=="bus"?/(¿|Demuestre:? (?!las )(que )?|Dé |Pruebe )[^?.]*[?.]?/:k=="jus"?null:DATT[TP(c)[0]]||null,
  marca=(txt,rx)=>{const e=esc(txt);if(!rx)return e;const r=new RegExp(rx.source,"g");return e.replace(r,m=>`<mark style="background:#fde68a;text-decoration:underline">${m}</mark>`)};
 /* 7/12 (Luca sobre 1P26 4a: «es una buena explicación de por qué no era correcta, pero no está tan completo en la tarjeta»): cada ejemplo
    equivocado dice en una línea QUÉ condición rompe, en esa tarjeta. Tres distractores fijos por tarjeta. */
 const AMXD={
 e2:{bot1:"Con φ tautología, φ#⊥ pide 1 ≤ 0: falla.",botpar:"Se pide una sola ψ.",incons:"Es un conjunto; se pide una fórmula ψ."},
 e3:{bot1:"⊥ vale 0: con φ = ¬⊥, 1 ≤ 0 falla.",botpar:"Se pide una sola ψ.",vacio:"Es un conjunto; se pide una fórmula."},
 e4:{taut1:"¬⊥ vale 1 y ¬¬⊥ vale 0: 1 ≤ 0 falla.",botpar:"Se pide una sola φ.",incons:"Es un conjunto; se pide una fórmula."},
 e6:{pvacio:"Con P = ∅ fallan P(f(x)) y P(c).",vacio:"∅ no es una estructura.",id:"f = id no decide P: si P no es todo, puede fallar."},
 e7:{incons:"Agregar ⊥ lo vuelve inconsistente.",vacio:"∅ no agrega ninguna sentencia.",taut1:"¬⊥ ya está en Cons(α)."},
 e17:{cons0:"No es completo (no decide p0), y al negar tautologías quedan contradicciones.",taut1:"{¬⊥} no es completo (no decide p0), y ∆1 = {¬¬⊥} deriva ⊥.",incons:"{⊥} es inconsistente: no puede ser completo (completo pide consistente)."},
 e18:{incons:"Γ2 tiene que ser consistente: {⊥} no lo es.",letras:"∆2 = {¬p0, ¬p1, …} tiene modelo (todo 0): es consistente.",vacio:"∆2 = ∅ es consistente."},
 e32:{id:"La identidad deja todo fijo: falla ψ.",uno:"El universo ya está dado: {◦, •}.",pvacio:"No hay predicado: se pide una función."},
 e34:{uno:"El universo ya está dado (tres elementos).",pvacio:"No hay predicado: se pide una función.",vacio:"Se pide una función, no un conjunto."},
 e39:{dos:"Con dos elementos distintos la sentencia vale.",pvacio:"P no aparece en la sentencia.",vacio:"∅ no es una estructura."},
 e40:{uno:"Una sola estructura no muestra que no decide.",incons:"Th(K) es consistente.",vacio:"∅ no es una sentencia."},
 e41:{pvacio:"Con P = ∅ falla γ = P(c).",vacio:"∅ no es una estructura.",dos:"Se pide un modelo, no dos."},
 e42:{uno:"Un modelo solo no muestra que no decide.",incons:"Tiene modelos: es consistente.",pvacio:"Con P = ∅ falla β."},
 e44:{pvacio:"Con P = ∅ falla P(x, x).",vacio:"∅ no es una estructura.",dos:"Se pide una estructura."},
 e53:{cons0:"Cons(∅) es teoría y no es completo.",incons:"{⊥} es inconsistente: no es completo.",vacio:"∅ no es completo (no decide p0)."},
 e54:{letras:"{p0, p1, …} es completo (y no es teoría).",incons:"{⊥} no es teoría: deriva todo y no lo contiene.",vacio:"∅ no es teoría: no contiene ¬⊥."},
 e55:{taut1:"{¬⊥} tiene todos los modelos: no tiene menos.",cons0:"Cons(∅) tiene todos los modelos.",dos:"Se piden conjuntos, no estructuras."},
 e57:{taut1:"{¬⊥} es consistente: no rompe nada.",letras:"Es consistente: no rompe nada.",cons0:"Es consistente: no rompe nada."},
 e59:{incons:"Se piden fórmulas φ y ψ, no un conjunto.",v0:"Es una valuación; se piden fórmulas.",dos:"Se piden dos fórmulas, no dos estructuras."},
 e61:{incons:"Se piden fórmulas φ y ψ, no un conjunto.",v0:"Es una valuación; se piden fórmulas.",dos:"Se piden dos fórmulas, no dos estructuras."},
 e63:{incons:"Se piden fórmulas φ y ψ, no un conjunto.",v0:"Es una valuación; se piden fórmulas.",dos:"Se piden dos fórmulas, no dos estructuras."},
 e64:{vacio:"∅ no da σ y ¬σ a la vez.",letras:"Es consistente: no da σ y ¬σ a la vez.",taut1:"{¬⊥} es consistente."},
 e65:{incons:"{⊥} decide todo.",letras:"Es completo: decide todo.",v1:"Es una valuación; se pide un conjunto Γ."},
 e67:{incons:"Con {⊥}, Γ ⊨ todo: no hay ⊭.",letras:"Lo que se elige son σ1 y σ2, no un conjunto.",v1:"Es una valuación; se eligen fórmulas."},
 e68:{ptodo:"Con P = U falla ϕ1 (P(x) → ¬P(x)).",uno:"El tamaño no decide: lo que decide es P.",vacio:"∅ no es una estructura."}};
 /* SUBDECISIONES (7/12, Luca sobre 1P26 4a: «usar esa propiedad es una decisión clave»): ANTES de elegir el ejemplo, cada condición que
    hay que verificar con un resultado del curso es una decisión propia (con su arranque de la tabla). [tipo, pregunta, por qué]. */
 const SUB={e17:[["compl","Para que Γ1 sea completo, busco…","Completo ⇔ una sola valuación lo satisface."],["consist","Para que ∆1 sea consistente, busco…","Consistente ⇔ tiene un modelo."]],
  e53:[["compl","Para que Γ sea completo, busco…","Completo ⇔ una sola valuación lo satisface."]],
  e29:[["verif","Tenés M ⊭ φ. Para M ⊨ φ → ψ, lo más corto es…","Cláusula del → (2.4.5): antecedente falso ⇒ vale. Derivar y usar corrección sirve, pero es más largo."]],
  e18:[["consist","Para que Γ2 sea consistente, busco…","Consistente ⇔ tiene un modelo."],["incons","Para que ∆2 sea inconsistente, busco…","Inconsistente ⇔ no tiene modelos."]],
  e49:[["compl","Para que Γ ∪ ∆c sea completo, busco…","Completo ⇔ una sola valuación lo satisface."]],
  e40:[["nomax","Para que Th(K) no sea maximal, busco…","Th(K) es teoría: no maximal ⇔ no decide alguna σ."],["nocompl","Para que no decida σ, busco…","Dos estructuras de K: σ vale en una y falla en otra."]],
  e42:[["nomax","Para que Th(Mod({α, β})) no sea maximal, busco…","Es teoría: no maximal ⇔ no decide alguna σ."],["nocompl","Para que no decida σ, busco…","Dos modelos de α y β: σ vale en uno y falla en otro."]],
  e54:[["nocompl","Para que la teoría no sea completa, busco…","No completo ⇔ hay dos modelos distintos."]],
  e64:[["incons","Para que Γ ⊨ σ y Γ ⊨ ¬σ, busco…","Sin modelos, Γ ⊨ todo (vacuamente)."]],
  e65:[["nocompl","Para que Γ ⊭ σ y Γ ⊭ ¬σ, busco…","Γ no decide σ: un modelo con σ y otro sin σ."]]};
 const fichasDe=c=>{const m=/^arranque: (\S+) (\d)([a-e])?/.exec(c.t||"");if(!m||c.jus)return[];const re=new RegExp("^"+m[1]+" · Ej\\. "+m[2]+"\\b[^·]*· "+(m[3]?m[3]+"\\)":""));
   return SWC.filter(z=>z.s=="lg"&&!z.arr&&!z.jus&&re.test(z.g)&&!(typeof LGFUERA=="function"&&LGFUERA(z)))};window.amFichasDe=fichasDe;
 /* TIPO ESTRUCTURAL PRIMERO (7/12 20:02, Luca: «lo primero siempre es identificar el tipo de ejercicio»). En las V/F cuyo tipo de arranque es
    «afirmación falsa» (el veredicto mismo), la etapa del tipo pregunta el tipo ESTRUCTURAL del enunciado. */
 /* 7/12 (nota #198): avisos de lectura donde la letra cambia una condición respecto de la parte anterior */
 const AVISO={e34:"Acá solo se pide φ: ψ ya no está (la identidad vuelve a servir)."};
 const EXQ=c=>(/¿Existe|¿\(∃/.test(c.t||"")&&!/∈ Th/.test(c.t||""))||["existe","consist"].includes(TP(c)[0]);
 const HFD={e38:/\(∀x\)\(∀y\)\(∀z\)[^?]*|Th\(K\)|a lo sumo 2 elementos/,e72:/¬p ∧ \(¬q ∨ r\)|φ2 ⊨ φ3/};
 const HK={ho:0,hf:1,hg:2,hh:3};
 /* 10/12: versito propio de una etapa (el del paso clave de la charla), en lugar del genérico */
 const HV={"e14:ho":"Cons de un completo es maximal.","e2:ho":"Abrí la definición: φ tautología y v(φ) ≤ v(ψ) dejan a ψ tautología.","e2:hg":"Lo de una parte anterior ya está probado: usalo."};
 /* PASOS SIGUIENTES PROPIOS (8/12, Luca sobre Dic24 4c: «este paso lo necesitaba en la tarjeta»): después del arranque, la decisión que
    sigue en ESTE ejercicio. Formato como HF. Se agregan al final (antes del veredicto si es FALSA). */
 /* PATRONES DEL ENUNCIADO (8/12, Luca: «el de Cons y Th es un patrón, había que notarlo automáticamente»; «ese versito faltó en mi último error»):
    si el enunciado tiene el patrón, su versito sale junto a la regla de la etapa del tipo, en TODAS las tarjetas que lo tengan. */
 const PATV=[[/Cons\(.*Th\(|Th\(.*Cons\(/,"Cons y Th juntos: Cons(Γ) = Th(Mod(Γ))."],[/Th\(/,"Th de lo que sea es teoría: lo deducido es correcto y vale en todas."],[/maximal/,"Maximal ⇒ completo: si no es completo, no es maximal."],[/completo/,"Consistente es completo si fija cada pi; si alguna pi queda libre, no lo es."]],
  patv=c=>PATV.filter(([r])=>r.test(c.t||"")).map(([,v])=>"Versito: «"+v+"»").join(" ");
 const XV={e48:"Consistente: doy un modelo.",e43:"Lo que deduzco es correcto (corrección: ⊢ ⇒ ⊨); las deducciones están completas, alcanzan todo lo verdadero (completitud: ⊨ ⇒ ⊢).",e46:"Mirá el tipo de similaridad: un símbolo que la hipótesis no usa da una σ que no se decide."};
 const XTRA={
 /* 10/12 (Luca: «aplicá la charla simulada y revisá las demás»): pasos que en la charla aparecen y la tarjeta salteaba */
 e1:[["φ#φ dice…","v(φ) ≤ v(φ) en toda v: vale siempre","Cualquier número es ≤ que sí mismo.",["v(φ) < v(φ) en toda v","Es ≤, no <."],["depende de φ","v(φ) ≤ v(φ) vale para toda φ."]]],
 e3:[["(∀φ)(φ#ψ) le pide a ψ…","v(ψ) = 1 en toda v: ψ tautología","Con φ = ¬⊥ queda 1 ≤ v(ψ) en toda v.",["ψ contradicción","Con φ = ¬⊥ queda 1 ≤ 0."],["ψ cambia según φ (una para cada φ)","El ∃ψ va antes que el ∀φ: es UNA sola ψ para todas las φ. Que valga lo mismo que una φ tautología (los dos 1) está bien: # es ≤, y 1 ≤ 1 vale."]/* 10/12 nota #233: «ψ = φ» se leía como «mismo valor», que sí pasa cuando φ es tautología */]],
 e4:[["φ#¬φ pide…","v(φ) ≤ 1 − v(φ) en toda v: v(φ) = 0, φ contradicción","Con v(φ) = 1 quedaría 1 ≤ 0.",["φ tautología","1 ≤ 0 falla."],["ninguna φ","⊥ cumple: 0 ≤ 1."]]],
 e5:[["α = (∀x)P(f(x)) dice…","P vale en todos los f(x): en la imagen de f","Habla solo de los valores de f.",["P vale en todo el universo","Solo en lo que f alcanza."],["P(c)","c puede no ser f de nada."]],
  ["Para M ⊨ α y M ⊭ P(c), propongo…","U = {0, 1}, f constante 0, P = {0}, c = 1","La imagen de f es {0} ⊆ P y c = 1 queda fuera de P.",["P = U","Entonces P(c) vale."],["f la identidad","Entonces la imagen es todo U y P(c) vale."]]],
 e9:[["El modelo M tiene que cumplir…","P en todos los f(x), algún elemento fuera de P y f sin puntos fijos","Es leer ψ = (∀x)P(f(x)) ∧ (∃z)¬P(z) y (∀x)(¬f(x) =′ x).",["P = U y f sin puntos fijos","(∃z)¬P(z) pide alguien fuera de P."],["f la identidad","(∀x)(¬f(x) =′ x) lo prohíbe."]],
  ["Propongo M:","U = {◦, □, △}, f(◦) = □, f(□) = ◦, f(△) = ◦, P = {◦, □}","La imagen de f es {◦, □} ⊆ P, △ ∉ P y nadie es fijo.",["U = {◦, •}, f el intercambio, P = U","La imagen es todo U: no queda nadie fuera de P."],["U = {◦}","f(◦) = ◦: queda un punto fijo."]]],
 e10:[["Con (∀x)¬P(x), la parte (∀x)P(f(x)) de ψ…","falla en toda M: el conjunto no tiene modelos","P vacío y P(f(x)) para todo x chocan.",["vale si f es la identidad","P es vacío: P(f(x)) nunca vale."],["no se relaciona","Las dos hablan de P."]],
  ["Sin modelos, (∀x)Q(x)…","vale vacuamente: ⊨","Sin modelos, todo vale.",["no vale: Q no aparece en el conjunto","No hay modelo donde falle."],["vale porque es tautología","No lo es; vale porque no hay modelos."]]],
 e11:[["Γ = {φ | v1(φ) = 1} es…","lo que vale en v1: consistente (v1 es modelo) y completo (cada φ o ¬φ vale en v1)","Todo maximal tiene esta forma.",["solo consistente","También decide toda φ."],["inconsistente","v1 es modelo."]]],
 e20:[["α (entre tres elementos, dos son iguales) dice…","a lo sumo 2 elementos","Si hubiera 3 distintos, α fallaría.",["al menos 2 elementos","Es al revés: a lo sumo."],["exactamente 3 elementos","Con 3 distintos α falla."]],
  ["Dos de cardinalidad distinta:","U = {0} y U = {0, 1}","Las dos tienen a lo sumo 2.",["U = {0, 1} y U = {0, 1, 2}","Con 3 elementos α falla."],["U = {0} y U = {1}","Misma cardinalidad."]]],
 e25:[["Para M ⊨ Γ (f inyectiva) y M ⊭ (∀x)f(x) =′ x, propongo…","U = {0, 1}, f el intercambio","Es inyectiva y no es la identidad.",["f constante","No es inyectiva: no es modelo de Γ."],["f la identidad","Hace verdadera a φ."]]],
 e28:[["Si M ⊭ φ, entonces φ → ψ…","vale: el antecedente es falso","Una → con antecedente falso vale.",["falla","Falla solo con φ verdadero y ψ falso."],["depende de ψ","Con φ falso, ψ no importa."]]],
 e30:[["M2 ⊭ φ → ψ pide…","M2 ⊨ φ (con la asignación) y M2 ⊭ ψ","Una → falla solo con antecedente verdadero y consecuente falso.",["M2 ⊭ φ","Entonces φ → ψ vale."],["M2 ⊨ ψ","ψ tiene que fallar."]],
  ["Propongo…","U = {0, 1}, f el intercambio, P = {0}, x ↦ 0","P(0) vale y f no es la identidad: ψ falla y ¬ψ vale.",["f la identidad","Entonces ψ vale."],["P = ∅","Entonces φ = P(x) falla."]]],
 e31:[["En U = {◦}, F1(◦) es…","◦: ψ = (∀x)¬f(x) =′ x falla","Con un solo elemento, f tiene que ser la identidad.",["cualquiera","Solo hay un elemento."],["distinto de ◦","No hay otro elemento."]]],
 e33:[["φ y ψ juntas piden…","F(F(x)) = x y sin puntos fijos: los elementos van de a pares","φ: si F(a) = b, F(b) = a. ψ: nadie va a sí mismo.",["F constante","Una constante tiene un punto fijo o rompe φ."],["F la identidad","ψ prohíbe puntos fijos."]],
  ["Con tres elementos…","uno queda sin pareja: no existe F3","De a pares no se reparten tres.",["sirve un ciclo de 3","Rompe φ: F(F(a)) ≠ a."],["sirve el intercambio de dos","El tercero queda fijo: rompe ψ."]]],
 e35:[["φ1 = P(x, x) y φ2 = ¬P(x, f(x)) ∧ P(x, f(f(x))) dicen…","P contiene la diagonal y f no tiene puntos fijos: f intercambia ◦ y •","Si f(a) = a, φ2 pide ¬P(a, a) y φ1 pide P(a, a).",["f la identidad","Choca: P(a, a) y ¬P(a, a)."],["P vacío","φ1 pide P(a, a)."]],
  ["Entonces P es…","solo la diagonal: (◦, ◦) y (•, •)","φ2 prohíbe (◦, •) y (•, ◦).",["todos los pares","φ2 prohíbe P(x, f(x))."],["vacío","φ1 pide la diagonal."]]],
 e41:[["Con U = {0}: P, f y c…","P = {0}, f(0) = 0, c = 0: α, β y γ valen","α: P(0) → f(0) = 0 vale; β: P(f(0)) vale; γ: P(0) vale.",["P = ∅","γ = P(c) falla."],["f sin puntos fijos","Con un solo elemento f(0) = 0."]]],
 e45:[["Propongo M:","U = {◦, •}, P = {(◦, ◦)}","(•, •) ∉ P rompe φ; nadie se relaciona con •: rompe ψ.",["P = U × U","Cumple φ y ψ."],["U = {◦}, P = {(◦, ◦)}","Cumple φ."]]],
 e47:[["(pi → pi+1) ∧ (¬pi → ¬pi+1) equivale a…","pi ↔ pi+1: todas las letras valen lo mismo","Cada letra arrastra su valor a la siguiente.",["pi → pi+1","También vale la vuelta."],["una tautología","Falla con pi = 1, pi+1 = 0."]],
  ["Entonces Γ tiene…","dos valuaciones (todo 0 o todo 1): dos maximales lo incluyen","Cada valuación da un maximal.",["una sola valuación: completo","Quedan todo 0 y todo 1."],["infinitas valuaciones","Todas iguales: solo dos."]]],
e12:[/* 10/12 notas #224 y #225 (Luca: «si era necesaria la etapa de poner una ψ genérica, debía estar también en el múltiple opción») */
  ["Para dar un modelo de ∆, propongo…","v1, la misma de Γ: v1(p1 ∧ p2) = 0 = v1(p0)","Cambiar p0 por p1 ∧ p2 no cambia el valor en v1: los dos valen 0.",["la que da 1 a todo","Γ = {φ | v1(φ) = 1} tiene ¬p1: la haría falsa."],["cualquier valuación","Tiene que hacer verdadera cada fórmula de ∆."]],
  ["Para ver v1(∆) = 1, arranco con…","sea ψ ∈ ∆ cualquiera: ψ = φ[(p1 ∧ p2)/p0] con φ ∈ Γ","ψ genérica: lo que pruebe para ella vale para todo ∆. «∆ es consistente» va recién al final.",["∆ es consistente","Esa es la conclusión: va al final, después de probar v1(ψ) = 1."],["sea φ ∈ Γ con v1(φ) = 0","En Γ todas valen 1 en v1."]]],
e48:[["Γ = {(pi → pi+1) ∧ (¬pi → ¬pi+1)}. ¿Por qué Γ es consistente?","tiene modelo: todos los pi iguales (todo 1 o todo 0)","Cada fórmula obliga pi = pi+1: solo dos valuaciones, y las dos cumplen Γ.",["Γ es completo","No: hay dos modelos (todo 1 y todo 0), no decide p0."],["Γ no tiene modelos","La valuación todo 1 lo cumple."]]],e46:[["Busco σ que Cons(φ) no decida. Un candidato σ tiene que cumplir…","un modelo de φ donde σ vale y otro donde σ falla","Así ni σ ni ¬σ están en Cons(φ): no es completo, no es maximal.",["que falle en algún modelo de φ","Eso solo saca σ de Cons(φ); ¬σ podría estar."],["que no sea tautología","Podría ser consecuencia de φ igual, como P(a, a)."]],/* 10/12 (Luca): tras «¿por dónde sale?» ya decidí buscar σ: tipo y arranque sobran; falta qué cumple el candidato */["¿Qué σ no decide Cons(φ)? φ = (∀x)P(x, x) no dice nada de…","Q: σ = (∃x)Q(x)","Un modelo de φ con Q vacío y otro con Q lleno: ni σ ni ¬σ están en Cons(φ).",["ψ = (∀y)(∃x)P(x, y)","φ ⊨ ψ: con P reflexiva, tomo x = y. ψ ya está en Cons(φ)."],["φ","φ ∈ Cons(φ): la decide."]]],e43:[["Ya tomaste M ⊨ α y M ⊨ γ. El dato es ⊢ α ∧ γ → β. Para usarlo en M…","corrección: ⊨ α ∧ γ → β, así que M ⊨ α ∧ γ → β","Corrección: ⊢ ⇒ ⊨. Luego (2.4.5): M ⊨ α ∧ γ, y el → da M ⊨ β. Derivar {α, γ} ⊢ β y cruzar al final también sirve.",["abro el ⊢ con las cláusulas","No se puede: las cláusulas son de ⊨, no de ⊢."],["completitud","Va de ⊨ a ⊢: acá es al revés."]]]};
 /* ALGORITMO DE LAS DECISIONES (8/12, Luca: «tiene que haber en el fondo una lógica que podamos traducir a un algoritmo»; «no fuerces todos los
    pasos, si no corresponde uno no lo incluyas»). Orden: tipo → traducir (objetivo y condiciones) → tengo → falta → busco → veredicto →
    arranque → pasos. Cada tarjeta lista solo los pasos que le corresponden, en ese orden. "gen" = la etapa genérica (tipo de la tabla,
    «antes de probar», ejemplo típico, veredicto, arranque de la tabla). Si una tarjeta tiene ALG, manda sobre HF/SUB/XTRA/AMC. */
 const S=(q,ok,r,d,v)=>({q,ok,r,d,v});
 const TRCOMPL=S("Para que sea completo, busco…","una sola valuación que lo satisfaga","Fijar cada pi deja una sola valuación, y esa decide cada φ.",[["que derive todo","Eso es inconsistente."],["que tenga muchos modelos","Completo pide uno solo."]],"Completo: fija cada pi, queda una sola valuación.");
 const LEEPHI1=S("Leo ϕ1 = (∀x)(P(x) → ¬P(x)) en palabras…","ningún elemento cumple P: P = ∅","P(a) → ¬P(a) solo vale si P(a) es falsa.",[["todos cumplen P","Con P(a) verdadero, el → falla."],["no dice nada de P","Obliga P vacío."]],"Dé una estructura: leo cada fórmula en palabras.");
 const PSITAUT=S("φ ⊨ ψ y ⊨ φ ∨ ψ juntas dicen…","⊨ ψ: ψ vale en toda v","Si v(φ) = 1, φ ⊨ ψ da v(ψ) = 1; si v(φ) = 0, ⊨ φ ∨ ψ da v(ψ) = 1.",[["⊨ φ","φ puede ser ⊥."],["φ y ψ equivalentes","No hace falta."]],"φ ⊨ ψ y ⊨ φ ∨ ψ: ψ es tautología.");
 const MENOSMOD=S("Traduzco ∥Γ∥ ⊆ ∥Γ′∥…","Γ tiene menos modelos, así que más consecuencias","Lo que vale en todos los modelos de Γ′ vale en los de Γ: Cons(Γ′) ⊆ Cons(Γ).",[["Γ tiene más modelos","Al revés: ∥Γ∥ es el chico."],["Cons(Γ) ⊆ Cons(Γ′)","Al revés: menos modelos, más consecuencias."]],"Menos modelos, más consecuencias.");
 const ALG={
 e48:[["tipo","gen"],["tg",S("Γ ∩ ∆b queda…","adentro de Γ","Una intersección está contenida en cada conjunto.",[["afuera de Γ","Γ ∩ ∆b ⊆ Γ siempre."],["igual a ∆b","Solo si ∆b ⊆ Γ."]],"Adentro de un consistente, todo es consistente.")],
  ["tg",S("Γ = {(pi → pi+1) ∧ (¬pi → ¬pi+1)}. ¿Γ es consistente?","sí: todo 1 lo cumple","Tiene modelo.",[["no: no tiene modelos","Todo 1 lo cumple."],["no se sabe","Alcanza un modelo."]],"Consistente: doy un modelo.")],["vf","gen"]],
 e49:[["tipo","gen"],["tr",{...TRCOMPL,q:"Para que Γ ∪ ∆c sea completo, busco…"}],
  ["tg",S("Tengo Γ = {(pi → pi+1) ∧ (¬pi → ¬pi+1)}. Sus valuaciones son…","dos: todo 1 o todo 0","Cada fórmula obliga pi = pi+1.",[["infinitas","Todas las letras quedan atadas a p0."],["ninguna","Todo 1 lo cumple."]])],
  ["fa",S("De dos valuaciones a una, falta…","agregar algo que falle en una de las dos","Así queda una sola.",[["agregar más fórmulas de Γ","No cambian las valuaciones."],["nada","Hay dos: falta elegir una."]])],
  ["vf","gen"],["ar",S("Propongo ∆c = …","{p0}","Todo 0 deja de cumplir: queda solo todo 1.",[["∅","No descarta ninguna."],["{p0, ¬p0}","Inconsistente: no es completo."]])]],
 e50:[["tipo","gen"],["tr",{...TRCOMPL,q:"Para que Γ sea completo, busco…"}],
  ["tg",S("Leo pi → ¬pi…","equivale a ¬pi: obliga pi = 0","Con pi = 1 da 1 → 0, que es 0.",[["equivale a pi","Al revés: con pi = 1 falla."],["es tautología","Falla con pi = 1."]])],
  ["fa",S("Entonces la única valuación es…","todo 0","Existe y es única: Γ es completo.",[["todo 1","Hace falsa cada fórmula."],["cualquiera","Todas las letras quedan fijas."]])]],
 e51:[["tipo","gen"],["tr",S("Para que Γ no sea maximal, alcanza con…","que no sea teoría: deriva algo que no tiene","Maximal ⇒ teoría.",[["que no sea completo","Γ es completo (parte ii)."],["que sea inconsistente","Es consistente (parte i)."]],"Maximal ⇒ teoría: si no es teoría, no es maximal.")],
  ["tg",S("Γ = {pi → ¬pi} deriva, por ejemplo…","¬p0, que no está en Γ","pi → ¬pi eq ¬pi, pero ¬p0 no es de la forma pi → ¬pi.",[["p0 → ¬p0","Esa sí está en Γ."],["p0","Γ deriva ¬p0, no p0."]])]],
 e52:[["tipo","gen"],["tr",S("Un consistente maximal siempre contiene…","todas las tautologías","Es teoría: tiene todo lo derivable, y las tautologías se derivan de cualquier conjunto.",[["las letras pi","Depende del maximal."],["nada fijo","Las tautologías están siempre."]],"Maximal es teoría: contiene las tautologías.")],
  ["tg",S("Y Cons(Γ) también contiene…","las tautologías","Cons(Γ) ⊇ Cons(∅).",[["solo a Γ","Cons(Γ) tiene todo lo que Γ deriva."],["nada","Contiene a Γ y más."]],"Las tautologías están siempre: en todo Cons y en todo maximal.")],["vf","gen"]],
 e53:[["tipo","gen"],["tr",TRCOMPL],["tr",S("Para que no sea teoría, busco…","algo que Γ deriva y no está en Γ","Teoría = contiene todo lo que deriva.",[["que derive ⊥","Eso es inconsistente."],["que no derive nada","Siempre deriva las tautologías."]],"Teoría: lo que deriva, ya está adentro.")],
  ["cx","gen"],["vf","gen"],["pa",S("¿Qué deriva {p0, p1, …} que no está en el conjunto?","p0 ∧ p1","Sale con I∧ y no es una letra.",[["p0","Está en el conjunto."],["¬p0","No se deriva."]])]],
 e54:[["tipo","gen"],["tr",S("Para que no sea completo, busco…","dos modelos distintos","No completo: no decide alguna φ.",[["que no tenga modelos","Eso es inconsistente."],["un solo modelo","Eso es completo."]],"No completo: alguna pi sin valor fijo, dos modelos que difieren en ella.")],
  ["tr",S("Una teoría fácil de dar es…","Cons de algo: siempre es teoría","Cons(Σ) es teoría.",[["un conjunto finito cualquiera","No suele estar cerrado bajo ⊢."],["{⊥}","No es teoría."]],"Cons de lo que sea es teoría. Cons(∅), las tautologías: teoría que no fija ninguna pi, no completa.")],["cx","gen"],["vf","gen"]],
 e55:[["tipo","gen"],["tr",MENOSMOD],["cx","gen"],["vf","gen"]],
 e56:[["tipo","gen"],["tr",MENOSMOD],["vf","gen"],["ar","gen"],
  ["pa",S("Sea α ∈ Cons(Γ′). Para llegar a α ∈ Cons(Γ)…","Γ′ ⊨ α, y todo modelo de Γ es de Γ′: Γ ⊨ α (completitud)","∥Γ∥ ⊆ ∥Γ′∥ ⊆ ∥α∥.",[["Γ ⊆ Γ′","No es dato: el dato es sobre modelos."],["corrección sola","Falta volver a ⊢: completitud."]],"Lo que deduzco es correcto (corrección: ⊢ ⇒ ⊨); las deducciones están completas (completitud: ⊨ ⇒ ⊢).")]],
 e57:[["tipo","gen"],["tr",S("Un contraejemplo sería…","Γ′ consistente y Γ inconsistente, con ∥Γ∥ ⊆ ∥Γ′∥","Cumple la hipótesis y rompe la conclusión.",[["Γ′ inconsistente","Γ′ tiene que ser consistente."],["Γ consistente","Γ tiene que fallar."]])],
  ["tg",S("Tengo el par de la parte a. ¿Sirve?","sí: Γ = {⊥}, Γ′ = ∅","∅ tiene modelos; {⊥} no.",[["no, busco otro","El de a sirve."],["Γ = ∅, Γ′ = {⊥}","No cumple ∥Γ∥ ⊆ ∥Γ′∥."]])],["vf","gen"]],
 e58:[["tipo","gen"],["tr",S("Γ′ maximal, en valuaciones, es…","∥Γ′∥ = una sola valuación v0","Maximal ⇒ completo ⇒ una sola valuación.",[["∥Γ′∥ = ∅","Es consistente: tiene modelo."],["todas las valuaciones","Eso es Cons(∅)."]],"Maximal ⇒ completo ⇒ una sola valuación.")],
  ["tg",S("Con ∥Γ∥ ⊆ ∥Γ′∥ = {v0}, ∥Γ∥ es…","∅ o {v0}","Subconjunto de un conjunto de un elemento.",[["{v0}","También puede ser vacío."],["cualquier conjunto","Está dentro de {v0}."]])],
  ["fa",S("∥Γ∥ = ∅ o {v0} quiere decir…","inconsistente o completo","Sin modelos = inconsistente; un solo modelo = completo.",[["consistente siempre","Puede ser ∅."],["maximal","Completo no implica maximal."]])],["vf","gen"]],
 e59:[["tipo","gen"],["tr",PSITAUT],["cx","gen"],["vf","gen"]],
 e60:[["tipo","gen"],["bus",S("De la parte anterior (mismas hipótesis) tengo…","⊨ ψ: ψ ya es tautología","Con φ ⊨ ψ y ⊨ φ ∨ ψ sale ⊨ ψ, sin usar ⊨ φ.",[["nada: pruebo desde ⊨ φ","La parte anterior ya da ⊨ ψ."],["⊨ φ","Lo que salía era ⊨ ψ."]],"Antes de probar: ¿una parte anterior ya lo da?")],["vf","gen"]],/* 9/12 nota #218 (Luca: «lo que hago es mirar un resultado anterior»): la conclusión ya vale por la parte anterior */
 e61:[["tipo","gen"],["cx","gen"],["vf","gen"]],
 e62:[["tipo","gen"],["bus","gen"],["vf","gen"],["ar","gen"],
  ["pa",S("⊨ φ ↔ ψ en una M cualquiera dice…","M ⊨ φ ⇔ M ⊨ ψ","Cláusula del ↔ (2.4.5).",[["M ⊨ φ y M ⊨ ψ","El ↔ no pide que valgan."],["φ = ψ","Solo valen igual."]])]],
 e63:[["tipo","gen"],/* 9/12 nota #219 (Luca: «esa parte sobra»): sin «un contraejemplo sería…»; va directo al par de la parte a */
  ["tg",S("Tengo el par de la parte a: φ = ⊥, ψ = ¬⊥. ¿Sirve?","sí: ¬⊥ ⊭ ¬¬⊥","Negar da vuelta los papeles.",[["no, busco otro","El de a sirve."],["φ = ¬⊥, ψ = ⊥","No cumple φ ⊨ ψ."]])],["vf","gen"]],
 e64:[["tipo","gen"],["tr",S("Γ ⊨ σ y Γ ⊨ ¬σ a la vez pasa si…","Γ no tiene modelos","Sin modelos, Γ ⊨ todo (vacuamente).",[["Γ es completo","Decide, pero no las dos."],["σ es tautología","Entonces ¬σ falla en los modelos."]],"Sin modelos, Γ ⊨ todo.")],["cx","gen"],["vf","gen"]],
 e65:[["tipo","gen"],/* 10/12: la cadena de la conversación corta con Luca: candidato → Γ = ∅ → σ contingente → veredicto */
  ["pa",S("El Γ más fácil que no decide nada es…","∅: solo deriva las tautologías","{⊥} deriva todo: decide σ y ¬σ, y la hipótesis Γ ⊭ ¬σ ya fallaría.",[["{⊥}","Deriva todo: Γ ⊨ ¬σ y la hipótesis falla."],["un Γ completo","Decide todo."]],"Con ∅, ⊨ es tautología.")],
  ["pa",S("Con Γ = ∅, σ tiene que ser…","contingente, como P(a): ni tautología ni contradicción","Si σ es tautología, ∅ ⊨ σ y la conclusión vale; si es contradicción, ∅ ⊨ ¬σ y la hipótesis falla.",[["cualquiera que no sea tautología","σ = ⊥ no sirve: ∅ ⊨ ¬⊥ y la hipótesis falla."],["una tautología","Entonces ∅ ⊨ σ: la conclusión vale."]],"Un contraejemplo cumple el antecedente.")],["vf","gen"]],
 e66:[["tipo","gen"],["bus","gen"],["vf","gen"],["ar",S("Arranco desde Γ ⊭ σ1 ∨ σ2…","hay M ⊨ Γ con M ⊭ σ1 ∨ σ2","Def. ⊭.",[["Γ ⊢ ¬(σ1 ∨ σ2)","⊭ no es derivar la negación."],["toda M ⊨ Γ cumple M ⊭ σ1 ∨ σ2","⊭ pide una, no todas."]],"⊭: hay un modelo donde falla.")],
  ["pa",S("M ⊭ σ1 ∨ σ2 da…","M ⊭ σ1 y M ⊭ σ2: Γ ⊭ σ1","Cláusula del ∨ (2.4.5): el mismo M sirve.",[["M ⊭ σ1 o M ⊭ σ2","Del ∨ falso salen las dos."],["M ⊨ σ1","El ∨ sería verdadero."]])]],
 e67:[["tipo","gen"],["cx","gen"],["pa",S("Con Γ = ∅, σ1 = ⊥, σ2 = ¬⊥…","Γ ⊭ ⊥, pero Γ ⊨ ⊥ ∨ ¬⊥","⊥ ∨ ¬⊥ vale siempre: la conclusión falla.",[["Γ ⊭ ⊥ ∨ ¬⊥","⊥ ∨ ¬⊥ vale siempre."],["Γ ⊨ ⊥","∅ tiene modelos."]])],["vf","gen"]],
 e68:[["tipo","gen"],["tr",LEEPHI1],["cx","gen"],["vf","gen"]],
 e69:[["tipo","gen"],["tr",LEEPHI1],["vf","gen"],["ar","gen"],
  ["pa",S("Con P = ∅ en M, ϕ3 = (∃x)P(x) → P(c)…","vale: el antecedente es falso","Cláusula del → (2.4.5).",[["falla: P(c) es falso","Con antecedente falso, el → vale."],["depende de c","No importa c."]])]],
 e70:[["tipo","gen"],["tr",LEEPHI1],["ar","gen"],
  ["pa",S("ϕ2 = P(c) pide…","c ∈ P: choca con P = ∅","Ninguna estructura cumple ϕ1 y ϕ2.",[["nada sobre P","Pide P(c)."],["P = todo","Choca con ϕ1."]])],["vf","gen"]],
 e71:[["tipo","gen"],["ar","gen"],["tr",S("Con v(p) = 1, φ1 = p ∨ (q ↔ r) vale…","1","El ∨ con un 1 da 1.",[["depende de q y r","p = 1 ya lo hace verdadero."],["0","El ∨ con un 1 da 1."]])],
  ["tr",S("Y φ2 = (p ∨ q) ↔ (p ∨ r) con v(p) = 1 vale…","1: los dos lados dan 1","1 ↔ 1 = 1.",[["0","Los dos lados valen 1."],["depende de q","p ∨ q ya da 1."]])],["vf","gen"]],
 e72:[["tipo","gen"],["tr",S("Para φ2 ⊭ φ3 busco una v con…","v(φ2) = 1 y v(φ3) = 0","Def. ⊨: un modelo de φ2 donde φ3 falla.",[["v(φ2) = 0","Tiene que ser modelo de φ2."],["v(φ3) = 1","φ3 tiene que fallar."]])],
  ["bus",S("φ3 = ¬p ∧ (¬q ∨ r) se cae fácil con…","v(p) = 1","¬p da 0 y el ∧ cae; con p = 1, φ2 = (1 ↔ 1) = 1.",[["v(p) = 0","Entonces ¬p = 1 y hay que mirar el resto."],["v(q) = 0","¬q ∨ r da 1: φ3 no cae por ahí."]])],["vf","gen"]],
 e73:[["tipo","gen"],["ar","gen"],
  ["pa",S("Para v(φ → (ψ → (φ ∧ ψ))) = 1, separo en casos según…","v(φ): si es 0, vale; si es 1, miro ψ","Cláusula del →: antecedente falso, vale.",[["v(φ ∧ ψ)","Primero el antecedente de afuera."],["v1","Es para toda v, no solo v1."]])],
  ["pa",S("Con v(φ) = 1, falta ψ → (φ ∧ ψ). Si v(ψ) = 1…","φ ∧ ψ vale 1: vale","Y si v(ψ) = 0, vale por antecedente falso.",[["falla","Con los dos en 1, el ∧ da 1."],["depende de v1","v es cualquiera."]])]],
 e74:[["tipo","gen"],["bus","gen"],["vf","gen"],["ar","gen"],
  ["pa",S("v(φ ∨ ψ) = 1. Para (φ → ψ) → ψ, separo según…","v(ψ): si es 1, vale; si es 0, v(φ) = 1","Con v(φ) = 1 y v(ψ) = 0, φ → ψ da 0 y el → de afuera vale.",[["v(φ → ψ) = 1 siempre","Falla con φ = 1, ψ = 0."],["v1","Es para toda v con v(φ2) = 1."]])]]};
 /* 9/12 (Luca: «cada paso se compone de 3 sub pasos: qué miro, en qué pienso, qué escribo»; «pasalo a las demás»). Cada etapa muestra
    👀 Miro (el dato o lo ya escrito que dispara el paso), 💭 Pienso (la pregunta puente) y ✍️ Escribo (la línea de la hoja = las opciones).
    MP["id:n"] = [miro, pienso] para las etapas propias de ALG; MPG da los de las etapas genéricas y de las tarjetas viejas. */
 /* 10/12 (Luca: «me sobran demasiados pasos, los pasos deben representar la charla corta»): cada paso es UNA respuesta de Luca en la
    charla; el miro y el pienso son las preguntas cortas de Claude, no respuestas aparte. Se apagan como preguntas (MPON = false); los datos
    de MP quedan por si se vuelven a usar. */
 const MPON=false;
 const MP={/* [miro, pienso, trampas del miro, trampas del pienso]. 9/12 (nota #220, Luca: «vuelve a pasar lo de "eso va en otro paso", hay veces
    que pensás las cosas antes»): las opciones incorrectas son SOLO trampas propias del paso (errores reales), nunca lo de otros pasos ni de otras tarjetas. */
 "e48:1":["Γ ∩ ∆b, con Γ consistente","¿Dónde queda una intersección respecto de Γ?",["∆b, que puede ser cualquiera","que se pide inconsistente"],["¿Qué fórmulas puede tener ∆b?","¿Cómo derivo ⊥?"]],
 "e48:2":["Γ = {(pi → pi+1) ∧ (¬pi → ¬pi+1)}","¿Hay alguna valuación que cumpla todas?",["∆b, que puede ser cualquiera","la pregunta «¿existe ∆b?»"],["¿Cómo derivo ⊥ desde Γ?","¿Cuántas fórmulas tiene Γ?"]],
 "e49:1":["«Γ ∪ ∆c completo»","¿Qué es completo en valuaciones?",["«existe ∆c»","que Γ es infinito"],["¿Qué es maximal?","¿Cómo derivo cada φ?"]],
 "e49:2":["(pi → pi+1) ∧ (¬pi → ¬pi+1)","¿Qué relación obliga entre pi y pi+1?",["que Γ es infinito","que ∆c es cualquiera"],["¿Es tautología?","¿Cómo derivo pi+1?"]],
 "e49:3":["dos valuaciones; quiero una","¿Qué fórmula agregada descarta una de las dos?",["que Γ es infinito","que Γ es consistente"],["¿Cómo agrego todas las letras?","¿Qué fórmula descarta las dos?"]],
 "e49:5":["todo 0 y todo 1; me quedo con una","¿Qué fórmula falla en todo 0 y vale en todo 1?",["que ∆c puede ser infinito","que Γ es consistente"],["¿Qué fórmula vale en las dos?","¿Qué fórmula falla en las dos?"]],
 "e50:1":["«Γ completo»","¿Qué es completo en valuaciones?",["que Γ es infinito","«Γ consistente», la parte anterior"],["¿Qué es maximal?","¿Cómo derivo cada φ?"]],
 "e50:2":["pi → ¬pi","¿Con qué valor de pi la → da 1?",["que Γ es infinito","que v0 da 0 a todo"],["¿Es tautología?","¿Cómo derivo ¬pi?"]],
 "e50:3":["cada pi obligada a 0","¿Cuántas valuaciones quedan?",["que Γ es infinito","pi → ¬pi"],["¿Γ es teoría?","¿Qué deriva Γ?"]],
 "e51:1":["«Γ no es maximal»; ya sé consistente y completo","¿Qué otra propiedad de maximal puede fallar?",["que Γ es infinito","que v0 es su única valuación"],["¿Γ es inconsistente?","¿Γ no es completo?"]],
 "e51:2":["pi → ¬pi equivale a ¬pi","¿Qué deriva Γ que no tiene esa forma?",["que Γ es infinito","que v0 es su única valuación"],["¿Qué fórmula de Γ no se deriva?","¿Γ deriva ⊥?"]],
 "e52:1":["Γ3 consistente maximal","¿Qué fórmulas están en cualquier maximal?",["que Γ3 es infinito","Γ = {pi → ¬pi}"],["¿Qué letras tiene Γ3?","¿Γ3 es inconsistente?"]],
 "e52:2":["Cons(Γ)","¿Qué tiene Cons de cualquier conjunto?",["Γ = {pi → ¬pi}","que Γ es completo"],["¿Cons(Γ) es inconsistente?","¿Qué letras tiene Cons(Γ)?"]],
 "e53:1":["«completo»","¿Qué es completo en valuaciones?",["que es infinito","«no es teoría»"],["¿Qué es maximal?","¿Cómo derivo cada φ?"]],
 "e53:2":["«no es teoría»","¿Qué tiene que cumplir una teoría?",["«completo»","que es infinito"],["¿Tiene modelos?","¿Deriva ⊥?"]],
 "e53:5":["{p0, p1, …}: solo letras","¿Qué regla arma algo que no es una letra?",["que tiene una sola valuación","que es completo"],["¿Qué letra falta?","¿Deriva ⊥?"]],
 "e54:1":["«Γ no completo»","¿Qué es no completo en modelos?",["«Γ teoría»","que Γ es infinito"],["¿Qué es inconsistente?","¿Qué es maximal?"]],
 "e54:2":["«Γ teoría»","¿Qué conjunto es teoría siempre?",["«Γ no completo»","que Γ es infinito"],["¿Qué conjunto finito es teoría?","¿{⊥} es teoría?"]],
 "e55:1":["∥Γ∥ ⊆ ∥Γ′∥ (barras: valuaciones)","¿Qué pasa con Cons al tener menos modelos?",["Γ ⊆ Γ′ (fórmulas)","Cons(Γ) ⊆ Cons(Γ′), la tesis"],["¿Más modelos, más consecuencias?","¿Qué fórmulas tiene Γ?"]],
 "e56:1":["∥Γ∥ ⊆ ∥Γ′∥ (barras: valuaciones)","¿Qué pasa con Cons al tener menos modelos?",["Γ ⊆ Γ′ (fórmulas)","Cons(Γ′) ⊆ Cons(Γ), la tesis"],["¿Más modelos, más consecuencias?","¿Qué fórmulas tiene Γ?"]],
 "e56:4":["α ∈ Cons(Γ′) y ∥Γ∥ ⊆ ∥Γ′∥","¿Cómo paso de los modelos de Γ′ a los de Γ, y de ⊨ a ⊢?",["Γ ⊆ Γ′ (fórmulas)","α ∈ Γ′"],["¿Cómo derivo α desde Γ′ con reglas?","¿α es tautología?"]],
 "e57:1":["«consistente ⇒ consistente» con ∥Γ∥ ⊆ ∥Γ′∥","¿Qué tiene que cumplir y qué tiene que fallar?",["Γ ⊆ Γ′ (fórmulas)","que Γ′ es maximal"],["¿Cómo derivo ⊥ desde Γ′?","¿Qué es completo?"]],
 "e57:2":["el par de la parte a","¿Γ′ tiene modelos y Γ no?",["Γ ⊆ Γ′ (fórmulas)","que Γ′ es maximal"],["¿Γ tiene más modelos que Γ′?","¿Los dos son inconsistentes?"]],
 "e58:1":["Γ′ maximal","¿Cuántas valuaciones tiene un maximal?",["Γ ⊆ Γ′ (fórmulas)","que Γ es completo"],["¿Qué fórmulas tiene un maximal?","¿Cómo derivo ⊥?"]],
 "e58:2":["∥Γ∥ ⊆ ∥Γ′∥ = {v0}","¿Qué subconjuntos tiene un conjunto de un elemento?",["Γ ⊆ Γ′ (fórmulas)","Cons(Γ′) ⊆ Cons(Γ)"],["¿Γ tiene más modelos que Γ′?","¿Qué fórmulas tiene Γ?"]],
 "e58:3":["∥Γ∥ = ∅ o ∥Γ∥ = {v0}","¿Qué es no tener modelos, y qué es tener uno solo?",["Γ ⊆ Γ′ (fórmulas)","que Γ′ es maximal"],["¿Qué es maximal?","¿Cómo derivo cada φ?"]],
 "e59:1":["φ ⊨ ψ y ⊨ φ ∨ ψ","Si v(φ) = 1, ¿qué pasa con ψ? ¿Y si v(φ) = 0?",["⊨ φ, la pregunta","φ y ψ son fórmulas cualesquiera"],["¿φ y ψ son equivalentes?","¿φ es tautología?"]],
 "e60:1":["las hipótesis φ ⊨ ψ y ⊨ φ ∨ ψ, las mismas de la parte anterior","¿Qué probé ya con estas mismas hipótesis?",["⊨ φ, la hipótesis nueva de esta parte","que φ y ψ son cualesquiera"],["¿Qué dice ⊨ φ en una v cualquiera?","¿φ y ψ son equivalentes?"]],
 "e62:4":["⊨ φ ↔ ψ","¿Qué dice la cláusula del ↔ en una M?",["que φ y ψ son sentencias","M cualquiera"],["¿φ y ψ son la misma fórmula?","¿φ y ψ valen en M?"]],
 "e63:1":["el par de la parte a","¿Cumple φ ⊨ ψ y rompe ¬φ ⊨ ¬ψ?",["φ y ψ son fórmulas cualesquiera","¬φ y ¬ψ"],["¿Es inconsistente?","¿φ y ψ son equivalentes?"]],
 "e64:1":["Γ ⊨ σ y Γ ⊨ ¬σ","¿Cuándo valen σ y ¬σ en todos los modelos a la vez?",["que Γ es cualquiera","que σ es sentencia"],["¿σ es tautología?","¿Γ es completo?"]],
 "e65:2":["Γ = ∅ y las dos condiciones sobre σ","¿Qué σ rompe la hipótesis y cuál rompe la conclusión?",["que σ es una sentencia","el tipo de similaridad"],["¿σ tiene que ser tautología?","¿Cómo derivo σ desde ∅?"]],
 "e66:3":["Γ ⊭ σ1 ∨ σ2","¿Qué dice ⊭ por definición?",["Γ ⊭ σ1, la tesis","que σ1 y σ2 son sentencias"],["¿Cómo derivo ¬(σ1 ∨ σ2)?","¿Γ es inconsistente?"]],
 "e66:4":["M ⊭ σ1 ∨ σ2","¿Cuándo es falso un ∨?",["Γ ⊭ σ1, la tesis","que σ1 y σ2 son sentencias"],["¿Cuándo es verdadero un ∨?","¿Qué dice ⊭ σ1 ∧ σ2?"]],
 "e67:2":["Γ = ∅, σ1 = ⊥, σ2 = ¬⊥","¿Cuánto valen ⊥ y ⊥ ∨ ¬⊥ en cualquier modelo?",["que σ1 y σ2 son sentencias","Γ ⊭ σ1 o Γ ⊭ σ2"],["¿Γ tiene modelos?","¿¬⊥ es contradicción?"]],
 "e68:1":["ϕ1 = (∀x)(P(x) → ¬P(x))","¿Con qué valor de P(a) la → da 1?",["el universo","la constante c"],["¿Es contradicción?","¿Qué elementos hay en el universo?"]],
 "e69:1":["ϕ1 = (∀x)(P(x) → ¬P(x))","¿Con qué valor de P(a) la → da 1?",["el universo","la constante c"],["¿Es contradicción?","¿Qué elementos hay en el universo?"]],
 "e70:1":["ϕ1 = (∀x)(P(x) → ¬P(x))","¿Con qué valor de P(a) la → da 1?",["el universo","la constante c"],["¿Es contradicción?","¿Qué elementos hay en el universo?"]],
 "e69:4":["P = ∅ y ϕ3 = (∃x)P(x) → P(c)","¿Qué vale el antecedente?",["el universo","la constante c sola"],["¿Qué vale P(c) solo?","¿Qué elementos hay en el universo?"]],
 "e70:3":["ϕ2 = P(c) y P = ∅","¿Puede c estar en P?",["el universo","la constante c sola"],["¿Cuántos elementos hay?","¿P(c) es tautología?"]],
 "e71:2":["v(p) = 1 y φ1 = p ∨ (q ↔ r)","¿Qué da un ∨ con un lado en 1?",["q ↔ r solo","v(q) y v(r)"],["¿Qué da q ↔ r?","¿Qué da un ∧ con un lado en 1?"]],
 "e71:3":["v(p) = 1 y φ2 = (p ∨ q) ↔ (p ∨ r)","¿Cuánto vale cada lado del ↔?",["v(q) y v(r)","q ↔ r solo"],["¿q y r valen lo mismo?","¿Qué da un ∨ con los dos en 0?"]],
 "e72:1":["«φ2 ⊭ φ3»","¿Qué dice ⊭ por definición?",["φ1, la otra fórmula","v(p) = 1"],["¿Cómo derivo ¬φ3?","¿φ3 es contradicción?"]],
 "e72:2":["φ3 = ¬p ∧ (¬q ∨ r)","¿Qué letra hace caer el ∧ de una?",["φ1, la otra fórmula","q ↔ r"],["¿Qué letra hace caer el ∨?","¿Qué da ¬q ∨ r?"]],
 "e73:2":["φ → (ψ → (φ ∧ ψ)), con v cualquiera","¿De qué depende el → de afuera?",["v1, la valuación de la parte anterior","φ ∧ ψ solo"],["¿Cuánto vale φ ∧ ψ?","¿Qué da v1?"]],
 "e73:3":["v(φ) = 1; falta ψ → (φ ∧ ψ)","¿Qué pasa con v(ψ) = 1 y con v(ψ) = 0?",["v1, la valuación de la parte anterior","φ → ψ"],["¿Qué da v1?","¿Cuánto vale φ → ψ?"]],
 "e74:4":["v(φ ∨ ψ) = 1 y (φ → ψ) → ψ","¿De qué valor depende el → de afuera?",["v1, la valuación de la parte anterior","φ3 = …"],["¿Qué da v1?","¿Cuánto vale φ ∧ ψ?"]],
 /* 10/12: etapas de las decisiones viejas (clave = etapa: ho, hf, hg, hh, s0…, x0…) */
 "e2:hg":["φ#φ vale siempre (parte a)","¿Qué ψ cumple φ#ψ sin esfuerzo?",["φ#ψ, sin más datos","que φ y ψ son cualesquiera"],["¿Qué contingencia elijo para ψ?","¿Cómo derivo ψ?"]],
 "e12:x1":["v1 propuesta; ∆ tiene infinitas fórmulas","¿Cómo pruebo algo para todas las fórmulas de ∆ a la vez?",["que ∆ es consistente, la conclusión","que Γ es completo"],["¿Cuál es la primera fórmula de ∆?","¿Cómo derivo ⊥ desde ∆?"]],
 "e13:hg":["v1(∆) = 1 y v(p0) = 1","¿Qué valuación cumple las dos cosas a la vez?",["p0 ∈ Γ","que ∆ es infinito"],["¿Cuántas fórmulas tiene ∆?","¿Cómo derivo p0?"]],
 "e18:s1":["∆2 = {¬φ | φ ∈ Γ2} tiene que ser inconsistente","¿Qué pide inconsistente?",["Γ2 consistente, el otro dato","que Γ2 es cualquiera"],["¿Qué modelo tiene ∆2?","¿∆2 es completo?"]],
 "e19:hf":["¬¬⊥ ⊢ ⊥ (parte b)","¿Qué falta para usar eso dentro de ∆3?",["Γ3 consistente maximal","que ∆3 es infinito"],["¿∆3 tiene modelos?","¿Γ3 deriva ⊥?"]],
 "e21:hf":["M1 de la parte a tiene un solo elemento","¿Ya tengo una estructura con un solo elemento?",["β: hay dos elementos distintos","que Mb es cualquiera"],["¿Cuántos elementos pide β?","¿Cómo derivo α?"]],
 "e22:hf":["α y β de las partes a y b","¿Qué fórmula ya sé que vale en Mc y falla en otra estructura?",["el universo {◦, □, △}","que φ es cualquiera"],["¿Cuántos elementos tiene Mc?","¿Qué tautología vale en Mc?"]],
 "e26:hg":["φ = (∀x)f(x) =′ x y M1","¿Cómo es f en M1?",["la ida, parte b","que Γ es cualquiera"],["¿φ es tautología?","¿Cómo derivo φ desde Γ?"]],
 "e36:hf":["φ1 = P(a, a) y φ2 = ¬P(a, F(a))","Si F(a) fuera a, ¿qué choca?",["U = {◦, •}","la constante a sola"],["¿Cuántas estructuras hay?","¿P es vacío?"]],
 "e38:hh":["α = (∀x)(∀y)(∀z)(x =′ y ∨ y =′ z ∨ x =′ z)","Entre tres elementos cualesquiera, ¿qué dice α?",["Th(K)","Cons({α})"],["¿α es tautología?","¿Cuántas variables libres tiene?"]],
 "e46:x1":["φ = (∀x)P(x, x) y el tipo ⟨2, 1⟩","¿Qué símbolo del tipo no usa φ?",["ψ = (∀y)(∃x)P(x, y), la otra fórmula","Cons(φ) maximal, la tesis"],["¿φ es tautología?","¿Cuántos elementos tiene el universo?"]]};

 const MPG={0:["la pregunta de la letra: ¿existe?, ¿para todo?, ¿=?, ¿⊆?, ¿V o F?","¿Qué me piden mostrar?"],1:["el tipo que elegí","¿Con qué línea arranca ese tipo?"],
  bus:["las partes anteriores y los ejemplos típicos","¿Ya tengo algo que sirva antes de probar?"],cx:["lo que tiene que cumplir y lo que tiene que fallar","¿Qué ejemplo típico cumple la hipótesis y rompe la tesis?"],
  vf:["lo que encontré en los pasos anteriores","¿Lo prueba o lo refuta?"],cam:["si la letra habla de modelos o de derivaciones","¿Qué camino es más corto: valuaciones o derivar?"],
  jus:["el paso que acabo de escribir","¿Qué regla o resultado lo justifica?"],s:["la condición de la letra","¿Qué pide esa condición, traducida?"],h:["lo que tengo y el objetivo","¿Qué me falta para llegar?"],x:["la última línea que escribí","¿Qué paso sigue?"]};
 const mpOf=(c,k)=>{if(/^A\d+$/.test(k)){const z=MP[c.id+":"+k.slice(1)];if(z)return z}const g=/^s\d$/.test(k)?"s":/^x\d$/.test(k)?"x":["ho","hf","hg","hh"].includes(k)?"h":k;if(g===1)return["el tipo: "+AMT[TP(c)[0]][0],MPG[1][1]];return MPG[g]||null};
 /* 10/12 (Luca: «en la realidad uno no piensa de forma lineal… hay una lista finita de "por dónde sale"»; «hay que separar las de ejercicio 2
    y 4»). Primera pregunta de cada tarjeta de examen: ¿por dónde sale? Las opciones son solo las salidas de ese ejercicio y las de los dos.
    SALT[k] = [ejercicio (2, 4 o 0 = los dos), señal → salida]. SALC[id] = [salida, otras que también valen (no se ofrecen como incorrectas)]. */
 const SALT={para:[0,"Propiedad de un grupo pedida «para todo» → falsa, contraejemplo típico"],modelo:[0,"Consistente o ⊭ ⊥ → doy un modelo"],
  anterior:[0,"Mismas hipótesis que una parte anterior → ya lo tengo"],testigo:[0,"Existe o ⊭ → doy un testigo"],absurdo:[0,"No existe → supongo que sí y llego a una contradicción"],
  igu:[0,"= → ida y vuelta"],inc:[0,"⊆ → tomo uno de A y lo llevo a B"],
  vcual:[2,"⊨ entre fórmulas → v (o M) cualquiera y casos"],def:[2,"Te definen algo nuevo → abro la definición y la leo con valuaciones"],cadeq:[2,"Equivalencia → cadena de equivalencias de 2.4.5"],
  leer:[2,"Dé una estructura → leo cada fórmula en palabras"],chico:[2,"Universo chico → enumero los casos"],unicaM:[2,"Única estructura → supongo otra y choco"],
  unica:[4,"Completo o maximal → valuación única"],maxq:[4,"¿Cons o Th es maximal? → busco una σ que no decida"],consmax:[4,"Que Cons(Γ) SEA maximal → Γ consistente y completo"],sinmod:[4,"Inconsistente → sin modelos, o derivo ⊥"],
  barras:[4,"Barras o Cons comparados → menos modelos, más consecuencias"],teoria:[4,"Teoría → Cons siempre es teoría; las tautologías están siempre"],evalM:[4,"M concreta, ¿M ∈ Mod(Γ)? → evalúo cada fórmula en M"]};

 /* ÁRBOL DE CAMINOS (11/12, Luca: «¿las salidas no deberían guardar relación con el árbol que hicimos?»). Reemplaza a las salidas planas:
    la tarjeta de examen son DOS preguntas cortas, siguiendo el árbol del doc «Repaso de dudas»: 🌳 ¿qué te piden? (8 conceptos, orden fijo)
    y 🚪 ¿por dónde? (los caminos de ESE concepto, orden fijo del árbol, ✓ probar / ✗ refutar). MAPT[id] = [concepto, camino, alternativas
    válidas "concepto/camino"]. */
 /* 11/12 (Luca: «la última categoría es genérica y me confunde»): se eliminó «Forma del enunciado». Un concepto dice DE QUÉ trata
    el ejercicio, nunca cómo está escrito (para todo / existe / único): eso va en los caminos ✓/✗ de cada concepto. Lo de estructuras
    pasó a «Estructuras»; ⊨ entre fórmulas, existe completo/teoría/consistente, no existe maximal y el # a su concepto. */
 /* 11/12 22:54 (Luca: «teníamos un sistema para las opciones del MO basadas en un árbol de decisiones que está en el documento de repaso;
    aplicalo como está»): TREE es COPIA TEXTUAL del árbol «Árbol de caminos completo» del doc «Lógica · Repaso de dudas» (mismos conceptos,
    mismo orden, mismos textos «condición → método», ✓ probar · ✗ refutar). Si el árbol del doc cambia, se copia acá tal cual; las claves
    (mv, cv…) son fijas para MAPT y el progreso. */
 const TREE=[["max","Γ consistente maximal",[["mv","✓","Γ = las φ que una v hace 1 → como en el teórico: v es modelo, y si φ ∉ Γ, ¬φ ∈ Γ"]/* 12/12 (Luca: «citar el teorema lo hacen para ahorrarse escribir; esperan que lo demuestres como en el teórico»): cambiado también en el doc */,["mth","✓","Γ = Th de una sola M → es maximal"],["mcons","✓","Γ = Cons(Δ) → Δ consistente y completo"],["mteo","✓","Γ ya es teoría → falta consistente y completo"],["mdef","✓","Por definición → consistente, y agregar φ ∉ Γ da inconsistente"],["mcont","✓","Contiene un maximal y es consistente → es ese maximal"],["minc","✗","Deriva ⊥ → inconsistente"],["mdentro","✗","Está estrictamente dentro de un consistente"],["msigma","✗","Una σ que no decide (no es completo)"],["mnoteo","✗","No es teoría: deriva algo que no está"],["msup","✗","No existe uno así → supongo uno y choco"]]],
  ["comp","Γ completo",[["cv","✓","Una sola valuación: existe y es única"],["cmax","✓","Γ es maximal → completo"],["cth","✓","Γ = Th de una sola M → M decide toda σ"],["cdef","✓","Por definición → φ cualquiera: Γ ⊢ φ o Γ ⊢ ¬φ"],["cej","✓","Existe uno → doy un ejemplo típico"],["c2m","✗","Dos modelos que difieren en una σ"],["cinc","✗","Deriva ⊥ → inconsistente"]]],
  ["cons","Γ consistente",[["kmod","✓","Doy un modelo"],["kdentro","✓","Está dentro de un consistente"],["kmas","✓","Agregar φ: Γ más φ consistente ⇔ Γ ⊬ ¬φ"],["kej","✓","Existe uno → doy un ejemplo típico"],["kbot","✗","Derivo ⊥"],["ksin","✗","Sin modelos: supongo uno y choco"],["kphi","✗","Contiene φ y ¬φ, o un inconsistente"],["ksub","✗","Su subconjunto o sus modelos no alcanzan (∥Γ∥ ⊆ ∥Γ′∥)"]]],
  ["teo","Γ teoría",[["tcons","✓","Es Cons(Δ) o Th(K) → siempre"],["tmax","✓","Es maximal → teoría"],["tdef","✓","Por definición → Γ ⊢ φ ⇒ φ ∈ Γ"],["tej","✓","Existe una → doy un ejemplo típico"],["tno","✗","Deriva algo que no está (p0 ∧ p1)"]]],
  ["conseq","Γ ⊨ φ, φ ∈ Th(K)",[["smod","✓","Sea M ⊨ Γ cualquiera → llego a M ⊨ φ"],["sder","✓","Derivo Γ ⊢ φ → completitud"],["svac","✓","Γ sin modelos → vale vacuamente"],["sant","✓","Ya lo tengo de una parte anterior"],["scontra","✗","Una M (de Γ o de K) donde φ falla"],["styp","✗","Fórmulas típicas que la rompen (p0, ⊥, ¬⊥)"]]],
  ["taut","⊨ φ y α eq β (también definiciones nuevas como #)",[["vcual","✓","v cualquiera, por casos"],["vcad","✓","Cadena de equivalencias de 2.4.5"],["vder","✓","Derivo ⊢ φ → completitud"],["vtes","✓","Existe una → φ típica de testigo (⊥, ¬⊥)"],["v0","✗","Una v o φ típica que la rompe"]]],
  ["inc","Inclusiones e igualdades (Mod, Cons, Th)",[["iuno","✓","Tomo uno de un lado y lo llevo al otro"],["ibar","✓","Menos modelos, más consecuencias (∥Γ∥ ⊆ ∥Γ′∥)"],["ith","✓","Cons(Γ) = Th(Mod(Γ)) y Mod(Γ) = K"],["isig","✗","Una σ que está en un lado solo"]]],
  ["estr","Estructuras (primer orden)",[["edar","✓","Dé una → leo cada fórmula en palabras y la armo"],["euni","✓","Única → supongo otra y choco"],["eM","✓","M concreta → evalúo cada fórmula"],["etoda","✓","Toda M → M cualquiera, por casos del conectivo"],["echica","✗","Universo chico → pruebo todas las F y ninguna sirve"],["enoexi","✗","No existe M → supongo una y choco con la tabla"]]]];
 const MAPT={e1:["taut","vcual"],e2:["taut","v0"],e3:["taut","vtes"],e4:["taut","vtes"],e5:["conseq","scontra"],e6:["estr","edar",["cons/kmod"]],e7:["max","msigma"],e8:["taut","vcad"],e9:["cons","kmod"],
  e10:["conseq","sder",["conseq/smod","conseq/svac"]],e11:["max","mv"],e12:["cons","kmod"],e13:["comp","cv"],e14:["max","mcons"],e15:["taut","vcual"],e16:["taut","vcad"],e17:["comp","cej"],e18:["cons","kej"],e19:["max","minc"],
  e20:["estr","edar"],e21:["estr","edar"],e22:["estr","edar"],e23:["estr","eM"],e24:["inc","iuno",["conseq/smod"]],e25:["conseq","scontra"],e26:["inc","isig"],e27:["max","mdentro"],
  e28:["estr","enoexi"],e29:["estr","etoda"],e30:["estr","edar"],e31:["estr","echica"],e32:["estr","edar"],e33:["estr","echica"],e34:["estr","edar"],e35:["estr","edar"],e36:["estr","euni"],
  e38:["inc","ith"],e39:["conseq","scontra"],e40:["max","msigma"],e41:["cons","kmod"],e42:["max","msigma"],e43:["inc","iuno",["conseq/sder"]],e44:["cons","kmod",["estr/edar"]],e45:["estr","edar"],e46:["max","msigma"],
  e47:["max","mv",["comp/c2m"]]/* 12/12 nota #236: Dic25 4a pide cuántos maximales incluyen a Γ (dos: uno por valuación) */,e48:["cons","kdentro"],e49:["comp","cv",["comp/cej"]],e50:["comp","cv"],e51:["max","mnoteo"],e52:["max","msup"],e53:["teo","tej",["comp/cej"]],e54:["teo","tej",["comp/cej"]],
  e55:["inc","isig",["inc/ibar"]],e56:["inc","ibar"],e57:["cons","ksub"]/* 11/12: el árbol del doc lo ubica en ✗ «sus modelos no alcanzan» */,e58:["comp","cv"],e59:["conseq","styp"],e60:["conseq","sant",["conseq/smod"]]/* 11/12: árbol del doc: «ya lo tengo de una parte anterior» */,e61:["conseq","styp"],e62:["conseq","smod"],e63:["conseq","styp"],
  e64:["conseq","styp"],e65:["conseq","styp"],e66:["conseq","scontra",["conseq/styp"]],e67:["conseq","styp"],e68:["conseq","scontra"],e69:["conseq","smod"],e70:["cons","ksin"],e71:["taut","vcual"],e72:["conseq","scontra"],e73:["taut","vcual"],e74:["conseq","smod"]};
 const treeOpts=(c,k)=>{const m=MAPT[c.id],al=(m[2]||[]).map(x=>x.split("/"));if(k=="qc")return TREE.map(([ck,cn])=>ck==m[0]?{t:cn,ok:1,r:"Eso es lo que te piden."}:al.some(a=>a[0]==ck)?{t:cn,ok:1,r:"También sirve; el árbol lo ubica en: "+TREE.find(z=>z[0]==m[0])[1]+"."}:{t:cn,r:"Lo que te piden es: "+TREE.find(z=>z[0]==m[0])[1]+"."});
  const T0=TREE.find(z=>z[0]==m[0]),okt=T0[2].find(z=>z[0]==m[1]);return T0[2].map(([wk,sy,wt])=>wk==m[1]?{t:sy+" "+wt,ok:1,r:"Ese es el camino."}:al.some(a=>a[0]==m[0]&&a[1]==wk)?{t:sy+" "+wt,ok:1,r:"También sirve; la solución usa: "+okt[2]+"."}:{t:sy+" "+wt,r:"Acá va: "+okt[1]+" "+okt[2]+"."})};
 const SALC={e1:["def",["vcual"]],e2:["def",["vcual","para"]],e3:["def",["vcual","testigo"]],e4:["def",["vcual","testigo"]],e8:["cadeq",[]],e9:["modelo",["testigo"]],e10:["leer",["vcual"]],
  e15:["vcual",["cadeq"]],e16:["cadeq",[]],e20:["leer",["testigo"]],e21:["leer",["testigo"]],e22:["testigo",["leer"]],e28:["absurdo",["leer"]],e29:["vcual",["leer"]],e30:["leer",["testigo"]],
  e31:["chico",["absurdo"]],e32:["chico",["testigo"]],e33:["chico",["absurdo"]],e34:["chico",["testigo"]],e35:["leer",[]],e36:["unicaM",["chico"]],
  e59:["para",["vcual"]],e60:["anterior",[]],e61:["para",["vcual"]],e62:["vcual",[]],e63:["anterior",["para"]],e64:["para",["vcual"]],e65:["para",["vcual"]],e66:["vcual",["leer"]],e67:["para",["vcual"]],
  e68:["leer",["para","testigo"]],e69:["leer",["vcual"]],e70:["leer",["absurdo"]],e71:["vcual",["absurdo"]],e72:["testigo",["vcual"]],e73:["vcual",[]],e74:["vcual",[]],
  e5:["testigo",["leer"]],e6:["testigo",["leer"]],e7:["maxq",[]],e11:["unica",[]],e12:["modelo",[]],e13:["unica",[]],e14:["consmax",["unica","testigo"]],e17:["unica",["testigo"]],e18:["testigo",["unica"]],e19:["unica",[]],
  e23:["evalM",[]],e24:["inc",[]],e25:["testigo",["leer"]],e26:["anterior",["igu"]],e27:["maxq",[]],e38:["igu",[]],e39:["testigo",["para"]],e40:["maxq",[]],e41:["modelo",[]],e42:["maxq",[]],e43:["inc",[]],
  e44:["testigo",["leer"]],e45:["testigo",["leer"]],e46:["maxq",[]],e47:["unica",[]],e48:["modelo",["sinmod","absurdo"]],e49:["unica",["testigo"]],e50:["unica",[]],e51:["teoria",[]],e52:["teoria",["absurdo"]],
  e53:["teoria",["testigo","unica"]],e54:["teoria",["testigo"]],e55:["barras",["para"]],e56:["barras",[]],e57:["anterior",["para","barras"]],e58:["unica",["barras"]]};
 /* 10/12 (Luca: «sí», en todas): la salida ya decide el tipo y el arranque genérico: se sacan esas etapas (y «antes de probar» si la salida es la parte anterior) */
 /* 10/12 (Luca: «sí»): cuando la salida es buscar algo (contraejemplo, testigo), el paso siguiente es qué tiene que cumplir el candidato. */
 const CAND={
  e53:S("El candidato Γ tiene que cumplir…","una sola valuación (completo) y derivar algo que no tiene (no teoría)","Las dos condiciones a la vez.",[["ser maximal","Maximal es teoría: no sirve."],["no tener modelos","Inconsistente no es completo."]]),
  e54:S("El candidato Γ tiene que cumplir…","ser Cons de algo (teoría) y tener dos modelos distintos (no completo)","Las dos condiciones a la vez.",[["tener un solo modelo","Eso es completo."],["no tener modelos","Inconsistente: Cons de él es todo, completo."]]),
  e65:S("El contraejemplo Γ, σ tiene que cumplir…","Γ ⊭ ¬σ y Γ ⊭ σ: Γ no decide σ","La hipótesis sí, la conclusión no.",[["Γ ⊨ σ","Eso es la conclusión: tiene que fallar."],["Γ ⊨ ¬σ y Γ ⊭ σ","Entonces la hipótesis falla."]]),
  e5:S("Para β ∉ Th(Mod(α)), el candidato M tiene que cumplir…","M ⊨ α y M ⊭ β","Un modelo de α donde β falla.",[["M ⊭ α y M ⊭ β","Tiene que ser modelo de α."],["M ⊨ β","β tiene que fallar."]]),
  e6:S("El candidato Mb tiene que cumplir…","Mb ⊨ α y Mb ⊨ β","Estar en la intersección es ser modelo de los dos.",[["Mb ⊨ α o Mb ⊨ β","La intersección pide los dos."],["Mb ⊨ α ∧ ¬β","β tiene que valer."]]),
  e25:S("Para φ ∉ Cons(Γ), el candidato M tiene que cumplir…","M ⊨ Γ y M ⊭ φ","Un modelo de Γ donde φ falla.",[["M ⊭ Γ y M ⊭ φ","Tiene que ser modelo de Γ."],["M ⊨ ¬Γ","Tiene que cumplir Γ."]]),
  e39:S("Para que no esté en Th(K), el candidato M tiene que cumplir…","M ∈ K y M ⊭ (∃x)(∃y)¬x =′ y","Una estructura de K donde la fórmula falla.",[["M ∉ K","Tiene que estar en K."],["M ⊨ (∃x)(∃y)¬x =′ y","Tiene que fallar."]]),
  e44:S("El candidato M tiene que cumplir…","M ⊨ φ y M ⊨ ψ","Estar en Mod(φ) ∩ Mod(ψ).",[["M ⊨ φ o M ⊨ ψ","La intersección pide los dos."],["M ⊭ φ","Tiene que ser modelo de φ."]]),
  e45:S("Para M ∉ Mod(φ) ∪ Mod(ψ), el candidato M tiene que cumplir…","M ⊭ φ y M ⊭ ψ","Fuera de la unión = fuera de los dos.",[["M ⊭ φ o M ⊭ ψ","Fuera de la unión pide los dos."],["M ⊨ φ y M ⊭ ψ","Estaría en Mod(φ)."]]),
  e59:S("El contraejemplo φ, ψ tiene que cumplir…","φ ⊨ ψ y ⊨ φ ∨ ψ, pero ⊭ φ","Las hipótesis sí, la conclusión no.",[["⊭ φ ∨ ψ","Las hipótesis tienen que valer."],["⊭ ψ","Con las hipótesis, ⊨ ψ siempre vale."]]),
  e61:S("El contraejemplo φ, ψ tiene que cumplir…","φ ⊨ ψ y ψ ⊭ φ","La hipótesis sí, la conclusión no.",[["φ ⊭ ψ","La hipótesis tiene que valer."],["ψ ⊨ φ","Eso dice que vale."]]),
  e67:S("El contraejemplo Γ, σ1, σ2 tiene que cumplir…","Γ ⊭ σ1 (o Γ ⊭ σ2) y Γ ⊨ σ1 ∨ σ2","El antecedente sí, el consecuente no.",[["Γ ⊭ σ1 ∨ σ2","Eso es el consecuente: tiene que fallar."],["Γ ⊨ σ1 y Γ ⊨ σ2","El antecedente tiene que valer."]])};
 /* 10/12 (Luca: «se te habían escapado algunas que seguían con muchos pasos»): etapas que repiten lo que ya dijeron la salida o el candidato */
 const SALDROP={e7:["ho"],e27:["ho"],e40:["s0"],e42:["s0"],e17:["s0"],e53:["A1","M2","P2","A2"],e67:["A2"],e54:["A1","M2","P2","A2"],e55:["A1"],e56:["A1","M1","P1"],
  e49:["A1","M1","P1","A3","M3","P3"],e50:["A1","M1","P1"],e58:["A1","M1","P1"]};
 /* 10/12 (Luca: «los de fichas tienen como único objetivo cuidar la formalidad de la escritura y los pasos cuando no está cubierta en el
    múltiple opción; en un contraejemplo las fichas no aportan nada nuevo»): si la parte se resuelve dando un ejemplo (contraejemplo, testigo,
    σ que no decide) o es FALSA, su tarjeta de fichas no sale (ni sola ni después de la decisión). Quedan las de pruebas y cadenas, y las de «doy un modelo» (verificar el modelo es escritura formal). */
 const SINFICHAS=c=>!!SALC[c.id]&&(["para","testigo","maxq"].includes(SALC[c.id][0])||TP(c)[0]=="falsa"||c.tp=="falsa");
 /* 10/12 noche (nota #229, Luca: «otra vez pasamos a la parte b en fichas cuando no habíamos pasado en múltiple opción»): una tarjeta de fichas
   de una parte de examen que tiene decisión NO sale sola. Si Principal la elige (swPick, nucleo.js), en su lugar sale la DECISIÓN de esa parte;
   al acertarla, sig() pone enseguida sus fichas (AMFIC / SPACK). Así siempre: múltiple opción primero, fichas después. No se excluye la tarjeta
   de fichas del elegidor, para que las que faltan para la meta sigan llegando (por medio de su decisión). */
{const DEC=new Map();try{LGARR.filter(c=>!c.jus).forEach(c=>fichasDe(c).forEach(z=>{if(!DEC.has(z.id))DEC.set(z.id,c)}))}catch(e){}
 window.LGDECDE=z=>{const c=DEC.get(z.id);return c?SWC.find(x=>x.arr&&x.g.endsWith(" · "+c.t))||null:null}}
/* 10/12 noche (Luca: «sacá las tarjetas de fichas; no me aportan nada porque no hay una única manera de escribir las cosas y solo estoy
   chocando con eso»): en Lógica quedan las decisiones (múltiple opción), las pisaditas, los árboles de deducción y los tableaux. Las tarjetas
   de fichas (seq/est/set/cad: pruebas, cadenas, inducción, Práctica · probar) se ocultan: no salen solas, ni como previas, ni después de una
   decisión, y no cuentan para la meta (mtCards excluye hid). Para volver atrás: LGSINFICHAS = false. La escritura formal se repasa en el doc
   «Lógica · Repaso de dudas» y en papel. */
window.LGSINFICHAS=true;
if(window.LGSINFICHAS){SWC.forEach(z=>{if(z.s=="lg"&&z.bld&&!z.arr&&!z.jus&&!z.bqx&&!/ableau/.test(z.g||""))z.hid=1});SWC.forEach(z=>{if(z.pre)z.pre=z.pre.filter(x=>!x.hid)})}
window.AMSINF=[];try{LGARR.filter(c=>!c.jus&&SINFICHAS(c)).forEach(c=>fichasDe(c).forEach(z=>{z.hid=1;AMSINF.push(z.g)}))}catch(e){}
 const salEj=c=>{const m=/^arranque: \S+ (\d)/.exec(c.t);return m?+m[1]:0},
  /* 10/12 noche (Luca: «al elegir la salida, que aparezcan TODAS las salidas posibles del tema» (aclaró: tema = el ejercicio, Ej. 2 o Ej. 4; «siempre en el mismo orden, para la memoria
     visual: leer solo unas pocas opciones puede spoilear y no representa estar solo frente a la hoja»). Reemplaza a «solo las del ejercicio y
     3 al azar». Opciones: todas las del ejercicio (Ej. 2 o Ej. 4) y después todas las comunes, en el orden fijo de SALT. Las que también valen en esta letra (SALC[id][1]) se aceptan como correctas. */
  /* 11/12 (Luca: «las más usadas primero, porque tengo que buscar mucho»): las salidas del tema (Ej. 2 o Ej. 4, más las comunes) van ordenadas
     por cuántas partes de examen de ese ejercicio salen por ahí (correcta o alternativa válida, SALC). El orden se calcula una vez desde los
     datos y queda FIJO (memoria visual); a igual uso, el orden de SALT. */
  SALF={},salOrd=ej=>{if(SALF[ej])return SALF[ej];const ks=Object.keys(SALT),n={};Object.keys(SALC).forEach(id=>{const c=by(id);if(!c||salEj(c)!=ej||window.LGARRFUERA&&LGARRFUERA.has(id))return;[SALC[id][0]].concat(SALC[id][1]).forEach(k=>n[k]=(n[k]||0)+1)});
   return SALF[ej]=ks.filter(k=>k!="anterior"&&(SALT[k][0]==0||SALT[k][0]==ej||!ej))/* «parte anterior» ya no: esas tarjetas se sacaron */.sort((a,b)=>(n[b]||0)-(n[a]||0)||ks.indexOf(a)-ks.indexOf(b))},
  salOpts=c=>{const [ok,al]=SALC[c.id],ej=salEj(c),KS=salOrd(ej);return KS.map(k=>k==ok?{t:SALT[k][1],ok:1,r:"Esa es la señal de esta letra."}:al.includes(k)?{t:SALT[k][1],ok:1,r:"También sirve acá; la solución oficial sale por: "+SALT[ok][1]+"."}:{t:SALT[k][1],r:"Esa señal no está en esta letra."})};
 const ALGK={tipo:0,bus:"bus",cx:"cx",vf:"vf",ar:1};
 /* 9/12 (Luca: «quiero que cada una sea una respuesta para contestar: pasos × 3»): cada etapa propia con MP se juega como TRES preguntas
    seguidas: M (qué miro), P (en qué pienso), A (qué escribo). Las genéricas (tipo, antes de probar, ejemplo, veredicto, arranque) siguen
    siendo una sola: su miro y su pienso serían iguales en todas las tarjetas. */
 const algE=c=>ALG[c.id].flatMap(([k,z],i)=>z==="gen"?[ALGK[k]]:MPON&&MP[c.id+":"+i]?["M"+i,"P"+i,"A"+i]:["A"+i]).filter(x=>x!==undefined);

 const mpOpts=(c,k)=>{const j=k[0]=="M"?0:1,z=MP[c.id+":"+k.slice(1)],d=(z[2+j]||[]).slice(0,2);
   return mez([{t:z[j],ok:1,r:j?"Es la pregunta que te lleva a la línea de este paso.":"Es el dato que dispara este paso."}].concat(d.map(t=>({t,r:j?"Esa pregunta no lleva a la línea de este paso.":"Ese dato no es el que usa este paso."}))))};
 const algS=(c,k)=>ALG[c.id][+k.slice(1)][1];
 const ST0={e2:"chain",e5:"cons",e7:"maxi",e27:"maxi",e39:"cons",e40:"maxi",e42:"maxi",e55:"inc",e57:"chain",e59:"cons",e61:"cons",e63:"cons",e64:"todo",e65:"todo",e67:"cons",e68:"cons",e72:"cons"};
 function opts(c,k){if(k=="cam"){const [ok,pista]=AMC[c.id];return[{t:CAM.sem,ok:ok=="sem",r:ok=="sem"?pista:"No conviene acá. "+pista},{t:CAM.sin,ok:ok=="sin",r:ok=="sin"?pista:"No conviene acá. "+pista}].map(o=>o.ok?o:{t:o.t,r:o.r}).sort(()=>Math.random()-.5)}
  if(k=="jus"){const z=c.sl.find(z=>typeof z!="string");return mez([{t:z[0],ok:1,r:z[1]}].concat(z.slice(3).map(w=>({t:w[0],r:w[1]}))))}
  if(k=="cx"){const [ok,no]=AMX[c.id],ex=new Set([ok].concat(no)),G=ok=="sentfuera"?["sentfuera","botpar","incons","vacio","cons0","letras"]:["uno","pvacio","ptodo","id","swap"].includes(ok)?["uno","pvacio","ptodo","dos","id","swap","vacio","incons"]:["botpar","bot1","taut1","incons","vacio","v0","v1","letras","cons0","dos"],/* distractores del mismo mundo (fórmulas o estructuras): si no, se descartan solos */
   otros=AMXD[c.id]?Object.keys(AMXD[c.id]):mez(G.filter(x=>!ex.has(x))).slice(0,3);
   return mez([{t:AMXP[ok],ok:1,r:"Es el ejemplo típico que lo resuelve: "+(sl(c,1)||[""])[0]+"."}].concat(otros.map(x=>({t:AMXP[x],r:AMXD[c.id]?AMXD[c.id][x]:"Con ese ejemplo no se cumple todo lo que hay que mostrar ("+(sl(c,0)||[""])[0]+")."}))))}
  if(typeof k=="string"&&k.startsWith("s")&&/^s\d$/.test(k)){const z=SUB[c.id][+k[1]],ex=new Set([TP(c)[0],...TP(c)[1],...SUB[c.id].map(w=>w[0]),"existe","falsa",...(z[0]=="nomax"?["maxi"]:[]),...(z[0]=="verif"?["corr","der","sem"]:[])]),o=mez(Object.keys(AMT).filter(t=>!ex.has(t)&&AMT[t][1]!=AMT[z[0]][1])).slice(0,3);return mez([{t:AMT[z[0]][1],ok:1,r:z[2]}].concat(o.map(t=>({t:AMT[t][1],r:"Ese arranque es para "+AMT[t][0]+"."}))))}
  if(k=="qc"||k=="qw")return treeOpts(c,k);if(k=="sal")return salOpts(c);if(k=="cand"){const z=CAND[c.id];return mez([{t:z.ok,ok:1,r:z.r}].concat(z.d.map(w=>({t:w[0],r:w[1]}))))}if(typeof k=="string"&&/^[MP](\d+|ho|hf|hg|hh|s\d|x\d)$/.test(k))return mpOpts(c,k);if(typeof k=="string"&&/^A\d+$/.test(k)){const z=algS(c,k);return mez([{t:z.ok,ok:1,r:z.r}].concat(z.d.map(w=>({t:w[0],r:w[1]}))))}
  if(typeof k=="string"&&/^x\d$/.test(k)){const z=XTRA[c.id][+k[1]];return mez([{t:z[1],ok:1,r:z[2]}].concat(z.slice(3).map(w=>({t:w[0],r:w[1]}))))}
  if(HK[k]!=null){const z=HF[c.id][HK[k]];return mez([{t:z[1],ok:1,r:z[2]}].concat(z.slice(3).map(w=>({t:w[0],r:w[1]}))))}
  /* 8/12 (Luca: «es raro utilizar contraejemplo contra una pregunta»): en un «¿existe…?» se buscan ejemplos que la CUMPLAN */
  if(k=="bus"&&EXQ(c))return mez([{t:"¿Existe? Pruebo los típicos; si ninguno, absurdo.",ok:1,r:"Si alguno cumple, es el testigo: VERDADERA. Si ninguno, sospecho que no y voy por el absurdo."},{t:"busco un contraejemplo",r:"En un «¿existe?» se busca algo que la cumpla, no que la rompa."},{t:"decido si es verdadera o falsa",r:"Sin probar ejemplos, el veredicto es una apuesta."},{t:"empiezo a demostrarla",r:"Primero probá los ejemplos típicos: es más rápido."}]);
  if(k=="bus")return mez([{t:"Antes de probar, busco qué la rompe: un típico o una parte anterior.",ok:1,r:"Si algo la rompe, es FALSA; si nada, seguramente es VERDADERA y se demuestra."},{t:"decido si es verdadera o falsa",r:"Sin buscar, el veredicto es una apuesta."},{t:"empiezo a demostrarla",r:"Si es falsa, perdés tiempo: primero buscá qué la rompe."},{t:"abro todas las definiciones",r:"Primero ver si un típico la rompe: es más rápido."}]);
  if(k=="vf"){const z=c.sl.find(z=>typeof z!="string"&&z[2]=="veredicto");return mez([{t:z[0],ok:1,r:z[1]},{t:z[3][0],r:z[3][1]}])}
  const [tp0,alt]=TP(c),tp=k==0&&ST0[c.id]||tp0,no=new Set([tp,tp0].concat(alt));
   /* 7/12 (notas #192 y #195): «existe» (propongo un testigo) y «falsa» (doy un contraejemplo) usan la MISMA herramienta: nunca una como
      distractor de la otra. Y en una tarjeta de V/F, «una afirmación general que resulta FALSA» no se ofrece como tipo equivocado. */
   if(c.vf)no.add("falsa");(SUB[c.id]||[]).forEach(z=>no.add(z[0]))/* una subdecisión de la tarjeta no es opción equivocada de otra etapa */;if(tp=="cons"||tp0=="cons")no.add("verif")/* revisión 8/12: con un modelo cualquiera también se calcula por cláusulas */;if(["leer","existe"].includes(tp)||["leer","existe"].includes(tp0))no.add("casos")/* nota #199: con dos elementos revisar casos también sirve */;if(tp=="existe"||tp0=="existe")no.add("verif")/* nota #196: «estructura concreta» compite con «existe» cuando la estructura hay que proponerla */;
   /* misma herramienta en la primera línea (criterio de arranques): no compiten como opción equivocada entre sí */
   [["existe","falsa","consist","nocompl"],["vacio","incons"],["unico","dosdist","compl"],["inc","todo","cons","teo"]].forEach(g=>{if(g.includes(tp)||g.includes(tp0))g.forEach(x=>no.add(x))});
   const otros=mez(Object.keys(AMT).filter(t=>!no.has(t))).slice(0,3),
   caso=k==0&&c.vf?"Tipo del enunciado: "+AMT[tp][0]+".":k==0?"Acá hay que mostrar: "+sl(c,0)[0]+". "+sl(c,0)[1]:"Acá se empieza: "+sl(c,1)[0]+". "+sl(c,1)[1];
  /* 10/12 (Luca: «la respuesta tiene spoiler»): en «¿cómo se empieza?» la opción no repite el nombre del tipo («Consistente: …»), solo la acción */const sp=v=>k==1?v.replace(/^[^:]*: /,"").replace(/^./,m=>m.toUpperCase()):v;
  return mez([{t:sp(AMT[tp][k]),ok:1,r:caso,tp}].concat(otros.map(t=>({t:sp(AMT[t][k]),tp:t,r:k==0?"Ese tipo es otro: "+AMT[t][0]+" se empieza con «"+AMT[t][1]+"»; acá no aplica.":"Ese arranque es para "+AMT[t][0]+"."}))))}
 /* Etapas: [vf,] tipo (0), arranque (1). Con veredicto (partes de examen de V o F), primero se decide si es verdadera o falsa. */
 /* REGLAS PARA RECORDAR (6/12, Luca: «las reglas para recordar deben aparecer en las tarjetas luego de contestar»). Una regla por grupo de tipos
    (salen de sus errores del 6/12: igualdad vs inclusión, y qué camino tomar según la hipótesis) y una por etapa. Se muestran en la devolución,
    después de responder, y se agregan a la explicación de la misma tarjeta en Principal. */
 const RG={consmax:"Cons(Σ) maximal → mostrá Σ completo.",igu:"«=»: si un lado es trivial, queda una inclusión; si no, ⊆ y ⊇ (o cadena de ⇔).",
  camino:"Hipótesis con derivación → derivo; con modelos → semántica.",
  existe:"«Existe» o afirmación falsa → proponé un testigo o un contraejemplo. Probá primero los típicos: ⊥ y ¬⊥, ∅, {⊥}, un elemento, P = ∅.",
  prop:"Si tenés maximal, completo o teoría, usá lo que ya sabés de eso.",
  todo:"Un «para todo» (toda φ, toda v, todo modelo) → tomá uno cualquiera y no elijas nada concreto.",
  leer:"Antes de armar o verificar una estructura, traducí cada fórmula a palabras: qué exige y cuántos elementos pide.",
  casos:"Si son pocas opciones posibles, revisalas todas: análisis de casos.",
  eq:"Equivalencia: una v cualquiera y las cláusulas, o una cadena de equivalencias conocidas si la letra lo sugiere.",
  vf:"«Antes de probar, busco qué la rompe: un típico o una parte anterior.»",
  cx:"Elegí el ejemplo típico que cumple TODAS las condiciones a la vez: descartá los que rompen una.",
  cons:"Γ ⊨ φ: sea v un modelo cualquiera de Γ (o derivá, si es corto).",
  consist:"Consistente: doy un modelo. Inconsistente: derivo ⊥.",
  compl:"Completo ⇔ una sola valuación. No completo: dos modelos distintos.",
  cam:"No se deriva o hay valuaciones → modelos. Reglas que chocan → derivación.",
  jus:"¿Qué cambió? Definición abierta → «def.»; ⊢→⊨ corrección; ⊨→⊢ completitud."},
  RT={incons:"consist",nocompl:"compl",nomax:"compl",dosdist:"camino",compl:"compl",consist:"consist",consmax:"consmax",inc:"igu",igu:"igu",iff:"igu",vacio:"camino",sem:"camino",der:"camino",contra:"camino",corr:"camino",existe:"existe",falsa:"existe",unico:"camino",
   maxi:"prop",teo:"prop",cad:"prop",todo:"todo",cons:"cons",chain:"camino",leer:"leer",verif:"leer",casos:"casos",eq:"eq",cadeq:"eq"},
  RTC=c=>/\bcompleto\b/.test(c.t)&&["unico","todo"].includes(TP(c)[0])?"compl"/* 7/12 nota #185 */:/\bconsistente\b/.test(c.t)&&!/maximal/.test(c.t)&&TP(c)[0]=="existe"?"consist"/* nota #186 */:c.id[0]=="a"&&["todo","inc"].includes(TP(c)[0])&&/ = /.test(c.t)?"igu"/* solo enunciados teóricos tipo «X = Y» (no «v(p) = 1» de un ejercicio) *//* parece igualdad (Mod(∅) = todas, Γ = PROP): la regla del «=» es la que ayuda */:RT[TP(c)[0]],
  regla=(c,k)=>{if(HV[c.id+":"+k])return "Versito: «"+HV[c.id+":"+k]+"»";const pv=k===0&&patv(c)?patv(c)+" ":"";const vs=pv+(k===0||k===1?"Versito: «"+AMT[k===0&&ST0[c.id]||TP(c)[0]][1]+"» ":/^s\d$/.test(k)?"Versito: «"+AMT[SUB[c.id][+k[1]][0]][1]+"» ":"");if(/^A\d+$/.test(k)){const z=algS(c,k);return z.v?"Versito: «"+z.v+"»":""}if(/^x\d$/.test(k))return "Versito: «"+(XV[c.id]||"")+"»";const r=(HIP[c.id]&&k!="cam"&&k!="vf"?"Lo de partes anteriores es hipótesis: fijate si ya es lo que falta. ":"")+(/^s\d$/.test(k)?RG[RT[SUB[c.id][+k[1]][0]]]||"":HK[k]!=null?"":k=="cam"?RG.cam:k=="bus"?(EXQ(c)?"«¿Existe? Pruebo los típicos; si ninguno, absurdo.»":RG.vf):k=="vf"||k=="cx"||k=="jus"?RG[k]:RG[RTC(c)]||"");return vs?vs+(HIP[c.id]&&k!=="cam"?"Lo de partes anteriores es hipótesis: fijate si ya es lo que falta.":""):r};
 /* QUÉ ES CADA SÍMBOLO (6/12, nota #175: «no me queda claro qué es K; ¿un tipo de similaridad?»): si el enunciado usa un símbolo que no se define
    en la tarjeta, la definición va arriba, a la vista (pestaña) y en la explicación (Principal). */
 /* LETRA DEL EJERCICIO (7/12, notas #180 y #181: «no sé cuál es α ni β, no está esa info en la tarjeta»): en las partes de examen (e…) se muestran
    las definiciones de la letra (α, β, Γ, la estructura…), sacadas de LGRAW: las líneas de la letra que no son partes («a.», «b)», «1.»…). */
 const LETRA=c=>{const m=/^arranque: ([A-Z][a-z]+\d\d|[12]P\d\d) (\d)([a-e])?/.exec(c.t||"");if(!m||typeof LGRAW=="undefined")return"";
   const r=LGRAW.find(r=>r.G.startsWith(m[1]+" · Ej. "+m[2])&&r.L&&r.L.length>1);if(!r)return"";
   /* 7/12, nota #187: sin recorte de largo (se cortaba la Observación 2). Las partes del ejercicio NO van acá: lo que una parte anterior
      probó va como HIPÓTESIS (HIP), escrito como fórmula. */
   /* 8/12 (Luca: «¿lo de cuál vale lo agregaste vos o ya estaba en el examen?»): la línea de ESTA parte va completa, como en el examen */
   return r.L.slice(1).filter(x=>!/^\s*([a-e]|[ivx]+|\d)[\.\)]\s/.test(x)||(m[3]&&new RegExp("^\\s*"+m[3]+"[\\.\\)]\\s").test(x))).join(" ")};
 /* HIPÓTESIS DE CADA PARTE (7/12, Luca: «las tarjetas que son partes de un problema más grande hay que adaptarlas para específicamente lo que
    pide… lo que ya probé ahora tiene que ser hipótesis. Pensar las cosas como fórmulas e identificar cuál es la que falta»). Para las partes
    que usan otras, se escribe qué ya se tiene (como fórmula, con de qué parte sale) y el enunciado pasa a ser el OBJETIVO. Así, por
    repetición, se asocia «con esta hipótesis, busco esto». Sale de las soluciones oficiales (qué parte cita cada una). */
 const HIP={e2:["φ#φ para toda φ (parte a)"],
  e7:["hay M con M ⊨ α y M ⊭ β, o sea β ∉ Th(Mod(α)) (parte a)","hay M con M ⊨ α y M ⊨ β (parte b)"],
  e13:["v1(∆) = 1: v1 satisface a todo ∆ (parte b)"],
  e14:["∆ ∪ {p0} es completo (parte c)"],
  e19:["¬¬⊥ ⊢ ⊥ (la derivación de la parte b)"],
  e21:["M1, con un solo elemento, cumple M1 ⊨ α (parte a)"],
  e22:["α dice «a lo sumo 2 elementos» (parte a)","β dice «al menos 2 elementos distintos» (parte b)"],
  e24:["M1 ⊨ Γ (parte a)"],
  e26:["Cons(Γ) ⊆ Th({M1}) (parte b)","φ = (∀x)f(x) =′ x cumple φ ∉ Cons(Γ) (parte c)"],
  e27:["Cons(Γ) ⊆ Th({M1}) (parte b)","Cons(Γ) ≠ Th({M1}) (parte d)"],
  e36:["M1 ⊨ φ1 y M1 ⊨ φ2 (parte a)"],
  e57:["Γ = {⊥}, Γ′ = ∅ cumplen ∥Γ∥ ⊆ ∥Γ′∥ (contraejemplo de la parte a)"],
  e63:["φ = ⊥, ψ = ¬⊥ cumplen φ ⊨ ψ y ψ ⊭ φ (parte a)"]};
 /* 11/12 (Luca: «eliminar los que dependen de una parte anterior; debe ser más genérico»): fuera del repaso, del elegidor y de la meta las
    decisiones con hipótesis de otra parte (HIP) y las que salen por «ya lo tengo de una parte anterior» (SALC). */
 window.LGSOLOSAL=true;
 {const DEP=new Set(Object.keys(HIP).concat(Object.keys(SALC).filter(k=>SALC[k][0]=="anterior")));DEP.forEach(k=>window.LGARRFUERA&&LGARRFUERA.add(k));window.LGARRFUERA&&LGARRFUERA.add("e5")/* 14/12 nota #253: Feb26 4a como arranque es un caso específico que no enseña; fuera */;
  const T=new Set(LGARR.filter(c=>DEP.has(c.id)).map(c=>c.t)),f0=typeof LGFUERA=="function"?LGFUERA:null;if(f0)LGFUERA=c=>f0(c)||(!!c.arr&&[...T].some(t=>c.g.endsWith(" · "+t)))}

 /* ETAPAS EN FÓRMULAS PARA PARTES CON HIPÓTESIS (7/12, Luca sobre Jul26 4d: «sigo sin entender»; las etapas genéricas —tipo de enunciado y
    arranque de la tabla— no enseñaban la resolución, y ψ = p0 no aparecía en ninguna). En las partes que usan otras, las dos etapas son:
    ho = traducir el OBJETIVO a una fórmula (con el resultado del curso que lo traduce, y su porqué), y
    hf = comparar con lo que TENÉS (hipótesis) y decidir qué FALTA (muchas veces nada: la hipótesis ya es la fórmula).
    Formato: [pregunta, correcta, por qué, [distractor, por qué no], …]. */
 const HF={
 e14:[/* 10/12 nota #228 (Luca: «me está faltando un versito de maximalidad y consecuencias»): el teórico va explícito antes de elegir ψ */
  ["Cons(Γ) es consistente maximal cuando…","Γ es consistente y completo","Cons(Γ) siempre es teoría; deriva lo mismo que Γ, así que es completa si Γ lo es y consistente si Γ lo es. Teoría + consistente + completa = maximal.",["Γ es maximal","Alcanza con completo: {p0, p1, …} no es teoría y su Cons sí es maximal."],["Γ es consistente","Cons(∅) es consistente y no es maximal: falta completo."]],
  ["Tenés ∆ ∪ {p0} completo. ψ = …","p0","La parte c ya lo da.",["una ψ que deje una sola valuación","Eso es rehacer la parte c."],["¬p0","∆ ∪ {¬p0} no es lo que probaste."]]],
 e13:[null,/* 10/12 nota #221 (Luca: «notar que p0 es 1 para que sea modelo») */
  ["Para ser modelo de ∆ ∪ {p0}, v(p0) tiene que ser…","1","p0 está en el conjunto: el modelo la hace verdadera.",["0, como en v1","Entonces p0 sería falsa: no es modelo."],["cualquiera","p0 ∈ ∆ ∪ {p0} la fija en 1."]],
  ["Tenés v1(∆) = 1 y v(p0) = 1. La valuación es…","v1 pero con p0 = 1","En ∆ no aparece p0, así que sigue satisfaciendo ∆.",["v1","v1(p0) = 0."],["la que hace todo 1","Rompe ¬p1 ∈ ∆."]]],
 e7:[["Para que Cons(α) no sea maximal, busco…","hay σ ∉ Cons(α) con Cons(α) ∪ {σ} consistente","Def. maximal.",["Cons(α) inconsistente","Tiene modelos."],["hay σ y ¬σ en Cons(α)","Eso es inconsistente."]],
  ["Tenés a y b. σ = …","β","(a): β ∉ Cons(α). (b): con β sigue consistente.",["una sentencia nueva","a y b ya alcanzan."],["α","α ∈ Cons(α)."]]],
 e2:[/* 10/12 charla simulada (Luca: «esa es la charla que habríamos tenido»): abro #, intuyo que ψ es tautología, candidato, (a) */
  ["φ#ψ es v(φ) ≤ v(ψ) para toda v. Con φ tautología, v(ψ) vale…","1 siempre: ψ es tautología","v(φ) = 1 ≤ v(ψ) obliga v(ψ) = 1 en toda v. Una tautología nunca es contingencia: sospecho FALSA.",["0 o 1, depende de v","v(φ) = 1 y v(φ) ≤ v(ψ): no queda lugar para 0."],["0 siempre","v(ψ) tiene que ser ≥ 1."]],
  ["El contraejemplo tiene que cumplir…","φ tautología, φ#ψ y ψ no contingencia","Las hipótesis sí (φ tautología, φ#ψ), la conclusión no (ψ no contingencia).",["ψ contingencia","Eso es la conclusión: tiene que fallar."],["φ contingencia","La hipótesis pide φ tautología."]],
  ["Elijo φ y ψ:","φ = ψ = ¬⊥","¬⊥ es tautología, ¬⊥#¬⊥ por la parte a, y ¬⊥ no es contingencia.",["φ = ¬⊥, ψ = p0","No cumple φ#ψ: con v(p0) = 0 queda 1 ≤ 0. (Y ψ = p0 sería contingencia.)"],["φ = ψ = p0","φ tiene que ser tautología; p0 no lo es."]]],
 e19:[["∆3 no maximal: alcanza con…","∆3 ⊢ ⊥","Maximal pide consistente.",["∆3 ⊬ ⊥","Eso es consistente."],["Γ3 ⊢ ⊥","Γ3 es consistente."]],
  ["Tenés ¬¬⊥ ⊢ ⊥ (b). Falta…","¬¬⊥ ∈ ∆3","¬⊥ ∈ Γ3 (maximal tiene los teoremas).",["⊥ ∈ Γ3","Γ3 es consistente."],["otra derivación","Es la de b."]]],
 e21:[["Mb ⊨ α y Mb ⊭ β ⇔ …","un solo elemento","α: a lo sumo 2; no β: no hay 2 distintos.",["2 elementos","Vale β."],["3 elementos","Falla α."]],
  ["Tenés M1 (a). Mb = …","M1","Tiene un solo elemento.",["otra estructura","M1 ya sirve."],["una de 2 elementos","Vale β."]]],
 e22:[["Mc ⊨ φ y ⊭ φ ⇔ …","φ vale en Mc y falla en otra","⊭ φ: no es válida.",["φ falla en Mc","Tiene que valer."],["φ válida","Es lo contrario."]],
  ["Tenés α y β (a, b). φ = …","¬α","Pisadita: α = «a lo sumo 2» ⇒ ¬α = «al menos 3». Mc tiene 3: vale; M1 tiene 1: falla.",["α","Falla en Mc."],["¬β","Falla en Mc."]]],
 e24:[null,
  ["Sea φ con Γ ⊢ φ. Tenés M1 ⊨ Γ (a). Para llegar a M1 ⊨ φ, uso…","corrección","Γ ⊢ φ ⇒ Γ ⊨ φ, y M1 es modelo de Γ.",["completitud","Va de ⊨ a ⊢."],["verificar φ a mano","φ es cualquiera."]]],
 e26:[0,["La ida la tenés (b). Para la vuelta, primero miro…","si una parte anterior ya dio algo fuera de Cons(Γ)","La parte c: φ ∉ Cons(Γ).",["pruebo Th({M1}) ⊆ Cons(Γ) con completitud","Antes de probar, mirá lo que ya tenés."],["busco un resultado del curso","Primero las partes anteriores."]],
  ["¿φ = (∀x)f(x) =′ x está en Th({M1})?","sí: f es la identidad en M1","φ ∈ Th({M1}) y φ ∉ Cons(Γ): la vuelta falla.",["no: φ no vale en M1","En M1, F = id: f(x) = x vale."],["no se puede saber","Se verifica en M1 directamente."]]],
 e27:[["Para que Cons(Γ) no sea maximal, busco…","un consistente lo contiene estrictamente","Def. maximal.",["Cons(Γ) inconsistente","Tiene modelo."],["Cons(Γ) ⊆ Th({M1})","Falta estricto y consistente."]],
  ["Tenés Cons(Γ) ⊊ Th({M1}) (b y d). Para que Th({M1}) sirva de testigo, falta…","Th({M1}) consistente","Tiene el modelo M1.",["otra sentencia","b y d ya dan estricto."],["Th({M1}) ⊆ Cons(Γ)","Es falso (d)."]]],
 e38:[0,["Ves Cons(…) = Th(…). ¿Qué resultado los conecta?","Cons(Γ) = Th(Mod(Γ))","Versito: «Cons y Th juntos: Cons(Γ) = Th(Mod(Γ)).»",["completitud sola","Da ⊨ ⇒ ⊢, no la igualdad de conjuntos."],["las dos inclusiones a mano","Sirve, pero el resultado lo da directo."]],
  ["Como Cons({α}) = Th(Mod(α)), alcanza con probar…","Mod(α) = K","Si Mod(α) = K, Th(Mod(α)) = Th(K): listo. Es la clave de la prueba.",["Cons({α}) ⊆ Th(K)","Es solo una inclusión: se pide la igualdad."],["α ∈ Th(K)","No alcanza: da una sentencia, no los dos conjuntos."]],
  ["Para Mod(α) = K, leo α = (∀x)(∀y)(∀z)(x =′ y ∨ y =′ z ∨ x =′ z)…","a lo sumo 2 elementos","«Para todo trío, dos iguales» = «no hay tres distintos» = «a lo sumo 2».",["exactamente 2 elementos","No obliga a tener 2: uno solo también cumple."],["al menos 2 elementos","Al revés: limita, no exige."]]],
 e72:[0,["Para φ2 ⊭ φ3 busco una v con…","v(φ2) = 1 y v(φ3) = 0","Def. ⊨: un modelo de φ2 donde φ3 falla.",["v(φ2) = 0","Tiene que ser modelo de φ2."],["v(φ3) = 1","φ3 tiene que fallar."]],
  ["φ3 = ¬p ∧ (¬q ∨ r) se cae fácil con…","v(p) = 1","¬p da 0 y el ∧ cae; con p = 1, φ2 = (1 ↔ 1) = 1.",["v(p) = 0","Entonces ¬p = 1 y hay que mirar el resto."],["v(q) = 0","¬q ∨ r da 1: φ3 no cae por ahí."]]],
 e36:[["M1 es la única ⇔ …","toda M que modele Γ es M1","Unicidad: tomo una cualquiera y fuerzo cada pieza.",["M1 ⊨ Γ","Eso es la parte a."],["otro universo","Está fijo."]],
  ["M cualquiera ⊨ Γ. Primero fuerzo F: con P(a, a) (φ1) y ¬P(a, F(a)) (φ2)…","F(a) ≠ a: F intercambia ◦ y •","Si F(a) = a, φ2 pediría ¬P(a, a), y φ1 da P(a, a): choca.",["F es la identidad","Choca: φ1 da P(a, a) y φ2 pide ¬P(a, F(a))."],["F puede ser cualquiera","φ2 la restringe."]],
  ["Con F el intercambio, P queda…","solo la diagonal: (◦, ◦) y (•, •)","φ1 pone la diagonal; ¬P(a, F(a)) saca los cruzados. Es M1.",["todos los pares","Rompe ¬P(a, F(a))."],["vacío","Rompe φ1: P(a, a)."]]],
 e57:[["Un contraejemplo sería…","Γ′ consistente y Γ inconsistente, con ∥Γ∥ ⊆ ∥Γ′∥","Contraejemplo.",["Γ′ inconsistente","Tiene que ser consistente."],["Γ consistente","Tiene que fallar."]],
  ["Tenés el par de a. Sirve…","Γ = {⊥}, Γ′ = ∅","∅ tiene modelos; {⊥} no.",["otro par","El de a sirve."],["Γ = ∅, Γ′ = {⊥}","No cumple ∥Γ∥ ⊆ ∥Γ′∥."]]],
 e63:[["Un contraejemplo sería…","φ ⊨ ψ y ¬φ ⊭ ¬ψ","Contraejemplo.",["φ ⊭ ψ","La hipótesis pide φ ⊨ ψ."],["¬φ ⊨ ¬ψ","Eso dice que la afirmación vale."]],
  ["Tenés φ = ⊥, ψ = ¬⊥ (a). Sirve…","el mismo par","¬⊥ ⊭ ¬¬⊥.",["otro par","El de a sirve."],["φ = ¬⊥, ψ = ⊥","No cumple φ ⊨ ψ."]]]};

 const GLO=[[/\bK′?\b|Th\(K/,"K (y K′): una CLASE de estructuras, o sea un conjunto de estructuras, todas del mismo tipo de similaridad. No es un tipo de similaridad. Th(K) = las sentencias verdaderas en TODAS las estructuras de K."],
  [/∥/,"∥Γ∥: el conjunto de los modelos de Γ (lo mismo que Mod(Γ))."]],
  glo=t=>GLO.filter(([r])=>r.test(t)).map(([,d])=>d).join(" ");
 SWC.forEach(x=>{if(!x.arr)return;{const z=LGARR.find(z=>x.g.endsWith(" · "+z.t)),l=z&&LETRA(z);if(l&&!(x.ex||"").includes("Letra:"))x.ex="Letra: "+l+" "+(x.ex||"")}{const g=glo(x.g);if(g&&!(x.ex||"").includes(g))x.ex="Qué es cada símbolo: "+g+" "+(x.ex||"")}const c=LGARR.find(z=>x.g.endsWith(" · "+z.t));if(!c)return;const r=c.jus?RG.jus:RG[RTC(c)];if(r&&!(x.ex||"").includes("Regla para recordar"))x.ex=(x.ex||"")+" · Regla para recordar: "+r});
 function nueva(c){c=c||by(A.cola[0]);const E=c.jus?["jus"]:/* decisión dentro de un ejercicio: una sola pregunta */(c.vf?["vf"]:[]).concat(c.vf=="FALSA"&&TP(c)[0]=="falsa"?(AMX[c.id]?["cx"]:[1]):AMX[c.id]?[0,"cx"]:[0,1]);/* con ejemplo típico, la etapa «¿cuál ejemplo?» reemplaza a «¿cómo se empieza?» (el arranque ES elegir el ejemplo) *//* si ya dijiste FALSA y el tipo es «afirmación falsa», preguntar el tipo sería regalarlo */if(SUB[c.id]&&!c.jus){const ss=SUB[c.id].map((_,i)=>"s"+i),p=E.indexOf("cx")>=0?E.indexOf("cx"):E.indexOf(1);p>=0?E.splice(p,0,...ss):E.push(...ss)}/* 8/12 (nota #207): la traducción va antes del arranque o del ejemplo *//* 7/12 (Luca): primero se TRADUCEN las condiciones (completo ⇔ una valuación, consistente ⇔ modelo) y recién después se elige el ejemplo */if(HF[c.id]&&!c.jus){E.length=0;if(c.vf)E.push("vf");E.push(HF[c.id][0]===0?0:HF[c.id][0]?"ho":1,"hf");if(HF[c.id][2])E.push("hg");if(HF[c.id][3])E.push("hh");if(!c.vf&&E[0]!==0&&TP(c)[0]!="falsa")E.unshift(0)}else if(AMC[c.id]){const p=E.indexOf(0)>=0?E.indexOf(0)+1:E.indexOf("vf")+1;E.splice(p,0,"cam")}/* 7/12 (Luca: «la idea era AGREGAR una decisión»): el camino va DESPUÉS de qué hay que mostrar y antes del arranque; no reemplaza ninguna etapa *//* 7/12 17:51 (Luca: «decidir si es verdadera o falsa antes de razonar no es el orden lógico; primero tenía que buscar si había un contraejemplo»): las V/F arrancan con «busco un contraejemplo típico»; si es FALSA, el veredicto va DESPUÉS de encontrarlo; si es VERDADERA, va después de buscar. */if(c.vf&&!c.jus){const R=E.filter(x=>x!="vf"&&!(c.vf=="FALSA"&&x===1&&TP(c)[0]=="falsa"));E.length=0;/* 7/12 (nota #195): un «¿existe…?» con respuesta no se prueba por absurdo: no lleva la etapa «antes de probar, busco qué la rompe» */const NB=TP(c)[0]=="vacio"||(/¿Existe/.test(c.t)&&c.vf=="FALSA")/* nota #197 */;/* 7/12 20:02 (Luca: «lo primero siempre es identificar el tipo de ejercicio; luego seguir las decisiones importantes en orden») */const T0=R.includes(0)||!!ST0[c.id],SS=R.filter(x=>typeof x=="string"&&/^s\d$/.test(x)),R2=R.filter(x=>x!==0&&!SS.includes(x));if(T0)E.push(0);E.push(...SS)/* 8/12 (nota #208): las traducciones de las condiciones van justo después del tipo, antes de buscar ejemplos */;if(!NB)E.push("bus");if(c.vf=="FALSA")E.push(...R2,"vf");else E.push("vf",...R2)}if(XTRA[c.id]&&!c.jus){const xs=XTRA[c.id].map((_,i)=>"x"+i),pv=E.indexOf("vf");c.vf=="FALSA"&&pv>=0?E.splice(pv,0,...xs):E.push(...xs)}if(ALG[c.id]&&!c.jus){E.length=0;E.push(...algE(c))}
 if(/^a\d/.test(c.id)&&!c.jus&&E.length>1){const i=E.indexOf(0);if(i>=0)E.splice(i,1)}/* 10/12: en las tarjetas de teoría (a…) el enunciado nombra el tipo: la pregunta del tipo se contestaba copiando */
 {const XPRE=["e3","e4"];if(XPRE.includes(c.id)){const xs=E.filter(k=>/^x\d$/.test(k));for(const x of xs)E.splice(E.indexOf(x),1);const i=E.indexOf("cx");E.splice(i>=0?i:E.length,0,...xs)}}/* el razonamiento va antes del ejemplo */
 if(SALC[c.id]&&!c.jus){E.unshift("sal");if(CAND[c.id])E.splice(1,0,"cand");{const i=E.indexOf("vf");if(i>=0){E.splice(i,1);E.push("vf")}}{const own=E.filter(k=>/^(A\d+|ho|hf|hg|hh|s\d|x\d)$/.test(k));own.slice(1).forEach(k=>{if(!MPON||/^A/.test(k)||!MP[c.id+":"+k])return;const i=E.indexOf(k);E.splice(i,0,"M"+k,"P"+k)})}/* 10/12: miro/pienso también en las etapas viejas (HF, SUB, XTRA), desde el segundo paso propio */{const d=SALDROP[c.id]||[];for(let i=E.length-1;i>=0;i--)if(d.includes(E[i]))E.splice(i,1)}{const m=E.find(k=>/^[AMP]\d+$/.test(k));if(m&&m[0]=="M"){const n=m.slice(1);E.splice(E.indexOf(m),1);E.splice(E.indexOf("P"+n),1)}}/* 10/12 (Luca): la salida ya decide el miro y el pienso del primer paso *//* 10/12 nota #222 (Luca: «estar en la tarjeta 2 decidiendo si es verdadera parece obsoleto»): el veredicto va siempre al final */for(const z of [0,1,"bus","cam"]){const i=E.indexOf(z);if(i>=0)E.splice(i,1)}}
 /* 11/12 (Luca: «los MO tienen que ser sencillos y sin mucho texto, para hacer muchos; los ejercicios los hago en papel; esto es para
    automatizar, reconocer el patrón y saber por dónde se hace»): una decisión de examen se juega SOLO con «¿Por dónde sale?». */
 if(window.LGSOLOSAL&&SALC[c.id]&&!c.jus){E.length=0;E.push("sal")}
 if(window.LGSOLOSAL&&MAPT[c.id]&&!c.jus){E.length=0;E.push("qc","qw")}/* 11/12: el árbol reemplaza a la salida plana */
 Q={c,E,i:0,k:E[0],o:opts(c,E[0]),sel:null,bien:true,t0:Date.now()};window.AMQ=Q}
 /* 6/12 (Luca: «cuando se da la respuesta, que se resalte en la tabla de arranques»): la tabla sale de AMT (los mismos tipos que las opciones); al
    responder se abre y se pinta la fila del tipo correcto (verde) y, si te equivocaste, la del que elegiste (rojo). */
 const TABLA=()=>{const ok=Q&&Q.sel!=null&&!["sal","qc","qw","cand","vf","cx","jus","cam"].includes(Q.k)?TP(Q.c)[0]:null,bad=Q&&Q.sel!=null&&!["sal","cand","vf","cx","jus","cam"].includes(Q.k)&&!Q.o[Q.sel].ok?Q.o[Q.sel].tp:null;
  return Object.entries(AMT).map(([k,[a,b]])=>`<tr style="${k==ok?"background:var(--okbg);font-weight:600":k==bad?"background:var(--badbg)":""}"><td style="padding:3px 6px">${esc(a)}</td><td style="padding:3px 6px">${esc(b)}</td></tr>`).join("")};
 function draw(){if(MR&&(!PM||PMR))return mrDraw();if(!PM&&!Q&&!A.cola.length){V.innerHTML=`<div class="card"><b>🧭 Decisiones</b><p>✓ No te queda nada pendiente para hoy: cada tarjeta vuelve cuando le toca el repaso.</p><button class="btn" data-am="mr" style="margin-bottom:8px;width:100%">⚡ Métodos rápidos: tipo → método</button><button class="btn pri big" data-am="todo">Seguir practicando igual</button></div>`;return}if(!Q)nueva();window.AMCUR=Q.c;/* noteCur (nucleo.js) y el botón 📋 */const c=Q.c,st=A.st[c.id]||[0,0],h=A.hoy;
  const bt=Q.o.map((o,i)=>{let cl="btn opt";if(Q.sel!=null){if(o.ok)cl+=" ok";else if(i==Q.sel)cl+=" no"}/* 11/12 (Luca: «usá los mismos colores que en el documento»): en el árbol, ✓ verde y ✗ rojo; en «¿qué te piden?», el color de la zona del
     mapa del doc (azul: conjuntos de fórmulas; naranja: consecuencia y modelos; verde agua: forma del enunciado). */
   const TCOL={max:"#2563eb",comp:"#2563eb",cons:"#2563eb",teo:"#2563eb",conseq:"#ea580c",taut:"#ea580c",inc:"#0d9488",estr:"#0d9488"},
    sty=Q.k=="qw"?(/^✓/.test(o.t)?"color:#15803d;":/^✗/.test(o.t)?"color:#dc2626;":""):Q.k=="qc"?(()=>{const z=TREE.find(z=>z[1]==o.t);return z?`border-left:6px solid ${TCOL[z[0]]};`:""})():"";
   return`<button class="${cl}" data-am="o" data-v="${i}" style="${sty}">${esc(o.t)}</button>`}).join("");
  let fb="";if(Q.sel!=null){const s=Q.o[Q.sel],g=Q.o.find(o=>o.ok);fb=`<div class="card" style="margin-top:8px"><b>${s.ok?"✓ Bien.":"✗ No."}</b> ${s.ok?"":esc(s.r)+"<br>"}<b>Va:</b> ${esc(g.t.replace(/[.»]$/,m=>m=="»"?m:""))}. ${esc(g.r)}${regla(Q.c,Q.k)?`<div style="margin-top:6px;padding:6px 8px;border-left:3px solid var(--acc,#888);font-size:14px">📌 <b>Regla para recordar:</b> ${esc(regla(Q.c,Q.k))}</div>`:""}</div><button class="btn" data-am="pin" style="margin-top:8px;width:100%">${(A.pin||{})[Q.c.id]?"📌 Marcada: vuelve en los próximos días":"📌 Repasar esto en los próximos días"}</button><button class="btn" data-am="fijadas" style="margin-top:6px;width:100%">📌 Ver fijadas</button><button class="btn pri big" data-am="sig" style="margin-top:8px">${Q.i<Q.E.length-1?(Q.E[Q.i+1]=="vf"?"Siguiente: ¿verdadera o falsa?":/^([AMP]\d+|[MP](ho|hf|hg|hh|s\d|x\d))$/.test(Q.E[Q.i+1])?"Siguiente":/^x\d$/.test(Q.E[Q.i+1])?"Siguiente: el paso que sigue":/^s\d$/.test(Q.E[Q.i+1])?"Siguiente: "+SUB[Q.c.id][+Q.E[Q.i+1][1]][1].replace(/, (empiezo|busco)…$/,""):Q.E[Q.i+1]=="ho"?"Siguiente: el objetivo en fórmula":Q.E[Q.i+1]=="hf"||Q.E[Q.i+1]=="hg"||Q.E[Q.i+1]=="hh"?"Siguiente: qué falta":Q.E[Q.i+1]=="cam"||Q.E[Q.i+1]=="qw"?"Siguiente: por dónde":Q.E[Q.i+1]==0?"Siguiente: qué tipo es":Q.E[Q.i+1]=="cx"?"Siguiente: qué ejemplo":"Siguiente: cómo empezás"):"Otra tarjeta"}</button>`}
  V.innerHTML=(PM&&typeof mtBar=="function"?`<div class="card">${mtBar()}</div>`/* 7/12 (Luca: «ya no se ve la meta»): la barra de la meta va en Principal para cualquier tipo de tarjeta */:"")+(PM?`<div class="card"><b>🧭 Decisión</b> <span class="mut">· ${(()=>{const w=swOf(c);return w&&mtFinC(w)?"repaso espaciado: no suma a la meta (ya la terminaste)":"nueva: suma 1 a la meta"})()}</span></div>`:"")+`<div class="card"${PM?' style="display:none"':""}><div class="row between"><b>🧭 Decisiones</b><span class="mut">hoy ${h[1]}/${h[2]} bien · esta tarjeta ${st[0]}/${st[1]}</span></div><button class="btn" data-am="mr" style="margin-top:6px;width:100%">⚡ Métodos rápidos: tipo → método</button>
   <p class="mut" style="margin:6px 0 0;font-size:13px">Todas las decisiones clave: veredicto, tipo de enunciado, por dónde empezar, qué ejemplo elegir y qué justifica cada paso. En Principal salen como fichas, en la tanda del día.</p></div>
   <div class="card"><div class="lbl">${c.jus&&/^t\d/.test(c.id)?"🧠 Pisadita teórica":c.jus?"Decisión dentro de un ejercicio":"Hay que probar"}</div>${(()=>{const rx=Q.sel!=null?datoRx(c,Q.k):null,en=c.jus?c.p.replace(/^Ejercicio: /,""):c.t.replace(/^arranque: /,""),le=LETRA(c),hp=HIP[c.id]||[];
    if(rx&&!new RegExp(rx.source).test(en+" "+le+" "+hp.join(" ")))console.warn("⚠ dato no encontrado en la tarjeta",c.id,Q.k);/* control: tarjeta incompleta */
    return (hp.length?`<div style="margin:4px 0;padding:6px 8px;border-left:4px solid #16a34a;background:rgba(22,163,74,.08)">🧷 <b>Tenés (hipótesis, ya probado):</b><ul style="margin:2px 0 0 18px;padding:0">${hp.map(h=>`<li>${marca(h,rx)}</li>`).join("")}</ul></div><div class="lbl" style="margin-top:6px">🎯 Objetivo (lo que falta)</div>`:"")+`<h2 style="margin:4px 0">${marca(en,rx)}</h2>`+(le?(hp.length?`<details style="margin:4px 0;font-size:14px"><summary>📄 Datos de la letra</summary>${marca(le,rx)}</details>`:`<p style="margin:4px 0;font-size:14px;padding:6px 8px;border:1px solid var(--line,#ccc);border-radius:6px">📄 <b>Letra:</b> ${marca(le,rx)}</p>`):"")})()}${!/^t\d/.test(c.id)&&glo(c.t)?`<p class="mut" style="margin:2px 0;font-size:13px">📖 ${esc(glo(c.t))}</p>`:""}
   ${AVISO[c.id]?`<p style="margin:4px 0;font-weight:600">⚠ ${esc(AVISO[c.id])}</p>`:""}${c.vf&&Q.E.indexOf("vf")>=0&&Q.E.indexOf("vf")<Q.i?`<p style="margin:4px 0"><span class="mut">Veredicto:</span> ${esc(c.vf)}</p>`:""}
   ${Q.k==1?`<p style="margin:4px 0"><span class="mut">Hay que mostrar:</span> ${esc(sl(c,0)[0])}</p>`:""}
   ${(()=>{const suf=/^P/.test(Q.k)||/^A\d+$/.test(Q.k)?Q.k.slice(1):Q.k,z=!/^M/.test(Q.k)&&Q.E.includes("M"+suf)?MP[c.id+":"+suf]:null;return z?`<div style="margin-top:8px;font-size:14px;line-height:1.5"><div>👀 <b>Miro:</b> ${esc(z[0])}</div>${/^P/.test(Q.k)?"":`<div>💭 <b>Pienso:</b> ${esc(z[1])}</div>`}</div>`:""})()}<div class="lbl" style="margin-top:8px">${Q.i+1}/${Q.E.length} · ${!/^[AMP]/.test(Q.k)&&Q.E.includes("M"+Q.k)?"✍️ Escribo: ":""}${Q.k=="qc"?"🌳 ¿Qué te piden?":Q.k=="qw"?"🚪 ¿Por dónde? ("+TREE.find(z=>z[0]==MAPT[c.id][0])[1]+")":Q.k=="sal"?"🚪 ¿Por dónde sale? (Ej. "+salEj(c)+")":Q.k=="cand"?esc(CAND[c.id].q):/^M(\d+|ho|hf|hg|hh|s\d|x\d)$/.test(Q.k)?"👀 ¿Qué miro?":/^P(\d+|ho|hf|hg|hh|s\d|x\d)$/.test(Q.k)?"💭 ¿En qué pienso?":/^A\d+$/.test(Q.k)&&Q.E.includes("M"+Q.k.slice(1))?"✍️ Escribo: "+esc(algS(c,Q.k).q):Q.k=="jus"?"Elegí":Q.k=="cam"?"¿Qué camino conviene acá: modelos o derivaciones?":Q.k=="bus"?"Antes de probar, ¿qué hacés?":Q.k=="vf"?"¿Verdadera o falsa?":/^A\d+$/.test(Q.k)?esc(algS(c,Q.k).q):/^x\d$/.test(Q.k)?esc(XTRA[c.id][+Q.k[1]][0]):HK[Q.k]!=null?esc(HF[c.id][HK[Q.k]][0]):/^s\d$/.test(Q.k)?esc(SUB[c.id][+Q.k[1]][1]):Q.k=="cx"?"¿Qué ejemplo típico elegís?":Q.k==0?"¿Qué tipo de enunciado es? (qué hay que mostrar)":"¿Cómo se empieza?"}</div>${bt}${fb}${typeof cardNote=="function"?cardNote():""}</div>
   <details class="card"${Q.sel!=null?" open":""}><summary>Tabla de arranques por tipo</summary><table style="width:100%;font-size:13px;border-collapse:collapse">${TABLA()}</table></details>`}
 function elegir(i){if(Q.sel!=null)return;Q.sel=i;const ok=!!Q.o[i].ok;if(typeof logA=="function"){const g=Q.o.find(o=>o.ok);logA("ar","lg",(Q.c.t||Q.c.id).replace(/^decisión: /,"")+" · "+Q.k,ok,{q:(Q.c.p||"").replace(/^(Ejercicio|Definición|Anotación): /,""),a:g?g.t:"",p:Q.o[i].t})}/* 12/12: también las MO de teoría al registro */if(!ok)Q.bien=false;draw()}
 function sig(){if(Q.i<Q.E.length-1){Q.i++;Q.k=Q.E[Q.i];Q.o=opts(Q.c,Q.k);Q.sel=null;draw();return}
  const c=Q.c,st=A.st[c.id]=A.st[c.id]||[0,0];st[1]++;A.hoy[2]++;if(Q.bien){st[0]++;A.hoy[1]++}{const u=A.ult||(A.ult={});if(A.pin&&A.pin[c.id]){if(!Q.bien)A.pin[c.id]=PIND;else if(u[c.id]!=TD()&&!--A.pin[c.id])delete A.pin[c.id]}u[c.id]=TD()}/* marcada: un día menos (una vez por día) */if(!Q.bien)(A.fl||(A.fl={}))[c.id]=TD();if(/^(df|cm|an)\d/.test(c.id)){const K=A.dfk||(A.dfk={});K[c.id]=Q.bien?Math.min(4,(K[c.id]||0)+1):0}/* definiciones: nivel de repetición espaciada (amRepaso) */
  /* 6/12 (Luca: «¿calculás tiempo con el múltiple opción?»): tiempo por tarjeta, de que aparece a que se pasa a la siguiente; tope de 3 min por
     tarjeta para no contar pausas. A.dias[fecha] = [tarjetas, bien, segundos] (lo leen diagnostico.py y el análisis de progreso). */
  {const sec=Math.min(180,Math.round((Date.now()-(Q.t0||Date.now()))/1000)),D=A.dias||(A.dias={}),d=D[TD()]||(D[TD()]=[0,0,0]);d[0]++;if(Q.bien)d[1]++;d[2]+=sec}
  /* 6/12: responder las dos preguntas TERMINA la tarjeta para la meta (con o sin errores, como en Principal): misma marca S2.cf y fecha en S2.mt.fd */
  /* 7/12 (Luca: «deben sumar solo cuando hago todos sus pasos bien; si no, vuelven en un rato con repetición espaciada»): la tarjeta queda
     TERMINADA (meta) solo si todas sus etapas salieron bien. Si no: repetición espaciada a 0 y vuelve en la misma sesión (AMRET en Principal,
     3 lugares después en la pestaña). */
  /* 12/12: en Principal, una fallada vuelve a las 3 tarjetas y, para salir del día, necesita 2 aciertos seguidos (el segundo a las 10) */
  if(PM){const R=A.rf&&A.rf.t==TD()?A.rf:(A.rf={t:TD(),n:{},c:{}}),w=swOf(c),RC=R.c=R.c||{};RC[c.id]=(RC[c.id]||0)+1;if(RC[c.id]>4){delete R.n[c.id];SPACK.forEach((z,i)=>{if(z===w)SPACK.splice(i,1)})}/* tope: 4 repeticiones por día */else if(!Q.bien)R.n[c.id]=2;else if(R.n[c.id]>0&&--R.n[c.id]>0&&w){if(SPACK.length)SPACK.splice(Math.min(9,SPACK.length),0,w);else(window.AMRET=window.AMRET||[]).push(w.id)}else delete R.n[c.id]}
  if(!Q.bien&&PM&&!(A.rf&&A.rf.c&&A.rf.c[c.id]>4)){const w=swOf(c);if(w){if(SPACK.length)SPACK.splice(Math.min(3,SPACK.length),0,w);else(window.AMRET=window.AMRET||[]).push(w.id)}
   /* 7/12 (Luca: «me parece una buena idea para que pongas en Principal»): si fallás la decisión de una parte de examen, la tarjeta de
      ejercicio (fichas) de esa misma parte sale ENSEGUIDA, para practicar justo donde está el hueco. */
   /* 7/12 16:44 (Luca: «lo dejamos para luego del miércoles»): apagado hasta el 10/12 */
  }
  /* 10/12 (Luca: «lo de hacer el ejercicio de fichas que sea luego de hacer correctamente un múltiple opción, no luego de un error»): si la
     decisión de una parte de examen salió BIEN, enseguida sale la tarjeta de fichas de esa misma parte, para escribir lo que se acaba de decidir. */
  if(Q.bien&&PM&&!SINFICHAS(c)&&!window.LGSINFICHAS){const fx=fichasDe(c);if(fx.length){fx.forEach(z=>(window.AMFICS=window.AMFICS||new Set()).add(z.id));/* nucleo.js: no siguen con el resto del paquete */if(SPACK.length)SPACK.splice(0,0,...fx.filter(z=>!SPACK.includes(z)));else window.AMFIC=fx.map(z=>z.id)}}
  {const sw=Q.bien&&SWC.find(x=>x.arr&&x.g.endsWith(" · "+c.t));if(sw&&!(S2.cf||{})[sw.id]){(S2.cf=S2.cf||{})[sw.id]=1;const M=S2.mt||(S2.mt={rd:{}}),FD=M.fd||(M.fd={});if(!FD[sw.id])FD[sw.id]=TD();SV2();mtHoy()}}
  {const w=swOf(c);if(w){krRec(w,Q.bien);if(Q.bien)(S2.kok=S2.kok||{})[w.id]=1;SV2()}}/* repetición espaciada compartida con Principal */
  if(window.AMNEXT&&TAB==12){const ok=!!Q.bien;Q=null;sv();window.AMNEXT(ok);return}/* 14/12: pestaña Dudas (dudas.js) */
  if(PM){PM=false;Q=null;sv();swNew();return}/* en Principal: sigue la tanda o el ejercicio que toque */
  A.cola.shift();if(!Q.bien)A.cola.splice(Math.min(3,A.cola.length),0,c.id);sv();Q=null;draw()}
 /* ⚡ MÉTODOS RÁPIDOS (11/12, Luca: «hay ejercicios de múltiple opción con demasiado texto; lo que quiero es repasar rápidamente qué
    metodología se usa en cada tipo de ejercicio»; eligió «tipo → método puro»). 11/12 22:54 (Luca: «aplicá el árbol del doc como está en el MO»):
    la tarjeta y sus opciones salen TAL CUAL del árbol TREE (copia del doc «Repaso de dudas»):
    - Una tarjeta por camino del árbol que tiene «condición → método». Se muestra el concepto, ✓ probar / ✗ refutar y la condición.
    - Opciones: TODOS los caminos de ese concepto, en el orden del árbol, con su ✓/✗ y solo la parte del método (lo que va después de «→»;
      los caminos sin «→» van enteros). Sin mezclar ni traer caminos de otros conceptos.
    - Al responder: ✓/✗ y el camino completo «condición → método».
    - Cola sin fechas: bien → al final; mal → 3 lugares más adelante (Luca prefiere no repetir enseguida). Estado en localStorage «mr1»
      ({cola, st: {id: [bien, intentos]}}), sincronizado (KEYS de sync.js). No toca la meta ni la repetición espaciada de Principal. */
 let MR=false,MQ=null,PMR=null,MQ_t0=0;const MKEY="mr1";let MA=null;
 const MRALL=[];TREE.forEach(([ck,cn,W])=>W.forEach(([wk,sy,wt])=>{if(wk=="sant")return;const k=wt.indexOf(" → ");MRALL.push({id:ck+"/"+wk,ck,cn,sy,wt,cond:k<0?null:wt.slice(0,k),met:k<0?wt:wt.slice(k+3)})}));
 /* 11/12 23:09 (Luca: «✓ Existe una → ¿? no se entiende; tiene que ser un ejemplo genérico»): cada camino tiene un ENUNCIADO GENÉRICO
    de ejemplo (MRX[id] = [ejemplo, otros caminos del mismo concepto que también sirven: se aceptan, no se marcan mal]). La tarjeta muestra
    el concepto y el ejemplo; las opciones son las líneas del árbol de ese concepto, enteras y en su orden.
    11/12 23:31 (Luca, sobre «Γ consistente maximal. ¿Γ es teoría?»: «así es trivial; la gracia es al revés: el método se usaría probando que
    es maximal para decir que es teoría»). REGLA de los ejemplos: el enunciado NUNCA dice la condición del camino; da una situación donde hay que
    DARSE CUENTA de que la condición vale (ej. Γ = {φ | v(φ) = 1} ⇒ es maximal ⇒ teoría). Tampoco pistas tipo «(sale derivando)». */
 const MRX={"max/mv": ["Γ = {φ | v(φ) = 1}, con v una valuación. ¿Γ es consistente maximal?", ["mdef"]], "max/mth": ["M una estructura. ¿Th({M}) es consistente maximal?", []], "max/mcons": ["Δ = {p0, p1, p2, …}. ¿Cons(Δ) es consistente maximal?", []], "max/mteo": ["K = las estructuras de 1 elemento, tipo con un solo predicado P, y P vacío. ¿Th(K) es maximal?", ["mth"]], "max/mdef": ["Γ consistente y, para toda φ, φ ∈ Γ o ¬φ ∈ Γ. ¿Γ es maximal?", []], "max/mcont": ["v una valuación; Γ consistente y Γ ⊇ {φ | v(φ) = 1}. ¿Γ es maximal?", []], "max/minc": ["Γ = {p0, p0 → p1, ¬p1}. ¿Γ es consistente maximal?", []], "max/mdentro": ["p5 ∉ Γ y Γ ∪ {p5} es consistente. ¿Γ es maximal?", []], "max/msigma": ["K = las estructuras de 2 elementos. ¿Th(K) es maximal?", []], "max/mnoteo": ["Γ = {p0, p1, p2, …} (todas las letras). ¿Es maximal?", []], "max/msup": ["¿Existe Γ maximal con Γ ⊢ p0 y Γ ⊢ ¬p0?", ["minc"]], "comp/cv": ["Γ = {p0, p1, p2, …}. ¿Γ es completo?", []], "comp/cmax": ["Γ = {φ | v(φ) = 1}, con v una valuación. ¿Γ es completo?", ["cv"]], "comp/cth": ["M una estructura. ¿Th({M}) es completo?", ["cmax"]], "comp/cdef": ["Γ completo, Γ ⊆ Δ y Δ consistente. ¿Δ es completo?", []], "comp/cej": ["¿Existe un Γ completo que no sea teoría?", ["cv"]], "comp/c2m": ["Γ = {p0}. ¿Γ es completo?", []], "comp/cinc": ["Γ = {p0, ¬p0}. ¿Γ es completo?", []], "cons/kmod": ["Γ = {p0 → p1, ¬p1}. ¿Γ es consistente?", []], "cons/kdentro": ["Δ consistente. ¿Δ ∩ Γ es consistente?", []], "cons/kmas": ["Γ ⊬ p0. ¿Γ ∪ {¬p0} es consistente?", []], "cons/kej": ["¿Existe un Γ consistente con Γ ⊬ p0 y Γ ⊬ ¬p0?", ["kmod"]], "cons/kbot": ["Γ = {(∀x)P(x), ¬P(c)}. ¿Γ es consistente?", ["ksin"]], "cons/ksin": ["Γ = {(∃x)P(x), (∀x)¬P(x)}. ¿Γ es consistente?", ["kbot"]], "cons/kphi": ["Γ maximal, φ ∈ Γ y Γ′ = Γ ∪ {¬φ}. ¿Γ′ es consistente?", []], "cons/ksub": ["Γ ⊇ Γ′ y Γ′ consistente. ¿Γ es consistente?", []], "teo/tcons": ["K una clase de estructuras. ¿{σ | M ⊨ σ para toda M ∈ K} es teoría?", []], "teo/tmax": ["Γ = {φ | v(φ) = 1}, con v una valuación. ¿Γ es teoría?", []], "teo/tdef": ["Γ y Δ teorías. ¿Γ ∩ Δ es teoría?", []], "teo/tej": ["¿Existe una teoría que no sea completa?", ["tcons"]], "teo/tno": ["Γ = {p0, p1}. ¿Γ es teoría?", []], "conseq/smod": ["Γ = {(∀x)(P(x) → Q(x)), (∀x)P(x)}. ¿Γ ⊨ (∀x)Q(x)?", ["sder"]], "conseq/sder": ["Γ = {p0 ∧ p1}. ¿Γ ⊨ p0?", ["smod"]], "conseq/svac": ["Γ = {p0, ¬p0}. ¿Γ ⊨ p1?", []], "conseq/scontra": ["¿{(∃x)P(x)} ⊨ (∀x)P(x)?", []], "conseq/styp": ["¿Para toda φ, ψ: φ ⊨ ψ ⇒ ⊨ ψ?", []], "taut/vcual": ["¿⊨ (p0 → p1) ∨ (p1 → p0)?", ["vcad"]], "taut/vcad": ["¿φ → ψ eq ¬ψ → ¬φ?", ["vcual"]], "taut/vder": ["¿⊨ φ → (ψ → φ)?", ["vcual"]], "taut/vtes": ["¿Existe φ tal que φ ⊨ ψ para toda ψ?", ["vcual"]], "taut/v0": ["¿Para toda φ, ψ: ⊨ φ ∨ ψ ⇒ ⊨ φ?", []], "inc/iuno": ["¿Γ ⊆ Cons(Γ)?", ["ibar"]], "inc/ibar": ["Γ ⊆ Γ′. ¿Cons(Γ) ⊆ Cons(Γ′)?", ["iuno"]], "inc/ith": ["K = las estructuras de a lo sumo 2 elementos; α dice «hay a lo sumo 2». ¿Cons({α}) = Th(K)?", []], "inc/isig": ["¿Cons(Γ ∪ Δ) = Cons(Γ) ∪ Cons(Δ)?", []], "estr/edar": ["Dé una M donde (∀x)(∃y)R(x, y) valga y (∃y)(∀x)R(x, y) no.", []], "estr/euni": ["Pruebe que hay una sola M con universo {a, b} que cumple α.", []], "estr/eM": ["M = ⟨ℕ, <⟩. ¿M ⊨ (∀x)(∃y)(x < y)?", []], "estr/etoda": ["¿Toda M cumple (∀x)P(x) → P(c)?", []], "estr/echica": ["U = {a, b}. ¿Existe f con f(x) ≠ x para todo x y f(f(a)) ≠ a?", []], "estr/enoexi": ["¿Existe M con M ⊨ (∀x)P(x) y M ⊨ ¬P(c)?", []]};
 /* 13/12 (notas #240, #244–#247: «la respuesta no enseña nada, casi repite la pregunta»; «el ejemplo típico debe aparecer en la explicación y por qué
    se cumple»): cada ⚡ tiene su explicación (MRE): por qué vale el camino en ESTE ejemplo, con el ejemplo típico cuando hay. Se muestra al responder.
    13/12 (#249, #251: «prohibido usar parte anterior en este tipo de tarjetas»): fuera el camino «ya lo tengo de una parte anterior» de ⚡. */
 const MRE={"max/mv": "Teorema: {φ | v(φ) = 1} siempre es maximal. Tiene modelo (v) y para cada φ, v(φ) = 1 o v(¬φ) = 1: decide todo.", "max/mth": "Th({M}) siempre es maximal: M es su modelo (consistente) y para cada σ, M ⊨ σ o M ⊨ ¬σ, así que σ o ¬σ está en Th({M}).", "max/mcons": "Cons(Δ) maximal ⇔ Δ consistente y completo. Δ = todas las letras: la única v que lo cumple es la de todo 1 ⇒ completo.", "max/mteo": "Con 1 elemento y P vacío, todas las M de K son iguales: Th(K) = Th({M}), que es maximal.", "max/mdef": "Es la definición equivalente de maximal: consistente y, para toda φ, φ ∈ Γ o ¬φ ∈ Γ.", "max/mcont": "{φ | v(φ) = 1} ya es maximal: un consistente que lo contiene no puede ser más grande, es él mismo ⇒ maximal.", "max/minc": "p0 y p0 → p1 dan p1, y está ¬p1: Γ ⊢ ⊥. Inconsistente ⇒ no es maximal.", "max/mdentro": "Agregarle p5 (que no está) sigue siendo consistente: Γ está estrictamente dentro de un consistente ⇒ no es maximal.", "max/msigma": "K = exactamente 2 elementos (no «a lo sumo»). σ = (∃x)P(x): vale en una M de K con P = U y no en otra con P = ∅. Ni σ ni ¬σ está en Th(K) ⇒ no decide σ ⇒ no es maximal.", "max/mnoteo": "Γ ⊢ p0 ∧ p1 y p0 ∧ p1 ∉ Γ: no es teoría, y maximal ⇒ teoría. (Cons(Γ) sí es maximal.)", "max/msup": "Γ ⊢ p0 y Γ ⊢ ¬p0 ⇒ Γ ⊢ ⊥: inconsistente. Maximal exige consistente: no existe.", "comp/cv": "Una sola valuación cumple Γ: la de todas las pi en 1. Una sola valuación ⇒ completo.", "comp/cmax": "{φ | v(φ) = 1} es maximal, y maximal ⇒ completo.", "comp/cth": "Th({M}) es maximal (M decide toda σ: M ⊨ σ o M ⊨ ¬σ), y maximal ⇒ completo.", "comp/cdef": "Definición: Γ ⊢ φ o Γ ⊢ ¬φ para toda φ; Δ ⊇ Γ deriva eso y más, y es consistente ⇒ Δ completo.", "comp/cej": "Ejemplo típico: Γ = {p0, p1, p2, …}. Completo (una sola v) y no es teoría: deriva p0 ∧ p1, que no está.", "comp/c2m": "{p0} tiene dos modelos que difieren en p1 (uno con p1 = 1, otro con p1 = 0): no decide p1 ⇒ no es completo.", "comp/cinc": "{p0, ¬p0} deriva ⊥: inconsistente, y completo exige consistente.", "cons/kmod": "Doy un modelo: v(p0) = 0, v(p1) = 0 cumple p0 → p1 y ¬p1. Tiene modelo ⇒ consistente.", "cons/kdentro": "Δ ∩ Γ ⊆ Δ, y lo que está dentro de un consistente es consistente: el modelo de Δ sirve.", "cons/kmas": "Γ ∪ {φ} consistente ⇔ Γ ⊬ ¬φ. Con φ = ¬p0: Γ ⊬ ¬¬p0, o sea Γ ⊬ p0, que es el dato.", "cons/kej": "Ejemplo típico: Γ = ∅. Es consistente y no deriva ni p0 ni ¬p0.", "cons/kbot": "De (∀x)P(x) sale P(c) por E∀, y está ¬P(c): Γ ⊢ ⊥ ⇒ inconsistente.", "cons/ksin": "Si algún a cumple P, (∀x)¬P(x) falla; si ninguno, (∃x)P(x) falla. Ninguna M cumple las dos ⇒ sin modelos ⇒ inconsistente.", "cons/kphi": "φ ya está en Γ; con ¬φ quedan φ y ¬φ juntas ⇒ Γ′ ⊢ ⊥ ⇒ inconsistente.", "cons/ksub": "Contener a un consistente no alcanza: Γ′ = ∅ es consistente y Γ = {⊥} ⊇ Γ′ no. Hay que mirar si los modelos alcanzan.", "teo/tcons": "Ese conjunto es Th(K), y Th(K) siempre es teoría: si Th(K) ⊢ σ, por corrección toda M de K cumple σ, así que σ ∈ Th(K).", "teo/tmax": "{φ | v(φ) = 1} es maximal, y maximal ⇒ teoría.", "teo/tdef": "Definición: si Γ ∩ Δ ⊢ φ, entonces Γ ⊢ φ y Δ ⊢ φ; son teorías ⇒ φ ∈ Γ y φ ∈ Δ ⇒ φ ∈ Γ ∩ Δ.", "teo/tej": "Ejemplo típico: Cons(∅) = las tautologías. Es teoría (Cons siempre lo es) y no es completa: ni p0 ni ¬p0 es tautología. Teoría completa = maximal, y esta no lo es.", "teo/tno": "{p0, p1} ⊢ p0 ∧ p1 y p0 ∧ p1 no está ⇒ no es teoría.", "conseq/smod": "Sea M ⊨ Γ: para todo a, P(a) → Q(a) y P(a), así que Q(a). Para todo a ⇒ M ⊨ (∀x)Q(x).", "conseq/sder": "p0 ∧ p1 ⊢ p0 con E∧, y por corrección Γ ⊨ p0.", "conseq/svac": "{p0, ¬p0} no tiene modelos: «toda M de Γ cumple p1» vale vacuamente.", "conseq/scontra": "M con U = {a, b} y P = {a}: cumple (∃x)P(x) y no (∀x)P(x). Un modelo donde falla ⇒ no es consecuencia.", "conseq/styp": "φ = ⊥: ⊥ ⊨ ψ para toda ψ (vacuamente), pero ψ = p0 no es tautología. Contraejemplo con fórmulas típicas.", "taut/vcual": "Sea v cualquiera. Si v(p1) = 1, vale p0 → p1; si v(p1) = 0, vale p1 → p0. En los dos casos, vale 1.", "taut/vcad": "Cadena de 2.4.5: φ → ψ eq ¬φ ∨ ψ eq ψ ∨ ¬φ eq ¬¬ψ ∨ ¬φ eq ¬ψ → ¬φ.", "taut/vder": "Supongo [φ] y [ψ], tengo φ, y dos I→: ⊢ φ → (ψ → φ). Por corrección, ⊨.", "taut/vtes": "Testigo típico: φ = ⊥. Ninguna v hace 1 a ⊥, así que ⊥ ⊨ ψ vale vacuamente para toda ψ.", "taut/v0": "φ = p0, ψ = ¬p0: ⊨ p0 ∨ ¬p0, pero p0 no es tautología.", "inc/iuno": "Sea φ ∈ Γ: Γ ⊢ φ (es una hipótesis) ⇒ φ ∈ Cons(Γ).", "inc/ibar": "Más hipótesis, más consecuencias: si Γ ⊢ φ, la misma derivación sirve desde Γ′ ⊇ Γ.", "inc/ith": "Cons(Γ) = Th(Mod(Γ)). Mod({α}) = las M de a lo sumo 2 elementos = K ⇒ Cons({α}) = Th(K).", "inc/isig": "Γ = {p0}, Δ = {p1}: p0 ∧ p1 ∈ Cons(Γ ∪ Δ), pero no está en Cons(Γ) ni en Cons(Δ).", "estr/edar": "En palabras: «todo x tiene un R-vecino» y «no hay un y al que lleguen todos». U = {a, b}, R = {(a, b), (b, a)}: lo primero vale, lo segundo no.", "estr/euni": "Supongo otra M′ con universo {a, b} que cumple α, distinta en alguna pieza, y choco con una fórmula de α ⇒ es única.", "estr/eM": "En ⟨ℕ, <⟩, para cada n, n + 1 es mayor ⇒ vale.", "estr/etoda": "Sea M cualquiera. Si M ⊨ (∀x)P(x), todo elemento cumple P, también c^M ⇒ M ⊨ P(c). Si no, la → vale igual (antecedente falso).", "estr/echica": "Con U = {a, b}, la única f con f(x) ≠ x es el intercambio: f(a) = b, f(b) = a. Pero f(f(a)) = a ⇒ no existe.", "estr/enoexi": "Si M ⊨ (∀x)P(x), en particular c^M cumple P ⇒ M ⊭ ¬P(c). Ninguna M cumple las dos."};
 const MRC=MRALL.filter(x=>MRX[x.id]);
 const mrLd=()=>{try{MA=JSON.parse(localStorage.getItem(MKEY)||"null")}catch(e){MA=null}MA=MA||{};MA.st=MA.st||{};const ids=MRC.map(x=>x.id);MA.cola=(MA.cola||[]).filter(i=>ids.includes(i));MA.u=MA.u||{};{const P=Object.keys(MA.pin||{}).filter(i=>ids.includes(i)&&MA.u[i]!=TD());MA.cola=P.concat(MA.cola.filter(i=>!P.includes(i)))}
   const nuevos=mez(ids.filter(i=>!MA.cola.includes(i)));MA.cola=MA.cola.concat(nuevos)},
  mrSv=()=>{try{localStorage.setItem(MKEY,JSON.stringify(MA))}catch(e){}},
  mrNueva=id=>{const c=MRC.find(x=>x.id==(id||MA.cola[0])),al=MRX[c.id][1],o=MRALL.filter(x=>x.ck==c.ck&&x.sy==c.sy)/* 11/12 23:23 (Luca: «no puedo saber si me pregunta para probar o para refutar»): el signo se DICE en la tarjeta y las opciones son los caminos de ese signo */;
   /* 11/12 23:26 (Luca: «tiene una sola opción»): si el concepto tiene menos de 4 caminos de ese signo, se completa hasta 4 con caminos del MISMO
      signo de otros conceptos (al azar, sin repetir texto); todo se muestra en el orden del árbol */
   if(o.length<4){const vt=new Set(o.map(x=>x.wt));mez(MRALL.filter(x=>x.ck!=c.ck&&x.sy==c.sy)).forEach(x=>{if(o.length<4&&!vt.has(x.wt)&&!(MREQ(x.id)&&MREQ(x.id)==MREQ(c.id))){vt.add(x.wt);o.push(x)}});o.sort((a,b)=>MRALL.indexOf(a)-MRALL.indexOf(b))}
   MQ={c,o,sel:null,okf:z=>z===c||(MREQ(z.id)&&MREQ(z.id)==MREQ(c.id))||(z.ck==c.ck&&al.includes(z.id.split("/")[1]))}};

 /* 13/12 (notas #243, #248: «me falta el botón de pinnear»; «necesito una sección que sea la lista de pineados»): 📌 en cada ⚡ y una lista
    «📌 Fijadas» con todo lo fijado (⚡ y teoría/decisiones de A.pin): pregunta, respuesta y por qué, para leer de corrido. Se saca desde la lista. */
 function fijDraw(){if(!MA)mrLd();if(!A)ld();const it=[];
  Object.keys(MA.pin||{}).forEach(id=>{const c=MRALL.find(x=>x.id==id);if(c&&MRX[id])it.push(`<div class="card"><div class="lbl">⚡ ${esc(c.cn)}</div><b>${esc(MRX[id][0])}</b><div style="margin-top:4px;color:${c.sy=="✓"?"#15803d":"#dc2626"}">${c.sy} ${esc(c.wt)}</div>${MRE[id]?`<div style="margin-top:4px">💡 ${esc(MRE[id])}</div>`:""}<button class="btn" data-am="fijsac" data-k="mr" data-id="${id}" style="margin-top:6px">Sacar</button></div>`)});
  Object.keys(A.pin||{}).forEach(id=>{const c=LGARR.find(x=>x.id==id);if(!c)return;const s=(c.sl||[])[1]||[];it.push(`<div class="card"><div class="lbl">${esc((c.t||"").replace(/^decisión: /,""))}</div><b>${esc(c.p||"")}</b>${s[0]?`<div style="margin-top:4px;color:#15803d">✓ ${esc(s[0])}</div>`:""}${s[1]?`<div style="margin-top:4px">💡 ${esc(s[1])}</div>`:""}<button class="btn" data-am="fijsac" data-k="ar" data-id="${id}" style="margin-top:6px">Sacar</button></div>`)});
  V.innerHTML=`<div class="card"><div class="row between"><b>📌 Fijadas</b><span class="mut">${it.length}</span></div><button class="btn" data-am="fijvol" style="margin-top:6px;width:100%">← Volver</button></div>`+(it.join("")||`<div class="card mut">Todavía no fijaste nada. Usá «📌 Fijar» al responder.</div>`)}
 window.amFijadas=fijDraw;

 /* 13/12 (Luca: pestaña Dudas, «las que me equivoco de múltiple opción»): lista de ⚡ y de teoría (df, cm, an, t) con al menos un error,
    la falla más reciente primero (A.fl y MA.fl guardan la fecha), con la respuesta correcta y el porqué. La usa dudas.js. */
 window.amErradas=function(){if(!A)ld();if(!MA)mrLd();const it=[];
  Object.entries(MA.st||{}).forEach(([id,s])=>{if(s[0]>=s[1]||!MRX[id])return;const c=MRALL.find(x=>x.id==id);if(!c)return;
   it.push({d:(MA.fl||{})[id]||"",r:s[0]/s[1],h:`<div class="card"><div class="lbl">⚡ ${esc(c.cn)} · ${s[0]}/${s[1]} bien</div><b>${esc(MRX[id][0])}</b><div style="margin-top:4px;color:${c.sy=="✓"?"#15803d":"#dc2626"}">${c.sy} ${esc(c.wt)}</div>${MRE[id]?`<div style="margin-top:4px">💡 ${esc(MRE[id])}</div>`:""}</div>`})});
  LGARR.filter(c=>/^(df|cm|an|t)\d/.test(c.id)).forEach(c=>{const s=(A.st||{})[c.id];if(!s||s[0]>=s[1])return;const o=(c.sl||[])[1]||[];
   it.push({d:(A.fl||{})[c.id]||"",r:s[0]/s[1],h:`<div class="card"><div class="lbl">${esc((c.t||"").replace(/^decisión: /,""))} · ${s[0]}/${s[1]} bien</div><b>${esc(c.p||"")}</b>${o[0]?`<div style="margin-top:4px;color:#15803d">✓ ${esc(o[0])}</div>`:""}${o[1]?`<div style="margin-top:4px">💡 ${esc(o[1])}</div>`:""}</div>`})});
  it.sort((x,y)=>x.d!=y.d?(x.d<y.d?1:-1):x.r-y.r);return{n:it.length,h:it.map(x=>x.h).join("")}};

 /* 14/12 (Luca: «lo que quería de la pestaña Dudas eran múltiple opción para repasar las dudas»): dudas.js juega una cola propia con estas dos
    funciones; al responder, sig() y «mrsig» llaman a window.AMNEXT(ok) en vez de seguir en Decisiones o en Principal. */
 window.amJugar=function(id){const c=LGARR.find(x=>x.id==id);if(!c)return false;if(!A)ld();PM=false;MR=false;Q=null;nueva(c);draw();return true};
 window.amJugarMR=function(id){if(!MRX[id])return false;if(!A)ld();mrLd();PM=false;PMR=null;MR=true;MQ=null;mrNueva(id);mrDraw();return true};
 window.amDudasIds=function(){if(!A)ld();if(!MA)mrLd();const st=A.st||{},fl=A.fl||{},mfl=MA.fl||{};
  const bad=LGARR.filter(c=>/^(df|cm|an|t)\d/.test(c.id)&&st[c.id]&&st[c.id][0]<st[c.id][1]).map(c=>[c.id,fl[c.id]||""]).concat(Object.entries(MA.st||{}).filter(([k,v])=>v[0]<v[1]&&MRX[k]).map(([k])=>["mr:"+k,mfl[k]||""])).sort((x,y)=>x[1]<y[1]?1:-1).map(x=>x[0]);
  const DUX=["t42","df61","df62","df63","df64","df65","df66","df67","df68","df69","df70"]/* 14/12 17:28: hipótesis abiertas y cancelación (df62–df70) *//* 14/12 (Luca: de las dudas del chat del 11–12/12, solo «cuántos maximales contienen a Γ» y «teorías no completas además de Cons(∅)» merecen tarjeta en Dudas; el resto ya está asimilado) */,chat=LGARR.filter(c=>/^(df(2[5-9]|[3-9]\d|\d{3,})|an\d+)$/.test(c.id)||DUX.includes(c.id)).map(c=>c.id).filter(i=>!bad.includes(i));
  return{bad,chat}};
 function mrDraw(){if(!MQ)mrNueva();window.MRCUR={id:MQ.c.id,cn:MQ.c.cn,q:MRX[MQ.c.id][0]};const c=MQ.c,st=MA.st[c.id]||[0,0],tot=Object.values(MA.st).reduce((a,v)=>[a[0]+v[0],a[1]+v[1]],[0,0]);
  const bt=MQ.o.map((o,i)=>{let cl="btn opt";if(MQ.sel!=null){if(o===c||(i==MQ.sel&&MQ.okf(o)))cl+=" ok";else if(i==MQ.sel)cl+=" no"}return`<button class="${cl}" data-am="mro" data-v="${i}" style="color:${o.sy=="✓"?"#15803d":"#dc2626"}">${o.sy} ${esc(o.wt)}</button>`}).join("");
  let fb="";if(MQ.sel!=null){const s=MQ.o[MQ.sel],ok=MQ.okf(s);
   fb=`<div class="card" style="margin-top:8px"><b>${ok?"✓ Bien.":"✗ No."}</b> ${ok&&s!==c?"También sirve. La del árbol: ":"Va: "}${c.sy} ${esc(c.wt)}${MRE[c.id]?`<div style="margin-top:6px">💡 ${esc(MRE[c.id])}</div>`:""}</div>
    <button class="btn" data-am="mrpin" style="margin-top:8px;width:100%">${(MA.pin||{})[c.id]?"📌 Fijada: vuelve cada día (tocá para sacarla)":"📌 Fijar para repasar"}</button>
    <button class="btn pri big" data-am="mrsig" style="margin-top:8px">Siguiente</button>`}
  V.innerHTML=(PM&&typeof mtBar=="function"?`<div class="card">${mtBar()}</div>`:"")+`<div class="card"><div class="row between"><b>⚡ Métodos rápidos</b><span class="mut">${tot[0]}/${tot[1]} bien · esta ${st[0]}/${st[1]}</span></div><button class="btn" data-am="fijadas" style="margin-top:6px;width:100%">📌 Ver fijadas (${Object.keys(MA.pin||{}).length+Object.keys(A&&A.pin||{}).length})</button>
   ${PM||TAB==12?"":`<button class="btn" data-am="mrsal" style="margin-top:6px;width:100%">← Volver a Decisiones</button>`}</div>
   <div class="card"><div class="lbl">${esc(c.cn)}</div><h2 style="margin:4px 0">${esc(MRX[c.id][0])}</h2><p style="margin:4px 0;font-weight:600;color:${c.sy=="✓"?"#15803d":"#dc2626"}">${c.sy=="✓"?"✓ Hay que PROBARLO (vale)":"✗ Hay que REFUTARLO (no vale)"}</p><div class="lbl" style="margin-top:6px">¿Por dónde?</div>
   <div class="col" style="margin-top:8px">${bt}</div>${fb}</div>${typeof cardNote=="function"?`<div class="card">${cardNote()}</div>`:""}`/* 12/12 (Luca: «no aparece el botón para anotación»): nota en cada ⚡ */}
 /* 12/12 (Luca: «revisá mi último error»; las ⚡ no quedaban en el registro): cada respuesta se registra con logA (pestaña Errores y
    progreso sincronizado): ejemplo, camino del árbol y lo que elegiste. */
 function mrLog(c,s,ok){if(typeof logA=="function")logA("ar","lg","⚡ · "+c.cn+" · "+c.id,ok,{q:MRX[c.id][0],x:c.sy=="✓"?"probar":"refutar",a:c.sy+" "+c.wt,p:s.sy+" "+s.wt})}
 function mrElegir(i){if(MQ.sel!=null)return;MQ.sel=i;window.AMLAST=MQ.okf(MQ.o[i]);mrLog(MQ.c,MQ.o[i],MQ.okf(MQ.o[i]));const c=MQ.c,ok=MQ.okf(MQ.o[i]),st=MA.st[c.id]=MA.st[c.id]||[0,0];st[1]++;if(ok)st[0]++;
  if(!(PM&&PMR)){MA.u=MA.u||{};MA.u[c.id]=TD();MA.cola.shift();if(ok)MA.cola.push(c.id);else MA.cola.splice(Math.min(3,MA.cola.length),0,c.id)}
  else{/* 12/12: plan del día en Principal (mrDia): fallada → vuelve a las 3 tarjetas; después, para salir del día, 2 aciertos seguidos
     (el segundo a las 10 tarjetas). Se agenda un lugar de ⚡ en SPACK y el id en MA.d.rq con su turno (MA.d.srv = tarjetas mostradas hoy). */
   const D=MA.d,N=D.need,C=D.cnt=D.cnt||{};(MA.fl=MA.fl||{});C[c.id]=(C[c.id]||0)+1;if(C[c.id]>4){delete N[c.id];if(!ok)MA.fl[c.id]=TD()}/* tope: 4 repeticiones por día, para que una tarjeta trabada no tape al resto (vuelve primera mañana) */else if(!ok){MA.fl[c.id]=TD();N[c.id]=2;mrAgenda(c.id,3)}else if(N[c.id]>0){N[c.id]--;if(N[c.id]>0)mrAgenda(c.id,10);else delete N[c.id]}}
  mrSv();
  if(PM&&PMR){const u=A.ult||(A.ult={});u[PMR.id]=TD();const sec=Math.min(180,Math.round((Date.now()-MQ_t0)/1000)),D=A.dias||(A.dias={}),d=D[TD()]||(D[TD()]=[0,0,0]);d[0]++;if(ok)d[1]++;d[2]+=sec;A.hoy[2]++;if(ok)A.hoy[1]++;
   sv()}
  mrDraw()}
 /* PLAN DEL DÍA DE ⚡ EN PRINCIPAL (12/12, Luca: «me quedan solo 4 días para estudiar de manera intensa; mi idea es todos los días ver todas
    las tarjetas y repetir las que me equivoco»). MA.d = {t: fecha, l: las 52 ⚡ del día en orden, rq: [[id, turno]] repeticiones agendadas,
    need: {id: aciertos seguidos que faltan}, srv: tarjetas mostradas hoy en Principal}. Orden de l: primero las que alguna vez fallaste (peor
    porcentaje primero), después las nunca vistas, después el resto; al azar dentro de cada grupo. Cada lugar «e…» del repaso juega mrDia():
    la repetición que ya le toca; si no, la siguiente de l; si no, la repetición más próxima; si no, la cola general. */
 /* 14/12 (nota #254, Luca: «¿y por qué la que elegí está mal?», en «Γ = {p0}. ¿completo?» eligió «✗ Una σ que no decide»): los caminos de
    relleno (de otros conceptos) a veces SIRVEN igual. Grupos de caminos equivalentes: nunca se ofrecen como relleno de una tarjeta de su
    grupo, y si se eligen cuentan como bien. */
 const MREQG=[["comp/c2m","max/msigma"],["max/minc","comp/cinc","cons/kbot","cons/ksin"],["max/mnoteo","teo/tno"],["max/msup","estr/enoexi"]],
  MREQ=id=>{const i=MREQG.findIndex(g=>g.includes(id));return i<0?null:"g"+i};
 const mrDiaArma=()=>{const t=TD();if(MA.d&&MA.d.t==t)return;const st=MA.st,rat=id=>{const x=st[id];return x&&x[1]?x[0]/x[1]:null},ids=MRC.map(x=>x.id);
   const mal=mez(ids.filter(i=>rat(i)!=null&&rat(i)<1)).sort((a,b)=>rat(a)-rat(b)),nue=mez(ids.filter(i=>rat(i)==null)),bien=mez(ids.filter(i=>rat(i)===1));
   MA.d={t,l:mal.concat(nue,bien),rq:[],need:{},srv:0}},
  mrDia=()=>{const D=MA.d;D.rq.sort((a,b)=>a[1]-b[1]);if(D.rq.length&&D.rq[0][1]<=D.srv)return D.rq.shift()[0];if(D.l.length)return D.l.shift();if(D.rq.length)return D.rq.shift()[0];const x=MA.cola.shift();MA.cola.push(x);return x/* plan del día terminado: sigue rotando la cola general */},
  mrAgenda=(id,g)=>{const D=MA.d;D.rq=D.rq.filter(x=>x[0]!=id);D.rq.push([id,D.srv+g]);const w=swOf(PMR);if(w){if(SPACK.length)SPACK.splice(Math.min(g-1,SPACK.length),0,w);else(window.AMRET=window.AMRET||[]).push(w.id)}};
 window.mrEstado=()=>{if(!MA)mrLd();mrDiaArma();const D=MA.d;return{faltan:D.l.length,rep:D.rq.length}};
 window.amOpen=function(){PM=false;if(PMR){PMR=null;MR=false}ld();Q=null;draw()};
 /* 6/12 (Luca: «son los de múltiple opción metidos en fichas y no suben el contador; quiero que la ventana principal muestre distintos tipos de
    tarjetas, no que adapte todas a fichas»): en Principal, una tarjeta de decisión (c.arr) se juega en SU formato, múltiple opción, con la misma
    devolución y regla para recordar. Al terminar marca la tarjeta (meta, repetición espaciada) y Principal sigue con swNew(). nucleo.js la llama
    desde swDraw. */
 /* SEMANA DE REPASO (8/12, Luca: «todos los días quiero repasar todos los tipos»; «que todos los trucos y conceptos aparezcan equilibrados y no
    repasar siempre lo mismo»). Del 10 al 15/12, cada día arma UNA vez su lista: una decisión de CADA tipo de enunciado (el tipo estructural),
    eligiendo dentro del tipo la que hace más que no se ve y, a igualdad, la de menos aciertos; más las que fallaste el día anterior.
    Se guarda en A.rp[fecha]; Principal la juega primero (swCriterio en nucleo.js). Fallar una la suma al día siguiente. */
 const RP_INI="2026-12-10",RP_FIN="2026-12-15";
 /* 10/12: estado del repaso de hoy para la barra de Principal (nucleo.js mtBar): cuántas del repaso de hoy ya hiciste */
 const PIND=5;
 /* 10/12 (notas #230 y #231): marcadas FIJAS, que salen todos los días del repaso (dos veces, como las marcadas) hasta el examen: las decisiones
    de 2P26 4a (M1 ∈ Mod(Γ)) y 4b (Cons(Γ) ⊆ Th({M1})) y las pisaditas de notación t27–t30 (Mod, Cons, Th). */
 window.LGPINFIJO=["e23","e24","t27","t28","t29","t30","df18","df19","df20","df21","df22","t13"];/* 11/12: la tabla de resultados de Th y Cons, entera *//* 10/12 nota #232: ∥{⊥}∥ = ∅ y ∥∅∥ = todas, fijas */
 window.amRepasoEstado=()=>{const t=TD();if(t<RP_INI||t>RP_FIN)return null;window.amRepaso();const L=A.rp[t]||[],u=A.ult||{};return{n:L.length,hechas:L.filter(id=>u[id]==t).length,nuevas:LGARR.filter(c=>!c.jus&&/^e/.test(c.id)&&!A.st[c.id]).length}};
 window.amRepaso=()=>{const t=TD();if(t<RP_INI||t>RP_FIN)return null;ld();A.rp=A.rp||{};
  /* 12/12 (Luca: «me quedan 4 días; todos los días ver TODAS las tarjetas y repetir las que me equivoco»): rpv 10 reemplaza la selección
     por tipos, flojos y fijas (rpv 9, ver historial en git). Cada día: TODAS las de teoría (df, cm, an, t: 80) y un lugar «e…» por cada ⚡
     (52; mrDia elige cuál), intercaladas 1 a 1. Teoría: primero las falladas alguna vez (peor % primero), después las nunca vistas, después
     el resto. Las falladas se repiten en el día (sig: a las 3 y a las 10 tarjetas; ⚡: mrElegir). */
  if(!A.rp[t]||A.rpv!==16){A.rpv=16;/* 16: 14/12, df59–df60 y an11 *//* 15: 12/12, t9 y t43 *//* 14: 12/12, t42 y sin df8 *//* 13: 12/12, t31–t41 del Práctico 5 *//* 12: 12/12, vuelve t25 *//* 11: 12/12, sin las borradas por solapamiento (logica-examen.js) */const F0=window.LGARRFUERA,fuera=id=>F0&&(F0.has?F0.has(id):Array.isArray(F0)&&F0.includes(id));
   const rat=c=>{const x=A.st[c.id];return x&&x[1]?x[0]/x[1]:null};
   const TH=LGARR.filter(c=>/^(df|cm|an|t)\d/.test(c.id)&&swOf(c)&&!fuera(c.id)),
    th=mez(TH.filter(c=>rat(c)!=null&&rat(c)<1)).sort((a,b)=>rat(a)-rat(b)).concat(mez(TH.filter(c=>rat(c)==null)),mez(TH.filter(c=>rat(c)===1)));
   const E=LGARR.filter(c=>/^e\d/.test(c.id)&&swOf(c)),SL=E.filter(c=>!fuera(c.id)).concat(E.filter(c=>fuera(c.id))).slice(0,MRC.length);
   const L=[];for(let i=0;i<Math.max(th.length,SL.length);i++){if(i<SL.length)L.push(SL[i]);if(i<th.length)L.push(th[i])}
   A.rp[t]=L.map(c=>c.id);sv()}
  /* 13/12: las definiciones de teoría básica nuevas (df25–df32) entran al repaso de hoy, adelante, sin rehacerlo */
  {const R=A.rp[t];LGARR.filter(c=>/^df(2[5-9]|[3-5]\d)$/.test(c.id)&&swOf(c)).reverse().forEach(c=>{if(!R.includes(c.id))R.splice(Math.min(1,R.length),0,c.id)})}
  const ult=A.ult||{};return A.rp[t].filter(id=>ult[id]!=t).map(by).filter(Boolean).map(swOf).filter(Boolean)};
 window.amPrincipal=function(sw){const c=LGARR.find(z=>sw.g.endsWith(" · "+z.t));if(!c)return false;if(!A)ld();PM=true;Q=null;
  /* 11/12 23:35 (Luca: «en otra sesión hicimos una versión rápida de los múltiple opción, que es lo que estábamos buscando; quiero que esos
     sean los MO que salgan en Principal»): en Principal, cada lugar del repaso que era una decisión de examen (e…) se juega como una tarjeta de
     ⚡ Métodos rápidos (la siguiente de su cola «mr1»). Las definiciones, caminos, anotaciones y pisaditas (df, cm, an, t) siguen como estaban.
     El lugar cuenta como hecho en el repaso del día (A.ult); si sale mal, vuelve otro rápido 3 tarjetas después. En Decisiones no cambia nada. */
  mrLd();mrDiaArma();MA.d.srv++;mrSv();if(/^e\d/.test(c.id)&&MRC.length){PMR=c;MR=true;MQ=null;mrNueva(mrDia());MQ_t0=Date.now();mrDraw();return true}
  nueva(c);draw();return true};
 /* 6/12 (Luca: «no hay lugar para hacer anotaciones»): «Guardar nota» y el 📋, como en flash.js (nucleo.js solo atiende Principal) */
 V.addEventListener("click",ev=>{if(TAB!=11)return;const b=ev.target.closest('[data-w="nsv"]');if(!b)return;const tc=V.querySelector('textarea[data-note="card"]');if(!tc)return;const e=cneGet(1),v=tc.value.trim();if(v)e.note=v;else delete e.note;SVE();if(typeof ghSync=="function")ghSync();const m=$("nsvm");if(m)m.textContent=v?"Guardada ✓":"Nota borrada"});
 window.addEventListener("click",e=>{if((TAB!=11&&!PM)||!e.target.closest("#cpc"))return;/* en window (captura): corre ANTES que el 📋 de nucleo.js, que está en document *//* 7/12: también en Principal (PM), si no copiaba solo la barra de la meta */e.stopImmediatePropagation();e.preventDefault();const t=`[${PM?"Principal · decisión":"Decisiones"} · ${Q?Q.c.id+" · "+Q.c.t:"sin tarjeta"}]\n`+(V.innerText||V.textContent);const b=$("cpc");try{navigator.clipboard.writeText(t).then(()=>{b.textContent="✓";setTimeout(()=>b.textContent="📋",1500)},()=>prompt("Copiá este texto:",t))}catch(_){prompt("Copiá este texto:",t)}},true);
 V.addEventListener("click",ev=>{if(TAB!=11&&TAB!=12&&!PM)return;const b=ev.target.closest("[data-am]");if(!b)return;if(b.dataset.am=="o")elegir(+b.dataset.v);else if(b.dataset.am=="sig")sig();else if(b.dataset.am=="todo"){A.cola=armaCola(true);draw()}
  else if(b.dataset.am=="mr"){MR=true;mrLd();MQ=null;mrDraw()}else if(b.dataset.am=="mro")mrElegir(+b.dataset.v);else if(b.dataset.am=="mrsig"){MQ=null;if(window.AMNEXT&&TAB==12){MR=false;window.AMNEXT(!!window.AMLAST);return}if(PM&&PMR){PM=false;PMR=null;MR=false;swNew();return}mrDraw()}else if(b.dataset.am=="mrsal"){MR=false;draw()}else if(b.dataset.am=="mrpin"){MA.pin=MA.pin||{};const id=MQ.c.id;if(MA.pin[id])delete MA.pin[id];else MA.pin[id]=1;mrSv();mrDraw()}else if(b.dataset.am=="fijadas"){fijDraw()}else if(b.dataset.am=="fijvol"){if(MR)mrDraw();else draw()}else if(b.dataset.am=="fijsac"){const k=b.dataset.k,id=b.dataset.id;if(k=="mr"){delete MA.pin[id];mrSv()}else{delete A.pin[id];sv()}fijDraw()}
  /* 10/12 (Luca: botón para repasar una elección puntual): la tarjeta queda marcada y entra al repaso de los próximos 3 días */
  else if(b.dataset.am=="pin"){A.pin=A.pin||{};if(A.pin[Q.c.id])delete A.pin[Q.c.id];else{A.pin[Q.c.id]=PIND;const L=(A.rp||{})[TD()];if(L&&!L.includes(Q.c.id))L.unshift(Q.c.id)}sv();b.textContent=A.pin[Q.c.id]?"📌 Marcada: vuelve en los próximos días":"📌 Repasar esto en los próximos días"}});
 /* tab(): el núcleo conoce 0–9 y flash.js agrega el 10; acá se envuelve para el 11, igual que en flash.js */
 {const _tab=tab;tab=function(i){const b=$("t11");if(b)b.className="btn tab"+(i==11?" on":"");if(i!=11)return _tab(i);_tab(5);if(SWM!=3)swMode(3);/* S2 = estado de Principal (meta), como en flash.js */TAB=11;
   ["t0","t1","t2","t3","t4","t5","t6","t7","t8","t9","t10"].forEach(j=>{const x=$(j);if(x)x.className="btn tab"});const y=$("t11");if(y)y.className="btn tab on";amOpen()};
  const b=$("t11");if(b)b.onclick=()=>tab(11)}})();
