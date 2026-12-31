const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/../src/'+n+'.js','utf8');
const p={vale:{zone:5,days:2},x:650,y:340,hp:100,armor:1,lv:2};
let cues=0,hits=0,rescued=0;
const c={p,t:1,nearStar62:()=>false,keys:{},held:false,fx:[],dashTime:0,finishes:[],
  clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  $:()=>({}),followCompanion(){},max:()=>100,incoming:n=>n,vesperSound62(){cues++},
  inArc:()=>true,grantXP:n=>n,battleScene:()=>5,save(){return true},say(){},valeMove(z){assert.equal(z,4);rescued++}};
c.contact=()=>hits++;
vm.runInNewContext(read('vitoria67')+read('duelo62')+read('bruma')+
  '\nfunction connectBlade(){contact();strike={shown:20};return 20}'+
  read('mundo62'),c);
function tick(dt=.02,x=0,y=0){c.t+=dt;c.brumaStep(dt,x,y)}
function reset(echo=false){
  Object.assign(p,{x:650,y:340,hp:100});
  Object.assign(p.bruma,{wins:echo?7:3,oath:echo?1:0});
  c.spawnBruma();
  return c.valeFoes[0];
}
function prepare(e){
  const before=cues;
  for(let i=0;i<400&&!e.wind;i++)tick();
  assert(e.wind>=.68&&e.wind===e.delay);
  assert.equal(cues,before+1);
}
function impact(e,dodge=false){
  const before=p.hp,sound=cues;
  while(e.wind>.021)tick();
  assert.equal(p.hp,before);
  c.dashTime=dodge?.1:0;
  tick(e.wind);
  c.dashTime=0;
  assert.equal(e.impact,c.t);
  assert.equal(cues,sound);
}
for(const echo of [false,true]){
  const e=reset(echo);
  for(const step of (echo?[0,1,2,0]:[0,1,0])){
    prepare(e);
    assert.equal(e.line,step===0);assert.equal(e.repeat62,step===2);
    assert.equal(e.ty,p.y);assert.equal(e.tx,p.x);
    p.y=e.ty+(e.ty<=340?1:-1)*(e.line?28:e.radius);
    impact(e);assert.equal(p.hp,100);
    assert(e.openUntil>c.t);
    const hp=e.hp;
    c.brumaHit(false,180);assert.equal(hp-e.hp,29);assert(e.flash>0);
    c.brumaHit(true,180);assert.equal(hp-e.hp,49);assert.equal(e.openUntil,0);
    const pos={x:e.x,y:e.y};
    for(let i=0;i<10;i++)tick();
    assert.equal(c.dist(e,pos),0);
    assert.equal(e.flash,0);
  }
}
// Parado, o herói deve conseguir alcançar o chefe com adagas até o terceiro aviso.
for(const echo of [false,true])for(const dt of [1/30,1/60,1/120]){
  for(const gap of [80,112,144.99]){
    const e=reset(echo);
    p.x=e.x-gap;e.wait=0;
    prepare(e);
    for(let round=0;round<2;round++){
      const start={x:e.x,y:e.y};
      const miss=round===Number(echo);
      impact(e,miss);
      assert.equal(c.dist(start,e),0);
      if(miss){
        assert.equal(e.openUntil,c.t+1.28);
        c.brumaHit(false,172);assert.equal(e.openUntil,0);
      }
      const rest=miss?1.28:.48;
      for(let i=1;i*dt<rest-1e-8;i++)tick(dt);
      assert.equal(c.dist(start,e),0);assert.equal(e.wind,0);
      for(let i=0;i*dt<1.1&&!e.wind;i++)tick(dt);
      assert(e.wind>0);
      assert(c.dist(p,e)<=30||c.dist(start,e)>58);
    }
    assert.equal(p.hp,75);
    const hp=e.hp;c.brumaHit(false,32);assert.equal(hp-e.hp,20);
  }
}
// A guarda continua atacando se a ponte impedir uma aproximação maior.
{
  const e=reset();p.x=210;e.x=260;
  prepare(e);impact(e);prepare(e);
  assert.equal(e.x,260);assert(c.t-e.impact<.52);
}
for(const phase of [0,1,2]){
  const e=reset(true);e.phase=phase;prepare(e);
  p.y+=e.line?27.99:e.radius-.01;impact(e);
  assert.equal(p.hp,75);assert.equal(e.openUntil,0);
}
let e=reset();prepare(e);impact(e,true);
assert.equal(p.hp,100);assert(e.openUntil>c.t);
for(let i=0;i<65;i++)tick();
const hp=e.hp;c.brumaHit(false,100);assert.equal(hp-e.hp,20);
e=reset();p.x=210;p.y=343;
prepare(e);
assert(e.x>=260&&e.x<405);
tick(.02,-1);assert.equal(e.wind,0);
const calls=hits;c.brumaHit(true,250);assert.equal(hits,calls);
const before=e.x,life=p.hp;
for(let i=0;i<450;i++)tick();
assert.equal(p.hp,life);assert(e.x>before);assert(c.dist(e,e.home)<1);
p.x=400;for(let i=0;i<60;i++)tick();assert(e.x<650);
e=reset();p.hp=22;prepare(e);impact(e);assert.equal(rescued,1);assert.equal(p.hp,100);
for(const phase of [1,2]){
  e=reset(true);e.phase=phase;prepare(e);
  for(let i=0;i<10;i++)tick();
  while(e.wind>0)tick(.02,-104*.02);
  assert.equal(p.hp,100);assert(e.openUntil>c.t);assert.equal(e.tx,650);
}
e=reset();e.x=260;p.x=210;p.y=297;
for(let i=0;i<400;i++){
  tick(.02,0,-1);
  assert(e.x>=260&&Math.abs(e.y-343)<=c.skyHalf62(e.x)+1e-8);
  assert.equal(p.y,297);
  p.hp=100;
}
e=reset();e.hp=27;e.openUntil=c.t+1;
c.brumaHit(true,100);assert.equal(c.finishes.length,1);assert.equal(p.bruma.wins,7);assert.equal(c.valeFoes.length,0);
console.log('Vésper e Eco OK',cues,'avisos');
