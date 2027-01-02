/* UML DIBUJADO (pedido de Luca, 17/12: «que se rendericen las líneas punteadas, la cardinalidad saliendo de la caja, los - y +,
   para irlos asentando en la memoria»). Las cajas son HTML (así los huecos siguen siendo botones); las líneas, flechas y triángulos
   los dibuja conectar() en un SVG encima, después de que la tarjeta está en pantalla. Las multiplicidades se ubican pegadas a la caja.
   Tipos de línea: aso (sin flecha) · nav (flecha abierta) · doble · dep (punteada con flecha: «local», «parameter») · gen (herencia,
   triángulo hueco) · ac (clase de asociación, punteada a la mitad de otra línea) · q (todavía no se eligió) · comp y agr (rombo lleno o hueco, del lado de a). */
const VIS=s=>String(s).replace(/^([+\-#~])\s*/,'<b class="vis">$1</b> ');
const dClase=(n,{st,at,op,abs}={})=>`<div class="uc"><div class="h">${st?`<i>${st}</i>`:""}<span${abs?' class="abs"':""}>${n}</span></div>${at||op?`<div class="a">${(at||[]).map(x=>`<div>${VIS(x)}</div>`).join("")}</div>`:""}${op?`<div class="a">${op.map(x=>`<div>${VIS(x)}</div>`).join("")}</div>`:""}</div>`;
/* F = filas de cajas [[id, html], …]; L = líneas {a, b, t, ma, mb, m}. ma, mb y m son HTML (pueden ser huecos). */
function uDiag(F,L,cl=""){const lab=[];L.forEach((l,i)=>["ma","mb","m"].forEach(e=>{if(l[e])lab.push(`<span class="mu" data-i="${i}" data-e="${e}">${l[e]}</span>`)}));
 const G=L.map(({a,b,t})=>({a,b,t}));return`<div class="uml ${cl}" data-l='${JSON.stringify(G)}'>${F.map(f=>`<div class="uf">${f.map(([id,h])=>`<div class="uk" data-u="${id}">${h}</div>`).join("")}</div>`).join("")}<svg class="lin" aria-hidden="true"></svg>${lab.join("")}</div>`}
const caja=n=>/class="uc"/.test(n)?n:dClase(n);
const dAso=(a,ma,mb,b,{dep,punta}={})=>uDiag([[["a",caja(a)],["b",caja(b)]]],[{a:"a",b:"b",t:dep?"dep":punta?"nav":"aso",ma,mb}]);
const dHereda=(base,hijos)=>uDiag([[["p",base]],hijos.map((h,i)=>["h"+i,h])],hijos.map((_,i)=>({a:"h"+i,b:"p",t:"gen"})),"her");
/* A —— B con la clase de asociación X colgando de la línea (punteada). Ext = [id, html, mx, my] otra clase pegada a X (1 — *). */
const dAsocClase=(A,ma,mb,B,X,ext)=>uDiag([[["a",caja(A)],["b",caja(B)]],[["x",caja(X)]].concat(ext?[["e",caja(ext[0])]]:[])],[{a:"a",b:"b",t:"aso",ma,mb},{a:"x",b:0,t:"ac"}].concat(ext?[{a:"x",b:"e",t:"aso",ma:ext[1],mb:ext[2]}]:[]));
/* flecha del DCD con el tipo puesto como hueco: la línea cambia cuando se elige ⟶ o ⇢ */
const tipoDe=h=>/⇢/.test(h)&&/hu ya/.test(h)?"dep":/⟶/.test(h)&&/hu ya/.test(h)?"nav":"q";
const dFlecha=(a,vt,vm,vb)=>uDiag([[["a",caja(a)],["b",caja(vb)]]],[{a:"a",b:"b",t:tipoDe(vt),mb:vm,m:vt}]);
/* opciones de MO que nombran una notación: se dibujan al lado del texto */
function miniDib(t){if(typeof PICTO!="undefined"&&PICTO[t])return PICTO[t];const m=(a,b,l)=>uDiag([[["a",dClase(a)],["b",dClase(b)]]],[l],"mini"),A="A",B="B",x=String(t);let s;
 if(/^Flecha llena, con (\S+)/.test(x))return m(A,B,{a:"a",b:"b",t:"nav",mb:x.match(/con (\S+)/)[1]});
 if(/^Flecha punteada|^⇢$/.test(x))return m(A,B,{a:"a",b:"b",t:"dep"});if(/^⟶$/.test(x))return m(A,B,{a:"a",b:"b",t:"nav"});
 if(/^Para los dos lados/.test(x))return m(A,B,{a:"a",b:"b",t:"doble"});if(s=x.match(/^Solo de (\S+) a (\S+)/))return m(s[1],s[2],{a:"a",b:"b",t:"nav"});
 if(/^(Clase de asociación|Como en el dominio)/.test(x))return uDiag([[["a",dClase(A)],["b",dClase(B)]],[["x",dClase("X")]]],[{a:"a",b:"b",t:"aso"},{a:"x",b:0,t:"ac"}],"mini");
 if(/^Clase común/.test(x))return uDiag([[["a",dClase(A)],["x",dClase("X")],["b",dClase(B)]]],[{a:"a",b:"x",t:"nav"},{a:"x",b:"b",t:"nav"}],"mini");
 return""}
/* COMUNICACIÓN COMO EN EL EXAMEN (nota de Luca, 19/12: «ver el mensaje anterior renderizado, como en un examen, sin relleno»).
   M = mensajes {n,f,t,c,r,o,p,s}. Cada objeto es una caja (la colección, apilada); cada par emisor → receptor, un link con sus mensajes
   numerados y una flechita del lado del texto; el estereotipo, pegado al receptor. */
const cajaObj=n=>`<div class="uc obj${/\*\s*$/.test(n)?" multi":""}"><div class="h">${esc(n.replace(/\s*\*\s*$/,""))}</div></div>`;
const etiq=m=>[m.n,m.c,m.r,m.o+m.p].filter(Boolean).join(" ");
/* un objeto por variable («do» y «do:Docente» son el mismo); la colección y los anónimos, por su clase. Filas por quién manda a quién. */
/* Diagrama de comunicación como árbol vertical (19/12): un objeto por fila, colgando de quien le manda, con la línea y
   su flechita a la izquierda y el mensaje abajo de la caja. En un celular de 390 px los objetos lado a lado no entraban:
   las etiquetas se pisaban con las cajas. Es CSS puro (listas anidadas), así que no se sale del borde. */
function dCom(M){if(!M.length)return"";const O=[],clave=n=>/^\w+:/.test(n)?n.split(":")[0]:n.trim(),
 id=n=>{const k=clave(n);let i=O.findIndex(o=>o.k==k);if(i<0){O.push({k,n,hijos:[],msj:[],otros:[]});i=O.length-1}else if(n.length>O[i].n.length)O[i].n=n;return i};
 const padre={},etq=m=>etiq(m)+(m.s?" «"+m.s.replace(/[«»]/g,"")+"»":"");M.forEach(m=>{const a=id(m.f),b=id(m.t);if(a==b){O[b].otros.push("↺ "+etq(m));return}
  if(padre[b]==null&&b!=0&&!O[b].hijos.includes(a)&&!(function sube(x){return x==b||(padre[x]!=null&&sube(padre[x]))})(a)){padre[b]=a;O[a].hijos.push(b)}
  if(padre[b]==a)O[b].msj.push(etq(m));else O[b].otros.push("desde "+O[a].k+": "+etq(m))});
 const rama=i=>{const o=O[i],t=o.msj.concat(o.otros);return`<li>${padre[i]!=null?'<span class="fl"></span>':""}${cajaObj(o.n)}${t.length?`<div class="cm">${t.map(esc).join("<br>")}</div>`:""}${o.hijos.length?`<ul>${o.hijos.map(rama).join("")}</ul>`:""}</li>`};
 return`<ul class="ctree">${O.map((_,i)=>i).filter(i=>padre[i]==null).map(rama).join("")}</ul>`}
/* el mensaje que se arma: dos cajas con huecos, el link con su flechita y la etiqueta abajo, en el orden del examen */
const dNuevo=v=>uDiag([[["a",`<div class="uc obj"><div class="h">${v("f")}</div></div>`],["b",`<div class="uc obj"><div class="h">${v("t")}</div></div>`]]],[{a:"a",b:"b",t:"msg"}],"com nuevo")+`<div class="etq">${v("n")} ${v("c")} ${v("r")} ${v("o")}${v("p")} ${v("s")}</div>`;
/* --- geometría --- */
function conectar(raiz){(raiz||document).querySelectorAll(".uml").forEach(U=>{const L=JSON.parse(U.dataset.l),R=U.getBoundingClientRect(),S=U.querySelector("svg.lin");if(!R.width)return;
 const bx=id=>{const r=U.querySelector(`[data-u="${id}"] .uc`).getBoundingClientRect();return{x:r.left-R.left,y:r.top-R.top,w:r.width,h:r.height}},seg=[],ya=new Set();let s="";
 const mid=(a0,a1,b0,b1)=>{const lo=Math.max(a0,b0),hi=Math.min(a1,b1);return lo<hi-8?[(lo+hi)/2,(lo+hi)/2]:[(a0+a1)/2,(b0+b1)/2]};
 const linea=(p,q,dash,cl="")=>`<path class="${cl}" d="M${p[0]},${p[1]}L${q[0]},${q[1]}"${dash?` stroke-dasharray="${dash}"`:""}/>`;
 const punta=(q,p)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,ux=(q[0]-p[0])/d,uy=(q[1]-p[1])/d,f=(a)=>[q[0]-10*(ux*Math.cos(a)-uy*Math.sin(a)),q[1]-10*(uy*Math.cos(a)+ux*Math.sin(a))],l=f(.5),r=f(-.5);return`<path d="M${l}L${q}L${r}" fill="none"/>`};
 L.forEach((l,i)=>{if(l.t=="ac")return;const a=bx(l.a),b=bx(l.b);let p,q;
  if(l.t=="gen"){p=[a.x+a.w/2,a.y];q=[b.x+b.w/2,b.y+b.h];const y=(b.y+b.h+14+a.y)/2;s+=`<path d="M${p}L${p[0]},${y}L${q[0]},${y}L${q[0]},${q[1]+14}"/>`;if(!ya.has(l.b)){ya.add(l.b);s+=`<path class="tri" d="M${q}L${q[0]-9},${q[1]+14}L${q[0]+9},${q[1]+14}Z"/>`}seg[i]=[p,q];return}
  if(a.x+a.w<=b.x+2||b.x+b.w<=a.x+2){const iz=a.x<b.x,[ya_,yb]=mid(a.y,a.y+a.h,b.y,b.y+b.h);p=[iz?a.x+a.w:a.x,ya_];q=[iz?b.x:b.x+b.w,yb]}
  else{const ar=a.y<b.y,[xa,xb]=mid(a.x,a.x+a.w,b.x,b.x+b.w);p=[xa,ar?a.y+a.h:a.y];q=[xb,ar?b.y:b.y+b.h]}
  seg[i]=[p,q];s+=linea(p,q,l.t=="dep"?"6 4":l.t=="q"?"2 5":"",l.t=="q"?"q":"");if(/nav|dep|doble/.test(l.t))s+=punta(q,p);if(l.t=="msg"){const d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,ux=(q[0]-p[0])/d,uy=(q[1]-p[1])/d,hor=Math.abs(ux)>=Math.abs(uy),nx=hor?0:(q[0]-p[0]<-4?-1:1),ny=hor?-1:0,c=[(p[0]+q[0])/2+nx*7,(p[1]+q[1])/2+ny*7],a=[c[0]-ux*11,c[1]-uy*11],b=[c[0]+ux*11,c[1]+uy*11];s+=`<path d="M${a}L${b}"/>`+punta(b,a)}if(l.t=="doble")s+=punta(p,q);if(l.t=="comp"||l.t=="agr"){const d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,x=(q[0]-p[0])/d,y=(q[1]-p[1])/d;s+=`<path style="fill:var(--${l.t=="comp"?"fg":"card"})" d="M${p}l${8*x-5*y},${8*y+5*x}l${8*x+5*y},${8*y-5*x}l${-8*x+5*y},${-8*y-5*x}Z"/>`}});
 L.forEach((l,i)=>{if(l.t!="ac"||!seg[l.b])return;const[p,q]=seg[l.b],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],x=bx(l.a);s+=linea(m,[x.x+x.w/2,x.y],"6 4");seg[i]=[m,[x.x+x.w/2,x.y]]});
 S.setAttribute("viewBox",`0 0 ${R.width} ${R.height}`);S.setAttribute("width",R.width);S.setAttribute("height",R.height);S.innerHTML=s;
 /* multiplicidades: pegadas a su caja. La de a, arriba de la línea (o a la derecha); la de b, abajo (o a la izquierda): así no se pisan aunque la línea sea corta */
 U.querySelectorAll(".mu").forEach(e=>{const g=seg[+e.dataset.i];if(!g)return;let[p,q]=g;if(e.dataset.e=="mb")[p,q]=[q,p];const d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,ux=(q[0]-p[0])/d,uy=(q[1]-p[1])/d,w=e.offsetWidth,h=e.offsetHeight,hor=Math.abs(ux)>=Math.abs(uy);let x,y;
  if(e.dataset.e=="m"){const c=[(p[0]+q[0])/2,(p[1]+q[1])/2],k=U.classList.contains("com")?12:0,kv=k?22:0;[x,y]=hor?[c[0]-w/2,c[1]-h-3-k]:q[0]-p[0]<-4?[c[0]-6-kv-w,c[1]-h/2]:[c[0]+6+kv,c[1]-h/2]}
  else{const rb=/comp|agr/.test(JSON.parse(U.dataset.l)[+e.dataset.i].t)&&e.dataset.e=="ma"?19:5,A=[p[0]+ux*rb,p[1]+uy*rb];const o=e.dataset.e=="ma";[x,y]=hor?[ux>0?A[0]:A[0]-w,o?A[1]-h-2:A[1]+3]:[o?A[0]+5:A[0]-w-5,uy>0?A[1]:A[1]-h]}
  if(e.dataset.e=="m")e.style.textAlign=hor?"center":q[0]-p[0]<-4?"right":"left";e.style.left=Math.round(x)+"px";e.style.top=Math.round(y)+"px";e.style.visibility="visible"})})}
addEventListener("resize",()=>conectar());
