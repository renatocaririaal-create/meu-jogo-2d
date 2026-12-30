const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const read=file=>fs.readFileSync(__dirname+"/../src/"+file+".js","utf8");
const buttons=[],modal={},card={append:b=>buttons.push(b)},toast={};
let disk,writable=false;
const ctx={t:0,
  p:{x:355,y:602,vale:{zone:8,days:0},ridge:{silk:true},nest68:1},
  structuredClone,prices:new Map(),relics:[],weapons:[],armors:[],room:null,ally:{},
  $:id=>({card,modal,toast}[id]||{style:{}}),paused:()=>!modal.hidden,
  document:{createElement:()=>({isConnected:true})},stampArt(){},nearBell61:()=>false,
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  save(){if(!writable)return false;disk=structuredClone(ctx.p);return true}
};
vm.runInNewContext(["serra","premio68","ninho68","interface-menus"].map(n=>read(n).split("let packTab")[0]).join("\n"),ctx);
const fresh=structuredClone(ctx.p),M=Number.MAX_SAFE_INTEGER;
function unchanged(fn){
  const before=structuredClone(ctx.p);
  fn();
  assert.deepEqual(structuredClone(ctx.p),before);
}
for(const patch of [{x:403},{vale:{zone:9}},{nest68:"1"},{nest68:0},{nest68:2},
  ...[0,1,false,"true"].map(silk=>({ridge:{silk,fish:0}})),
  ...[-1,1.1,"0",NaN,M-1,M].map(fish=>({ridge:{silk:true,fish}}))]){
  ctx.p={...structuredClone(fresh),...patch};
  unchanged(()=>assert.equal(ctx.returnEggs68(),false));
}
ctx.p=structuredClone(fresh);
ctx.p.ridge.fish=M-2;
assert.equal(ctx.returnEggs68(),true);
assert.equal(ctx.p.ridge.fish,M);
ctx.p=structuredClone(fresh);
function deliver(){
  buttons.length=0;
  ctx.dialog("Íris","",[["Devolver",ctx.returnEggs68]]);
  buttons[0].onclick();buttons[0].onclick();
}
unchanged(deliver);
writable=true;
deliver();
assert.equal(disk.ridge.fish,2);
assert.equal(disk.nest68,2);
ctx.p=structuredClone(disk);
unchanged(deliver);
unchanged(()=>ctx.gather68(true));
const mine=()=>{ctx.p.x=1125;ctx.p.y=279;ctx.ridgeTalk()};
const fish=()=>{ctx.p.x=774;ctx.p.y=364;ctx.ridgeTalk()};
for(let day=0;day<9;day++){
  ctx.p.vale.days=day;
  const before=structuredClone(ctx.p.ridge);
  writable=false;
  mine();fish();
  assert.deepEqual(structuredClone(ctx.p.ridge),before);
  writable=true;
  mine();fish();
  assert.equal(disk.ridge.ore-before.ore,2+Math.floor(day/3));
  assert.equal(disk.ridge.fish-before.fish,1+Math.floor(day/3));
  assert.equal(disk.ridge.miner,day+1);
  assert.equal(disk.ridge.angler,day+1);
  ctx.p=structuredClone(disk);
  unchanged(()=>{mine();fish()});
}
for(const key of ["miner","ore","mined","days","angler","fish","fished"]){
  for(const value of [-2,0.5,NaN,"0",M+1,...(key==="days"?[]:[M])]){
    ctx.p=structuredClone(fresh);
    (key==="days"?ctx.p.vale:ctx.p.ridge)[key]=value;
    const fishing=["angler","fish","fished"].includes(key);
    Object.assign(ctx.p,fishing?{x:774,y:364}:{x:1125,y:279});
    unchanged(fishing?fish:mine);
  }
}
for(const [silk,nest68] of [[true,0],[true,1],[true,"2"],[1,2],[false,2]]){
  ctx.p=structuredClone(fresh);
  ctx.p.ridge.silk=silk;ctx.p.nest68=nest68;
  mine();
  assert.equal(ctx.p.ridge.ore,1);
}
console.log("Íris • entrega única, falhas, limites e 9 dias de coletas OK");
