/* PESTAÑA «ARRANQUES» (t11) — 6/12, pedido de Luca: «estas tarjetas de por dónde empezar quiero que tengan su propia sección de múltiple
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
(()=>{if(typeof LGARR=="undefined")return;const KEY="ar1";let A=null,Q=null;
 const ld=()=>{try{A=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){A=null}A=A||{};A.st=A.st||{};const ids=LGARR.map(c=>c.id);
  A.cola=(A.cola||[]).filter(i=>ids.includes(i));ids.forEach(i=>{if(!A.cola.includes(i))A.cola.push(i)});const t=TD();if(!A.hoy||A.hoy[0]!=t)A.hoy=[t,0,0]},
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
  a29:["eq",["todo"]],a30:["cons",["todo"]],a31:["existe",[]],a32:["existe",["vacio"]]};
 function opts(c,k){if(k=="vf"){const z=c.sl.find(z=>typeof z!="string"&&z[2]=="veredicto");return mez([{t:z[0],ok:1,r:z[1]},{t:z[3][0],r:z[3][1]}])}
  const [tp,alt]=TP(c),no=new Set([tp].concat(alt)),otros=mez(Object.keys(AMT).filter(t=>!no.has(t))).slice(0,3),
   caso=k==0?"Acá hay que mostrar: "+sl(c,0)[0]+". "+sl(c,0)[1]:"Acá se empieza: "+sl(c,1)[0]+". "+sl(c,1)[1];
  return mez([{t:AMT[tp][k],ok:1,r:caso,tp}].concat(otros.map(t=>({t:AMT[t][k],tp:t,r:k==0?"Ese tipo es otro: "+AMT[t][0]+" se empieza con «"+AMT[t][1]+"»; acá no aplica.":"Ese arranque es para "+AMT[t][0]+"."}))))}
 /* Etapas: [vf,] tipo (0), arranque (1). Con veredicto (partes de examen de V o F), primero se decide si es verdadera o falsa. */
 function nueva(){const c=by(A.cola[0]),E=(c.vf?["vf"]:[]).concat(c.vf=="FALSA"&&TP(c)[0]=="falsa"?[1]:[0,1]);/* si ya dijiste FALSA y el tipo es «afirmación falsa», preguntar el tipo sería regalarlo */Q={c,E,i:0,k:E[0],o:opts(c,E[0]),sel:null,bien:true,t0:Date.now()}}
 /* 6/12 (Luca: «cuando se da la respuesta, que se resalte en la tabla de arranques»): la tabla sale de AMT (los mismos tipos que las opciones); al
    responder se abre y se pinta la fila del tipo correcto (verde) y, si te equivocaste, la del que elegiste (rojo). */
 const TABLA=()=>{const ok=Q&&Q.sel!=null&&Q.k!="vf"?TP(Q.c)[0]:null,bad=Q&&Q.sel!=null&&Q.k!="vf"&&!Q.o[Q.sel].ok?Q.o[Q.sel].tp:null;
  return Object.entries(AMT).map(([k,[a,b]])=>`<tr style="${k==ok?"background:var(--okbg);font-weight:600":k==bad?"background:var(--badbg)":""}"><td style="padding:3px 6px">${esc(a)}</td><td style="padding:3px 6px">${esc(b)}</td></tr>`).join("")};
 function draw(){if(!Q)nueva();window.AMCUR=Q.c;/* noteCur (nucleo.js) y el botón 📋 */const c=Q.c,st=A.st[c.id]||[0,0],h=A.hoy;
  const bt=Q.o.map((o,i)=>{let cl="btn opt";if(Q.sel!=null){if(o.ok)cl+=" ok";else if(i==Q.sel)cl+=" no"}return`<button class="${cl}" data-am="o" data-v="${i}">${esc(o.t)}</button>`}).join("");
  let fb="";if(Q.sel!=null){const s=Q.o[Q.sel],g=Q.o.find(o=>o.ok);fb=`<div class="card" style="margin-top:8px"><b>${s.ok?"✓ Bien.":"✗ No."}</b> ${s.ok?"":esc(s.r)+"<br>"}<b>Va:</b> ${esc(g.t)}. ${esc(g.r)}</div><button class="btn pri big" data-am="sig" style="margin-top:8px">${Q.i<Q.E.length-1?(Q.E[Q.i+1]==0?"Siguiente: qué tipo es":"Siguiente: cómo empezás"):"Otra tarjeta"}</button>`}
  V.innerHTML=`<div class="card"><div class="row between"><b>🧭 Arranques</b><span class="mut">hoy ${h[1]}/${h[2]} bien · esta tarjeta ${st[0]}/${st[1]}</span></div>
   <p class="mut" style="margin:6px 0 0;font-size:13px">Reconocer el tipo de enunciado y elegir por dónde empezar. En Principal salen como fichas, en la tanda del día.</p></div>
   <div class="card"><div class="lbl">Hay que probar</div><h2 style="margin:4px 0">${esc(c.t.replace(/^arranque: /,""))}</h2>
   ${c.vf&&Q.k!="vf"?`<p style="margin:4px 0"><span class="mut">Veredicto:</span> ${esc(c.vf)}</p>`:""}
   ${Q.k==1?`<p style="margin:4px 0"><span class="mut">Hay que mostrar:</span> ${esc(sl(c,0)[0])} <span class="mut">(${esc(AMT[TP(c)[0]][0])})</span></p>`:""}
   <div class="lbl" style="margin-top:8px">${Q.i+1}/${Q.E.length} · ${Q.k=="vf"?"¿Verdadera o falsa?":Q.k==0?"¿Qué tipo de enunciado es? (qué hay que mostrar)":"¿Cómo se empieza?"}</div>${bt}${fb}${typeof cardNote=="function"?cardNote():""}</div>
   <details class="card"${Q.sel!=null?" open":""}><summary>Tabla de arranques por tipo</summary><table style="width:100%;font-size:13px;border-collapse:collapse">${TABLA()}</table></details>`}
 function elegir(i){if(Q.sel!=null)return;Q.sel=i;const ok=!!Q.o[i].ok;if(!ok)Q.bien=false;draw()}
 function sig(){if(Q.i<Q.E.length-1){Q.i++;Q.k=Q.E[Q.i];Q.o=opts(Q.c,Q.k);Q.sel=null;draw();return}
  const c=Q.c,st=A.st[c.id]=A.st[c.id]||[0,0];st[1]++;A.hoy[2]++;if(Q.bien){st[0]++;A.hoy[1]++}
  /* 6/12 (Luca: «¿calculás tiempo con el múltiple opción?»): tiempo por tarjeta, de que aparece a que se pasa a la siguiente; tope de 3 min por
     tarjeta para no contar pausas. A.dias[fecha] = [tarjetas, bien, segundos] (lo leen diagnostico.py y el análisis de progreso). */
  {const sec=Math.min(180,Math.round((Date.now()-(Q.t0||Date.now()))/1000)),D=A.dias||(A.dias={}),d=D[TD()]||(D[TD()]=[0,0,0]);d[0]++;if(Q.bien)d[1]++;d[2]+=sec}
  /* 6/12: responder las dos preguntas TERMINA la tarjeta para la meta (con o sin errores, como en Principal): misma marca S2.cf y fecha en S2.mt.fd */
  {const sw=SWC.find(x=>x.arr&&x.g.endsWith(" · "+c.t));if(sw&&!(S2.cf||{})[sw.id]){(S2.cf=S2.cf||{})[sw.id]=1;const M=S2.mt||(S2.mt={rd:{}}),FD=M.fd||(M.fd={});if(!FD[sw.id])FD[sw.id]=TD();SV2();mtHoy()}}
  A.cola.shift();const n=A.cola.length,pos=Q.bien?Math.max(3,Math.round(n*.6)):Math.min(3,n);A.cola.splice(pos,0,c.id);sv();Q=null;draw()}
 window.amOpen=function(){ld();Q=null;draw()};
 /* 6/12 (Luca: «no hay lugar para hacer anotaciones»): «Guardar nota» y el 📋, como en flash.js (nucleo.js solo atiende Principal) */
 V.addEventListener("click",ev=>{if(TAB!=11)return;const b=ev.target.closest('[data-w="nsv"]');if(!b)return;const tc=V.querySelector('textarea[data-note="card"]');if(!tc)return;const e=cneGet(1),v=tc.value.trim();if(v)e.note=v;else delete e.note;SVE();if(typeof ghSync=="function")ghSync();const m=$("nsvm");if(m)m.textContent=v?"Guardada ✓":"Nota borrada"});
 document.addEventListener("click",e=>{if(TAB!=11||!e.target.closest("#cpc"))return;e.stopImmediatePropagation();e.preventDefault();const t=`[Arranques · ${Q?Q.c.id+" · "+Q.c.t:"sin tarjeta"}]\n`+V.innerText;const b=$("cpc");try{navigator.clipboard.writeText(t).then(()=>{b.textContent="✓";setTimeout(()=>b.textContent="📋",1500)},()=>prompt("Copiá este texto:",t))}catch(_){prompt("Copiá este texto:",t)}},true);
 V.addEventListener("click",ev=>{if(TAB!=11)return;const b=ev.target.closest("[data-am]");if(!b)return;if(b.dataset.am=="o")elegir(+b.dataset.v);else if(b.dataset.am=="sig")sig()});
 /* tab(): el núcleo conoce 0–9 y flash.js agrega el 10; acá se envuelve para el 11, igual que en flash.js */
 {const _tab=tab;tab=function(i){const b=$("t11");if(b)b.className="btn tab"+(i==11?" on":"");if(i!=11)return _tab(i);_tab(5);if(SWM!=3)swMode(3);/* S2 = estado de Principal (meta), como en flash.js */TAB=11;
   ["t0","t1","t2","t3","t4","t5","t6","t7","t8","t9","t10"].forEach(j=>{const x=$(j);if(x)x.className="btn tab"});const y=$("t11");if(y)y.className="btn tab on";amOpen()};
  const b=$("t11");if(b)b.onclick=()=>tab(11)}})();
