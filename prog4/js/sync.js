/* SINCRONIZACIÓN con GitHub: rama «datos», archivo prog4.json. Usa el token que ya está en este navegador (gh1, el de /estudiar).
   Archivo APARTE de progreso.json: el sync de /estudiar vuelve a escribir solo sus propias claves y borraría las de acá.
   Se fusiona siempre: por tarjeta gana la respuesta más nueva; contadores al máximo; errores y días se unen. El token nunca se sube. */
(()=>{const API="https://api.github.com/repos/Luca1196/luca1196.github.io/contents/prog4.json",BR="datos";
 const tok=()=>{try{return localStorage.getItem("gh1")||""}catch(e){return""}},H=()=>({Authorization:"Bearer "+tok(),Accept:"application/vnd.github+json"});
 const S={sucio:false,ocupado:false,t:null,msg:""};
 const nuevo=(a,b)=>{const r={};new Set([...Object.keys(a||{}),...Object.keys(b||{})]).forEach(k=>{const x=(a||{})[k],y=(b||{})[k];r[k]=!x?y:!y?x:(x.t||0)>=(y.t||0)?x:y});return r};
 S.fusionar=(a,b)=>{const r=Object.assign(VACIO(),b,a);r.n=Math.max(a.n||0,b.n||0);r.c=nuevo(a.c,b.c);r.metaCumplida=Object.assign({},b.metaCumplida,a.metaCumplida);r.nota=nuevo(a.nota,b.nota);r.marca=nuevo(a.marca,b.marca);
  Object.keys(r.c).forEach(k=>{const x=(a.c||{})[k],y=(b.c||{})[k];if(x&&y){r.c[k]=Object.assign({},r.c[k],{ok:Math.max(x.ok,y.ok),no:Math.max(x.no,y.no)});if(x.bo||y.bo)r.c[k].bo=1}});
  r.dia={};new Set([...Object.keys(a.dia||{}),...Object.keys(b.dia||{})]).forEach(d=>{const x=(a.dia||{})[d]||{ap:[]},y=(b.dia||{})[d]||{ap:[]};r.dia[d]={ap:[...new Set([...x.ap,...y.ap])],ms:Math.max(x.ms||0,y.ms||0),r:Math.max(x.r||0,y.r||0),ok:Math.max(x.ok||0,y.ok||0)}});
  ["err","log"].forEach(k=>{const M=new Map();[...(a[k]||[]),...(b[k]||[])].forEach(e=>M.set(e.t+e.id,e));r[k]=[...M.values()].sort((x,y)=>x.t-y.t).slice(-3000)});return r};
 S.cambio=()=>{S.sucio=true;clearTimeout(S.t);S.t=setTimeout(S.ir,30000)};
 S.tok=tok;S.ir=async()=>{if(!tok()){S.msg="Sin sincronizar: falta el token en este navegador";cabecera();return}if(S.ocupado||!navigator.onLine)return;S.ocupado=true;clearTimeout(S.t);
  try{for(let i=0;i<3;i++){const r=await fetch(API+"?ref="+BR+"&t="+Date.now(),{headers:H(),cache:"no-store"});let sha,rem=VACIO(),txt="";
    if(r.ok){const j=await r.json();sha=j.sha;if(j.content)txt=decodeURIComponent(escape(atob(j.content.replace(/\n/g,""))));
      else if(j.size)txt=await(await fetch(API+"?ref="+BR+"&t="+Date.now(),{headers:Object.assign(H(),{Accept:"application/vnd.github.raw+json"}),cache:"no-store"})).text(); /* más de 1 MB */
      rem=JSON.parse(txt||"{}")}else if(r.status!=404)throw Error("GitHub respondió "+r.status);
    E=S.fusionar(E,rem);const d=JSON.stringify(E);try{localStorage.setItem(CLAVE,d)}catch(e){}cabecera();if(d==txt){S.sucio=false;break}
    const u=await fetch(API,{method:"PUT",headers:H(),body:JSON.stringify(Object.assign({message:"progreso prog4",branch:BR,content:btoa(unescape(encodeURIComponent(d)))},sha?{sha}:{}))});
    if(u.ok){S.sucio=false;break}if(u.status!=409&&u.status!=422)throw Error("GitHub respondió "+u.status)}S.msg=""}
  catch(e){S.msg="Sin sincronizar: "+e.message}S.ocupado=false;cabecera()};
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="hidden"?S.sucio:true)S.ir()});window.SYNC=S})();
