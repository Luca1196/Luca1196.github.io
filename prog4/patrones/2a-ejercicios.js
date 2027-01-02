/* 2a · EJERCICIOS DE COMUNICACIÓN COMPLETOS: las 14 operaciones de las 7 pruebas, de principio a fin (Luca, 02/01/2027: «que se resuelva un
   ejercicio de principio a fin sin saltearnos ninguna decisión ni sintaxis»). Reemplaza a 2a-examenes.js, donde faltaban mensajes de la
   solución oficial (aceptarPostulacion empezaba en el 3, genPaq no tenía tieneCapacidad por dentro) y los diagramas de las subclases.
   Mensaje: nº|quién manda|quién recibe|visibilidad|operación|parámetros|variable|condición|necesidad|dato para los parámetros
   - necesidad: qué hace falta, NUNCA quién lo hace; la pista entre ‹ ›. Si servían dos diseños, dice cuál eligió la oficial.
   - Numeración: el hijo de 2.2* es 2.2.1* (Dic25, Feb26 y Jul26). Donde la oficial no escribe la visibilidad (Feb25, Dic25), va según la regla.
   dib: diagramas aparte (uno por subclase u operación), con q = quién ejecuta. x: decisiones propias de un mensaje {nº: [idea…]}.
   Falta Casa.reservar de Jul26: no está en el material guardado. */
const EJ2A=[];
{const X=(c,x,q,ops,R)=>({c,x,q,ops,R}),E=(ex,op,o)=>EJ2A.push(Object.assign({ex,op},o));
const SUB=(op,a,b)=>X("un diagrama por subclase",[`${op} da distinto ‹según la subclase›: ${a} y ${b}.`],"¿Cómo se dibuja?",[["Un diagrama aparte por subclase"],["Un mensaje con [condición] por tipo","No se pregunta el tipo: cada subclase lo resuelve a su manera."],["Una operación distinta en el que pide","El que pide no sabe de qué subclase es."]],"Si cambia según la subclase, la operación es una sola y cada subclase tiene su propio diagrama.");
E("Dic25","altaRevista",{dib:[{L:`1|:Controlador|:Biblioteca *|A|find|(nombreBiblio)|b||Hace falta ‹la biblioteca de nombre nombreBiblio›.
2|:Controlador|b:Biblioteca|L|agregarRevista|(issn, autores, editorial)|||Ya está la biblioteca. Falta ‹dar de alta la revista en ella›.|La revista se crea con issn, autores y editorial.
2.1|b|b:Biblioteca|L|getCodigoIncr|()|cod||La revista necesita un código ‹incremental dentro de la biblioteca›.
2.2|b|r:Revista|L|create|(cod, issn, autores, editorial)|r||Ya está el código. Tiene que ‹nacer la revista›.|La revista guarda su código, issn, autores y editorial.
2.3|b|:Revista *|A|add|(r)|||La revista tiene que quedar ‹guardada en la biblioteca›.`}]});
E("P25","listarTareasDeEtapaProyecto",{dib:[{L:`1|:Controlador|:Proyecto *|A|find|(codigoProy)|p||Hace falta ‹el proyecto de código codigoProy›.
2|:Controlador|p:Proyecto|L|listarTareasEtapa|(idEtapa)|codigos||Ya está el proyecto. Faltan ‹los códigos de las tareas de una de sus etapas›.
2.1|p|:Etapa *|A|find|(idEtapa)|e||Para contestar hace falta ‹la etapa de id idEtapa›.
2.2|p|e:Etapa|L|listarTareas|()|codigos||Ya está la etapa. Faltan ‹los códigos de sus tareas›.
2.2.1*|e|:Tarea *|A|next|()|t|[foreach]|Hacen falta los códigos de ‹todas sus tareas›.
2.2.2*|e|t:Tarea|L|getCodigos|()|cods||‹De cada tarea› hacen falta sus códigos: una historia da también los de las que la componen.`},
{tit:"getCodigos() en :Historia",q:":Historia",L:`1*|:Historia|:Tarea *|A|next|()|t|[foreach]|La historia da su código y los de ‹todas las tareas que la componen›.
2*|:Historia|t:Tarea|L|getCodigo|()|cod||‹De cada una› hace falta su código.`,
x:{"1*":[SUB("getCodigos()","Bug y Funcionalidad","Historia"),X("retorno",["Un Bug ‹no se compone de otras tareas›."],"¿Qué hace getCodigos() en Bug?",[["Retorna su código, sin mensajes"],["Recorre sus tareas con next","No tiene tareas: eso es de Historia."],["Se lo pide a la etapa","El código es un atributo suyo."]],"En Bug y en Funcionalidad alcanza con una nota: retorna su código.")]}}]});
E("Jul26","bajaMascota",{dib:[{L:`1|:Controlador|:Usuario *|A|find|(nickname)|u||Hace falta ‹el dueño de nickname dado›.
2|:Controlador|u:Dueño|L|bajaMascota|(nombreMascota)|||Ya está el dueño. Hay que ‹dar de baja una mascota suya›.
2.1|u|:Mascota *|A|find|(nombreMascota)|m||Para darla de baja hace falta ‹la mascota de nombre nombreMascota›.
2.2|u|m:Mascota|L|eliminarReservas|()|||Ya está la mascota. Antes de borrarla, hay que ‹eliminar sus reservas›.
2.2.1*|m|:Reserva *|A|next|()|r|[foreach]|Hay que eliminar ‹todas sus reservas›.
2.2.2*|m|r:Reserva|L|eliminarLink|()|||‹Cada reserva› tiene que soltar su link con el hospedaje.
2.2.2.1*|r|:Hospedaje|A|eliminarReserva|(r)|||El hospedaje también la guarda: ‹tiene que dejar de guardarla›.|El hospedaje no sabe cuál de sus reservas le habla.
2.2.2.1.1*|:Hospedaje|:Reserva *|A|remove|(r)|||La reserva tiene que ‹dejar de figurar entre las del hospedaje›.
2.2.3*|m|r:Reserva|L|destroy|()|||La reserva ya se soltó. La letra pide ‹eliminar la instancia›.
2.3|u|:Mascota *|A|remove|(m)|||Ya no quedan reservas. La mascota tiene que ‹dejar de figurar entre las del dueño›.
2.4|u|m:Mascota|L|destroy|()|||Ya nadie guarda a la mascota. La letra pide ‹eliminar la instancia›.`,
x:{"2.2":[X("qué más se borra",["Mascota * — * Hospedaje, con ‹clase de asociación Reserva›."],"¿Qué más se elimina junto con la mascota?",[["Sus reservas"],["Sus hospedajes","Siguen existiendo: solo pierden el link."],["A su dueño","Sigue existiendo: solo pierde el link."]],"Una reserva no existe sin su mascota: se elimina con ella.")]}}]});
E("P26","postularse",{dib:[{L:`1|:Controlador|:Estudiante *|A|find|(ci)|est||Hace falta ‹el estudiante de cédula ci›.
2|:Controlador|:Empresa *|A|find|(rut)|emp||Hace falta ‹la empresa de RUT rut›.
3|:Controlador|emp:Empresa|L|obtenerOferta|(codOferta)|opc||Hace falta la oferta de código codOferta, ‹publicada por esa empresa›.
3.1|emp|:OfertaPasantia *|A|find|(codOferta)|op||Para devolverla, hay que ‹encontrarla por su código›.
4|:Controlador|est:Estudiante|L|generarPostulacion|(opc)|||Falta generar la postulación. Servían los dos; la oficial ‹se lo encarga al estudiante›.|El estudiante todavía no sabe a qué oferta se postula.
4.1|est|p:Postulacion|L|create|(est, opc)|p||Tiene que ‹nacer la postulación›, con sus dos links.|La postulación guarda el link a su estudiante y a su oferta.
4.2|est|opc:OfertaPasantia|P|agregarPostulacion|(p)|||La postulación tiene que quedar también ‹del lado de la oferta›.
4.2.1|opc|:Postulacion *|A|add|(p)|||La postulación ya llegó hasta la oferta. ‹Falta guardarla›.
4.3|est|:Postulacion *|A|add|(p)|||Ya la guarda la oferta. Falta ‹del lado del estudiante›.`}]});
E("Dic25","calcularCostoTotalMultasLector",{dib:[{L:`1|:Controlador|:Biblioteca *|A|find|(nombreBiblio)|b||Hace falta ‹la biblioteca de nombre nombreBiblio›.
2|:Controlador|b:Biblioteca|L|calcularCostoMulta|(cedula)|total||Ya está la biblioteca. Falta ‹el total de las multas de uno de sus lectores›.
2.1|b|:Lector *|A|find|(cedula)|lec||Para contestar hace falta ‹el lector de cédula cedula›.
2.2|b|lec:Lector|L|calcularCostoMulta|()|total||Ya está el lector. Falta ‹el total de sus multas›.
2.2.1*|lec|:Reserva *|A|next|()|r|[foreach]|Las multas salen de ‹todas sus reservas›.
2.2.2*|lec|r:Reserva|L|tieneMulta|()|multa||‹De cada reserva› hace falta saber si tiene multa.
2.2.3*|lec|r:Reserva|L|getCostoMulta|()|costo|[multa]|‹Solo si tiene multa›, hace falta su costo.
2.2.3.1*|r|:Multa|A|getCosto|()|costo||El costo ‹lo sabe su multa›.`,
x:{"2.2.3.1*":[X("retorno",["La letra: el costo de una multa es ‹costoBase * diasAtraso›."],"¿Qué nota lleva getCosto()?",[["Retorna costoBase * diasAtraso"],["Retorna costoBase","Falta multiplicar por los días de atraso."],["Retorna la suma de las multas","La suma la hace el lector, que las recorre."]],"Cada uno calcula con sus datos; el lector suma.")]}}]});
E("P26","aceptarPostulacion",{dib:[{L:`1|:Controlador|:Estudiante *|A|find|(ci)|est||Hace falta ‹el estudiante de cédula ci›.
2|:Controlador|:Empresa *|A|find|(rut)|emp||Hace falta ‹la empresa de RUT rut›.
3|:Controlador|emp:Empresa|L|cuposDisponibles|(codOferta)|cd||Antes de aceptar hay que saber si ‹quedan cupos en una oferta de esa empresa›.
3.1|emp|:OfertaPasantia *|A|find|(codOferta)|opc||Para contestar hace falta ‹la oferta de código codOferta›.
3.2|emp|opc:OfertaPasantia|L|hayCupos|()|hay||Ya está la oferta. Falta saber ‹si tiene cupos›.
3.2.1*|opc|:Postulacion *|A|next|()|p|[foreach]|Hay que contar las aceptadas entre ‹todas sus postulaciones›.
3.2.2*|opc|p:Postulacion|L|getEstado|()|e||‹De cada postulación› hace falta su estado.
4|:Controlador|est:Estudiante|L|aceptarPostulacion|(codOferta)||[cd]|‹Solo si cd› (quedan cupos): hay que aceptar la postulación de ese estudiante.|El estudiante puede tener muchas postulaciones.
4.1*|est|:Postulacion *|A|next|()|pe|[foreach]|Hay que dar con la de esa oferta, y ‹no la guarda por código de oferta›.
4.2*|est|pe:Postulacion|L|getOfertaPasantiaCodigo|()|cod||‹De cada postulación› hace falta el código de su oferta.
4.2.1*|pe|:OfertaPasantia|A|getCodigo|()|cod||El código ‹lo sabe su oferta›.
4.3*|est|pe:Postulacion|L|aceptarPostulacion|()||[cod == codOferta]|‹Solo si cod es codOferta›: esa postulación se acepta.
4.3.1*|pe|:OfertaPasantia|A|calcularBeneficio|()|b||Al aceptarla se guarda el beneficio, que ‹depende de su oferta›.`,
x:{"3.2.2*":[X("retorno",["Hay cupos si las aceptadas son ‹menos que los cupos›."],"¿Qué retorna hayCupos()?",[["Aceptadas < cupos"],["El estado de la última","Hay que contar todas las que están aceptadas."],["Los cupos","cupos es el máximo: hay que compararlo con las aceptadas."]],"La oferta cuenta las de estado aceptada y compara con sus cupos.")]}},
{tit:"calcularBeneficio() en :NoRemunerada",q:":NoRemunerada",L:`1*|:NoRemunerada|:Capacitacion *|A|next|()|c|[foreach]|El beneficio es la suma de los créditos de ‹todas sus capacitaciones›.
2*|:NoRemunerada|c:Capacitacion|L|getCreditos|()|cre||‹De cada capacitación› hacen falta los créditos.`,
x:{"1*":[SUB("calcularBeneficio()","Remunerada","NoRemunerada"),X("retorno",["Remunerada: el beneficio es ‹el monto de la oferta›."],"¿Qué hace calcularBeneficio() en Remunerada?",[["Retorna monto, sin mensajes"],["Recorre sus capacitaciones","Las capacitaciones son de NoRemunerada."],["Se lo pide a la empresa","monto es un atributo de Remunerada."]],"En Remunerada alcanza con una nota: retorna monto.")]}}]});
E("Jul26","reservarHospedaje",{dib:[{L:`1|:Controlador|:Usuario *|A|find|(nicknameD)|d||Hace falta ‹el dueño de nickname nicknameD›.
2|:Controlador|d:Dueño|L|getMascota|(nombreMascota)|m||Ya está el dueño. Hace falta ‹una mascota suya›.
2.1|d|:Mascota *|A|find|(nombreMascota)|m||Para devolverla, hay que ‹encontrarla por su nombre›.
3|:Controlador|:Usuario *|A|find|(nicknameC)|cu||Ya está la mascota. Hace falta ‹el cuidador de nickname nicknameC›.
4|:Controlador|cu:Cuidador|L|reservar|(codigo, m, fecha)|||Ya está el cuidador. Hay que ‹reservar uno de sus hospedajes› para la mascota.|Hay que decirle cuál hospedaje, para qué mascota y cuándo.
4.1|cu|:Hospedaje *|A|find|(codigo)|h||Para reservar hace falta ‹el hospedaje de código codigo›.
4.2|cu|h:Hospedaje|L|reservar|(m, fecha)|exito||Ya está el hospedaje. ‹Él decide si puede reservar›.|Al hospedaje le falta saber qué mascota y qué día.`},
{tit:"reservar(m, fecha) en h:Hotel",q:"h",qc:"Hotel",par:"m",pc:"Mascota",L:`1|h|m:Mascota|P|getTipo|()|tipo||Un hotel solo recibe perros: hace falta ‹el tipo de la mascota›.
2*|h|:Reserva *|A|next|()|r|[tipo=Perro][foreach]|‹Si es perro›, hay que contar entre ‹todas› sus reservas las de ese día.
3*|h|r:Reserva|L|getFecha|()|f|[tipo=Perro]|‹Si es perro›, de cada reserva hace falta la fecha.
4|h|h:Hotel|L|getCupos|()|cupos||Para comparar hacen falta ‹los cupos del mismo hotel›.
5|h|nueva:Reserva|L|create|(m, fecha)|nueva|[tipo=Perro && cupos>ocupadas]|‹Si es perro y quedan cupos›, tiene que nacer la reserva.|La reserva guarda su mascota y su fecha.
5.1|nueva|m:Mascota|P|nuevaReserva|(nueva)|||Se está creando la reserva nueva: tiene que quedar ‹del lado de la mascota›.
5.1.1|m|:Reserva *|A|add|(nueva)|||La reserva ya llegó hasta la mascota. ‹Falta guardarla›.
6|h|:Reserva *|A|add|(nueva)||[tipo=Perro]|‹Si es perro›, la reserva tiene que quedar también del lado del hotel.`,
x:{"1":[SUB("reservar()","Hotel","Casa")],"3*":[X("retorno",["‹ocupadas› son las reservas de ese día."],"¿De dónde sale ocupadas?",[["Se cuentan las r con f igual a fecha"],["Es un atributo del hotel","El hotel guarda cupos, no las ocupadas de cada día."],["La devuelve getCupos()","Eso devuelve el máximo, no lo ocupado."]],"Se recorre y se cuenta: +1 por cada reserva con f = fecha.")]}}]});
E("P25","altaEsfuerzo",{dib:[{L:`1|:Controlador|:Proyecto *|A|find|(codigoProy)|p||Hace falta ‹el proyecto de código codigoProy›.
2|:Controlador|p:Proyecto|L|altaEsfuerzo|(idEtapa, codTarea, emailUsuario, esfuerzo)|||Ya está el proyecto. Hay que ‹registrar el esfuerzo en una tarea suya›.|Falta decirle la etapa, la tarea, el usuario y el esfuerzo.
2.1|p|:Etapa *|A|find|(idEtapa)|e||Hace falta ‹la etapa de id idEtapa›.
2.2|p|:Usuario *|A|find|(emailUsuario)|u||Hace falta ‹el usuario de email emailUsuario›, uno de los asignados al proyecto.
2.3|p|e:Etapa|L|altaEsfuerzoTarea|(codTarea, u, esfuerzo)|||Ya están la etapa y el usuario. La tarea ‹es de esa etapa›.|Falta decirle la tarea, quién trabajó y cuánto.
2.3.1|e|:Tarea *|A|find|(codTarea)|t||Hace falta ‹la tarea de código codTarea›.
2.3.2|e|t:Tarea|L|altaTrabajo|(u, esfuerzo)|||Ya está la tarea. Falta ‹registrar el trabajo en ella›.|Falta decirle quién trabajó y cuánto.
2.3.2.1|t|tr:Trabajo|L|create|(u, esfuerzo)|tr||Tiene que ‹nacer el trabajo›.|El trabajo guarda su usuario y el esfuerzo.
2.3.2.2|t|:Trabajo *|A|add|(tr)|||El trabajo tiene que quedar ‹del lado de la tarea›.
2.3.2.3|t|u:Usuario|P|agregarTrabajo|(tr)|||El trabajo tiene que quedar también ‹del lado del usuario›.
2.3.2.3.1|u|:Trabajo *|A|add|(tr)|||El trabajo ya llegó hasta el usuario. ‹Falta guardarlo›.`}]});
E("Feb26","calcularHerbicidaTotal",{dib:[{L:`1|:Controlador|:Campo *|A|find|(idC)|c||Hace falta ‹el campo de id idC›.
2|:Controlador|c:Campo|L|calcularTotalHerbicida|(fInicio, fFin)|totalC||Ya está el campo. Falta ‹su total de herbicida› entre las dos fechas.|No todas las fechas cuentan.
2.1*|c|:Parcela *|A|next|()|par|[foreach]|El total del campo sale de ‹todas sus parcelas›.
2.2*|c|par:Parcela|L|calcularTotalHerbicida|(fInicio, fFin)|totalParcela||‹De cada parcela› hace falta su total entre las dos fechas.|No todas las fechas cuentan.
2.2.1*|par|:RobotParcela *|A|next|()|rp|[foreach]|El total de la parcela sale de ‹todos sus robots›.
2.2.2*|par|rp:RobotParcela|L|calcularTotalHerbicida|(fInicio, fFin)|totalRobot||‹De cada robot› hace falta su total en esa parcela, entre las dos fechas.|No todas las fechas cuentan.
2.2.2.1*|rp|:Mision *|A|next|()|ah|[foreach]|El total del robot sale de ‹todas sus misiones›.
2.2.2.2*|rp|ah:AplicacionHerbicida|L|getFecha|()|f|[ah es AplicacionHerbicida]|‹Solo si ah es AplicacionHerbicida›, hace falta su fecha.
2.2.2.3*|rp|ah:AplicacionHerbicida|L|getHerbicidaAplicado|()|cant|[fInicio <= f && f <= fFin]|‹Solo si f está entre fInicio y fFin›, hacen falta los litros.`,
x:{"2.2.2.3*":[X("retorno",["Hay tres niveles: ‹campo, parcela y robot›."],"¿Quién suma?",[["Cada nivel suma lo suyo y lo devuelve"],["El campo suma todo","El campo no ve las misiones: solo sus parcelas."],["El Controlador suma todo","El Controlador recibe el total ya hecho."]],"rp suma cant, par suma totalRobot y c suma totalParcela.")]}}]});
E("Jul25","calcImpoAduana",{dib:[{L:`1|:Controlador|:Barco *|A|find|(idb)|b||Hace falta ‹el barco de id idb›.
2|:Controlador|b:Barco|L|marcarArriboTasa|(dest, arribo)|total||Ya está el barco. Hay que ‹marcar el arribo de su carga y sumar sus tasas›.|Solo cuenta un destino, y se guarda la fecha de arribo.
2.1*|b|:Manifiesto *|A|next|()|m|[foreach]|La carga sale de ‹todos sus manifiestos›.
2.2*|b|m:Manifiesto|L|getDestino|()|mdest||‹De cada manifiesto› hace falta su destino.
2.3*|b|m:Manifiesto|L|arribarTasa|(arribo)|tm|[mdest == dest]|‹Solo si mdest es dest›: marcar el arribo de ese manifiesto y obtener su tasa.|Al manifiesto le falta la fecha que va a guardar.
2.3.1*|m|:Importacion *|A|next|()|i|[foreach]|La tasa del manifiesto sale de ‹todas sus importaciones›.
2.3.2*|m|i:Importacion|L|setArribo|(arribo)|||A ‹cada importación› hay que ponerle la fecha de arribo.
2.3.3*|m|i:Importacion|L|calcularTasa|()|tasa||‹De cada importación› hace falta su tasa.`},
{tit:"calcularTasa() en :Contenedor",q:":Contenedor",L:`1*|:Contenedor|:Pequena *|A|next|()|i|[contenido == ImpoPequenas][foreach]|‹Si el contenido es ImpoPequenas›, la tasa sale de ‹todas› sus importaciones pequeñas.
2*|:Contenedor|i:Pequena|L|getValor|()|valor|[contenido == ImpoPequenas]|‹Si el contenido es ImpoPequenas›, de cada una hace falta su valor.`,
x:{"1*":[SUB("calcularTasa()","Pequena","Contenedor"),X("retorno",["Pequeña importación: ‹valor * 0.6›."],"¿Qué hace calcularTasa() en Pequena?",[["Retorna valor * 0.6, sin mensajes"],["Le pide el valor al contenedor","valor es un atributo suyo."],["Recorre sus importaciones","Una pequeña no contiene otras."]],"En Pequena alcanza con una nota: retorna valor * 0.6.")],
"2*":[X("retorno",["Textil 1000, Granos 250, AutoPartes 500, ‹ImpoPequenas: la suma por 0.6›."],"¿Cómo van los otros contenidos?",[["En la nota de lo que retorna"],["Un mensaje por cada contenido","Son valores fijos: no hay a quién pedirlos."],["Un diagrama por contenido","contenido es un valor, no una subclase."]],"Un valor fijo no necesita mensajes: va en la nota.")]}}]});
E("Feb25","calculaSueldo",{dib:[{L:`1|:Controlador|:Empleado *|A|find|(doc)|e||Hace falta ‹el empleado de documento doc›.
2|:Controlador|e:Empleado|L|calcularSueldo|(inicio, fin)|sueldo||Ya está el empleado. Falta ‹su sueldo› entre las dos fechas.|Solo cuenta lo hecho entre dos fechas.`},
{tit:"calcularSueldo(inicio, fin) en e:Oficinista",q:"e",qc:"Oficinista",L:`1*|e|:Reclamo *|A|next|()|r|[foreach]|El bono depende de ‹todos los reclamos que atendió›.
2*|e|r:Reclamo|L|getFecha|()|fecha||‹De cada reclamo› hace falta la fecha.
3*|e|r:Reclamo|L|getTipo|()|tipo|[inicio <= fecha && fecha <= fin]|‹Solo si la fecha está entre inicio y fin›, hace falta el tipo.`,
x:{"1*":[SUB("calcularSueldo()","Oficinista","Repartidor")],"3*":[X("retorno",["10 % más si los ‹graves o medios superan la meta›."],"¿Qué retorna en Oficinista?",[["sueldoBase, + 10 % si supera meta"],["sueldoBase + 10 %","El bono es solo si supera la meta."],["La cantidad de reclamos","Eso se compara con meta: lo que se devuelve es el sueldo."]],"Se cuentan los graves y medios; si son más que meta, sueldoBase más 10 %.")]}},
{tit:"calcularSueldo(inicio, fin) en e:Repartidor",q:"e",qc:"Repartidor",L:`1*|e|:Entrega *|A|next|()|en|[foreach]|Los kilómetros salen de ‹todas sus entregas›.
2*|e|en:Entrega|L|getFechaPaquete|()|f||‹De cada entrega› hace falta la fecha de su paquete.
2.1*|en|:Paquete|A|getFecha|()|f||La fecha ‹la sabe su paquete›.
3*|e|en:Entrega|L|getDistancia|()|dist|[inicio <= f && f <= fin]|‹Solo si f está entre inicio y fin›, hace falta la distancia.`,
x:{"3*":[X("retorno",["Sueldo base más ‹5 pesos por kilómetro›."],"¿Qué retorna en Repartidor?",[["sueldoBase + suma de dist * 5"],["Suma de dist * 5","Falta el sueldo base."],["sueldoBase * 5","Los 5 pesos son por kilómetro."]],"Suma las distancias de las entregas del período, por 5, más sueldoBase.")]}}]});
E("Feb26","iniciarMisionAplicacion",{dib:[{L:`1|:Controlador|:Campo *|A|find|(idC)|c||Hace falta ‹el campo de id idC›.
2|:Controlador|c:Campo|L|obtenerParcela|(nroP)|p||Ya está el campo. Hace falta ‹una parcela suya›.
2.1|c|:Parcela *|A|find|(nroP)|p||Para devolverla, hay que ‹encontrarla por su número›.
3|:Controlador|p:Parcela|L|buscarMapeoPrevio|(f)|m||Ya está la parcela. Falta saber si ‹tiene un mapeo finalizado› antes de la fecha.|Tiene que ser previo a una fecha.
3.1*|p|:RobotParcela *|A|next|()|rp|[foreach]|Lo pudo hacer cualquiera de ‹todos sus robots›.
3.2*|p|rp:RobotParcela|L|buscarMapeoPrevio|(f)|m||‹A cada uno› hay que preguntarle si hizo ese mapeo.|Tiene que ser previo a una fecha.
3.2.1*|rp|:Mision *|A|next|()|m|[foreach]|El mapeo puede ser cualquiera de ‹todas sus misiones›.
3.2.2*|rp|m:Mapeo|L|getFecha|()|fecha|[m es Mapeo]|‹Solo si m es Mapeo›, hace falta su fecha.
3.2.3*|rp|m:Mapeo|L|getFinalizado|()|finalizado|[m es Mapeo]|‹Solo si m es Mapeo›, hace falta saber si está finalizado.
4|:Controlador|p:Parcela|L|buscarRobotParcela|(idR)|rp|[res]|‹Solo si res› (apareció un mapeo): hace falta el robot idR ‹en esa parcela›.
4.1*|p|:RobotParcela *|A|next|()|rp|[foreach]|Hay que dar con el de ese robot, y ‹no los guarda por id de robot›.
4.2*|p|rp:RobotParcela|L|getIdRobot|()|idRobot||‹De cada uno› hace falta el id de su robot.
4.2.1*|rp|:Robot|A|getId|()|idRobot||El id ‹lo sabe su robot›.
5|:Controlador|rp:RobotParcela|L|iniciarMision|(m, f)|||Ya están el mapeo y el robot en la parcela. Falta ‹iniciar la misión›.|La misión usa el mapeo previo y tiene fecha.
5.1|rp|ah:AplicacionHerbicida|L|create|(m, f, id, 0, false)|ah||Tiene que ‹nacer la aplicación›.|En la oficial lleva todo lo que guarda: mapeo previo, fecha, id, litros en 0 y sin finalizar.
5.1.1|ah|:Controlador|G|getInstance|()|cont||Se está creando la aplicación y le falta un ‹id único en el sistema›. Primero, llegar a quien lo da.
5.1.2|ah|cont:Controlador|L|getIdUnico|()|id||Ya llegó a quien los genera. ‹Falta el id›.
5.2|rp|:Mision *|A|add|(ah)|||La aplicación tiene que quedar ‹entre las misiones de ese robot en la parcela›.`,
x:{"3.2.3*":[X("retorno",["Sirve un mapeo ‹finalizado y con fecha menor que f›."],"¿Qué devuelve buscarMapeoPrevio()?",[["Ese mapeo, o vacío si no hay"],["El último que recorrió","Puede no estar finalizado o ser posterior."],["Todos los mapeos","Alcanza con uno que cumpla."]],"Devuelve el que cumple las dos cosas. De ahí sale res: si m no es vacío, se sigue.")]}}]});
E("Jul25","planificarInspeccion",{dib:[{L:`1|:Controlador|:Barco *|A|find|(idb)|b||Hace falta ‹el barco de id idb›.
2|:Controlador|b:Barco|L|genInspec|(idDesp, idi, f)|||Ya está el barco. Hay que ‹generar la inspección de una importación que viene en él›.|Falta decirle quién inspecciona, qué importación y cuándo.
2.1*|b|:Manifiesto *|A|next|()|m|[foreach]|La importación está en un manifiesto, pero ‹no se sabe en cuál›.
2.2*|b|m:Manifiesto|L|genInspecSiCorresponde|(idDesp, idi, f)|corresponde||‹A cada manifiesto›: que la genere si tiene esa importación.|Falta decirle quién inspecciona, qué importación y cuándo.
2.2.1*|m|:Importacion *|A|exists|(idi)|existe||Este manifiesto ‹puede no tenerla›: hay que saber si está.
2.2.2*|m|:Importacion *|A|find|(idi)|i|[existe]|‹Solo si existe›, hace falta la importación de id idi.
2.2.3*|m|i:Importacion|L|crearInspeccion|(idDesp, f)||[existe]|‹Solo si existe›, hay que crear la inspección de esa importación.|Falta decirle quién inspecciona y cuándo.
2.2.3.1*|i|ins:Inspeccion|L|create|(idDesp, i, f)|ins||Tiene que ‹nacer la inspección›.|La inspección guarda su importación y su fecha; del despachante solo hay un id.
2.2.3.1.1*|ins|:Controlador|G|getInstance|()|cont||Se está creando la inspección: le faltan un ‹id único y el despachante›. Primero, llegar a quien los tiene.
2.2.3.1.2*|ins|cont:Controlador|L|getIdInspeccion|()|id||Ya llegó. ‹Falta el id›, que es incremental en el sistema.
2.2.3.1.3*|ins|cont:Controlador|L|getDespachante|(idDesp)|d||Ya tiene el id. ‹Falta el despachante›, que está en una colección global.
2.2.3.1.3.1*|cont|:Despachante *|A|find|(idDesp)|d||Para devolverlo, hay que ‹encontrarlo por su id›.
2.2.3.1.4*|ins|d:Despachante|L|agregarInspeccion|(ins)|||La inspección tiene que quedar ‹del lado del despachante›.
2.2.3.1.4.1*|d|:Inspeccion *|A|add|(ins)|||La inspección ya llegó hasta el despachante. ‹Falta guardarla›.
2.2.3.2*|i|:Inspeccion *|A|add|(ins)|||La inspección ya está creada. Falta ‹del lado de la importación›.`,
x:{"2.2.3*":[X("retorno",["‹corresponde› dice si la generó."],"¿Cuándo termina el recorrido del barco?",[["Cuando corresponde es true"],["Al pasar por todos","Una vez encontrada, no hace falta seguir."],["En el primer manifiesto","Puede no estar en el primero."]],"Cada manifiesto devuelve existe; con el primero que da true se termina (va en una nota).")]}}]});
E("Feb25","genPaq",{dib:[{L:`1|:Controlador|:Cliente *|A|find|(doc)|c||Hace falta ‹el cliente de documento doc›.
2|:Controlador|pq:Paquete|L|create|(c, fecha, dist, prods)|pq||Ya está el cliente. Tiene que ‹nacer el paquete›.|El paquete guarda su cliente; para armarlo también se pasan la fecha, la distancia y los productos.
2.1|pq|:Controlador|G|getInstance|()|cont||Se está creando el paquete y le faltan ‹los productos, que son del sistema›. Primero, llegar a quien los tiene.
2.2*|pq|cont:Controlador|L|getProducto|(dp.idProducto)|prod|[foreach dp in prods]|Ya llegó. ‹Por cada dp de prods› falta el producto.
2.2.1*|cont|:Producto *|A|find|(idProducto)|prod||Para devolverlo, hay que ‹encontrarlo por su id›.
2.3*|pq|pp:PaqueteProducto|L|create|(prod, dp.cantidad)|pp||‹Por cada producto› tiene que nacer su línea en el paquete.|La línea guarda su producto y la cantidad.
2.4*|pq|:PaqueteProducto *|A|add|(pp)|||‹Cada línea› tiene que quedar guardada en el paquete.
3|:Controlador|pq:Paquete|L|calcularVolumen|()|vol||El paquete ya está creado. Para elegir repartidor hace falta ‹su volumen›.
4*|:Controlador|:Empleado *|A|next|()|e|[foreach]|Hace falta un repartidor con lugar, y ‹puede ser cualquiera de los empleados›.
5*|:Controlador|e:Empleado|L|esRepartidor|()|er||‹De cada empleado› hace falta saber si es repartidor.
6*|:Controlador|e:Repartidor|L|tieneCapacidad|(fecha, vol)|disp|[er]|‹Solo si er›: hace falta saber si tiene lugar ese día.|El lugar depende del día y de cuánto ocupa el paquete.
6.1*|e|:Entrega *|A|next|()|ep|[foreach]|Lo ocupado ese día sale de ‹todas sus entregas›.
6.2*|e|ep:Entrega|L|getFechaPaquete|()|fp||‹De cada entrega› hace falta la fecha de su paquete.
6.2.1*|ep|:Paquete|A|getFecha|()|fp||La fecha ‹la sabe su paquete›.
6.3*|e|ep:Entrega|L|getVolumen|()|volE|[fp == fecha]|‹Solo si fp es fecha›, hace falta el volumen de esa entrega.
6.3.1*|ep|:Paquete|A|calcularVolumen|()|volE||El volumen ‹lo sabe su paquete›.
7*|:Controlador|e:Repartidor|L|asignarPaquete|(pq)||[disp]|‹Solo si disp›: hay que asignarle el paquete.
7.1*|e|en:Entrega|L|create|(pq)|en||Tiene que ‹nacer la entrega›.|La entrega guarda el link a su paquete.
7.2*|e|:Entrega *|A|add|(en)|||La entrega tiene que quedar ‹guardada en el repartidor›.
8*|:Controlador|e:Empleado|L|getNombre|()|nombre|[disp]|‹Solo si disp›: la operación devuelve el nombre de ese repartidor.
9|:Controlador|:Paquete *|A|add|(pq)|||Terminó el recorrido. El paquete tiene que quedar ‹en la colección global de paquetes›.`,
x:{"6.3.1*":[X("retorno",["Entra si lo ocupado más vol ‹no supera la capacidad›."],"¿Qué retorna tieneCapacidad()?",[["Suma de volE + vol <= capacidad"],["Suma de volE <= capacidad","Falta contar el paquete nuevo."],["La capacidad","Hay que compararla con lo ocupado."]],"Suma lo de ese día, le agrega el paquete nuevo y compara con su capacidad.")],"5*":[SUB("esRepartidor()","Repartidor (true)","Oficinista (false)")]}},
{tit:"calcularVolumen() en pq:Paquete",q:"pq",qc:"Paquete",L:`1*|pq|:PaqueteProducto *|A|next|()|pp|[foreach]|El volumen sale de ‹todas sus líneas›.
2*|pq|pp:PaqueteProducto|L|obtenerVolumenTotal|()|volT||‹De cada línea› hace falta su volumen total.
2.1*|pp|:Producto|A|getVolumen|()|v||El volumen de una unidad ‹lo sabe su producto›.`,
x:{"2.1*":[X("retorno",["Una línea tiene ‹varias unidades› del mismo producto."],"¿Qué retorna obtenerVolumenTotal()?",[["v * cantidad"],["v","Falta multiplicar por la cantidad."],["La suma de todas las líneas","Esa suma la hace el paquete."]],"Cada línea multiplica por su cantidad; el paquete suma las líneas.")]}}]});
}
/* LETRA de cada operación, como en la prueba (firma, descripción, precondiciones y poscondiciones) y la consigna sobre el controlador */
const CTL2A={P26:"Un solo controlador, con una colección global de estudiantes y una de empresas.",Feb26:"Un solo controlador, con una colección global de campos. Posee getIdUnica(), que genera identificadores.",Jul26:"Un solo controlador, con una colección global de usuarios.",P25:"CtrlProyectos posee la única colección global: proyectos.",Dic25:"Un solo controlador, con una colección global de bibliotecas.",Feb25:"Un solo controlador, con una colección global de clientes, empleados, productos, reclamos y paquetes.",Jul25:"Un solo controlador, con una colección global de despachantes y otra de barcos."};
const LET2A={
"P26 · postularse":{"sig":"postularse(ci:string, rut:string, codOferta:string)","d":"Registra la postulación de un estudiante a una oferta de pasantía.","pr":["Existe un Estudiante es con cédula ci.","Existe una Empresa em con RUT rut.","Existe una OfertaPasantia op con código codOferta, publicada por la Empresa em.","No existe una instancia de Postulacion entre el Estudiante es y la OfertaPasantia op."],"po":["Se crea una instancia p de Postulacion con p.estado = pendiente.","Se crean los links entre la Postulacion p con el Estudiante es y la OfertaPasantia op."]},
"P26 · aceptarPostulacion":{"sig":"aceptarPostulacion(ci:string, rut:string, codOferta:string): bool","d":"Acepta una postulación de un estudiante, validando si es posible según los cupos de la oferta, en cuyo caso retorna verdadero, y falso en caso contrario.","pr":["Existe un Estudiante es con cédula ci.","Existe una Empresa em con RUT rut.","Existe una OfertaPasantia op con código codOferta, publicada por la Empresa em.","Existe una Postulacion p entre el Estudiante es y la OfertaPasantia op."],"po":["Si la cantidad de Postulacion con estado = aceptada de la OfertaPasantia op es menor que op.cupos:","  Se actualiza p.estado = aceptada","  Se calcula p.beneficio según el tipo de OfertaPasantia op de la siguiente forma: Remunerada: op.monto · NoRemunerada: Suma de c.creditos para cada c Capacitacion asociada a op","  Se retorna verdadero.","En caso contrario no se modifica nada y se retorna falso."]},
"Feb26 · iniciarMisionAplicacion":{"sig":"iniciarMisionAplicacion(idC: string, nroP: int, idR: string, f: Date): boolean","d":"Inicia una misión de aplicación de herbicida para un robot en una parcela si se cumplen las condiciones necesarias.","pr":["Existe en el sistema un campo con identificador idC.","Existe una parcela con número nroP dentro del campo idC.","Existe un robot con identificador idR.","El robot idR está vinculado al campo idC (trabaja para él).","El robot idR ya está vinculado a la parcela nroP de idC, a través de una instancia rp de tipo Robot-Parcela."],"po":["Si existe una misión mPrev de tipo Mapeo, tal que mPrev.finalizada == True y mPrev.fecha < f para la parcela nroP dentro del campo idC:\n   Se crea una nueva instancia m de AplicacionHerbicida con m.id_mision única, m.fecha = f, m.litrosAplicados = 0 y m.finalizada = False.\n   Se asocia m a mPrev.\n   Se asocia m a la instancia rp de tipo Robot-Parcela.\n   Se retorna True.\nSi no:\n   Se retorna False."]},
"Feb26 · calcularHerbicidaTotal":{"sig":"calcularHerbicidaTotal(idC: string, fInicio: DtFecha, fFin: DtFecha): float","d":"Calcula la cantidad total de herbicida aplicado en un campo completo (todas sus parcelas) dentro de un rango de fechas.","pr":["Existe en el sistema el campo idC."],"po":["Se devuelve la suma de litros de herbicida aplicado en las misiones de aplicación entre las fechas fInicio y fFin en todas las parcelas del campo idC. De no existir ninguna se devuelve 0."]},
"Jul26 · bajaMascota":{"sig":"bajaMascota(nickname:string, nombreMascota:string)","d":"Da de baja una mascota asociada a un dueño.","pr":["Existe un Dueño d tal que d.nickname=nickname.","Existe una Mascota m asociada a d tal que m.nombre=nombreMascota."],"po":["Se elimina el link entre la instancia de Dueño d y la instancia de Mascota m.","Se eliminan los links entre las instancias de Hospedaje asociadas a las instancias de Reserva asociadas a la Mascota m.","Se eliminan las instancias de Reserva y sus links asociados a la instancia de la Mascota m.","Se elimina la instancia de Mascota m."]},
"Jul26 · reservarHospedaje":{"sig":"reservarHospedaje(nicknameC:string, codigo:int, fecha:DTFecha, nicknameD:string, nombreMascota:string): bool","d":"Reserva un hospedaje para una cierta fecha según el tipo de mascota y su disponibilidad.","pr":["Existe un Cuidador cu tal que cu.nickname=nickname.","Existe un Hospedaje h asociado al Cuidador cu tal que h.codigo=codigo.","Existe un Dueño d tal que d.nickname=nickname.","Existe una Mascota m asociada a d tal que m.nombre=nombreMascota.","No existe una instancia de Reserva entre la Mascota m y el Hospedaje h."],"po":["Si el Hospedaje h es Hotel:\n   Si m.tipo = Gato se retorna false.\n   Si no, si la cantidad de instancias de Reserva r asociadas a h tal que r.fecha=fecha supera h.cupo se retorna false. En caso contrario, se crean una instancia de Reserva r con r.fecha=fecha y sus links con la Mascota m y el Hospedaje h. Se retorna true.","Si el Hospedaje h es Casa:\n   Si m.tipo = Perro se retorna false.\n   Si no, si existe una Reserva r asociada a h tal que r.fecha=fecha, se retorna false. En caso contrario, se crean una instancia de Reserva r con r.fecha=fecha y sus links con la Mascota m y el Hospedaje h. Se retorna true."]},
"P25 · listarTareasDeEtapaProyecto":{"sig":"listarTareasDeEtapaProyecto(codigoProy: String, idEtapa: Integer): Set(String)","d":"Retorna el listado de los códigos de todas las tareas en la etapa de un proyecto.","pr":["Existe una instancia de Proyecto con codigoProy en el sistema.","Existe una instancia de Etapa con idEtapa en el sistema.","Existe un link entre ese Proyecto y esa Etapa."],"po":["El resultado incluye los códigos de todas las tareas de la etapa, incluyendo las tareas asociadas en el caso que sean de tipo Historia."]},
"P25 · altaEsfuerzo":{"sig":"altaEsfuerzo(codigoProy: String, emailUsuario: String, idEtapa: Integer, codTarea: String, esfuerzo: Integer)","d":"Registra el esfuerzo de un usuario en una tarea dentro de una etapa de un proyecto.","pr":["Existe un Proyecto con codigoProy, con un link a la Etapa de id idEtapa.","Existe un Usuario con emailUsuario, con un link a ese Proyecto.","Existe una Tarea con codTarea, con un link a esa Etapa.","No existe una instancia de Trabajo entre ese Usuario y esa Tarea."],"po":["Se crea una instancia de Trabajo asociada a ese Usuario y a esa Tarea, con el valor esfuerzo indicado."]},
"Feb25 · genPaq":{"sig":"genPaq(doc: String, fecha: date, dist: float, prods: Set(DTPPqt)): String","d":"Crea un paquete con fecha y productos, genera la entrega asociada a un repartidor con la capacidad disponible para la fecha y retorna el nombre del repartidor.","pr":["Existe un Cliente con identificador doc.","Para cada dtp de prods existe un Producto p tal que dtp.idProducto = p.idProducto.","Existe un Repartidor con capacidad disponible (volumen de paquete) para el día del envío."],"po":["Se genera una instancia de Paquete pq con idPaquete generado por el sistema y pq.fecha = fecha.","Para cada dtp en prods se crea una instancia de Paquete-Producto pp con pp.cantidad = dtp.cantidad, y sus links con el Producto y con pq.","Se crea un link entre pq y el Cliente.","Se crea una instancia de Entrega e con e.distancia = dist y e.tiempo nulo, y sus links entre pq y un Repartidor r tal que el volumen de sus paquetes de esa fecha más el de pq sea menor o igual a r.capacidad."]},
"Feb25 · calculaSueldo":{"sig":"calculaSueldo(doc: String, inicio: date, fin: date): float","d":"Calcula el sueldo de un empleado: oficinistas, sueldo base más un bono del 10 % si superan la meta de reclamos medios o graves; repartidores, sueldo base y 5 pesos por cada kilómetro recorrido.","pr":["Existe un Empleado con identificador doc."],"po":["Si es Oficinista, sueldo base más un 10 % si la cantidad de Reclamos graves o medios asociados entre inicio y fin supera e.meta.","Si es Repartidor, sueldo base más 5 pesos por cada kilómetro recorrido en las entregas asociadas entre inicio y fin."]},
"Jul25 · calcImpoAduana":{"sig":"calcImpoAduana(idb: int, dest: string, arribo: Date): float","d":"Calcula el valor que debe pagar el barco en la aduana por todas las importaciones agrupadas por un manifiesto con destino igual al pasado por parámetro, y marca su fecha de arribo.","pr":["Existe un barco con identificador idb."],"po":["Para cada importación i de un manifiesto m del barco tal que m.destino = dest se actualiza i.fecha_arribo = arribo.","Se retorna la suma de las tasas de esas importaciones.","Tasa de una Pequeña: valor * 0.6. De un Contenedor: Textil 1000, Granos 250, AutoPartes 500; ImpoPequenas, la suma de los valores de sus importaciones pequeñas por 0.6."]},
"Jul25 · planificarInspeccion":{"sig":"planificarInspeccion(idDesp: int, idb: int, idi: String, f: Date)","d":"Permite planificar una inspección para una importación dentro de un barco para un despachante.","pr":["Existe un despachante con identificador idDesp.","Existe un barco con identificador idb.","Existe una importación con identificador idi asociada a un manifiesto de ese barco."],"po":["Se crea una instancia de inspección ins con identificador incremental generado por el sistema, ins.fecha = f e ins.resultado = Pendiente.","Se crea el link entre ins y la importación.","Se crea el link entre ins y el despachante."]},
"Dic25 · calcularCostoTotalMultasLector":{"sig":"calcularCostoTotalMultasLector(nombreBiblio: String, cedula: String): int","d":"Calcula el costo total de multas de reservas de materiales de un lector para una biblioteca.","pr":["Existe una biblioteca con identificador nombreBiblio.","Esa biblioteca tiene un lector con identificador cedula."],"po":["Se retorna la suma total de las multas generadas por las reservas del lector.","El valor de una multa m es m.costoBase * m.diasAtraso."]},
"Dic25 · altaRevista":{"sig":"altaRevista(nombreBiblio: String, issn: String, autores: String[], editorial: String)","d":"Da de alta una nueva revista para la biblioteca pasada por parámetro.","pr":["Existe una biblioteca con identificador nombreBiblio."],"po":["Se crea una nueva instancia de revista r con sus autores, editorial, issn y un código incremental generado por el sistema.","Se crea un link de Presta entre la biblioteca y la nueva revista r."]}};
