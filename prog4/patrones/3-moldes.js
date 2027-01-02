/* EJERCICIO 3 COMPLETO (C++): MOLDES. Luca, 02/01/2027: «excelente, reemplaza en prog4». Formato probado antes en un prototipo con Jul26.
   Cada prueba es un archivo de datos (3-<prueba>.js). El orden es siempre: 1) elegir los patrones de diseño por lo que hace falta; 2) en cada parte, armar su
   MAPA (piezas del patrón, o pasos de la operación); 3) escribir las líneas con el mapa a la vista y el paso marcado («con ese mapa mental en la cabeza ir
   armando las líneas; sin mapa mental no se entiende realmente»).
   GRUPO {n, p:"dis"|"h"|"cpp", f archivo, pa patrón, mapa, I, ant líneas que ya venían}. I va en el orden en que se escribe el archivo:
     texto = línea dada (llaves, o una igual a otra ya escrita) · número = de acá en más, las ideas son de ese paso del mapa (-1: ninguno) · idea
   IDEA: O decidir (no agrega línea) · L escribir una línea (las piezas salen solas del código) · mapa. */
const U3=(()=>{
const K=(n,at,op,st)=>dClase(n,{at,op,st}),NAV=(a,b,m,rol)=>uDiag([[["a",a],["b",b]]],[{a:"a",b:"b",t:"nav",mb:m,m:rol||""}]),DEP=(a,b)=>uDiag([[["a",K(a)],["b",K(b)]]],[{a:"a",b:"b",t:"dep"}]),
 HER=(p,...h)=>dHereda(p,h.map(x=>/class="uc"/.test(x)?x:K(x))),F2=(...x)=>`<div class="fila">${x.join("")}</div>`;
/* razones de siempre para las piezas de más: en bank alcanza con nombrarlas «->|static»; las propias van en el objeto */
const DIS={"->":"Es un objeto, no un puntero: punto.",".":"Es un puntero: flecha.","static":"static va solo en el .h.","virtual":"virtual va solo en el .h.",";":"Acá va el cuerpo: se abre una llave.","<=":"El último es size() - 1: se pasaría de largo.","=":"Un solo = asigna. Acá se compara.","==":"Con == se compara. Acá se guarda.","*":"Acá no va un puntero.","&":"Acá no hace falta una referencia.","delete":"Acá no se libera nada.","new":"Acá no se crea nada.","Integer":"Es el tipo del diagrama. En C++ es int.","String":"Es el tipo del diagrama. En C++ es string.","insert":"Es de set. En un vector se usa push_back.","push_back":"Es de vector.","set":"No respeta el orden de llegada.","return":"Todavía falta hacer algo más."};
const bk=b=>{if(typeof b=="string")b={_:b};const o={};(b._||"").split("|").filter(Boolean).forEach(k=>{if(!DIS[k])throw Error("sin razón: "+k);o[k]=DIS[k]});Object.keys(b).forEach(k=>{if(k!="_")o[k]=b[k]});return o};
const piezas=c=>c.trim().match(/"[^"]*"|\w+\(\)|\w+|::|->|\+\+|--|<=|>=|==|!=|&&|[^\s\w]/g);
const O=(c,l,q,ops,R,u)=>({c,l:[].concat(l),q,ops,R,u}),
 W=(c,l,cod,tok,bank,R,def,o={})=>({c,l:[].concat(l),q:o.q||"¿Cómo se escribe la línea?",cod,ok:tok.split(" "),bank,R,def,...o}),
 L=(c,l,cod,bank,R,def,o={})=>({c,l:[].concat(l),q:"¿Cómo se escribe la línea?",cod,ok:piezas(cod.trim().slice((o.pre||"").length)),bank:bk(bank),R,def:def||"Revisá el orden de lo que sigue.",...o});
/* líneas que se repiten en todos los ejercicios */
const dec=(l,cod,bank,R,def)=>L("Declarar una operación",l,cod,bank,R||"En el .h: tipo nombre(tipos de los parámetros);",def||"El orden es tipo nombre ( tipos ) ;"),
 atr=(l,cod,bank,R,def)=>L("Declarar un atributo",l,cod,bank,R||"Tipo nombre;",def||"El orden es tipo nombre ;"),
 col=(l,cod,bank,R,def)=>L("Declarar una colección",l,cod,bank,R||"colección<Clase *> nombre;",def||"El orden es colección < tipo > nombre ;"),
 cab=(l,cod,bank,R)=>L("Definir en el .cpp",l,cod,bank,R||"tipo Clase::nombre(Tipo parámetro) { Con los nombres de los parámetros, para poder usarlos.","El orden es tipo Clase :: nombre ( Tipo parámetro ) {"),
 forv=(l,cod,bank,R)=>L("Recorrer un vector",l,cod,bank||{_:"<=","1":"El primero es el 0."},R||"Desde 0, mientras i < size(), de a uno.","El orden es for ( inicio ; condición ; paso )"),
 ret=(l,cod,bank,R)=>L("Retornar",l,cod,bank,R||"Es lo último que se ejecuta.","Una instrucción termina en ;."),
 her=(l,cod,bank,R)=>L("Herencia",l,cod,Object.assign({"::":"Con :: se nombra algo de adentro de una clase. La herencia lleva un solo :.",private:"Nadie podría usarla como la clase de arriba."},bank||{}),R||"class Hija : public Madre {","Primero la hija, después : public y la madre."),
 abs=(l,cod,bank,R)=>L("Operación abstracta",l,cod,Object.assign({NULL:"La marca de abstracta es = 0."},bk(bank||"")),R||"virtual adelante y = 0 al final: sin cuerpo acá, y las subclases la tienen que definir.","El = 0 va al final, después de los parámetros.");
/* Singleton entero en C++: lo mismo en todas las pruebas, con los nombres de cada una */
const S=(C,i,get)=>({
 K:()=>K(C,[`- ${i}: ${C}*`],[`- ${C}()`,`+ ${get}(): ${C}*`]),
 mapa:["Singleton","Elegiste Singleton: ‹una sola instancia para todos›.","¿Qué tres piezas hacen un Singleton?",["la única instancia, static","el constructor, privado",`${get}, static y pública`],{"un constructor público":"Cualquiera podría crear otra.","una lista de suscriptos":"Eso es de Observer.","una operación abstracta":"Eso es de Strategy, Composite o Template Method."},"La clase guarda la única, nadie más puede crear, y hay una puerta para pedirla.",1],
 inst:L("Singleton",`El atributo ‹${i}: ${C}*› es de la clase, no de cada objeto.`,`    static ${C} *${i};`,{const:"Cambia una vez: cuando se crea.",virtual:"Es para operaciones que se redefinen."},"static: hay uno solo para toda la clase.","El orden es static Tipo * nombre ;"),
 ctor:L("Singleton",`El ‹constructor› va en la parte privada.`,`    ${C}();`,{void:"Un constructor no lleva tipo de retorno.","~":"Con ~ es el destructor.",static:"Se usa al crear un objeto: no es static."},"Si nadie de afuera puede usar new, solo la clase crea la única.","Una instrucción termina en ;."),
 get:L("Singleton",`La puerta: ‹${get}›, que se llama sin tener ningún objeto.`,`    static ${C} *${get}();`,{void:"Devuelve la instancia.",[i]:"Ese es el atributo."},`static, porque se llama ${C}::${get}().`,"El orden es static Tipo * nombre () ;"),
 def:L("Singleton",`En el .h quedó ‹static ${C} *${i};›. Ahí solo se declara.`,`${C} *${C}::${i} = NULL;`,{_:"static",new:"Se crea recién la primera vez que alguien la pide.",".":"Con una clase va ::, no un punto."},"Un atributo static se define una vez en el .cpp, afuera de toda función y sin repetir static.","El orden es Tipo * Clase :: atributo = valor ;"),
 mget:["Singleton",`${get} es la puerta: ‹siempre entrega la misma instancia›, y la primera vez la crea.`,`¿Qué hace ${get}? Ordená.`,["ver si todavía no existe","crearla","devolverla"],{"crear una nueva cada vez":"Dejaría de haber una sola.","vaciar las colecciones":"Se perderían los datos."},"Crear pasa una sola vez; devolver, siempre."],
 cget:cab(`En el .h quedó ‹static ${C} *${get}();›.`,`${C} *${C}::${get}() {`,{_:"static|;",void:"Devuelve la instancia."},"Tipo, Clase::nombre y los parámetros. Sin static."),
 si:L("Singleton","Se crea solo si ‹todavía no hay› instancia.",`    if (${i} == NULL)`,{_:"=","!=":"Entraría cuando ya existe."},"== compara, = asigna.","El orden es if ( a == b )"),
 crea:L("Singleton","La única instancia, ‹creada con new›.",`        ${i} = new ${C}();`,{_:"==","*":"El atributo ya está declarado: se usa solo su nombre.",return:"Se devuelve después, exista o no de antes."},"Puede usar el constructor privado porque está adentro de la clase.","El orden es nombre = new Clase () ;"),
 dev:ret("Devuelve la instancia, ‹recién creada o no›.",`    return ${i};`,{"*":"Con * sería el objeto. Devuelve el puntero.",new:"Crearía otra."},"Siempre la misma.")});
/* elegir el patrón: la necesidad unida al patrón. El diagrama aparece recién al responder */
const NEC={Singleton:"Una sola instancia",Strategy:"Varias formas que se cambian",Observer:"Avisar cuando algo cambia",Factory:"Elegir qué subtipo crear",Composite:"Simples y compuestos, tratados igual","Template Method":"Pasos fijos que otros completan"};
const PAT3=(l,q,p,malos,R,u)=>O("Elegir el patrón",l,q,[[`${NEC[p]}: ${p}`],...Object.entries(malos).map(([k,w])=>[`${NEC[k]}: ${k}`,w])],R,u);
return{K,NAV,DEP,HER,F2,O,W,L,dec,atr,col,cab,forv,ret,her,abs,S,PAT3}})();
const EJ3=[],ej3=(ex,o)=>EJ3.push(Object.assign({ex},o));
