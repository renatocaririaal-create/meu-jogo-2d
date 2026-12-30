const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8');
let buttons=[],modal={hidden:true},card={append(el){buttons.push(el)}},toast={};
const ctx={
  valleyTowns:["Trevo","Aster","Brumas","Solária"],clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),
  document:{createElement(){return {isConnected:true}}},
  $:id=>({card,modal,toast}[id]||{style:{}}),
  prices:new Map(),relics:[],weapons:[],armors:[],room:null,ally:{},
  structuredClone,paused:()=>!modal.hidden,stampArt(){},t:2,strike:{},
  connectBlade:()=>20,max:()=>100,valeTarget:()=>target,resident:i=>({i}),dist:()=>0,
  hasWin:i=>!!(ctx.p.vale.victories&(1<<i)),
  save:()=>{if(!writable)return false;disk=structuredClone(ctx.p);return true}
};
let disk,writable=false,target={i:3},success=0;
vm.runInNewContext([read('premio67'),read('duelo62'),read('sentinelas'),read('historia67'),read('interface-menus').split('let packTab')[0]].join('\n'),ctx);
const fresh=()=>({x:1660,vale:{zone:1,victories:5},pots:1,hp:80,alloy67:false});
for(let victories=0;victories<16;victories++){
  ctx.p=fresh();ctx.p.vale.victories=victories;
  assert.equal(ctx.claimAlloy67(),(victories&5)===5);
}
ctx.p=fresh();
for(target of [undefined,{i:0},{i:1},{i:2}])assert.equal(ctx.claimAlloy67(),false);
target={i:3};
for(const pots of [-1,0.1,"1",Number.MAX_SAFE_INTEGER-1]){
  ctx.p.pots=pots;
  assert.equal(ctx.claimAlloy67(),false);assert.equal(ctx.p.pots,pots);
}
ctx.p=fresh();
ctx.p.vale.zone=4;assert.equal(ctx.claimAlloy67(),false);
ctx.p=fresh();
function click(){
  buttons=[];
  ctx.dialog('Ravi','',[['Liga',()=>ctx.claimAlloy67()?()=>success++:undefined]]);
  buttons[0].onclick();buttons[0].onclick();
}
click();assert.deepEqual(ctx.p,fresh());assert.equal(success,0);
writable=true;click();assert.equal(success,1);assert.equal(disk.pots,3);assert.equal(disk.alloy67,true);
ctx.p=structuredClone(disk);click();assert.equal(disk.pots,3);assert.equal(success,1);
for(const id of [0,2,1,3])for(const hp of [80,98,100])for(const active of [true,false]){
  ctx.p.hp=hp;ctx.p.alloy67=active;
  const e={id,openUntil:3},h=active&&[0,2].includes(id)?Math.min(5,100-hp):0;
  assert.equal(ctx.sentinelDamage(e,false),29);
  assert.equal(ctx.strike.shown,29);
  assert.equal(toast.textContent,'Brecha aproveitada · +45%'+(h?' · +'+h+' PV':''));
  assert.equal(ctx.sentinelDamage(e,true),20);assert.equal(ctx.p.hp,hp+h);
}
console.log('OK • vitórias, Ravi, reversão, reenvio, recarga, dano e cura');

ctx.p=fresh();
for(writable of [false,true]){
  buttons=[];ctx.alloyTalk67();
  buttons.find(b=>b.textContent.includes('centro')).onclick();
  assert.equal(ctx.p.pots,writable?3:1);
  assert.equal(ctx.p.alloy67,writable);
  assert.equal(card.innerHTML.includes('+2 poções'),writable);
}
console.log('OK • resposta real do diálogo de Ravi e falha de gravação');
ctx.finishes=[];ctx.battleScene=()=>4;
for(const echo of [true,false])for(const hp of [80,98,100])for(const active of [true,false])for(const foeHp of [25,100]){
  ctx.p.hp=hp;ctx.p.alloy67=active;
  const e={id:3,i:2,echo,hp:foeHp,openUntil:3},h=active?Math.min(5,100-hp):0;
  toast.textContent='';
  assert.equal(ctx.vesperDamage62(e,echo),29);
  assert.equal(ctx.strike.shown,29);
  if(h||foeHp>29)assert.equal(toast.textContent,'Brecha aproveitada · +45%'+(h?' · +'+h+' PV':''));
  assert.equal(ctx.vesperDamage62(e,echo),20);assert.equal(ctx.p.hp,hp+h);
}
assert.equal(ctx.finishes.length,12);
console.log('OK • Vésper e Eco diário, golpes finais, limite e consumo da brecha');
