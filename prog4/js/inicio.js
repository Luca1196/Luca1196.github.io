/* ARRANQUE y encabezado. La app abre directo en la próxima tarjeta. */
function cabecera(){const k=metaHoy(),r=racha();$("#meta").textContent=PAT.length?`Hoy ${hechasHoy()}/${k}${r?" · 🔥 "+r:""}`:"";if(!$("#progreso").hidden)verProgreso()}
/* El panel (filtro por tema, exportar, importar) va al pie del árbol de progreso, que lo vuelve a dibujar entero: por eso los eventos cuelgan de #progreso. */
function panel(){$("#panel").innerHTML=`<div>${["",...Object.keys(TEMAS).sort()].map(t=>`<button class="tema${(E.tema||"")==t?" si":""}" data-t="${t}">${t?t+" · "+TEMAS[t]:"Todos"} ${(L=>L.filter(aprendida).length+"/"+L.length)(PAT.filter(p=>!t||p.tema==t))}</button>`).join("")}</div><button class="tema" data-x="exp">Exportar progreso</button><label class="tema"><input type="file" accept=".json" id="imp" hidden><u>Importar</u></label><p>${esc((window.SYNC||{}).msg||"")}</p>`}
$("#progreso").addEventListener("click",e=>{const b=e.target.closest("#panel button");if(!b)return;
 if(b.dataset.x){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(E)],{type:"application/json"}));a.download="prog4-progreso-"+hoy()+".json";a.click();return}
 E.tema=b.dataset.t;guardar();siguiente();ALTURA.tarjeta=0;ver("tarjeta")});
$("#progreso").addEventListener("change",async e=>{if(e.target.id!="imp"||!e.target.files[0])return;try{E=SYNC.fusionar(E,JSON.parse(await e.target.files[0].text()));guardar();siguiente()}catch(x){alert("Ese archivo no es un progreso de Prog4.")}});
$("#act").onclick=()=>{location.href=location.pathname+"?r="+Date.now()};
siguiente();SYNC.ir();
