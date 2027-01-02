/* SECCIONES (Errores está en errores.js): Practicar (la cola) · Progreso (árbol de progreso: las tarjetas con sus previas) · Decisiones (árbol de decisiones: condición → método).
   Pedido de Luca, 17/12: «No está la sección árbol de progreso, ni el árbol de decisiones». Las aristas se calculan de `usa`; acá no se escriben. */
/* Camino del árbol que se practica en un ejercicio completo: «@tema concepto» (o «@tema prueba|concepto») es la primera parte que tiene una idea de ese concepto */
Object.values(ARBOL).forEach(R=>R.forEach(([,C])=>C.forEach(c=>{const m=c[3].match(/^@(\w+) (?:(\w+)\|)?(.+)$/);if(!m)return;const p=PAT.find(p=>p.serie&&p.tema==m[1]&&(!m[2]||p.id.startsWith(m[2]+"-"))&&(p.m?ideasDe(p.m):p.g.I).some(i=>i.con==m[3]));if(p)c[3]=p.id})));
const SERIE=p=>p.id.replace(/(-t\d+)?-\d+$/,""),ES_EX=p=>p.tipo=="ejercicio";
/* fallada = la última vez salió mal. Se avisa aunque antes se haya aprendido. */
const estado=p=>est(p)&&(est(p).b==0||!aprendida(p))?"mal":aprendida(p)?est(p).b==4?"fija":"bien":disponible(p)?"libre":"trabada";
const SIMB={mal:"!",fija:"★",bien:"✓",libre:"",trabada:"🔒"},DICE={mal:"con errores",fija:"fija (caja 4)",bien:"aprendida",libre:"disponible",trabada:"bloqueada"};
const nom=id=>(NOMBRE[id]||id).replace("-/","").replace(":/",":").replace("/"," ");

/* --- lugar de cada nodo: fila = después de todas sus previas, 4 por fila; dentro de la fila, el orden con menos cruces --- */
const COL=90,FIL=86,PLANO={};
/* Un tema largo se parte en tramos. Las previas de otro tramo no se dibujan (en un solo dibujo, 2a tenía 13 cruces): se marcan al tocar y las dice la ficha. */
const TRAMOS={"2a":[["Elegir el algoritmo",/^alg-/],["Paquetes: recorrer",/^paq-(sumar|filtrar|niveles|encontrar|accion|armar|asociado)-/],["Paquetes: buscar, crear y borrar",/^paq-(delegar|crear|baja|cascada|singleton|mismo|existe|subtipo)-/]],"2b":[["",/^(?!paq-)/],["Paquetes que se repiten",/^paq-/]]},tramos=t=>TRAMOS[t]||[["",/./]];
function cruces(N,A){const pt=id=>[N[id].c*COL+45,N[id].f*FIL+22],g=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let x=0,tapa=0,largo=0;
 const S=A.map(([a,b])=>[a,b,pt(a),pt(b)]);
 S.forEach(([a,b,p,q],i)=>{largo+=Math.abs(p[0]-q[0])/COL;for(let j=0;j<i;j++){const[c,d,r,s]=S[j];if(a==c||a==d||b==c||b==d)continue;if(g(p,q,r)*g(p,q,s)<0&&g(r,s,p)*g(r,s,q)<0)x++}
  for(const id in N)if(N[id].f>N[a].f&&N[id].f<N[b].f){const y=N[id].f*FIL+30,X=p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]);if(Math.abs(X-(N[id].c*COL+45))<34)tapa++}});
 return{x,tapa,costo:x*8+tapa*10+largo}}
function plano(t,re=/./){const K=t+re;if(PLANO[K])return PLANO[K];const L=PAT.filter(p=>p.tema==t&&!ES_EX(p)&&re.test(p.id)),I=new Set(L.map(p=>p.id)),us=p=>p.usa.filter(u=>I.has(u));
 const llega=(a,b)=>us(PID[b]).some(u=>u==a||llega(a,u)); /* aristas necesarias: si A → B → C, no se dibuja A → C */
 const A=[];L.forEach(p=>us(p).forEach(u=>{if(!us(p).some(w=>w!=u&&llega(u,w)))A.push([u,p.id])}));
 const alto=id=>1+Math.max(0,...A.filter(a=>a[0]==id).map(a=>alto(a[1]))),N={},fila=[],sola=id=>!A.some(a=>a.includes(id));let Q=L.map(p=>p.id).filter(id=>!sola(id)).sort((a,b)=>alto(b)-alto(a));const solas=L.map(p=>p.id).filter(sola); /* las sueltas, al final: en el medio tapaban líneas */
 for(let f=0;Q.length;f++){fila[f]=Q.filter(id=>A.every(a=>a[1]!=id||N[a[0]]&&N[a[0]].f<f)).slice(0,4);fila[f].forEach(id=>N[id]={f,c:0});Q=Q.filter(id=>!N[id])}
 for(let i=0;i<solas.length;i+=4){fila.push(solas.slice(i,i+4));fila[fila.length-1].forEach(id=>N[id]={f:fila.length-1,c:0})}
 const per=a=>a.length<2?[a]:a.flatMap((x,i)=>per([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r])),P=per([0,1,2,3]),r=azar(7);let mejor=null;
 for(let k=0;k<24;k++){fila.forEach(F=>{const q=r.de(P);F.forEach((id,i)=>N[id].c=q[i])});
  for(let v=0;v<6;v++){let cambio=0;fila.forEach(F=>{const viejo=F.map(id=>N[id].c);let b=viejo,m=cruces(N,A).costo;P.forEach(q=>{F.forEach((id,i)=>N[id].c=q[i]);const c=cruces(N,A).costo;if(c<m-1e-9){m=c;b=q.slice(0,F.length);cambio=1}});F.forEach((id,i)=>N[id].c=b[i])});if(!cambio)break}
  const c=cruces(N,A);if(!mejor||c.costo<mejor.k.costo)mejor={k:c,N:JSON.parse(JSON.stringify(N))}}
 return PLANO[K]={N:mejor.N,A,k:mejor.k,filas:fila.length}}

/* --- árbol de progreso --- */
let SEL=null;
const series=t=>{const m=new Map();PAT.filter(p=>p.tema==t&&ES_EX(p)).forEach(p=>{const k=SERIE(p);m.has(k)||m.set(k,[]);m.get(k).push(p)});return m};
const nomSerie=L=>{const r=(L[0].rot||SERIE(L[0])).split(" · ");return L[0].tema=="2a"?r.join(" · "):r[0]+(/-1b-/.test(L[0].id)?" · mensajes":/-1bf-/.test(L[0].id)?" · fragmentos":"")};
function verProgreso(){const v=$("#progreso"),c=[0,0,0,0,0];PAT.forEach(p=>est(p)&&c[est(p).b]++);
 v.innerHTML=`<p class="rot">${c.map((n,i)=>`📦${i}: ${n}`).join(" · ")} · faltan ${dias(hoy(),EXAMEN)} días</p><p class="ley">${["libre","trabada","mal","bien","fija"].map(s=>`<span><i class="${s}">${SIMB[s]}</i>${DICE[s]}</span>`).join("")}</p>
 ${Object.keys(TEMAS).sort().map(t=>{const L=PAT.filter(p=>p.tema==t);
  const toca=id=>SEL&&(SEL==id||(PID[SEL]&&PID[SEL].usa.includes(id))||(PID[id].usa.includes(SEL))||(series(t).get(SEL)||[]).some(p=>p.usa.includes(id)));
  return`<section class="zona z${t}"><h2>${t} · ${TEMAS[t]}<small>${L.filter(aprendida).length}/${L.length}</small></h2>${tramos(t).map(([tit,re])=>{const{N,A,filas}=plano(t,re);return!filas?"":`${tit?`<h3>${tit}</h3>`:""}<svg viewBox="0 0 360 ${filas*FIL}" role="group" aria-label="Tarjetas de ${TEMAS[t]} ${tit}">
  ${A.map(([a,b])=>`<line x1="${N[a].c*COL+45}" y1="${N[a].f*FIL+22}" x2="${N[b].c*COL+45}" y2="${N[b].f*FIL+22}" class="${SEL==a||SEL==b?"si":aprendida(PID[a])?"ya":""}"/>`).join("")}
  ${Object.keys(N).map(id=>{const s=estado(PID[id]),x=N[id].c*COL+45,y=N[id].f*FIL+22;return`<g class="nodo ${s}${SEL==id?" sel":toca(id)?" cerca":""}" data-n="${id}" tabindex="0" role="button" aria-label="${esc(nom(id))}, ${DICE[s]}"><rect x="${x-44}" y="${y-22}" width="88" height="${FIL-4}" fill="transparent"/><circle cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y+5}" class="sim">${SIMB[s]}</text>${(NOMBRE[id]||id).split("/").map((l,i)=>`<text x="${x}" y="${y+30+i*12}">${esc(l)}</text>`).join("")}</g>`}).join("")}</svg>`}).join("")}
  <h3>Ejercicios de examen</h3><div class="sers">${[...series(t)].map(([k,S])=>{const n=S.filter(aprendida).length;return`<button data-n="${k}" class="${n==S.length?"bien":S.some(p=>est(p)&&estado(p)=="mal")?"mal":""}${SEL==k?" sel":""}">${esc(nomSerie(S))} <small>${n}/${S.length}</small></button>`}).join("")}</div></section>`}).join("")}
 <section class="zona"><h2>Practicar un solo tema</h2><div id="panel"></div></section>`;panel();ficha()}
function ficha(){const f=$("#ficha");f.hidden=!SEL||$("#progreso").hidden;if(f.hidden)return;const p=PID[SEL],S=p?null:PAT.filter(x=>ES_EX(x)&&SERIE(x)==SEL);
 const que=p||S.find(x=>!aprendida(x))||S[0],pre=(p?p.usa:[...new Set(S.flatMap(x=>x.usa))].filter(u=>!ES_EX(PID[u]))),falta=pre.filter(u=>!aprendida(PID[u])),x=p&&est(p);
 f.innerHTML=`<button data-cerrar aria-label="Cerrar">✕</button><b>${esc(p?nom(SEL):que.tema+" · "+nomSerie(S))}</b> <span class="rot">${p?DICE[estado(p)]+(x?` · 📦 caja ${x.b} · ${x.ok} bien, ${x.no} mal`:""):S.filter(aprendida).length+" de "+S.length+" pasos"}</span>
 ${p&&aprendida(p)&&p.resp?`<p>${esc(p.resp)}</p>`:""}${falta.length?`<p class="rot">Conviene antes: ${falta.map(u=>esc(nom(u))).join(", ")}. Igual la podés practicar.</p>`:""}
 <button class="pri" data-ir="${que.id}">${p?"Practicar":"Practicar el paso que sigue"}</button>`}

/* --- árbol de decisiones --- */
let ABIERTOS=null;
function verDecisiones(){ABIERTOS=ABIERTOS||new Set([T?T.p.tema:"2a"]);const n=x=>x=="*"?7:x?x.split(" ").length:0;
 $("#decisiones").innerHTML=`<div class="raiz">¿Qué te piden?</div>${Object.keys(ARBOL).sort().map(t=>`<details class="zona z${t}" data-z="${t}"${ABIERTOS.has(t)?" open":""}><summary>${t} · ${TEMAS[t]}</summary>${ARBOL[t].map(([q,C])=>`<div class="preg-prof">${esc(q)}</div><ul>${C.map(([si,haz,ex,id])=>`<li><button data-ir="${id}"><span>${esc(si)}</span><b>→ ${esc(haz)}</b>${ex?`<small title="pruebas">${n(ex)}/7 pruebas${ex=="*"?"":": "+ex.split(" ").map(k=>PRUEBAS[k]).join(", ")}</small>`:""}<i class="${estado(PID[id])}" aria-label="${DICE[estado(PID[id])]}">${SIMB[estado(PID[id])]}</i></button></li>`).join("")}</ul>`).join("")}${t=="3"?`<details class="mex"><summary>Los seis patrones de diseño</summary>${fichasPD()}</details>`:""}</details>`).join("")}`}
$("#decisiones").addEventListener("toggle",e=>{const z=e.target.dataset.z;if(z)ABIERTOS[e.target.open?"add":"delete"](z)},true);

/* --- secciones --- */
const VISTAS=["tarjeta","progreso","decisiones","errores"],ALTURA={};let VISTA="tarjeta";
function ver(v){ALTURA[VISTA]=scrollY;VISTA=v;VISTAS.forEach(x=>{$("#"+x).hidden=x!=v;document.querySelector(`nav [data-v=${x}]`).setAttribute("aria-current",x==v)});if(v=="progreso")verProgreso();if(v=="decisiones")verDecisiones();if(v=="errores")verErrores();ficha();scrollTo(0,ALTURA[v]||0)}
$("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(b)ver(b.dataset.v)});
const irA=id=>{if(PID[id].serie&&nueva(PID[id])){ALTURA.tarjeta=0;ver("tarjeta");return ejEmpezar(PID[id].e.base)}if(!T||T.p.id!=id||T.fin)abrir(PID[id]);ALTURA.tarjeta=0;ver("tarjeta")};
const tocar=e=>{const i=e.target.closest("[data-ir]"),n=e.target.closest("[data-n]");if(i)return irA(i.dataset.ir);if(e.target.closest("[data-cerrar]"))SEL=null;else if(n)SEL=SEL==n.dataset.n?null:n.dataset.n;else return;const y=scrollY;verProgreso();scrollTo(0,y)};
["#progreso","#decisiones","#ficha"].forEach(q=>$(q).addEventListener("click",tocar));
$("#progreso").addEventListener("keydown",e=>{if((e.key=="Enter"||e.key==" ")&&e.target.dataset.n&&e.target.tagName=="g"){e.preventDefault();tocar(e)}});
