const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs');const R=require('path').join(__dirname,'../estudiar/')+'/';const errs=[];
let html=fs.readFileSync(R+'index.html','utf8');
const dom=new JSDOM(html.replace(/<script src="([^"?]+)[^"]*"><\/script>/g,(m,s)=>'<script>'+fs.readFileSync(R+s,'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>'),{runScripts:'dangerously',url:'https://x.github.io/estudiar/',virtualConsole:new VirtualConsole().on('jsdomError',e=>errs.push(e.message))});
const PKS=process.argv.slice(2);
setTimeout(()=>{const w=dom.window;w.PKS=PKS;try{console.log(w.eval(`(()=>{const o=[];tab(3);if(SWM!=3)swMode(3);let ok=0,bad=0;
 SWC.filter(c=>c.s=="lg"&&c.bld&&PKS.some(p=>c.g.indexOf(p)==0)).forEach(c=>{SW={c,i:0,only:true,built:[],err:0};swDraw();let k=0;while(!SW.bs.done&&k<120){const b=SW.bs,X=c.bld.exp,e=X.find(x=>!b.pl.includes(x)&&(b.sel==null||x.ln==b.sel))||X.find(x=>!b.pl.includes(x));if(!e)break;const i=c.bld.bank.findIndex((q,j)=>!b.used[j]&&q.t==e.t&&(!q.ln||q.ln==e.ln));if(i<0){o.push("sin ficha "+e.t+" en "+c.g);break}swTile(i);k++}
  if(SW.bs.done&&!SW.bs.e)ok++;else{bad++;o.push("FALLA "+c.g+" err "+SW.bs.e)}
  if(/armar M1/.test(c.g))o.push("dibujo: "+(c.bld.kd?"":"")+V.textContent.match(/M1 = ⟨[^⟩]*⟩/)+" · "+(V.textContent.match(/F\\(△\\): ◦/)?"F(△) dibujada":"sin F"))});
 o.push("ok "+ok+" · fallan "+bad);return o.join("\\n")})()`))}catch(e){console.log("ERR",e.message)}console.log("errs",errs.slice(0,3));process.exit(0)},1500);
