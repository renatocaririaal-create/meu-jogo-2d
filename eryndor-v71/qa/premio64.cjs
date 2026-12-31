const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const read=n=>fs.readFileSync('src/'+n+'.js','utf8');
const p={q:4,caveQuest:2,gold:9,items:{"Núcleo de cristal":1},lv:2,hp:50,signal64:0,coast:false,beacon:false};
const world={p,say:s=>{world.note=s},atBeacon:()=>true};
vm.runInNewContext('const '+read('estado').split('\n').find(l=>l.includes('max = () =>')).trim().slice(0,-1)+';this.max=max;'+read("hud71")+read("inventario")+read('premio64'),world);
world.grantRune64()();
assert.equal(p.gold,129);assert.equal(p.hp,120);
p.coast=true;p.beacon=true;p.signal64=2;
assert.equal(world.grantSignal64(),true);
assert.equal(world.grantSignal64(),false);
assert.equal(p.hp,126);
Object.assign(world,{weapons:['espada'],armors:['couro'],itemIcon:()=>'',dmg:()=>20});
p.blade=0;p.armor=0;
assert.match(world.stock(),/Farol \+6 de vida máxima/);
assert.match(world.stock(),/Lembrança da mina/);
assert.equal(world.grantRune64(),undefined);assert.equal(p.gold,129);
for(const wrong of [{coast:false},{harbor:true},{inCave:true},{vale:{zone:1}},{beacon:false},{caveQuest:2},{signal64:0},{signal64:1},{hp:0}]){
  world.p={...p,signal64:2,...wrong};
  const snapshot=JSON.stringify(world.p);
  assert.equal(world.grantSignal64(),false);
  assert.equal(snapshot,JSON.stringify(world.p));
}
world.p={...p,hp:91,signal64:2};
world.atBeacon=()=>false;assert.equal(world.grantSignal64(),false);
world.atBeacon=()=>true;assert.equal(world.grantSignal64(),true);
assert.equal(world.p.hp,97);
for(const wrong of [{q:3},{caveQuest:1},{items:{}},{gold:-1},{gold:Number.MAX_SAFE_INTEGER},{gold:1.2}]){
  world.p={...p,caveQuest:2,...wrong};
  const snapshot=JSON.stringify(world.p);
  world.grantRune64();assert.equal(snapshot,JSON.stringify(world.p));
}
world.p={...p,items:{"Núcleo de cristal":3}};
vm.runInNewContext(read("premio64"),world);
assert.equal(world.p.gold,129);assert.equal(world.p.items['Runa do eco'],1);assert.equal(world.p.items['Núcleo de cristal'],1);
console.log('OK Mira, 6 recusas de entrega, 10 recusas de sinal, cura parcial e cheia, mochila e retomada');
