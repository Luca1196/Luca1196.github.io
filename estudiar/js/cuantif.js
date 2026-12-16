/* PESTAÑA ∀∃ ANOTACIONES (t13). Pedido de Luca, 15/12/2026: «quitá de Dudas las tarjetas de anotaciones de cuantificadores. Quiero una
   pestaña específica de cuantificadores con un motor: se generan las hipótesis abiertas y un paso en el que se elimina un cuantificador.
   Fichas para armar la anotación; como distractores, los errores habituales».
   MOTOR (skill «Motor generador»): cada TARJETA es un PATRÓN (8 abajo); cada aparición es una INSTANCIA nueva (otras letras, términos,
   fórmulas e hipótesis). La caja y la estadística son del patrón, no de la instancia.
   - Lo que NO importa (varía libre): predicados, variables, términos, cuántas premisas, el orden de las fichas.
   - Lo que DECIDE: en E∀, qué término reemplaza a qué variable y en qué fórmula; en E∃, qué hipótesis están ABIERTAS en ese punto.
   - Casos borde por patrón: t = x (x libre para x), ∀ anidado, E∃ sin otras abiertas, suposición abierta de un I→ de más abajo,
     suposición ya cancelada más arriba (no va).
   ANOTACIÓN (notación de las soluciones oficiales, p. ej. Jul26 3):
   - E∀: (∗) t libre para x en φ
   - E∃: (∗) x ∉ FV(ψ, hipótesis abiertas salvo [φ])   (orden de la lista libre)
   FICHAS: banco completo a la vista (skill §5.6); se llena en el orden de la hoja. Una ficha de un casillero posterior avisa «todavía no»
   (no es error). Un distractor es error y explica cuál es el error habitual.
   REPETICIÓN: cajas por turnos (skill «Repetición espaciada única»): mal → caja 0, vuelve 3 respuestas después; 1 → 6; 2 → 15; 3 → 35;
   4 → al final. Bien sube una caja (nueva acertada → caja 2). Estado «cq1» sincronizado. */
(function(){
 const PAT=[
  {id:"ea-c",r:"E∀",n:"E∀ con una constante"},{id:"ea-f",r:"E∀",n:"E∀ con un término de función"},
  {id:"ea-x",r:"E∀",n:"E∀ con t = x (caso borde)"},{id:"ea-an",r:"E∀",n:"E∀ con un ∀ anidado"},
  {id:"ee-0",r:"E∃",n:"E∃ sin otras abiertas (caso borde)"},{id:"ee-p",r:"E∃",n:"E∃ con premisas abiertas"},
  {id:"ee-s",r:"E∃",n:"E∃ con una suposición abierta de más abajo"},{id:"ee-c",r:"E∃",n:"E∃ con una suposición ya cancelada"},
  /* 16/12 (Luca: «en eliminar cuantificadores el E∃ nunca cambia el nombre de la variable; quiero ejemplos en los que sí» y, sobre Feb26 3b,
     «necesito ejemplos en la sección para practicar eso»). ee-v: la variable del ∃ ya está libre en una premisa, así que el ∃ se abre con
     una NUEVA. ie-w: I∃ pasa de la variable del testigo a la del ∃ (z ⟶ (∃w)), como Feb26 3b. */
  {id:"ee-v",r:"E∃",n:"E∃ con variable nueva (la del ∃ está ocupada)"},{id:"ie-w",r:"I∃",n:"I∃ que cambia de variable (como Feb26 3b)"}];
 const pick=a=>a[Math.floor(Math.random()*a.length)],mez=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const V1=["x","y","z","u"],CT=["c","d","e"];
 /* fórmula con la variable v libre y, opcional, otra variable libre w; sin la variable prohibida no */
 const conV=(v,w)=>{const a=pick(["P","Q"]),b=pick(["R","S"]);return pick([`${a}(${v})`,`${b}(${v}, ${w||pick(CT)})`,`${a}(${v}) → ${pick(["P","Q"])}(${w||pick(CT)})`,`${b}(${w||pick(CT)}, ${v}) ∧ ${a}(${v})`,`¬${b}(${v}, ${v})`])};
 const sinV=(no)=>{const ok=V1.filter(v=>v!=no),v=pick(ok),k=pick(CT);return pick([`${pick(["P","Q"])}(${k})`,`(∀${v})${pick(["P","Q"])}(${v})`,`${pick(["R","S"])}(${v}, ${k})`,`(∃${v})${pick(["R","S"])}(${v}, ${v})`,`${pick(["P","Q"])}(${v}) ∨ ${pick(["P","Q"])}(${k})`])};
 const sust=(f,x,t)=>f.replace(new RegExp("(?<![A-Za-z∀∃])"+x+"(?![A-Za-z])","g"),t);
 const par=f=>{let g=f;for(let i=0;i<4;i++)g=g.replace(/\([^()]*\)/g,"");return /[∧∨→↔]/.test(g)?"("+f+")":f}/* paréntesis solo si hay un conectivo binario afuera */;
 function gen(p){const x=pick(V1),others=V1.filter(v=>v!=x),y=pick(others),I={p,x};
  if(p.id=="ie-w"){/* I∃: de φ(z) a (∃w)φ(w). Anotación: z libre para w en φ(w) */
   const w=y,z=pick(others.filter(v=>v!=w)),phi=conV(w,pick(CT)),inst=sust(phi,w,z);
   Object.assign(I,{phi,t:z,x:w,from:inst,to:`(∃${w})${par(phi)}`,prem:[inst]});
   I.slots=[{l:"término",ok:z},{l:"relación",ok:"libre para"},{l:"variable",ok:w},{l:"en",ok:"en",fijo:1},{l:"fórmula",ok:par(phi)}];
   I.bad=[{c:"∉ FV(",why:"I∃, como E∀, sustituye: pide «libre para». «∉ FV» es de E∃ e I∀."},
    {c:`(∃${w})${par(phi)}`,why:"Es la fórmula SIN el ∃: la φ con la variable del ∃."},
    {c:par(inst),why:`Esa es la instancia con ${z}; en la anotación va φ con la variable ${w}.`}];
   I.ans=`(∗) ${z} libre para ${w} en ${par(phi)}`;
   I.tree={r:"I∃",f:I.to,s:"∗",c:[{r:"hip",f:inst}]};I.libres=[];
   I.ctxN=`El testigo es ${z} y la variable del ∃ es ${w}: I∃ puede usar el nombre que quiera para la ligada (Feb26 3b: z ⟶ (∃w)).`}
  else if(p.id=="ee-v"){/* E∃ con variable nueva: la premisa tiene x libre, así que [φ(x)] no sirve */
   const A=pick(["P","Q"]),Qx=`${A=="P"?"Q":"P"}(${x})`,inst=`${A}(${y})`,psi=`(∃${y})(${inst} ∧ ${Qx})`;
   Object.assign(I,{phi:`${A}(${x})`,psi,prem:[Qx],ex:`(∃${x})${A}(${x})`,der:[]});
   I.tree={r:"E∃",l:1,f:psi,s:"∗",c:[{r:"hip",f:I.ex},{r:"I∃",f:psi,c:[{r:"I∧",f:`${inst} ∧ ${Qx}`,c:[{r:"hip",f:inst,l:1},{r:"hip",f:Qx}]}]}]};
   I.libres=[];const lista=[psi,Qx];
   I.slots=[{l:"variable",ok:y},{l:"∉ FV(",ok:"∉ FV("},{l:"lista",lista}];
   I.bad=[{c:x,why:`${x} ya está libre en la premisa ${Qx}: por eso el ∃ se abrió con la nueva ${y}, y la anotación es sobre ${y}.`},
    {c:"libre para",why:"«libre para» es de E∀ e I∃. E∃ pide «∉ FV»."},
    {c:`[${inst}]¹`,why:`[${inst}]¹ es la que cancela este E∃: se excluye.`}];
   I.ans=`(∗) ${y} ∉ FV(${lista.join(", ")})`;
   I.ctxN=`El ∃ es de ${x}, pero ${x} está libre en la premisa ${Qx}: se supone [${inst}]¹ con una variable nueva. Versito: si la variable ya está ocupada, el ∃ se abre con una nueva.`}
  else if(p.r=="E∀"){let phi,t;
   if(p.id=="ea-an"){const w=pick(others.filter(v=>v!=y));phi=`(∀${w})${pick(["R","S"])}(${x}, ${w})`;t=pick([pick(CT),`f(${y})`])}
   else{phi=conV(x,pick([y,null]));t=p.id=="ea-c"?pick(CT):p.id=="ea-f"?pick(["f","g"])+"("+pick([y,pick(CT)])+")":x}
   const prem=[`(∀${x})${par(phi)}`].concat(Math.random()<.6?[sinV(null)]:[]);
   Object.assign(I,{phi,t,from:`(∀${x})${par(phi)}`,to:sust(phi,x,t),prem});
   const other=pick(CT.filter(k=>k!=t).concat([`f(${y})`]).filter(k=>k!=t));
   I.slots=[{l:"término",ok:t},{l:"relación",ok:"libre para"},{l:"variable",ok:x},{l:"en",ok:"en",fijo:1},{l:"fórmula",ok:par(phi)}];
   I.bad=[{c:x==t?y:x,why:x==t?`La variable es la cuantificada: ${x}. ${y} no aparece en la regla.`:`Al revés: es el TÉRMINO ${t} el que tiene que estar libre para la variable ${x} (${t} reemplaza a ${x}).`},
    {c:"∉ FV(",why:"«∉ FV» es de E∃ e I∀. E∀ (como I∃) pide «libre para»."},
    {c:I.from,why:"Es la fórmula SIN el ∀: la φ donde se hace la sustitución."},
    {c:par(I.to),why:"Es φ ANTES de sustituir, no el resultado."}];
   if(t!=x)I.bad.push({c:other,why:`El término es el que reemplaza a ${x} en el paso: ${t}.`});
   I.ans=`(∗) ${t} libre para ${x} en ${par(phi)}`;I.tree={r:"E∀",f:I.to,s:"∗",c:[{r:"hip",f:I.from}]};I.libres=prem.slice(1)}
  else{/* 16/12 (Luca: «explicame esta deducción, siento que faltan pasos»): antes ψ salía al azar y NO se derivaba de [φ]: defecto.
     Ahora ψ se deriva de verdad y se muestra la derivación (en una línea por regla). Ninguna fórmula de la lista tiene x libre. */
   const k=pick(CT),A=pick(["P","Q"]),Bq=pick(["R","S"]),B=`${Bq}(${pick([y,k])}, ${k})`,Ax=`${A}(${x})`;
   let phi,psi,der,prem=[],sup=null,canc=null;
   if(p.id=="ee-0"){phi=`${Ax} ∧ ${B}`;psi=B;der=[`[${phi}]¹ ⟹ ${B} (E∧)`]}
   else if(p.id=="ee-p"){const w=others.find(v=>v!=y)||y;phi=Ax;const ley=`(∀${w})(${A}(${w}) → ${B})`;prem=[ley].concat(Math.random()<.5?[sinV(x)]:[]);psi=B;
    der=[`${ley} ⟹ ${Ax} → ${B} (E∀, con ${x} en lugar de ${w})`,`[${Ax}]¹ y ${Ax} → ${B} ⟹ ${B} (E→)`]}
   else if(p.id=="ee-s"){phi=`${Ax} ∧ ${B}`;sup=`${pick(["P","Q"])}(${k})`;psi=`${B} ∧ ${sup}`;prem=Math.random()<.5?[sinV(x)]:[];
    der=[`[${phi}]¹ ⟹ ${B} (E∧)`,`${B} y [${sup}]² ⟹ ${psi} (I∧)`]}
   else{phi=`${Ax} ∧ ${B}`;canc=`${pick(["P","Q"])}(${k})`;psi=`${canc} → (${B} ∧ ${canc})`;prem=Math.random()<.5?[sinV(x)]:[];
    der=[`[${phi}]¹ ⟹ ${B} (E∧)`,`${B} y [${canc}]³ ⟹ ${B} ∧ ${canc} (I∧)`,`⟹ ${psi} (I→³, cancela [${canc}]³)`]}
   Object.assign(I,{phi,psi,prem,sup,canc,der,ex:`(∃${x})${par(phi)}`});
   /* 16/12 (Luca: «ya teníamos una manera de renderizar las derivaciones, reciclá ese código»): el árbol se dibuja con rd() de bloques.js
      (nodo = {r: regla, f: fórmula, l: número de cancelación, c: hijos de arriba, s: nota}). El paso que se anota lleva la nota «∗». */
   const ex=I.ex,hp={r:"hip",f:phi,l:1},eA=f=>({r:"E∧",f:B,c:[hp]});let rama;
   if(p.id=="ee-0")rama=eA();
   else if(p.id=="ee-p")rama={r:"E→",f:B,c:[{r:"hip",f:Ax,l:1},{r:"E∀",f:`${Ax} → ${B}`,c:[{r:"hip",f:prem[0]}]}]};
   else if(p.id=="ee-s")rama={r:"I∧",f:psi,c:[eA(),{r:"hip",f:sup,l:2}]};
   else rama={r:"I→",l:3,f:psi,c:[{r:"I∧",f:`${B} ∧ ${canc}`,c:[eA(),{r:"hip",f:canc,l:3}]}]};
   let t={r:"E∃",l:1,f:psi,s:"∗",c:[{r:"hip",f:ex},rama]};
   if(p.id=="ee-s")t={r:"I→",l:2,f:`${sup} → (${psi})`,c:[t]};
   I.tree=t;I.libres=prem.filter(f=>p.id!="ee-p"||f!=prem[0]);
   const lista=[psi].concat(prem,sup?[sup]:[]);
   I.slots=[{l:"variable",ok:x},{l:"∉ FV(",ok:"∉ FV("},{l:"lista",lista}];
   I.bad=[{c:"libre para",why:"«libre para» es de E∀ e I∃. E∃ (como I∀) pide «∉ FV»."},
    {c:y,why:`La variable es la del ∃ que se elimina: ${x}.`},
    {c:`[${phi}]¹`,why:`[${phi}]¹ es la suposición que cancela ESTE E∃¹: se excluye (justo es la que tiene ${x} libre).`}];
   if(canc)I.bad.push({c:`[${canc}]³`,why:`[${canc}]³ ya la canceló el I→³ que está entre la hoja y este paso (mirá la derivación): acá no es abierta.`});
   I.ans=`(∗) ${x} ∉ FV(${lista.join(", ")})`}
  I.bank=mez(I.slots.flatMap(s=>s.lista?s.lista:s.fijo?[]:[s.ok]).concat(I.bad.map(b=>b.c)).filter((c,i,a)=>a.indexOf(c)==i));
  I.k=0;I.put=[];I.err=0;I.msg="";return I}
 /* ---- estado y cajas ---- */
 const KEY="cq1",GAP=[3,6,15,35];let S=null,C=null;
 const ld=()=>{try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){S=null}S=S||{n:0,c:{}};PAT.forEach((p,i)=>{if(!S.c[p.id])S.c[p.id]={b:0,d:i,ok:0,no:0,nueva:1}})},
  sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},
  next=()=>PAT.slice().sort((a,b)=>S.c[a.id].d-S.c[b.id].d||S.c[a.id].b-S.c[b.id].b)[0];
 function responder(ok){const e=S.c[C.p.id];S.n++;if(ok){e.ok++;e.b=Math.min(4,e.nueva?2:e.b+1)}else{e.no++;e.b=0}e.nueva=0;
  e.d=S.n+(e.b>=4?2*PAT.length+10:GAP[e.b]);sv()}
 const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]);
 function draw(){if(!C){ld();C=gen(next())}const I=C,p=I.p,e=S.c[p.id],cnt=[0,1,2,3,4].map(b=>PAT.filter(q=>S.c[q.id].b==b).length);
  const pills=cnt.map((k,b)=>`<span class="chip${b==e.b?" sel":""}" style="font-size:12px">📦${b}: ${k}</span>`).join(" ");
  /* contexto: el árbol (rd de bloques.js) y las premisas abiertas que el árbol no usa */
  const arbol=typeof BQ!="undefined"&&BQ.rd?`<div class="pft" style="font-size:12px;padding:8px 28px 8px 4px">${BQ.rd(I.tree)}</div>`:`<div>${esc(p.r)}</div>`;
  const ctx=`<div class="lbl">Derivación · anotá el paso marcado con (∗)</div>${arbol}`+(I.libres.length?`<div class="lbl" style="margin-top:8px">Otras premisas del problema (abiertas)</div><div>${I.libres.map(esc).join("<br>")}</div>`:"")+(I.ctxN&&I.k>=I.slots.length?`<div class="mut" style="margin-top:8px">${esc(I.ctxN)}</div>`:"");
  const armado=I.put.map(esc).join(" ")+(I.k>=I.slots.length?(p.r=="E∃"?" )":""):" <b>?</b>");
  const s=I.slots[Math.min(I.k,I.slots.length-1)],fin=I.k>=I.slots.length;
  const pide=fin?"":s.lista?`la lista (orden libre; faltan ${s.lista.filter(f=>!I.put.includes(f)).length})`:s.l;
  const bank=I.bank.map(c=>{const used=I.slots.some(z=>z.lista&&z.lista.includes(c))&&I.put.includes(c)/* t = x: la misma ficha va en dos casilleros */;return`<button class="btn chip" data-cq="f" data-v="${esc(c)}"${used||fin?" disabled":""}>${esc(c)}</button>`}).join("");
  V.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>∀∃ Anotaciones</b><span class="mut">${esc(p.n)} · 📦 caja ${e.b}</span></div><div style="margin-top:6px">${pills}</div></div>
  <div class="card">${ctx}<div class="lbl" style="margin-top:10px">Anotación${fin?"":" · ahora: "+pide}</div><div style="font-size:17px;margin:6px 0">(∗) ${armado}</div>
  <div class="bank">${bank}</div>${I.msg}
  ${fin?`<div class="fb ${I.err?"no":"ok"}"><b>${I.err?"Con errores":"Bien"}.</b> ${esc(I.ans)}</div><button class="btn pri big" data-cq="sig">Siguiente</button>`:""}</div>`}
 function ficha(c){const I=C,s=I.slots[I.k];if(!s)return;const ok=s.lista?s.lista.includes(c)&&!I.put.includes(c):c==s.ok;
  if(ok){I.put.push(c);I.msg="";if(!s.lista||s.lista.every(f=>I.put.includes(f))){I.k++;while(I.slots[I.k]&&I.slots[I.k].fijo){I.put.push(I.slots[I.k].ok);I.k++}}
   if(I.k>=I.slots.length){responder(!I.err);if(typeof logA=="function")logA("bq","lg","∀∃ · "+I.p.n,!I.err,{q:I.p.r+": "+(I.to||I.psi),a:I.ans})}}
  else{const later=I.slots.slice(I.k+1).some(z=>z.lista?z.lista.includes(c):z.ok==c);
   if(later){I.msg=`<div class="fb">Todavía no: ahora va ${esc(s.lista?"la lista":s.l)}.</div>`}
   else{const b=I.bad.find(z=>z.c==c);I.err++;I.msg=`<div class="fb no"><b>No.</b> ${esc(b?b.why:"Esa no va en la anotación.")}</div>`;
    if(typeof logA=="function")logA("bq","lg","∀∃ · "+I.p.n,false,{q:I.p.r+": "+(I.to||I.psi),a:I.ans,p:c,x:b?b.why:""})}}
  draw()}
 /* pestaña */
 const b=document.createElement("button");b.id="t13";b.className="btn tab";b.textContent="∀∃";
 const nav=document.querySelector("nav.tabs"),t12=$("t12");if(nav){if(t12&&t12.nextSibling)nav.insertBefore(b,t12.nextSibling);else nav.appendChild(b)}
 V.addEventListener("click",ev=>{if(TAB!=13)return;const x=ev.target.closest("[data-cq]");if(!x)return;if(x.dataset.cq=="f")ficha(x.dataset.v);else if(x.dataset.cq=="sig"){C=null;draw()}});
 {const _tab=tab;tab=function(i){const y=$("t13");if(y)y.className="btn tab"+(i==13?" on":"");if(i!=13)return _tab(i);_tab(5);TAB=13;
   ["t0","t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12"].forEach(j=>{const z=$(j);if(z)z.className="btn tab"});if(y)y.className="btn tab on";draw()}}
 b.onclick=()=>tab(13);
 window.cqGen=gen;window.cqPAT=PAT;window.cqCur=()=>C;
})();
