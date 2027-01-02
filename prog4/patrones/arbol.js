/* ÁRBOL DE DECISIONES (contenido): ¿qué te piden? → pregunta del profe → condición → método.
   Cada camino: [condición, método, pruebas en que aparece, tarjeta que lo practica]. Pruebas: "*" = las 7; "" = no se contó.
   Fuente de las pruebas: estadisticas/prog4-arbol-y-patrones.md (Project). probar.py controla que toda tarjeta de tipo «camino» esté acá. */
const PRUEBAS={f5:"Feb25",p5:"Parcial 25",j5:"Jul25",d5:"Dic25",f6:"Feb26",p6:"Parcial 26",j6:"Jul26"};
const ARBOL={
"1a":[
 ["¿Es una clase o un dato?",[
  ["El dato tiene datos propios o lo comparten varios","Clase aparte, no atributo","j5 d5 p6","dom-dato"],
  ["El dato es del par, no de uno","Clase de asociación","f5 p5 j5 f6 p6 j6","dom-par"],
  ["El mismo par se repite en el tiempo","Clase de asociación vacía 1 — * clase con los datos de cada vez","p5 d5 p6","dom-repite"]]],
 ["¿Hay tipos?",[
  ["Los tipos tienen datos o relaciones propias","Subclases","*","dom-tipos"],
  ["Los tipos son solo una lista de valores","Enumerado","*","dom-tipos"],
  ["Todo objeto es de algún subtipo","Superclase abstracta","","dom-abs"],
  ["Se compone de elementos de su misma jerarquía","Asociación con la superclase","f5","dom-comp"]]],
 ["¿Qué lleva la asociación?",[
  ["Importa el orden","{ordered} en ese extremo","f6 p6","dom-orden"],
  ["Se relacionan por motivos distintos","Una asociación con nombre por cada motivo","f5 p5","dom-roles"]]],
 ["¿Qué restricción falta?",[
  ["Algo lo identifica","Unicidad","*","dom-unic"],
  ["Identifica solo dentro de otro","Unicidad relativa a ese otro","f5 j6","dom-unic"],
  ["Se llega a lo mismo por dos caminos","Integridad circular","f5 p5 f6 p6 j6","dom-restr"],
  ["¿Cuáles son los dos caminos?","El directo y el que pasa por la otra clase","f5 p5 f6 p6 j6","dom-ciclo"],
  ["Una regla limita y el dibujo no la muestra","Restricción en lenguaje natural","f5 j5 d5 f6 j6","dom-restr"]]]],
"1b":[
 ["¿Qué paquete es?",[
  ["Elige uno de una lista y después otro","listar → seleccionar «recuerda» → listar → seleccionar","f5 p5 j5 f6 p6 j6","paq-1b-listar-sigue"],
  ["Agrega varios, uno por vez","ingresar «recuerda» → loop [guarda] { agregar } → confirmar y liberar","*","paq-1b-ingresar-sigue"],
  ["Ve un resumen y decide","seleccionar: DTResumen → alt [confirma] confirmar / [else] cancelar","p5 f6 p6 j6","paq-1b-confirmar-sigue"]]],
 ["¿Quién lo hace?",[
  ["El actor da o pide algo","Mensaje al Sistema","","dss-msj"],
  ["El Sistema muestra o lista","Retorno del mensaje anterior, no un mensaje nuevo","f5 p5 j5 f6 p6 j6","dss-msj"]]],
 ["¿Qué fragmento va?",[
  ["Se repite","loop con su guarda","*","dss-frag"],
  ["Confirma o cancela, cada uno con su mensaje","alt","p5 f6 p6 j6","dss-frag"],
  ["Lo que ingresa depende del caso","alt con un mensaje por rama","f5 d5","dss-frag"],
  ["Puede pasar o no","opt","j5 d5","dss-frag"],
  ["Dudo si un mensaje va dentro del loop","Adentro, solo lo que se vuelve a hacer","","dss-dentro"]]],
 ["¿Qué recuerda y qué recibe?",[
  ["El dato se usa después y no se vuelve a mandar","Nota: el Sistema lo recuerda; se libera al final","*","dss-mem"],
  ["El Sistema ya lo recuerda","No va como parámetro","","dss-param"]]],
 ["¿Qué devuelve?",[
  ["Muestra varios datos juntos","Un DataType (Set si son varios)","f5 p5 j5 f6 p6 j6","dss-ret"],
  ["Lo que muestra cambia según el subtipo","DataTypes con herencia","j5 f6","dss-dther"]]]],
"2a":[
 ["¿Quién tiene lo que necesito?",[
  ["El Controlador, y llega la clave","buscar por clave: find","*","com-clave"],
  ["Otro objeto que lo guarda","buscar y delegar: se lo pido a ese, que busca por dentro","p5 d5 f6 p6 j6","com-dueño"],
  ["¿Quién le manda a quién?","quien tiene la referencia → quien tiene lo que se pide","*","com-quien"],
  ["El único objeto asociado","dato de un asociado: sin * ni find, «association»","f5 d5 f6 p6","paq-asociado-sigue"],
  ["El mismo objeto","mensaje a sí mismo","d5 j6","paq-mismo-sigue"],
  ["Solo el Controlador, y no tengo flecha","pedir al singleton: cont := getInstance() «global»","f5 j5 f6","com-id"],
  ["Todavía no tengo al que hace el trabajo","primero lo consigo; después le pido","","com-orden"]]],
 ["¿Uno o todos?",[
  ["Uno, pero no lo guarda por ese dato","encontrar sin clave: recorro y comparo","j5 f6 p6","com-cual"],
  ["Uno, y puede que no exista","¿existe? y después [existe] find","j5","paq-existe-sigue"],
  ["Tengo que conseguir un objeto: ¿qué algoritmo?","la necesidad y quién lo guarda eligen el paquete","*","alg-buscar"],
  ["Tengo que crear o borrar: ¿qué algoritmo?","crear y vincular, dar de baja o en cascada","*","alg-cambiar"],
  ["Todos","recorrer: [foreach] next y un mensaje a cada uno","f5 p5 j5 p6 j6","com-todos"]]],
 ["¿Qué hago con cada uno?",[
  ["Sumo algo de todos","recorrer y sumar","f5 p5 j5 p6 j6","paq-sumar-sigue"],["Tengo que calcular o revisar sobre varios: ¿qué algoritmo?","sumar, filtrar, por niveles, a cada uno, armar el Set o por subclase","*","alg-recorrer"],["Recorro: ¿el trabajo va en el next?","next trae cada uno; el trabajo y la condición van en otro mensaje","*","not-next"],["Le pido algo a la colección","find trae, exists dice si está, next recorre, add y remove","*","not-col"],
  ["Solo con los que cumplen algo","recorrer y filtrar: pido el dato y pongo la [condición]","f5 j5 d5 f6 p6 j6","paq-filtrar-sigue"],
  ["Lo que sumo está un nivel más abajo","sumar por niveles","f5 j5 f6","com-nivel"],
  ["Les hago algo, sin devolver nada","hacer algo a cada uno","f5 j5 j6","paq-accion-sigue"],
  ["Devuelvo los datos de todos","armar el Set que se devuelve","p5","paq-armar-sigue"]]],
 ["¿Cambia según la subclase?",[
  ["Cada subclase lo resuelve distinto","un diagrama por subclase: el mensaje va a la abstracta","f5 p5 j5 p6 j6","com-subtipo"]]],
 ["¿Se crea o se borra algo?",[
  ["Se crea y otros lo guardan","crear y vincular: create y un add por cada lado","*","com-lados"],["El nuevo guarda el link a quien lo crea","el creador se pasa a sí mismo en create","p6 p5","not-yo"],
  ["Se borra","dar de baja: remove y al final destroy","j6","com-baja"],
  ["Se borra con lo que le cuelga","baja en cascada: cada uno se suelta del otro lado","j6","paq-cascada-sigue"]]],
 ["¿Qué número lleva?",[
  ["Lo manda el mismo emisor","Hermano: sigue la cuenta","","not-hijo"],
  ["Lo manda quien está ejecutando","Hijo: agrega .1","","not-hijo"],
  ["Está dentro de un recorrido","* en todo lo que se repite","","not-ast"]]],
 ["¿Cómo conoce al que recibe?",[
  ["Tiene la flecha","«association»","","not-vis"],
  ["Lo obtuvo antes","«local»","","not-vis"],
  ["Le llegó en la firma","«parameter»","","not-vis"],
  ["Es un Singleton","«global»","","not-vis"]]],
 ["¿Cómo lo reviso?",[
  ["Dudo de quién manda","Manda el que recibió el número de arriba","","ver-quien"],
  ["Terminé el diagrama","Miro quién manda, número, receptor y variable","","ver-error"]]]],
"2b":[
 ["¿Qué paquete es?",[
  ["Pasar un recorrido al DCD","flecha llena con * a cada colección; cada operación en la clase que la recibe","*","paq-2b-flechas-sigue"],
  ["Pasar un crear y vincular al DCD","→ * de los que guardan; ⇢ al que llega por parámetro","j5 p6 j6","paq-2b-crear-sigue"],
  ["Alguien usa getInstance()","«singleton» Controlador +getInstance() y una punteada hacia él","f5 f6","paq-2b-singleton-sigue"]]],
 ["¿Qué flecha va?",[
  ["find, next, add o remove a una colección","Flecha llena con *","*","dcd-flecha"],
  ["Lo conoce solo por «local» o «parameter»","Flecha punteada","f5 j5 f6 p6 j6","dcd-flecha"],
  ["Los dos lados guardan la referencia","Flecha para los dos lados","j5 p6 j6","dcd-doble"]]],
 ["¿Dónde va la operación?",[
  ["Recibe un mensaje propio","En la clase que lo recibe","*","dcd-donde"],
  ["¿Qué tipo devuelve?","El de la variable del :=; sin variable, void","*","dcd-tipo"],
  ["Los subtipos resuelven distinto","Abstracta arriba y redefinida abajo","f5 p5 j5 p6 j6","dcd-abs"]]],
 ["¿Qué cambia respecto del dominio?",[
  ["Era clase de asociación","Clase común con una flecha a cada lado que se use","*","dcd-asocclase"],
  ["Está en el dominio pero ningún mensaje le llega","No se dibuja","*","dcd-solo"],
  ["Alguien usa getInstance()","«singleton»","f5 f6","dcd-sing"]]]],
"3":[
 ["¿Qué paquete es?",[
  ["Sumar algo de cada uno del map","total = 0; for (auto& par : …) total += par.second->get…(); return","*","paq-3-sumar-sigue"],
  ["Dar de alta en un map","B* b = new B(…); coleccion[clave] = b;","p5 d5 f6 p6 j6","paq-3-alta-sigue"],
  ["Dar de baja de un map","tomar el puntero, erase(clave), delete","p5","paq-3-baja-sigue"],
  ["Escribir el Singleton","instance = NULL; getInstance(): if (== NULL) new; return instance","f5 j5 p6 j6","paq-3-singleton-sigue"]]],
 ["¿Cómo lo declaro?",[
  ["Flecha con *","Colección STL de punteros (map si se busca por clave)","*","cpp-col"],
  ["Operación abstracta","virtual … = 0 y se redefine en cada subclase","f5 p5 f6 p6 j6","cpp-virtual"],
  ["El atributo es abstracta u otro objeto","puntero; un dato propio, por valor","f5 p6 j6","cpp-ptr"],
  ["Es de la clase, no de cada objeto","static","","cpp-static"]]],
 ["¿Cómo lo llamo?",[
  ["Es un objeto, un puntero o una clase","Punto, flecha o ::","","cpp-punto"],
  ["Algo con cada elemento","for sobre la colección, acumulo o delego","*","cod-for"],
  ["Constructor de una subclase","Llama al de la base en la lista de inicialización","p5 j5 d5 f6 p6","cpp-base"],
  ["La subclase hace lo mismo y algo más","Llama a Base::op() y agrega lo suyo","d5","cpp-base"]]],
 ["¿Se crea o se destruye?",[
  ["Se da de alta","new y guardarlo en la colección","p5 d5 f6 p6 j6","cod-alta"],
  ["El tipo depende de un dato","if o switch y new del subtipo, en un puntero a la base","p5 f6 j6","cod-tipo"],
  ["Se saca de una colección","erase por clave","p5","cpp-sacar"],
  ["Se destruye lo que es propio","delete (destructor virtual en la base)","f6 j6","cod-del"]]],
 ["¿Qué patrón de diseño es?",[
  ["Una sola instancia para todos","Singleton","f5 j5 p6 j6","pat-sing"],
  ["Uno simple y uno hecho de otros se tratan igual","Composite","f6 p6","pat-cual"],
  ["El algoritmo se puede cambiar","Strategy","f5","pat-cual"],
  ["Cuando algo cambia, se avisa a los suscriptos","Observer","j5","pat-cual"],
  ["Una clase decide qué subtipo crear","Factory","j6","pat-cual"],
  ["La base fija los pasos y las subclases los completan","Template Method","p5","pat-cual"]]]]};
/* Nombre corto de cada tarjeta en el árbol de progreso (dos renglones de 13 letras como mucho; «/» corta el renglón) */
const NOMBRE=Object.fromEntries(`com-clave:find/o next|com-dueño:pedir/al dueño|com-cual:preguntar/a cada uno|com-todos:uno, todos/o algunos|com-nivel:sumar por/niveles|com-subtipo:subtipo/o condición|com-id:pedir/el id|com-lados:vincular/dos lados|com-baja:dar/de baja|com-orden:qué va/primero
not-hijo:hermano/o hijo|not-ast:el * del/recorrido|not-puntos:nombre:/Clase|not-colec:mensaje a/colección|not-var:guardar/el resultado|not-vis:estereotipo|not-par:parámetros|not-cond:[condición]|not-next:el next/aparte|not-col:la colección/qué entiende
com-quien:¿quién a/quién?|msj-find:armar/find|msj-pedir:armar/un pedido|msj-next:armar/next|msj-cada:armar a/cada uno|msj-create:armar/create|not-yo:create/¿me paso?|msj-add:armar/add|msj-inst:armar/getInstance|msj-baja:armar/la baja|ver-error:encontrar/el error|ver-quien:quién/manda|def-2a:términos
dom-tipos:subclase o/enumerado|dom-dato:clase o/atributo|dom-par:dato/del par|dom-repite:par que/se repite|dom-orden:{ordered}|dom-roles:dos/motivos|dom-comp:compuesto|dom-restr:tipo de/restricción|dom-unic:unicidad|dom-abs:abstracta|dom-mult:multipli-/cidades|dom-clase:dibujar/la clase|dom-jer:dibujar/la jerarquía|dom-asoc:dibujar/asociación|def-1a:términos
dss-msj:mensaje o/retorno|dss-frag:loop, alt/u opt|dss-dentro:dentro/del loop|dss-mem:qué/recuerda|dss-param:parámetros|dss-ret:qué/devuelve|dss-dther:DataType con/herencia|dss-linea:armar/el mensaje|dss-cierre:armar/el cierre|dss-dt:armar el/DataType|def-1b:términos
dcd-flecha:qué/flecha|dcd-solo:¿va al/DCD?|dcd-tipo:qué/devuelve|dom-ciclo:los dos/caminos|alg-buscar:algoritmo/conseguir|alg-recorrer:algoritmo/sobre varios|alg-cambiar:algoritmo/crear, borrar|dcd-donde:dónde va la/operación|dcd-abs:operación/abstracta|dcd-asocclase:clase de/asociación|dcd-doble:flecha/doble|dcd-sing:«singleton»|dcd-dib:dibujar/la flecha|dcd-op:declarar la/operación|dcd-jer:dibujar/la jerarquía|def-2b:términos
cpp-col:map o/vector|cpp-punto:punto,/flecha o ::|cpp-virtual:virtual/y = 0|cpp-ptr:¿puntero o/valor?|cpp-sacar:erase/y delete|cpp-base:usar/la base|cpp-static:static|cod-decl:declarar/colección|cod-h:.h de/la hija|cod-inic:constructor|cod-for:recorrer|cod-sing:código/Singleton|cod-alta:dar de/alta|cod-pedir:pedirle/a uno|cod-tipo:crear según/el tipo|cod-del:destructor|pat-cual:qué/patrón|pat-sing:¿Singleton?|def-3:términos`
.split(/[|\n]/).map(x=>{const i=x.indexOf(":");return[x.slice(0,i),x.slice(i+1)]}));
