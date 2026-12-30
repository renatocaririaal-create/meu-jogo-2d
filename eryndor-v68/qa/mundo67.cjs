// Verifica o percurso sobre a malha dos salões com o próprio cálculo do motor.
const fs=require("fs"),assert=require("assert/strict"),vm=require("vm");
for(const zone of [2,3]){
 const p={x:90,y:343,vale:{zone}};
 const move=vm.runInNewContext(fs.readFileSync("src/abrigos60.js","utf8")+"\nshelterMove60",{p,clamp:(x,a,b)=>Math.min(b,Math.max(a,x))});
 const ice=zone===2,x=ice?350:510,end=ice?124:524;
 const walk=(a,b)=>{
   for(let j=0;j<810&&(p.x!==a||p.y!==b);j++)move(Math.max(-1,Math.min(1,a-p.x)),Math.max(-1,Math.min(1,b-p.y)));
   assert.deepEqual([p.x,p.y],[a,b]);
 };
 walk(x,343);
 walk(x,end);
 move(0,ice?-4:4);
 assert.equal(p.y,end);
 for(const d of [1,-1]){
    for(let j=0;j<140;j++)move(d,0);
    assert.equal(p.x,x+d*(ice?45:106*Math.sqrt(1-(89/96)**2)));
    walk(x,end);
 }
 walk(x,343);
 walk(850,343);
 walk(850,253);
 move(4,-5);
 assert.deepEqual([p.x,p.y],[850,253]);
 walk(850,435);
 move(4,5);
 assert.deepEqual([p.x,p.y],[850,435]);
 walk(60,435);walk(60,253);walk(60,343);
 console.log(zone,"centro, extremos do abrigo, arena e retorno OK");
}
