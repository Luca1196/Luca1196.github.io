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
 const AMT={inc:["una inclusión (A ⊆ B)","sea x ∈ A: un elemento cualquiera del de la izquierda"],igu:["una igualdad de conjuntos (A = B)","⊆ y ⊇, o una cadena de ⇔ con la pertenencia"],
  todo:["un «para todo» (toda φ, toda v)","tomo uno cualquiera: sea φ (o v) cualquiera"],vacio:["que algo NO existe (vacío, ninguna derivación)","supongo que existe y llego a un absurdo"],
  unico:["que hay exactamente uno","supongo dos distintos y llego a un absurdo (o tomo uno cualquiera y fuerzo cada pieza)"],existe:["que algo existe (⊭, consistente, no maximal, una correspondencia)","propongo un testigo: un modelo, un conjunto, una función"],
  cons:["una consecuencia Γ ⊨ φ","sea v ∈ Mod(Γ)"],maxi:["consistente maximal","consistente (doy un modelo) y, si φ ∉ Γ, Γ ∪ {φ} es inconsistente"],
  teo:["que un conjunto es teoría","sea φ con Γ ⊢ φ, y llego a φ ∈ Γ"],der:["un ⊢ cuando la hipótesis es otra derivación","parto de la derivación que da la hipótesis"],
  sem:["un ⊢ cuando lo que tengo son modelos","muestro el ⊨ y uso completitud"],cad:["algo que sale de una propiedad ya probada de la hipótesis (ej.: maximal ⇒ completo)","paso la hipótesis a esa propiedad (ej.: Γ maximal ⇒ Γ completo) y sigo desde ahí"]/* 6/12 (nota #173: «no puedo saber a priori que sale de algo anterior; si se refiere a usar que es completo, eso tiene que aparecer como opción»): el tipo y el arranque nombran QUÉ propiedad se usa, no «resultados anteriores» */,
  contra:["un «no deriva» difícil de mostrar directo","contrarrecíproco: supongo que sí deriva"],iff:["un ⇔ entre dos afirmaciones","las dos direcciones (⇒ y ⇐)"],
  eq:["una equivalencia α eq β","sea v cualquiera y comparo los dos lados con las cláusulas"],
  /* 6/12: tipos que aparecen en las partes de examen (e1…) */
  falsa:["una afirmación general que resulta FALSA","doy un contraejemplo concreto (los típicos: ⊥ y ¬⊥, ∅, {⊥}, un elemento)"],
  cadeq:["una equivalencia «con una cadena de equivalencias conocidas»","reescribo paso a paso, una equivalencia conocida por paso"],
  corr:["un ⊨ que sale más fácil derivando","derivo desde las hipótesis y uso corrección"],
  leer:["«dé una estructura» o fórmulas que hay que entender primero","leo cada fórmula en palabras (qué exige, cuántos elementos)"],
  verif:["que una estructura CONCRETA cumple algo","abro la definición y verifico en esa estructura"],
  casos:["que ninguna de pocas opciones sirve","análisis de casos: reviso cada opción"],
  chain:["una implicación que sale abriendo definiciones","cadena desde la hipótesis, abriendo una definición por paso"]},
 AMA={a1:["todo",["igu","inc"]],a2:["vacio",[]],a3:["sem",[]],a4:["inc",[]],a5:["todo",[]],a6:["unico",[]],a7:["todo",[]],a8:["inc",["igu"]],a9:["igu",["iff"]],a10:["iff",["igu"]],
  a11:["cad",["unico"]],a12:["der",[]],a13:["vacio",["existe","contra"]],a14:["maxi",["existe"]],a15:["maxi",["existe"]],a16:["inc",[]],a17:["teo",[]],a18:["teo",[]],a19:["inc",[]],
  a20:["contra",["iff"]],a21:["inc",[]],a22:["contra",["existe","vacio"]],a23:["inc",[]],a24:["existe",[]],a25:["existe",[]],a26:["igu",["iff"]],a27:["igu",["cad"]],a28:["inc",[]],
  a29:["eq",["todo"]],a30:["cons",["todo","corr"]]/* 7/12 nota #179: derivar y usar corrección también sirve: no se ofrece como equivocada */,a31:["existe",[]],a32:["existe",["vacio"]]};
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
  AMC={e9:["sem",PNS],e12:["sem",PNS],e25:["sem",PNS],e41:["sem",PNS],a13:["sem",PNS],e17:["sem",PVA],e13:["sem",PVA],e49:["sem",PVA],e50:["sem",PVA],
   e60:["sem","Pista: ⊨ entre fórmulas de PROP sin hipótesis que se combinen: se lee en una valuación cualquiera."],e69:["sem","Pista: ϕ1 dice algo de TODOS los elementos (nadie cumple P): leído en una estructura, ϕ3 sale enseguida."],
   e64:["sem","Pista: Γ = {⊥} no tiene modelos: Γ ⊨ todo vale vacuamente, sin derivar nada."],a2:["sem","Pista: hay que mostrar que NO hay modelos: se supone uno y, por corrección, ⊥ valdría en él."],
   a3:["sem","Pista: la hipótesis habla de modelos (Mod(Γ) = ∅): se muestra Γ ⊨ ⊥ y se cruza con completitud."],a5:["sem",PVA],a6:["sem","Pista: la unicidad es de MODELOS: se suponen dos y se usa que Γ decide cada letra."],
   e10:["sin",PDC],e18:["sin",PDC],e19:["sin",PDC],e43:["sin","Pista: la letra ya DA la derivación ⊢ α ∧ γ → β: se usa y se cruza con corrección."],
   a12:["sin","Pista: la hipótesis da una DERIVACIÓN (de ⊥ desde Γ ∪ {¬φ}): se trabaja con ella (RAA)."],a20:["sin","Pista: los dos lados hablan de ⊢: se arma con I¬ y E¬."],a22:["sin","Pista: «no deriva» por contrarrecíproco: si el subconjunto derivara ⊥, la misma derivación sirve para el grande."]};
 /* SUBRAYAR EL DATO (7/12, Luca: «cuando la explicación dice algo de la letra, que se subraye en la letra; las respuestas correctas siempre deben
    subrayar dónde estaba el dato; sirve además para verificar que esté todo lo necesario en la tarjeta»). Al responder, se marca en el enunciado y
    en la letra la parte que decide la etapa:
    - tipo y arranque: la palabra del enunciado que da el tipo (DATT, por tipo);
    - camino: la pista (AMC[id][2], o la del grupo de la pista);
    - veredicto y ejemplo: la condición que hay que cumplir (lo que viene después de «¿» o «Demuestre»).
    datoRx(c,k) da la expresión; si no aparece en la tarjeta, se avisa en la consola («⚠ dato») y el simulador lo cuenta: es una tarjeta incompleta. */
 const DATT={inc:/⊆|están en|contiene| = PROP/,igu:/ = (?!∅)/,todo:/para to(do|da)|\(∀[φv]\)|cualquier|todas|toda |completo|⊨|v\(p\) = 1/,vacio:/no existe|¿Existe|NO|⊬|∅/,unico:/únic[ao]|un solo|exactamente|completo/,existe:/[Ee]xiste|Dé |consistente|⊭|no es (consistente )?maximal|∃|∉|≠ ∅/,
   cons:/⊨/,maxi:/maximal/,teo:/teoría/,der:/⊢|inconsistente/,sem:/Mod\(Γ\) = ∅|sin modelos/,cad:/maximal|completo|∥Γ∥ ⊆ ∥Γ′∥|Γ′? (consistente|maximal)|= Th|∩|Existe/,contra:/consistente|⊬/,iff:/⇔/,eq:/ eq /,
   falsa:/¿.*\?/,cadeq:/equivalencias|eq/,corr:/⊨/,leer:/:=|α|β|φ1|K =|Γ =/,verif:/M1|∈ Mod/,casos:/◦, •, △|tres/,chain:/⊨ φ ↔ ψ|⊭/},
  PRX={[PNS]:/consistente|⊭ ⊥|⊬|∉ Cons/,[PVA]:/v1\(pi\) = 0|pi → ¬pi|\(pi → pi\+1\)|valuaci[óo]n|un solo modelo|completo/,[PDC]:/¬¬⊥|⊥|\(∀x\)¬P\(x\)|¬φ/},
  reE=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),datoRx=(c,k)=>k=="ho"?new RegExp(reE(c.t.replace(/^arranque: [^·]*· /,"").replace(/\.$/,""))):k=="hf"?new RegExp((HIP[c.id]||[]).map(reE).join("|")||"$^"):k=="cam"?(AMC[c.id]&&(AMC[c.id][2]||PRX[AMC[c.id][1]]))||/consistente|completo|⊨|⊢/:k=="vf"||k=="cx"?/(¿|Demuestre:? (?!las )(que )?|Dé |Pruebe )[^?.]*[?.]?/:k=="jus"?null:DATT[TP(c)[0]]||null,
  marca=(txt,rx)=>{const e=esc(txt);if(!rx)return e;const r=new RegExp(rx.source,"g");return e.replace(r,m=>`<mark style="background:#fde68a;text-decoration:underline">${m}</mark>`)};
 function opts(c,k){if(k=="cam"){const [ok,pista]=AMC[c.id];return[{t:CAM.sem,ok:ok=="sem",r:ok=="sem"?pista:"No conviene acá. "+pista},{t:CAM.sin,ok:ok=="sin",r:ok=="sin"?pista:"No conviene acá. "+pista}].map(o=>o.ok?o:{t:o.t,r:o.r}).sort(()=>Math.random()-.5)}
  if(k=="jus"){const z=c.sl.find(z=>typeof z!="string");return mez([{t:z[0],ok:1,r:z[1]}].concat(z.slice(3).map(w=>({t:w[0],r:w[1]}))))}
  if(k=="cx"){const [ok,no]=AMX[c.id],ex=new Set([ok].concat(no)),G=ok=="sentfuera"?["sentfuera","botpar","incons","vacio","cons0","letras"]:["uno","pvacio","ptodo","id","swap"].includes(ok)?["uno","pvacio","ptodo","dos","id","swap","vacio","incons"]:["botpar","bot1","taut1","incons","vacio","v0","v1","letras","cons0","dos"],/* distractores del mismo mundo (fórmulas o estructuras): si no, se descartan solos */
   otros=mez(G.filter(x=>!ex.has(x))).slice(0,3);
   return mez([{t:AMXP[ok],ok:1,r:"Es el ejemplo típico que lo resuelve: "+(sl(c,1)||[""])[0]+"."}].concat(otros.map(x=>({t:AMXP[x],r:"Con ese ejemplo no se cumple todo lo que hay que mostrar ("+(sl(c,0)||[""])[0]+")."}))))}
  if(k=="ho"||k=="hf"){const z=HF[c.id][k=="ho"?0:1];return mez([{t:z[1],ok:1,r:z[2]}].concat(z.slice(3).map(w=>({t:w[0],r:w[1]}))))}
  if(k=="vf"){const z=c.sl.find(z=>typeof z!="string"&&z[2]=="veredicto");return mez([{t:z[0],ok:1,r:z[1]},{t:z[3][0],r:z[3][1]}])}
  const [tp,alt]=TP(c),no=new Set([tp].concat(alt)),otros=mez(Object.keys(AMT).filter(t=>!no.has(t))).slice(0,3),
   caso=k==0?"Acá hay que mostrar: "+sl(c,0)[0]+". "+sl(c,0)[1]:"Acá se empieza: "+sl(c,1)[0]+". "+sl(c,1)[1];
  return mez([{t:AMT[tp][k],ok:1,r:caso,tp}].concat(otros.map(t=>({t:AMT[t][k],tp:t,r:k==0?"Ese tipo es otro: "+AMT[t][0]+" se empieza con «"+AMT[t][1]+"»; acá no aplica.":"Ese arranque es para "+AMT[t][0]+"."}))))}
 /* Etapas: [vf,] tipo (0), arranque (1). Con veredicto (partes de examen de V o F), primero se decide si es verdadera o falsa. */
 /* REGLAS PARA RECORDAR (6/12, Luca: «las reglas para recordar deben aparecer en las tarjetas luego de contestar»). Una regla por grupo de tipos
    (salen de sus errores del 6/12: igualdad vs inclusión, y qué camino tomar según la hipótesis) y una por etapa. Se muestran en la devolución,
    después de responder, y se agregan a la explicación de la misma tarjeta en Principal. */
 const RG={igu:"Ante un «=»: ¿uno de los lados es trivial? → queda una inclusión (o un «para todo»). Si no: ¿cada paso se lee en las dos direcciones? → cadena de ⇔; si no, ⊆ y ⊇ por separado.",
  camino:"Mirá qué te da la hipótesis: una derivación → trabajás con derivaciones; modelos → semántica, y cruzás con completitud (⊨ → ⊢) o corrección (⊢ → ⊨); hay que mostrar que algo NO existe → absurdo; un «no deriva» difícil directo → contrarrecíproco.",
  existe:"«Existe» o afirmación falsa → proponé un testigo o un contraejemplo. Probá primero los típicos: ⊥ y ¬⊥, ∅, {⊥}, un elemento, P = ∅.",
  prop:"Si la hipótesis tiene una propiedad con resultados conocidos (maximal, completo, teoría), pasala primero a esa propiedad (maximal ⇒ completo ⇒ un solo modelo).",
  todo:"Un «para todo» (toda φ, toda v, todo modelo) → tomá uno cualquiera y no elijas nada concreto.",
  leer:"Antes de armar o verificar una estructura, traducí cada fórmula a palabras: qué exige y cuántos elementos pide.",
  casos:"Si son pocas opciones posibles, revisalas todas: análisis de casos.",
  eq:"Equivalencia: una v cualquiera y las cláusulas, o una cadena de equivalencias conocidas si la letra lo sugiere.",
  vf:"Antes de probar, buscá un contraejemplo típico rápido (⊥ y ¬⊥, ∅, {⊥}). Si aparece, es FALSA; si todos fallan por la misma razón, esa razón es la prueba.",
  cx:"Elegí el ejemplo típico que cumple TODAS las condiciones a la vez: descartá los que rompen una.",
  cons:"Γ ⊨ φ se prueba, por defecto, con modelos: sea v (o M) un modelo cualquiera de Γ y llegá a que φ vale. Derivar y usar corrección también sirve y es lo mismo de válido: conviene cuando las hipótesis se combinan directo con reglas (∀, →, ∧) y la derivación es corta (nota #179).",
  consist:"Consistente = NO deriva ⊥ (definición). Probarlo directo es difícil: se da un modelo, y por corrección no puede derivar ⊥. Al revés, para INconsistente se deriva ⊥ (o se muestra que no tiene modelos y se usa completitud).",
  compl:"Completo = consistente y decide toda φ (Γ ⊢ φ o Γ ⊢ ¬φ) (definición) ⇔ tiene EXACTAMENTE UN modelo (resultado probado). Para probar completo, lo más corto suele ser ver que hay una sola valuación; para «no completo», dar dos modelos que difieran.",
  cam:"Elegí el camino por la PISTA del enunciado: (1) hay que mostrar que algo NO se deriva (consistente, ⊬, ∉ Cons) → modelos + corrección; (2) el conjunto está dado por valuaciones o estructuras concretas → modelos; (3) las fórmulas chocan directo con reglas (⊥, ¬¬⊥, un ∀ que se instancia) → derivación corta; (4) la letra o la hipótesis ya da una derivación → derivaciones.",
  jus:"Mirá qué cambió entre la línea anterior y esta: se abrió una definición → «def. X»; se pasó de ⊢ a ⊨ → corrección; de ⊨ a ⊢ → completitud; se calculó un conectivo → «cláusula»; no hay casos que revisar → vacuamente."},
  RT={inc:"igu",igu:"igu",iff:"igu",vacio:"camino",sem:"camino",der:"camino",contra:"camino",corr:"camino",existe:"existe",falsa:"existe",unico:"camino",
   maxi:"prop",teo:"prop",cad:"prop",todo:"todo",cons:"cons",chain:"camino",leer:"leer",verif:"leer",casos:"casos",eq:"eq",cadeq:"eq"},
  RTC=c=>/\bcompleto\b/.test(c.t)&&["unico","todo"].includes(TP(c)[0])?"compl"/* 7/12 nota #185 */:/\bconsistente\b/.test(c.t)&&!/maximal/.test(c.t)&&TP(c)[0]=="existe"?"consist"/* nota #186 */:c.id[0]=="a"&&["todo","inc"].includes(TP(c)[0])&&/ = /.test(c.t)?"igu"/* solo enunciados teóricos tipo «X = Y» (no «v(p) = 1» de un ejercicio) *//* parece igualdad (Mod(∅) = todas, Γ = PROP): la regla del «=» es la que ayuda */:RT[TP(c)[0]],
  regla=(c,k)=>(HIP[c.id]&&k!="cam"&&k!="vf"?"Parte de un ejercicio: lo probado antes es HIPÓTESIS. Escribí hipótesis y objetivo como fórmulas y buscá la que falta (muchas veces la hipótesis ya ES lo que falta). ":"")+(k=="ho"||k=="hf"?"":k=="cam"?RG.cam:k=="vf"||k=="cx"||k=="jus"?RG[k]:RG[RTC(c)]||"");
 /* QUÉ ES CADA SÍMBOLO (6/12, nota #175: «no me queda claro qué es K; ¿un tipo de similaridad?»): si el enunciado usa un símbolo que no se define
    en la tarjeta, la definición va arriba, a la vista (pestaña) y en la explicación (Principal). */
 /* LETRA DEL EJERCICIO (7/12, notas #180 y #181: «no sé cuál es α ni β, no está esa info en la tarjeta»): en las partes de examen (e…) se muestran
    las definiciones de la letra (α, β, Γ, la estructura…), sacadas de LGRAW: las líneas de la letra que no son partes («a.», «b)», «1.»…). */
 const LETRA=c=>{const m=/^arranque: ([A-Z][a-z]+\d\d|[12]P\d\d) (\d)([a-e])?/.exec(c.t||"");if(!m||typeof LGRAW=="undefined")return"";
   const r=LGRAW.find(r=>r.G.startsWith(m[1]+" · Ej. "+m[2])&&r.L&&r.L.length>1);if(!r)return"";
   /* 7/12, nota #187: sin recorte de largo (se cortaba la Observación 2). Las partes del ejercicio NO van acá: lo que una parte anterior
      probó va como HIPÓTESIS (HIP), escrito como fórmula. */
   return r.L.slice(1).filter(x=>!/^\s*([a-e]|[ivx]+|\d)[\.\)]\s/.test(x)).join(" ")};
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
 /* ETAPAS EN FÓRMULAS PARA PARTES CON HIPÓTESIS (7/12, Luca sobre Jul26 4d: «sigo sin entender»; las etapas genéricas —tipo de enunciado y
    arranque de la tabla— no enseñaban la resolución, y ψ = p0 no aparecía en ninguna). En las partes que usan otras, las dos etapas son:
    ho = traducir el OBJETIVO a una fórmula (con el resultado del curso que lo traduce, y su porqué), y
    hf = comparar con lo que TENÉS (hipótesis) y decidir qué FALTA (muchas veces nada: la hipótesis ya es la fórmula).
    Formato: [pregunta, correcta, por qué, [distractor, por qué no], …]. */
 const HF={
 e14:[["Objetivo en fórmula: Cons(∆ ∪ {ψ}) es consistente maximal ⇔ …","∆ ∪ {ψ} es completo","Resultado del curso (práctico 5, ej. 7): Cons(Σ) es consistente maximal ⇔ Σ es completo. Completo ya incluye consistente (Observación 2 de la letra). Por qué vale ⇐: Cons(Σ) deriva lo mismo que Σ, así que es consistente; y si φ ∉ Cons(Σ), entonces Σ ⊬ φ, por completo Σ ⊢ ¬φ, o sea ¬φ ∈ Cons(Σ), y agregar φ da φ y ¬φ: inconsistente. Eso es maximal.",["∆ ∪ {ψ} es consistente maximal","Pide de más: Σ no tiene que ser maximal; alcanza con completo para que Cons(Σ) lo sea."],["∆ ∪ {ψ} es consistente","No alcanza: ∆ es consistente y no completo (no decide p0), y Cons(∆) no es maximal."]],
  ["Tenés: ∆ ∪ {p0} es completo. Para que ∆ ∪ {ψ} sea completo, falta…","nada: con ψ = p0 es justo la hipótesis","En la hoja: ψ = p0 ⇒ (parte c) ∆ ∪ {ψ} es completo ⇒ (práctico 5, ej. 7) Cons(∆ ∪ {ψ}) es consistente maximal. La decisión es reconocer que el objetivo, traducido, ya está entre tus hipótesis.",["probar que ∆ ∪ {ψ} es consistente","Completo ya incluye consistente (Observación 2): la parte c ya lo dio."],["buscar una ψ que deje una sola valuación","Eso es rehacer la parte c: ya la tenés como hipótesis."]]],
 e13:[["Objetivo en fórmula: ∆ ∪ {p0} es completo ⇔ …","hay UNA SOLA valuación v con v(∆ ∪ {p0}) = 1","Resultado del curso (práctico 5, ej. 17, caracterización semántica): Σ completo ⇔ exactamente una valuación satisface Σ. Conviene porque ∆ está dado por valuaciones.",["∆ ∪ {p0} ⊢ φ para toda φ","Eso es inconsistente."],["∆ ∪ {p0} contiene φ o ¬φ para toda φ","Eso es maximal: completo habla de derivar, no de contener."]],
  ["Tenés: v1(∆) = 1 (parte b), y en ∆ no aparece p0. Para existencia y unicidad falta…","v2 (igual a v1 pero con v2(p0) = 1) lo satisface; y toda v que lo satisface tiene v(p0) = 1 y v(pi) = 0 para i ≥ 1","Existencia: v2 coincide con v1 en las letras de ∆ (no tienen p0), así que v2(∆) = 1 por la parte b, y v2(p0) = 1. Unicidad: p0 está en el conjunto, así que v(p0) = 1; y ¬pi ∈ ∆ para i ≥ 1, así que v(pi) = 0. Una valuación queda fijada por sus valores en las letras.",["usar v1 directamente","v1(p0) = 0: no satisface p0."],["probar ∆ ∪ {p0} ⊢ φ o ⊢ ¬φ para cada φ","Es la definición directa: camino largo. Con valuaciones es más corto."]]],
 e7:[["Objetivo en fórmula: Cons(α) NO es consistente maximal ⇔ …","hay σ ∉ Cons(α) con Cons(α) ∪ {σ} consistente","Cons(α) es consistente (tiene modelos); no maximal = se le puede agregar algo de afuera sin volverlo inconsistente.",["Cons(α) es inconsistente","Tiene modelos (partes a y b): es consistente."],["hay σ con σ y ¬σ en Cons(α)","Eso es inconsistente, y no lo es."]],
  ["Tenés: Ma ⊨ α y Ma ⊭ β (parte a); Mb ⊨ α y Mb ⊨ β (parte b). Con σ = β falta…","nada: (a) da β ∉ Cons(α) y (b) da Cons(α) ∪ {β} consistente","(a) con corrección: si α ⊢ β, β valdría en Ma; no vale, así que β ∉ Cons(α). (b): Mb es modelo de Cons(α) ∪ {β} (lo que α deriva vale en Mb por corrección), así que es consistente.",["construir una estructura nueva","Las de a y b ya alcanzan."],["derivar α ⊬ ¬β a mano","Mb ya muestra que β es compatible con α."]]],
 e2:[["Objetivo: la afirmación es FALSA ⇔ …","hay φ tautología y ψ con φ#ψ y ψ NO contingencia","Una afirmación general falsa se rompe con un contraejemplo que cumpla las hipótesis.",["ψ es contingencia para toda ψ","Eso sería VERDADERA."],["hay φ contingencia con φ#ψ","La hipótesis pide φ tautología."]],
  ["Tenés: φ#φ para toda φ (parte a). Con φ = ψ = ¬⊥ falta…","nada: ¬⊥ es tautología, ¬⊥#¬⊥ por (a), y una tautología no es contingencia","La parte a da el # gratis si tomás ψ = φ.",["buscar ψ distinta de φ","Con ψ = φ, la parte a ya da φ#ψ."],["probar v(¬⊥) ≤ v(¬⊥) a mano","Es la parte a."]]],
 e19:[["Objetivo en fórmula: ∆3 NO es consistente maximal. Alcanza con…","∆3 ⊢ ⊥ (inconsistente)","Consistente maximal pide consistente: si ∆3 deriva ⊥, ya no lo es.",["∆3 ⊬ ⊥","Eso dice que es consistente: no niega maximal."],["Γ3 ⊢ ⊥","Γ3 es consistente maximal por hipótesis."]],
  ["Tenés: ¬¬⊥ ⊢ ⊥ (parte b) y Γ3 consistente maximal. Falta…","¬¬⊥ ∈ ∆3: ¬⊥ es teorema, así que ¬⊥ ∈ Γ3 (maximal contiene los teoremas), y su negación está en ∆3","Con ¬¬⊥ ∈ ∆3 y la derivación de b, ∆3 ⊢ ⊥.",["⊥ ∈ Γ3","Γ3 es consistente: ⊥ no está."],["derivar ⊥ de nuevo","La derivación es la de la parte b."]]],
 e21:[["Objetivo en fórmula: Mb ⊨ α y Mb ⊭ β ⇔ …","Mb tiene a lo sumo 2 elementos y no tiene 2 distintos: un solo elemento","α = a lo sumo 2; β falsa = no hay 2 distintos.",["Mb tiene exactamente 2 elementos","Ahí β vale."],["Mb tiene 3 elementos","Falla α."]],
  ["Tenés: M1, de un solo elemento, cumple M1 ⊨ α (parte a). Falta…","solo ver M1 ⊭ β: con un elemento no hay dos distintos","Se reusa M1: Mb = M1.",["construir otra estructura","M1 ya sirve."],["probar M1 ⊨ α","Ya está en la parte a."]]],
 e22:[["Objetivo en fórmula: Mc ⊨ φ y ⊭ φ ⇔ …","φ vale en Mc y falla en alguna estructura","⊭ φ = φ no es válida: hay una estructura donde falla.",["φ falla en Mc","Tiene que valer en Mc."],["φ vale en toda estructura","Eso es ⊨ φ, lo contrario."]],
  ["Tenés: α = «a lo sumo 2 elementos» (a), β = «al menos 2 distintos» (b); Mc tiene 3. Falta…","tomar φ = ¬α: vale en Mc (3 elementos) y falla en M1 (1 elemento)","Las fórmulas que cuentan elementos ya las tenés.",["tomar φ = α","α falla en Mc."],["tomar φ = ¬β","¬β dice «un solo elemento»: falla en Mc."]]],
 e24:[["Objetivo en fórmula: Cons(Γ) ⊆ Th({M1}) ⇔ …","toda φ con Γ ⊢ φ cumple M1 ⊨ φ","Def. Cons (lo que Γ deriva) y Th({M1}) (lo verdadero en M1).",["toda φ con M1 ⊨ φ cumple Γ ⊢ φ","Es la otra inclusión."],["Γ ⊆ Th({M1})","Pide solo Γ, no todo lo que deriva."]],
  ["Tenés: M1 ⊨ Γ (parte a). De Γ ⊢ φ a M1 ⊨ φ falta…","corrección: Γ ⊢ φ ⇒ Γ ⊨ φ, y M1 es modelo de Γ","Γ ⊨ φ = φ vale en todo modelo de Γ; M1 es uno (parte a).",["completitud","Completitud va de ⊨ a ⊢; acá es al revés."],["verificar φ en M1 a mano","φ es cualquiera: no se puede."]]],
 e26:[["Objetivo: Cons(Γ) ≠ Th({M1}) ⇔ …","falla alguna de las dos inclusiones","Igualdad = ⊆ y ⊇.",["Cons(Γ) ⊄ Th({M1})","Esa inclusión vale (parte b)."],["Th({M1}) es inconsistente","Tiene el modelo M1."]],
  ["Tenés: Cons(Γ) ⊆ Th({M1}) (b) y φ = (∀x)f(x) =′ x ∉ Cons(Γ) (c). Falta…","ver φ ∈ Th({M1}): M1 ⊨ (∀x)f(x) =′ x porque f es la identidad","Con eso, φ está en Th({M1}) y no en Cons(Γ): falla ⊇.",["probar Cons(Γ) ⊆ Th({M1})","Ya está (b), y no sirve para FALSA."],["buscar otra sentencia","La de c ya sirve."]]],
 e27:[["Objetivo: Cons(Γ) NO es consistente maximal ⇔ …","hay un consistente que lo contiene estrictamente","Def. maximal: no se puede agrandar sin volverse inconsistente.",["Cons(Γ) es inconsistente","Tiene el modelo M1."],["Cons(Γ) ⊆ Th({M1})","Eso solo es contenido: falta estricto y consistente."]],
  ["Tenés: Cons(Γ) ⊆ Th({M1}) (b) y Cons(Γ) ≠ Th({M1}) (d). Falta…","que Th({M1}) es consistente: tiene el modelo M1 (Th({M}) es consistente maximal, práctico 9, ej. 10)","Con b y d, Cons(Γ) ⊊ Th({M1}), que es consistente: Cons(Γ) no es maximal.",["buscar una sentencia afuera","b y d ya dan la inclusión estricta."],["probar Th({M1}) ⊆ Cons(Γ)","Es falsa (d)."]]],
 e36:[["Objetivo en fórmula: M1 es la única ⇔ …","toda M con U = {◦, •} y M ⊨ Γ es M1","Unicidad: cualquier otra que cumpla resulta ser la misma.",["M1 ⊨ Γ","Eso es existencia: ya está (a)."],["no hay otra con otro universo","El universo está fijo."]],
  ["Tenés: M1 ⊨ φ1 y M1 ⊨ φ2 (parte a). Falta…","tomar M cualquiera con M ⊨ Γ y deducir que su P y su F son las de M1","Cada pieza queda forzada por φ1 y φ2.",["volver a verificar M1","Ya está en a."],["dar otra estructura","Se pide unicidad, no otra."]]],
 e57:[["Objetivo: la implicación es FALSA ⇔ …","hay Γ, Γ′ con ∥Γ∥ ⊆ ∥Γ′∥, Γ′ consistente y Γ inconsistente","Contraejemplo que cumpla la hipótesis y rompa la conclusión.",["Γ′ inconsistente","Γ′ tiene que ser consistente."],["Γ consistente","Γ tiene que fallar."]],
  ["Tenés: Γ = {⊥}, Γ′ = ∅ con ∥Γ∥ ⊆ ∥Γ′∥ (parte a). Falta…","ver que ∅ es consistente y {⊥} no: el mismo par sirve","∅ tiene modelos (toda v); {⊥} no tiene.",["buscar otro par","El de a sirve."],["probar ∥Γ∥ ⊆ ∥Γ′∥","∥{⊥}∥ = ∅: ya está."]]],
 e63:[["Objetivo: la implicación es FALSA ⇔ …","hay φ, ψ con φ ⊨ ψ y ¬φ ⊭ ¬ψ","Contraejemplo que cumpla la hipótesis y rompa la conclusión.",["hay φ, ψ con φ ⊭ ψ","La hipótesis pide φ ⊨ ψ."],["¬φ ⊨ ¬ψ para todo par","Eso la haría verdadera."]],
  ["Tenés: φ = ⊥, ψ = ¬⊥ con φ ⊨ ψ y ψ ⊭ φ (parte a). Falta…","ver ¬⊥ ⊭ ¬¬⊥: v(¬⊥) = 1 y v(¬¬⊥) = 0","¬φ = ¬⊥ y ¬ψ = ¬¬⊥: negar da vuelta los papeles, y el par de a sirve.",["buscar otro par","El de a sirve."],["probar ⊥ ⊨ ¬⊥","Ya está en a."]]]};

 const GLO=[[/\bK′?\b|Th\(K/,"K (y K′): una CLASE de estructuras, o sea un conjunto de estructuras, todas del mismo tipo de similaridad. No es un tipo de similaridad. Th(K) = las sentencias verdaderas en TODAS las estructuras de K."],
  [/∥/,"∥Γ∥: el conjunto de los modelos de Γ (lo mismo que Mod(Γ))."]],
  glo=t=>GLO.filter(([r])=>r.test(t)).map(([,d])=>d).join(" ");
 SWC.forEach(x=>{if(!x.arr)return;{const z=LGARR.find(z=>x.g.endsWith(" · "+z.t)),l=z&&LETRA(z);if(l&&!(x.ex||"").includes("Letra:"))x.ex="Letra: "+l+" "+(x.ex||"")}{const g=glo(x.g);if(g&&!(x.ex||"").includes(g))x.ex="Qué es cada símbolo: "+g+" "+(x.ex||"")}const c=LGARR.find(z=>x.g.endsWith(" · "+z.t));if(!c)return;const r=c.jus?RG.jus:RG[RTC(c)];if(r&&!(x.ex||"").includes("Regla para recordar"))x.ex=(x.ex||"")+" · Regla para recordar: "+r});
 function nueva(c){c=c||by(A.cola[0]);const E=c.jus?["jus"]:/* decisión dentro de un ejercicio: una sola pregunta */(c.vf?["vf"]:[]).concat(c.vf=="FALSA"&&TP(c)[0]=="falsa"?(AMX[c.id]?["cx"]:[1]):AMX[c.id]?[0,"cx"]:[0,1]);/* con ejemplo típico, la etapa «¿cuál ejemplo?» reemplaza a «¿cómo se empieza?» (el arranque ES elegir el ejemplo) *//* si ya dijiste FALSA y el tipo es «afirmación falsa», preguntar el tipo sería regalarlo */if(HF[c.id]&&!c.jus){E.length=0;if(c.vf)E.push("vf");E.push("ho","hf")}else if(AMC[c.id]){const p=E.indexOf(0)>=0?E.indexOf(0)+1:E.indexOf("vf")+1;E.splice(p,0,"cam")}/* 7/12 (Luca: «la idea era AGREGAR una decisión»): el camino va DESPUÉS de qué hay que mostrar y antes del arranque; no reemplaza ninguna etapa */
 Q={c,E,i:0,k:E[0],o:opts(c,E[0]),sel:null,bien:true,t0:Date.now()}}
 /* 6/12 (Luca: «cuando se da la respuesta, que se resalte en la tabla de arranques»): la tabla sale de AMT (los mismos tipos que las opciones); al
    responder se abre y se pinta la fila del tipo correcto (verde) y, si te equivocaste, la del que elegiste (rojo). */
 const TABLA=()=>{const ok=Q&&Q.sel!=null&&!["vf","cx","jus","cam"].includes(Q.k)?TP(Q.c)[0]:null,bad=Q&&Q.sel!=null&&!["vf","cx","jus","cam"].includes(Q.k)&&!Q.o[Q.sel].ok?Q.o[Q.sel].tp:null;
  return Object.entries(AMT).map(([k,[a,b]])=>`<tr style="${k==ok?"background:var(--okbg);font-weight:600":k==bad?"background:var(--badbg)":""}"><td style="padding:3px 6px">${esc(a)}</td><td style="padding:3px 6px">${esc(b)}</td></tr>`).join("")};
 function draw(){if(!PM&&!Q&&!A.cola.length){V.innerHTML=`<div class="card"><b>🧭 Decisiones</b><p>✓ No te queda nada pendiente para hoy: cada tarjeta vuelve cuando le toca el repaso.</p><button class="btn pri big" data-am="todo">Seguir practicando igual</button></div>`;return}if(!Q)nueva();window.AMCUR=Q.c;/* noteCur (nucleo.js) y el botón 📋 */const c=Q.c,st=A.st[c.id]||[0,0],h=A.hoy;
  const bt=Q.o.map((o,i)=>{let cl="btn opt";if(Q.sel!=null){if(o.ok)cl+=" ok";else if(i==Q.sel)cl+=" no"}return`<button class="${cl}" data-am="o" data-v="${i}">${esc(o.t)}</button>`}).join("");
  let fb="";if(Q.sel!=null){const s=Q.o[Q.sel],g=Q.o.find(o=>o.ok);fb=`<div class="card" style="margin-top:8px"><b>${s.ok?"✓ Bien.":"✗ No."}</b> ${s.ok?"":esc(s.r)+"<br>"}<b>Va:</b> ${esc(g.t)}. ${esc(g.r)}${regla(Q.c,Q.k)?`<div style="margin-top:6px;padding:6px 8px;border-left:3px solid var(--acc,#888);font-size:14px">📌 <b>Regla para recordar:</b> ${esc(regla(Q.c,Q.k))}</div>`:""}</div><button class="btn pri big" data-am="sig" style="margin-top:8px">${Q.i<Q.E.length-1?(Q.E[Q.i+1]=="ho"?"Siguiente: el objetivo en fórmula":Q.E[Q.i+1]=="hf"?"Siguiente: qué falta":Q.E[Q.i+1]=="cam"?"Siguiente: qué camino":Q.E[Q.i+1]==0?"Siguiente: qué tipo es":Q.E[Q.i+1]=="cx"?"Siguiente: qué ejemplo":"Siguiente: cómo empezás"):"Otra tarjeta"}</button>`}
  V.innerHTML=(PM&&typeof mtBar=="function"?`<div class="card">${mtBar()}</div>`/* 7/12 (Luca: «ya no se ve la meta»): la barra de la meta va en Principal para cualquier tipo de tarjeta */:"")+(PM?`<div class="card"><b>🧭 Decisión</b> <span class="mut">· ${(()=>{const w=swOf(c);return w&&mtFinC(w)?"repaso espaciado: no suma a la meta (ya la terminaste)":"nueva: suma 1 a la meta"})()}</span></div>`:"")+`<div class="card"${PM?' style="display:none"':""}><div class="row between"><b>🧭 Decisiones</b><span class="mut">hoy ${h[1]}/${h[2]} bien · esta tarjeta ${st[0]}/${st[1]}</span></div>
   <p class="mut" style="margin:6px 0 0;font-size:13px">Todas las decisiones clave: veredicto, tipo de enunciado, por dónde empezar, qué ejemplo elegir y qué justifica cada paso. En Principal salen como fichas, en la tanda del día.</p></div>
   <div class="card"><div class="lbl">${c.jus?"Decisión dentro de un ejercicio":"Hay que probar"}</div>${(()=>{const rx=Q.sel!=null?datoRx(c,Q.k):null,en=c.jus?c.p.replace(/^Ejercicio: /,""):c.t.replace(/^arranque: /,""),le=LETRA(c),hp=HIP[c.id]||[];
    if(rx&&!new RegExp(rx.source).test(en+" "+le+" "+hp.join(" ")))console.warn("⚠ dato no encontrado en la tarjeta",c.id,Q.k);/* control: tarjeta incompleta */
    return (hp.length?`<div style="margin:4px 0;padding:6px 8px;border-left:4px solid #16a34a;background:rgba(22,163,74,.08)">🧷 <b>Tenés (hipótesis, ya probado):</b><ul style="margin:2px 0 0 18px;padding:0">${hp.map(h=>`<li>${marca(h,rx)}</li>`).join("")}</ul></div><div class="lbl" style="margin-top:6px">🎯 Objetivo (lo que falta)</div>`:"")+`<h2 style="margin:4px 0">${marca(en,rx)}</h2>`+(le?(hp.length?`<details style="margin:4px 0;font-size:14px"><summary>📄 Datos de la letra</summary>${marca(le,rx)}</details>`:`<p style="margin:4px 0;font-size:14px;padding:6px 8px;border:1px solid var(--line,#ccc);border-radius:6px">📄 <b>Letra:</b> ${marca(le,rx)}</p>`):"")})()}${glo(c.t)?`<p class="mut" style="margin:2px 0;font-size:13px">📖 ${esc(glo(c.t))}</p>`:""}
   ${c.vf&&Q.k!="vf"?`<p style="margin:4px 0"><span class="mut">Veredicto:</span> ${esc(c.vf)}</p>`:""}
   ${Q.k==1?`<p style="margin:4px 0"><span class="mut">Hay que mostrar:</span> ${esc(sl(c,0)[0])} <span class="mut">(${esc(AMT[TP(c)[0]][0])})</span></p>`:""}
   <div class="lbl" style="margin-top:8px">${Q.i+1}/${Q.E.length} · ${Q.k=="jus"?"Elegí":Q.k=="cam"?"¿Qué camino conviene acá: modelos o derivaciones?":Q.k=="vf"?"¿Verdadera o falsa?":Q.k=="ho"||Q.k=="hf"?esc(HF[c.id][Q.k=="ho"?0:1][0]):Q.k=="cx"?"¿Qué ejemplo típico elegís?":Q.k==0?"¿Qué tipo de enunciado es? (qué hay que mostrar)":"¿Cómo se empieza?"}</div>${bt}${fb}${typeof cardNote=="function"?cardNote():""}</div>
   <details class="card"${Q.sel!=null?" open":""}><summary>Tabla de arranques por tipo</summary><table style="width:100%;font-size:13px;border-collapse:collapse">${TABLA()}</table></details>`}
 function elegir(i){if(Q.sel!=null)return;Q.sel=i;const ok=!!Q.o[i].ok;if(!ok)Q.bien=false;draw()}
 function sig(){if(Q.i<Q.E.length-1){Q.i++;Q.k=Q.E[Q.i];Q.o=opts(Q.c,Q.k);Q.sel=null;draw();return}
  const c=Q.c,st=A.st[c.id]=A.st[c.id]||[0,0];st[1]++;A.hoy[2]++;if(Q.bien){st[0]++;A.hoy[1]++}
  /* 6/12 (Luca: «¿calculás tiempo con el múltiple opción?»): tiempo por tarjeta, de que aparece a que se pasa a la siguiente; tope de 3 min por
     tarjeta para no contar pausas. A.dias[fecha] = [tarjetas, bien, segundos] (lo leen diagnostico.py y el análisis de progreso). */
  {const sec=Math.min(180,Math.round((Date.now()-(Q.t0||Date.now()))/1000)),D=A.dias||(A.dias={}),d=D[TD()]||(D[TD()]=[0,0,0]);d[0]++;if(Q.bien)d[1]++;d[2]+=sec}
  /* 6/12: responder las dos preguntas TERMINA la tarjeta para la meta (con o sin errores, como en Principal): misma marca S2.cf y fecha en S2.mt.fd */
  /* 7/12 (Luca: «deben sumar solo cuando hago todos sus pasos bien; si no, vuelven en un rato con repetición espaciada»): la tarjeta queda
     TERMINADA (meta) solo si todas sus etapas salieron bien. Si no: repetición espaciada a 0 y vuelve en la misma sesión (AMRET en Principal,
     3 lugares después en la pestaña). */
  if(!Q.bien&&PM){const w=swOf(c);if(w){if(SPACK.length)SPACK.splice(Math.min(3,SPACK.length),0,w);else(window.AMRET=window.AMRET||[]).push(w.id)}}
  {const sw=Q.bien&&SWC.find(x=>x.arr&&x.g.endsWith(" · "+c.t));if(sw&&!(S2.cf||{})[sw.id]){(S2.cf=S2.cf||{})[sw.id]=1;const M=S2.mt||(S2.mt={rd:{}}),FD=M.fd||(M.fd={});if(!FD[sw.id])FD[sw.id]=TD();SV2();mtHoy()}}
  {const w=swOf(c);if(w){krRec(w,Q.bien);if(Q.bien)(S2.kok=S2.kok||{})[w.id]=1;SV2()}}/* repetición espaciada compartida con Principal */
  if(PM){PM=false;Q=null;sv();swNew();return}/* en Principal: sigue la tanda o el ejercicio que toque */
  A.cola.shift();if(!Q.bien)A.cola.splice(Math.min(3,A.cola.length),0,c.id);sv();Q=null;draw()}
 window.amOpen=function(){PM=false;ld();Q=null;draw()};
 /* 6/12 (Luca: «son los de múltiple opción metidos en fichas y no suben el contador; quiero que la ventana principal muestre distintos tipos de
    tarjetas, no que adapte todas a fichas»): en Principal, una tarjeta de decisión (c.arr) se juega en SU formato, múltiple opción, con la misma
    devolución y regla para recordar. Al terminar marca la tarjeta (meta, repetición espaciada) y Principal sigue con swNew(). nucleo.js la llama
    desde swDraw. */
 window.amPrincipal=function(sw){const c=LGARR.find(z=>sw.g.endsWith(" · "+z.t));if(!c)return false;if(!A)ld();PM=true;Q=null;nueva(c);draw();return true};
 /* 6/12 (Luca: «no hay lugar para hacer anotaciones»): «Guardar nota» y el 📋, como en flash.js (nucleo.js solo atiende Principal) */
 V.addEventListener("click",ev=>{if(TAB!=11)return;const b=ev.target.closest('[data-w="nsv"]');if(!b)return;const tc=V.querySelector('textarea[data-note="card"]');if(!tc)return;const e=cneGet(1),v=tc.value.trim();if(v)e.note=v;else delete e.note;SVE();if(typeof ghSync=="function")ghSync();const m=$("nsvm");if(m)m.textContent=v?"Guardada ✓":"Nota borrada"});
 window.addEventListener("click",e=>{if((TAB!=11&&!PM)||!e.target.closest("#cpc"))return;/* en window (captura): corre ANTES que el 📋 de nucleo.js, que está en document *//* 7/12: también en Principal (PM), si no copiaba solo la barra de la meta */e.stopImmediatePropagation();e.preventDefault();const t=`[${PM?"Principal · decisión":"Decisiones"} · ${Q?Q.c.id+" · "+Q.c.t:"sin tarjeta"}]\n`+(V.innerText||V.textContent);const b=$("cpc");try{navigator.clipboard.writeText(t).then(()=>{b.textContent="✓";setTimeout(()=>b.textContent="📋",1500)},()=>prompt("Copiá este texto:",t))}catch(_){prompt("Copiá este texto:",t)}},true);
 V.addEventListener("click",ev=>{if(TAB!=11&&!PM)return;const b=ev.target.closest("[data-am]");if(!b)return;if(b.dataset.am=="o")elegir(+b.dataset.v);else if(b.dataset.am=="sig")sig();else if(b.dataset.am=="todo"){A.cola=armaCola(true);draw()}});
 /* tab(): el núcleo conoce 0–9 y flash.js agrega el 10; acá se envuelve para el 11, igual que en flash.js */
 {const _tab=tab;tab=function(i){const b=$("t11");if(b)b.className="btn tab"+(i==11?" on":"");if(i!=11)return _tab(i);_tab(5);if(SWM!=3)swMode(3);/* S2 = estado de Principal (meta), como en flash.js */TAB=11;
   ["t0","t1","t2","t3","t4","t5","t6","t7","t8","t9","t10"].forEach(j=>{const x=$(j);if(x)x.className="btn tab"});const y=$("t11");if(y)y.className="btn tab on";amOpen()};
  const b=$("t11");if(b)b.onclick=()=>tab(11)}})();
