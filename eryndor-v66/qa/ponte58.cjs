// node qa/ponte58.cjs [../v57/src/combate.js] — ensaio isolado a 60 Hz
const fs=require("fs"),vm=require("vm"),assert=require("assert");
const source=fs.readFileSync('src/duelo63.js','utf8')+fs.readFileSync(process.argv[2]||"src/combate.js","utf8");
function run(x,dead=[]){
 const p={x,y:355,hp:10000,dead,armor:0};
 const ctx={p,t:0,tickSnare(){},dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),snare:null,dashTime:0,walk:false,direction:[1,0],incoming:n=>n,guarding:()=>false,clamp:(n,a,b)=>Math.min(b,Math.max(a,n))};
 vm.runInNewContext(source+';this.pack=enemies',ctx);
 const [frog,bloom,flank]=ctx.pack;
 let near=1e3,overlap=0,attacks=[0,0,0],flankX=1e3;
 for(let i=0;i<720;i++){
  ctx.t=i/60;
  const prev=ctx.pack.map(e=>e.warn);
  ctx.updateEnemies(1/60);
  for(let j=0;j<3;j++)if(!prev[j]&&ctx.pack[j].warn)attacks[j]++;
  if(frog.warn&&bloom.warn)overlap++;
  flankX=Math.min(flankX,flank.x);
  near=Math.min(near,ctx.dist(frog,bloom));
 }
 return {x,dead,near:Math.round(near),overlap,attacks,flankX:Math.round(flankX)};
}
const results=[run(700),run(740),run(761),run(740,[0]),run(796),run(664)];
console.table(results);
if(!process.argv[2]){
 for(const r of results.slice(0,3)){
  assert(r.overlap===0&&r.attacks[0]&&r.attacks[1]&&!r.attacks[2]);
  assert(r.near>=45);
 }
 assert(results[3].attacks[1]&&results[4].attacks[2]);
 assert(!results[5].attacks.some(Boolean));
}
