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
 filtrar:{nom:"recorrer/y filtrar",ex:4,usa:["paq-sumar-sigue","com-subtipo","not-next"],rot:"recorrer y filtrar",gen:r=>{const d=r.de(DM.filter(x=>x.vt));return{op:`total${d.dat}${d.val[0].toUpperCase()+d.val.slice(1)}(${d.ak})`,desc:`${d.la[0].toUpperCase()+d.la.slice(1)} devuelve la suma de ${d.ld} de sus ${d.pb} ${d.vt}.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),L(2,":Controlador",`${d.av}:${d.A}`,`total${d.dat}`,{r:"total"}),
  L("2.1*",d.av,`:${d.B} *`,"next",{c:"[foreach]",r:d.bv,s:"«association»"}),L("2.2*",d.av,`${d.bv}:${d.B}`,`get${d.fl}`,{r:d.fv}),
  L("2.3*",d.av,`${d.bv}:${d.B}`,`get${d.dat}`,{c:`[${d.fv} == ${d.val}]`,r:d.dv})],nota:`total = suma de los ${d.dv}`}}},
 niveles:{nom:"sumar por/niveles",ex:3,usa:["com-nivel","paq-sumar-sigue"],rot:"sumar por niveles",gen:r=>{const[X,Y,Z,D,pl]=r.de(C3),x=v3(X),y=v3(Y)==x?v3(Y)+"2":v3(Y),z=[x,y].includes(v3(Z))?Z.toLowerCase().slice(0,4):v3(Z);r.de([{A:X,av:x,B:Y,bv:y,X:Z,xv:z}]);
  return{op:`total${D}(id${X})`,desc:`Total de ${pl}, por niveles. En el DCD: ${X} → ${Y} * → ${Z} *.`,L:[
  L(1,":Controlador",`:${X} *`,"find",{r:x,p:`(id${X})`,s:"«association»"}),L(2,":Controlador",`${x}:${X}`,`total${D}`,{r:"total"}),
  L("2.1*",x,`:${Y} *`,"next",{c:"[foreach]",r:y,s:"«association»"}),L("2.2*",x,`${y}:${Y}`,`total${D}`,{r:"sub"}),
  L("2.2.1*",y,`:${Z} *`,"next",{c:"[foreach]",r:z,s:"«association»"}),L("2.2.2*",y,`${z}:${Z}`,`get${D}`,{r:"v"})],nota:"cada nivel suma lo suyo y lo devuelve"}}},
 delegar:{nom:"buscar/y delegar",ex:5,usa:["com-dueño","not-vis"],rot:"buscar y delegar",gen:r=>{const d=r.de(DM);return{op:`get${d.dat}(${d.ak}, ${d.bk})`,desc:`Devuelve ${d.ld} de ${d.ub} ${d.da}.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),L(2,":Controlador",`${d.av}:${d.A}`,`get${d.dat}`,{r:d.dv,p:`(${d.bk})`}),
  L("2.1",d.av,`:${d.B} *`,"find",{r:d.bv,p:`(${d.bk})`,s:"«association»"}),L("2.2",d.av,`${d.bv}:${d.B}`,`get${d.dat}`,{r:d.dv})],
  /* nota de Luca 20/12 («¿por qué lo envía el controlador y no cam?»): con un solo dato se delega entero, como en P25 listarTareas y Jul26 bajaMascota; el Controlador se trae el objeto solo si lo vuelve a usar (Feb26, Jul26 reservar) */
  nota:`Delego: ${d.av} busca entre los suyos y le pide el dato. El Controlador no ve sus ${d.pb} y no necesita el objeto después`}}},
 crear:{nom:"crear y/vincular",ex:7,usa:["com-lados","msj-create","not-yo"],rot:"crear y vincular",gen:r=>{const x=r.de(CX);return{op:`alta${x.X}(id${x.A}, id${x.B}, ${x.d})`,desc:`Da de alta ${x.X} entre ${x.ua} y ${x.ub}. Los dos guardan sus ${x.X}. En 1 y 2 ya se encontraron ${x.av} y ${x.bv}.`,L:[
  L(3,":Controlador",`${x.av}:${x.A}`,`alta${x.X}`,{p:`(${x.bv}, ${x.d})`}),L("3.1",x.av,`:${x.X}`,"create",{r:x.xv,p:`(${x.bv}, ${x.d})`}),
  L("3.2",x.av,`:${x.X} *`,"add",{p:`(${x.xv})`,s:"«association»"}),L("3.3",x.av,`${x.bv}:${x.B}`,`add${x.X}`,{p:`(${x.xv})`,s:"«parameter»"}),
  L("3.3.1",x.bv,`:${x.X} *`,"add",{p:`(${x.xv})`,s:"«association»"})],nota:"un add por cada lado que guarda"}}},
 baja:{nom:"dar de/baja",ex:1,usa:["com-baja"],rot:"dar de baja",gen:r=>{const d=r.de(DM);return{op:`baja${d.B}(${d.ak}, ${d.bk})`,desc:`Da de baja ${d.ub} ${d.da}: deja de existir.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),L(2,":Controlador",`${d.av}:${d.A}`,`baja${d.B}`,{p:`(${d.bk})`}),
  L("2.1",d.av,`:${d.B} *`,"find",{r:d.bv,p:`(${d.bk})`,s:"«association»"}),L("2.2",d.av,`:${d.B} *`,"remove",{p:`(${d.bv})`,s:"«association»"}),
  L("2.3",d.av,`${d.bv}:${d.B}`,"destroy")],nota:"primero se saca de la colección; destroy al final"}}},
 subtipo:{nom:"un diagrama/por subclase",ex:5,usa:["com-subtipo","dcd-abs"],rot:"un diagrama por subclase",gen:r=>{const[A,S1,S2,op,v,C,c,g]=r.de(SUB),x=A.toLowerCase().slice(0,3);r.de([{A,av:x}]);return{op:`${op}(id${A}): Real`,desc:`${S1} y ${S2} lo calculan distinto. ${S2} recorre su colección de ${C}.`,L:[
  L(1,":Controlador",`:${A} *`,"find",{r:x,p:`(id${A})`,s:"«association»"}),
  Object.assign(L(2,":Controlador",`${x}:${A}`,op,{r:v}),{x2:[[`2: :Controlador → ${x}:${S1} : ${v} := ${op}() «local»`,`El mensaje va a ${A}: cada subclase tiene su propio diagrama.`]]}),
  X(`en :${S1} · nota: retorna ${v}`,[`en :${A} · nota: retorna ${v}`,`${A} es abstracta: el diagrama es de cada subclase.`]),
  X(`en :${S2} · 1*: → :${C} * : [foreach] ${c} := next() «association»`,[`en :${S2} · 1: → :${C} * : [foreach] ${c} := next() «association»`,"Se repite: lleva *."],[`en :${A} · 1*: → :${C} * : [foreach] ${c} := next() «association»`,`El recorrido es de ${S2}, no de todas.`]),
  X(`en :${S2} · 2*: → ${c}:${C} : m := ${g}() «local»`,[`en :${S2} · 2*: → :${C} * : m := ${g}() «local»`,`El dato lo tiene cada uno: ${c}:${C}.`])],nota:`${v} = suma de los m`}}},
 encontrar:{nom:"encontrar/sin clave",ex:3,usa:["com-cual","paq-filtrar-sigue"],rot:"recorrer hasta encontrar",gen:r=>{const d=r.de(DM);return{op:`${d.A} tiene que actuar sobre ${d.ub} que tiene cierto ${d.fl.toLowerCase()}, pero no lo guarda por ese dato.`,desc:`Llega el ${d.fl.toLowerCase()} buscado: ${d.fv}B.`,L:[
  L(2,":Controlador",`${d.av}:${d.A}`,`procesar${d.B}`,{p:`(${d.fv}B)`}),
  L("2.1*",d.av,`:${d.B} *`,"next",{c:"[foreach]",r:d.bv,s:"«association»"}),
  Object.assign(L("2.2*",d.av,`${d.bv}:${d.B}`,`get${d.fl}`,{r:d.fv}),{x2:[[`2.2*: ${d.av} → :${d.B} * : ${d.fv} := find(${d.fv}B) «association»`,`No los guarda por ${d.fl.toLowerCase()}: find no sirve, se pregunta a cada uno.`]]}),
  Object.assign(L("2.3*",d.av,`${d.bv}:${d.B}`,"procesar",{c:`[${d.fv} == ${d.fv}B]`}),{x2:[[`2.3*: ${d.av} → ${d.bv}:${d.B} : [${d.fv}B] procesar() «local»`,"La condición compara lo que pidió con lo buscado."]]})],nota:"solo actúa sobre el que coincide"}}},
 accion:{nom:"hacer algo/a cada uno",ex:3,usa:["com-todos","not-ast"],rot:"recorrer y hacer algo a cada uno",gen:r=>{const d=r.de(DM),a=r.de(["marcar","actualizar","notificar"]);return{op:`${a}${d.B}s(${d.ak}, fecha)`,desc:`A todos los ${d.pb} ${d.da} se les registra la fecha. No devuelve nada.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),
  L(2,":Controlador",`${d.av}:${d.A}`,`${a}${d.B}s`,{p:"(fecha)"}),
  L("2.1*",d.av,`:${d.B} *`,"next",{c:"[foreach]",r:d.bv,s:"«association»"}),
  Object.assign(L("2.2*",d.av,`${d.bv}:${d.B}`,"setFecha",{p:"(fecha)"}),{x2:[[`2.2*: ${d.av} → ${d.bv}:${d.B} : ok := setFecha(fecha) «local»`,"No devuelve nada que se use: sin :=."]]})],nota:""}}},
 asociado:{nom:"dato de un/asociado",ex:4,usa:["not-vis","not-colec"],rot:"pedirle a un objeto asociado (no colección)",gen:r=>{const x=r.de(CX);return{op:`De cada ${x.X} hace falta el código de su ${x.B}.`,desc:`Cada ${x.X} tiene un solo ${x.B} (flecha ${x.X} → ${x.B} 1).`,L:[
  L("2.1*",x.av,`:${x.X} *`,"next",{c:"[foreach]",r:x.xv,s:"«association»"}),
  L("2.2*",x.av,`${x.xv}:${x.X}`,`getCodigo${x.B}`,{r:"cod"}),
  Object.assign(L("2.2.1*",x.xv,`:${x.B}`,"getCodigo",{r:"cod",s:"«association»"}),{x2:[[`2.2.1*: ${x.xv} → :${x.B} * : cod := getCodigo() «association»`,`Es uno solo (multiplicidad 1): sin «*».`],[`2.2.1*: ${x.xv} → :${x.B} : cod := find(cod) «association»`,"Es el único que tiene: no se busca, se le pide."]]})],nota:""}}},
 mismo:{nom:"mensaje a/sí mismo",ex:2,usa:["not-hijo","msj-create","com-id"],rot:"mensaje a sí mismo",gen:r=>{const d=r.de(DM);return{op:`agregar${d.B}(${d.ak}, datos)`,desc:`El código de ${d.ub} lo lleva ${d.la}: es su último código + 1.`,L:[
  L(2,":Controlador",`${d.av}:${d.A}`,`agregar${d.B}`,{p:"(datos)"}),
  Object.assign(L("2.1",d.av,`${d.av}:${d.A}`,"getCodigoIncr",{r:"cod"}),{x2:[[`2.1: ${d.av} → :Controlador : cod := getCodigoIncr() «local»`,`El último código lo guarda ${d.A}: se lo pide a sí mismo.`]]}),
  L("2.2",d.av,`:${d.B}`,"create",{r:d.bv,p:"(cod, datos)"}),
  L("2.3",d.av,`:${d.B} *`,"add",{p:`(${d.bv})`,s:"«association»"})],nota:`${d.av} se manda un mensaje a sí mismo (sale y vuelve a ${d.av}): ultCodigo + 1. create usa cod, así que va después`}}},
 armar:{nom:"armar el Set/que devuelve",ex:1,usa:["paq-sumar-sigue","dss-ret"],rot:"recorrer y armar lo que se devuelve",gen:r=>{const d=r.de(DM);return{op:`listar${d.B}s(${d.ak}): Set(DT${d.B})`,desc:`Devuelve los datos de todos los ${d.pb} ${d.da}.`,L:[
  L(1,":Controlador",`:${d.A} *`,"find",{r:d.av,p:`(${d.ak})`,s:"«association»"}),
  L(2,":Controlador",`${d.av}:${d.A}`,`listar${d.B}s`,{r:"res"}),
  L("2.1*",d.av,`:${d.B} *`,"next",{c:"[foreach]",r:d.bv,s:"«association»"}),
  Object.assign(L("2.2*",d.av,`${d.bv}:${d.B}`,"getDT",{r:"dt"}),{x2:[[`2.2*: ${d.av} → :DT${d.B} : dt := create() «local»`,`Cada ${d.B} sabe sus datos: se le pide getDT().`]]})],nota:"cada dt se agrega al Set que se devuelve"}}},
 cascada:{nom:"baja en/cascada",ex:1,usa:["paq-baja-sigue","paq-crear-sigue"],rot:"baja en cascada",gen:r=>{const x=r.de(CX);return{op:`Se da de baja ${x.av}:${x.A}: antes hay que borrar sus ${x.X}, que también guarda ${x.B}.`,desc:`En 1 y 2 ya se encontró ${x.av} y se le pidió eliminarLinks().`,L:[
  L("2.1*",x.av,`:${x.X} *`,"next",{c:"[foreach]",r:x.xv,s:"«association»"}),
  L("2.2*",x.av,`${x.xv}:${x.X}`,"eliminarLink"),
  Object.assign(L("2.2.1*",x.xv,`:${x.B}`,`quitar${x.X}`,{p:`(${x.xv})`,s:"«association»"}),{x2:[[`2.2.1*: ${x.av} → :${x.X} * : remove(${x.xv}) «association»`,`Primero ${x.B}, el otro lado, lo suelta.`]]}),
  L("2.2.1.1*",`:${x.B}`,`:${x.X} *`,"remove",{p:`(${x.xv})`,s:"«association»"}),
  L("2.3*",x.av,`${x.xv}:${x.X}`,"destroy")],nota:"cada uno se suelta de los dos lados y después se destruye"}}},
 existe:{nom:"¿existe?/y buscar",ex:1,usa:["com-dueño","not-cond","not-col"],rot:"ver si existe antes de buscar",gen:r=>{const d=r.de(DM);return{op:`procesar(${d.ak}, ${d.bk})`,desc:`Puede que ${d.la} no tenga ${d.ub} con ese ${d.bk}: si no está, no se hace nada.`,L:[
  L(2,":Controlador",`${d.av}:${d.A}`,"procesar",{p:`(${d.bk})`}),
  Object.assign(L("2.1",d.av,`:${d.B} *`,"exists",{r:"existe",p:`(${d.bk})`,s:"«association»"}),{x2:[[`2.1: ${d.av} → :${d.B} * : ${d.bv} := find(${d.bk}) «association»`,"Si no existe, find no tiene qué devolver: primero exists."]]}),
  L("2.2",d.av,`:${d.B} *`,"find",{c:"[existe]",r:d.bv,p:`(${d.bk})`,s:"«association»"}),
  L("2.3",d.av,`${d.bv}:${d.B}`,"procesar",{c:"[existe]"})],nota:""}}},
 singleton:{nom:"pedir al/singleton",ex:3,usa:["not-vis","com-id"],rot:"pedir al singleton",gen:r=>{const x=r.de(CX);
  /* dos usos del singleton en las soluciones: un número único (Feb26 getIdUnico, Jul25 getIdInspeccion) o un objeto de sus colecciones (Feb25 getProducto, Jul25 getDespachante) */
  if(r.si())return{op:`alta${x.X}(id${x.B}, …)`,desc:`Al crearse, ${x.xv}:${x.X} necesita ${x.ub}, pero solo tiene su id.`,L:[
  L("3.1",x.av,`:${x.X}`,"create",{r:x.xv,p:`(id${x.B}, ${x.d})`}),L("3.1.1",x.xv,":Controlador","getInstance",{r:"cont",s:"«global»"}),
  L("3.1.2",x.xv,"cont:Controlador",`get${x.B}`,{r:x.bv,p:`(id${x.B})`}),L("3.2",x.av,`:${x.X} *`,"add",{p:`(${x.xv})`,s:"«association»"})],nota:`${x.xv} no ve la colección de ${x.B}: convoca al Controlador (singleton) y se lo pide. Feb25 getProducto · Jul25 getDespachante`};
  return{op:`alta${x.X}(…)`,desc:`Al crearse, ${x.xv}:${x.X} necesita un número nuevo, y eso lo sabe solo el Controlador.`,L:[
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
/* --- paquetes de DSS, DCD y C++: cada línea es {x: texto, m: [[línea mal, porqué], …]} --- */
const X=(x,...m)=>({x,m});
const may=t=>t[0].toUpperCase()+t.slice(1),col=d=>d.B.toLowerCase()+(/[aeiou]$/i.test(d.B)?"s":"es");
const DSS={tema:"1b",
 listar:{nom:"listar/y elegir",ex:6,usa:["dss-ret","dss-mem"],rot:"listar y elegir",gen:r=>{const d=r.de(DM);return{op:`El actor elige ${d.ua||"un "+d.A.toLowerCase()} y después ${d.ub}.`,desc:`El Sistema le muestra la lista de cada uno.`,L:[
  X(`listar${d.A}s(): Set(DT${d.A})`,[`listar${d.A}s()`,"Muestra una lista: devuelve Set(DT…)."],[`listar${d.A}s(): DT${d.A}`,"Son varios: Set(…)."]),
  X(`seleccionar${d.A}(${d.ak}) «recuerda»`,[`seleccionar${d.A}(${d.ak})`,"Se usa después: el Sistema lo recuerda."],[`seleccionar${d.A}() «recuerda»`,"Tiene que decir cuál: lleva la clave."]),
  X(`listar${d.B}s(): Set(DT${d.B})`,[`listar${d.B}s(${d.ak}): Set(DT${d.B})`,`El Sistema ya recuerda ${d.la}: no se manda otra vez.`],[`listar${d.B}s()`,"Muestra una lista: devuelve Set(DT…)."]),
  X(`seleccionar${d.B}(${d.bk}) «recuerda»`,[`seleccionar${d.B}(${d.ak}, ${d.bk}) «recuerda»`,`${may(d.la)} ya está recordado: solo va ${d.bk}.`],[`seleccionar${d.B}(${d.bk})`,"Se usa después: el Sistema lo recuerda."])]}}},
 ingresar:{nom:"ingresar/varios",ex:7,usa:["dss-frag","dss-dentro"],rot:"ingresar varios (loop)",gen:r=>{const d=r.de(DM);return{op:`El actor elige ${d.la} y le agrega ${d.pb}, uno por vez, hasta que no quiere más.`,desc:"Al final confirma.",L:[
  X(`ingresar${d.A}(${d.ak}) «recuerda»`,[`ingresar${d.A}(${d.ak})`,"Se usa en cada agregar: el Sistema lo recuerda."]),
  X(`loop [desea agregar ${d.pb}]`,[`alt [desea agregar ${d.pb}]`,"Se repite: loop, no alt."],[`opt [desea agregar ${d.pb}]`,"opt pasa a lo sumo una vez: se repite, loop."]),
  X(`   agregar${d.B}(${d.bk}) «recuerda»`,[`   agregar${d.B}(${d.ak}, ${d.bk}) «recuerda»`,`${may(d.la)} ya está recordado.`],[`   agregar${d.B}(${d.bk})`,"Hay que juntarlos hasta confirmar: «recuerda»."]),
  X(`fin del loop`,[`fin del alt`,"Lo que se repite va en un loop."]),
  X(`confirmar() «da de alta y libera la memoria»`,[`confirmar()`,"Al final el Sistema libera la memoria."],[`   confirmar() (dentro del loop)`,"Se confirma una sola vez, afuera del loop."])]}}},
 confirmar:{nom:"confirmar o/cancelar",ex:4,usa:["dss-frag","dss-ret"],rot:"confirmar o cancelar",gen:r=>{const d=r.de(DM);return{op:`El actor elige ${d.ub}, ve un resumen y decide si confirma.`,desc:"Si cancela, no se guarda nada.",L:[
  X(`seleccionar${d.B}(${d.bk}): DTResumen «recuerda»`,[`seleccionar${d.B}(${d.bk}) «recuerda»`,"Le muestra un resumen: devuelve un DataType."],[`seleccionar${d.B}(${d.bk}): DTResumen`,"Se confirma después: el Sistema lo recuerda."]),
  X(`alt [desea confirmar]`,[`loop [desea confirmar]`,"Pasa una vez: alt, no loop."],[`opt [desea confirmar]`,"Cancelar también es un mensaje: alt con dos ramas."]),
  X(`   confirmar() «da de alta y libera la memoria»`,[`   confirmar(${d.bk}) «da de alta y libera la memoria»`,"El Sistema ya lo recuerda: no lleva parámetros."]),
  X(`[else] cancelar() «libera la memoria»`,[`[else] cancelar()`,"Aunque cancele, el Sistema libera lo que recordaba."],[`[else] cancelar(): DTResumen`,"Cancelar no muestra nada."])]}}}};
const DCD={tema:"2b",
 flechas:{nom:"de la comunicación/al DCD",ex:7,usa:["dcd-flecha","dcd-donde"],rot:"de la comunicación al DCD",gen:r=>{const d=r.de(DM);return{op:`total${d.dat}(${d.ak}) en comunicación: find en ${d.A}, ${d.A} recorre sus ${d.B} y le pide ${d.ld} a cada uno.`,desc:"¿Qué queda en el DCD?",L:[
  X(`Controlador +total${d.dat}(${d.ak}): Real`,[`Controlador +total${d.dat}(): Real`,`Le llega ${d.ak}: va como parámetro.`]),
  X(`Controlador → ${d.A} *`,[`Controlador ⇢ ${d.A}`,"Hace find en la colección: flecha llena con *."],[`Controlador → ${d.A}`,"Es una colección: lleva *."]),
  X(`${d.A} +total${d.dat}(): Real`,[`Controlador +get${d.dat}(): Real`,`El mensaje lo recibe ${d.A}: la operación va en ${d.A}.`]),
  X(`${d.A} → ${d.B} *`,[`${d.B} → ${d.A} *`,`La flecha sale de quien manda: ${d.A}.`],[`${d.A} ⇢ ${d.B}`,"Hace next en la colección: flecha llena con *."]),
  X(`${d.B} +get${d.dat}(): Real`,[`${d.A} +get${d.dat}(): Real`,`El mensaje lo recibe ${d.B}: la operación va en ${d.B}.`])]}}},
 crear:{nom:"vincular/en el DCD",ex:5,usa:["dcd-flecha","dcd-doble"],rot:"crear y vincular en el DCD",gen:r=>{const x=r.de(CX);return{op:`En comunicación: ${x.A} crea ${x.X}, lo agrega a los suyos y se lo pasa a ${x.bv}:${x.B} (add «parameter»), que también lo guarda.`,desc:"¿Qué queda en el DCD?",L:[
  X(`${x.A} +alta${x.X}(${x.B}, ${x.d})`,[`${x.X} +alta${x.X}(${x.B}, ${x.d})`,`El alta la recibe ${x.A}.`]),
  X(`${x.A} → ${x.X} *`,[`${x.A} ⇢ ${x.X}`,`${x.A} los guarda: flecha llena con *.`]),
  X(`${x.A} ⇢ ${x.B}`,[`${x.A} → ${x.B} *`,`A ${x.B} lo conoce por parámetro: punteada.`]),
  X(`${x.B} +add${x.X}(${x.X})`,[`${x.A} +add${x.X}(${x.X})`,`El add lo recibe ${x.B}.`]),
  X(`${x.B} → ${x.X} *`,[`${x.X} → ${x.B} *`,`Guarda ${x.B}: la flecha sale de ${x.B}.`],[`${x.B} ⇢ ${x.X}`,`${x.B} también los guarda: flecha llena con *.`])]}}},
 singleton:{nom:"singleton/en el DCD",ex:3,usa:["dcd-sing"],rot:"singleton en el DCD",gen:r=>{const x=r.de(CX);return{op:`En comunicación: ${x.xv}:${x.X} hace cont := getInstance() «global» y le pide nuevoNumero() al Controlador.`,desc:"¿Qué queda en el DCD?",L:[
  X(`«singleton» Controlador`,[`Controlador`,"Tiene getInstance(): se marca «singleton»."]),
  X(`Controlador +getInstance(): Controlador`,[`Controlador +getInstance()`,"Devuelve la instancia: : Controlador."]),
  X(`Controlador +nuevoNumero(): Int`,[`${x.X} +nuevoNumero(): Int`,"El mensaje lo recibe el Controlador."]),
  X(`${x.X} ⇢ Controlador`,[`${x.X} → Controlador`,"No guarda la referencia: la pide cada vez, punteada."])]}}}};
const CPP={tema:"3",
 sumar:{nom:"recorrer y/sumar en C++",ex:5,usa:["cod-for","cpp-col"],rot:"recorrer y sumar en C++",gen:r=>{const d=r.de(DM),c=col(d);return{op:`map<int, ${d.B}*> ${c}; en ${d.A}`,desc:`total${d.dat}() suma ${d.ld} de todos.`,code:1,L:[
  X(`float ${d.A}::total${d.dat}() {`,[`float total${d.dat}() {`,`Es de la clase: ${d.A}::.`]),
  X(`  float total = 0;`,[`  float total;`,"Sin inicializar arranca con basura: = 0."]),
  X(`  for (auto& par : ${c})`,[`  for (${d.B} b : ${c})`,"Es un map: cada elemento es un par clave → puntero."]),
  X(`    total += par.second->get${d.dat}();`,[`    total += par.second.get${d.dat}();`,"second es un puntero: ->, no punto."],[`    total += par.first->get${d.dat}();`,"first es la clave; el objeto es second."],[`    total = par.second->get${d.dat}();`,"Así se pisa en cada vuelta: +=."]),
  X(`  return total;`,[`  return 0;`,"Devuelve lo que sumó."]),X(`}`)]}}},
 alta:{nom:"alta en/un map",ex:5,usa:["cod-alta","cpp-col"],rot:"alta en un map",gen:r=>{const d=r.de(DM),c=col(d),v=d.bv;return{op:`map<int, ${d.B}*> ${c}; en ${d.A}`,desc:`alta${d.B}(${d.bk}) crea uno y lo guarda.`,code:1,L:[
  X(`void ${d.A}::alta${d.B}(int ${d.bk}) {`,[`void alta${d.B}(int ${d.bk}) {`,`Es de la clase: ${d.A}::.`]),
  X(`  ${d.B}* ${v} = new ${d.B}(${d.bk});`,[`  ${d.B} ${v} = new ${d.B}(${d.bk});`,"new devuelve un puntero: *."],[`  ${d.B}* ${v} = ${d.B}(${d.bk});`,"Sin new, se destruye al salir de la función."]),
  X(`  ${c}[${d.bk}] = ${v};`,[`  ${c}.push_back(${v});`,"Es un map: se guarda con su clave."],[`  ${c}[${v}] = ${d.bk};`,"La clave va entre corchetes; el puntero es el valor."]),X(`}`)]}}},
 baja:{nom:"baja en/un map",ex:3,usa:["cpp-sacar","cod-del"],rot:"baja en un map",gen:r=>{const d=r.de(DM),c=col(d),v=d.bv;return{op:`map<int, ${d.B}*> ${c}; en ${d.A}`,desc:`baja${d.B}(${d.bk}) lo saca y lo destruye.`,code:1,L:[
  X(`void ${d.A}::baja${d.B}(int ${d.bk}) {`),
  X(`  ${d.B}* ${v} = ${c}[${d.bk}];`,[`  ${d.B} ${v} = ${c}[${d.bk}];`,"Se guardan punteros: *."]),
  X(`  ${c}.erase(${d.bk});`,[`  ${c}.remove(${d.bk});`,"En un map de la STL es erase."],[`  delete ${c};`,"Se borra uno, no la colección."]),
  X(`  delete ${v};`,[`  ${v} = NULL;`,"Así no se libera la memoria: delete."]),X(`}`)]}}},
 singleton:{nom:"Singleton/en C++",ex:4,usa:["cod-sing","pat-sing"],rot:"Singleton en C++",gen:r=>{const C=r.de(["Controlador","ManejadorPedidos","ManejadorAgenda","Sistema"]);return{op:`static ${C}* instance; y constructor privado en el .h`,desc:"getInstance() da siempre el mismo.",code:1,L:[
  X(`${C}* ${C}::instance = NULL;`,[`${C}* instance = NULL;`,`Es el atributo de la clase: ${C}::instance.`]),
  X(`${C}* ${C}::getInstance() {`,[`${C} ${C}::getInstance() {`,"Devuelve un puntero: *."]),
  X(`  if (instance == NULL)`,[`  if (instance != NULL)`,"Se crea solo si todavía no existe: == NULL."]),
  X(`    instance = new ${C}();`,[`    ${C}* instance = new ${C}();`,"Así se crea una variable local y la de la clase queda en NULL."]),
  X(`  return instance;`,[`  return new ${C}();`,"Cada llamada daría otro: se devuelve el mismo."]),X(`}`)]}}}};
/* --- las tres formas, para cualquier paquete --- */
const T_=l=>l.f?txt(l):l.x,M_=l=>l.f?MUT(l).concat(l.x2||[]):(l.m||[]),LAB=(l,i)=>l.f?l.n:String(i+1);
let MAL="";
const BLOQUE=(L,nota,ocultar,mal)=>L.map((m,i)=>{const n=m.f?"":`<b class="ln">${i+1}</b>`;return i===ocultar?`<div class="hueco-l">${n}${m.f?esc(m.n)+" ":""}…</div>`:`<div${i===mal?' data-mal':""}>${n}${esc(i===mal?MAL:T_(m))}</div>`}).join("")+(nota?`<div class="nt">nota: ${esc(nota)}</div>`:"");
const CORTO={};
/* PAQUETE = ORDENAR PASOS (Luca, 21/12: «las de qué está mal apuntan a sintaxis cuando el objetivo era memorizar los pasos; el mejor formato
   es el de fichas de mensajes para elegir cuáles pasos van, cuáles no, y en qué orden»). Una tarjeta por paquete, con el id «-sigue» de antes
   (así no se rompen previas ni cadenas). Cada ficha es un paso entero, sin número ni estereotipo (eso es sintaxis: lo enseñan las msj-*).
   Las fichas que no van son errores de ALGORITMO: las x2 del paquete y «el Controlador lo hace él mismo»; nunca mutaciones de sintaxis.
   Para cambiar el formato de todos los paquetes se toca solo esta función: PASO (texto de una ficha), NOVA (pasos que no van) y formas. */
/* por qué va en ese lugar: el paso usa una variable que sale de uno anterior, o la suya la usa uno posterior (nota de Luca 22/12: «¿está mal crear antes que el código?») */
const SALE=l=>l.f&&l.r?l.r.replace(/\s*:=$/,""):"",USA=l=>l.f?`${l.t} ${l.p} ${l.c}`:l.x;
const PORQUE=(L,j)=>{/* el orden de la baja no pasa por variables (nota de Luca 22/12: «no recuerdo si va primero el destroy o el remove») */
 if(L[j].o=="remove"&&L.some((l,k)=>k>j&&l.o=="destroy"))return"Primero se saca de la colección: si se destruye antes, la colección queda apuntando a algo que ya no existe.";
 if(L[j].o=="destroy"&&L.some((l,k)=>k<j&&l.o=="remove"))return"destroy va al final, cuando ya nadie lo guarda.";const v=L.slice(0,j).map((l,k)=>[k,SALE(l)]).filter(([,x])=>x&&new RegExp(`\\b${x}\\b`).test(USA(L[j]))).pop();
 if(v)return`Va después del paso ${v[0]+1}: usa ${v[1]}, que sale de ahí.`;const w=SALE(L[j])&&L.findIndex((l,k)=>k>j&&new RegExp(`\\b${SALE(L[j])}\\b`).test(USA(l)));
 return w>0?`Va antes del paso ${w+1}: ahí se usa ${SALE(L[j])}.`:`Paso ${j+1} del paquete.`};
const PASO=l=>l.f?`${l.f} → ${l.t}: ${[l.c,l.r,l.o+l.p].filter(Boolean).join(" ")}`:l.x;
const LIMPIO=t=>t.replace(/^\S+:\s+/,"").replace(/\s*«\w+»/g,"").replace(/ : /," : ").replace(/\s+/g," ").trim().replace(/ : /,": ");
const NOVA=(g,r)=>{const ok=new Set(g.L.map(PASO)),R=[];
 g.L.forEach(l=>(l.x2||[]).forEach(([t,por])=>R.push([LIMPIO(t),por])));
 g.L.forEach(l=>{if(l.f&&l.f!=":Controlador"&&!/^:Controlador/.test(l.t))R.push([`:Controlador → ${l.t}: ${[l.r,l.o+l.p].filter(Boolean).join(" ")}`,`El Controlador no ve a ${l.t}: se lo pide ${l.f}, que lo tiene.`])});
 if(!g.L.some(l=>l.f))g.L.forEach(l=>(l.m||[]).forEach(x=>R.push(x)));
 return r.mez(R.filter(([t])=>t&&!ok.has(t))).filter((x,k,A)=>A.findIndex(y=>y[0]==x[0])==k).slice(0,2)};
/* PISTA del paquete (29/12): la frase que lo distingue de sus vecinos, no la letra entera. Sin señal, la letra entera: el control de probar.py lo marca. */
const W="[\\wáéíóúñ]+",SPQ={sumar:/la suma/,filtrar:/sus [^.]+(?=\.)/,niveles:/por niveles/,delegar:new RegExp(`de un ${W} del? ${W}( ${W})?`),crear:new RegExp(`Los dos guardan sus ${W}`),
 baja:/deja de existir/,subtipo:/lo calculan distinto/,encontrar:/buscad[oa]: [\wáéíóúñ]+/,accion:/No devuelve nada/,asociado:new RegExp(`tiene un solo ${W}`),mismo:/su último código \+ 1/,
 armar:/de todos los [^.]+/,cascada:/se le pidió eliminarLinks\(\)/,existe:/si no está, no se hace nada/,singleton:/solo tiene su id/,"1b-listar":/la lista de cada uno/,"1b-ingresar":/confirma/,
 "1b-confirmar":/Si cancela/,"2b-flechas":/queda en el DCD/,"2b-crear":/queda en el DCD/,"2b-singleton":/queda en el DCD/,"3-sumar":/de todos/,"3-alta":/crea uno y lo guarda/,"3-baja":/lo saca y lo destruye/,"3-singleton":/siempre el mismo/};
const pistaPQ=(id,t)=>{const re=SPQ[id.replace(/^paq-|-sigue$/g,"")],m=re&&t.match(re);return m?m[0]:t};
/* DCD del paquete en UML: cada clase una caja con sus operaciones adentro; las flechas entre las cajas que unen. Cada elemento en su lugar,
   como casillero hasta que se pone. Un elemento es «Clase +op(…)» o «A → B *» / «A ⇢ B». */
function dcdPQ(P,cel,ok){const C=[],ops={},fl=[];const cl=n=>{if(!C.includes(n))C.push(n);return n};
 P.forEach((t,j)=>{let m;if(m=t.match(/^(\S+) (→|⇢) (\S+)( \*)?$/)){cl(m[1]);cl(m[3]);fl.push({a:m[1],b:m[3],j,p:m[2]=="⇢",mu:m[4]?"*":""})}else if(m=t.match(/^(\S+) (\+.*)$/))(ops[cl(m[1])]=ops[m[1]]||[]).push(j)});
 /* en vertical (pantalla angosta): cada clase, y abajo la flecha a la siguiente; la flecha se dibuja recién cuando se pone (antes, su casillero) */
 const caja=n=>`<span class="mc"><b>${esc(n)}</b>${(ops[n]||[]).map(j=>`<i>${cel(j)}</i>`).join("")}</span>`,
  lin=f=>ok(f.j)?`<div class="vfl${f.p?" pt":""}"><span></span><b>▼</b><em>${f.mu}</em></div>`:`<div class="vfl"><span class="fcel">${cel(f.j)}</span></div>`;
 const usadas=new Set(),col=[];C.forEach((n,i)=>{col.push(caja(n));const f=fl.find(x=>x.a==n&&x.b==C[i+1]);if(f){usadas.add(f);col.push(lin(f))}});
 const otras=fl.filter(f=>!usadas.has(f)).map(f=>`<div class="mr">${esc(f.a)} → ${esc(f.b)}: ${ok(f.j)?esc(f.p?"⇢":"→")+" "+f.mu:cel(f.j)}</div>`).join("");
 return`<div class="modelo dcdpq">${col.join("")}${otras}</div>`}
/* Lista de pasos con la forma de la respuesta de examen (Luca, 01/01: «no se parece estructuralmente a una respuesta de examen»): el
   diagrama principal, y aparte un diagrama por subclase con su encabezado («op() en :Sub»), como en P26 y Feb26. Los pasos «en :Sub · …»
   van en el bloque de su subclase, sin el prefijo. */
function listaPQ(P,g,li){const sub=j=>(P[j].match(/^en (:\S+) · /)||[])[1],S=[...new Set(P.map((_,j)=>sub(j)).filter(Boolean))],op=g.op.split("(")[0]+"()";
 const ol=J=>`<ol class="ord">${J.map(j=>`<li>${li(j)}</li>`).join("")}</ol>`;
 return ol(P.map((_,j)=>j).filter(j=>!sub(j)))+S.map(x=>`<div class="dsub"><div class="dsubh">${esc(op)} en ${esc(x)}</div>${ol(P.map((_,j)=>j).filter(j=>sub(j)==x))}</div>`).join("")}
function formas(k,q,tema,corto){const id=`paq-${tema=="2a"?"":tema+"-"}${k}-sigue`;
 patron({id,tema,tipo:"paquete",ex:q.ex,usa:q.usa,rot:q.rot+(/^paq-2b-/.test(id)?" · elegir los elementos":" · ordenar los pasos"),varia:"dominio, clases, variables y claves",bordes:false,
  sale:"Soluciones oficiales de las 7 pruebas",decide:"qué pasos van, cuáles no y en qué orden",trampas:"un paso que no va (el Controlador lo hace él mismo, el paso de otro paquete); el orden cambiado",resp:"Los pasos del paquete en orden",
  gen:r=>{const g=q.gen(r),P=g.L.map(PASO),FJ=r.mez(P.map((_,j)=>j)).slice(0,P.length>=5?2:1),fijo=j=>FJ.includes(j),/* concepto de cada paso: el paquete y qué hace el paso (find, next, remove…), para saber qué paso puntual falla (23/12) */
   H=P.map((t,j)=>[`s${j}`,`paso ${j+1}`,t,PORQUE(g.L,j),`${q.rot} · ${g.L[j].o||String(g.L[j].x||"").trim().split(/[ (]/)[0]}`]).filter((_,j)=>!fijo(j));
   /* uno o dos pasos ya colocados (dos con 5 pasos o más, por el alto), sorteados: punto de referencia, más versiones y menos alto. Con 5 pasos o más, una sola ficha que sobra (alto de pantalla) */
   return fDib([g.op,g.desc],/^paq-2b-/.test(id)?"Elegí lo que queda en el DCD (sobran algunos; el orden da igual)":"Ordená los pasos (sobran algunos)",H,NOVA(g,r).slice(0,P.length>=5?1:2),v=>{/* Luca 22/12: «que los números se vayan poniendo y se vaya armando el diagrama». Cada paso colocado muestra su número; el diagrama
     aparece entero al terminar, en lugar de la lista: armándose abajo de la lista no entraba en 844 px (90 de 150 casos) */
     const ya=j=>fijo(j)||T.fin||(T.puestas||{})["s"+j]>=1,M=g.L.filter((l,j)=>l.f&&ya(j));
     if(/^paq-2b-/.test(id))return dcdPQ(P,j=>fijo(j)||ya(j)||T.fin?esc(P[j].replace(/^\S+ /,"")):v("s"+j),j=>fijo(j)||ya(j)||T.fin);/* 2b: en UML (Luca, 30/12: «le falta UML a estas tarjetas») */
     return T.fin&&M.length==g.L.length?`<div class="paqd">${dCom(M)}</div>${g.nota?`<div class="nt">nota: ${esc(g.nota)}</div>`:""}`:listaPQ(P,g,j=>`${ya(j)&&g.L[j].n?`<b class="nu">${esc(g.L[j].n)}</b> `:""}${fijo(j)?esc(P[j].replace(/^en :\S+ · /,"")):v("s"+j)}`)/* la nota del paquete dice la respuesta: va solo al terminar (22/12) */},
    {orden:!/^paq-2b-/.test(id),libre:/^paq-2b-/.test(id),regla:may(q.rot)+(g.L.some(l=>l.f)?": el diagrama de arriba.":": "+P.join(" · ")),dato:pistaPQ(id,g.desc),lado:q.rot,fuente:"Paquete "+q.rot,codigo:!!g.code})}});
 NOMBRE[id]=`${corto}/ordenar`}
/* jerarquías para «un diagrama por subclase»: [abstracta, sub simple, sub que recorre, operación, resultado, colección, var, getter] */
const SUB=[["Empleado","Oficinista","Repartidor","calcularSueldo","sueldo","Entrega","ep","getMonto"],["Oferta","Remunerada","NoRemunerada","calcularBeneficio","b","Capacitacion","c","getCreditos"],["Tarea","Bug","Historia","contarHoras","horas","Subtarea","st","getHoras"],["Importacion","Pequena","Contenedor","calcularTasa","tasa","Pequena","pq","getValor"],["Vehiculo","Auto","Camion","calcularPeaje","peaje","Eje","ej","getCosto"],["Socio","Comun","Premium","calcularCuota","cuota","Beneficio","bf","getDescuento"],["Envio","Simple","Express","calcularCosto","costo","Bulto","bu","getPeso"],["Curso","Presencial","Virtual","calcularHoras","horas","Modulo","mo","getDuracion"],["Mision","Fumigacion","Relevamiento","calcularLitros","litros","Parcela","pa","getHectareas"]];
const C2A={subtipo:"subclases",encontrar:"encontrar",accion:"a cada uno",asociado:"asociado",mismo:"a sí mismo",armar:"armar Set",cascada:"cascada",existe:"¿existe?",sumar:"sumar",filtrar:"filtrar",niveles:"por niveles",delegar:"delegar",crear:"vincular",baja:"dar de baja",singleton:"singleton"};
window.PQ=PQ; /* lo usa cadenas.js para el dibujito de cada paquete */
Object.entries(PQ).forEach(([k,q])=>formas(k,q,"2a",C2A[k]));
[[DSS,{listar:"listar",ingresar:"loop",confirmar:"confirmar"}],[DCD,{flechas:"del mensaje",crear:"vincular",singleton:"singleton"}],[CPP,{sumar:"sumar",alta:"alta",baja:"baja",singleton:"Singleton"}]].forEach(([G,c])=>Object.entries(G).forEach(([k,q])=>{if(k!="tema")formas(k,q,G.tema,c[k])}));
/* PASOS DE EXAMEN DESPUÉS DE SUS PAQUETES: se mira qué hace cada paso y se le suma de previa el «¿qué sigue?» del paquete. */
const QUE={"2a":[[/getInstance/,"paq-singleton"],[/eliminarLink|quitar\w+\(/,"paq-cascada"],[/remove|destroy/,"paq-baja"],[/exists/,"paq-existe"],[t=>/^(\w+)\n\1:/m.test(t),"paq-mismo"],[/create|add\w*\(/,"paq-crear"],[/\d+\.\d+\.\d+\.\d+\*/,"paq-niveles"],[/set\w+\(/,"paq-accion"],[/getDT|Set\(/,"paq-armar"],[/\[(?!foreach)[^\]]+\]/,"paq-filtrar"],[/next/,"paq-sumar"],[/→ :\w+ : [^\n]*«association»/,"paq-asociado"],[/find/,"paq-delegar"]],
 "1b":[[/loop/,"paq-1b-ingresar"],[/\balt\b|onfirmar|ancelar/,"paq-1b-confirmar"],[/Set\(|eleccionar/,"paq-1b-listar"]],
 "2b":[[/singleton|getInstance/,"paq-2b-singleton"],[/⇢|punteada/,"paq-2b-crear"],[/→|\*/,"paq-2b-flechas"]],
 "3":[[/getInstance|instance/,"paq-3-singleton"],[/erase|delete/,"paq-3-baja"],[/\bnew\b/,"paq-3-alta"],[/\bfor\b/,"paq-3-sumar"]]};
PAT.filter(p=>p.tipo=="ejercicio"&&!p.serie&&QUE[p.tema]).forEach(p=>{let t="";try{const i=instancia(p,1);t=[...i.contexto,i.pregunta,i.correcta||"",...(i.huecos||[]).map(h=>h.t||""),...(i.lista||[]).filter(o=>!o.por).map(o=>o.t)].join("\n")}catch(_){return}
 const q=QUE[p.tema].find(([re])=>typeof re=="function"?re(t):re.test(t));if(q&&PID[q[1]+"-sigue"]&&!p.usa.includes(q[1]+"-sigue"))p.usa.push(q[1]+"-sigue")});
})();
