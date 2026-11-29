/* INICIO: se carga al final; engancha pestañas y abre la pestaña del hash. */
[0,1,2,3,4,5,6,7,8,9].forEach(i=>{const x=$("t"+i);if(x)x.onclick=()=>tab(i)});
/* COPIAR TARJETA (pedido de Luca): botón fijo 📋 que copia la tarjeta visible (las tarjetas deslizables no dejan
   seleccionar texto) con su identificación, para pegarla en el chat cuando algo está mal. */
(()=>{const TN={0:"Repaso",1:"Ejercicios Prog4",2:"Ejercicios Lógica",3:"Principal",4:"Oído",5:"Errores",6:"Bloques",7:"Básico",9:"Árbol"};
 const st=document.createElement("style");st.textContent="#cpc{position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:50;border-radius:99px;width:44px;height:44px;padding:0;font-size:18px;opacity:.9;box-shadow:0 2px 10px rgba(0,0,0,.25)}";document.head.appendChild(st);
 const b=document.createElement("button");b.id="cpc";b.className="btn";b.textContent="📋";b.title="Copiar tarjeta";b.setAttribute("aria-label","Copiar tarjeta");document.body.appendChild(b);
 const cp=t=>{const ok=()=>{b.textContent="✓";setTimeout(()=>b.textContent="📋",1500)},fb=()=>{const x=document.createElement("textarea");x.value=t;x.style.cssText="position:fixed;opacity:0";document.body.appendChild(x);x.select();try{document.execCommand("copy");ok()}catch(e){prompt("Copiá este texto:",t)}x.remove()};
  try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}};
 b.onclick=()=>{let id="";
  if(typeof OI!="undefined"&&OI&&(TAB==3||TAB==4))id=`tarjeta de oído · nota ${NN[OI.pc]} · cuerda ${MSTR[OI.s][0]} traste ${OI.f}`;
  else if((TAB==3||TAB==7)&&typeof SW!="undefined"&&SW&&SW.c)id=`serie ${SW.c.id} · ${SW.c.g||""}${SW.c.steps?" · paso "+(SW.i+1)+" de "+SW.c.steps.length:""}`;
  else if(TAB==0&&typeof Q!="undefined"&&Q&&Q.q&&Q.q[Q.i])id="tarjeta "+Q.q[Q.i].id;
  const el=(TAB==3||TAB==7)&&!(typeof OI!="undefined"&&OI)?(V.querySelector("#swc")||V.querySelector(".card")||V):V;
  const cl=el.cloneNode(true);const nts=[...el.querySelectorAll("textarea")].map(t=>t.value.trim()).filter(Boolean);cl.querySelectorAll("#fbs,button,.nt").forEach(x=>x.remove());cl.style.cssText="position:fixed;left:-9999px;white-space:pre-wrap";document.body.appendChild(cl);let tx=(cl.innerText||"").replace(/\n{3,}/g,"\n\n").trim()+nts.map(n=>"\nNOTA DE LUCA: "+n).join("");cl.remove();
  if(TAB==1||TAB==2){try{tx=($("fr").contentDocument.querySelector("main")||$("fr").contentDocument.body).innerText.trim()}catch(e){}}
  cp(`[${TN[TAB]}${id?" · "+id:""}]\n${tx}`)}})();
/* MIGRACIÓN A IDS FIJOS (18/11, ver base.js): pasa el progreso guardado con el id viejo (c.oid, por contenido) al id fijo (c.id). Una sola vez por almacenamiento. */
(()=>{const M=SWC.filter(c=>c.oid&&c.oid!=c.id),seen={};SWC.forEach(c=>{if(seen[c.id])console.warn("Título de bloque repetido (comparten progreso):",c.s,c.g);seen[c.id]=1});
 const mv=(o,a,b)=>{if(o&&o[a]!==undefined){if(o[b]===undefined)o[b]=o[a];delete o[a]}};
 const mig=X=>{if(!X||X.idv==2)return false;M.forEach(c=>{const o=c.oid,n=c.id;["seen","bst","kok"].forEach(k=>mv(X[k],o,n));if(X.mt)mv(X.mt.fd,o,n);
   if(X.box)Object.keys(X.box).forEach(k=>{const i=k.lastIndexOf(":");if(k.slice(0,i)==o)mv(X.box,k,n+k.slice(i))})});X.idv=2;return true};
 if(mig(S2))SV2();try{const r=localStorage.getItem("sw1b");if(r){const X=JSON.parse(r);if(mig(X))localStorage.setItem("sw1b",JSON.stringify(X))}}catch(e){}})();
{const hm={repaso:0,prog4:1,logica:6,deslizar:3,musica:4,errores:5,bloques:6,basico:7,codigo:8,arbol:9},hh=location.hash.slice(1);tab(hh in hm?hm[hh]:3)}
/* BOTÓN «⟳ Actualizar» (29/11, pedido de Luca: «necesito un botón de recargar página que fuerce la última versión»; GitHub Pages tardaba o fallaba
   en publicar y no se sabía si la versión vista era la última). Al tocarlo: baja index.html saltando la caché, compara su versión (el ?v= más
   nuevo de los scripts) con la cargada, y recarga con una URL nueva (?r=…) para que el navegador no reuse la copia guardada. Si las versiones
   coinciden, avisa que ya es la última PUBLICADA (si falta un cambio, es que GitHub todavía no lo publicó). */
{const vmax=t=>(String(t).match(/\?v=(\d{12})/g)||[]).map(x=>x.slice(3)).sort().pop()||"",cur=vmax([...document.scripts].map(s=>s.src).join(" ")),
  h=document.querySelector("header.top");if(h){const b=document.createElement("button");b.className="btn";b.style.cssText="font-size:13px;padding:4px 10px";b.textContent="⟳ Actualizar";
  b.title="Bajar la última versión publicada";const fmt=v=>v?v.slice(6,8)+"/"+v.slice(4,6)+" "+v.slice(8,10)+":"+v.slice(10,12):"?";
  b.onclick=async()=>{b.disabled=true;b.textContent="Buscando…";let nv="";try{const r=await fetch(location.pathname+"?nc="+Date.now(),{cache:"reload"});nv=vmax(await r.text())}catch(e){}
   if(nv&&nv<=cur){b.textContent="Ya es la última publicada ("+fmt(cur)+")";setTimeout(()=>{b.disabled=false;b.textContent="⟳ Actualizar"},4000);return}
   location.replace(location.pathname+"?r="+Date.now()+location.hash)};h.appendChild(b)}}
