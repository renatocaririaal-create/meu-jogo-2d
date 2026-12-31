const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/../src/'+n+'.js','utf8');
const p={vale:{zone:5,days:2},lv:2,armor:1},events=[];
const s={p,t:0,dashTime:0,dist:(a,b)=>Math.hypot(b.x-a.x,b.y-a.y),
 clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),max:()=>100,
 vesperSound62:e=>events.push('aviso'),vesperImpact73:(e,miss)=>events.push(miss?'errou':'contato'),
 guarding:()=>s.t-s.guardStart<.62,guardStart:-2,lunaGuard:v=>v,foxAbsorb:v=>v,
 say(){},playAction(){},connectBlade:()=>20,finishes:[],battleScene:()=>5};
const arts=read('artes');
vm.runInNewContext(['mundo62','duelo62','bruma','premio67','vitoria67'].map(read).join('\n')+
 arts.slice(arts.indexOf('function incoming'),arts.indexOf('function defenseHUD'))+
 '\nstrike={};',s);
let e;
function tick(dt,x=0,y=0){
 s.t+=dt;s.dashTime=Math.max(0,s.dashTime-dt);s.moveSky62(x*104*dt,y*104*dt);s.vesperStep62(e,dt);
}
function begin(phase,x=525,y=343,days=2,echo=true){
 Object.assign(p,{x,y,hp:100,alloy67:false});p.vale.days=days;
 Object.assign(p.bruma,{oath:echo?1:0,wins:echo?7:3});
 s.spawnBruma();e=s.valeFoes[0];s.dashTime=0;s.guardStart=-2;events.length=0;
 Object.assign(e,{phase,x:Math.max(260,x),y,wait:0});tick(.01);
 assert.deepEqual(events,['aviso']);assert.equal(e.wind,e.delay);
}
function finish(missed){
 while(e.wind>0)tick(.02);
 assert.deepEqual(events,['aviso',missed?'errou':'contato']);
 assert.equal(e.openUntil,missed?s.t+1.28:0);
 assert.equal(e.missed73,missed);
}
// Reação após 320 ms. Caminhe em direção à parte mais larga do piso.
const irregular=[.05,.013,.034,.009,.016,.024];
let cases=0,fail=[0,0,0];
for(const hz of [20,30,60,120,144,0])for(const x of [210,260,410,537,690,800,850]){
 for(const scale of [-1,-.6,0,.6,1])for(const phase of [0,1,2]){
  begin(phase,x,343+scale*s.skyHalf62(x));
  let time=0,i=0;
  while(e.wind>0){
   const dt=hz?1/hz:irregular[i++%irregular.length];
   const walk=time>=.32;
   tick(dt,walk&&phase?(x<=537?1:-1):0,walk&&!phase?(scale<=0?1:-1):0);
   time+=dt;
  }
  if(p.hp!==100||!e.missed73)fail[phase]++;
  cases++;
 }
}
console.log(cases,'rotas, falhas por golpe',fail);
assert.deepEqual(fail,[0,0,0]);
// Dia troca durante a mira. Verifique as duas diagonais do X e as duas bordas da faixa.
let limits=0;
for(const day of [2,3])for(const sx of [-1,1])for(const sy of [-1,1]){
 for(const phase of [0,1,2])for(const delta of [-.01,0,.01]){
  begin(phase,537,343,day);
  const slope=day===2?.42:-.42;
  assert.equal(e.slope73,phase===0?slope:0);
  assert.equal(e.cross73,phase===2);
  p.vale.days++;
  p.x+=sx*(phase===0?35:phase===1?0:17);
  p.y+=(phase===0?slope*(p.x-e.tx):0)+sy*([28,55,65][phase]+delta);
  assert.equal(s.vesperSafe73(e),delta>=0,JSON.stringify([phase,sx,sy,day,delta]));
  finish(delta>=0);
  assert.equal(p.hp,delta>=0?100:75);limits++;
 }
}
console.log(limits,'limites, dois sentidos e mudança de dia OK');
for(const phase of [0,1,2]){
 begin(phase);while(e.wind>.12)tick(.02);s.guardStart=s.t;finish(false);
 assert.equal(p.hp,100);assert(s.counterEnd>s.t);
 begin(phase);while(e.wind>.36)tick(.02);s.guardStart=s.t;finish(false);assert.equal(p.hp,92);
 begin(phase);while(e.wind>.08)tick(.02);s.dashTime=.12;finish(true);
 s.dashTime=0;p.alloy67=true;p.hp=94;
 assert.equal(s.vesperDamage62(e,false),29);assert.equal(p.hp,99);
 assert.equal(s.vesperDamage62(e,true),20);assert.equal(p.hp,99);
 for(const state of ['aviso','brecha','contato']){
  begin(phase);
  if(state!=='aviso'){if(state==='brecha')p.x+=90;finish(state==='brecha')}
  const hp=p.hp,signals=events.length;
  p.x=209;tick(.01);
  assert.equal(e.phase+e.wind+e.openUntil+e.slope73,0);
  assert(!e.cross73&&!e.repeat62&&!e.line&&e.impact===null&&e.missed73===null);
  assert.equal(events.length,signals);assert.equal(p.hp,hp);
  p.x=e.x;for(let i=0;i<9;i++)tick(.05);
  assert.equal(events.length,signals);tick(.04);tick(.02);
  assert(e.line&&e.wind>0);assert.equal(events.length,signals+1);
 }
}
begin(2);p.x+=68;p.y+=68;finish(false);assert.equal(p.hp,75);
for(const phase of [0,1]){
 begin(phase,520,343,3,false);
 assert.equal(e.delay,.82);assert(!e.cross73&&!e.slope73);
 p.x+=68;if(phase===0)p.y+=27;
 finish(phase===1);assert.equal(p.hp,phase===1?100:75);
}
console.log('Defesas, esquivas, liga, 9 recuos, diagonais perigosas e primeira luta OK');
// O mesmo Eco volta com 1 PV após falha. A vitória consome o dia uma vez.
begin(2);p.x+=48;finish(true);e.hp=28;p.xp=0;
let writes=0;
Object.assign(s,{inArc:()=>true,grantXP:n=>p.xp+=n,save:()=>++writes>1});
s.brumaHit(false,90);
assert.equal(e.hp,1);assert.equal(p.xp,0);assert.equal(p.bruma.lastDuel,-1);
s.brumaHit(false,90);s.brumaHit(false,90);s.spawnBruma();
assert.equal(s.valeFoes.length,0);assert.equal(p.xp,86);assert.equal(writes,2);
assert.equal(p.bruma.lastDuel,2);assert.equal(p.bruma.wins,7);assert.equal(p.bruma.seal,null);
p.vale.days++;s.spawnBruma();assert.equal(s.valeFoes.length,1);assert(s.valeFoes[0].echo);
console.log('Retomada, XP único e renovação no dia seguinte OK');
