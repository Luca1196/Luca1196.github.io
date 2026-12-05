const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs');const R=require('path').join(__dirname,'../estudiar/')+'/';const errs=[];
let html=fs.readFileSync(R+'index.html','utf8');
const dom=new JSDOM(html.replace(/<script src="([^"?]+)[^"]*"><\/script>/g,(m,s)=>'<script>'+fs.readFileSync(R+s,'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>'),{runScripts:'dangerously',url:'https://x.github.io/estudiar/',virtualConsole:new VirtualConsole().on('jsdomError',e=>errs.push(e.message))});
setTimeout(()=>{const w=dom.window;try{console.log(w.eval(`(()=>{const o=[];SWC.filter(c=>c.s=="lg"&&c.pre&&c.pre.length).forEach(c=>{const pr=c.pre.filter(x=>/probar/.test(x.g));o.push(c.g.split(" · ").slice(0,2).join(" · ")+": "+c.pre.length+" pre, "+pr.length+" pruebas")});
 const pk=SWC.find(c=>/^Jul26 · Ej. 4/.test(c.g)&&c.pre);const r=swStartBlk(pk);o.push("arranca: "+r.c.g+" | sigue: "+SPACK.slice(0,4).map(x=>x.g.split(" · ").pop()).join(" / "));
 o.push("ids lg únicos: "+(new Set(SWC.filter(c=>c.s=="lg").map(c=>c.id)).size==SWC.filter(c=>c.s=="lg").length));return o.join("\\n")})()`))}catch(e){console.log("ERR",e.message)}console.log("errs",errs.slice(0,3));process.exit(0)},1500);
