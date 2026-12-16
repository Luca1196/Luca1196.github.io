/* =====================================================================================================
   DECISIONES DIDÁCTICAS DE BLOQUES (acordadas con Luca, nov 2026). Respetarlas al reciclar este código.
   -----------------------------------------------------------------------------------------------------
   1. Los bloques SON el árbol de Gentzen (hojas arriba, raíz abajo). No hay un árbol aparte: lo que se ve es lo que
      se escribiría en el examen. Cada meta abierta es un hueco punteado; se selecciona tocándolo.
   2. Se arma hacia atrás desde la meta, con BOTONES. Se probó arrastrar bloques y se descartó por incómodo (celular).
   3. NADA AUTOMÁTICO. El estudiante elige la regla y después CADA miembro (cada premisa, qué supone, qué queda arriba)
      de una lista de fórmulas. Se probaron y descartaron: que tocar una hipótesis eligiera la regla sola, y que la app
      armara pares de premisas: confundía y no hacía practicar.
   4. Validar por lo que EXIGE la regla, no por posiciones fijas ni por una solución guardada: E→ y E¬ aceptan las premisas
      en cualquier orden; en E∨ se elige qué supone cada rama. El árbol respeta el orden elegido (sw invierte subs).
      Así cualquier ejercicio nuevo admite todas las derivaciones válidas sin tocar código.
   5. Suposiciones con corchetes: [φ]ⁿ es un botón aparte (borde de color). La hoja se cierra solo si se elige con
      corchetes (para practicar escribirlos). φ sin corchetes deja un hueco. Las premisas del ejercicio no llevan
      corchetes y, al elegirlas, quedan como hoja (sin paso extra «Hipótesis»).
   6. Cada hueco de una rama muestra su suposición («rama con [p]¹») y el panel dice «En esta rama suponés…»:
      sin eso no se distinguía qué rama de un E∨/E∃ era cuál.
   7. Mensajes de error que ENSEÑAN: explican la regla (de A→B y A sale B; la meta va abajo de la raya) y distinguen
      ARMAR (introducción: la fórmula está en la meta) de USAR (eliminación: la fórmula está en lo que tengo), que es la
      confusión más repetida de Luca (E→ vs I→). Al fallar se muestra además la pista 💡 de esa meta.
   8. «No sé» = pista con el vocabulario de los botones (bqHint, no el del motor viejo) + teoría del tema (THT/swTeo).
      Para ⊥ la pista busca el par concreto: negación que tenés, negación escondida en una ∧, o E∨ con meta ⊥.
   9. Ejercicios por grupos con PREVIAS (req): cada compuesto tiene sus pasos intermedios como ejercicios propios
      (ej. «contradecir una ∧ con una →», «desarmar un ∨ para llegar a ⊥»). En esta pestaña todo está desbloqueado;
      las previas rigen en Deslizar (tarjetas «Árbol · …» que aparecen al acertar sus previas sin errores) y se ven en
      el «Mapa de previas». Al agregar un ejercicio compuesto: extraer sus pasos intermedios y ponerlos en req.
  10. «Copiar para Claude» copia el árbol actual en texto para consultar en el chat.
  11. Al elegir regla se ve su FORMA (vista previa con las premisas arriba y la meta ABAJO de la raya) y cada miembro tiene
      una etiqueta clara de qué se está eligiendo. Al pedir una suposición nueva no se ofrecen hipótesis ya entre corchetes.
  12. Orden de las pistas: primero desarmar una ∧ que contiene la meta; con un par contradictorio, E⊥ y después E¬;
      dentro de una rama de un ∨ no se vuelve a sugerir E∨ del mismo ∨ (evitaba quedar «recursivo»).
  13. Cuantificadores: las anotaciones (qué variable es libre en qué hipótesis abierta) fueron lo MENOS entendido; los
      mensajes y la teoría explican la condición con palabras, no solo con la notación.
  15. TODO SE ARMA DE ABAJO HACIA ARRIBA, también E∀ (19/11, Luca: «uno va deduciendo desde la conclusión hacia arriba; desarmar los ∀ al derecho
      me choca y rompe la continuidad del diagrama»). E∀: la meta es φ(t), arriba se elige (∀x)φ y el término t; si ese ∀ no está en «Tengo», queda
      como meta nueva y se repite. Así cada E∀ agrega un escalón visible. Para elegirlos, la lista suma las instancias de los ∀ que tenés (insts) y
      sus subfórmulas. Después de cada movimiento, la selección pasa al hueco nuevo de arriba.
  16. I∧ e I↔ también aceptan las premisas en cualquier orden (19/11, Luca eligió ¬γ y después β para β∧¬γ): el árbol las pone en su lugar.
  14. Igualdad y E↔ (18/11, para el segundo parcial 2026 y Febrero 3b): RI1 (t =′ t, sin premisas), RI2 (dar vuelta), RI3 (transitividad,
      premisas en cualquier orden), RI4 (sustitución, como en el curso desde el 26/11: de t =′ s y φ(t) sale φ(s), condición t y s libres para u en φ(u)) y E↔ (de φ↔ψ y un lado, el otro). El átomo de igualdad
      se escribe t=′s. Para RI3 la lista ofrece igualdades con cada término que aparece en «Tengo»: si falta el del medio, se saca antes con E∀.
      Un testigo que no está en la letra (f(c,y) en 2P 3a) va en e.T del ejercicio. Pistas nuevas: meta instancia de un ∀ → E∀; ∃ en «Tengo» → E∃
      primero; meta ∃ → I∃ con el testigo que hace aparecer la fórmula.
   ===================================================================================================== */
/* SECCIÓN BLOQUES (pestaña 6, en prueba): derivaciones armando el árbol con bloques, estilo Scratch.
   Los bloques SON el árbol: cada meta abierta es un hueco (punteado); al tocarlo y elegir una regla, aparece la raya con sus premisas como huecos nuevos.
   Se construye hacia atrás: el usuario elige la regla y después CADA miembro (premisas y suposición) de una lista de fórmulas (pool); chk() valida por lo que exige la regla (no por posiciones fijas: E→, E¬ aceptan cualquier orden; en E∨ el usuario elige qué supone cada rama) y el árbol respeta el orden elegido (sw invierte subs). Al agregar ejercicios no hace falta acomodar nada. Hojas: una premisa del ejercicio elegida queda como hoja; una SUPOSICIÓN solo si se elige con corchetes [φ]ⁿ (botón aparte); elegir φ sin corchetes deja un hueco (closeSubs); «Hipótesis» sirve para cerrar a mano un hueco que es una hipótesis. Nada se aplica automáticamente (pedido de Luca).
   MOTOR: copia literal de logica.html (pf/pr/fv/sb/ff/entails/tp y mk/sol/cl0/bld/mv/PM/pl/hint). Si cambia allá, recopiar el bloque entre las marcas.
   Errores: logA("bq",...). «No sé»: hint(o) + teoría THT (swTeo). Progreso: localStorage "bq1". Ejercicios en E con grp y req (previas): ver comentario sobre E. */
const BQ=(()=>{
let NOAUTO=false;/* Una premisa que ELEGISTE y ya tenés queda como hoja (se cierra al elegirla); las demás quedan como hueco */
/* ===== MOTOR (copia de logica.html) ===== */
function pf(s){const T=s.match(/[A-Za-z0-9_α-ωΑ-Ω]+|\S/g);let i=0;const nt=()=>T[i++],pk=()=>T[i];
const trm=()=>{const n=nt();if(pk()=="("){i++;const a=[trm()];while(pk()==","){i++;a.push(trm())}i++;return{k:"fn",n,a}}return{k:"v",n}};
const at=()=>{const n=nt(),a=[];if(pk()=="("){i++;a.push(trm());while(pk()==","){i++;a.push(trm())}i++}if(pk()=="="){i++;if(pk()=="′")i++;return{k:"at",n:"=",a:[a.length?{k:"fn",n,a}:{k:"v",n},trm()]}}return{k:"at",n,a}};/* 18/11: igualdad t =′ s, átomo con n "=" */
const un=()=>{const t=pk();if(t=="¬"){i++;return{k:"not",a:un()}}if(t=="⊥"){i++;return{k:"bot"}}
if(t=="("){if(T[i+1]=="∀"||T[i+1]=="∃"){const q=T[i+1]=="∀"?"all":"ex",v=T[i+2];i+=4;return{k:q,v,a:un()}}i++;const f=iff();i++;return f}return at()};
const bin=(g,op,k)=>()=>{let l=g();while(pk()==op){i++;l={k,l,r:g()}}return l};
const and=bin(un,"∧","and"),or=bin(and,"∨","or"),imp=()=>{const l=or();if(pk()=="→"){i++;return{k:"imp",l,r:imp()}}return l},iff=bin(imp,"↔","iff");return iff()}
const PR={iff:1,imp:2,or:3,and:4},pt=t=>t.k=="v"?t.n:t.n+"("+t.a.map(pt).join(",")+")",u=g=>PR[g.k]?"("+pr(g)+")":pr(g);
function pr(f){switch(f.k){case"bot":return"⊥";case"at":return f.n=="="?pt(f.a[0])+"=′"+pt(f.a[1]):f.n+(f.a.length?"("+f.a.map(pt).join(",")+")":"");case"not":return"¬"+u(f.a);case"all":return"(∀"+f.v+")"+u(f.a);case"ex":return"(∃"+f.v+")"+u(f.a);
default:{const c=g=>PR[g.k]&&!(g.k=="and"&&(f.k=="imp"||f.k=="iff"))?"("+pr(g)+")":pr(g);return c(f.l)+({iff:"↔",imp:"→",or:"∨",and:"∧"})[f.k]+c(f.r)}}}
const tv=(t,s)=>t.k=="v"?s.add(t.n):t.a.forEach(x=>tv(x,s));
function fv(f,b=[],s=new Set()){switch(f.k){case"at":{const q=new Set();f.a.forEach(t=>tv(t,q));q.forEach(x=>b.includes(x)||s.add(x));break}case"not":fv(f.a,b,s);break;case"all":case"ex":fv(f.a,b.concat(f.v),s);break;case"bot":break;default:fv(f.l,b,s);fv(f.r,b,s)}return s}
const stt=(m,x,t)=>m.k=="v"?(m.n==x?t:m):{k:"fn",n:m.n,a:m.a.map(y=>stt(y,x,t))};
function sb(f,x,t){switch(f.k){case"at":return{...f,a:f.a.map(m=>stt(m,x,t))};case"not":return{k:"not",a:sb(f.a,x,t)};case"all":case"ex":return f.v==x?f:{...f,a:sb(f.a,x,t)};case"bot":return f;default:return{...f,l:sb(f.l,x,t),r:sb(f.r,x,t)}}}
function ff(f,x,t){const V=new Set();tv(t,V);const w=(g,b)=>{switch(g.k){case"at":{const q=new Set();g.a.forEach(m=>tv(m,q));return!(q.has(x)&&!b.includes(x)&&b.some(y=>V.has(y)))}case"not":return w(g.a,b);case"all":case"ex":return w(g.a,b.concat(g.v));case"bot":return true;default:return w(g.l,b)&&w(g.r,b)}};return w(f,[])}
const prop=f=>f.k=="at"?!f.a.length:f.k=="bot"||(f.k=="not"?prop(f.a):f.k=="all"||f.k=="ex"?false:prop(f.l)&&prop(f.r));
const atoms=(f,s=new Set())=>{if(f.k=="at")s.add(f.n);else if(f.k=="not")atoms(f.a,s);else if(f.l){atoms(f.l,s);atoms(f.r,s)}return s};
const ev=(f,v)=>f.k=="bot"?0:f.k=="at"?v[f.n]:f.k=="not"?1-ev(f.a,v):({and:()=>ev(f.l,v)&ev(f.r,v),or:()=>ev(f.l,v)|ev(f.r,v),imp:()=>(1-ev(f.l,v))|ev(f.r,v),iff:()=>+(ev(f.l,v)==ev(f.r,v))})[f.k]();
function entails(fs,g){const all=[g,...fs];if(!all.every(prop))return true;const A=[...new Set(all.flatMap(x=>[...atoms(x)]))];if(A.length>8)return true;
for(let m=0;m<1<<A.length;m++){const w={};A.forEach((a,i)=>w[a]=m>>i&1);if(fs.every(x=>ev(x,w))&&!ev(g,w))return false}return true}
const sf=(f,m)=>{m[pr(f)]=f;if(f.k=="not"||f.k=="all"||f.k=="ex")sf(f.a,m);else if(f.l){sf(f.l,m);sf(f.r,m)}};
function tp(e){const m={},c=t=>{m[pt(t)]=t;if(t.k=="fn")t.a.forEach(c)},w=f=>{if(f.k=="at")f.a.forEach(c);else if(f.k=="not")w(f.a);else if(f.k=="all"||f.k=="ex"){m[f.v]={k:"v",n:f.v};w(f.a)}else if(f.l){w(f.l);w(f.r)}};[e.GA,...e.PA].forEach(w);(e.T||[]).forEach(x=>c(pf("Q("+x+")").a[0]));return m}/* e.T: términos extra (testigos que no aparecen en la letra, p. ej. f(c,y)) */

const BR=["I∧","E∧","I→","E→","I¬","E¬","E⊥","RAA","I∨","E∨","I↔","hip"],QR=["I∀","E∀","I∃","E∃"],CAN=["I→","I¬","RAA","E∨","E∃"];
const KD={"I∀":"fv","E∀":"libre","I∃":"libre","E∃":"fvE"};
const KT={libre:"t libre para la variable en la fórmula",fv:"x ∉ FV(hipótesis abiertas)",fvE:"x ∉ FV(conclusión) y x ∉ FV(hipótesis abiertas, salvo la que se cancela)",none:"ninguna condición"};
const KS={libre:"t libre para x en φ",fv:"x ∉ FV(hip. abiertas)",fvE:"x ∉ FV(concl. y otras hip.)",none:"ninguna"};
const SN={"E∧":"Conjunción","E→":"Antecedente","E¬":"Fórmula φ (quedan ¬φ y φ)","E∨":"Disyunción","E∀":"Premisa ∀","I∃":"Premisa φ(t)","E∃":"Premisa ∃","I∨":"Disyunto que probás"};
const CT={"I→":"el antecedente de la conclusión (o nada)","I¬":"la φ de ¬φ","RAA":"la negación de la conclusión","E∨":"cada disyunto, en su rama","E∃":"la φ(x) de la premisa ∃"};
const rn=r=>r=="hip"?"Hipótesis":r,rr=r=>r.replace(/[bf]$/,"");
const nd=(f,r,c,l,s)=>({f:pr(f),r,l:l||"",s:s||"",c:c||[]});
const has=(c,g)=>c.find(x=>pr(x.f)==pr(g));
function mk(S,par,g,ctx){const o={id:S.G.length,g,ctx,par,s:"o",d:null,how:null,subs:[]};S.G.push(o);return o}
function sol(S,o,d){o.s="d";o.d=d;const p=o.par!=null?S.G[o.par]:null;if(p&&p.s=="o"&&p.subs.every(i=>S.G[i].s=="d"))sol(S,p,bld(p,S))}
const cl0=(S,o)=>{if(NOAUTO)return;const q=has(o.ctx,o.g);if(q&&o.s=="o")sol(S,o,q.d)};
function bld(p,S){const h=p.how,k=h.k,ds=p.subs.map(i=>S.G[i].d),g=p.g;
switch(k){case"I→":case"I¬":case"RAA":return nd(g,k,ds,h.l);case"I∀":case"I∃":case"E∀":case"RI4":return nd(g,k,ds,"",h.s);case"E¬b":return nd(g,"E¬",ds);case"E→b":return nd(g,"E→",ds);case"E∨":return nd(g,"E∨",[h.fd,...ds].filter(Boolean),h.l);case"E∃":return nd(g,"E∃",[h.fd,...ds],h.l,h.s);default:return nd(g,k,ds)}}
const FW=["E∧","E→f","E¬f","E∨","E∀","E∃"],TPC={};
const TPm=()=>TPC[ex]||(TPC[ex]=tp(E[ex])),FPm=o=>{const m={};[...o.ctx.map(x=>x.f),o.g].forEach(f=>sf(f,m));return m};
function mv(S,o,r,a){const g=o.g,c=o.ctx,F=(t,m)=>({blocked:1,t,m}),R=rr(r);
const hy=(f,n)=>({f,d:nd(f,"hip",[],""+n)}),ops=()=>c.filter(x=>x.d.r=="hip"),lb=()=>++S.lab,subs=[],ns=(g2,h)=>{const q=mk(S,o.id,g2,c.concat(h||[]));o.subs.push(q.id);subs.push(q)};
const SH={"I∧":["and","una conjunción (φ∧ψ)"],"I→":["imp","una implicación (φ→ψ)"],"I¬":["not","una negación (¬φ)"],"I∨":["or","una disyunción (φ∨ψ)"],"I↔":["iff","una bicondicional (φ↔ψ)"],"I∀":["all","un (∀x)φ"],"I∃":["ex","un (∃x)φ"]};
if(FW.includes(r)&&r!="E∨"&&r!="E∃"){const x=c[a[0]];if(!x)return F("premisa","No hay ninguna hipótesis para usar con este movimiento.");const f=x.f,add=(nf,d)=>{if(!has(c,nf))c.push({f:nf,d})},bad=m=>F("premisa",m);
if(r=="E∧"){if(f.k!="and")return bad("E∧ necesita una conjunción como premisa.");add(f.l,nd(f.l,"E∧",[x.d]));add(f.r,nd(f.r,"E∧",[x.d]))}
if(r=="E→f"){if(f.k!="imp")return bad("E→ necesita una implicación como premisa.");const q=has(c,f.l);if(!q)return bad(`Para E→ hace falta tener el antecedente «${pr(f.l)}» entre tus hipótesis. Construilo con una meta nueva (E→ hacia atrás) o elegí otro movimiento.`);add(f.r,nd(f.r,"E→",[x.d,q.d]))}
if(r=="E¬f"){if(f.k!="not")return bad("E¬ hacia adelante necesita una negación ¬φ como premisa.");const q=has(c,f.a);if(!q)return bad(`Para E¬ hace falta tener también «${pr(f.a)}» entre tus hipótesis.`);add({k:"bot"},nd({k:"bot"},"E¬",[x.d,q.d]))}
if(r=="E∀"){if(f.k!="all")return bad("E∀ necesita una premisa (∀x)φ.");const t=TPm()[a[1]];if(!ff(f.a,f.v,t))return F("condición",`E∀ exige que ${pt(t)} sea libre para ${f.v} en «${pr(f.a)}». Si ponés ${pt(t)} en el lugar de ${f.v}, queda atrapada por un cuantificador de adentro que usa esa misma variable. E∀ saca UN solo ∀, el de más afuera (${f.v}); los de adentro se sacan después, con otro E∀ cada uno. Elegí un término que no esté cuantificado adentro.`);const nf=sb(f.a,f.v,t);add(nf,nd(nf,"E∀",[x.d],"",`${pt(t)} libre para ${f.v} en ${pr(f.a)}`))}
S.log.push(`${R} sobre «${pr(f)}»`);cl0(S,o);return null}
let how={k:r};
if(r=="E∨"||r=="E∃"){const x=c[a[0]],f=x.f;
if(r=="E∨"){if(f.k!="or")return F("premisa","E∨ necesita una disyunción como premisa.");const n1=lb(),n2=lb();ns(g,[hy(f.l,n1)]);ns(g,[hy(f.r,n2)]);how.l=n1+","+n2;how.fd=x.d}
else{if(f.k!="ex")return F("premisa","E∃ necesita una premisa (∃x)φ.");const v=f.v,bd=ops().find(y=>y!==x&&fv(y.f).has(v));if(fv(g).has(v)||bd)return F("condición",`E∃ exige x ∉ FV de la conclusión y de las hipótesis abiertas, pero ${v} aparece libre en «${pr(fv(g).has(v)?g:bd.f)}».`);const n=lb();how.l=""+n;how.fd=x.d;how.s=`${v} ∉ FV(${pr(g)}, hipótesis abiertas)`;ns(g,[hy(f.a,n)])}
S.log.push(`${R} sobre «${pr(f)}»`)}
else{if(SH[r]&&g.k!=SH[r][0])return F("regla",`${r} solo sirve cuando la meta es ${SH[r][1]}; acá la meta es «${pr(g)}».`);
switch(r){
case"I∧":ns(g.l);ns(g.r);break;
case"I↔":ns({k:"imp",l:g.l,r:g.r});ns({k:"imp",l:g.r,r:g.l});break;
case"I→":{const n=lb();how.l=""+n;ns(g.r,[hy(g.l,n)])}break;
case"I¬":{const n=lb();how.l=""+n;ns({k:"bot"},[hy(g.a,n)])}break;
case"RAA":{const n=lb();how.l=""+n;ns({k:"bot"},[hy({k:"not",a:g},n)])}break;
case"I∨":ns(a[0]==0?g.l:g.r);break;
case"I∀":{const x=g.v,bd=ops().find(y=>fv(y.f).has(x));if(bd)return F("condición",`I∀ exige x ∉ FV de las hipótesis abiertas, pero ${x} es libre en «${pr(bd.f)}».`);how.s=`${x} ∉ FV(hipótesis abiertas)`;ns(g.a)}break;
case"I∃":{const t=TPm()[a[0]];if(!ff(g.a,g.v,t))return F("condición",`I∃ exige que ${pt(t)} sea libre para ${g.v} en «${pr(g.a)}».`);how.s=`${pt(t)} libre para ${g.v} en ${pr(g.a)}`;ns(sb(g.a,g.v,t))}break;
case"E⊥":if(g.k=="bot")return F("regla","La meta ya es ⊥: no hace falta E⊥.");ns({k:"bot"});break;
case"E¬b":{if(g.k!="bot")return F("regla","E¬ hacia atrás concluye ⊥: la meta tiene que ser ⊥.");const p=FPm(o)[a[0]]||pool(o).find(f=>pr(f)==a[0]);/* también instancias de ∀ */ns({k:"not",a:p});ns(p)}break;
case"E→b":{const p=FPm(o)[a[0]]||pool(o).find(f=>pr(f)==a[0]);/* también instancias de ∀ */ns({k:"imp",l:p,r:g});ns(p)}break}
S.log.push(`${R} sobre la meta «${pr(g)}»`)}
o.how=how;subs.forEach(q=>cl0(S,q));
const w=subs.find(q=>q.s=="o"&&!entails(q.ctx.map(x=>x.f),q.g));
/* 26/11 (nota de Luca: «pienso que sale por E⊥, pero me falta asumir RAA»): si el camino sin salida vino de E⊥, se explica la diferencia con RAA */
return w?{warn:1,t:"camino sin salida",m:`Camino sin salida: «${pr(w.g)}» ya no se sigue de tus hipótesis.`+(R=="E⊥"?` Si pensabas suponer la negación de la meta para llegar a ⊥, eso es RAA, no E⊥: E⊥ no cancela ninguna suposición (necesita ⊥ con las hipótesis que ya tenés), y RAA es justamente «suponer ¬φ, llegar a ⊥ y concluir φ», cancelando [¬φ].`:"")}:null}
const PM=(r,o)=>{const p={"E∧":["f"],"E→f":["f"],"E¬f":["f"],"E∨":["f"],"E∃":["f"],"E∀":["f","t"],"I∨":["s"],"I∃":["t"],"E¬b":["φ"],"E→b":["φ"]}[r]||[];return(r=="I∨"&&o.g.k!="or")||(r=="I∃"&&o.g.k!="ex")||(r=="E¬b"&&o.g.k!="bot")?[]:p};
function pl(k,o){if(k=="f")return o.ctx.map((x,i)=>[i,pr(x.f)]);if(k=="t")return Object.keys(TPm()).map(s=>[s,s]);if(k=="s")return[[0,pr(o.g.l)],[1,pr(o.g.r)]];return Object.keys(FPm(o)).map(s=>[s,s])}
function hint(o){const g=o.g,c=o.ctx,sh={and:"I∧",imp:"I→",not:"I¬",iff:"I↔",all:"I∀"},any=f=>c.some(f);
if(g.k!="bot"&&sh[g.k])return`La meta es de la forma ${sh[g.k]}: su introducción la desarma sin perder nada (receta, paso 2).`;
if(any(x=>x.f.k=="and"&&!(has(c,x.f.l)&&has(c,x.f.r))))return"Hay una conjunción entre tus hipótesis: desarmala con E∧ (paso 3).";
if(any(x=>x.f.k=="ex"&&!has(c,x.f.a)))return"Tenés una existencial sin usar: E∃ te da una hipótesis con la variable fresca (paso 3).";
if(any(x=>x.f.k=="imp"&&has(c,x.f.l)&&!has(c,x.f.r)))return"Ya tenés el antecedente de una implicación: E→ hacia adelante (paso 3).";
if(any(x=>x.f.k=="not"&&has(c,x.f.a)&&!has(c,{k:"bot"})))return"Tenés φ y ¬φ: E¬ hacia adelante te da ⊥.";
if(any(x=>x.f.k=="or"&&!has(c,x.f.l)&&!has(c,x.f.r)))return"Hay una disyunción entre tus hipótesis: E∨ (casos) (paso 3).";
if(g.k=="bot")return"La meta es ⊥: buscá una φ cuya negación ya tengas (o construila con E→ hacia atrás) y usá E¬.";
if(any(x=>x.f.k=="all"))return"¿Probaste E∀ con otros términos que aparezcan en el problema?";
if(g.k=="or"||g.k=="ex")return"I∨/I∃ solo si ya sabés qué lado o testigo vale; si no, probá RAA (paso 4).";
return"Nada directo: RAA (suponé ¬meta y buscá ⊥) (paso 4).";}
/* ===== FIN MOTOR ===== */
/* ---------- Ejercicios (v1: solo proposicional) ---------- */
/* Ejercicios por grupos con PREVIAS (req): un compuesto se desbloquea al resolver sus pasos intermedios.
   Para agregar un ejercicio compuesto: extraer sus pasos intermedios (subderivaciones con sus hipótesis) como ejercicios propios del mismo grupo y ponerlos en req. */
const SD="α∨(β∧¬γ)",H="¬α→¬(β→γ)";
const E=[
{t:"Conmutar ∧",g:"q∧p",P:["p∧q"],req:[],grp:"Base"},
{t:"Usar → dos veces",g:"σ",P:["φ→ψ","ψ→σ","φ"],req:[],grp:"Base"},
{t:"Cadena de →",g:"φ→σ",P:["φ→ψ","ψ→σ"],req:["Usar → dos veces"],grp:"Base"},
{t:"Choque directo",g:"⊥",P:["φ","¬φ"],req:[],grp:"Base"},
{t:"De ⊥ sale cualquiera",g:"q",P:["p","¬p"],req:["Choque directo"],grp:"Base"},
{t:"Silogismo disyuntivo",g:"q",P:["p∨q","¬p"],req:["De ⊥ sale cualquiera"],grp:"Base"},
{t:"Choque con ¬¬φ",g:"⊥",P:["¬¬φ","¬φ"],req:["Choque directo"],grp:"Base"},
{t:"Doble negación",g:"φ",P:["¬¬φ"],req:["Choque con ¬¬φ"],grp:"Base"},
{t:"Choque en una ∧",g:"⊥",P:["φ∧¬φ"],req:["Choque directo"],grp:"Base"},
{t:"No contradicción",g:"¬(φ∧¬φ)",P:[],req:["Choque en una ∧"],grp:"Base"},
{t:"Modus tollens: choque",g:"⊥",P:["p→q","¬q","p"],req:["Choque directo"],grp:"Base"},
{t:"Contrarrecíproca",g:"(p→q)→(¬q→¬p)",P:[],req:["Modus tollens: choque"],grp:"Base"},
{t:"Choque ∧ y →",g:"⊥",P:["β∧¬γ","β→γ"],req:["Choque directo"],grp:"Patrones de contradicción"},
{t:"Choque ∧ y → (2)",g:"⊥",P:["p∧q","p→¬q"],req:["Choque ∧ y →"],grp:"Patrones de contradicción"},
{t:"Choque por casos",g:"⊥",P:["p∨q","¬p","¬q"],req:["Choque directo"],grp:"Patrones de contradicción"},
{t:"Casos con →",g:"⊥",P:["p∨q","p→r","q→r","¬r"],req:["Choque por casos"],grp:"Patrones de contradicción"},
{t:"Núcleo de 3a",g:"⊥",P:["α∨(β∧¬γ)","¬α","β→γ"],req:["Choque ∧ y →", "Choque por casos"],grp:"Patrones de contradicción"},
{t:"Chocar con ¬(φ∨¬φ)",g:"⊥",P:["¬(φ∨¬φ)","φ"],req:[],grp:"Tercero excluido"},
{t:"Probar ¬φ desde ¬(φ∨¬φ)",g:"¬φ",P:["¬(φ∨¬φ)"],req:["Chocar con ¬(φ∨¬φ)"],grp:"Tercero excluido"},
{t:"Tercero excluido",g:"φ∨¬φ",P:[],req:["Probar ¬φ desde ¬(φ∨¬φ)"],grp:"Tercero excluido"},
{t:"Sacar p de la ∧",g:"p",P:["(p→q)∧(¬r→p)","¬r"],req:[],grp:"Febrero 3a"},
{t:"Sacar q encadenando",g:"q",P:["(p→q)∧(¬r→p)","¬r"],req:["Sacar p de la ∧"],grp:"Febrero 3a"},
{t:"Choque con ¬q",g:"⊥",P:["(p→q)∧(¬r→p)","¬q","¬r"],req:["Sacar q encadenando"],grp:"Febrero 3a"},
{t:"RAA para r",g:"r",P:["(p→q)∧(¬r→p)","¬q"],req:["Choque con ¬q"],grp:"Febrero 3a"},
{t:"Febrero 3a",g:"((p→q)∧(¬r→p))→(¬q→r)",P:[],req:["RAA para r"],grp:"Febrero 3a"},
{t:"Probar ¬(β→γ)",g:"¬(β→γ)",P:["α∨(β∧¬γ)","¬α"],req:["Núcleo de 3a"],grp:"3a"},
{t:"3a ←",g:`(${SD})→(${H})`,P:[],req:["Probar ¬(β→γ)"],grp:"3a"},
{t:"Chocar con ¬(α∨…) desde α",g:"⊥",P:[`¬(${SD})`,"α"],req:[],grp:"3a"},
{t:"Probar ¬α",g:"¬α",P:[`¬(${SD})`],req:["Chocar con ¬(α∨…) desde α"],grp:"3a"},
{t:"Chocar desde β y ¬γ",g:"⊥",P:[`¬(${SD})`,"β","¬γ"],req:["Chocar con ¬(α∨…) desde α"],grp:"3a"},
{t:"Probar γ por RAA",g:"γ",P:[`¬(${SD})`,"β"],req:["Chocar desde β y ¬γ"],grp:"3a"},
{t:"Probar β→γ",g:"β→γ",P:[`¬(${SD})`],req:["Probar γ por RAA"],grp:"3a"},
{t:"Núcleo de 3a →",g:"⊥",P:[`${H}`,`¬(${SD})`],req:["Probar ¬α", "Probar β→γ"],grp:"3a"},
{t:"3a →",g:`(${H})→(${SD})`,P:[],req:["Núcleo de 3a →"],grp:"3a"},
{t:"3a completo",g:`(${H})↔(${SD})`,P:[],req:["3a ←", "3a →"],grp:"3a"},
{t:"Sacar P(f(x)) de ψ",g:"P(f(x))",P:["(∀x)P(f(x)) ∧ (∃z)¬P(z)"],req:[],grp:"2c"},
{t:"Instanciar con f(x)",g:"¬P(f(x))",P:["(∀x)¬P(x)"],req:[],grp:"2c"},
{t:"Choque en 2c",g:"⊥",P:["(∀x)P(f(x)) ∧ (∃z)¬P(z)","(∀x)¬P(x)"],req:["Sacar P(f(x)) de ψ", "Instanciar con f(x)"],grp:"2c"},
{t:"Q(x) desde ⊥",g:"Q(x)",P:["(∀x)P(f(x)) ∧ (∃z)¬P(z)","(∀x)¬P(x)"],req:["Choque en 2c"],grp:"2c"},
{t:"2c",g:"(∀x)Q(x)",P:["(∀x)P(f(x)) ∧ (∃z)¬P(z)","(∀x)¬P(x)"],req:["Q(x) desde ⊥"],grp:"2c"},
{t:"E∀ tres veces",g:"R(x,x)∧R(x,x)→P(x,x)",P:["(∀x)(∀y)(∀z)(R(x,y)∧R(x,z)→P(y,z))"],req:[],grp:"3b"},
{t:"Usar la ∀∀∀ con R(x,x)",g:"P(x,x)",P:["R(x,x)","(∀x)(∀y)(∀z)(R(x,y)∧R(x,z)→P(y,z))"],req:["E∀ tres veces"],grp:"3b"},
{t:"I∃ con testigo x",g:"(∃x)P(x,x)",P:["R(x,x)","R(x,x)∧R(x,x)→P(x,x)"],req:["Usar la ∀∀∀ con R(x,x)"],grp:"3b"},
{t:"3b",g:"(∃x)P(x,x)",P:["(∃x)R(x,x)","(∀x)(∀y)(∀z)(R(x,y)∧R(x,z)→P(y,z))"],req:["I∃ con testigo x"],grp:"3b"},
/* Primer parcial 2026 (18/11): 3a, 3b y la derivación de 4b, con sus pasos intermedios como previas */
{t:"Chocar ¬p→¬r con r",g:"⊥",P:["¬p→¬r","¬p","r"],req:["Modus tollens: choque"],grp:"Primer parcial 3a"},
{t:"p por RAA",g:"p",P:["¬p→¬r","r"],req:["Chocar ¬p→¬r con r"],grp:"Primer parcial 3a"},
{t:"q desde p→q",g:"q",P:["p→q","¬p→¬r","r"],req:["p por RAA"],grp:"Primer parcial 3a"},
{t:"Primer parcial 3a",g:"(¬p→¬r)→(r→q)",P:["p→q"],req:["q desde p→q"],grp:"Primer parcial 3a"},
{t:"Rama p→q",g:"q∨r",P:["p→q","p"],req:[],grp:"Primer parcial 3b"},
{t:"Rama ¬p∨r",g:"q∨r",P:["¬p∨r","p"],req:["Silogismo disyuntivo"],grp:"Primer parcial 3b"},
{t:"Casos de (p→q)∨(¬p∨r)",g:"q∨r",P:["(p→q)∨(¬p∨r)","p"],req:["Rama p→q","Rama ¬p∨r"],grp:"Primer parcial 3b"},
{t:"Primer parcial 3b",g:"p→(q∨r)",P:["(p→q)∨(¬p∨r)"],req:["Casos de (p→q)∨(¬p∨r)"],grp:"Primer parcial 3b"},
{t:"¬¬⊥ es inconsistente",g:"⊥",P:["¬¬⊥"],req:["Choque con ¬¬φ"],grp:"Patrones de contradicción"}/* 1P26 4b; en Patrones para que salga como tarjeta «Árbol» */,
/* Igualdad y E↔ (18/11): segundo parcial 2026 3a y 3b, y Febrero 3b (RI4) */
{t:"Igualdad reflexiva (RI1)",g:"c=′c",P:[],req:[],grp:"Igualdad"},
{t:"Dar vuelta (RI2)",g:"c=′f(x)",P:["f(x)=′c"],req:[],grp:"Igualdad"},
{t:"Transitividad (RI3)",g:"g(x,y)=′c",P:["g(x,y)=′f(x)","f(x)=′c"],req:[],grp:"Igualdad"},
{t:"Sustitución (RI4)",g:"f(h(z))=′g(f(z))",P:["g(z)=′h(z)","f(g(z))=′g(f(z))"],req:[],grp:"Igualdad"},
{t:"Usar una ↔ (E↔)",g:"P(x,y)",P:["P(x,y)↔g(x,y)=′c","g(x,y)=′c"],req:[],grp:"Igualdad"},
{t:"Instanciar con c e y",g:"c=′c→P(f(c,y))",P:["(∀x)(∀y)(x=′c→P(f(x,y)))"],req:[],grp:"Segundo parcial 3a"},
{t:"P(f(c,y)) con E→",g:"P(f(c,y))",P:["c=′c→P(f(c,y))"],req:["Igualdad reflexiva (RI1)"],grp:"Segundo parcial 3a"},
{t:"Segundo parcial 3a",g:"(∃x)P(x)",P:["(∀x)(∀y)(x=′c→P(f(x,y)))"],req:["Instanciar con c e y","P(f(c,y)) con E→"],grp:"Segundo parcial 3a",T:["f(c,y)"]},
{t:"g(x,y) =′ c desde las hipótesis",g:"g(x,y)=′c",P:["(∀x)g(x,y)=′f(x)","f(x)=′c"],req:["Transitividad (RI3)"],grp:"Segundo parcial 3b"},
{t:"P(x,y) desde φ1",g:"P(x,y)",P:["(∀x)(∀y)(P(x,y)↔g(x,y)=′c)","(∀x)g(x,y)=′f(x)","f(x)=′c"],req:["g(x,y) =′ c desde las hipótesis","Usar una ↔ (E↔)"],grp:"Segundo parcial 3b"},
{t:"Dos I∃",g:"(∃x)(∃y)P(x,y)",P:["(∀x)(∀y)(P(x,y)↔g(x,y)=′c)","(∀x)g(x,y)=′f(x)","f(x)=′c"],req:["P(x,y) desde φ1"],grp:"Segundo parcial 3b"},
{t:"Segundo parcial 3b",g:"(∃x)(∃y)P(x,y)",P:["(∀x)(∀y)(P(x,y)↔g(x,y)=′c)","(∃x)f(x)=′c","(∃y)(∀x)g(x,y)=′f(x)"],req:["Dos I∃"],grp:"Segundo parcial 3b"},
{t:"h(z) =′ g(z) desde φ2",g:"h(z)=′g(z)",P:["(∀y)(P(y)→h(y)=′g(y))","P(z)"],req:[],grp:"Febrero 3b"},
{t:"f(h(z)) =′ g(f(z))",g:"f(h(z))=′g(f(z))",P:["(∀x)f(g(x))=′g(f(x))","(∀y)(P(y)→h(y)=′g(y))","P(z)"],req:["Sustitución (RI4)","h(z) =′ g(z) desde φ2","Dar vuelta (RI2)"],grp:"Febrero 3b"},
{t:"Febrero 3b",g:"(∃w)f(h(w))=′g(f(w))",P:["(∀x)f(g(x))=′g(f(x))","(∀y)(P(y)→h(y)=′g(y))","(∃z)P(z)"],req:["f(h(z)) =′ g(f(z))"],grp:"Febrero 3b"},
/* 1/12 (Luca: «cambiá las tarjetas de anotaciones de cuantificadores por el formato de las de deducción natural, con huecos para armar la anotación;
   inspirate en los exámenes»). Árboles cortos, al estilo de los 3b de los exámenes, donde cada regla de cuantificador lleva su anotación armada (anExp).
   Reemplazan a las tarjetas n01–n16 del paquete «Práctica · anotaciones de cuantificadores». Grupo propio: entran a Principal aunque nadie los pida. */
{t:"Anotaciones · E∀ con un término",g:"(∀y)P(f(y))",P:["(∀x)P(x)"],req:[],grp:"Anotaciones"},
{t:"Anotaciones · E∀ e I∀",g:"(∀x)Q(x)",P:["(∀x)(P(x)→Q(x))","(∀x)P(x)"],req:[],grp:"Anotaciones"},
{t:"Anotaciones · E∃ e I∃",g:"(∃x)Q(x)",P:["(∃x)P(x)","(∀x)(P(x)→Q(x))"],req:[],grp:"Anotaciones"},
{t:"Anotaciones · dar vuelta los ∀",g:"(∀y)(∀x)R(x,y)",P:["(∀x)(∀y)R(x,y)"],req:["Anotaciones · E∀ e I∀"],grp:"Anotaciones"},
{t:"Anotaciones · ¬∃ da ∀¬",g:"(∀x)¬P(x)",P:["¬(∃x)P(x)"],req:["Anotaciones · E∃ e I∃"],grp:"Anotaciones"},
{t:"Anotaciones · ∃∀ da ∀∃",g:"(∀y)(∃x)R(x,y)",P:["(∃x)(∀y)R(x,y)"],req:["Anotaciones · dar vuelta los ∀","Anotaciones · E∃ e I∃"],grp:"Anotaciones"}];
E.forEach(e=>{e.PA=e.P.map(pf);e.GA=pf(e.g);e.q=/[∀∃]/.test(e.P.join("")+e.g);e.eq=/=′/.test(e.P.join("")+e.g)});
let ex=0;
/* ---------- Estado ---------- */
let ST=(()=>{try{return JSON.parse(localStorage.getItem("bq1")||"{}")}catch(e){return{}}})();ST.done=ST.done||{};
const SVQ=()=>{try{localStorage.setItem("bq1",JSON.stringify(ST))}catch(e){}};
let D=null;/* {S, H:[pilas para deshacer], cur, r (regla elegida), a (parámetros), fb (html de feedback)} */
/* Pestaña Bloques: todo desbloqueado (pedido 10/11). Las previas (req) se usan en Deslizar: una tarjeta «Árbol · …» aparece recién cuando sus previas se acertaron sin errores ahí. */
const unl=i=>true;
const nextEx=()=>{for(let k=1;k<=E.length;k++){const j=(ex+k)%E.length;if(unl(j)&&!ST.done[E[j].t])return j}return(ex+1)%E.length};
const nw=i=>{const e=E[i],S={G:[],lab:0,log:[]},o=mk(S,null,e.GA,e.PA.map(f=>({f,d:nd(f,"hip")})));cl0(S,o);return{S,H:[],cur:null,r:null,a:[],fb:""}};
const lf=S=>{const r=[],w=o=>o.subs.length?o.subs.forEach(i=>w(S.G[i])):o.s=="o"&&r.push(o);w(S.G[0]);return r};
const curG=()=>{const L=lf(D.S);return L.find(x=>x.id==D.cur)||L[0]};
/* ---------- Árbol: los bloques SON el árbol (hojas arriba, raíz abajo; los huecos son metas abiertas) ---------- */
const RN=r=>({"E¬b":"E¬","E→b":"E→","hip":""}[r]??r);
const sup=l=>l?`<sup>${esc(l)}</sup>`:"";
/* 1/12: la anotación (d.s / how.s) se dibuja al lado del nombre de la regla, entre paréntesis, como se escribe en el examen */
function rd(d){if(d.r=="hip")return`<span class="pf">${d.l?"["+esc(d.f)+"]"+sup(d.l):esc(d.f)}</span>`;
 return`<div class="pt"><div class="pk">${d.c.map(rd).join("")}</div><div class="pr"><span class="pn">${esc(RN(d.r))}${sup(d.l)}${(X=>X?`<span style="font-size:11px;font-weight:400;margin-left:4px;white-space:nowrap">(${esc(X)})</span>`:"")(d.s)}</span></div><span class="pf">${esc(d.f)}</span></div>`}
const newSup=o=>{if(o.par==null)return[];const p=D.S.G[o.par];return o.ctx.slice(p.ctx.length).filter(x=>x.d.l)};
const supTxt=o=>newSup(o).map(x=>"["+esc(pr(x.f))+"]"+sup(x.d.l)).join(" ");
function rg(o,cu){const S=D.S;if(o.s=="d")return rd(o.d);
 if(!o.how){const sp=supTxt(o);return`<div class="pt">${sp?`<span class="bqsp">rama con ${sp}</span><span class="pd">⋮</span>`:""}<button class="bqh${o.id==cu?" on":""}" data-b="g" data-i="${o.id}" aria-label="Meta abierta ${esc(pr(o.g))}">${esc(pr(o.g))}</button></div>`}
 const k=[];if(o.how.fd)k.push(rd(o.how.fd));o.subs.forEach(i=>k.push(rg(S.G[i],cu)));
 return`<div class="pt"><div class="pk">${k.join("")}</div><div class="pr bqr"><span class="pn">${esc(RN(o.how.k))}${sup(o.how.l)}${(X=>X?`<span style="font-size:11px;font-weight:400;margin-left:4px;white-space:nowrap">(${esc(X)})</span>`:"")(o.how.s)}</span></div><span class="pf">${esc(pr(o.g))}</span></div>`}
/* ---------- Paleta: el usuario elige la regla y después CADA miembro (premisas y suposición). Nada se completa solo. ---------- */
const NG=f=>({k:"not",a:f}),BOT={k:"bot"},ISEQ=f=>f&&f.k=="at"&&f.n=="=",EQF=(a,b)=>({k:"at",n:"=",a:[a,b]});
/* E∀ DE ABAJO HACIA ARRIBA (19/11, pedido de Luca: «uno va deduciendo desde la conclusión hacia arriba; desarmar los ∀ al derecho rompe la
   continuidad del diagrama»). La meta es φ(t); arriba de la raya va (∀x)φ y se elige t. Si ese ∀ no lo tenés, queda como meta nueva y se repite
   E∀ sobre ella hasta llegar al ∀ que tenés. Para poder elegirlos, la lista de fórmulas suma las instancias de los ∀ que tenés (insts). */
const mt0=(p,t,V,m)=>p.k=="v"&&V.includes(p.n)?(m[p.n]?pt(m[p.n])==pt(t):(m[p.n]=t,true)):p.k!=t.k||p.n!=t.n?false:p.k=="v"||(p.a.length==t.a.length&&p.a.every((x,i)=>mt0(x,t.a[i],V,m))),
 mf0=(p,q,V,m)=>p.k!=q.k?false:p.k=="bot"?true:p.k=="at"?p.n==q.n&&p.a.length==q.a.length&&p.a.every((x,i)=>mt0(x,q.a[i],V,m)):p.k=="not"?mf0(p.a,q.a,V,m):(p.k=="all"||p.k=="ex")?p.v==q.v&&mf0(p.a,q.a,V.filter(v=>v!=p.v),m):mf0(p.l,q.l,V,m)&&mf0(p.r,q.r,V,m),
 strip0=f=>{const V=[];while(f.k=="all"){V.push(f.v);f=f.a}return{V,b:f}},subF0=(f,L=[])=>{L.push(f);if(f.k=="not"||f.k=="all"||f.k=="ex")subF0(f.a,L);else if(f.l){subF0(f.l,L);subF0(f.r,L)}return L};
/* instancias de cada ∀ de «Tengo», escalón por escalón: las variables que la meta determina toman ese término; las otras, términos de la meta (o de «Tengo» si la meta no tiene) */
function insts(o){const out=[],seen=new Set(),ad=f=>{const k=pr(f);if(!seen.has(k)){seen.add(k);out.push(f)}},gT=trs([o.g]),TS=(gT.length?gT:trs(o.ctx.map(x=>x.f))).slice(0,8);
 o.ctx.forEach(x=>{const f=x.f;if(f.k!="all")return;const{V,b}=strip0(f);let m={};if(!subF0(b).some(y=>{m={};return mf0(y,o.g,V,m)}))m={};
  let asg=[{}];V.filter(v=>!m[v]).forEach(v=>{const n=[];asg.forEach(a=>TS.concat([{k:"v",n:v}]).forEach(t=>n.push({...a,[v]:t})));asg=n.slice(0,24)});
  asg.forEach(a=>{const full={...m,...a};let cur=f;for(const v of V){if(!ff(cur.a,v,full[v]))break;cur=sb(cur.a,v,full[v]);ad(cur)}})});return out}
const TMo=o=>{const m={...TPm()};trs([o.g,...o.ctx.map(x=>x.f),...insts(o)]).forEach(t=>{m[pt(t)]=m[pt(t)]||t});return m};
const trs=fs=>{const m={},c=t=>{m[pt(t)]=t;if(t.k=="fn")t.a.forEach(c)},w=f=>{if(f.k=="at")f.a.forEach(c);else if(f.k=="not"||f.k=="all"||f.k=="ex")w(f.a);else if(f.l){w(f.l);w(f.r)}};fs.forEach(w);return Object.values(m)};
/* plantillas: m = miembros a elegir (etiqueta), chk = valida y devuelve {ok, run} o {m: error} */
const TPL={
 "hip":{n:"Hipótesis",m:["¿Qué hipótesis va en esta hoja?"],only:"ctx"},
 "I∧":{n:"I∧",m:["Premisa izquierda","Premisa derecha"]},
 "I→":{n:"I→",m:["Suposición nueva (el antecedente de la meta)","Nueva meta arriba de la raya (el consecuente)"],sp:[1]},
 "I¬":{n:"I¬",m:["Suposición nueva (lo que está bajo el ¬)","Nueva meta arriba de la raya"],sp:[1]},
 "RAA":{n:"RAA",m:["Suposición nueva (la negación de la meta)","Nueva meta arriba de la raya"],sp:[1]},
 "I∨":{n:"I∨",m:["Nueva meta arriba de la raya (un lado)"]},
 "I↔":{n:"I↔",m:["Premisa izquierda","Premisa derecha"]},
 "E→":{n:"E→",m:["Premisa izquierda","Premisa derecha"],ay:"Las premisas son una implicación A→meta y su antecedente A (lo de la izquierda de →), en el orden que quieras."},
 "E¬":{n:"E¬",m:["Premisa izquierda","Premisa derecha"],ay:"Las premisas son una fórmula φ y su negación ¬φ, en el orden que quieras."},
 "E∧":{n:"E∧",m:["Premisa arriba: la conjunción que tiene a la meta como parte"],ay:"La meta es lo que obtenés (abajo). Arriba va la conjunción ENTERA."},
 "E∨":{n:"E∨",m:["Premisa: la disyunción A∨B","Rama izquierda supone (un lado de A∨B)","Rama derecha supone (el otro lado)"],sp:[0,1,1],ay:"Cada rama supone un lado de la disyunción y llega a la meta."},
 "E⊥":{n:"E⊥",m:["Nueva meta arriba de la raya"]},
 "E↔":{n:"E↔",m:["Premisa izquierda","Premisa derecha"],ay:"Las premisas son una bicondicional φ↔ψ y uno de sus lados; abajo queda el otro lado. En el orden que quieras."},
 "RI1":{n:"RI1",m:[],ay:"t =′ t, sin premisas."},
 "RI2":{n:"RI2",m:["Premisa: la igualdad dada vuelta"],ay:"De t =′ s se obtiene s =′ t."},
 "RI3":{n:"RI3",m:["Premisa izquierda (t =′ s)","Premisa derecha (s =′ r)"],ay:"De t =′ s y s =′ r se obtiene t =′ r. La lista ofrece igualdades con los términos de lo que tenés y de las instancias de tus ∀."},
 "RI4":{n:"RI4",m:["Premisa: la igualdad t =′ s","Premisa: la fórmula con t, φ(t)"],ay:"RI4 (sustitución, como en el curso): de t =′ s y φ(t) se obtiene φ(s), cambiando t por s en uno o más lugares. Las premisas en el orden que quieras. Condición: t y s libres para u en φ(u)."},
 "I∀":{n:"I∀",m:["¿Qué queda arriba de la raya?"],ay:"Arriba va la fórmula sin el ∀, con la misma variable. Condición: la variable no puede estar libre en una hipótesis abierta."},
 "E∀":{n:"E∀",m:["Arriba de la raya: el ∀ del que sale la meta","¿Qué término t va en el lugar de la variable?"],k:["pool","t"],ay:"E∀ se arma de abajo hacia arriba: la meta es φ(t) y arriba va (∀x)φ. Si ese ∀ no lo tenés todavía, queda como meta nueva y repetís E∀ sobre ella, hasta llegar al ∀ que tenés. Condición: t libre para x."},
 "I∃":{n:"I∃",m:["¿Con qué término t (el testigo)?"],k:["t"],ay:"Para probar (∃x)φ alcanza con probar φ(t). Arriba queda φ(t). Condición: t libre para x."},
 "E∃":{n:"E∃",m:["Premisa: el ∃ que usás (de lo que tenés)"],k:["ctx"],ay:"E∃ suponé la fórmula sin el ∃ (con su variable) y llegá a la misma meta; esa suposición se cancela. Condición: la variable no libre en la meta ni en otras hipótesis abiertas."}};
const BK=[["Cerrar una hoja",["hip"]],["Introducción (arma la meta)",["I∧","I→","I¬","I∨","I↔","RAA"]],["Eliminación (usa una fórmula)",["E→","E¬","E∧","E∨","E⊥","E↔"]]],BKQ=["Cuantificadores",["I∀","E∀","I∃","E∃"]],BKI=["Igualdad",["RI1","RI2","RI3","RI4"]];
const P=pr,eq=(a,b)=>P(a)==P(b),MS=m=>m.t?"t = "+m.t:m.hyp?"["+P(m.f)+"]"+m.hyp:P(m.f),MSH=m=>m.t?"t = "+esc(m.t):m.hyp?"["+esc(P(m.f))+"]"+sup(m.hyp):esc(P(m.f));
/* cierre de hojas: una premisa del ejercicio (sin etiqueta) elegida queda como hoja; una suposición solo si la elegiste con corchetes [φ]ⁿ */
/* Forma de la regla mientras se eligen los miembros: arriba lo que se elige, abajo la meta (pedido 12/11: confundía premisa y conclusión) */
function shape(r,g,M,k){const c=i=>i<M.length?MSH(M[i]):i==k?"<b>▶ ?</b>":"?",G=esc(P(g)),line=n=>`<div style="border-top:1.5px solid var(--fg);margin:2px 0;position:relative"><span style="position:absolute;right:-4px;top:-9px;transform:translateX(100%);font-size:12px">${n}</span></div>`;
 const sup3=(a,b)=>`<div>${a}</div><div class="mut">⋮</div><div>${b}</div>`;let top;
 if(["I→","I¬","RAA"].includes(r))top=sup3("["+c(0)+"]",c(1));
 else if(r=="E∨")top=`<div style="display:flex;gap:18px;justify-content:center;align-items:flex-end"><div>${c(0)}</div><div>${sup3("["+c(1)+"]",G)}</div><div>${sup3("["+c(2)+"]",G)}</div></div>`;
 else if(r=="hip")return`<div style="text-align:center">hoja: ${c(0)}</div>`;
 else top=`<div style="display:flex;gap:18px;justify-content:center">${TPL[r].m.map((_,i)=>`<div>${c(i)}</div>`).join("")}</div>`;
 return`<div style="display:inline-block;text-align:center;padding-right:40px;font-family:var(--m)">${top}${line(esc(TPL[r].n))}<div>${G} <span class="mut" style="font-size:12px">(meta)</span></div></div>`}
function closeSubs(S1,o1,r,M){const mem=["I→","I¬","RAA"].includes(r)?M.slice(1):r=="E∨"?[M[0]]:M;
 o1.subs.forEach((id,i)=>{const q=S1.G[id],m=mem[i];if(!m||q.s!="o")return;const x=m.hyp?q.ctx.find(y=>y.d.l==m.hyp&&eq(y.f,q.g)):q.ctx.find(y=>!(y.d.r=="hip"&&y.d.l)&&eq(y.f,q.g));if(x)sol(S1,q,x.d)})}
function chk(r,o,MM){const M=MM.map(m=>m.f);const g=o.g,bad0=m=>({m}),ARM={and:"I∧",imp:"I→",not:"I¬",iff:"I↔"},
 bad=m=>bad0(m+(r[0]=="E"&&ARM[g.k]&&!o.ctx.some(x=>(x.f.k=="imp"&&eq(x.f.r,g))||(x.f.k=="and"&&(eq(x.f.l,g)||eq(x.f.r,g))))&&!o.ctx.some(x=>{let f=x.f;while(f.k=="all")f=f.a;return x.f.k=="all"&&f.k==g.k})?` Ojo: la meta ${P(g)} tiene conector, así que se ARMA con ${ARM[g.k]}; las eliminaciones son para USAR una fórmula que tenés.`:""));/* 28/11: no sugerir I→ si la meta sale de sacarle ∀ a una fórmula que tenés (era engañoso) */
 switch(r){
 case"hip":return eq(M[0],g)?{ok:1}:bad(`La hoja tiene que ser exactamente la meta ${P(g)}; elegiste ${MS(MM[0])}.`);
 case"I∧":return g.k!="and"?bad(`I∧ arma una conjunción y la meta ${P(g)} no lo es.`):eq(M[0],g.l)&&eq(M[1],g.r)?{ok:1,run:["I∧",[]]}:eq(M[0],g.r)&&eq(M[1],g.l)?{ok:1,run:["I∧",[]],mrev:1}:bad(`Para concluir ${P(g)} con I∧, arriba van sus dos partes: ${P(g.l)} y ${P(g.r)}.`);
 case"I↔":return g.k!="iff"?bad(`I↔ arma una bicondicional y la meta ${P(g)} no lo es.`):eq(M[0],{k:"imp",l:g.l,r:g.r})&&eq(M[1],{k:"imp",l:g.r,r:g.l})?{ok:1,run:["I↔",[]]}:eq(M[1],{k:"imp",l:g.l,r:g.r})&&eq(M[0],{k:"imp",l:g.r,r:g.l})?{ok:1,run:["I↔",[]],mrev:1}:bad("I↔ necesita las dos implicaciones, una para cada lado.");
 case"I→":return g.k!="imp"?bad(`I→ arma una implicación y la meta ${P(g)} no lo es.`):!eq(M[0],g.l)?bad(`I→ supone el antecedente de la meta (${P(g.l)}), no ${P(M[0])}.`):!eq(M[1],g.r)?bad(`Bajo la suposición tenés que llegar al consecuente ${P(g.r)}.`):{ok:1,run:["I→",[]]};
 case"I¬":return g.k!="not"?bad(`I¬ arma una negación y la meta ${P(g)} no empieza con ¬.`):!eq(M[0],g.a)?bad(`I¬ supone lo que está bajo el ¬ (${P(g.a)}), no ${P(M[0])}.`):M[1].k!="bot"?bad("I¬ busca una contradicción: arriba va ⊥."):{ok:1,run:["I¬",[]]};
 case"RAA":return !eq(M[0],NG(g))?bad(g.k=="not"&&eq(M[0],g.a)?`Para la meta ${P(g)}, suponer ${P(g.a)} y llegar a ⊥ es I¬ (la introducción del ¬), no RAA. RAA es para cuando la meta NO se puede armar: supone su negación (${P(NG(g))}).`:`RAA supone la negación de la meta (${P(NG(g))}), no ${P(M[0])}.`):M[1].k!="bot"?bad("RAA busca una contradicción: arriba va ⊥."):{ok:1,run:["RAA",[]]};
 case"I∨":return g.k!="or"?bad(`I∨ arma una disyunción y la meta ${P(g)} no lo es.`):eq(M[0],g.l)?{ok:1,run:["I∨",[0]]}:eq(M[0],g.r)?{ok:1,run:["I∨",[1]]}:bad(`I∨ necesita uno de los dos lados: ${P(g.l)} o ${P(g.r)}.`);
 case"E→":{const i=[0,1].find(j=>M[j].k=="imp"&&eq(M[j].r,g)&&eq(M[1-j],M[j].l));if(i!==undefined)return{ok:1,run:["E→b",[P(M[1-i])]],sw:i==1};
  const im=M.find(f=>f.k=="imp");return !im?bad(`E→ necesita una implicación entre las premisas; ${P(M[0])} y ${P(M[1])} no lo son.`):!eq(im.r,g)?bad(`${P(im)} da ${P(im.r)}, pero la meta es ${P(g)}.`):bad(`E→ funciona así: de A→B y A se obtiene B. Con ${P(im)}, A es ${P(im.l)} (lo de la izquierda de la flecha), así que la otra premisa es ${P(im.l)}.${M.some(f=>eq(f,g))?" "+P(g)+" es lo que se obtiene: va abajo de la raya, no arriba.":""}`)}
 case"E¬":{if(g.k!="bot")return bad(`E¬ concluye ⊥, y la meta es ${P(g)}.`);const i=[0,1].find(j=>eq(M[1-j],NG(M[j])));return i===undefined?bad(`Las premisas de E¬ son una fórmula y su negación (φ y ¬φ); ${P(M[0])} y ${P(M[1])} no lo son.`):{ok:1,run:["E¬b",[P(M[i])]],sw:i==0}}
 case"E∧":return M[0].k!="and"?bad(`Arriba de E∧ va la conjunción entera, no una parte: ${P(M[0])} no es una conjunción. ${eq(M[0],g)?P(g)+" es lo que obtenés: va abajo.":""}`):eq(M[0].l,g)||eq(M[0].r,g)?{ok:1,cust:"E∧"}:o.ctx.some(x=>eq(x.f,M[0])&&!(x.d.r=="hip"&&x.d.l))?{ok:1,cust:"E∧f"}:bad(`${P(M[0])} no tiene a ${P(g)} como parte, y no la tenés para separarla.`);
 case"I∀":return g.k!="all"?bad(`I∀ arma un (∀x)φ y la meta ${P(g)} no lo es.`):eq(M[0],g.a)?{ok:1,run:["I∀",[]]}:bad(`Con I∀, arriba va la fórmula sin el ∀ y con la misma variable: ${P(g.a)}.`);
 case"E∀":{if(M[0].k!="all")return bad(`Arriba de E∀ va un (∀x)φ; ${P(M[0])} no empieza con ∀.${eq(M[0],g)?" "+P(g)+" es lo que se obtiene: va abajo.":""}`);const f=M[0],t=TMo(o)[MM[1].t],ins=sb(f.a,f.v,t);
  /* 28/11 (Luca: «ya habíamos dicho que se resuelven de adentro hacia afuera; yo quiero instanciar y por y, no x»). Su idea es la correcta, pero eligió arriba la fórmula que tiene, y el término de E∀ reemplaza la variable del ∀ de AFUERA de la fórmula elegida. Si con ese mismo término hay una fórmula (∀v)ψ (la meta con un ∀ puesto de vuelta) que da exactamente la meta, se le dice cuál es, en vez del mensaje genérico o el de «libre para». */
  if(!(ff(f.a,f.v,t)&&eq(ins,g))&&f.a.k=="all"){const h=insts(o).concat(pool(o)).find(h=>h.k=="all"&&!eq(h,f)&&ff(h.a,h.v,t)&&eq(sb(h.a,h.v,t),g));if(h)return bad(`Tu idea es la correcta: se saca primero el ∀ de ADENTRO (${h.v}), con t = ${MM[1].t}. Pero en E∀ el término reemplaza la variable del ∀ de AFUERA de la fórmula que ponés arriba: con ${P(f)} arriba, ${MM[1].t} iría en el lugar de ${f.v}. Para que vaya en el lugar de ${h.v}, arriba tiene que ir la fórmula que empieza con ∀${h.v}: ${P(h)} (la meta con ese ∀ puesto de vuelta). Esa queda como meta nueva, y con otro E∀ llegás a ${P(f)}, que es lo que tenés.`)}
  if(!ff(f.a,f.v,t))return bad(`E∀ exige que ${MM[1].t} sea libre para ${f.v} en «${P(f.a)}»: si ponés ${MM[1].t} en el lugar de ${f.v}, queda atrapada por un cuantificador de adentro que usa esa misma variable. Elegí otro término.`);
  return eq(ins,g)?{ok:1,cust:"E∀b",t:MM[1].t}:bad(ins.k=="all"?`E∀ saca UN solo ∀, el de afuera: de (∀x)φ queda φ con el término en lugar de x, y los ∀ de adentro siguen ahí. Acá quedaría ${P(ins)}, que todavía empieza con ∀, y la meta es ${P(g)}. La regla está definida para un cuantificador, así que cada ∀ es un paso del árbol: con varios ∀ se hacen varios E∀ seguidos. Como el árbol se arma de abajo hacia arriba, el primero que elegís es el de ADENTRO: arriba de la meta va la meta con ese último ∀ puesto de vuelta.`:`Poniendo ${MM[1].t} en el lugar de ${f.v} en ${P(f.a)} queda ${P(ins)}, y la meta es ${P(g)}. Abajo de E∀ tiene que quedar exactamente la meta: elegí el ∀ y el término que la dan.`)}/* 28/11 (Luca: «no entiendo por qué no puedo instanciarlo directamente»): si lo que queda todavía empieza con ∀, se explica que E∀ saca un ∀ por paso y en qué orden se arman */
 case"I∃":return g.k!="ex"?bad(`I∃ arma un (∃x)φ y la meta ${P(g)} no lo es.`):{ok:1,run:["I∃",[MM[0].t]]};
 case"E∃":return M[0].k!="ex"?bad(`E∃ usa un (∃x)φ; ${P(M[0])} no lo es.`):{ok:1,cust:"E∃"};
 case"E∨":return M[0].k!="or"?bad(`E∨ usa una disyunción; ${P(M[0])} no lo es.`):(eq(M[1],M[0].l)&&eq(M[2],M[0].r))||(eq(M[1],M[0].r)&&eq(M[2],M[0].l))?{ok:1,cust:"E∨"}:bad(`Cada rama supone un lado de ${P(M[0])}: una ${P(M[0].l)} y la otra ${P(M[0].r)}.`);
 case"E↔":{const i=[0,1].find(j=>M[j].k=="iff"&&((eq(M[j].r,g)&&eq(M[1-j],M[j].l))||(eq(M[j].l,g)&&eq(M[1-j],M[j].r))));if(i!==undefined)return{ok:1,cust:"sub",k:"E↔"};
  const bi=M.find(f=>f.k=="iff");return !bi?bad(`E↔ necesita una bicondicional φ↔ψ entre las premisas; ${P(M[0])} y ${P(M[1])} no lo son.`):!(eq(bi.l,g)||eq(bi.r,g))?bad(`${P(bi)} da ${P(bi.l)} o ${P(bi.r)}, pero la meta es ${P(g)}.`):bad(`E↔: de φ↔ψ y uno de sus lados se obtiene el otro. Para obtener ${P(g)} con ${P(bi)}, la otra premisa es ${P(eq(bi.r,g)?bi.l:bi.r)}.${M.some(f=>eq(f,g))?" "+P(g)+" es lo que se obtiene: va abajo de la raya, no arriba.":""}`)}
 case"RI1":return ISEQ(g)&&pt(g.a[0])==pt(g.a[1])?{ok:1,cust:"leaf",k:"RI1"}:bad(ISEQ(g)?`RI1 da t =′ t, con el mismo término a los dos lados; en ${P(g)} son distintos.`:`RI1 concluye una igualdad t =′ t, y la meta es ${P(g)}.`);
 case"RI2":return !ISEQ(g)?bad(`RI2 concluye una igualdad, y la meta es ${P(g)}.`):ISEQ(M[0])&&pt(M[0].a[0])==pt(g.a[1])&&pt(M[0].a[1])==pt(g.a[0])?{ok:1,cust:"sub",k:"RI2"}:bad(`RI2 da vuelta una igualdad: para obtener ${P(g)}, arriba va ${pt(g.a[1])}=′${pt(g.a[0])}.`);
 case"RI3":{if(!ISEQ(g))return bad(`RI3 concluye una igualdad, y la meta es ${P(g)}.`);const t=pt(g.a[0]),r2=pt(g.a[1]),ok=(A,B)=>ISEQ(A)&&ISEQ(B)&&pt(A.a[0])==t&&pt(B.a[1])==r2&&pt(A.a[1])==pt(B.a[0]);
  return ok(M[0],M[1])||ok(M[1],M[0])?{ok:1,cust:"sub",k:"RI3"}:bad(`RI3 encadena dos igualdades: de t =′ s y s =′ r sale t =′ r. Para ${P(g)}, una empieza con ${t}, la otra termina con ${r2}, y las dos comparten el término del medio.`)}
 case"RI4":{/* 26/11, pedido de Luca: RI4 del curso = sustitución. De t =′ s y φ(t) sale φ(s); condición: t y s libres para u en φ(u) */
  let why="";const tryv=(e,A)=>{if(!ISEQ(e))return null;const T=pt(e.a[0]),Sx=pt(e.a[1]),V=new Set();tv(e.a[0],V);tv(e.a[1],V);let rep=0,cap=0;
   const dT=(a,b,bd)=>{if(pt(a)==pt(b))return a;if(pt(a)==T&&pt(b)==Sx){rep++;if(bd.some(v=>V.has(v)))cap=1;return{k:"v",n:"u"}}if(a.k=="fn"&&b.k=="fn"&&a.n==b.n&&a.a.length==b.a.length){const r=a.a.map((x,i)=>dT(x,b.a[i],bd));return r.every(Boolean)?{k:"fn",n:a.n,a:r}:null}return null},
    dF=(X,Y,bd)=>{if(X.k!=Y.k)return null;switch(X.k){case"bot":return X;case"at":{if(X.n!=Y.n||X.a.length!=Y.a.length)return null;const r=X.a.map((x,i)=>dT(x,Y.a[i],bd));return r.every(Boolean)?{...X,a:r}:null}
     case"not":{const r=dF(X.a,Y.a,bd);return r&&{k:"not",a:r}}case"all":case"ex":{if(X.v!=Y.v)return null;const r=dF(X.a,Y.a,bd.concat(X.v));return r&&{...X,a:r}}default:{const l=dF(X.l,Y.l,bd),r2=dF(X.r,Y.r,bd);return l&&r2&&{...X,l,r:r2}}}};
   const pat=dF(A,g,[]);if(!pat){why=`Cambiando ${T} por ${Sx} en ${P(A)} no se llega a la meta ${P(g)}: abajo tiene que quedar la misma fórmula, con ${Sx} en lugar de ${T} en uno o más lugares.`;return null}
   if(!rep){why=`${P(A)} ya es la meta: RI4 tiene que cambiar ${T} por ${Sx} en algún lugar.`;return null}
   if(cap){why=`Condición de RI4: ${T} y ${Sx} tienen que ser libres para u en φ(u); acá quedarían atrapados por un cuantificador.`;return null}
   return{ok:1,cust:"sub",k:"RI4",s:`${T} y ${Sx} libres para u en ${P(pat)}`}};
  const ok4=tryv(M[0],M[1])||tryv(M[1],M[0]);if(ok4)return ok4;
  for(const[e,A]of[[M[0],M[1]],[M[1],M[0]]])if(ISEQ(e)&&tryv(EQF(e.a[1],e.a[0]),A))return bad(`El orden de las dos premisas arriba de la raya no importa (se aceptan en cualquier orden); lo que importa es el SENTIDO de la igualdad: RI4 cambia t por s usando t =′ s. Para cambiar ${pt(e.a[1])} por ${pt(e.a[0])} en ${P(A)} necesitás ${pt(e.a[1])}=′${pt(e.a[0])} (la sacás de ${P(e)} con RI2).`);
  return bad(why||`RI4 usa una igualdad t =′ s y una fórmula φ(t); ${P(M[0])} y ${P(M[1])} no tienen esa forma.`)}
 case"E⊥":return g.k=="bot"?bad("La meta ya es ⊥."):M[0].k!="bot"?bad("E⊥ parte de ⊥: arriba va ⊥."):{ok:1,run:["E⊥",[]]}}}
/* fórmulas candidatas para elegir: lo que tengo, la meta, sus subfórmulas, sus negaciones y ⊥ */
/* LISTA POR FORMA (28/11, Luca: «hay demasiadas fórmulas en donde buscar lo que ya sé que quiero escribir»). En los casilleros donde la regla
   fija la FORMA de la premisa, la lista muestra solo fórmulas de esa forma: RI2/RI3 y la primera de RI4, igualdades; la φ(t) de RI4, fórmulas
   con la misma forma que la meta (la sustitución solo cambia términos: mismo conectivo, mismo predicado); E∀ un ∀, E∃ un ∃. No da la respuesta:
   siguen todas las de esa forma, incluidas las que no sirven. En E∧, E∨, E→ y E¬ se deja la lista completa, porque elegir una fórmula de otra
   forma es un error típico que se quiere practicar. */
/* BUSCADOR DE FICHAS (28/11, Luca: «otra vez demasiadas opciones; mejor ir escribiendo lo que quiero, tipo buscador»). Con más de 8 opciones aparece
   un campo arriba de la lista: filtra mientras se escribe, sin redibujar (el teclado no se cierra). Se compara sin espacios ni ′, y se aceptan atajos
   de teclado: -> → , <-> ↔ , & o ^ ∧ , | ∨ , ~ o ! ¬ , A( ∀( , E( ∃( , bot ⊥ . Las opciones siguen siendo las mismas: solo se esconden las que no coinciden. */
const BQNZ=x=>String(x).replace(/^H\d+$/,"").replace(/[\s′'\[\]]/g,"").replace(/<->/g,"↔").replace(/->/g,"→").replace(/[&^]/g,"∧").replace(/\|/g,"∨").replace(/[~!]/g,"¬").replace(/A\(/g,"∀(").replace(/E\(/g,"∃(").replace(/bot/gi,"⊥");
document.addEventListener("input",ev=>{const i=ev.target;if(!i||i.id!="bqsr")return;const q=BQNZ(i.value);i.parentNode.querySelectorAll('button[data-b="m"]').forEach(b=>{b.style.display=!q||(b.dataset.n||"").includes(q)||b.textContent.replace(/[\s′]/g,"").includes(q)?"":"none"})});
function SLOK(r,k,o,f){const g=o.g,sh=f=>f.k==g.k&&(f.k!="at"||f.n==g.n);
 if(r=="RI4"){const C=RI4C(o);return C.e.concat(C.p).some(x=>P(x)==P(f))}/* 28/11 (Luca: «no me da la opción correcta»): las premisas de RI4 van en cualquier orden, así que los dos casilleros ofrecen la igualdad y φ(t); antes el 2.º solo ofrecía φ(t) y si ponías φ primero faltaba la igualdad */
 if(r=="RI2")return ISEQ(f)&&ISEQ(g)&&RI4C(o).e.concat([EQF(g.a[1],g.a[0])]).some(x=>P(x)==P(f));
 if(r=="RI3"){if(!ISEQ(f)||!ISEQ(g))return false;const a=pt(g.a[k==0?0:1]);return pt(f.a[0])==a||pt(f.a[1])==a}/* el lado que tiene que coincidir con la meta, en cualquier sentido (queda el error de sentido) */
 if(r=="E∀"&&k==0)return f.k=="all";if(r=="E∃"&&k==0)return f.k=="ex";return true}
/* Candidatos de RI4: igualdades que ya están a mano (Tengo, sus partes, las instancias de tus ∀) en los dos sentidos; y como φ(t), la meta con
   el término de un lado de cada una de esas igualdades puesto en lugar del otro (en los dos sentidos: el sentido equivocado queda como opción). */
function RI4C(o){const m={},add=f=>{m[P(f)]=f};o.ctx.forEach(x=>sf(x.f,m));insts(o).forEach(f=>sf(f,m));
 const E={};Object.values(m).filter(ISEQ).forEach(e=>{E[P(e)]=e;const r=EQF(e.a[1],e.a[0]);E[P(r)]=r});const e=Object.values(E).sort((a,b)=>P(a).length-P(b).length).slice(0,10);/* las instancias anidadas de los ∀ inflan la lista: quedan las 10 más cortas (las que se usan son las de términos chicos) */
 const rt=(t,A,B)=>pt(t)==A?B:t.k=="fn"?{...t,a:t.a.map(x=>rt(x,A,B))}:t,
  rf=(f,A,B)=>f.k=="at"?{...f,a:f.a.map(t=>rt(t,A,B))}:f.k=="bot"?f:(f.k=="not"||f.k=="all"||f.k=="ex")?{...f,a:rf(f.a,A,B)}:{...f,l:rf(f.l,A,B),r:rf(f.r,A,B)};
 const Pm={};e.forEach(q=>{const h=rf(o.g,pt(q.a[1]),q.a[0]);if(P(h)!=P(o.g))Pm[P(h)]=h});Object.values(m).filter(f=>f.k==o.g.k&&(f.k!="at"||f.n==o.g.n)&&P(f)!=P(o.g)).forEach(f=>{Pm[P(f)]=f});
 return{e,p:Object.values(Pm).sort((a,b)=>P(a).length-P(b).length).slice(0,10)}}
function pool(o){const m={},add=f=>{m[P(f)]=f};{const C=RI4C(o);C.e.concat(C.p).forEach(add)}Object.values(FPm(o)).forEach(f=>{add(f);if(f.k!="not"&&f.k!="bot")add(NG(f))});add(BOT);o.ctx.forEach(x=>add(x.f));const IN=insts(o);IN.forEach(f=>{const m={};sf(f,m);Object.values(m).forEach(add)});if(ISEQ(o.g)){const[t,r]=o.g.a;add(EQF(r,t));trs(o.ctx.map(x=>x.f).concat([o.g],IN)).forEach(u=>{add(EQF(t,u));add(EQF(u,r))});if(t.k=="fn"&&r.k=="fn"&&t.n==r.n)t.a.forEach((x,i)=>add(EQF(x,r.a[i])))}/* igualdad: dada vuelta y con un término del medio (RI3) */
 {const EQS=Object.values(m).filter(ISEQ),all=EQS.concat(EQS.map(e=>EQF(e.a[1],e.a[0])));all.forEach(add);/* RI4: φ(t) = la meta con t en lugar de s (en todos los lugares o en uno) */
  all.forEach(e=>{const T=e.a[0],Sx=pt(e.a[1]);if(pt(T)==Sx)return;let n=0;const cnt=f=>{const c=t=>{if(pt(t)==Sx)n++;else if(t.k=="fn")t.a.forEach(c)},w=f=>{if(f.k=="at")f.a.forEach(c);else if(f.k=="not"||f.k=="all"||f.k=="ex")w(f.a);else if(f.l){w(f.l);w(f.r)}};w(f)};cnt(o.g);if(!n||n>4)return;
   const rp=(f,which)=>{let k=0;const rt=t=>{if(pt(t)==Sx){k++;return which<0||k==which?T:t}return t.k=="fn"?{...t,a:t.a.map(rt)}:t},rf=f=>f.k=="at"?{...f,a:f.a.map(rt)}:f.k=="not"?{k:"not",a:rf(f.a)}:f.k=="all"||f.k=="ex"?{...f,a:rf(f.a)}:f.l?{...f,l:rf(f.l),r:rf(f.r)}:f;return rf(f)};
   add(rp(o.g,-1));if(n>1)for(let w=1;w<=n;w++)add(rp(o.g,w))})}
 return Object.values(m).sort((a,b)=>P(a).length-P(b).length||P(a).localeCompare(P(b)))}
/* Modo incrustado: una tarjeta de Deslizar arma un árbol corto acá adentro (EMB = {el, cb, err}) */
let EMB=null;const OUT=()=>EMB?EMB.el:V;
/* Mapa de previas (pestaña Bloques): grafo por grupo; flecha = «es previa de». Nodo: ✓ resuelto en Bloques, ★ acertado sin errores en Deslizar. Las previas de otro grupo se ven punteadas. Tocar un nodo abre el ejercicio. */
let MAPV=0;
function mapHtml(g){const own=E.filter(x=>x.grp==g),ids=new Set(own.map(x=>x.t)),ext=[...new Set(own.flatMap(x=>x.req).filter(t=>!ids.has(t)))],N=own.map(x=>x.t).concat(ext),req=t=>ids.has(t)?E.find(x=>x.t==t).req:[],dp={};
 const dep=t=>dp[t]!=null?dp[t]:(dp[t]=req(t).length?1+Math.max(...req(t).map(dep)):0);N.forEach(dep);
 const L=[];N.forEach(t=>{(L[dp[t]]=L[dp[t]]||[]).push(t)});const W=t=>Math.max(60,Math.round(t.length*7.4)+22),HH=34,GY=46,GX=12,pos={};
 let mw=0;L.forEach(r=>{mw=Math.max(mw,r.reduce((a,t)=>a+W(t),0)+GX*(r.length-1))});mw+=20;
const lay=()=>L.forEach((r,d)=>{let x=(mw-(r.reduce((a,t)=>a+W(t),0)+GX*(r.length-1)))/2;r.forEach(t=>{pos[t]={x,y:10+d*(HH+GY),w:W(t)};x+=W(t)+GX})});lay();
 /* menos cruces: ordenar cada capa por el promedio de x de sus previas (dos pasadas) */
 for(let k=0;k<2;k++){L.forEach((r,d)=>{if(!d)return;const c=t=>{const q=req(t).filter(u=>pos[u]);return q.length?q.reduce((a,u)=>a+pos[u].x+pos[u].w/2,0)/q.length:pos[t].x};r.sort((a,b)=>c(a)-c(b))});lay()}
 const H=10+L.length*(HH+GY)-GY+10,bq=(window.S2&&S2.bqok)||{};
 let sv=`<svg width="${mw}" height="${H}" role="img" aria-label="Mapa de previas de ${esc(g)}" style="display:block;margin:auto;font:12px var(--m)"><defs><marker id="pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="var(--mut)" stroke-width="1.5"/></marker></defs>`;
 N.forEach(t=>req(t).forEach(r=>{const a=pos[r],b=pos[t];if(!a||!b)return;sv+=`<line x1="${a.x+a.w/2}" y1="${a.y+HH}" x2="${b.x+b.w/2}" y2="${b.y-2}" stroke="var(--mut)" stroke-width="1" marker-end="url(#pa)"/>`}));
 N.forEach(t=>{const q=pos[t],i=E.findIndex(x=>x.t==t),dn=ST.done[t],ex2=!ids.has(t),lb=(dn?"✓ ":"")+(bq[t]?"★ ":"")+t;
  sv+=`<g data-b="mx" data-i="${i}" style="cursor:pointer"><rect x="${q.x}" y="${q.y}" width="${q.w}" height="${HH}" rx="8" fill="${dn?"var(--okbg)":"var(--card)"}" stroke="${dn?"var(--ok)":"var(--ac)"}" stroke-width="1"${ex2?' stroke-dasharray="4 3"':""}/><text x="${q.x+q.w/2}" y="${q.y+HH/2+4}" text-anchor="middle" fill="var(--fg)">${esc(lb.length>40?lb.slice(0,39)+"…":lb)}</text></g>`});
 return sv+"</svg>"}
function bqMap(){const GR=[...new Set(E.map(x=>x.grp))],g=D.mg||E[ex].grp;
 OUT().innerHTML=`<div class="s-lg"><div class="row" style="flex-wrap:wrap;gap:6px">${GR.map(x=>`<button class="btn chip${x==g?" sel":""}" data-b="mg" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>
 <div class="row between" style="margin-top:8px"><span class="mut" style="font-size:13px">Flecha = «es previa de». ✓ resuelto acá · ★ acertado en Principal (abre lo siguiente allá). Punteado: previa de otro grupo.</span><button class="btn" data-b="mp">Volver</button></div>
 <div class="sn" style="overflow-x:auto;padding:8px;margin-top:8px">${mapHtml(g)}</div></div>`}
function bqOpen(){EMB=null;if(!D)D=nw(ex);bqDraw()}
function bqEmbed(t,el,cb){const i=E.findIndex(x=>x.t==t);if(i<0)return;EMB={el,cb,err:0,ns:0,i};ex=i;D=nw(i);bqDraw()}
/* NOTA EN LOS ERRORES DE ÁRBOLES (26/11, Luca: «no tengo lugar para anotaciones en los errores de deducciones»): cada «No encaja» lleva
   la misma caja de nota que las tarjetas de fichas (noteBox de nucleo.js), atada a la entrada del registro de ese error. */
const bqNote=()=>{if(typeof E1=="undefined"||!E1.log.length)return"";NLE=E1.log[E1.log.length-1];return typeof noteBox=="function"?noteBox():""};
function bqDraw(){if(MAPV&&!EMB)return bqMap();const S=D.S,root=S.G[0],done=root.s=="d",o=done?null:curG();if(o)D.cur=o.id;const e=E[ex];
 const GR=[...new Set(E.map(x=>x.grp))],cg=D.grp||e.grp,nd2=g=>E.filter(x=>x.grp==g),dn=g=>nd2(g).filter(x=>ST.done[x.t]).length;
 let h=`<div class="s-lg"><div class="row" style="flex-wrap:wrap;gap:6px${EMB?";display:none":""}">${GR.map(g=>`<button class="btn chip${g==cg?" sel":""}" data-b="gr" data-v="${esc(g)}">${esc(g)} <span class="mut">${dn(g)}/${nd2(g).length}</span></button>`).join("")}<button class="btn" data-b="mp">Mapa de previas</button></div>
 <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px${EMB?";display:none":""}">${E.map((x,i)=>x.grp!=cg?"":`<button class="btn chip${i==ex?" sel":""}${unl(i)?"":" bqlk"}" data-b="ex" data-i="${i}">${unl(i)?"":"🔒 "}${esc(x.t)}${ST.done[x.t]?" ✓":""}</button>`).join("")}</div>
 <div class="sn" style="margin-top:10px">${e.P.length?esc(e.P.join(", "))+" ":""}⊢ ${esc(e.g)}</div>
 <div class="sn pft bqt"><div style="display:inline-block;padding-right:52px">${rg(root,o&&o.id)}</div></div>`;
 if(done&&EMB){h+=`</div>`;OUT().innerHTML=h;const em=EMB;EMB=null;setTimeout(()=>em.cb(em.err,em.ns,h),0);return}/* h = enunciado + árbol terminado: Deslizar lo deja visible junto al resultado (memoria visual) */
 if(done){h+=`<div class="fb ok"><b>¡Árbol completo!</b>${D.unl&&D.unl.length?` Se desbloqueó: ${D.unl.map(esc).join(", ")}.`:""}</div><div class="row" style="gap:8px"><button class="btn pri" data-b="nx">Siguiente ejercicio</button><button class="btn" data-b="rs">Repetir</button><button class="btn" data-b="cp">${D.cpOk?"Copiado ✓":"Copiar para Claude"}</button></div>${D.cp?`<textarea style="width:100%;height:140px;font:12px var(--m);margin-top:8px">${esc(D.cp)}</textarea>`:""}</div>`;D.cpOk=0;OUT().innerHTML=h;return}
 h+=`<div class="card" style="margin-top:10px"><div class="lbl">Meta seleccionada (tocá otro hueco para cambiar)</div><div class="qt" style="margin:4px 0">${esc(P(o.g))}</div>${(()=>{const L=[];let q=o;while(q.par!=null){newSup(q).forEach(x=>L.unshift("["+esc(P(x.f))+"]"+sup(x.d.l)));q=D.S.G[q.par]}return L.length?`<div class="mut" style="font-size:14px">En esta rama suponés: ${L.join(" ")}</div>`:""})()}
 <div class="mut" style="font-size:14px">Tengo: ${o.ctx.length?o.ctx.map(x=>`<span class="bqc">${x.d.l?"["+esc(P(x.f))+"]"+sup(x.d.l):esc(P(x.f))}</span>`).join(" "):"nada"}</div>`;
 const t=D.r&&TPL[D.r];
 if(t&&D.an)h+=`<div class="sn" style="margin-top:10px;text-align:center;overflow-x:auto">${shape(D.r,o.g,D.m,D.m.length)}</div>`+anHTML();
 else if(t){const k=D.m.length,HY=o.ctx.filter(x=>x.d.l).map(x=>[`H${x.d.l}`,"["+esc(P(x.f))+"]"+sup(x.d.l)]),PR=o.ctx.filter(x=>!x.d.l).map(x=>[P(x.f),esc(P(x.f))]),kd=(t.k||[])[k]||(t.only=="ctx"?"ctx":"pool"),nsp=(t.sp||[])[k]===undefined?(["I→","I¬","RAA"].includes(D.r)&&k==0):(t.sp||[])[k]==1,L=kd=="t"?Object.keys(TMo(o)).map(x=>["T"+x,esc(x)]):kd=="ctx"?HY.concat(PR):(nsp?[]:HY.filter(h=>{const x=o.ctx.find(y=>"H"+y.d.l==h[0]);return!x||SLOK(D.r,k,o,x.f)})).concat(pool(o).filter(f=>SLOK(D.r,k,o,f)).map(f=>[P(f),esc(P(f))]));
  h+=`<div class="sn" style="margin-top:10px;text-align:center;overflow-x:auto">${shape(D.r,o.g,D.m,k)}</div>
  ${t.ay?`<div class="mut" style="font-size:14px">${esc(t.ay)}</div>`:""}<div class="lbl">${esc(t.m[k])}</div>${L.length>8?`<input id="bqsr" type="search" autocomplete="off" placeholder="Buscá: escribí parte de la fórmula (p. ej. g(z)=h(z), p->q)" style="width:100%;box-sizing:border-box;margin:4px 0 8px;padding:10px;font-size:16px">`:""}<div class="row" style="flex-wrap:wrap;gap:6px">${L.map(([v,lab])=>`<button class="btn chip${v[0]=="H"?" bqhy":""}" data-b="m" data-v="${esc(v)}" data-n="${esc(BQNZ(v))}">${lab}</button>`).join("")||'<span class="mut">No tenés hipótesis.</span>'}</div>
  <div class="row" style="gap:8px">${k?'<button class="btn ghost" data-b="mb">Borrar último</button>':""}<button class="btn ghost" data-b="cx">Cancelar</button></div>`}
 else h+=BK.concat(e.q?[BKQ]:[],e.eq?[BKI]:[]).map(([tt,L])=>`<div class="lbl" style="margin-top:10px">${tt}</div><div class="row" style="flex-wrap:wrap;gap:6px">${L.map(id=>`<button class="btn bqb" data-b="r" data-v="${id}">${esc(TPL[id].n)}</button>`).join("")}</div>`).join("");
 h+=`${D.fb}<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" data-b="ns">No sé</button><button class="btn" data-b="un"${D.H.length?"":" disabled"}>Deshacer</button><button class="btn ghost" data-b="rs">Reiniciar</button><button class="btn" data-b="cp">${D.cpOk?"Copiado ✓":"Copiar para Claude"}</button></div>${D.cp?`<textarea style="width:100%;height:140px;font:12px var(--m);margin-top:8px;background:var(--bg);color:var(--fg);border:1px solid var(--bd);border-radius:10px;padding:8px">${esc(D.cp)}</textarea>`:""}</div></div>`;D.cpOk=0;
 OUT().innerHTML=h;const s=OUT().querySelector(".bqh.on");if(s)try{s.scrollIntoView({block:"nearest",inline:"center"})}catch(_){}}
const ctxTxt=o=>o.ctx.map(x=>P(x.f)).join(", ")||"nada";
/* aplicar cuando están todos los miembros */
/* ANOTACIÓN ARMADA DENTRO DEL ÁRBOL (1/12, Luca: «quiero basarme en las tarjetas de deducción natural: al llenar los huecos de antecedentes, que haya
   también huecos para ARMAR la anotación; cambiá las tarjetas de anotaciones por este formato»; regla del skill: lo que en el examen se escribe se
   arma con fichas). Cuando una regla de cuantificador (E∀, I∃, I∀, E∃) ya tiene sus antecedentes bien elegidos (chk ok), antes de aplicarla se
   arma la anotación pieza por pieza, como se escribe en el examen:
     E∀ / I∃: término · «libre para» · variable · «en φ»      I∀ / E∃: variable · «∉ FV(» · dónde se mira
   Cada pieza tiene distractores con su razón (la variable equivocada, la condición de otra regla, la fórmula entera en vez de φ, otro lugar). Un
   error cuenta como error del árbol y se registra con su concepto («Lógica · deducción · anotación: …»). Al terminar se aplica la regla como
   siempre: si la condición no se cumple, el árbol lo rechaza con su explicación (así también se practica decidir si es válido). */
function anExp(r,o,M){const P_=pr,vs=f=>[...new Set([...fv(f)])],T=Object.keys(TMo(o)),pick=(a,n)=>a.slice(0,n),
  L=(t,x,phi,whole,inst)=>{const ot=pick(T.filter(z=>z!=t&&z!=x),2),ov=pick([...new Set(vs(phi).concat(T.filter(z=>/^[a-z]$/.test(z))))].filter(z=>z!=x&&z!=t),2);
   return[{sn:"el término",ok:t,w:`El término es lo concreto que ocupa el lugar de ${x}: compará la fórmula con cuantificador y la sin él; lo que aparece donde estaba ${x} es ${t}.`,d:(t==x?[]:[[x,`${x} es la variable del cuantificador, no el término. En «t libre para x», x es siempre la variable del ∀/∃.`]]).concat(ot.filter(z=>z!=x).map(z=>[z,`Ese no es el término de este paso: en el lugar de ${x} aparece ${t}.`]))},
    {sn:"la condición",ok:"libre para",w:`${r} pone o saca un término: lo que puede fallar es que quede atrapado por un cuantificador de adentro.`,d:[["∉ FV(","«∉ FV» es para I∀ y E∃, que no ponen términos."]]},
    {sn:"la variable",ok:x,w:`La variable del cuantificador que ${r=="E∀"?"se saca":"se pone"}.`,d:(ov.length?ov:[x=="y"?"z":"y"]).map(z=>[z,`La condición es sobre la variable del cuantificador, ${x}.`])},
    {sn:"dónde se mira",ok:"en "+P_(phi),w:`φ es lo de adentro del cuantificador: ahí están las ${x} que se reemplazan. Se mira si alguna está bajo un ∀ o ∃ de una variable de ${t}.`,d:[["en "+P_(whole),"Es la fórmula entera, con el cuantificador; φ es lo de adentro."]].concat(P_(inst)!=P_(phi)?[["en "+P_(inst),"Esa ya tiene el término puesto; se mira φ, donde está "+x+"."]]:[]).concat([["FV(hipótesis abiertas)","Eso se mira en I∀ y E∃."]])}]},
  F=(x,e)=>{const ov=pick(T.filter(z=>/^[a-z]$/.test(z)&&z!=x),2);return[{sn:"la variable",ok:x,w:e?`El testigo: la variable del ∃ que se usa.`:`La variable que se generaliza.`,d:ov.map(z=>[z,`La condición es sobre la variable del cuantificador, ${x}.`]).concat(ov.length?[]:[["c","Una constante nunca es libre ni ligada: la condición es sobre "+x+"."]])},
   {sn:"la condición",ok:"∉ FV(",w:e?"E∃ no pone términos: pide que el testigo no se escape.":"I∀ no pone términos: pide que ninguna suposición hable de "+x+".",d:[["libre para","«Libre para» es para E∀ e I∃, que ponen o sacan un término."]]},
   e?{sn:"dónde se mira",ok:"la conclusión y las otras hipótesis abiertas)",w:`El testigo ${x} no puede salir en la conclusión ni estar descrito por otra hipótesis abierta. La [φ] que se cancela no cuenta: es la que define al testigo.`,d:[["hipótesis abiertas)","Falta la conclusión: E∃ también mira la conclusión."],["la hipótesis que se cancela)","Esa habla del testigo siempre: es la que se cancela, no cuenta."]]}
    :{sn:"dónde se mira",ok:"hipótesis abiertas)",w:`Las hojas sin cancelar de arriba del paso (incluidas las premisas): si alguna tiene ${x} libre, lo derivado depende de una suposición sobre ${x} y no se puede generalizar. Una hoja ya cancelada no cuenta.`,d:[["la conclusión y las otras hipótesis abiertas)","Eso es E∃, que además mira la conclusión."],["la fórmula de arriba)",`Ahí ${x} está siempre: es la que se generaliza.`]]}]};
 if(r=="E∀"){const f=M[0].f,t=M[1].t;return L(t,f.v,f.a,f,sb(f.a,f.v,TPm()[t]))}
 if(r=="I∃"){const g=o.g,t=M[0].t;return L(t,g.v,g.a,g,sb(g.a,g.v,TPm()[t]))}
 if(r=="I∀")return F(o.g.v,0);if(r=="E∃")return F(M[0].f.v,1);return null}
function anHTML(){const A=D.an,X=A.exp,i=A.pos,cur=X[i],sh=X.map((p,j)=>j<i?`<b>${esc(p.ok)}</b>`:j==i?'<span style="border:2px solid var(--ac);border-radius:6px;padding:0 6px">?</span>':"?").join(" "),
  O=[cur.ok].concat(cur.d.map(d=>d[0])).filter((v,j,a)=>a.indexOf(v)==j).sort((a,b)=>a.localeCompare(b));
 return `<div class="lbl" style="margin-top:10px">Anotación de ${esc(A.r)}: armala pieza por pieza, como en el examen</div><div class="qt" style="margin:6px 0;font-size:17px">${sh}</div><div class="lbl">${esc(cur.sn)}</div><div class="row" style="flex-wrap:wrap;gap:6px">${O.map(t=>`<button class="btn chip" data-b="an" data-v="${esc(t)}">${esc(t)}</button>`).join("")}</div><div class="row" style="gap:8px"><button class="btn ghost" data-b="cx">Cancelar</button></div>`}
function anTap(v){const A=D.an,cur=A.exp[A.pos],cp="Lógica · deducción · anotación: "+cur.sn;
 if(v==cur.ok){if(typeof cpCount=="function")cpCount(cp,true);A.pos++;D.fb="";if(A.pos>=A.exp.length){D.an=null;D.anOK=1;D.r=A.r;D.m=A.M;try{bqDo()}finally{D.anOK=0}return}return bqDraw()}
 const d=cur.d.find(x=>x[0]==v);if(typeof cpCount=="function")cpCount(cp,false);if(EMB)EMB.err++;
 logA("bq","lg","Anotación de "+A.r,false,{q:"Anotación de "+A.r+" · "+cur.sn,x:E[ex].t,p:v,a:cur.ok+" — "+cur.w});
 D.fb=`<div class="fb no"><b>«${esc(v)}» no va.</b> ${esc(d?d[1]:"")} <b>Va «${esc(cur.ok)}»:</b> ${esc(cur.w)}</div>`;bqDraw()}
function bqDo(){const o=curG(),r=D.r,M=D.m,c=chk(r,o,M),info={q:"Meta: "+P(o.g)+" · Tengo: "+ctxTxt(o),x:E[ex].t,p:TPL[r].n+": "+M.map(MS).join(" ; ")};D.r=null;D.m=[];
 if(c.ok&&QR.includes(r)&&!D.anOK){const X=anExp(r,o,M);if(X){D.an={r,M,exp:X,pos:0};D.r=r;D.m=M;D.fb="";return bqDraw()}}/* 1/12: primero se arma la anotación (anExp) */
 if(!c.ok){D.fb=`<div class="fb no"><b>No encaja.</b> ${esc(c.m)}<div class="hn" style="margin-top:8px">💡 ${esc(bqHint(o))}</div></div>`;if(EMB)EMB.err++;logA("bq","lg",TPL[r].n,false,Object.assign(info,{a:bqHint(o),x:c.m}));D.fb+=bqNote();return bqDraw()}
 const S1=structuredClone(D.S),o1=S1.G[o.id];let res=null;
 if(r=="hip"){const m=M[0],x=m.hyp?o1.ctx.find(y=>y.d.l==m.hyp):o1.ctx.find(y=>!(y.d.r=="hip"&&y.d.l)&&eq(y.f,o1.g));if(!x){D.fb=`<div class="fb no"><b>No encaja.</b> ${esc(P(o1.g))} no es una premisa del ejercicio: si es una suposición, elegila con sus corchetes.</div>`;if(EMB)EMB.err++;logA("bq","lg","Hipótesis",false,Object.assign(info,{a:"elegir la suposición con corchetes",x:"hoja sin corchetes"}));D.fb+=bqNote();return bqDraw()}sol(S1,o1,x.d)}
 else if(c.cust=="leaf")sol(S1,o1,nd(o1.g,c.k,[]));
 else if(c.cust=="E∀b"){const f=M[0].f;o1.how={k:"E∀",s:`${c.t} libre para ${f.v} en ${P(f.a)}`};const q=mk(S1,o1.id,f,o1.ctx);o1.subs.push(q.id);closeSubs(S1,o1,r,[M[0]])}
 else if(c.cust=="sub"){o1.how={k:c.k,s:c.s};M.forEach(m=>{const q=mk(S1,o1.id,m.f,o1.ctx);o1.subs.push(q.id)});closeSubs(S1,o1,r,M)}/* E↔ y RI2–RI4: arriba quedan los miembros elegidos, en ese orden */
 else if(c.cust=="E∧"){o1.how={k:"E∧"};const q=mk(S1,o1.id,M[0].f,o1.ctx);o1.subs.push(q.id);closeSubs(S1,o1,r,M)}
 else if(c.cust=="E∧f"||c.cust=="E∀"||c.cust=="E∃"){const m=M[0],i=o1.ctx.findIndex(y=>m.hyp?y.d.l==m.hyp:eq(y.f,m.f)&&!(y.d.r=="hip"&&y.d.l));
  NOAUTO=true;res=c.cust=="E∧f"?mv(S1,o1,"E∧",[i]):c.cust=="E∀"?mv(S1,o1,"E∀",[i,M[1].t]):mv(S1,o1,"E∃",[i]);NOAUTO=false;
  if(res&&res.blocked){D.fb=`<div class="fb no"><b>No encaja.</b> ${esc(res.m)}</div>`;if(EMB)EMB.err++;logA("bq","lg",TPL[r].n,false,Object.assign(info,{a:bqHint(o),x:res.m}));D.fb+=bqNote();return bqDraw()}
  if(c.cust!="E∃"){const y=o1.ctx.find(y=>eq(y.f,o1.g)&&!(y.d.r=="hip"&&y.d.l));if(y)sol(S1,o1,y.d);else{const nw=c.cust=="E∀"?sb(m.f.a,m.f.v,TPm()[M[1].t]):null;D.ok2=c.cust=="E∀"?`E∀: ahora tenés ${P(nw)} (en «Tengo»).${nw.k=="all"?" Todavía empieza con ∀: tocá E∀ otra vez y elegí esta fórmula para sacar el siguiente.":""}`:`E∧: ahora tenés ${P(m.f.l)} y ${P(m.f.r)} (en «Tengo»).`}}}
 else if(c.cust=="E∨"){const f=M[0].f,n1=++S1.lab,n2=++S1.lab,hy=(f,n)=>({f,d:nd(f,"hip",[],""+n)});o1.how={k:"E∨",l:n1+","+n2,fd:null};
  [[f,[]],[o1.g,[hy(M[1].f,n1)]],[o1.g,[hy(M[2].f,n2)]]].forEach(([g2,h2])=>{const q=mk(S1,o1.id,g2,o1.ctx.concat(h2));o1.subs.push(q.id)});closeSubs(S1,o1,r,M)}
 else{NOAUTO=true;res=mv(S1,o1,c.run[0],c.run[1]);NOAUTO=false;if(!(res&&res.blocked)){if(c.sw)o1.subs.reverse();closeSubs(S1,o1,r,c.mrev?[M[1],M[0]]:M)}/* 19/11: I∧ e I↔ aceptan las premisas en cualquier orden; el árbol las dibuja en el orden de la conjunción *//* E¬: φ a la izquierda, ¬φ a la derecha, como se eligió */if(res&&res.blocked){D.fb=`<div class="fb no"><b>No encaja.</b> ${esc(res.m)}</div>`;if(EMB)EMB.err++;logA("bq","lg",TPL[r].n,false,Object.assign(info,{a:bqHint(o),x:res.m}));D.fb+=bqNote();return bqDraw()}}
 D.H.push(D.S);D.S=S1;{const nx=o1.subs.map(i=>S1.G[i]).find(q=>q.s=="o");if(nx)D.cur=nx.id}/* 19/11: se sigue armando hacia arriba, en el hueco nuevo */
 if(res&&res.warn){D.fb=`<div class="fb no"><b>Ojo:</b> ${esc(res.m)} Podés deshacer.</div>`;if(EMB)EMB.err++;logA("bq","lg",TPL[r].n,false,Object.assign(info,{a:"Deshacer y elegir otro camino",x:res.m}))}
 else{D.fb=D.ok2?`<div class="fb ok">${esc(D.ok2)}</div>`:"";D.ok2="";logA("bq","lg",TPL[r].n,true,info)}
 if(D.S.G[0].s=="d"&&!ST.done[E[ex].t]){const antes=E.map((_,i)=>unl(i));ST.done[E[ex].t]=1;SVQ();const nu=E.filter((x,i)=>!antes[i]&&unl(i)).map(x=>x.t);D.unl=nu}
 bqDraw()}
function bqHint(o){const g=o.g,c=o.ctx.map(x=>x.f),I={and:"I∧",imp:"I→",not:"I¬",or:"I∨",iff:"I↔"};
 if(c.some(f=>eq(f,g)))return`La meta ${P(g)} ya está en «Tengo»: cerrala con Hipótesis.`;
 /* 18/11: instancias de un ∀ y testigos de un ∃ (cuantificadores con igualdad) */
 const mt=(p,t,V,m)=>p.k=="v"&&V.includes(p.n)?(m[p.n]?pt(m[p.n])==pt(t):(m[p.n]=t,true)):p.k!=t.k||p.n!=t.n?false:p.k=="v"||(p.a.length==t.a.length&&p.a.every((x,i)=>mt(x,t.a[i],V,m))),
  mf=(p,q,V,m)=>p.k!=q.k?false:p.k=="bot"?true:p.k=="at"?p.n==q.n&&p.a.length==q.a.length&&p.a.every((x,i)=>mt(x,q.a[i],V,m)):p.k=="not"?mf(p.a,q.a,V,m):(p.k=="all"||p.k=="ex")?p.v==q.v&&mf(p.a,q.a,V.filter(v=>v!=p.v),m):mf(p.l,q.l,V,m)&&mf(p.r,q.r,V,m),
  strip=f=>{const V=[];while(f.k=="all"){V.push(f.v);f=f.a}return{V,b:f}},subF=(f,L=[])=>{L.push(f);if(f.k=="not"||f.k=="all"||f.k=="ex")subF(f.a,L);else if(f.l){subF(f.l,L);subF(f.r,L)}return L},
  appears=h=>c.some(f=>{const{V,b}=strip(f);return subF(b).some(x=>mf(x,h,V,{}))});
 /* 19/11: E∀ de abajo hacia arriba. Si la meta es un escalón de un ∀ que tenés, la pista dice qué va arriba y con qué término */
 for(const f of c){if(f.k!="all")continue;const V=strip(f).V,PL=[f];let cu=f;while(cu.k=="all"){cu=cu.a;PL.push(cu)}
  for(let k=V.length;k>=1;k--){const m={};if(!mf(PL[k],g,V.slice(0,k),m))continue;let a=f;for(let j=0;j<k-1;j++)a=sb(a.a,V[j],m[V[j]]||{k:"v",n:V[j]});const t=m[V[k-1]]?pt(m[V[k-1]]):V[k-1];
   return k==1?`La meta ${P(g)} sale de ${P(f)}, que ya tenés: E∀ con ${P(f)} arriba y t = ${t}.`:`La meta ${P(g)} sale de ${P(f)} (que ya tenés) sacando ${k} ∀. E∀ de abajo hacia arriba: arriba va ${P(a)} con t = ${t}; después repetís E∀ sobre esa meta nueva hasta llegar a ${P(f)}.`}}
 {const cj0=c.find(f=>f.k=="and"&&(eq(f.l,g)||eq(f.r,g)));if(cj0)return`${P(g)} es parte de ${P(cj0)}, que ya tenés: E∧ con premisa ${P(cj0)} (la conjunción entera arriba, ${P(g)} abajo).`}
 const ri4h=()=>{/* RI4: una igualdad t =′ s y una fórmula que es la meta con t en lugar de s (de lo que tenés o de las instancias de tus ∀) */
  const AV=c.concat(insts(o)),EQ2=AV.flatMap(f=>{const L=[];const w=x=>{if(ISEQ(x))L.push(x);else if(x.k=="not")w(x.a);else if(x.l){w(x.l);w(x.r)}};w(f);return L});
  for(const e of EQ2.concat(EQ2.map(e=>EQF(e.a[1],e.a[0])))){const T=pt(e.a[0]),Sx=pt(e.a[1]);if(T==Sx||!P(g).includes(Sx))continue;const F=AV.find(f=>f!==e&&!eq(f,g)&&P(f).split(T).join("\u0000")==P(g).split(Sx).join("\u0000"));
   if(F)return`RI4 (sustitución): con ${T}=′${Sx} y ${P(F)} sale ${P(g)}, cambiando ${T} por ${Sx}. Cada premisa se arma después hacia arriba.`}return""};
 if(ISEQ(g)){const[t,r]=g.a,T=pt(t),Rr=pt(r);if(T==Rr)return`${P(g)} tiene el mismo término a los dos lados: RI1, sin premisas.`;
  if(c.some(f=>ISEQ(f)&&pt(f.a[0])==Rr&&pt(f.a[1])==T))return`Tenés ${Rr}=′${T}: RI2 la da vuelta.`;
  const a=c.find(f=>ISEQ(f)&&pt(f.a[0])==T&&c.some(h=>ISEQ(h)&&pt(h.a[0])==pt(f.a[1])&&pt(h.a[1])==Rr));if(a)return`Tenés ${P(a)} y ${pt(a.a[1])}=′${Rr}: RI3 las encadena.`;
  {const h4=ri4h();if(h4)return h4}
  const a1=c.find(f=>ISEQ(f)&&(pt(f.a[0])==T||pt(f.a[1])==Rr));if(a1)return pt(a1.a[0])==T?`Tenés ${P(a1)}, que empieza con ${T}: RI3 con ${P(a1)} y ${pt(a1.a[1])}=′${Rr}.`:`Tenés ${P(a1)}, que termina con ${Rr}: RI3 con ${T}=′${pt(a1.a[0])} y ${P(a1)}.`;
}
 {const h4=ri4h();if(h4)return h4}
 {const bi=c.find(f=>f.k=="iff"&&(eq(f.l,g)||eq(f.r,g)));if(bi)return`Tenés ${P(bi)}: E↔ con ${P(bi)} y ${P(eq(bi.r,g)?bi.l:bi.r)} da ${P(g)}.`}
 {const xe=c.find(f=>f.k=="ex"&&!c.some(h=>eq(h,f.a)));if(xe){/* 4/12 (nota #130 de Luca: la pista decía «E∃ primero» con la meta P(x), que tiene x libre, y E∃ lo prohíbe; la pista se contradecía con la corrección). Si la variable del ∃ está libre en la meta, la pista explica que E∃ no puede concluirla y que va más abajo. */
  if(fv(g).has(xe.v))return`${P(g)} tiene ${xe.v} libre, así que E∃ con ${P(xe)} NO puede concluirla (E∃ pide ${xe.v} ∉ FV de la conclusión). E∃ va más abajo, sobre una meta sin ${xe.v} libre; dentro de esa rama ${P(xe.a)} es una hipótesis.`;
  return`Tenés ${P(xe)}: E∃ primero (suponés ${P(xe.a)} y en esa rama probás ${P(g)}).`}}
 if(g.k=="ex"){const TM=TPm(),TT=(E[ex].T||[]).map(x=>TM[x]).filter(Boolean).concat(Object.values(TM)),/* los testigos extra del ejercicio (e.T) van primero */ok=(h,d)=>h.k=="ex"?d<2&&TT.some(u=>ok(sb(h.a,h.v,u),d+1)):c.some(f=>eq(f,h))||appears(h),t=TT.find(u=>ok(sb(g.a,g.v,u),0));
  if(t)return`Para ${P(g)}: I∃ con testigo ${pt(t)} (arriba queda ${P(sb(g.a,g.v,t))}).`}
 if(g.k=="at"&&!c.some(f=>(f.k=="iff"||f.k=="imp")&&atoms(f).has(g.n))){for(const f of c){if(f.k!="all")continue;const{V,b}=strip(f);let m={};if(!subF(b).some(x=>{m={};return x!==b&&mf(x,g,V,m)}))continue;
   let B=f;V.forEach(v=>{B=sb(B.a,v,m[v]||{k:"v",n:v})});/* 19/11: la instancia sin ∀ que hay que usar, armada después con E∀ hacia arriba */
   const use=B.k=="imp"&&eq(B.r,g)?`E→ con ${P(B)} y ${P(B.l)}`:B.k=="iff"&&(eq(B.l,g)||eq(B.r,g))?`E↔ con ${P(B)} y ${P(eq(B.r,g)?B.l:B.r)}`:B.k=="and"?`E∧ con ${P(B)}`:`la instancia ${P(B)}`;
   return`${P(g)} está adentro de ${P(f)}. Primero ${use}. Después, sobre la meta ${P(B)}, E∀ de abajo hacia arriba hasta llegar a ${P(f)}.`}}
 if(ISEQ(g)&&!c.some(f=>f.k=="imp"&&eq(f.r,g))){const T=pt(g.a[0]),Rr=pt(g.a[1]),e=insts(o).find(x=>ISEQ(x)&&(pt(x.a[1])==Rr||pt(x.a[0])==T));/* RI3 pasando por un término de una instancia */
  if(e){const u=pt(e.a[1])==Rr?pt(e.a[0]):pt(e.a[1]);return`RI3 pasando por ${u}: ${T}=′${u} y ${u}=′${Rr}. ${P(e)} sale con E∀ (de abajo hacia arriba) de un ∀ que tenés.`}}

 if(g.k!="bot"){const pr0=c.find(f=>f.k=="not"&&c.some(h=>eq(h,f.a)));if(pr0)return`Tenés ${P(pr0.a)} y ${P(pr0)}: E⊥ (arriba ⊥) y después E¬ con ${P(pr0.a)} y ${P(pr0)}.`}
 if(g.k!="bot"&&I[g.k]&&g.k!="or")return`La meta ${P(g)} tiene conector principal ${{and:"∧",imp:"→",not:"¬",iff:"↔"}[g.k]}: se ARMA con su introducción, ${I[g.k]}.`;
 const im=c.find(f=>f.k=="imp"&&eq(f.r,g));if(im)return`Tenés ${P(im)}, que termina en la meta: E→ con premisas ${P(im)} y ${P(im.l)}.`;
 const cj=c.find(f=>f.k=="and"&&(eq(f.l,g)||eq(f.r,g)));if(cj)return`${P(g)} es parte de ${P(cj)}: E∧ con premisa ${P(cj)}.`;
 if(g.k=="bot"){const ns=c.filter(f=>f.k=="not").sort((a,b)=>P(b).length-P(a).length),dir=ns.find(n=>c.some(f=>eq(f,n.a)));if(dir)return`La meta es ⊥ y ya tenés ${P(dir.a)} y ${P(dir)}: E¬ con esas dos.`;
  const dj0=c.find(f=>f.k=="or"&&!c.some(h=>eq(h,f.l)||eq(h,f.r)));if(dj0)return`Tenés la disyunción ${P(dj0)}: E∨ con meta ⊥, una rama suponiendo ${P(dj0.l)} y otra ${P(dj0.r)}; en cada una buscás la contradicción.`;
  const cn=c.find(f=>f.k=="and"&&(f.l.k=="not"||f.r.k=="not"));if(cn){const ng=cn.l.k=="not"?cn.l:cn.r,im=c.find(f=>f.k=="imp"&&eq(f.r,ng.a));return`Adentro de ${P(cn)} está ${P(ng)}: el par es ${P(ng.a)} y ${P(ng)} (E¬). ${P(ng)} lo sacás con E∧`+(im?`, y ${P(ng.a)} con E→ desde ${P(im)} (su antecedente ${P(im.l)} también puede salir de la conjunción).`:".")}
  const ci=c.find(f=>f.k=="imp"&&f.r.k=="not");if(ci)return`${P(ci)} da ${P(ci.r)}: buscá el par ${P(ci.r.a)} y ${P(ci.r)} (E¬), con E→ para ${P(ci.r)}.`;
  const n=ns[0];if(!n){const I2=insts(o),AL=I2.concat(Object.values(FPm(o))),nn=AL.find(f=>f.k=="not"&&AL.some(h=>eq(h,f.a)));if(nn)return`La meta es ⊥: E¬ con ${P(nn.a)} y ${P(nn)}. Cada una se arma después hacia arriba (con E∀ si sale de un ∀ que tenés).`;return"La meta es ⊥: E¬ con una fórmula φ y su negación ¬φ."}
  const how=n.a.k=="or"&&c.some(f=>eq(f,n.a.l)||eq(f,n.a.r))?` ${P(n.a)} lo armás con I∨ desde ${P(c.find(f=>eq(f,n.a.l)||eq(f,n.a.r)))}, que tenés en esta rama.`:` Después armás ${P(n.a)} en el hueco que queda.`;
  return`La meta es ⊥: buscá el par con una negación que tengas. Con ${P(n)} el par es ${P(n.a)} y ${P(n)}: E¬ con esas dos.`+how}
 const dj=c.find(f=>f.k=="or"&&!c.some(h=>eq(h,f.l)||eq(h,f.r)));if(dj)return`Tenés la disyunción ${P(dj)}: E∨ (una rama por lado, en cada una probás ${P(g)}).`;
 if(g.k=="or"&&c.some(f=>eq(f,g.l)||eq(f,g.r))){const x=c.find(f=>eq(f,g.l)||eq(f,g.r));return`Tenés ${P(x)}, que es un lado de ${P(g)}: I∨ con ${P(x)}.`}
 if(g.k=="or"){const sd=[g.l,g.r],im=c.find(f=>f.k=="imp"&&sd.some(x=>eq(f.r,x))&&c.some(h=>eq(h,f.l))),cj=c.find(f=>f.k=="and"&&sd.some(x=>eq(f.l,x)||eq(f.r,x)));/* 18/11: un lado que sale de lo que tenés (E→ o E∧) */
  if(im)return`${P(im.r)} es un lado de ${P(g)} y sale de ${P(im)} con ${P(im.l)} (E→): I∨ con ${P(im.r)}.`;if(cj){const x=sd.find(x=>eq(cj.l,x)||eq(cj.r,x));return`${P(x)} es un lado de ${P(g)} y sale de ${P(cj)} (E∧): I∨ con ${P(x)}.`}}
 if(g.k=="or")return`I∨ solo si sabés qué lado vale (${P(g.l)} o ${P(g.r)}); si no, RAA suponiendo ${P(NG(g))}.`;
 if(c.some(f=>f.k=="bot"))return`Tenés ⊥: E⊥ te da ${P(g)}.`;
 return`Nada directo para ${P(g)}: RAA (suponés ${P(NG(g))} y arriba queda ⊥).`}
/* «Copiar para Claude»: el árbol actual en texto (de la conclusión hacia arriba, con sangría = premisas) */
function bqTxt(){const S=D.S,e=E[ex],cu=D.S.G[0].s=="d"?null:curG(),L=[],rl=(r,l)=>` [${RN(r)}${l?" "+l:""}]`,
 dT=(d,n)=>{const p="  ".repeat(n);if(d.r=="hip"){L.push(p+(d.l?"["+d.f+"]"+d.l:d.f)+(d.l?"  (suposición)":"  (premisa)"));return}L.push(p+d.f+rl(d.r,d.l));d.c.forEach(c=>dT(c,n+1))},
 gT=(o,n)=>{const p="  ".repeat(n);if(o.s=="d")return dT(o.d,n);
  if(!o.how){const sp=newSup(o).map(x=>"["+P(x.f)+"]"+x.d.l).join(" ");L.push(p+P(o.g)+"  ← HUECO ABIERTO"+(cu&&o.id==cu.id?" (seleccionado)":"")+(sp?"  · rama con "+sp:""));return}
  L.push(p+P(o.g)+rl(o.how.k,o.how.l));if(o.how.fd)dT(o.how.fd,n+1);o.subs.forEach(i=>gT(S.G[i],n+1))};
 gT(S.G[0],0);const fb=D.fb?D.fb.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim():"";
 return`BLOQUES · ${e.t}: ${e.P.length?e.P.join(", ")+" ":""}⊢ ${e.g}
Árbol (conclusión arriba; cada sangría son las premisas de la regla entre corchetes):
${L.join("\n")}
`+(cu?`Meta seleccionada: ${P(cu.g)} · Tengo: ${cu.ctx.map(x=>x.d.l?"["+P(x.f)+"]"+x.d.l:P(x.f)).join(", ")||"nada"}\n`:"Árbol completo.\n")+(fb?`Último mensaje: ${fb}\n`:"")}
function bqCopy(){const t=bqTxt();D.cp=t;try{navigator.clipboard.writeText(t).then(()=>{D.cp="";D.cpOk=1;bqDraw()},()=>bqDraw())}catch(_){bqDraw()}}
function bqNS(){if(EMB){EMB.err++;EMB.ns++}const o=curG(),hn=bqHint(o),th=(typeof swTeo=="function"?swTeo({s:"lg",g:"",ctx:""},{q:hn+" "+P(o.g),a:"",x:""}):"")+(window.TEMATEO?TEMATEO("lg3"):"");/* 18/11: + la teoría de las series de deducción */
 D.fb=`<div class="fb no"><b>Pista:</b> ${esc(hn)}${th}</div>`;logA("bq","lg","No sé",false,{q:"Meta: "+P(o.g)+" · Tengo: "+ctxTxt(o),x:E[ex].t,a:hn,p:"No sé",ns:1});D.fb=(D.fb||"")+bqNote();bqDraw()}
V.addEventListener("click",ev=>{if(EMB?!EMB.el.contains(ev.target):TAB!=6)return;const b=ev.target.closest("[data-b]");if(!b)return;const w=b.dataset.b;
 if(w=="g"){D.cur=+b.dataset.i;D.r=null;D.m=[];D.an=null;D.fb="";bqDraw()}
 else if(w=="r"){D.r=b.dataset.v;D.m=[];D.fb="";if(!TPL[D.r].m.length)bqDo();else bqDraw()}
 else if(w=="m"){const o=curG(),v=b.dataset.v;let m;if(v[0]=="H"){const x=o.ctx.find(y=>y.d.l==v.slice(1));m={f:x.f,hyp:x.d.l}}else if(v[0]=="T"&&v.length>1&&TMo(o)[v.slice(1)]&&(TPL[D.r].k||[])[D.m.length]=="t")m={t:v.slice(1),f:{k:"at",n:v.slice(1),a:[]}};else m={f:pool(o).concat(o.ctx.map(x=>x.f)).find(x=>P(x)==v)};D.m.push(m);if(D.m.length>=TPL[D.r].m.length)bqDo();else bqDraw()}
 else if(w=="mb"){D.m.pop();bqDraw()}
 else if(w=="an")anTap(b.dataset.v);
 else if(w=="cx"){D.r=null;D.m=[];D.an=null;bqDraw()}
 else if(w=="un"&&D.H.length){D.S=D.H.pop();D.fb="";D.r=null;D.m=[];D.an=null;bqDraw()}
 else if(w=="rs"){D=nw(ex);bqDraw()}
 else if(w=="ns")bqNS();
 else if(w=="mp"){MAPV=MAPV?0:1;D.mg=null;bqDraw()}
 else if(w=="mg"){D.mg=b.dataset.v;bqDraw()}
 else if(w=="mx"){const i=+b.dataset.i;if(i>=0){MAPV=0;ex=i;D=nw(i);bqDraw()}}
 else if(w=="cp")bqCopy();
 else if(w=="ex"){const i=+b.dataset.i;if(!unl(i)){const f=E[i].req.filter(t=>!ST.done[t]);D.fb=`<div class="fb no"><b>🔒 ${esc(E[i].t)}</b> se desbloquea cuando resuelvas: ${f.map(esc).join(", ")}.</div>`;return bqDraw()}ex=i;D=nw(ex);bqDraw()}
 else if(w=="gr"){const g=b.dataset.v;let i=E.findIndex((x,j)=>x.grp==g&&unl(j)&&!ST.done[x.t]);if(i<0)i=E.findIndex((x,j)=>x.grp==g&&unl(j));if(i>=0){ex=i;D=nw(ex)}else{D.grp=g;D.fb=""}bqDraw()}
 else if(w=="nx"){ex=nextEx();D=nw(ex);bqDraw()}});
(()=>{const st=document.createElement("style");st.textContent=".bqt{overflow-x:auto;text-align:center}.bqh{font:inherit;font-family:var(--m);border:2px dashed var(--ac);border-radius:8px;background:var(--card);color:var(--fg);padding:2px 10px;cursor:pointer;white-space:nowrap}.bqh.on{background:var(--ac);color:var(--onac);border-style:solid}.bqr{border-top-style:dashed}.bqb{font-family:var(--m);font-weight:600}.bqhy{font-family:var(--m);border-color:var(--ac)}.bqlk{opacity:.55}.bqsp{font-size:12px;color:var(--ac);white-space:nowrap;font-family:var(--m)}.bqc{display:inline-block;font-family:var(--m);border:1px solid var(--bd);border-radius:6px;padding:0 6px;margin:2px 2px 0 0;color:var(--fg)}";document.head.appendChild(st)})();

/* Deslizar: los ejercicios intermedios (los que son previa de otro, y los patrones de contradicción) son tarjetas «Árbol · …» */
/* Se quitan también las series de Lógica que se crean después de logica.js (PORT de Repaso, etc.): Lógica en Deslizar = solo árboles */
for(let i=SWC.length-1;i>=0;i--)if(SWC[i].s=="lg"&&!SWC[i].bqx&&!SWC[i].keep&&!SWC[i].arch)SWC.splice(i,1);
{const RQ=new Set(E.flatMap(x=>x.req));E.filter(x=>RQ.has(x.t)||x.grp=="Patrones de contradicción"||x.grp=="Anotaciones").forEach(x=>{const c=sw("lg","Árbol · "+x.t,null,[st("Armá el árbol",x.t,"—","")]);c.bqx=x.t;SWC.push(c)})}
return{bqOpen,bqEmbed,rd/* 16/12: el dibujo del árbol se recicla en la pestaña ∀∃ (cuantif.js) */,req:t=>{const x=E.find(y=>y.t==t);return x?x.req:[]},_go:(t,all)=>{if(all)ST.done=Object.fromEntries(E.map(x=>[x.t,1]));const i=E.findIndex(x=>x.t==t);ex=i;D=nw(i);bqDraw()},_reset:()=>{ST.done={};ex=0;D=nw(0);bqDraw()}};/* _go/_reset: solo para pruebas */

})();
const bqOpen=BQ.bqOpen;
