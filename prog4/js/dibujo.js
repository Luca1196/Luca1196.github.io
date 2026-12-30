/* DIBUJOS. Formas tomadas de estudiar (js/examen.js y casilleros de nucleo.js). Los huecos los pone tarjeta.js con v(k). */
/* MENSAJE: origen → destino ｜ nº: [condición] var := operación (parámetros) «estereotipo». [condición] y var := se ven siempre,
   para no adelantar si van (t:null = va vacío). */
const MSJ=[["f","origen"],["t","destino"],["n","nº"],["c","[condición]"],["r","var :="],["o","operación"],["p","(parámetros)"],["s","«estereotipo»"]];
const dMensaje=v=>`${v("f")} → ${v("t")} ｜ ${v("n")} ${v("c")} ${v("r")} ${v("o")} ${v("p")} ${v("s")}`;
/* m = {f,t,n,c,r,o,p,s}; por = razón de cada casillero */
/* SINTAXIS PIEZA POR PIEZA (como en /estudiar; Luca, 19/12: «las fichas me enseñan la sintaxis de los mensajes»): origen y destino
   se arman con fichas sueltas: nombre, «:», Clase y «*». Así se practica cuándo va el «:» y cuándo el «*». */
const trozos=o=>{const s=/\s*\*\s*$/.test(o),b=o.replace(/\s*\*\s*$/,""),r=[];if(b.includes(":")){const[a,c]=b.split(":");if(a)r.push(a);r.push(":",c)}else r.push(b);if(s)r.push("*");return r};
const unir=P=>P.join("").replace(/\*$/," *");
const huecosMsj=(m,por)=>MSJ.map(([k,nombre])=>Object.assign({k,nombre,t:m[k]||null,por:(por||{})[k]||""},(k=="f"||k=="t")&&m[k]?{partes:trozos(m[k])}:{}));
const lineaMsj=m=>`${m.n} ${m.f} → ${m.t} : ${[m.c,m.r,m.o+m.p].filter(Boolean).join(" ")} ${m.s}`;
/* CLASES y flechas: en uml.js */
/* DSS: M = [{t: mensaje, nota}] o {fr:"loop", g, M} o {sep} */
const dDss=M=>{const f=L=>L.map(m=>m.fr?`<div class="fr"><b>${m.fr}</b> [${m.g}]${f(m.M)}</div>`:m.sep?`<div class="sep">[${m.sep}]</div>`:`<div class="ms"><span>${m.t}</span></div>${m.nota?`<span class="nota">${m.nota}</span>`:""}`).join("");
 return`<div class="dss"><div class="vida"><span class="act"><svg viewBox="0 0 20 30" width="16" height="24" aria-hidden="true"><circle cx="10" cy="5" r="4"/><path d="M10 9v11M2 13h16M10 20l-6 9M10 20l6 9"/></svg>Actor</span><span class="sis">:Sistema</span></div><div class="cpo">${f(M)}</div></div>`};
/* CÓDIGO: T = texto con huecos escritos {k} */
/* código: una línea por div con sangría francesa (30/12, nota de Luca: «el igual queda abajo, en otro renglón»). Si una línea se parte,
   la continuación queda corrida a la derecha, y se ve que es la misma instrucción. */
const dCodigo=(T,v)=>`<pre class="codl">${T.split("\n").map(l=>{const n=l.match(/^ */)[0].length;return`<div style="padding-left:${n/2+2}em;text-indent:-2em">${esc(l.trim()).replace(/\{(\w+)\}/g,(_,k)=>v(k))||"&nbsp;"}</div>`}).join("")}</pre>`;
