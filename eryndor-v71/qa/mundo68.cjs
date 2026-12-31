const vm=require("node:vm"),assert=require("node:assert/strict"),fs=require("node:fs");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
const p={vale:{zone:8},x:421,y:385,nest68:1},noop=()=>{};
let depth=0,eggs=0,tags=0;
const c={p,t:1,clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),g:{save(){depth++},restore(){assert(depth-->0)},translate:noop,scale:noop,rotate:noop},shape:noop,ellipse(x,y,w,h,col){if(col==="#ebc796")eggs++},waySign:noop,glow:noop,tag(){tags++},ink:"",cream:""};
vm.runInNewContext(read("mundo61")+read("mundo68"),c);
c.silkTrail68();c.prismWalk68();
for(p.nest68 of [0,1,2])c.drawNest68();
assert.equal(tags,1);assert.equal(eggs,3);assert.equal(depth,0);
function walk(x,y){
 const a=p.x,b=p.y,n=Math.ceil(Math.hypot(x-a,y-b)/3);
 for(let j=1;j<=n;j++){
  const X=a+(x-a)*j/n,Y=b+(y-b)*j/n;
  c.movePass61(X-p.x,Y-p.y);
  assert(Math.hypot(p.x-X,p.y-Y)<1e-6);
 }
}
const path=[[421,385],[433,443],[460,488],[474,533],[464,583],[417,607],[355,602],[417,607],[460,605],[439,660],[402,703],[331,714],[272,703],[196,692]];
for(const point of path)walk(...point);
Object.assign(p,{x:239,y:672});
for(const point of path.reverse().slice(1))walk(...point);
console.log("OK Serra • ida, volta, pintura e três estados do ninho");
