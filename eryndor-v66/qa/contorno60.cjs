const fs=require("fs"),vm=require("vm"),assert=require("assert");
const c={p:{vale:{}},vh:540,clamp:(n,a,b)=>Math.min(b,Math.max(a,n))};
vm.runInNewContext(["abrigos60","arquivo60"].map(n=>fs.readFileSync("src/"+n+".js","utf8")).join("\n"),c);
const {p,shelterMove60:step}=c;
for(const z of [2,3]){
 p.vale.zone=z;
 const ice=z===2,sign=ice?-1:1,cx=ice?350:510;
 let entries=0,returns=0,reach=0;
 for(let x=60;x<=850;x++){
  p.x=x;p.y=343;
  for(let j=0;j<60;j++)step(0,sign*4);
  if(ice?p.y<253:p.y>435)entries++;
  if(c.atArchive60())reach++;
  for(let j=0;j<50;j++)step(0,-sign*4);
  if(p.y>=253&&p.y<=435)returns++;
 }
 console.log({z,entries,returns,reach});
 assert.equal(entries,ice?163:211);assert.equal(returns,791);
 for(const d of [-1,1])for(const inc of [.25,1,6,18]){
  p.x=cx;p.y=343;
  for(let i=0;i<200/inc;i++)step(0,sign*inc);
  for(let i=0;i<200/inc;i++)step(d*inc,0);
  for(let i=0;i<200/inc;i++)step(d*inc,-sign*inc);
  assert(p.y>=253&&p.y<=435);
 }
 for(const vh of [292,420,540]){
  c.vh=vh;p.x=cx;p.y=ice?150:506;
  assert(c.atArchive60());
  const screenY=p.y-c.valeCamera60(true);
  assert(screenY>.4*vh&&screenY<.62*vh);
 }
}
for(const [x,y] of [[350,150],[510,506]]){
 p.x=x;
 for(let py=y-32;py<=y+35;py++){
  p.y=py;
  const bottom=y-22-c.pageLift60(x,y)+2+9;
  assert(bottom<=py-40);
 }
 let prev=0;
 for(let dx=96;dx>=0;dx--){
  p.x=x+dx;p.y=y;
  const v=c.pageLift60(x,y);
  assert(v>=prev&&v-prev<1.2);prev=v;
 }
}
console.log("OK altura e suavidade dos livros");
