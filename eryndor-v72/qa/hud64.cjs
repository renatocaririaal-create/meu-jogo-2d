const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const e={boss:true,hp:130,x:300,y:300,awake:true,ring64:true,inner64:46,radius:99,warn:.8};
const p={x:300,y:300,signal64:1,beacon:true,caveQuest:1};
const ctx={p,caveEnemies:[e],dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),atBeacon:()=>Math.hypot(p.x-180,p.y-315)<65};
vm.runInNewContext(['duelo64','hud64'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n'),ctx);
vm.runInNewContext(fs.readFileSync("src/hud62.js","utf8").split("function skyGoal62")[0],ctx);
for(const [d,tip] of [[45,"centro"],[46,"Aproxime"],[78,"Afaste"],[99,"fora"],[170,"←"],[-170,"→"]]){
 p.x=e.x+d;
 assert(ctx.mineLabel64().includes(tip),ctx.mineLabel64());
}
p.x=360;e.ring64=false;e.radius=71;e.awake=false;
assert.match(ctx.mineLabel64(),/• I<.*Afaste/);
p.x=371;assert.match(ctx.mineLabel64(),/fora/);
e.warn=0;e.open64=.6;assert.match(ctx.mineLabel64(),/Revide/);
p.x=420;assert.match(ctx.mineLabel64(),/Avance/);
e.open64=0;e.nextRing64=true;assert.match(ctx.mineLabel64(),/anel/);
e.nextRing64=false;assert.match(ctx.mineLabel64(),/círculo/);
p.caveQuest=2;assert.match(ctx.mineLabel64(),/Mira/);
p.caveQuest=3;ctx.hammerHint=()=>"martelo";assert.match(ctx.mineLabel64(),/martelo/);
p.x=640;assert.match(ctx.coastLabel64(),/Sinais ←/);
p.x=90;assert.match(ctx.coastLabel64(),/Sinais →/);
p.x=180;p.y=410;assert.match(ctx.coastLabel64(),/Sinais ↑/);
p.y=333;
for(p.signal64=0;p.signal64<3;p.signal64++)assert(ctx.coastLabel64().includes(p.signal64+"/3</small>Observar o mar"));
assert.match(ctx.coastLabel64(),/Elden/);
p.beacon=false;assert.match(ctx.coastLabel64(),/Examinar farol/);
console.log("OK • 14 cenários da Mina e 8 de Lúmen");
