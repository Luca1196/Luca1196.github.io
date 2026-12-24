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
const modeloEx=id=>{const x=MODEX[id.replace(/^cad-/,"").split("-")[0]];return x?`<details class="mex"><summary>${esc(x.ctl)} · <u>modelo</u></summary>${x.m.map(l=>`<div>${esc(l)}</div>`).join("")}<div class="un">El controlador solo tiene esas colecciones globales. Únicos: ${esc(x.u)}</div></details>`:""};
