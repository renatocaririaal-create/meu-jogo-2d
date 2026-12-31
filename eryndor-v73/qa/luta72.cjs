const assert=require("node:assert/strict"),fs=require("node:fs");
const src=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
const vale=src("vale");
let t=0,dashTime=0,count=0,p,valeFoes;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),incoming=x=>x,aviso72=e=>{count++;assert.equal(e.wind,e.delay)};
const strike={},companyHit=()=>{},hasWin=()=>false,sheltered60=()=>false,landingShot=null,inArc=()=>true,connectBlade=()=>10;
const [step,hit]=eval(src("luta72")+vale.slice(vale.indexOf("function hitVale"),vale.indexOf("function valeLabel"))+";[trilhaStep72,hitVale]");
function start(id,d=20){
 p={x:100+d,y:345,hp:100,armor:0,vale:{zone:1}};
 const e={id,x:100,y:345,home:100,hp:200,max:200,wind:0,wait:0};
 valeFoes=[e];dashTime=0;return e;
}
for(const dt of [1/30,1/60,1/120]){
 function tick(e){t+=dt;step(e,dt)}
 for(const id of [4,5,6]){
  for(const mode of ["stay","dash","walk"]){
   const e=start(id);
   tick(e);const target=e.tx,n=count;
   assert.equal(target,id===4?100:120);
   while(e.wind>0){
    if(mode==="dash"&&e.wind<.1)dashTime=.07;
    if(mode==="walk"&&e.delay-e.wind>.25)p.x+=dt*104;
    tick(e);assert.equal(e.tx,target);
   }
   assert.equal(count,n);
   if(id===5)assert.equal(e.x,target);
   assert.equal(p.hp,mode==="stay"?100-[14,24,40][id-4]:100);
   assert.equal(e.open>t,mode!=="stay");
   p.x=e.x;hit(false,80);
   assert.equal(e.hp,mode==="stay"?190:175);
   if(mode!=="stay"){assert.equal(strike.shown,25);t=e.open;hit(true,80);assert.equal(e.hp,165)}
  }
 }
 const e=start(6,0);
 tick(e);assert.equal(e.move72,"Raízes");e.hp=90;
 while(e.wind>0)tick(e);
 while(e.wait>0)tick(e);
 assert.equal(e.move72,"Abalo");assert(e.rage72);
 while(e.wind>0){if(e.delay-e.wind>.4)p.x+=104*dt;tick(e)}
 assert.equal(p.hp,60,"fuga após 400 ms");
}
console.log("OK",count,"avisos, 30/60/120 Hz");
