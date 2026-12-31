const fs=require("fs"),vm=require("vm"),assert=require("assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
const p={vale:{zone:0},time:12,x:421,y:385},noop=()=>{};
let actor,title,line,light;
const c={p,t:0,hero:(...args)=>actor=args,dialog:(a,b)=>{title=a;line=b},potionPower:()=>75,
 g:{save:noop,restore:noop,translate:noop,rotate:noop},ellipse:noop,tag:noop,shape:noop,box:noop,glow:(x,y,r,col)=>light=col,
 ink:"black",cream:"white",nearBell61:()=>false,nearNest68:()=>false,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)};
vm.createContext(c);
vm.runInContext(["serra","npc68","fios"].map(read).join("\n"),c);
p.vale.zone=8;
assert.notEqual(c.ridgeNear(),"Falar com Íris");
p.ridge.silk=true;
for(const [step,word] of [[undefined,"Bolsa de Íris"],[0,"Bolsa de Íris"],[1,"Ninho de seda"],[2,"devolveu"]]){
 p.nest68=step;
 for(const time of [5,6,19,20])for(const raid of [false,true]){
  p.time=time;p.ridge.raid=raid;
  const before=JSON.stringify(p);
  for(c.t=0;c.t<12;c.t+=.25){
   c.drawIris68();c.ridgeTalk();
   assert(line.includes(word)&&line.includes("75"));assert.equal(line.includes("Saqueador"),raid);
   if(raid)assert.equal(light,"#ff7645aa");
   if(!raid&&(time===5||time===20))assert(title.includes("Vigília"));
   assert(c.dist(p,{x:actor[0],y:actor[1]})<=11);
   assert.equal(actor[0],421);assert(!actor[4]);
   assert.equal(JSON.stringify(p),before);
  }
 }
}
p.x=510;p.time=12;p.ridge.raid=false;
for(const [t,x,walk] of [[1,410,false],[5,421,true],[8,432,false],[11,421,true]]){c.t=t;c.drawIris68();assert.equal(actor[0],x);assert.equal(actor[4],walk)}
p.x=460;assert.notEqual(c.ridgeNear(),"Falar com Íris");p.x=459.99;assert.equal(c.ridgeNear(),"Falar com Íris");
console.log("OK 1536 quadros de Íris, memória e invasão");
