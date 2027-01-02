/* TARJETA: dibuja una instancia y recibe la respuesta. Una pantalla, una pregunta. Nada se resuelve solo y nunca pasa sola: hay «Continuar». */
let T=null; /* {p, ins, t0, puestas:{k:1}, usadas:[], sel, err, fin, aviso} */
const instancia=(p,semilla)=>{const r=azar(semilla),usados=[],de=r.de;r.de=a=>{const x=de(a);if(x&&x.constructor===Object)usados.push(x);return x};const i=p.gen(r);r.de=de;i.semilla=semilla;i.lista=i.opciones?(i.fijo?i.opciones:r.mez(i.opciones)):r.mez(i.huecos.filter(h=>h.t!=null).flatMap(h=>(h.partes||[h.t]).map(t=>({t}))).concat(i.extra||[]));presentar(i,usados,p);return i};
/* OBJETOS PRESENTADOS (nota de Luca, 19/12: «¿Qué es pry? Siento que las tarjetas no están funcionando sin contexto»).
   Todo nombre de objeto que aparece en la tarjeta (em, pry, as…) se presenta arriba como nombre:Clase, salvo que ya esté escrito así. */
const NO_VAR=new Set(["a","o","y","e","u","de","do","re","con","al","es","se","la","el","en","un","si","no","le","lo"]);
/* MODELO DE DOMINIO EN LA LETRA (Luca, 22/12: «no estoy practicando sacar información del diagrama»). Se arma solo, desde los dominios
   que sorteó la tarjeta: DM = A 1—* B con sus atributos; CX = A *—* B con la clase de asociación X. Lo que antes decía la letra en palabras
   («f guarda sus entradas») se lee de acá, como en el examen. Solo en comunicación (2a). */
const at=s=>"- "+s.charAt(0).toLowerCase()+s.slice(1);
const mc=(n,A=[],v)=>`<span class="mc"><b>${esc(n)}${v?` <u>${esc(v)}</u>`:""}</b>${A.map(x=>`<i>${esc(x)}</i>`).join("")}</span>`,
 ml=(a,b)=>`<span class="ml"><em>${a}</em><span></span><em>${b}</em></span>`;
function modelo(U,vc={}){const vv=c=>vc[c],V=new Set(),D=[],B=x=>[at(x.bk),...(x.dat?[at(x.dat)]:[]),...(x.fl?[at(x.fl)]:[])];
 /* conexiones del Controlador (Luca, 22/12: «me faltaría ver las conexiones del controlador»): guarda las clases de entrada, las que no cuelgan
    de otra (en A 1—* B 1—* C, solo A; en A *—* B, las dos). Va al principio de la fila, con su línea a la clase que guarda; en *—*, la otra colección
    va adentro de su caja. Lo demás se alcanza desde ellas */
 const hijos=new Set(U.filter(x=>x.ak&&x.bk&&!x.X).map(x=>x.B)),ctl=(c,otras=[])=>hijos.has(c)?"":`<span class="mc"><small>«singleton»</small><b>Controlador</b>${otras.map(o=>`<i>:${esc(o)} *</i>`).join("")}<i>+ getInstance()</i></span>`+ml("","*");
 /* Luca 22/12: «necesito saber qué colecciones tiene y si es singleton y hay que convocarlo». El número único no va: lo dice la letra, como en el examen */
 U.forEach(x=>{const k=[x.A,x.B,x.X].join();if(V.has(k)||D.length>=2)return;V.add(k);
  if(x.X&&x.d)D.push(`<div class="mr">${ctl(x.A,[x.B])}${mc(x.A,[],vv(x.A))}${ml("*","*")}${mc(x.B,[],vv(x.B))}<span class="mx">┊ ${mc(x.X,[at(x.d)],vv(x.X))}</span></div>`);
  else if(x.A&&x.B&&x.ak&&x.bk){const bB=mc(x.B,B(x),vv(x.B)),k=D.findIndex(d=>d.endsWith(`<!--${x.A}--></div>`));
   /* cadena A 1—* B 1—* C en una sola fila (sumar por niveles) */
   if(k>=0)D[k]=D[k].replace(/<!--[^>]*--><\/div>$/,"")+`${ml("1","*")}${bB}<!--${x.B}--></div>`;
   else D.push(`<div class="mr">${ctl(x.A)}${mc(x.A,[at(x.ak)],vv(x.A))}${ml("1","*")}${bB}<!--${x.B}--></div>`)}});
 return D.length?`<div class="modelo">${D.join("")}</div>`:""}
function presentar(i,U,p){if(p&&p.tema=="2a"&&p.tipo=="ejercicio"){const m=modeloEx(p.id);if(m)i.modelo=m;if(i.plan)i.modelo=(i.modelo||"")+`<details class="mex"><summary>Pasos de la operación: vas en el ${i.va+1} de ${i.plan.length}</summary>${i.plan.map(([n,g],k)=>`<p>${k<i.va?"✓":k==i.va?"▶":"·"} ${k<i.va?esc(n+" "):""}${esc(g)}</p>`).join("")}</details>`}/* pasos de examen: el modelo del enunciado (modelos.js) y la lista de pasos en palabras, con el número de los ya hechos *//* pasos de examen y cadenas: el modelo del enunciado (modelos.js) */
 const M=new Map();U.forEach(x=>[["av","A"],["bv","B"],["xv","X"]].forEach(([v,c])=>{if(x[v]&&x[c]&&!NO_VAR.has(x[v]))M.set(x[v],x[c])}));if(!M.size)return;
 const bl=(i.bloque||"").replace(/<[^>]*>/g," "),vis=[...(i.contexto||[]),i.pregunta,bl].join(" \n "),txt=[vis,...(i.lista||[]).map(o=>o.t),...(i.huecos||[]).map(h=>h.t||""),i.correcta||""].join(" \n "),lim=v=>`(^|[^\\wáéíóúñ:.])${v}(?![\\wáéíóúñ])`;
 const P=[...M].filter(([v,c])=>new RegExp(lim(v)).test(txt)&&!vis.includes(v+":"+c));
 let Q=P;if(p&&p.tema=="2a"){const vc={};P.forEach(([v,c])=>{if(!vc[c])vc[c]=v});const m=modelo(U,vc);if(m){i.modelo=m;Q=P.filter(([v,c])=>!m.includes(">"+c+" <u>"+v+"<"))}}
 if(Q.length)i.contexto=[`Objetos: ${Q.map(([v,c])=>v+":"+c).join(" · ")}`,...(i.contexto||[])]}
function abrir(p,semilla){ULT=p;T={p,ins:instancia(p,semilla==null?Math.floor(Math.random()*2**31):semilla),t0:Date.now(),puestas:{},usadas:[],err:0,cc:{},fin:null,aviso:null};dibujar()}
/* el dato se marca al responder. Si no está en la tarjeta, a la tarjeta le falta información: se avisa en consola y lo detecta el control. */
const conDato=l=>{const d=T.ins.dato,h=esc(l);if(!T.fin||!d)return h;const e=esc(d);return h.includes(e)?h.replace(e,`<mark>${e}</mark>`):h};
const nP=h=>h.partes?h.partes.length:1,faltan=()=>T.ins.huecos.filter(h=>h.t!=null&&(T.puestas[h.k]||0)<nP(h));
const hueco=k=>{const h=T.ins.huecos.find(x=>x.k==k),n=T.puestas[k]||0;if(h.t!=null&&n>=nP(h))return`<span class="hu ya">${esc(h.t)}</span>`;if(T.fin)return"";const s=T.sel||faltan()[0].k,ya=h.partes&&n?`<span class="hu ya">${esc(unir(h.partes.slice(0,n)))}</span>`:"";return`${ya}<button class="hu${s==k?" sel":""}" data-h="${k}">${esc(n?"…":h.nombre)}</button>`};
function dibujar(){const{p,ins:i}=T,x=est(p),F=T.fin,m=E.marca[p.id];
 const fil=E.tema?`<div class="filtro">Solo tema ${esc(E.tema)} <button data-a="todos">✕ ver todos</button></div>`:"";
 const av=T.aviso?`<div class="av ${T.aviso.c}" role="status">${T.aviso.h}</div>`:"";
 const cuerpo=i.opciones?`<div class="ops${i.cortas?" cortas":""}">${i.lista.map((o,j)=>`<button data-o="${j}"${F?" disabled":""} class="${F&&o.t==i.correcta?"bien":F&&F.el===o.t?"mal":""}"${F&&(o.t==i.correcta||F.el===o.t)?' style="opacity:1"':""}><span>${esc(o.t)}</span>${miniDib(o.t)}</button>`).join("")}</div>`
  :`<div class="hoja">${i.dibujar(hueco)}</div>${F?"":`<div class="banco">${i.lista.map((o,j)=>`<button data-f="${j}"${T.usadas.includes(j)?" disabled":""}>${esc(o.t)}</button>`).join("")}</div>`}`;
 $("#tarjeta").innerHTML=`${fil}<div class="rot"><b>${esc(p.tema+" · "+(p.rot||TEMAS[p.tema]))}</b> · ${x?"📦 caja "+x.b:"🆕 nueva"}</div><div class="ctx">${i.contexto.map(l=>`<p>${conDato(l)}</p>`).join("")}</div>${i.modelo||""}${i.bloque?`<div class="paq${F&&T.p.id.endsWith("-error")?" fin":""}">${i.bloque}</div>`:""}<div class="preg">${conDato(i.pregunta)}</div>${F?cuerpo+av:av&&!i.opciones?cuerpo.replace('<div class="banco">',av+'<div class="banco">'):cuerpo}
 ${F?`<button class="pri" data-a="seguir">Continuar</button>`:""}<div class="pie">${F?`<button data-a="nota">✏️ Nota</button>`:`<button data-a="nose">No sé</button>`}<button data-a="marca">${m&&m.si?"★ Marcada":"☆ Marcar"}</button></div>`;
 conectar($("#tarjeta"));cabecera()}
const regla=()=>`<p>${esc(T.ins.regla)}</p>${T.ins.fuente?`<p class="rot">${esc(T.ins.fuente)}</p>`:""}`;
/* Al acertar se dice si sumó a la meta (primera vez que la acertás) o si fue un repaso, que no suma (Luca, 20/12: «tengo acertadas que no suben el contador»). */
/* concepto de un casillero: el que declara el hueco (con) o su nombre sin número; una MO, lo que decide el patrón */
const CON=h=>h.con||String(h.nombre||h.k).replace(/\s*\d+$/,""),cuenta=(k,ok)=>{const v=T.cc[k]||(T.cc[k]=[0,0]);v[ok?0:1]++};
/* MEJORAS DIDÁCTICAS (29/12, análisis del historial de Luca: el acierto no subía, 55 % igual en repaso que la primera vez; después de un
   acierto, 36 % de fallas; 18 de 29 «No sé» en la primera aparición; tres errores repetidos con la misma opción, inducidos por la letra).
   Cada una en su función. */
/* la respuesta de una instancia, en una línea: la opción correcta o la línea armada */
const respDe=i=>i.opciones?esc(i.correcta):i.dibujar?i.dibujar(k=>{const h=i.huecos.find(x=>x.k==k);return h&&h.t!=null?`<b>${esc(h.t)}</b>`:""}):"";
/* 2. CONTRASTE: al fallar, el mismo patrón del otro lado de lo que decide (confundía los dos lados: com-dueño alternaba las dos opciones malas) */
function contraste(p,i){if(!i.lado)return"";for(let k=1;k<60;k++){let j;try{j=instancia(p,(i.semilla+k*7919)%2147483647)}catch(e){continue}
 if(j.lado&&j.lado!=i.lado&&j.dato)return`<div class="contra"><b>Del otro lado:</b> si «${esc(j.dato)}» → ${respDe(j)}</div>`}return""}
/* 3. ERROR REPETIDO: la misma opción mala por segunda vez. Casi siempre la induce la letra: se avisa y aparece en Errores para revisar la tarjeta */
const repetido=(p,el)=>el?E.err.filter(e=>e.id==p.id&&e.el===el).length:0;
function terminar(bien,el,nose,h){const era=aprendida(T.p);T.fin={bien,el};if(!Object.keys(T.cc).length)cuenta(T.p.rot||T.p.id,bien);
 responder(T.p,T.ins,bien,Date.now()-T.t0,el,nose,nose?null:T.ph,T.cc);
 if(!bien){h+=contraste(T.p,T.ins);if(!nose&&repetido(T.p,el)>=2)h+=`<div class="mt">Es la ${repetido(T.p,el)}.ª vez que elegís «${esc(el)}». Puede que la letra lo induzca: queda en Errores para revisar la tarjeta (dejá una nota si ves por qué).</div>`}
 if(bien)h+=`<div class="mt">${era?"Repaso: ya la habías aprendido, no suma a la meta.":`＋1 a la meta (${hechasHoy()}/${metaHoy()}).`}</div>`;T.aviso={c:bien?"ok":"no",h};dibujar()}
function elegirOpcion(j){const i=T.ins,o=i.lista[j],bien=o.t==i.correcta;terminar(bien,o.t,0,bien?`<b>¡Bien!</b>${regla()}`:`<b>No va:</b> ${esc(o.por)}${regla()}`)}
/* i.libre: el orden no existe (los elementos de un DCD; Luca, 29/12: «¿pero por qué tienen orden?»). La ficha correcta va sola a su lugar. */
function ponerFicha(j){const i=T.ins,o=i.lista[j],H=faltan(),falta=x=>x.partes?x.partes[T.puestas[x.k]||0]:x.t,li=i.libre&&H.find(x=>x.t!=null&&falta(x)===o.t),k=li?li.k:T.sel||H[0].k,h=i.huecos.find(x=>x.k==k);
 if(h.t!=null&&falta(h)===o.t){cuenta(CON(h),1);T.puestas[k]=(T.puestas[k]||0)+1;T.usadas.push(j);if((T.puestas[k]||0)>=nP(h))T.sel=null;T.aviso=null;if(!faltan().length)return terminar(!T.err,T.pe||"",0,T.err?`<b>Vuelve en un rato.</b>${regla()}`:`<b>¡Bien!</b>${regla()}`)}
 /* en las de ordenar pasos (i.orden) el lugar ES lo que se practica: un paso en otro lugar es error de orden (23/12).
    ficha correcta de otro casillero: no es error (en el examen el orden da igual), salvo que el casillero elegido vaya vacío */
 else if(!i.orden&&h.t!=null&&H.some(x=>falta(x)===o.t))T.aviso={c:"ne",h:`Esa va en otro casillero. Ahora: <b>${esc(h.nombre)}</b>.`};
 else{T.err++;cuenta(CON(h),0);if(!T.pe){T.pe=o.t;T.ph=h}T.aviso={c:"no",h:h.t==null?`<b>Acá no va nada.</b> ${esc(h.por)}`:`<b>No va${i.orden&&!o.por?" en este lugar":""}:</b> ${esc(o.por||"")}${h.por?" "+esc(h.por):""}`}}
 dibujar()}
function noSe(){const i=T.ins;if(i.huecos)i.huecos.forEach(h=>{if(h.t!=null){for(let q=T.puestas[h.k]||0;q<nP(h);q++)cuenta(CON(h),0);T.puestas[h.k]=nP(h)}});terminar(false,"",1,(i.opciones?`<p><b>${esc(i.correcta)}</b></p>`:"")+regla()+(T.p.teoria||""))}
/* 1. EJEMPLO RESUELTO: la primera vez que sale un patrón que varía, primero una instancia resuelta con su regla y después otra para responder
   (18 de 29 «No sé» eran de primera aparición). Los pasos de examen no: el ejemplo sería su propia respuesta. */
const varia=p=>{try{const a=instancia(p,11),b=instancia(p,12345);return a.contexto.join()!=b.contexto.join()||a.pregunta!=b.pregunta}catch(e){return false}};
function ejemplo(p){const i=instancia(p,Math.floor(Math.random()*2**31));
 $("#tarjeta").innerHTML=`<div class="rot"><b>${esc(p.tema+" · "+(p.rot||TEMAS[p.tema]))}</b> · 🆕 ejemplo resuelto</div><div class="ctx">${i.contexto.map(l=>`<p>${esc(l)}</p>`).join("")}</div>${i.modelo||""}${i.bloque?`<div class="paq">${i.bloque}</div>`:""}<div class="preg">${esc(i.pregunta)}</div><div class="av ok"><p>${respDe(i)}</p>${i.dato?`<p>La clave: <mark>${esc(i.dato)}</mark></p>`:""}<p>${esc(i.regla||"")}</p></div><button class="pri" data-a="ahora">Ahora vos, con otro caso</button>`;
 conectar($("#tarjeta"));cabecera();(E.ej||(E.ej={}))[p.id]=Date.now();guardar();ULT=p}
function siguiente(p=elegir()){if(p&&nueva(p)&&!(E.ej&&E.ej[p.id])&&p.tipo!="ejercicio"&&varia(p))ejemplo(p);else if(p)abrir(p);else{$("#tarjeta").innerHTML=`<div class="preg">No hay tarjetas</div><p>No se cargaron. Recargá la página.</p>`;cabecera()}}
$("#tarjeta").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.o!=null)elegirOpcion(+d.o);else if(d.f!=null)ponerFicha(+d.f);else if(d.h){T.sel=d.h;T.aviso=null;dibujar()}
 else if(d.a=="nose")noSe();else if(d.a=="seguir")siguiente();else if(d.a=="ahora")abrir(ULT);
 else if(d.a=="todos"){E.tema="";guardar();siguiente()}else if(d.a=="marca"){const m=E.marca[T.p.id];E.marca[T.p.id]={t:Date.now(),si:m&&m.si?0:1};guardar();dibujar()}
 else if(d.a=="nota"){/* una nota por aparición (20/12): antes la nota era del patrón, se abría con la de otra instancia y la pisaba */
  const k=T.nk||(T.nk=T.p.id+"~"+Date.now()),n=E.nota[k],w=document.createElement("div"),t=document.createElement("textarea"),
   viejas=notasDe(T.p.id).filter(([kk])=>kk!=k);
  w.innerHTML=viejas.length?`<div class="nv">Notas anteriores de esta tarjeta (otro ejemplo):${viejas.map(([,v])=>`<div>· ${esc(v.x)}</div>`).join("")}</div>`:"";
  t.value=n?n.x:"";t.placeholder="¿Qué no te cierra?";t.oninput=()=>{E.nota[k]={t:Date.now(),x:t.value,s:T.ins.semilla,id:T.p.id,...(T.Q?{idea:T.Q[T.k].con}:{})};guardar()};w.append(t);b.replaceWith(w);t.focus()}});
