/* CADENAS: cada ejercicio es una cadena de paquetes unidos por decisiones (Luca, 19/12: «primero miro las resoluciones para ver qué
   pasos van en paquete, como un patrón; en la práctica funcionan como un solo paso. Luego me fijo qué decisiones clave conectan los pasos»).
   Una tarjeta por eslabón: se ve la letra, lo ya hecho y la decisión; se elige el paquete que sigue. Sale de las soluciones oficiales.
   Eslabón: [paquete, decisión que lleva a él, respuesta]. */
(()=>{
const PK={buscar:["buscar por clave","el Controlador tiene la colección y llega la clave","com-clave"],delegar:["buscar y delegar","lo guarda otro objeto","paq-delegar-sigue"],
 sumar:["recorrer y sumar","se suma algo de todos","paq-sumar-sigue"],filtrar:["recorrer y filtrar","solo cuentan los que cumplen algo","paq-filtrar-sigue"],
 niveles:["sumar por niveles","lo que se suma está un nivel más abajo","paq-niveles-sigue"],crear:["crear y vincular","se crea algo que otros quedan guardando","paq-crear-sigue"],
 baja:["dar de baja","se elimina un objeto","paq-baja-sigue"],cascada:["baja en cascada","al borrar hay que borrar lo que cuelga","paq-cascada-sigue"],
 singleton:["pedir al singleton","algo lo sabe solo el Controlador","paq-singleton-sigue"],subtipo:["un diagrama por subclase","cada subclase lo resuelve distinto","paq-subtipo-sigue"],
 encontrar:["encontrar sin clave","hay que dar con uno que no se guarda por ese dato","paq-encontrar-sigue"],accion:["hacer algo a cada uno","a todos se les hace algo sin devolver nada","paq-accion-sigue"],
 asociado:["dato de un asociado","el dato está en el único objeto asociado","paq-asociado-sigue"],mismo:["mensaje a sí mismo","lo sabe el mismo objeto","paq-mismo-sigue"],
 armar:["armar el Set que se devuelve","se devuelven los datos de varios","paq-armar-sigue"],existe:["¿existe? y después buscar","puede que no exista","paq-existe-sigue"]};
const EMP="¿Por dónde empieza?";
const CAD=[
["P26 · postularse","Un estudiante se postula a una oferta de una empresa. Llegan ci, rut y codOferta.",[["buscar",EMP,"El Controlador tiene estudiantes y empresas: find de los dos."],["delegar","¿Quién tiene la oferta?","La empresa: el Controlador se la pide y ella la busca."],["crear","¿Qué falta?","Crear la postulación, que guardan el estudiante y la oferta."]]],
["P26 · aceptarPostulacion","Se acepta la postulación de un estudiante a una oferta, si quedan cupos.",[["buscar",EMP,"find del estudiante y de la empresa."],["delegar","¿Quién sabe si hay cupos?","La oferta, que la tiene la empresa: se le pide a la empresa."],["filtrar","¿Cómo sabe la oferta cuántas aceptó?","Recorre sus postulaciones y cuenta las aceptadas."],["encontrar","¿Cómo da el estudiante con su postulación a esa oferta?","No la guarda por oferta: recorre y compara el código."],["asociado","¿De dónde sale el código de la oferta de cada postulación?","De su oferta, una sola: se lo pide sin find."],["subtipo","¿Cómo se calcula el beneficio?","Distinto si la oferta es remunerada o no."]]],
["Jul26 · bajaMascota","Se da de baja una mascota de un dueño, con sus reservas.",[["delegar",EMP,"La mascota la tiene el dueño: find del dueño y él la busca."],["cascada","¿Qué pasa con sus reservas?","Cada una se suelta del hospedaje y se destruye."],["baja","¿Y la mascota?","remove de la colección del dueño y destroy."]]],
["Jul26 · reservarHospedaje","Un dueño reserva para su mascota un hospedaje de un cuidador.",[["delegar",EMP,"La mascota la tiene el dueño: se la pide."],["delegar","¿Quién tiene el hospedaje?","El cuidador: se le pide reservar y él lo busca."],["subtipo","¿Cómo reserva el hospedaje?","Distinto en Hotel y en Casa."]]],
["Jul26 · Hotel.reservar","El hotel reserva si la mascota es perro y le quedan cupos ese día.",[["filtrar",EMP,"Recorre sus reservas y cuenta las de esa fecha."],["mismo","¿Cuántos cupos tiene?","Lo sabe el mismo hotel: se lo pide a sí mismo."],["crear","¿Qué hace si entra?","Crea la reserva, que guardan la mascota y el hotel."]]],
["Feb26 · iniciarMisionAplicacion","Se inicia una misión de aplicación si hay un mapeo previo terminado.",[["delegar",EMP,"La parcela la tiene el campo: find del campo y él la busca."],["niveles","¿Dónde están los mapeos?","Más abajo: parcela → robot-parcela → misiones."],["filtrar","¿Sirve cualquier misión?","Solo los mapeos finalizados antes de f."],["encontrar","¿Cómo da la parcela con su robot-parcela?","No la guarda por robot: recorre y compara el id."],["crear","¿Qué falta?","Crear la aplicación y agregarla a las misiones."],["singleton","¿De dónde sale el id de la misión?","Solo lo da el Controlador: getInstance()."]]],
["Feb26 · calcularHerbicidaTotal","Total de herbicida aplicado en un campo entre dos fechas.",[["delegar",EMP,"find del campo y se le pide el total."],["niveles","¿El total está en un nivel o en varios?","En varios: parcela → robot-parcela → misiones."],["filtrar","¿Suman todas las misiones?","Solo las aplicaciones dentro del rango."]]],
["P25 · listarTareasDeEtapaProyecto","Se listan los códigos de las tareas de una etapa de un proyecto.",[["delegar",EMP,"La etapa la tiene el proyecto: find del proyecto y él la busca."],["armar","¿Qué devuelve?","Los códigos de todas sus tareas: recorre y arma el Set."],["subtipo","¿Todas las tareas dan su código igual?","No: una Historia junta los de sus subtareas."]]],
["P25 · altaEsfuerzo","Se registra el esfuerzo de un usuario en una tarea de una etapa.",[["delegar",EMP,"La etapa y el usuario los tiene el proyecto: los busca él."],["delegar","¿Quién tiene la tarea?","La etapa: se le pide y la busca."],["crear","¿Qué falta?","Crear el trabajo, que guardan la tarea y el usuario."]]],
["Feb25 · genPaq","Se genera un paquete y se asigna al primer repartidor con capacidad.",[["buscar",EMP,"find del cliente."],["crear","¿Qué se crea?","El paquete, con su cliente."],["singleton","¿Quién tiene los productos?","El Controlador: el paquete lo consigue con getInstance()."],["filtrar","¿A qué empleados se les asigna?","Recorre todos: solo los repartidores con capacidad."],["subtipo","¿Cómo sabe si es repartidor?","esRepartidor() lo responde cada subclase."],["crear","¿Qué hace con el repartidor elegido?","Crea la entrega y la agrega."]]],
["Feb25 · Repartidor.calcularSueldo","Sueldo de un empleado en un rango de fechas.",[["buscar",EMP,"find del empleado."],["subtipo","¿Se calcula igual para todos?","No: un diagrama por subclase."],["filtrar","¿Qué entregas cuentan?","Solo las del rango de fechas."],["asociado","¿De dónde sale la fecha de cada entrega?","De su paquete, uno solo: se lo pide."]]],
["Jul25 · calcImpoAduana","Se marca el arribo de un barco y se suma lo que paga en un destino.",[["delegar",EMP,"find del barco y se le pide el total."],["filtrar","¿Cuentan todos los manifiestos?","Solo los de ese destino."],["niveles","¿Dónde están las tasas?","En las importaciones de cada manifiesto: un nivel más."],["accion","¿Qué más se hace con cada importación?","Se le marca el arribo, sin devolver nada."],["subtipo","¿La tasa se calcula igual?","No: Pequeña y Contenedor lo hacen distinto."]]],
["Jul25 · planificarInspeccion","Se planifica una inspección de una importación de un barco.",[["delegar",EMP,"find del barco y se le pide generar la inspección."],["encontrar","¿En qué manifiesto está la importación?","No se sabe: recorre y pregunta; termina al encontrarla."],["existe","¿Y si ese manifiesto no la tiene?","Primero exists; después find."],["crear","¿Qué se crea?","La inspección, que guardan la importación y el despachante."],["singleton","¿De dónde salen el id y el despachante?","Del Controlador: getInstance()."]]],
["Dic25 · calcularCostoTotalMultasLector","Suma de las multas de un lector en una biblioteca.",[["delegar",EMP,"El lector lo tiene la biblioteca: find y ella lo busca."],["filtrar","¿Qué reservas suman?","Solo las que tienen multa."],["asociado","¿De dónde sale el costo?","De la multa de cada reserva, una sola."]]],
["Dic25 · altaRevista","Se agrega una revista a una biblioteca, con un código nuevo.",[["delegar",EMP,"find de la biblioteca y se le pide agregarla."],["mismo","¿De dónde sale el código?","Lo lleva la biblioteca: se lo pide a sí misma."],["crear","¿Qué falta?","Crear la revista y agregarla."]]]];
const TODOS=Object.keys(PK);
CAD.forEach(([g,meta,E])=>{const[ex,op]=g.split(" · "),base=(ex+"-2a-"+op).toLowerCase().replace(/[^a-z0-9-]/g,""),id=k=>`cad-${base}-${k+1}`;
 E.forEach(([pk,q,resp],k)=>patron({id:id(k),tema:"2a",tipo:"ejercicio",rot:`${ex} · ${op} · cadena`,ex:0,usa:[PK[pk][2]].concat(k?[id(k-1)]:[]).filter((u,i,a)=>a.indexOf(u)==i&&PID[u]),
  trampas:"otro paquete que no responde esa decisión",resp:PK[pk][0],sale:g+" · solución oficial",decide:q,
  gen:r=>{const hecho=E.slice(0,k).map(x=>PK[x[0]][0]),otros=r.mez(TODOS.filter(x=>x!=pk&&PK[x][0]!=PK[pk][0])).slice(0,3);
   return Object.assign(mo([meta].concat(k?[`Hecho: ${hecho.join(" → ")}`]:[]).concat([q]),"¿Qué paquete sigue?",PK[pk][0],[[PK[pk][0],""],...otros.map(x=>[PK[x][0],`«${PK[x][0]}» es para cuando ${PK[x][1]}.`])],
    {regla:`${resp} → ${PK[pk][0]}. Cadena: ${E.map(x=>PK[x[0]][0]).join(" → ")}.`,dato:q,lado:pk,fuente:g}),{fijo:false})}}));
 /* el primer mensaje del ejercicio sale después de la cadena entera */
 const p1=PID[`${base}-t1-1`];if(p1&&!p1.usa.includes(id(E.length-1)))p1.usa.push(id(E.length-1))});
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
   así la respuesta cambia en cada aparición. Reemplaza a las cadenas por ejercicio (retirados.js). */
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
const FAM={buscar:["conseguir un objeto",["buscar","delegar","encontrar","existe","singleton","asociado","mismo"],["com-clave","paq-delegar-sigue"]],
 recorrer:["calcular o revisar sobre varios",["sumar","filtrar","niveles","accion","armar","subtipo"],["paq-sumar-sigue","paq-filtrar-sigue"]],
 cambiar:["crear o borrar",["crear","baja","cascada","existe","mismo"],["paq-crear-sigue","paq-baja-sigue"]]};
Object.entries(FAM).forEach(([f,[nom,K,pre]])=>patron({id:`alg-${f}`,tema:"2a",tipo:"camino",rot:`elegir el algoritmo: ${nom}`,ex:4,usa:pre.filter(u=>PID[u]),
 trampas:"el paquete vecino de la misma familia",resp:"la necesidad de la letra elige el paquete",sale:"soluciones oficiales P25–Jul26",decide:"qué hay que conseguir y quién lo guarda",bordes:true,
 gen:r=>{const d=r.de(DM.filter(x=>x.vt)),k=r.de(K),x=DE(NEC[k](d)),ops=[k].concat(r.mez(K.filter(y=>y!=k&&PK[y][0]!=PK[k][0])).slice(0,3));
  const ord=ops.sort((a,b)=>K.indexOf(a)-K.indexOf(b));
  return Object.assign(mo([x],"¿Qué algoritmo?",PK[k][0],ord.map(y=>[PK[y][0],`«${PK[y][0]}» es para cuando ${PK[y][1]}.`]),
   {regla:`${PK[k][1][0].toUpperCase()+PK[k][1].slice(1)} → ${PK[k][0]}.`,dato:pistaALG(k,x),lado:k,fuente:"soluciones oficiales"}),{fijo:true})}}));
})();
