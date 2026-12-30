/* MODELO DE CADA EXAMEN para los pasos de comunicación y las cadenas (notas de Luca, 23/12: «necesito el dcd, sin conexiones visibles
   solo estoy adivinando»). Es lo que da el ENUNCIADO del problema 2: el modelo de dominio (figura de la letra) y la consigna sobre el
   controlador. NO el DCD de la solución 2b: sus flechas dicen quién guarda a quién, que es la decisión que se practica.
   Fuente: examenes/Prog4_*.md del proyecto, «Figuras de la letra · P2 dominio» y la consigna de la parte a. */
const MODEX={
 p26:{ctl:"Ctrl: :Estudiante *, :Empresa *",m:[
  "Estudiante(cedula, promedio) * — * OfertaPasantia  [Postulacion(estado, beneficio)]",
  "Empresa(rut, nombre) 1 —publica— * OfertaPasantia",
  "«abstracta» OfertaPasantia(codigo, titulo, cupos) ◁ Remunerada(monto), NoRemunerada",
  "NoRemunerada * —realiza— * Capacitacion(descripcion, creditos)"],u:"cedula, rut, codigo"},
 p25:{ctl:"Ctrl: :Proyecto *",m:[
  "Tarea(codigo, descripcion) ◁ Bug(ocurrencia), Funcionalidad(prioridad), Historia",
  "Historia 1 —compuesta por— * Tarea",
  "Tarea * —es parte de— 1 Etapa(id, inicio, fin)",
  "Etapa * —es parte de— 1 Proyecto(codigo)",
  "Usuario(email) 0..10 —asignado— * Proyecto",
  "Usuario * — * Tarea  [Trabajo(esfuerzo)]"],u:"email, código de proyecto, id de etapa; código de tarea dentro de la etapa"},
 feb25:{ctl:"Ctrl: :Cliente *, :Empleado *, :Producto *, :Reclamo *, :Paquete *",m:[
  "«abstracta» Empleado(documento, sueldoBase, nombre) ◁ Repartidor(libreta, capacidad), Oficinista(meta)",
  "Oficinista 1 —atiende— * Reclamo(idReclamo, fecha, tipo, tiempoResolucion)",
  "Cliente(documento, nombre, email) 1 —compra— * Paquete(idPaquete, fecha)",
  "Repartidor 1 — * Paquete  [Entrega(tiempo, distancia)]",
  "Paquete * — * Producto(idProducto, precio, volumen)  [PaqueteProducto(cantidad)]"],u:"idPaquete e idReclamo los genera el sistema"},
 jul25:{ctl:"Ctrl: :Despachante *, :Barco *",m:[
  "Barco(id_barco, nombre, bandera) 1 —transporta— 1..* Manifiesto(id_manifiesto, registro, destino)",
  "Manifiesto 1 —agrupa— 1..* «abstracta» Importacion(id_import, fecha_arribo) ◁ Pequena(valor, peso), Contenedor(contenido)",
  "Contenedor 0..1 —contiene— * Pequena",
  "Despachante(id, nombre, contacto) * — * Importacion  [Inspeccion(id_inspeccion, fecha, resultado, comentario)]"],u:"id_barco, id de despachante e id_inspeccion en el sistema; id_import dentro del barco"},
 dic25:{ctl:"Ctrl: :Biblioteca *",m:[
  "Biblioteca(nombre, direccion) * —tiene— * Lector(cedula, nomCompleto)",
  "Biblioteca 1 —presta— * «abstracta» Material(codigo, autores, editorial) ◁ Libro(isbn), Revista(issn)",
  "Lector * — * Material  [Reserva(fechaInicio, fechaDevolucion, fechaDevolucionEfectiva)]",
  "Reserva 1 —genera— 0..1 Multa(costoBase, pagada, diasAtraso)"],u:"nombre de biblioteca y cedula en el sistema; codigo de material dentro de la biblioteca (incremental)"},
 feb26:{ctl:"Ctrl: :Campo * · da getIdUnica()",m:[
  "Campo(id_campo) 1 ◆— * Parcela(nroParcela, tamaño)",
  "Robot(id_robot, cantHerbicida) * —trabaja— * Campo",
  "Parcela * — * Robot  [RobotParcela]",
  "RobotParcela 1 — * «abstracta» Mision(id_mision, fecha, finalizada) ◁ AplicacionHerbicida(litrosAplicados), Mapeo(metrosCubiertos)",
  "AplicacionHerbicida * —utiliza— 1 Mapeo"],u:"id_robot, id_campo e id_mision en el sistema; nroParcela dentro del campo"},
 jul26:{ctl:"Ctrl: :Usuario *",m:[
  "«abstracta» Usuario(nickname, nombre) ◁ Dueño(telefono), Cuidador(descripcion)",
  "Dueño 1 —tiene— * Mascota(tipo, nombre)",
  "Cuidador 1 —administra— * «abstracta» Hospedaje(codigo, direccion) ◁ Casa, Hotel(cupo)",
  "Mascota * — * Hospedaje  [Reserva(fecha)]"],u:"nickname y codigo en el sistema; nombre de mascota dentro del dueño"}};
/* se ve plegado: arriba, en una línea, lo que guarda el controlador; al tocar, el modelo y lo que es único */
/* El modelo del enunciado en UML (Luca, 30/12: «no entiendo el diseño en texto, lo quiero en UML»). Traduce cada fila de la notación
   «A(attrs) m —rol— m B(attrs) [X(attrs)]» y ««abstracta» A(attrs) ◁ B(attrs), C» a cajas (.mc) y líneas (.ml), como el modelo de las
   tarjetas generadas. Una fila que no reconoce queda en texto. */
const topSplit=t=>{const o=[];let d=0,c="";for(const ch of t){if(ch=="("||ch=="[")d++;if(ch==")"||ch=="]")d--;if(ch==","&&!d){o.push(c.trim());c=""}else c+=ch}if(c.trim())o.push(c.trim());return o};
const cajaEx=t=>{const m=t.trim().match(/^(«abstracta»\s*)?([^\s(]+)(?:\((.*)\))?$/);if(!m)return esc(t);return`<span class="mc">${m[1]?"<small>«abstracta»</small>":""}<b>${esc(m[2])}</b>${m[3]?topSplit(m[3]).map(x=>`<i>${esc(x)}</i>`).join(""):""}</span>`};
const herEx=t=>{const[p,h]=t.split(/\s*◁\s*/);return h?`${cajaEx(p)}<span class="mh">◁</span>${topSplit(h).map(cajaEx).join("")}`:cajaEx(t)};
const filaEx=l=>{const m=l.match(/^(.+?)\s+(\S+)\s+(◆?)—(?:([^—]+)—)?\s+(\S+)\s+(.+?)(?:\s+\[(.+)\])?$/);
 if(!m)return/◁/.test(l)?`<div class="mr">${herEx(l)}</div>`:`<div>${esc(l)}</div>`;
 const[,A,ma,co,rol,mb,Bt,X]=m;return`<div class="mr">${herEx(A)}<span class="ml"><em>${co?"◆ ":""}${esc(ma)}</em><span${rol?` data-l="${esc(rol.trim())}"`:""}></span><em>${esc(mb)}</em></span>${herEx(Bt)}${X?`<span class="mx">┆ ${cajaEx(X)}</span>`:""}</div>`};
const modeloEx=id=>{const x=MODEX[id.replace(/^cad-/,"").split("-")[0]];return x?`<details class="mex"><summary>${esc(x.ctl)} · <u>modelo</u></summary><div class="modelo">${x.m.map(filaEx).join("")}</div><div class="un">El controlador solo tiene esas colecciones globales. Únicos: ${esc(x.u)}</div></details>`:""};
