/* EJERCICIO DE COMUNICACIÓN DE PRINCIPIO A FIN (Luca, 02/01/2027: «que se resuelva un ejercicio de principio a fin sin saltearnos ninguna
   decisión ni sintaxis»). Formato probado antes en el prototipo de bajaMascota. Datos: patrones/2a-ejercicios.js (EJ2A, LET2A).
   - Un patrón = un mensaje de la solución oficial. Adentro, una pantalla por IDEA: quién manda → qué hace → escribir quién recibe → nº →
     [condición] → var := → (parámetros) → «estereotipo», más las decisiones propias (x). Una sola pregunta por pantalla; lo ya resuelto se ve puesto.
   - Lo que se decide va con opciones; lo que se escribe, con piezas y «Comprobar» al final (no corrige pieza por pieza: dejaría acertar probando).
   - «Nada» es siempre una opción o una pieza más; la pregunta nunca avisa que puede ir vacío (nota de Luca: «me dijiste que no puede ir nada»).
   - Empezado un ejercicio, no se intercala nada hasta el final. Al terminar vuelven las ideas falladas, en su lugar del ejercicio (con letra y diagrama,
     nunca sueltas). Un mensaje se aprende cuando todas sus ideas salieron bien; E.c[id].pen guarda las que faltan.
   - En los repasos siguientes se escribe el mensaje entero: ocho casilleros, y cada error señala su parte.
   Estado: E.ejc = ejercicio en curso · E.ejr = mensajes ya repasados en la vuelta final · E.ejp = no empezar otro antes de esa respuesta (pausa). */

/* ---------- datos → mensajes ---------- */
const SIM={A:"«association»",L:"«local»",P:"«parameter»",G:"«global»"},sinE=t=>t.replace(/[‹›]/g,""),pista=t=>(t.match(/‹(.+?)›/)||[,t])[1];
const num=m=>m.n.replace(/[*:]/g,""),sube=n=>n.includes(".")?n.replace(/\.\d+$/,""):"";
EJ2A.forEach(e=>{e.g=e.ex+" · "+e.op;e.base=(e.ex+"-2a-"+e.op).toLowerCase();e.M=[];e.dib.forEach((d,s)=>{d.M=d.L.split("\n").map(l=>{const[n,f,t,v,o,p,r,c,goal,dp]=l.split("|");return{n:n+":",f,t,v,s:SIM[v],o,p,r:r?r+" :=":"",c,goal,dp,x:(d.x||{})[n]||[],d,e}});e.M.push(...d.M)})});
/* ---------- quién es cada uno ---------- */
const colD=t=>(t.match(/^:([\wñ]+) \*$/)||[])[1],anon=t=>(t.match(/^:([\wñ]+)$/)||[])[1],varD=t=>(t.match(/^(\w+)(:[\wñ]+)?$/)||[])[1]; /* ñ: Dueño */
const kO=x=>x==":Controlador"?"ctl":varD(x)||x,nO=x=>x==":Controlador"?"el Controlador":anon(x)?anon(x):colD(x)?`la colección de ${colD(x)}`:varD(x),NO=x=>{const t=nO(x);return/^(el|la) /.test(t)?t[0].toUpperCase()+t.slice(1):t};
const aO=x=>nO(x).startsWith("el ")?"al "+nO(x).slice(3):"a "+nO(x),sO=x=>anon(x)&&x!=":Controlador"?"su "+anon(x):nO(x);
const padre=m=>{const p=sube(num(m));return p?m.d.M.find(x=>num(x)==p):null};
/* lo que se dibuja arriba: la cadena de quien ejecuta (hasta 2), de dónde salió quien recibe y el mensaje anterior */
function venM(m){const M=m.d.M,j=M.indexOf(m),S=new Set();let p=padre(m);for(let k=0;p&&k<2;k++,p=padre(p))S.add(p);const v=varD(m.t);if(v){const o=M.slice(0,j).reverse().find(x=>x.r==v+" :=");if(o)S.add(o)}if(j)S.add(M[j-1]);/* con más de 3, sale primero el ejecutor más lejano */const L=M.filter(x=>S.has(x)),pp=padre(m)&&padre(padre(m));return L.length>3&&pp&&pp.r!=varD(m.t)+" :="?L.filter(x=>x!=pp):L}
/* dCom junta las colecciones de igual clase: si son de otro dueño, un carácter invisible las separa */
function dibE(L){const D={};return L.length?dCom(L.map(m=>{const c=colD(m.t);if(!c)return m;const k=D[c]||(D[c]=[]);let i=k.indexOf(m.f);if(i<0)i=k.push(m.f)-1;return i?Object.assign({},m,{t:`:${c}${"\u200b".repeat(i)} *`}):m})):""}
const ejecuta=m=>{const p=padre(m);return p?`ejecuta el ${num(p)} (${p.o})`:m.d.q?`ejecuta ${m.d.tit.split("(")[0]}()`:"recibió la operación"};

/* ---------- las ideas de un mensaje ---------- */
const DEC=(k,con,x,q,ops,R)=>({k,con,x,q,ops,R}),ESC=(k,con,x,q,ok,bank,une,mal,R)=>({k,con,x,q,ok,bank,une,mal,R});
const trozar=p=>p=="()"?[]:p.slice(1,-1).split(", ");
/* objetos que ya aparecieron y podrían mandar */
function candidatos(m){const M=m.d.M,j=M.indexOf(m),R=[m.f],ya=new Set([kO(m.f)]),put=x=>{if(x&&!colD(x)&&!ya.has(kO(x))){ya.add(kO(x));R.push(varD(x)||x)}};let p=padre(m);while(p){put(p.f);p=padre(p)}M.slice(0,j).reverse().forEach(x=>{put(x.t);const c=x.r.replace(" :=","");if(M.some(y=>y.t.startsWith(c+":")&&M.indexOf(y)<=j))put(c)});return R.slice(0,4)}
function porManda(m,x){const M=m.d.M,j=M.indexOf(m);let p=padre(m);while(p){if(kO(p.f)==kO(x))return`${NO(x)} ya pasó el trabajo en el ${num(p)}. Ahora ${nO(m.f)} ${ejecuta(m)}.`;p=padre(p)}
 return M.slice(0,j).some(y=>kO(y.t)==kO(x))?`${NO(x)} ya hizo lo que le pidieron. Sigue ${nO(m.f)}, que ${ejecuta(m)}.`:`A ${nO(x)} todavía nadie le pidió nada. ${NO(m.f)} ${ejecuta(m)}.`}
/* dueño de cada colección del ejercicio, según la solución */
const dueño=(m,c)=>{const x=m.e.M.find(y=>colD(y.t)==c);return x&&x.f};
function queHace(m){const M=m.d.M,j=M.indexOf(m),c=colD(m.t),f=nO(m.f),F=NO(m.f),cl=(m.t.split(":")[1]||"").replace(" *",""),an=padre(m),vuelve=an?[`Se lo pide ${aO(an.f)}`,`${NO(an.f)} se lo pidió a ${f} justamente porque la colección es suya.`]:null,clave=m.p.slice(1,-1);
 if(m.o=="find")return[[`Busca en su colección de ${c}: find`],[`Recorre su colección de ${c}: next`,`Tiene la clave, ${clave}: no hace falta recorrer.`],vuelve||["Pregunta si existe: exists","La letra asegura que existe, y exists no lo trae."],`Con la clave y la colección propia, find.`];
 if(m.o=="next")return[[`Recorre su colección de ${c}: next`],[`Busca en su colección de ${c}: find`,"find trae uno solo, por su clave. Acá hay que pasar por todos."],vuelve||["Le pide todo a la colección","La colección solo busca, recorre, agrega y saca."],"Para pasar por todos se recorre: [foreach] y next."];
 if(m.o=="exists")return[[`Pregunta a su colección si está: exists`],["La busca directamente: find","Puede no estar, y find no tendría qué devolver."],[`Recorre su colección de ${c}: next`,"Tiene la clave: no hace falta recorrer."],"Si puede no estar, primero exists."];
 if(m.o=="add")return[[`La agrega a su colección de ${c}: add`],[`Crea otra: create`,"Ya existe: lo que falta es guardarla."],[`La busca en su colección: find`,`Todavía no está ahí: ${f} ya la tiene en ${clave}.`],"Cada lado que guarda la agrega a su propia colección."];
 if(m.o=="remove")return[[`La saca de su colección de ${c}: remove`],["La destruye: destroy","La colección quedaría apuntando a algo que no existe."],["La busca: find",`Ya la tiene: es ${clave}.`],"Primero se saca de la colección; destroy va después."];
 if(m.o=="destroy")return[["Elimina el objeto: destroy"],["Nada más: ya está eliminada","Solo perdió sus links: el objeto sigue existiendo."],["La busca otra vez: find","Ya la tiene en una variable."],"Cuando ya nadie lo guarda, destroy."];
 if(m.o=="create")return[[`Crea el objeto ${cl}: create`],[`Lo busca entre los ${cl}: find`,"Todavía no existe."],[`Agrega a la colección de ${cl}: add`,"Primero tiene que existir; después se guarda."],"Se crea con sus datos y sus links; guardarlo es otro mensaje."];
 if(m.o=="getInstance")return[["Llega al Controlador: getInstance"],["Crea un Controlador: create","Ya existe uno solo: es singleton."],["Lo busca en su colección: find",`${F} no tiene esa colección: es del Controlador.`],"El Controlador es singleton: cualquiera llega a él con getInstance()."];
 if(kO(m.f)==varD(m.t))return[[`Se lo pide a sí mismo: ${m.o}`],["Se lo pide al Controlador","El dato lo lleva él, no el Controlador."],["Crea uno nuevo","El dato ya lo lleva él."],"Si el dato es propio, el mensaje sale y vuelve al mismo objeto."];
 const D=[],hijo=M.find(x=>padre(x)==m&&colD(x.t)),hc=hijo&&colD(hijo.t),de=M.slice(0,j).reverse().find(x=>x.r==varD(m.t)+" :="&&colD(x.t));
 if(hc&&kO(dueño(m,hc)||"")!=kO(m.f))D.push([`Busca en la colección de ${hc}`,`${F} no ve esa colección: la guarda ${sO(m.t)}.`]);
 if(anon(m.t))D.push([`Busca su ${cl}: find`,`Ya lo tiene por su link, y es uno solo: no se busca.`]);
 if(de)D.push([`Se lo pide a la colección de ${colD(de.t)}`,"La colección solo busca, recorre, agrega y saca. Esto lo resuelve cada objeto."]);
 D.push([`Lo resuelve ${m.f==":Controlador"?"el Controlador":f} sin mandar mensaje`,`Eso lo sabe o lo guarda ${sO(m.t)}: hay que pedírselo.`]);
 if(D.length<2)D.push(["Recorre una colección: next","No hay que pasar por varios: es uno."]);
 return[[`Se lo pide a ${anon(m.t)?"su "+cl:varD(m.t)}: ${m.o}`],D[0],D[1],"Cada objeto resuelve con lo suyo; lo que es de otro, se le pide."]}
/* escribir quién recibe */
const yaVino=m=>{const v=varD(m.t);return!!v&&m.d.M.slice(0,m.d.M.indexOf(m)).some(x=>varD(x.t)==v)||v==m.d.q||v==m.d.par};
const claseT=m=>(m.t.split(":")[1]||"").replace(" *","");
function valeT(m,s){if(s==m.t)return true;const v=varD(m.t),c=claseT(m);if(m.o=="create"&&s==":"+c)return true;return!!v&&yaVino(m)&&s==v}
function malT(m,s){const c=claseT(m),v=varD(m.t);if(colD(m.t))return!s.includes("*")?`Sin * es un solo ${c}. Recibe la colección.`:!s.includes(":")?"Falta el «:»: así es la clase.":!s.includes(c)?`Es la colección de ${c}.`:"La colección no tiene nombre: :Clase *.";
 if(s.includes("*"))return"Es un solo objeto: sin *.";if(!s.includes(c)&&!(v&&s==v))return`Es de clase ${c}.`;if(!v)return!s.includes(":")?"Falta el «:»: así es la clase, no un objeto.":"Ningún mensaje lo guardó en una variable: no tiene nombre.";
 return s==v?"Es la primera vez que recibe: se dice también de qué clase es.":!s.includes(":")?"Falta el «:»: se escribe nombre:Clase.":s[0]==":"?`Tiene nombre: ${v}.`:"Se escribe nombre:Clase."}
const reglaT=m=>colD(m.t)?"Colección: :Clase *.":!varD(m.t)?(m.t==":Controlador"?"Todavía no está en ninguna variable: :Controlador.":"Si ya lo tenía por un link, no tiene nombre: :Clase."):m.o=="create"?"El objeto nuevo: nombre:Clase, o :Clase.":yaVino(m)?"Ya apareció: alcanza con su nombre.":"La primera vez que recibe: nombre:Clase.";
/* número: a quién le correspondería el que armó */
function malN(m,s){const b=num(m),lleva=m.n.includes("*");if(s.replace(/\*/g,"")==b)return!s.includes("*")?"Se repite en cada vuelta: lleva *.":/\*$/.test(s)&&s.match(/\*/g).length==1?"Está fuera del recorrido, o no se repite: sin *.":"El * va una sola vez, al final.";
 const q=s.replace(/\*/g,"");if(!/^\d+(\.\d+)*$/.test(q))return"Son números separados por puntos.";const p=sube(q),x=p?m.d.M.find(y=>num(y)==p):null,quien=p?(x?x.t:null):m.d.q||":Controlador";
 if(p&&!x)return`No hay un ${p} del que cuelgue. ${NO(m.f)} ${ejecuta(m)}.`;if(kO(quien)!=kO(m.f)&&!(x&&anon(x.t)&&x.t==m.f))return`Ese lo mandaría ${sO(quien)}. Acá manda ${nO(m.f)}, que ${ejecuta(m)}.`;
 return m.d.M.some(y=>num(y)==q&&y!=m)?"Ese número ya se usó.":`Saltea alguno. ${lleva?"Además, mirá si se repite.":"Va el siguiente del mismo nivel."}`}
const reglaN=m=>{const p=padre(m);return(p?`Cuelga del ${num(p)}, que ejecuta ${nO(m.f)}`:`${NO(m.f)} manda en el primer nivel`)+(/(^|\.)1$/.test(num(m))?": es su primer mensaje.":": va el siguiente.")+(m.n.includes("*")?" Se repite en cada vuelta: *.":"")};
const limC=c=>c||"Nada",otrasC=m=>{const s=new Set(m.e.M.map(x=>x.c).filter(c=>c&&!/foreach/.test(c)&&c!=m.c));return[...s]};
function condic(m){const c=m.c,o=otrasC(m),W=/foreach/.test(c),B=c.replace(/\[foreach[^\]]*\]/,""),L=[[limC(c)]];
 if(!c)L.push(["[foreach]","El [foreach] va solo en el next del recorrido."],[o[0]||"[existe]","Este paso se hace siempre, sin condición."]);
 else if(W&&B)L.push(["[foreach]","Falta la condición: no siempre se recorre."],[B,"Falta el [foreach]: es un recorrido."]);
 else if(W)L.push(["Nada","Recorrer lleva [foreach]."],["[todos]","Recorrer se escribe [foreach]."]);
 else L.push(["Nada",`Solo se hace si se cumple ${B}.`],["[foreach]","El [foreach] va en el next. Este depende de una variable."]);
 return[L,c?(W?"El next del recorrido lleva [foreach]"+(B?", y adelante la condición.":"."):"La condición usa variables que ya se guardaron."):"No depende de nada: sin condición."]}
function variab(m){const v=m.r.replace(" :=",""),j=m.d.M.indexOf(m),an=m.d.M.slice(0,j).reverse().find(x=>x.r&&x.r!=m.r);
 return m.r?[[[m.r],["Nada","Después no habría cómo nombrarlo."],[v+" =","En los diagramas se guarda con :=."]],"Si devuelve algo que se usa después, se guarda: var :=."]:[[["Nada"],["res :=","No devuelve nada que se use."],[an?an.r:"ok :=",an?"Eso ya lo guardó otro mensaje.":"No devuelve nada que se use."]],"No devuelve nada: sin var :=."]}
function visib(m){const v=varD(m.t),M=m.d.M,j=M.indexOf(m),c=claseT(m),o=v&&M.slice(0,j).reverse().find(x=>x.r==v+" :=");
 const t=m.v=="A"?(colD(m.t)?`${NO(m.f)} ‹guarda su colección› de ${c}.`:`${NO(m.f)} ‹tiene un link› a su ${c}.`):m.v=="G"?"El Controlador es ‹singleton›: cualquiera llega a él.":m.v=="P"?`${v} ‹le llegó en la firma› de lo que está ejecutando.`:kO(m.f)==v?`${NO(m.f)} ‹se lo manda a sí mismo›.`:m.o=="create"?`${v} ‹nace en este mensaje›.`:o?`${v} ‹salió del mensaje ${num(o)}›.`:`${v} ‹se obtuvo antes›.`;
 const W={"«association»":"Es para lo que se tiene por una flecha propia.","«local»":"Es para lo que se obtuvo en un mensaje anterior.","«parameter»":"Es para lo que llegó en la firma.","«global»":"Es solo para llegar al singleton."},R={A:"Lo tiene por una flecha propia: «association».",L:"Lo obtuvo por un mensaje, no por una flecha ni por la firma: «local».",P:"Llegó en la firma: «parameter».",G:"Es el singleton: «global»."};
 return DEC("s","«estereotipo»",[t],"¿Qué visibilidad lleva?",[[m.s],...Object.keys(W).filter(k=>k!=m.s).map(k=>[k,W[k]])],R[m.v])}
function ideasDe(m){const G=m.goal,I=[],C=candidatos(m),M=m.d.M,j=M.indexOf(m),f=nO(m.f),c=claseT(m),v=varD(m.t);
 m.x.filter(x=>x.c!="retorno"||/en (Bug|Remunerada|Pequena)|qué más/.test(x.q)).forEach((x,k)=>I.push(Object.assign({k:"x"+k,con:x.c},x)));
 if(!j&&!m.d.q){const no=[...new Set(m.e.M.filter(x=>colD(x.t)&&x.f!=":Controlador").map(x=>colD(x.t)))].filter(k=>!m.e.M.some(x=>x.f==":Controlador"&&colD(x.t)==k)).slice(0,2),ctl=CTL2A[m.e.ex],g=(ctl.match(/colección global[^.]*/i)||ctl.match(/única[^.]*/))[0];
  I.push(DEC("i","punto de partida",[ctl.replace(g,`‹${g}›`)],"¿Qué colección usa primero el Controlador?",[[`La de ${c}`],...no.map(k=>[`La de ${k}`,`No es global: la guarda ${sO(dueño(m,k))}.`]),...(no.length<2?[["Ninguna: crea un objeto","Primero hay que llegar a lo que ya existe."]]:[])],"Arranca por lo único que ve: sus colecciones globales."))}
 if(C.length>1)I.push(DEC("m","origen",[G],"¿Quién manda este mensaje?",C.map(x=>x==m.f?[NO(x)]:[NO(x),porManda(m,x)]),`Manda quien está ejecutando: ${f} ${ejecuta(m)}.`));
 const q=queHace(m);I.push(DEC("q","qué hacer",[G],`¿Qué hace ${f}?`,q.slice(0,3),q[3]));
 const cls=[...new Set(m.e.M.flatMap(x=>[claseT(x)]))].filter(x=>x&&x!=c&&x!="Controlador");
 I.push(ESC("t","destino",[colD(m.t)?`Recibe ‹la colección de ${c}›.`:m.t==":Controlador"?"Recibe ‹el Controlador›. Todavía no está en ninguna variable.":!v?`Recibe su ${c}. ‹Ningún mensaje lo guardó› en una variable.`:m.o=="create"?`Nace un objeto ${c}, que se va a llamar ${v}.`.replace(`que se va a llamar ${v}`,`‹que se va a llamar ${v}›`):`Recibe ‹${v}, de clase ${c}›.`],"Escribí quién recibe",trozos(m.t),[v||(M.slice(0,j).reverse().map(x=>x.r.replace(" :=","")).find(Boolean)||"x"),":",c,cls[(j*3)%cls.length],"*"],"",s=>malT(m,s),reglaT(m)));
 const mx=Math.max(3,...num(m).split(".").map(Number))+1;I.push(ESC("n","nº",[G],"¿Qué número lleva?",[...num(m).split(/(\.)/).flatMap(x=>x=="."?[x]:[x]),...(m.n.includes("*")?["*"]:[])],[...Array(Math.min(mx,9)).keys()].map(k=>String(k+1)).concat([".","*"]),"",s=>malN(m,s),reglaN(m)));
 const[cc,cR]=condic(m);I.push(DEC("c","[condición]",[G],"¿Qué condición lleva?",cc,cR));
 const[rr,rR]=variab(m);I.push(DEC("r","var :=",[m.r?`${m.o} ‹devuelve algo que se usa después›.`:`${m.o} ‹no devuelve nada›.`],`¿Qué va antes de ${m.o}?`,rr,rR));
 const P=trozar(m.p),fir=(padre(m)?trozar(padre(m).p):!m.d.q?LET2A[m.e.g].sig.match(/\((.*)\)/)[1].split(",").map(x=>x.split(":")[0].trim()):(m.d.tit.match(/\((.*?)\)/)||[,""])[1].split(",").map(x=>x.trim()).filter(Boolean)),vs=M.slice(0,j).map(x=>x.r.replace(" :=","")).filter(Boolean);
 const bk=[...new Set([...P,...fir,...vs.slice(-3),...(varD(m.f)?[m.f]:[])])].filter(x=>P.includes(x)||x!=v).slice(0,Math.max(7,P.length+2));
 /* la letra no avisa si van vacíos: solo la necesidad, y el dato que haga falta cuando no se deduce (dp) */
 I.push(ESC("p","(parámetros)",[G,...(m.dp?[m.dp]:[])],`¿Qué va entre los paréntesis de ${m.o}?`,P.length?P:["nada"],bk.concat("nada"),", ",s=>{const a=s.split(", ");const sob=a.find(x=>!P.includes(x)),fal=P.find(x=>!a.includes(x));return s=="nada"?"Le falta un dato para poder hacerlo.":sob&&sob!="nada"?`${sob} no hace falta: ${P.length?"no es lo que le falta":"ya tiene todo"}.`:fal?`Falta ${fal}.`:"Cada uno va una sola vez."},P.length?"Va solo lo que necesita y todavía no tiene.":"No le falta ningún dato: paréntesis vacíos."));
 I.push(visib(m));m.x.filter(x=>!I.some(y=>y.q==x.q)).forEach((x,k)=>I.push(Object.assign({k:"z"+k,con:x.c},x)));
 return I}

/* ---------- patrones ---------- */
EJ2A.forEach(e=>e.M.forEach((m,k)=>patron({id:`${e.base}-m-${k+1}`,tema:"2a",tipo:"ejercicio",serie:1,rot:e.g,ex:0,usa:["com-clave","not-hijo"],resp:lineaMsj(m),sale:e.g+" · "+num(m),trampas:"quién manda; el número del nivel de arriba; el «:» y el «*»; la variable",m,e,
 gen:()=>({ideas:ideasDe(m),huecos:[],extra:[],contexto:[e.op+(m.d.tit?" · "+m.d.tit:""),sinE(m.goal)],pregunta:`Mensaje ${num(m)}`,dato:pista(m.goal),correcta:lineaMsj(m),regla:lineaMsj(m),lado:"",fuente:e.g+" · "+num(m),dibujar:()=>esc(lineaMsj(m))})})));
/* e.u1 = ejercicio 1 (A modelo de dominio, B DSS: js/ejercicio1.js) o ejercicio 3 (C, C++: js/ejercicio3.js): mismo recorrido, otra tarjeta */
const serieDe=b=>PAT.filter(p=>p.serie&&p.e.base==b),pen=p=>(est(p)&&est(p).pen)||[];

/* ---------- recorrido ---------- */
/* el mensaje que sigue: el primero sin hacer; terminados todos, los que tienen ideas falladas, una vez cada uno */
function ejSigue(){const L=serieDe(E.ejc),n=L.find(nueva);if(n)return n;const f=L.find(p=>pen(p).length&&!(E.ejr||{})[p.id]);if(f)(E.ejr||(E.ejr={}))[f.id]=1;return f||null}
function ejEmpezar(b){E.ejc=b;E.ejr={};E.ejp=0;guardar();const p=ejSigue();if(!p){E.ejc=null;return siguiente()}if(serieDe(b).some(est))abrir(p);else ejIntro(p)}
const letraH=(e,ab)=>{const l=LET2A[e.g];return`<details class="mex"${ab?" open":""}><summary>Letra y modelo</summary><p><b>${esc(l.sig)}</b></p><p>${esc(l.d)}</p><p><b>Precondiciones</b></p>${l.pr.map(x=>`<p>· ${esc(x)}</p>`).join("")}<p><b>Poscondiciones</b></p>${l.po.map(x=>`<p>· ${esc(x).replace(/\n/g,"<br>")}</p>`).join("")}<p><b>Controlador</b>: ${esc(CTL2A[e.ex])}</p><div class="modelo">${MODEX[e.ex.toLowerCase()].m.map(filaEx).join("")}</div></details>`};
function ejIntro(p){if(p.e.u1=="C")return intro3(p);if(p.e.u1)return intro1(p);const e=p.e,L=serieDe(e.base);T=null;ULT=p;$("#tarjeta").innerHTML=`<div class="rot"><b>${esc(e.g)}</b> · ejercicio completo</div><div class="preg">Diagrama de comunicación de ${esc(e.op)}</div>${letraH(e,1)}<p>${L.length} mensajes${e.dib.length>1?`, en ${e.dib.length} diagramas`:""}. Si cortás, seguís desde donde quedaste.</p><button class="pri" data-ej="ir">Empezar</button><div class="pie"><button data-ej="pausa">Ahora no</button></div>`;conectar($("#tarjeta"));cabecera()}
function ejFin(b){const L=serieDe(b),e=L[0].e,F={};if(e.u1=="C")return fin3(b);if(e.u1)return fin1(b);L.forEach(p=>pen(p).forEach(k=>{const i=ideasDe(p.m).find(x=>x.k==k);if(i)(F[i.con]=F[i.con]||[]).push(num(p.m))}));T=null;
 $("#tarjeta").innerHTML=`<div class="rot"><b>${esc(e.g)}</b> · terminado</div><div class="preg">${L.filter(aprendida).length} de ${L.length} mensajes aprendidos</div>${Object.keys(F).length?`<p><b>Te quedó flojo:</b></p>${Object.entries(F).map(([c,n])=>`<p>· ${esc(c)} <span class="rot">mensaje ${n.map(esc).join(", ")}</span></p>`).join("")}<p class="rot">Vuelven en los repasos, con la letra y el diagrama.</p>`:"<p>Salieron todas las ideas.</p>"}${e.dib.map(d=>`<p><b>${esc(d.tit||e.op)}</b></p><div class="paq">${dibE(d.M)}</div>`).join("")}<button class="pri" data-a="seguir">Continuar</button>`;conectar($("#tarjeta"));cabecera()}
const sig0=siguiente;siguiente=function(){if(E.ejc){const p=ejSigue();if(p)return abrir(p);const b=E.ejc;E.ejc=null;guardar();return ejFin(b)}const p=elegir();if(p&&p.serie&&nueva(p))return ejEmpezar(p.e.base);if(p&&p.serie)return abrir(p);sig0(p)};

/* ---------- la tarjeta ---------- */
const TODO={k:"todo",con:"mensaje entero"};
/* casilleros del mensaje entero */
const CAS2=[["f","origen"],["t","destino"],["n","nº"],["c","[condición]"],["r","var :="],["o","operación"],["p","(parámetros)"],["s","«estereotipo»"]],UNE2={f:"",t:"",n:"",c:"",r:"",o:"",p:", ",s:""},AIDEA={f:"m",t:"t",n:"n",c:"c",r:"r",o:"q",p:"p",s:"s"};
const abrir0=abrir;abrir=function(p,s){if(!p.serie)return abrir0(p,s);ULT=p;const i=instancia(p,1),q=pen(p),x=est(p);T={p,ins:i,t0:Date.now(),puestas:{},usadas:[],err:0,cc:{},fin:null,aviso:null,k:0,mal:[],Q:q.length?i.ideas.filter(d=>q.includes(d.k)):x&&x.ok?(p.e.u1=="C"?repaso3(p,i.ideas):p.e.u1?repaso1(p,i.ideas):[TODO]):i.ideas};idea0();dibujar()};
function idea0(){const d=T.Q[T.k];T.r=null;T.P=[];T.O=d.ops&&azar(Date.now()%1e9).mez(d.ops);T.V={f:[],t:[],n:[],c:[],r:[],o:[],p:[],s:[]};T.cs="f"}
/* lo que ya se ve puesto del mensaje: las ideas anteriores en el orden de la hoja. En la vuelta de las falladas, todo menos la que se pregunta */
const ORDI=["m","q","t","n","c","r","p","s"],PARTE={m:"f",t:"t",n:"n",c:"c",r:"r",p:"p",s:"s",q:"o"};
function enCurso(m,d,fin){const a=ORDI.indexOf(d.k),extra=/^[xz]/.test(d.k),parcial=T.Q.length<T.ins.ideas.length&&!extra,puesta=new Set();
 if(d.k[0]=="z")ORDI.forEach(k=>puesta.add(PARTE[k]));else if(extra||d.k=="i")return"";else ORDI.forEach((k,j)=>{if(j<a||(parcial&&k!=d.k&&!(d.k=="m"||d.k=="q"&&/[tnrcps]/.test(k))&&!(d.k=="t"&&k=="s")))puesta.add(PARTE[k])});
 if(d.k!="m")puesta.add("f");if(d.k=="q"||d.k=="m"){/* el destino adelantaría la respuesta */}
 const h=PARTE[d.k],val=k=>k=="c"&&!m.c||k=="r"&&!m.r?"":esc(m[k]||"");if(fin)puesta.add(h);
 return dNuevo(k=>k==h?(fin?`<b class="ya2">${val(k)||"∅"}</b>`:`${k=="p"?"(":""}<span class="hz">${T.P.length?esc(T.P.join(d.une)):"&nbsp;?&nbsp;"}</span>${k=="p"?")":""}`):puesta.has(k)?val(k):k=="f"||k=="t"?"…":"")}
const val2=k=>T.V[k].join(UNE2[k]).replace(/\*$/,k=="t"||k=="f"?" *":"*"),quiere=(m,k)=>k=="p"?m.p.slice(1,-1):k=="n"?m.n.slice(0,-1):m[k]||"";
function valeCas(m,k,v){const q=quiere(m,k);if(k=="t")return valeT(m,v);if(k=="f")return v==q||varD(q)&&v.split(":")[0]==q;if(k=="p")return v.split(", ").sort().join()==q.split(", ").sort().join();return v==q}
function bancoCas(m,k){const M=m.d.M,j=M.indexOf(m),cl=[...new Set(M.slice(Math.max(0,j-3),j+2).concat(m).map(claseT))].filter(Boolean),vs=[...new Set([varD(m.f),varD(m.t),...M.slice(0,j).reverse().map(x=>x.r.replace(" :=",""))])].filter(Boolean).slice(0,5).sort(),d=x=>T.ins.ideas.find(i=>i.k==x);
 const fc=m.f==":Controlador"||j<2?["Controlador"]:[];return k=="f"?[":",...new Set([...vs,...(varD(m.f)?[m.f]:[]),...fc,...(anon(m.f)?[anon(m.f)]:[]),claseT(m)])]:k=="t"?[":","*",...new Set([...vs,...cl,claseT(m)])]:k=="n"?d("n").bank:k=="c"?d("c").ops.map(x=>x[0]).filter(x=>x!="Nada"):k=="r"?[...new Set([...d("r").ops.map(x=>x[0]),"res :="])].filter(x=>x!="Nada"):k=="p"?d("p").bank.filter(x=>x!="nada"):k=="s"?Object.values(SIM):[...new Set([m.o,"find","next",...M.filter(x=>!/find|next/.test(x.o)).map(x=>x.o).slice(0,4)])].sort()}
function entero(m,R){return dNuevo(k=>{const v=val2(k),p=k=="p",q=quiere(m,k),w=x=>p?"("+esc(x)+")":esc(x);if(R)return R.C[k]?(!q?(p?"()":""):`<b class="ya2">${w(v)}</b>`):`<b class="no2">${v?`<s>${esc(v)}</s> `:""}${q||p?w(q):"∅"}</b>`;
  return`<button class="hu${T.cs==k?" sel":""}${v?" ya":""}" data-cas="${k}">${p?w(v):v?esc(v):esc(k=="c"?"[cond]":k=="o"?"operación":k=="s"?"«vis»":CAS2.find(c=>c[0]==k)[1])}</button>`})}
const dib0E=dibujar;dibujar=function(){const{p,ins:i}=T;if(!p.serie){$("#tarjeta").className="";return dib0E()}if(p.e.u1=="C")return dib3();if(p.e.u1)return dib1();const m=p.m,e=p.e,d=T.Q[T.k],R=T.r,L=serieDe(e.base),rep=T.Q.length<i.ideas.length,mk=E.marca[p.id],todo=d.k=="todo",x=todo?[m.goal]:d.x,V=venM(m),cu=todo?entero(m,R):enCurso(m,d,R);
 const con=x.map(l=>{const h=esc(sinE(l)),t=esc(pista(l));return`<p>${R&&/‹/.test(l)?h.replace(t,`<mark>${t}</mark>`):h}</p>`}).join(""),lleno=todo&&["f","t","n","o","s"].every(k=>T.V[k].length);
 const pz=b=>`<button data-pz="${esc(b)}">${esc(b)}</button>`,bor=`<button data-bo="1"${(todo?T.V[T.cs]:T.P).length?"":" disabled"} aria-label="Borrar la última">⌫</button>`;
 $("#tarjeta").innerHTML=`<div class="rot"><b>${esc(e.g)}</b> · mensaje ${L.indexOf(p)+1} de ${L.length}${T.Q.length>1?` · ${T.k+1}/${T.Q.length}`:""}${rep&&!todo?" · lo que falló":""}</div>${m.d.tit?`<div class="dsubh">${esc(m.d.tit)}</div>`:""}
 <div class="ctx">${con}</div>${letraH(e)}${V.length||cu?`<div class="paq">${dibE(V)}${cu}</div>`:""}<div class="preg">${esc(todo?"Escribí el mensaje completo":d.q)}</div>
 ${todo?R?"":`<div class="banco">${bancoCas(m,T.cs).map(pz).join("")}${bor}</div><button class="pri" data-chk="1"${lleno?"":" disabled"}>Comprobar</button>`:d.ops?`<div class="ops">${T.O.map((o,z)=>R&&o!==d.ops[0]&&R.el!==o[0]?"":/* al responder quedan la correcta y la elegida: así entra la explicación */`<button data-op="${z}"${R?" disabled":""} class="${R&&o===d.ops[0]?"bien":R&&R.el===o[0]?"mal":""}"${R&&(o===d.ops[0]||R.el===o[0])?' style="opacity:1"':""}>${esc(o[0])}</button>`).join("")}</div>`:R?"":`<div class="banco">${d.bank.map(pz).join("")}${bor}</div><button class="pri" data-chk="1"${T.P.length?"":" disabled"}>Comprobar</button>`}
 ${R?`<div class="av ${R.bien?"ok":"no"}" role="status">${R.h}</div><button class="pri" data-sig="1">Continuar</button>`:""}
 <div class="pie">${R?`<button data-a="nota">✏️ Nota</button>`:`<button data-ns="1">No sé</button>`}<button data-a="marca">${mk&&mk.si?"★ Marcada":"☆ Marcar"}</button>${E.ejc?`<button data-ej="pausa">⏸ Salir</button>`:""}</div>`;$("#tarjeta").className="ej";conectar($("#tarjeta"));cabecera()};
/* responder una idea. La última cierra el mensaje: recién ahí cuenta para la caja, la meta y el historial */
function cierraI(bien,el,por,ns){const d=T.Q[T.k],ult=T.k==T.Q.length-1;cuenta(d.con,bien);if(!bien){T.mal.push(d.k);if(ns)T.ns=1;if(!T.pe){T.pe=el||"";T.ph={nombre:d.con,t:d.va||(d.ops?d.ops[0][0]:d.ok.join(d.une))}}}
 const va=d.va||(d.ops?d.ops[0][0]:d.k=="p"?(d.ok[0]=="nada"?"()":"("+d.ok.join(", ")+")"):d.ok.join(d.une));T.r={bien,el,h:bien?`<b>¡Bien!</b> ${esc(d.R)}`:`${ns?"":`<b>No va «${esc(el)}».</b> ${esc(por)} `}<p>Va ${d.cod?`<code>${corte(esc(va))}</code>`:`<b>${esc(va)}</b>.`} ${esc(d.R)}</p>`};if(ult)finM();dibujar()}
function finM(){const p=T.p,b=!T.mal.length,era=aprendida(p),q=[...new Set(T.mal)];T.fin={bien:b,el:T.pe||""};
 responder(p,T.ins,b,Date.now()-T.t0,T.pe||"",T.ns&&T.mal.length==1?1:0,T.ph,T.cc);const x=est(p);if(b)delete x.pen;else x.pen=q;x.t=Date.now();guardar();
 T.r.h+=`<p class="mt">${b?(era?(p.e.u1?"Parte repasada.":"Mensaje repasado."):`${p.e.u1?"Parte aprendida":"Mensaje aprendido"}: ＋1 a la meta (${hechasHoy()}/${metaHoy()}).`):`${p.e.u1?"En esta parte":"En este mensaje"} falló: ${esc([...new Set(q.map(k=>(T.ins.ideas.find(i=>i.k==k)||TODO).con))].join(", "))}. ${E.ejc&&!(E.ejr||{})[p.id]?"Vuelve al terminar el ejercicio.":"Vuelve en los repasos."}`}</p>`;
 if(p.e.u1)return;const M=p.m.d.M;if(M[M.length-1]==p.m)T.r.h+=`<details class="mex"><summary>El diagrama completo</summary><div class="paq">${dibE(M)}</div></details>`}
function cierraTodo(ns){const m=T.p.m,C={},H=[];CAS2.forEach(([k,con])=>{C[k]=!ns&&valeCas(m,k,val2(k));cuenta(con,C[k]);if(!C[k]){const q=quiere(m,k),v=val2(k),d=T.ins.ideas.find(i=>i.k==AIDEA[k]);if(d)T.mal.push(d.k);if(!T.pe){T.pe=v;T.ph={nombre:con,t:q}}
  const por=k=="t"?malT(m,v):k=="n"&&v?malN(m,v):k=="f"?`Manda ${nO(m.f)}: ${ejecuta(m)}.`:d?d.R:"";H.push(`<p><b>${esc(con)}:</b> ${ns?"":`${v?`«${esc(v)}»`:"vacío"} → `}<b>${esc(q||"nada")}</b>. ${esc(ns&&d?d.R:por)}</p>`)}});
 if(ns)T.ns=1;const n=CAS2.filter(([k])=>!C[k]).length;if(n&&!T.mal.length)T.mal.push("q");T.r={bien:!n,C,h:n?`<b>${ns?"Así va:":`${8-n} de 8 partes bien.`}</b>${H.join("")}`:"<b>¡Bien! Las 8 partes.</b>"};finM();dibujar()}
$("#tarjeta").addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const z=b.dataset;
 if(z.ej=="ir")return abrir(ejSigue());if(z.ej=="pausa"){E.ejc=null;E.ejp=E.n+12;guardar();return siguiente()}
 if(!T||!T.p.serie)return;const d=T.Q[T.k],todo=d.k=="todo";if(z.sig){if(T.fin)return siguiente();T.k++;idea0();return dibujar()}if(T.r)return;
 if(z.op!=null){const o=T.O[+z.op];return cierraI(o===d.ops[0],o[0],o[1])}if(z.cas){T.cs=z.cas;return dibujar()}const P=todo?T.V[T.cs]:T.P;
 if(z.pz!=null){if(todo&&"cros".includes(T.cs)){P.splice(0,9,z.pz);const o=CAS2.map(x=>x[0]),s=o.slice(o.indexOf(T.cs)+1).find(k=>!T.V[k].length);if(s)T.cs=s}else if(P.length<32)P.push(z.pz);return dibujar()}if(z.bo){P.pop();return dibujar()}
 if(z.chk){if(T.p.e.u1=="C"){const m=corrige3(d,P);return cierraI(!m,jun3(d,P),m)}if(T.p.e.u1){const m=corrige1(d,P);return cierraI(!m,jun1(d,P),m)}if(todo)return cierraTodo();const s=d.k=="t"?unir(P):P.join(d.une),ok=d.k=="t"?valeT(T.p.m,s):d.k=="p"?[...P].sort().join()==[...d.ok].sort().join():s==d.ok.join(d.une);return cierraI(ok,s,ok?"":d.mal(s))}if(z.ns)todo?cierraTodo(1):cierraI(false,"","",1)});
