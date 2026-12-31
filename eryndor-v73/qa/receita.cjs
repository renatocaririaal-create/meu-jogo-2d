const fs=require('fs'), assert=require('node:assert/strict');
const load=name=>fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8');
const p={vale:{},pots:2,gold:7,items:{},x:0,y:0},max=()=>300,resident=i=>({x:0,y:0}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const {claim,terms,power}=eval(load('premio65')+load('janela').split('function windowWitness')[0]+load('herbario-premio')+';({claim:claimLesson,terms:flaskTerms,power:potionPower})');
let count=0,won=0;
for(const x of [0,69,70,99,NaN])for(const zone of [0,1,2])for(const letter of [0,2,3])for(const herb of [0,1,2,3,'2']){
  Object.assign(p,{x,herb,vale:{zone,letter}});
  const ok=(x<70&&zone===1&&letter===3&&herb===2);
  assert.equal(claim(),ok);
  assert.equal(claim(),false);
  assert.equal(p.herb,ok?3:herb);
  assert.deepEqual([p.pots,p.gold,p.items],[2,7,{}]);
  count++;won+=Number(ok);
}
console.log(count,won);
Object.assign(p,{herb:3,vale:{zone:2,letter:3}});
for(const hp of [100,101]){
  p.hp=hp;
  assert.equal(power(),hp===100?65:50);
  assert.equal(terms(),"Poção • até 50 PV. Com 1/3 de vida ou menos, até 65 PV.");
}
Object.assign(p,{windowCase:5,ridge:{silk:true}});
p.vale.fair=2;
assert.equal(power(),100);
p.hp=100;
assert.equal(power(),115);
assert.match(terms(),/100 PV.*115 PV/);
console.log(terms());
