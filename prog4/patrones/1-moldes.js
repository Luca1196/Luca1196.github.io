/* EJERCICIO 1 COMPLETO (modelo de dominio y restricciones · DSS, memoria y DataTypes): MOLDES de las ideas y de los dibujos.
   Luca, 02/01/2027: «quedó excelente. Hazlo con el resto de ejercicios 1 y reemplaza esas tarjetas viejas». Formato probado antes en un prototipo con Jul26.
   Cada prueba es un archivo de datos (1-jul26.js, 1-p26.js…) que recorre la letra frase por frase y llama a estos moldes. Para cambiar un formato se
   toca SOLO este archivo o js/ejercicio1.js. Una pantalla = una idea; un patrón = un grupo de ideas (una clase con lo suyo, un mensaje del DSS).
   IDEA {c carencia, l frases de la letra (‹lo que se resalta al responder›), q pregunta, R por qué, D dibujo(v): v.h hueco · v.L lista · v.f respondida, y
     ops [[texto, porqué si está mal]], la primera es la correcta (se decide) · o ok piezas en orden / set piezas en cualquier orden, con
     bank {pieza de más: porqué} y def porqué si el orden o la cuenta falla (se escribe) · tb otras respuestas que también valen}
   - Donde la letra y la oficial admiten dos lecturas, tb acepta las dos y R lo dice. Nunca se marca mal algo defendible.
   - Las restricciones van con opciones: se redactan de varias formas válidas. Atributos, multiplicidades, parámetros y DataTypes, con piezas. */
const U1=(()=>{
const K=(n,at,st)=>dClase(n,{at,st}),
 R=(a,ma,mb,b,t="aso")=>uDiag([[["a",a],["b",b]]],[{a:"a",b:"b",t,ma,mb}]),
 AC=(a,ma,mb,b,x)=>uDiag([[["a",a],["b",b]],[["x",x]]],[{a:"a",b:"b",t:"aso",ma,mb},{a:"x",b:0,t:"ac"}]),
 H=(p,h)=>dHereda(p,h),F=(...x)=>`<div class="fila" style="justify-content:space-around">${x.join("")}</div>`,
 /* ciclo: tres clases, dos caminos */
 TRI=(t,a,b,ma,mb,ca,cb,ba,bb,comp)=>`<div class="todo"><svg viewBox="0 0 340 128" role="img" aria-label="${t}, ${a} y ${b} unidas entre sí"><path d="M140,28L60,98M200,28L280,98M105,112H230"/>${comp?'<path class="ll" d="M140,28l-10,2l-4,10l10,-2Z"/>':""}${[[115,4,110,t],[10,98,95,a],[225,98,110,b]].map(([x,y,w,n])=>`<rect x="${x}" y="${y}" width="${w}" height="26"/><text class="t" x="${x+w/2}" y="${y+17}">${n}</text>`).join("")}${[[comp?104:108,42,ma],[comp?36:56,90,mb],[224,42,ca],[278,90,cb],[109,126,ba],[212,126,bb]].map(([x,y,m])=>`<text class="m" x="${x}" y="${y}">${m}</text>`).join("")}</svg></div>`;
/* MODELO ENTERO: C = {clase: [x, y, atributos, «estereotipo»]}; L = [[a, b, ma, mb, tipo, dx]] tipo: aso·comp·agr·gen (hijas a un costado)·hij (hijas abajo)·ac (b = nº de línea). Cada línea
   sale recta si las cajas se enfrentan y si no en L (horizontal desde a, vertical hasta b). dx corre la línea para que no se encimen. */
function MODELO(w,h,C,L){let s="",t="";const B={};
 Object.entries(C).forEach(([n,[x,y,at=[],st]])=>{const W=Math.max(n.length*6.7+12,...at.map(a=>a.length*6.35+9),62),Hh=(st?28:17)+(at.length?at.length*12.5+5:0);B[n]={x,y,w:W,h:Hh};const y0=y+(st?27:16);
  t+=`<rect x="${x}" y="${y}" width="${W}" height="${Hh}"/>${st?`<text class="st" x="${x+W/2}" y="${y+10}">${st}</text>`:""}<text class="t" x="${x+W/2}" y="${y+(st?22:12)}">${n}</text>${at.length?`<path d="M${x},${y0}h${W}"/>`:""}${at.map((a,i)=>`<text x="${x+4}" y="${y0+12+i*12.5}">${esc(a)}</text>`).join("")}`});
 const mid=[],M=(x,y,m,anc)=>{if(m)s+=`<text class="m" x="${x}" y="${y}"${anc?` text-anchor="${anc}"`:""}>${m}</text>`};
 L.forEach(([a,b,ma,mb,tp="aso",d=0],i)=>{const A=B[a];if(tp=="ac"){const m=mid[b],cx=A.x+A.w/2,cy=A.y+A.h/2,p=Math.abs(m[0]-cx)<=A.w/2?[m[0],m[1]>cy?A.y+A.h:A.y]:[m[0]>cx?A.x+A.w:A.x,Math.min(Math.max(m[1],A.y+6),A.y+A.h-6)];s+=`<path class="pu" d="M${p}L${m}"/>`;return}
  const Z=B[b];if(tp=="gen"){const hx=A.x+A.w/2+d,zx=Z.x+12,up=Z.y>A.y;s+=`<path d="M${hx},${up?A.y+A.h+12:A.y-12}V${Z.y+Z.h/2}${hx<Z.x?`H${Z.x}`:`H${Z.x+Z.w}`}"/><path class="tr" d="M${hx},${up?A.y+A.h:A.y}l-6,${up?12:-12}h12Z"/>`;return}
  if(tp=="hij"){const hx=A.x+A.w/2,y=A.y+A.h,zx=Z.x+Z.w/2+d;s+=`<path d="M${hx},${y+12}V${y+22}H${zx}V${Z.y}"/><path class="tr" d="M${hx},${y}l-6,12h12Z"/>`;return}
  const x0=Math.max(A.x,Z.x),x1=Math.min(A.x+A.w,Z.x+Z.w),y0=Math.max(A.y,Z.y),y1=Math.min(A.y+A.h,Z.y+Z.h);let p,q,ver;
  if(x1-x0>8){const x=(x0+x1)/2+d,ab=Z.y>A.y;p=[x,ab?A.y+A.h:A.y];q=[x,ab?Z.y:Z.y+Z.h];ver=1;s+=`<path d="M${p}L${q}"/>`;mid[i]=[x,(p[1]+q[1])/2];const u=ab?1:-1;M(x+5,p[1]+(ab?12:-4)+(/comp|agr/.test(tp)?u*10:0),ma);M(x+5,q[1]+(ab?-4:12),mb)}
  else{const de=Z.x>A.x,u=de?1:-1;if(y1-y0>8){const y=(y0+y1)/2+d;p=[de?A.x+A.w:A.x,y];q=[de?Z.x:Z.x+Z.w,y];s+=`<path d="M${p}L${q}"/>`;mid[i]=[(p[0]+q[0])/2,y];M(q[0]-u*4,y-4,mb,de?"end":"")}
   else{const y=A.y+A.h/2+d,x=Z.x+Z.w/2,ab=Z.y>A.y;p=[de?A.x+A.w:A.x,y];q=[x,ab?Z.y:Z.y+Z.h];s+=`<path d="M${p}H${x}V${q[1]}"/>`;mid[i]=[(p[0]+x)/2,y];M(x+5,q[1]+(ab?-4:12),mb)}
   M(p[0]+u*(/comp|agr/.test(tp)?18:4),p[1]-4,ma,de?"":"end")}
  if(/comp|agr/.test(tp)){const c=tp=="comp"?"ll":"tr";s+=ver?`<path class="${c}" d="M${p}l-5,${q[1]>p[1]?8:-8}l5,${q[1]>p[1]?8:-8}l5,${q[1]>p[1]?-8:8}Z"/>`:`<path class="${c}" d="M${p}l${q[0]>p[0]?8:-8},-5l${q[0]>p[0]?8:-8},5l${q[0]>p[0]?-8:8},5Z"/>`}});
 return`<div class="todo"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Modelo de dominio completo">${s+t}</svg></div>`}
const lis=s=>s.split("|"),arr=l=>[].concat(l);
/* ---------- moldes de ideas ---------- */
const O=(c,l,q,ops,R,D)=>({c,l:arr(l),q,ops,R,D}), /* decidir */
 A=(l,cl,set,bank,R,D)=>({c:"Qué es atributo",l:arr(l),q:`¿Qué atributos lleva ${cl}?`,set:lis(set),bank,R,D:D||(v=>K(cl,v.L))}),
 T=(l,cl,n,t,bank,R,ya=[])=>({c:"Sintaxis del atributo",l:arr(l),q:"¿Cómo se escribe ese atributo?",ok:[n,":",t],bank:Object.assign({"=":"El tipo se separa con dos puntos."},bank),def:"El orden es nombre : Tipo.",R:R||"nombre : Tipo.",D:v=>K(cl,[...ya,v.h])}),
 E=(l,en,set,bank,R)=>({c:"Sintaxis del enum",l:arr(l),q:`¿Qué lleva adentro el enum ${en}?`,set:lis(set),bank,R:R||"Arriba «enum» y el nombre; abajo, los valores.",D:v=>K(en,v.L,"«enum»")}),
 /* multiplicidad: se escribe en el extremo de b (lado b) o de a. otra = lo que ya está en el otro extremo */
 M=(l,q,a,b,lado,ok,R,def,{otra="",tb,t,dib}={})=>({c:"Multiplicidad",l:arr(l),q,ok:ok.match(/\.\.|./g),mu:1,bank:{},def,R,tb:tb&&[tb],D:dib||(v=>lado=="b"?R2(a,otra,v.h,b,t):R2(a,v.h,otra,b,t))}),
 R2=(a,ma,mb,b,t)=>R(K(a),ma,mb,K(b),t),
 UN=(l,set,bank,R)=>({c:"Unicidad en el sistema",l:arr(l),q:"¿Qué datos son únicos en el sistema?",set:lis(set),bank,R:R||"Uno por cada «que lo identifica» o «único». El dibujo no lo dice: va como restricción."}),
 UR=(l,que,due,R)=>O("Unicidad: global o dentro de otro",l,`¿Qué se escribe sobre ${que}?`,[[`Es único dentro de su ${due}`],["Es único en todo el sistema",`Otro ${due} puede tener el mismo.`],["Nada: el dibujo ya lo dice","El dibujo no dice qué atributo identifica."]],R||`Se repite en otro ${due}: la unicidad es relativa.`),
 UG=(l,que,otro,R)=>O("Unicidad: global o dentro de otro",l,`¿Qué se escribe sobre ${que}?`,[["Es único en el sistema"],[`Es único dentro de cada ${otro}`,"Dice menos: no se repite en todo el sistema."],["Nada: ya lo dice el dibujo","El dibujo no dice qué atributo identifica."]],R||"Identifica en todo el sistema: se escribe como restricción.");
/* ---------- DSS ---------- */
/* mensaje {op, pa:"a: T|b: U", re, no}; los dibujos salen de ahí */
const ms=(m,o={})=>({t:`${m.op}(${o.p??(m.pa?lis(m.pa).join(", "):"")})${(o.r??m.re)?": "+(o.r??m.re):""}`,nota:(o.n??m.no)||""}),
 fr=(f,g,...M)=>({fr:f,g,M}),sep=s=>({sep:s}),
 DS=(M,act)=>dDss(M).replace("</svg>Actor","</svg>"+(act||"Actor")),
 dss=act=>{const d=M=>DS(M,act),en=(w,x)=>d(w?[w(x)]:[x]);return{
  d, /* dibujar */
  act:(l,ops,R)=>O("Quiénes aparecen",l,"¿Qué dos líneas de vida van?",[[`${act} y :Sistema`],...ops,[`${act} y :Controlador`,"El controlador es una decisión de diseño: acá todavía no existe."]],R||"El actor de un lado y el sistema entero del otro."),
  pri:(l,m,ok,ops,R)=>O("Qué es un mensaje",l,"¿Cuál es el primer mensaje?",[[ok],...ops],R||`Hay mensaje cuando el actor le da algo al sistema. El nombre lo elegís vos: ${m.op}.`,v=>d(v.f?[{t:`${m.op}(…)`}]:[])),
  par:(l,m,bank,R,w)=>({c:"Parámetros del mensaje",l:arr(l),q:`¿Qué parámetros lleva ${m.op}?`,set:lis(m.pa),bank,R,D:v=>en(w,ms(m,{p:v.L.join(", "),r:"",n:""}))}),
  sin:(l,m,ops,R,w)=>O("Parámetros del mensaje",l,`¿Qué parámetros lleva ${m.op}?`,[["Ninguno"],...ops],R,v=>en(w,{t:`${m.op}(${v.f?"":"?"})`})),
  ret:(l,m,bank,R,w)=>{const dt=m.re.match(/Set\((.*)\)/)[1];return{c:"Retorno del mensaje",l:arr(l),q:`¿Qué retorna ${m.op}?`,ok:["Set","(",dt,")"],bank,def:"Se listan varios: Set(…), con lo que se muestra de cada uno.",R:R||`Lista varios: un conjunto de DataTypes, ${m.re}.`,D:v=>en(w,ms(m,{p:m.pa?"…":"",r:v.h,n:""}))}},
  re1:(l,m,ops,R,w)=>O("Retorno del mensaje",l,`¿Qué retorna ${m.op}?`,[[m.re||"Nada"],...ops],R,v=>en(w,ms(m,{p:m.pa?"…":"",r:v.f?m.re||"":"?",n:""}))),
  nom:(l,m,ops,R)=>O("Mensaje o retorno",l,"¿Cómo se dibuja esta frase?",[[`Es el retorno de ${m.op}`],...ops],R||"«El sistema lista» o «muestra» es lo que retorna el mensaje anterior.",()=>d([{t:`${m.op}(…)`}])),
  mem:(l,m,ok,ops,R,w)=>O("Memoria del Sistema",l,`¿Qué recuerda el Sistema después de ${m.op}?`,[[ok],...ops],R,v=>en(w,ms(m,{n:v.f?(m.no||""):"recuerda …"}))),
  dt:(l,n,set,bank,R)=>({c:"Qué lleva el DataType",l:arr(l),q:`¿Qué lleva ${n}?`,set:lis(set),bank,R,D:v=>K(n,v.L,"«DataType»")})}};
const DT=(n,at)=>K(n,lis(at),"«DataType»"),EN=(n,at)=>K(n,lis(at),"«enum»");
/* fragmento que va, con las razones de siempre */
const FRA={loop:"Es para lo que se repite.",opt:"Es para un solo camino, que pasa o no pasa.",alt:"Es para elegir entre caminos distintos."};
const frag=(l,ok,mal,R)=>O("Fragmento: loop, opt o alt",l,"¿En qué fragmento va?",[[ok],...Object.entries(mal)],R);
/* cierre confirmar / cancelar */
const cierre=(D,alta,c,x,l,o={})=>[
 frag(l,"alt",{opt:"Hay dos caminos, cada uno con su mensaje.",loop:"Se decide una sola vez.",Ninguno:"Dibujados seguidos, pasarían los dos."},"Dos caminos que se excluyen: alt, con una línea punteada entre los dos."+(o.nota||"")),
 O("Guarda del fragmento",l,"¿Qué lleva la segunda parte del alt?",[["Su propia guarda: quiere cancelar"],["Nada: es lo que sobra","La guarda dice cuándo se toma ese camino."],["La misma guarda que la primera","Los dos caminos pasarían a la vez."]],"Cada camino lleva su guarda. También vale [else].",v=>D.d([fr("alt","quiere confirmar",{t:c.op+"()"},sep(v.f?"quiere cancelar":"?"),{t:x.op+"()"})])),
 ...(o.pc||[D.sin([l,o.rec],c,o.ops,"Todo lo que hace falta ya se recuerda.")]),
 O("Cierre: alta y memoria",o.lc||l,"¿Qué hace el Sistema al confirmar?",[[`Da de alta ${alta} y libera la memoria`],[`Da de alta ${alta} y guarda la memoria`,"Lo recordado ya no sirve: también se libera."],["Recuerda que está confirmado","Queda registrado, no en la memoria del caso de uso."]],"Lo recordado pasa a lo que se da de alta, y la memoria se libera.",v=>D.d([ms(c,{n:v.f?c.no:"…"})])),
 O("Cierre: alta y memoria",l,"¿Qué hace el Sistema al cancelar?",[["Libera la memoria"],[`Da de alta ${alta} como cancelado`,"Si cancela, no se registra nada."],["Nada","Quedaría recordado lo de esta vez."]],"No se registra nada, pero la memoria se libera igual.",v=>D.d([ms(x,{n:v.f?x.no:"…"})]))];
return{K,R,R2,AC,H,F,TRI,MODELO,O,A,T,E,M,UN,UR,UG,ms,fr,sep,DS,dss,DT,EN,frag,cierre,lis}})();
/* una prueba: G = grupos {n nombre, p "A"|"B", I ideas, fin() lo resuelto en ese grupo, ds lista del DSS hasta ahí, dt DataTypes del grupo} */
const EJ1=[],ej1=(ex,o)=>EJ1.push(Object.assign({ex},o));
