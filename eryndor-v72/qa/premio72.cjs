const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=name=>fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8');
const ctx=vm.createContext({
  Image:class{},dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  resident:i=>{assert.equal(i,1);return {x:500,y:300}},
  marketWords72:()=>'',dialog:(_,line,actions)=>ctx.actions=actions,
  say:msg=>ctx.msg=msg,hasWin:i=>!!(ctx.p.vale.victories&(1<<i))
});
vm.runInContext(['feira','carga72','premio72','historia72'].map(src).join('\n'),ctx);
const bram=vm.runInContext('vendors[0]',ctx),max=Number.MAX_SAFE_INTEGER;
function start(){
  ctx.p={gold:10,pots:3,carga72:0,x:2000,y:318,vale:{zone:1,fair:2,moss:1,victories:112}};
  ctx.tradeFair(bram);
  return ctx.actions.find(([name])=>name==='Receber 90 moedas')[1];
}
const claim=start();
const receipt=claim();
assert.equal(ctx.p.gold,100);
assert.equal(ctx.p.vale.moss,2);
assert.equal(claim(),undefined);
receipt();
assert.match(ctx.msg,/90 moedas/);
assert.equal(ctx.p.gold,100);
ctx.openCargo72();
assert.equal(ctx.grantCargo72(),false);
Object.assign(ctx.p,{x:500,y:300});
assert.equal(ctx.grantCargo72(),true);
assert.equal(ctx.grantCargo72(),false);
assert.equal(ctx.p.pots,5);
assert.equal(ctx.p.carga72,2);
function reject(fn,expected){
  const before=structuredClone(ctx.p);
  assert.equal(fn(),expected);
  assert.deepEqual(ctx.p,before);
}
for(const change of [p=>p.x+=70,p=>p.y-=70,p=>p.vale.zone=0,p=>p.vale.moss=0,
  p=>p.vale.fair=1,p=>p.vale.victories=48,p=>p.vale.victories=-1,p=>p.vale.victories='64',p=>p.vale={...p.vale}]){
  const pay=start();change(ctx.p);reject(pay,undefined);
}
start();
reject(()=>ctx.grantBram72(ctx.p.vale,{...bram}),false);
function pending(){
  start();Object.assign(ctx.p,{x:500,y:300,carga72:1});ctx.p.vale.moss=2;
}
for(const change of [p=>p.x+=70,p=>p.vale.zone=0,p=>p.vale.moss=1,p=>p.carga72=0,p=>p.carga72='1']){
  pending();change(ctx.p);reject(ctx.grantCargo72,false);
}
for(const value of [NaN,Infinity,-1,0.5,'2',null,undefined,max,max-1]){
  const pay=start();ctx.p.gold=value;reject(pay,undefined);
  pending();ctx.p.pots=value;reject(ctx.grantCargo72,false);
}
const pay=start();ctx.p.gold=max-89;reject(pay,undefined);
ctx.p.gold--;pay();assert.equal(ctx.p.gold,max);
pending();ctx.p.pots=max-2;assert.equal(ctx.grantCargo72(),true);assert.equal(ctx.p.pots,max);
pending();ctx.p.pots=max-1;ctx.manifesto72();
const deliver=ctx.actions.find(([label])=>label==="Fornos comunitários")[1];
deliver()();assert.match(ctx.msg,/2 poções/);assert.equal(ctx.p.carga72,1);
ctx.p.pots--;deliver()();assert.equal(ctx.p.pots,max);assert.equal(ctx.p.carga72,2);
reject(deliver,undefined);
console.log('OK Bram +90 e Nilo +2, repetição, distância, estado, saldos e limites');
const invalid=start();
ctx.p.vale.victories=192;
invalid();
assert.equal(ctx.p.gold,10);
assert.equal(ctx.p.vale.moss,1);
