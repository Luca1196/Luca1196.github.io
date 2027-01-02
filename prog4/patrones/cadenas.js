/* ELEGIR EL PAQUETE (alg-…): la letra dice qué hace falta y se elige el algoritmo. PK: [nombre, cuándo va]. Las cadenas por ejercicio que había acá
   se borraron: cada ejercicio de comunicación ya se resuelve entero. */
(()=>{
const PK={buscar:["buscar por clave","el Controlador tiene la colección y llega la clave"],delegar:["buscar y delegar","lo guarda otro objeto"],
 sumar:["recorrer y sumar","se suma algo de todos"],filtrar:["recorrer y filtrar","solo cuentan los que cumplen algo"],
 niveles:["sumar por niveles","lo que se suma está un nivel más abajo"],crear:["crear y vincular","se crea algo que otros quedan guardando"],
 baja:["dar de baja","se elimina un objeto"],cascada:["baja en cascada","al borrar hay que borrar lo que cuelga"],
 singleton:["pedir al singleton","algo lo sabe solo el Controlador"],subtipo:["un diagrama por subclase","cada subclase lo resuelve distinto"],
 encontrar:["encontrar sin clave","hay que dar con uno que no se guarda por ese dato"],accion:["hacer algo a cada uno","a todos se les hace algo sin devolver nada"],
 asociado:["dato de un asociado","el dato está en el único objeto asociado"],mismo:["mensaje a sí mismo","lo sabe el mismo objeto"],
 armar:["armar el Set que se devuelve","se devuelven los datos de varios"],existe:["¿existe? y después buscar","puede que no exista"]};
/* DIBUJITO DE CADA PAQUETE en las opciones de «¿qué paquete sigue?» (nota de Luca, 23/12: «esos dibujos en las opciones los quiero para
   elegir el patrón en comunicación», como los de las tarjetas del DCD). Se arma una vez, con un dominio fijo y las clases cambiadas por
   letras (A, B…): una cajita por mensaje, con a quién va y qué le pide. Lo muestra miniDib cuando la opción es el nombre de un paquete. */
window.PICTO=(()=>{const P={};Object.entries(PK).forEach(([k,[nom]])=>{if(!PQ[k]||P[nom])return;let g;try{g=PQ[k].gen(azar(7))}catch(e){return}
 const L={},le=c=>c=="Controlador"?"Ctrl":L[c]||(L[c]="ABCDEFG"[Object.keys(L).length]),dst=t=>{const m=t.match(/:(\w+)( \*)?/);return!m?t:m[2]?`:${le(m[1])} *`:m[1]=="Controlador"?":Ctrl":le(m[1]).toLowerCase()};
 const M=g.L.filter(l=>l.f).slice(0,5);if(M.length)P[nom]=`<span class="pgs">${M.map(l=>`<span class="pg">${esc(dst(l.t))}<i>${esc(l.o)}</i></span>`).join("<b>›</b>")}</span>`});return P})();

/* ELEGIR EL ALGORITMO (nota de Luca, 24/12, en una cadena: «yo quería tarjetas que dijeran tengo que buscar tal cosa, y ahí elijo el
   algoritmo para buscar o checkear condiciones o sumar variables o lo que sea»). La letra dice QUÉ hay que conseguir, con el modelo a la
   vista; nunca cómo. Y dice desde dónde se arranca: si el paquete empieza con el objeto ya encontrado, la letra lo dice («Ya encontraste…»;
   nota de Luca, 26/12: «¿pero no hay que buscarlo primero?»). Se elige el paquete. Patrón generado: dominio al azar (no importa) y necesidad al azar dentro de la familia (decide),
   así la respuesta cambia en cada aparición. */
const G=d=>d.lb.startsWith("la ")?"a":"o",MAY=t=>t[0].toUpperCase()+t.slice(1),DE=t=>t.replace(/\bde el /g,"del ");
const NEC={
 buscar:d=>`Tenés que conseguir ${d.la} con ${d.ak} = x, que llega como parámetro.`,
 delegar:d=>`Tenés que conseguir ${d.lb} con ${d.bk} = y ${d.da} con ${d.ak} = x.`,
 encontrar:d=>`Tenés que conseguir, ${d.da}, ${d.ub} con ${d.fl.toLowerCase()} = ${d.val}. Con uno alcanza; no se guardan por ese dato.`,
 existe:d=>`Ya encontraste ${d.la}. Si tiene ${d.ub} con ${d.bk} = y, hay que trabajar con es${G(d)=="a"?"a":"e"}. Si no l${G(d)} tiene, no se hace nada.`,
 singleton:d=>`Estás en ${d.ub}, que necesita ${d.la} con ${d.ak} = x. ${d.lb[0].toUpperCase()+d.lb.slice(1)} solo conoce ese ${d.ak}.`,
 asociado:d=>`Estás en ${d.ub}. Hace falta un dato ${d.da} al que pertenece, que es uno solo.`,
 mismo:d=>`Ya encontraste ${d.la}, y necesita el próximo ${d.bk} para ${d.ub} nuev${G(d)}. El último que dio lo guarda ${d.la.startsWith('la ')?'ella':'él'}.`,
 sumar:d=>`Tenés que devolver el total de ${d.ld} de tod${G(d)}s l${G(d)}s ${d.pb} ${d.da}.`,
 filtrar:d=>`Tenés que devolver el total de ${d.ld} ${d.da}, pero solo de sus ${d.pb} ${d.vt}.`,
 niveles:d=>`Tenés que devolver el total ${d.da}, pero ${d.ld} no lo tiene cada un${G(d)} de sus ${d.pb}: está en las piezas de cada un${G(d)}.`,
 accion:d=>`A tod${G(d)}s l${G(d)}s ${d.pb} ${d.da} hay que registrarles una fecha. No se devuelve nada.`,
 armar:d=>`Tenés que devolver ${d.bk} y ${d.ld} de cada un${G(d)} de l${G(d)}s ${d.pb} ${d.da}.`,
 subtipo:d=>`${d.lb[0].toUpperCase()+d.lb.slice(1)} puede ser de dos subclases, y cada una calcula ${d.ld} a su manera.`,
 crear:d=>`Ya encontraste ${d.la}. Tenés que registrar ${d.ub} nuev${G(d)} en ${d.la}, que quede guardado.`,
 baja:d=>`${d.lb[0].toUpperCase()+d.lb.slice(1)} con ${d.bk} = y ${d.da} deja de existir. No tiene nada colgado.`,
 cascada:d=>`Ya encontraste ${d.la} con ${d.ak} = x. Deja de existir, y con es${d.la.startsWith('la ')?'a':'e'} tod${G(d)}s sus ${d.pb}.`};
/* PISTA de la necesidad (29/12): la parte que elige el algoritmo. Sin señal, la letra entera: lo marca el control. */
const SALG={buscar:/que llega como parámetro/,delegar:/con [\wáéíóúñ]+ = y/,encontrar:/no se guardan por ese dato/,existe:/Si no l[oa] tiene/,singleton:/solo conoce ese [\wáéíóúñ]+/,
 asociado:/que es uno solo/,mismo:/lo guarda (él|ella)/,sumar:/de tod[oa]s l[oa]s/,filtrar:/pero solo de sus [^.]+/,niveles:/está en las piezas/,accion:/No se devuelve nada/,
 armar:/de cada un[oa]/,subtipo:/a su manera/,crear:/registrar/,baja:/No tiene nada colgado/,cascada:/tod[oa]s sus [\wáéíóúñ]+/};
const pistaALG=(k,t)=>{const m=SALG[k]&&t.match(SALG[k]);return m?m[0]:t};
const FAM={buscar:["conseguir un objeto",["buscar","delegar","encontrar","existe","singleton","asociado","mismo"],["paq-delegar-sigue"]],
 recorrer:["calcular o revisar sobre varios",["sumar","filtrar","niveles","accion","armar","subtipo"],["paq-sumar-sigue","paq-filtrar-sigue"]],
 cambiar:["crear o borrar",["crear","baja","cascada","existe","mismo"],["paq-crear-sigue","paq-baja-sigue"]]};
Object.entries(FAM).forEach(([f,[nom,K,pre]])=>patron({id:`alg-${f}`,tema:"2a",tipo:"camino",rot:`elegir el algoritmo: ${nom}`,ex:4,usa:pre.filter(u=>PID[u]),
 trampas:"el paquete vecino de la misma familia",resp:"la necesidad de la letra elige el paquete",sale:"soluciones oficiales P25–Jul26",decide:"qué hay que conseguir y quién lo guarda",bordes:true,
 gen:r=>{const d=r.de(DM.filter(x=>x.vt)),k=r.de(K),x=DE(NEC[k](d)),ops=[k].concat(r.mez(K.filter(y=>y!=k&&PK[y][0]!=PK[k][0])).slice(0,3));
  const ord=ops.sort((a,b)=>K.indexOf(a)-K.indexOf(b));
  return Object.assign(mo([x],"¿Qué algoritmo?",PK[k][0],ord.map(y=>[PK[y][0],`«${PK[y][0]}» es para cuando ${PK[y][1]}.`]),
   {regla:`${PK[k][1][0].toUpperCase()+PK[k][1].slice(1)} → ${PK[k][0]}.`,dato:pistaALG(k,x),lado:k,fuente:"soluciones oficiales"}),{fijo:true})}}));
})();
