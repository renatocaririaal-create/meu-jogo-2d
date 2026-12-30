const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('src/'+f+'.js','utf8');
function scene(){
 const c={p:{x:735,y:290,caveQuest:1,hammer:0,hp:150,armor:0,gold:0,items:{}},
 dist:(a,b)=>Math.hypot(b.x-a.x,b.y-a.y),dashTime:0,incoming:n=>n,t:0,battleScene:()=>'mina',strike:{},finishes:[],
 inArc:()=>true,connectBlade:()=>10,say(){},cues:[],golemCue64:(e,impact=false)=>c.cues.push(impact)};
 vm.runInNewContext(read('duelo64')+read('caverna-combate').split('function drawCaveEnemies')[0]+';resetCaveEnemies();this.all=caveEnemies;',c);
 assert.equal(c.all.filter(e=>e.mineWolf).length,3);
 for(const wolf of c.all.slice(0,3))wolf.hp=0;
 c.e=c.all[3];c.step=dt=>c.tickCaveEnemies(dt);return c;
}
for(const dt of [1/20,1/60,1/144]){
 for(const [radius,ds] of [[71,[70.99,71]],[99,[45.99,46,98.99,99]],[82,[81.99,82]]]){
  for(const d of ds){
   const c=scene(),e=c.e;
   c.step(dt);
   if(radius!==71){
     e.hp=150;c.hitCave(false,60);
     assert.ok(e.awake&&!e.warn&&e.nextRing64);
     e.nextRing64=radius===99;
     for(let i=0;!e.warn&&i<400;i++)c.step(dt);
   }
   assert.equal(e.radius,radius);
   c.p.x=e.x-d;
   const x=e.x;
   while(e.warn>0)c.step(dt);
   assert.equal(e.x,x);
   const miss=d>=radius||radius===99&&d<46;
   assert.equal(c.p.hp,miss?150:107);
   assert.equal(e.open64,miss?1.25:0);
   for(let i=0;i<.65/dt;i++)c.step(dt);
   assert.equal(c.p.hp,miss?150:107);
   if(miss)assert.equal(e.x,x);
   assert.deepEqual(c.cues,radius===71?[false,true]:[false,false,true]);
  }
 }
 const c=scene(),e=c.e;e.hp=150;c.hitCave(false,60);
 for(const r of [99,82,99]){
   c.p.x=e.x-50;
   for(let i=0;!e.warn&&i<400;i++)c.step(dt);
   assert.equal(e.radius,r);
   c.dashTime=.05;
   while(e.warn)c.step(dt);
   c.dashTime=0;
   assert.equal(e.open64,1.25);
   const hp=e.hp;
   c.hitCave(r===99,85);
   assert.equal(c.strike.shown,12+10);
   c.hitCave(false,60);
   assert.equal(e.hp,hp-32);
 }
 e.hp=17;e.open64=.01;
 assert.equal(c.golemHit64(e,false),22);
 assert.equal(c.finishes.length,1);
 assert.equal(c.golemHit64(e,false),10);
 const retry=scene();
 retry.step(dt);
 retry.p.x=680;
 while(retry.e.warn)retry.step(dt);
 for(let i=0;i<1.3/dt;i++)retry.step(dt);
 assert.equal(retry.e.open64,0);
 assert.equal(retry.golemHit64(retry.e,true),10);
 console.log(Math.round(1/dt),'Hz • 8 limites, transição, anel/círculo/anel, esquiva, ataque e expiração OK');
}
// Emule a ordem real do tick. motion consome tempo de esquiva antes do impacto.
const steps=[1/144,.034,1/60,.013,.03,.009];
for(let phase=0;phase<steps.length;phase++){
 for(const duration of [.01,.18]){
  const c=scene(),e=c.e;
  c.step(.01);
  let time=0,i=phase;
  const frame=()=>{
    const dt=steps[i++%steps.length];
    time+=dt;c.dashTime=Math.max(0,c.dashTime-dt);c.step(dt);
  };
  while(e.warn>.08)frame();
  c.dashTime=duration;
  while(e.warn)frame();
  const escaped=duration===.18;
  assert.equal(c.p.hp,escaped?150:107);
  assert.ok(time>=1.1&&time<=1.134);
  assert.deepEqual(c.cues,[false,true]);
  if(!escaped)continue;
  const impact=time;
  while(e.open64>0){
    assert.equal(e.warn,0);
    frame();
  }
  assert.ok(time-impact>=1.25-1e-9&&time-impact<1.285);
  assert.equal(c.golemHit64(e,true),10);
 }
}
console.log('12 esquivas simuladas com intervalos irregulares, 6 expirações OK');
// Utilize o cálculo de contato real, substituindo apenas a rolagem de dano e efeitos externos.
function rewardScene(){
 const c=scene(),blade=read('lamina');
 Object.assign(c,{strikeDamage:()=>10,landingShot:null,swing:null,sparks:[],chain:0,save:()=>!c.denied,
  grantXP:n=>(c.p.xp+=n,n),caveWon:()=>{c.victories++},victories:0});
 c.p.xp=0;c.e.open64=.5;c.e.awake=true;
 vm.runInNewContext(blade.slice(blade.indexOf('function connectBlade'),blade.indexOf('function drawHits'))+read('eco64'),c);
 return c;
}
for(const magic of [true,false]){
 for(const hp of [10,11,22,23]){
  const c=rewardScene();c.e.hp=hp;
  c.hitCave(magic,85);
  assert.equal(c.e.hp,hp-22);
  assert.equal(c.finishes.length,hp<=22?1:0);
  assert.equal(c.strike.shown,22);
  if(hp===23){
    assert.equal(c.p.gold,0);
    c.hitCave(magic,85);assert.equal(c.strike.shown,10);
  }
  c.hitCave(magic,85);
  assert.equal(c.victories,1);assert.equal(c.finishes.length,1);
  assert.equal(c.p.items['Núcleo de cristal'],1);
  assert.equal(c.p.gold,85);assert.equal(c.p.xp,75);
 }
}
console.log('8 finalizações por arma e magia, uma animação e um prêmio por vitória OK');
for(const hp of [10,22]){
 const c=rewardScene();
 c.e.hp=hp;c.denied=true;
 const prior={x:325,y:300};
 c.finishes.push(prior);
 c.hitCave(false,85);
 assert.equal(c.e.hp,1);assert.deepEqual(c.finishes,[prior]);
 assert.equal(c.victories,0);assert.equal(c.p.xp,0);assert.equal(c.p.gold,0);
 assert.equal(c.p.items['Núcleo de cristal'],undefined);
 c.denied=false;c.hitCave(false,85);
 assert.equal(c.finishes.length,2);assert.equal(c.victories,1);
 assert.equal(c.p.items['Núcleo de cristal'],1);assert.equal(c.p.gold,85);
}
console.log('2 reversões com efeito anterior preservado e nova tentativa OK');
