const fs=require("fs"),vm=require("vm"),assert=require("node:assert/strict");
const p={bruma:{wins:7,oath:2},star62:2,x:300,y:254};
let depth=0,coords,paths,reduced=false,msg;
const noop=()=>{},c={p,t:0,cream:"ivory",ink:"black",wood:"brown",secretPath:()=>"Classe",dialog:(_,s)=>msg=s,
 hero:noop,tag:noop,ellipse:noop,box:noop,glow:noop,matchMedia:()=>({matches:reduced}),
 shape:d=>{assert(!/NaN|undefined/.test(d));paths.push(d)},
 g:{save(){depth++},restore(){assert(depth-->0)},translate(x,y){assert(Number.isFinite(x+y));coords.push([x,y])}}};
vm.runInNewContext(["npc69","cora62","anais"].map(n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8")).join("\n"),c);
function draw(x,t){
 p.x=x;c.t=t;coords=[];paths=[];
 const before=JSON.stringify(p);c.drawCora62();assert.equal(depth,0);assert.equal(JSON.stringify(p),before);
 return coords[1];
}
for(const [stage,key] of ["golpes","Dois furos","Gume","Égide"].entries()){
 p.drill69=stage;c.libraryTalk();assert(msg.includes(key)&&/Cedro.*Classe.*Arsenal/.test(msg));
 for(let i=0;i<600;i++)draw(310,i/60);
 for(const t of [.4,.9,1.5]){
  const far=draw(600,t),close=draw(310,t);
  assert(close[1]<far[1]);
 }
 draw(600,5);assert(paths.some(d=>d.includes("Q3 -18")));
 draw(360,5);assert(!paths.some(d=>d.includes("Q3 -18")));
 reduced=true;assert.deepEqual(draw(340,0),draw(340,9));reduced=false;
}
console.log("OK Cora • 4 memórias, aproximação, 2400 quadros, movimento reduzido");
