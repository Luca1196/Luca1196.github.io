const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs');const R=require('path').join(__dirname,'../estudiar/')+'/';
const P=JSON.parse(fs.readFileSync(process.env.PROG||'/tmp/progreso.json','utf8')).keys;
let html=fs.readFileSync(R+'index.html','utf8');
const pre='<script>'+Object.entries(P).map(([k,v])=>`localStorage.setItem(${JSON.stringify(k)},${JSON.stringify(v.d)});`).join("")+'</script>';
const dom=new JSDOM(html.replace('<head>','<head>'+pre).replace(/<script src="([^"?]+)[^"]*"><\/script>/g,(m,s)=>'<script>'+fs.readFileSync(R+s,'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>'),{runScripts:'dangerously',url:'https://x.github.io/estudiar/',virtualConsole:new VirtualConsole()});
setTimeout(()=>{console.log(dom.window.eval(`(()=>{if(SWM!=3)swMode(3);const t=erTxt(false);const i=t.indexOf("## Progreso");return t.slice(i,i+700)})()`));process.exit(0)},2000);
