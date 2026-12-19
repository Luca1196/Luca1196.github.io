/* 2a · PAQUETES: las secuencias de mensajes que se repiten entre ejercicios (Luca, 19/12: «lo que quiero practicar son los patrones
   que se repiten en los ejercicios»). Cada paquete se genera con otro dominio en cada aparición y se practica de tres formas:
   ¿qué línea sigue?, ¿qué línea falta? y ¿qué línea está mal? Notación de las soluciones oficiales (Jul25, Dic25, P25, Feb26).
   Para sumar un paquete: una entrada en PQ con sus líneas. Las trampas salen de mutar UNA cosa de la línea (MUT). */
(()=>{
const L=(n,f,t,o,{c="",r="",p="()",s="«local»"}={})=>({n:n+":",f,t,o,c,r:r?r+" :=":"",p,s});
const txt=m=>lineaMsj(m).replace(/\s+/g," ").trim();
const v3=c=>c.toLowerCase().slice(0,3);
/* paquetes: cada uno devuelve {op, desc, L:[líneas], nota} con un dominio sorteado */
const PQ={
 sumar:{nom:"recorrer/y sumar",ex:5,usa:["com-todos","not-ast","not-var"],rot:"recorrer y sumar",gen:r=>{const d=r.de(DM);return{op:`total${d.dat}(${d.ak})`,desc:`${d.la[0].toUpperCase()+d.la.slice(1)} devuelve la suma de ${d.ld} de sus ${d.pb}.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),L(2,":Controlador",`${d.av}:${d.A}`,`total${d.dat}`,{r:"total"}),
  L("2.1*",d.av,`:${d.B} *`,"next",{c:"[foreach]",r:d.bv,s:"«association»"}),L("2.2*",d.av,`${d.bv}:${d.B}`,`get${d.dat}`,{r:d.dv})],nota:`total = suma de los ${d.dv}`}}},
 filtrar:{nom:"recorrer/y filtrar",ex:4,usa:["paq-sumar-sigue","com-subtipo"],rot:"recorrer y filtrar",gen:r=>{const d=r.de(DM.filter(x=>x.vt));return{op:`total${d.dat}${d.val[0].toUpperCase()+d.val.slice(1)}(${d.ak})`,desc:`${d.la[0].toUpperCase()+d.la.slice(1)} devuelve la suma de ${d.ld} de sus ${d.pb} ${d.vt}.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),L(2,":Controlador",`${d.av}:${d.A}`,`total${d.dat}`,{r:"total"}),
  L("2.1*",d.av,`:${d.B} *`,"next",{c:"[foreach]",r:d.bv,s:"«association»"}),L("2.2*",d.av,`${d.bv}:${d.B}`,`get${d.fl}`,{r:d.fv}),
  L("2.3*",d.av,`${d.bv}:${d.B}`,`get${d.dat}`,{c:`[${d.fv} == ${d.val}]`,r:d.dv})],nota:`total = suma de los ${d.dv}`}}},
 niveles:{nom:"sumar por/niveles",ex:3,usa:["com-nivel","paq-sumar-sigue"],rot:"sumar por niveles",gen:r=>{const[X,Y,Z,D,pl]=r.de(C3),x=v3(X),y=v3(Y)==x?v3(Y)+"2":v3(Y),z=[x,y].includes(v3(Z))?Z.toLowerCase().slice(0,4):v3(Z);r.de([{A:X,av:x,B:Y,bv:y,X:Z,xv:z}]);
  return{op:`total${D}(id${X})`,desc:`Total de ${pl}, por niveles. En el DCD: ${X} → ${Y} * → ${Z} *.`,L:[
  L(1,":Controlador",`:${X} *`,"find",{r:x,p:`(id${X})`,s:"«association»"}),L(2,":Controlador",`${x}:${X}`,`total${D}`,{r:"total"}),
  L("2.1*",x,`:${Y} *`,"next",{c:"[foreach]",r:y,s:"«association»"}),L("2.2*",x,`${y}:${Y}`,`total${D}`,{r:"sub"}),
  L("2.2*.1*",y,`:${Z} *`,"next",{c:"[foreach]",r:z,s:"«association»"}),L("2.2*.2*",y,`${z}:${Z}`,`get${D}`,{r:"v"})],nota:"cada nivel suma lo suyo y lo devuelve"}}},
 delegar:{nom:"buscar/y delegar",ex:5,usa:["com-dueño","not-vis"],rot:"buscar y delegar",gen:r=>{const d=r.de(DM);return{op:`get${d.dat}(${d.ak}, ${d.bk})`,desc:`Devuelve ${d.ld} de ${d.ub} ${d.da}.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),L(2,":Controlador",`${d.av}:${d.A}`,`get${d.B}`,{r:d.bv,p:`(${d.bk})`}),
  L("2.1",d.av,`:${d.B} *`,"find",{r:d.bv,p:`(${d.bk})`,s:"«association»"}),L(3,":Controlador",`${d.bv}:${d.B}`,`get${d.dat}`,{r:d.dv})],nota:`${d.A} busca entre los suyos: el Controlador no ve sus ${d.pb}`}}},
 crear:{nom:"crear y/vincular",ex:7,usa:["com-lados","msj-create"],rot:"crear y vincular",gen:r=>{const x=r.de(CX);return{op:`alta${x.X}(id${x.A}, id${x.B}, ${x.d})`,desc:`Da de alta ${x.X} entre ${x.ua} y ${x.ub}. Los dos guardan sus ${x.X}. En 1 y 2 ya se encontraron ${x.av} y ${x.bv}.`,L:[
  L(3,":Controlador",`${x.av}:${x.A}`,`alta${x.X}`,{p:`(${x.bv}, ${x.d})`}),L("3.1",x.av,`:${x.X}`,"create",{r:x.xv,p:`(${x.bv}, ${x.d})`}),
  L("3.2",x.av,`:${x.X} *`,"add",{p:`(${x.xv})`,s:"«association»"}),L("3.3",x.av,`${x.bv}:${x.B}`,`add${x.X}`,{p:`(${x.xv})`,s:"«parameter»"}),
  L("3.3.1",x.bv,`:${x.X} *`,"add",{p:`(${x.xv})`,s:"«association»"})],nota:"un add por cada lado que guarda"}}},
 baja:{nom:"dar de/baja",ex:1,usa:["com-baja"],rot:"dar de baja",gen:r=>{const d=r.de(DM);return{op:`baja${d.B}(${d.ak}, ${d.bk})`,desc:`Da de baja ${d.ub} ${d.da}: deja de existir.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),L(2,":Controlador",`${d.av}:${d.A}`,`baja${d.B}`,{p:`(${d.bk})`}),
  L("2.1",d.av,`:${d.B} *`,"find",{r:d.bv,p:`(${d.bk})`,s:"«association»"}),L("2.2",d.av,`:${d.B} *`,"remove",{p:`(${d.bv})`,s:"«association»"}),
  L("2.3",d.av,`${d.bv}:${d.B}`,"destroy")],nota:"primero se saca de la colección; destroy al final"}}},
 singleton:{nom:"pedir al/singleton",ex:3,usa:["not-vis","com-id"],rot:"pedir al singleton",gen:r=>{const x=r.de(CX);return{op:`alta${x.X}(…)`,desc:`Al crearse, ${x.xv}:${x.X} necesita un número nuevo, y eso lo sabe solo el Controlador.`,L:[
  L("3.1",x.av,`:${x.X}`,"create",{r:x.xv,p:`(${x.bv}, ${x.d})`}),L("3.1.1",x.xv,":Controlador","getInstance",{r:"cont",s:"«global»"}),
  L("3.1.2",x.xv,"cont:Controlador","nuevoNumero",{r:"num"}),L("3.2",x.av,`:${x.X} *`,"add",{p:`(${x.xv})`,s:"«association»"})],nota:"el Controlador es «singleton»"}}}};
/* UNA cosa mal por trampa, con su porqué */
function MUT(m){const R=[],c=Object.assign({},m),k=(o,por)=>R.push([txt(Object.assign({},m,o)),por]);
 if(/\*\s*$/.test(m.t))k({t:m.t.replace(/\s*\*\s*$/,"")},"Sin «*» es un solo objeto: find, next, add y remove van a la colección.");
 else if(/^\w+:/.test(m.t))k({t:m.t.replace(/^\w+/,"")+" *"},"Con «*» sería la colección: este mensaje va a ese objeto.");
 if(/\*:$/.test(m.n))k({n:m.n.replace(/\*:$/,":")},"Está dentro del recorrido: lleva «*».");
 else if(/\./.test(m.n))k({n:m.n.replace(/\.\d+:$/,":").replace(/(\d+)(\*?):$/,(_,a,b)=>(+a+1)+b+":")},"Ese número es de quien manda arriba: este cuelga.");
 if(OTRO_EST[m.s])k({s:OTRO_EST[m.s]},{"«association»":"Llega por una flecha propia: «association».","«local»":"Lo obtuvo antes: «local».","«parameter»":"Le llegó en la firma: «parameter».","«global»":"Es el singleton: «global»."}[m.s]);
 if(m.r)k({r:""},"El resultado se usa después: se guarda con :=.");
 if(m.c=="[foreach]")k({c:""},"Recorre todos: lleva [foreach].");else if(m.c)k({c:""},"Solo para los que cumplen: falta la condición.");
 if(m.f!=":Controlador")k({f:":Controlador"},`Lo manda ${m.f}, que es quien ejecuta.`);
 if(m.o=="find")k({o:"next",c:"[foreach]"},"Se busca uno por clave: find.");else if(m.o=="next")k({o:"find",c:"",p:"(id)"},"Se recorren todos: next.");
 return R}
const BLOQUE=(L,nota,ocultar,mal)=>L.map((m,i)=>i===ocultar?`<div class="hueco-l">${esc(m.n)} …</div>`:`<div${i===mal?' data-mal':""}>${esc(i===mal?MAL:txt(m))}</div>`).join("")+(nota?`<div class="nt">nota: ${esc(nota)}</div>`:"");
let MAL="";
Object.entries(PQ).forEach(([k,q])=>{const base={tema:"2a",tipo:"paquete",ex:q.ex,varia:"dominio, clases, variables y claves",bordes:false,sale:"Soluciones oficiales de las 7 pruebas",decide:"qué mensaje sigue en el paquete"};
 const ctx=(g)=>[`${g.op}`,g.desc];
 patron(Object.assign({},base,{id:`paq-${k}-sigue`,rot:q.rot+" · ¿qué sigue?",usa:q.usa,trampas:"la línea con una cosa mal; saltearse un paso",resp:"La línea siguiente del paquete",gen:r=>{const g=q.gen(r),i=r.ent(1,g.L.length-1),m=g.L[i],M=r.mez(MUT(m)).slice(0,2),sig=g.L[i+1];
  const ops=[[txt(m),""],...M];if(sig&&ops.length<4)ops.push([txt(sig),"Te salteaste un paso: antes va otra línea."]);
  return Object.assign(mo(ctx(g),"¿Qué línea sigue?",txt(m),ops,{regla:q.rot[0].toUpperCase()+q.rot.slice(1)+": "+g.L.map(x=>x.o+(x.c=="[foreach]"?" [foreach]":"")).join(" → ")+".",dato:g.desc,lado:"línea "+m.n,fuente:"Paquete "+q.rot}),{fijo:false,bloque:BLOQUE(g.L.slice(0,i),"")})}}));
 patron(Object.assign({},base,{id:`paq-${k}-falta`,rot:q.rot+" · ¿qué falta?",usa:[`paq-${k}-sigue`],trampas:"la línea con una cosa mal",resp:"La línea que falta",gen:r=>{const g=q.gen(r),i=r.ent(0,g.L.length-1),m=g.L[i],M=r.mez(MUT(m)).slice(0,2);
  return Object.assign(mo(ctx(g),"¿Qué línea falta?",txt(m),[[txt(m),""],...M],{regla:`En ${q.rot}, la línea ${m.n} es ${txt(m)}.`,dato:g.desc,lado:"línea "+m.n,fuente:"Paquete "+q.rot}),{fijo:false,bloque:BLOQUE(g.L,g.nota,i)})}}));
 patron(Object.assign({},base,{id:`paq-${k}-error`,rot:q.rot+" · ¿qué está mal?",usa:[`paq-${k}-falta`],trampas:"una línea con una cosa mal",resp:"La línea mal",gen:r=>{const g=q.gen(r),i=r.ent(0,g.L.length-1),m=g.L[i],[malo,por]=r.de(MUT(m));MAL=malo;
  const b=BLOQUE(g.L,g.nota,-1,i);return Object.assign(mo(ctx(g),"¿Qué línea está mal?",m.n,g.L.map((x,j)=>[x.n,j==i?"":"Esa está bien."]),{cortas:true,regla:`${por} Va: ${txt(m)}`,dato:g.desc,lado:"línea "+m.n,fuente:"Paquete "+q.rot}),{bloque:b})}}));
});
const CORTO={sumar:"sumar",filtrar:"filtrar",niveles:"por niveles",delegar:"delegar",crear:"vincular",baja:"dar de baja",singleton:"singleton"};
Object.keys(PQ).forEach(k=>["sigue","falta","error"].forEach((f,j)=>NOMBRE[`paq-${k}-${f}`]=`${CORTO[k]}/${["¿qué sigue?","¿qué falta?","¿qué mal?"][j]}`));
})();
