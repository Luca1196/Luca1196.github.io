/* DIBUJOS. Formas tomadas de estudiar (js/examen.js y casilleros de nucleo.js). Los huecos los pone tarjeta.js con v(k). */
/* MENSAJE: origen → destino ｜ nº: [condición] var := operación (parámetros) «estereotipo». [condición] y var := se ven siempre,
   para no adelantar si van (t:null = va vacío). */
const MSJ=[["f","origen"],["t","destino"],["n","nº"],["c","[condición]"],["r","var :="],["o","operación"],["p","(parámetros)"],["s","«estereotipo»"]];
const dMensaje=v=>`${v("f")} → ${v("t")} ｜ ${v("n")} ${v("c")} ${v("r")} ${v("o")} ${v("p")} ${v("s")}`;
/* m = {f,t,n,c,r,o,p,s}; por = razón de cada casillero */
const huecosMsj=(m,por)=>MSJ.map(([k,nombre])=>({k,nombre,t:m[k]||null,por:(por||{})[k]||""}));
const lineaMsj=m=>`${m.n} ${m.f} → ${m.t} : ${[m.c,m.r,m.o+m.p].filter(Boolean).join(" ")} ${m.s}`;
/* CLASES */
const dClase=(n,{st,at,op}={})=>`<div class="cl"><div class="h">${st?`<i>${st}</i>`:""}${n}</div><div class="a">${(at||[]).map(x=>`<div>${x}</div>`).join("")}</div>${op?`<div class="a">${op.map(x=>`<div>${x}</div>`).join("")}</div>`:""}</div>`;
const dHereda=(base,hijos)=>`<div class="gen">${base}<span class="tri">△</span><div class="hijos">${hijos.join("")}</div></div>`;
const dAso=(a,ma,mb,b,{dep,punta}={})=>`<div class="aso${dep?" dep":""}"><b>${a}</b>${ma||""}<span class="ln"></span>${punta||dep?"➤":""}${mb||""}<b>${b}</b></div>`;
/* DSS: M = [{t: mensaje, nota}] o {fr:"loop", g, M} o {sep} */
const dDss=M=>{const f=L=>L.map(m=>m.fr?`<div class="fr"><b>${m.fr}</b> [${m.g}]${f(m.M)}</div>`:m.sep?`<div class="sep">[${m.sep}]</div>`:`<div class="ms">${m.t}</div>${m.nota?`<span class="nota">${m.nota}</span>`:""}`).join("");
 return`<div class="dss"><div class="vida"><span>Actor</span><span>:Sistema</span></div><div class="cpo">${f(M)}</div></div>`};
/* CÓDIGO: T = texto con huecos escritos {k} */
const dCodigo=(T,v)=>`<pre>${esc(T).replace(/\{(\w+)\}/g,(_,k)=>v(k))}</pre>`;
