/* TARJETA CORTA (16/12, Luca: «parece que el skill no quedó claro. Una tarjeta no puede ser tan larga», sobre «Feb26 · P3 · el diseño»).
   Medido ese día: una tarjeta de mensajes ocupaba 2683 px en el celular (más de 3 pantallas). REGLA: una tarjeta sin responder entra en UNA pantalla de
   celular, encabezado incluido. Este archivo es el ÚNICO lugar que decide qué queda a la vista; se carga después de todo lo que dibuja.
   1) RETIRADO (16/12, Luca: «del contenido de programación actual solo quiero que conserves el formato de fichas para armar mensajes de
      comunicación; todo lo demás lo vamos a hacer de nuevo»): modelo de dominio, DSS, DCD, C++ y, en comunicación, «recorrido» y «desarmá».
      Quedan ocultos (hid), no borrados: no salen en Principal, Mis errores, Árbol ni meta.
   2) SIN PAQUETES: cada mensaje es una tarjeta sola. Si sale sin errores sigue el mensaje que viene; si sale con errores, se pasa a otra cosa. Se puede
      cortar en cualquier momento sin perder nada (5 minutos alcanzan).
   3) A LA VISTA: qué tengo, qué se necesita, los mensajes ya dibujados que hacen falta para numerar (el que lo dispara y el hermano anterior), los
      casilleros y las fichas. La letra, el diagrama y el «Recordá» van plegados; al fallar se muestra solo la frase del dato. */
(()=>{
 const cor=c=>c.s=="p4"&&!c.p4n&&isSlot(c),G={};
 SWC.filter(c=>c.s=="p4"&&!c.p4n).forEach(c=>{
  if(!cor(c)){c.hid=1;return}
  const g=c.g.replace(/ · [^·]+$/,"");(G[g]=G[g]||[]).push(c)});
 const OLD=new Map(SWC.filter(c=>c.s=="p4"&&c.pack&&c.pack.some(cor)).map(o=>[o,{req:o.req||[],toks:o.toks||[],L:o.pack.filter(cor)}]));
 OLD.forEach((x,o)=>{delete o.toks;delete o.req;x.L.forEach(c=>{delete c.ln;delete c.pk;c.req=[];c.toks=["s:"+c.g]});
  x.L[0].req=x.req.slice();x.L[x.L.length-1].toks.push(...x.toks)});
 Object.values(G).forEach(L=>L.forEach((c,i)=>{if(i)c.req=["s:"+L[i-1].g].concat(c.req||[]);c.next=L[i+1]}));
 TPROV=null;
 const prev=c=>{const L=G[c.g.replace(/ · [^·]+$/,"")]||[],i=L.indexOf(c),n=x=>x.dg.cur.n.replace(/\*/g,""),par=s=>s.split(".").slice(0,-1).join("."),me=n(c),b=L.slice(0,i),
   p=b.find(x=>n(x)==par(me)),h=b.filter(x=>par(n(x))==par(me)).pop();return[p,h].filter(Boolean)};
 /* mensaje ya dibujado, en corto: alcanza para numerar (quién lo mandó, a quién y qué) */
 const brev=L=>L.n+": "+L.from.replace(/^(\w+):.*/,"$1")+" → "+L.to.replace(/^(\w+):.*/,"$1")+" : "+(L.res?L.res+" := ":"")+L.op+"()";
 const fold=(t,nodes,open,key)=>{const d=document.createElement("details");d.className="cfold";d.open=!!open;d.innerHTML=`<summary>${t}</summary>`;nodes.forEach(x=>d.appendChild(x));if(key)d.dataset.k=key;return d};
 const OP={};/* plegados que Luca dejó abiertos: se recuerdan entre redibujos (cada ficha redibuja la tarjeta) */
 V.addEventListener("toggle",e=>{const k=e.target.dataset&&e.target.dataset.k;if(k)OP[k]=e.target.open},true);
 let LAST=null;
 const _d=swDraw;swDraw=function(){_d.apply(this,arguments);try{corta()}catch(e){console.error("corta",e)}};
 function corta(){if(TAB!=3||!SW||!SW.c)return;const R=V.firstElementChild,card=R&&R.querySelector(":scope>.swc,:scope>.card");if(!card)return;
  if(LAST!==SW){LAST=SW;delete OP.letra}
  /* encabezado: queda solo la línea de hoy; nivel, totales, temas y avisos, plegados */
  const top=[];for(let x=R.firstElementChild;x&&x!==card;x=x.nextElementSibling)top.push(x);
  const hoy=top.find(x=>/Hoy/.test(x.textContent)&&x.querySelector(".pb")&&x.querySelector(".cnt"));
  const rest=top.filter(x=>x!==hoy);if(rest.length)R.insertBefore(fold("⚙ Temas y progreso",rest,OP.temas,"temas"),card);
  const c=SW.c,sn=card.querySelector(":scope>.sn"),qt=card.querySelector(":scope>.qt");
  if(!cor(c)||!sn||!qt)return;
  const b=SW.bs||{},show=document.createElement("div");show.className="cctx";
  const add=(h,x)=>{const d=document.createElement("div");d.innerHTML=h;if(x)d.className=x;show.appendChild(d)};
  [...sn.querySelectorAll("div")].filter(x=>!x.querySelector("div")&&/^(Tengo:|▶)/.test(x.textContent.trim())).forEach(x=>add(x.innerHTML,x.className.includes("hl")?"hl":""));
  const P=prev(c);if(P.length)add("Ya está: "+P.map(x=>`<div class="cmsg">${esc(brev(x.dg.cur))}</div>`).join(""),"mut");
  if(!/^(find|next|create|add|remove|destroy|getInstance)$/.test(c.dg.cur.op))add(`La operación se llama <b>${esc(c.dg.cur.op)}</b>`,"mut");
  if(b.m)[...sn.querySelectorAll(".hl")].filter(x=>!/^(Tengo:|▶)/.test(x.textContent.trim())).slice(0,2).forEach(x=>add("👀 "+x.innerHTML,"hl"));
  const mv=[];for(let x=sn.nextElementSibling;x&&x!==qt;x=x.nextElementSibling)mv.push(x);/* diagrama y Recordá */
  const teo=card.querySelector("#teob");sn.before(show);
  qt.remove();const lb=card.querySelector(":scope>.lbl");if(lb)/* sin el número en el título: es una de las fichas, lo regalaba */lb.innerHTML=`<b class="sj">Armá el mensaje</b> · ${esc(c.g.replace(/ · [^·]+$/,""))}`;
  {const o=card.querySelector(":scope>.fb.no>.mut");if(o&&/^Orden:/.test(o.textContent.trim()))o.remove()}/* el orden ya se ve en los casilleros */
  const bot=[...card.querySelectorAll(':scope>[data-w="tns"],:scope>[data-w="tsh"],:scope>[data-w="tmk"]')],row=document.createElement("div");row.className="cbot";
  const nt=card.querySelector(":scope>.nt"),NM={tns:"No sé",tsh:"Ver",tmk:/✓/.test((bot.find(x=>x.dataset.w=="tmk")||{}).textContent||"")?"★ Marcada":"☆ Marcar"};
  bot.sort((x,y)=>"tns,tsh,tmk".indexOf(x.dataset.w)-"tns,tsh,tmk".indexOf(y.dataset.w)).forEach(x=>{x.textContent=NM[x.dataset.w];x.removeAttribute("style");row.appendChild(x)});
  if(bot.length)card.insertBefore(row,nt);
  const f=fold("Letra y diagrama",(teo?[teo]:[]).concat([sn],mv),OP.letra,"letra");card.insertBefore(f,nt||null)}
 const s=document.createElement("style");s.textContent=`.cfold{margin:6px 0;font-size:14px}.cfold>summary{cursor:pointer;color:var(--mut,#667);padding:4px 0}
.cctx{font-size:15px;line-height:1.4;margin:6px 0 8px}.cctx>div{margin:3px 0}.cmsg{font-family:var(--m);font-size:13px;overflow-wrap:anywhere}
.cbot{display:flex;gap:8px;margin-top:8px}.cbot .btn{flex:1;margin:0;padding:8px 4px;font-size:14px}
#swc .bank{gap:6px;margin-top:8px}#swc .bank .tile{padding:6px 9px;margin:0;font-size:13px}#swc .bpl{padding:6px;margin:6px 0}#swc .bpl .chip{padding:4px 8px;font-size:12px}#swc .bpl .chip.sel .mut{color:#fff}#swc>.lbl{margin-bottom:2px}#swc{padding:10px 12px;margin-top:6px}#swc .bpl .row{gap:3px!important}`;document.head.appendChild(s);
 window.CORTA={cor,G};
})();
