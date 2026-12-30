const fs=require("fs"),assert=require("node:assert/strict"),read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
let p,msg;
const vendors=[{}, {x:2190,y:318}],resident=()=>({x:160,y:343}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),say=m=>{msg=m};
const {reward,heal,shop}=eval(read('historia65')+read('premio65')+read('economia58').split('function awardLens58')[0]+read('economia').split('function service')[0]+';({reward:windReward65,heal:windHeal65,shop:windLira65})');
function reset(){p={x:160,y:343,vale:{zone:1},wind65:1,pots:3,gold:37};msg=null}
for(const n of [2,3]){
 reset();const ok=reward(n);assert.equal(typeof ok,'function');assert.equal(msg,null);ok();assert.ok(msg);
 reward(5-n);reward(n);
 assert.deepEqual([p.wind65,p.pots,p.gold],[n,n===2?5:3,n===3?53:37]);
 for(let i=0;i<=10;i++){p.vale.zone=i;assert.equal(heal(),n===2&&i>=1&&i<=3?6:0)}
 for(const bad of [NaN,Infinity,-1,'2',Number.MAX_SAFE_INTEGER]){
   reset();p[n===2?'pots':'gold']=bad;reward(n);assert.equal(p.wind65,1)
 }
 reset();p.x+=70;reward(n);assert.equal(p.wind65,1);
 reset();p.vale.zone=7;reward(n);assert.equal(p.wind65,1);
}
for(const invalid of [0,'2',true,4,null]){reset();reward(invalid);assert.equal(p.wind65,1)}
for(const n of [0,1,2,3]){
 reset();Object.assign(p,vendors[1],{wind65:n});
 const cost=n===3?6:8;
 assert.equal(shop()[0],"Comprar poção • "+cost);
 p.gold=cost-1;shop()[1]();assert.equal(p.pots,3);assert.equal(p.gold,cost-1);
 p.gold=cost*2;const buy=shop()[1];buy();buy();assert.equal(p.gold,cost);assert.equal(p.pots,4);
 for(const change of [{x:2260},{vale:{zone:2}},{wind65:n===3?2:3},{pots:Number.MAX_SAFE_INTEGER},{gold:NaN}]){
   const before={...p},f=shop()[1];Object.assign(p,change);const expected={...p};f();assert.deepEqual(p,expected);p=before;
 }
}
console.log('OK Iara • 2 escolhas, cura nas zonas 0–10, limites, repetição, Lira e preços obsoletos')
reset();
const max=()=>240;
const power=eval(read('janela').split('function windowWitness')[0]+read('herbario-premio')+read('premio65')+';potionPower');
p.hp=80;
assert.equal(power(),50);
reward(2);
assert.equal(power(),56);
p.herb=3;p.vale.letter=3;p.vale.fair=2;p.lens58=3;p.ridge={silk:true};p.windowCase=5;
assert.equal(power(),126);p.hp++;assert.equal(power(),111);p.vale.zone=7;assert.equal(power(),105);
console.log('OK soma real • 50 → 56, 126 em emergência, 111 fora do limiar e 105 nas Estradas')
