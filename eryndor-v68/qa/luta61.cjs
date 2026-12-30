// Executar a partir da raiz da versão, sem montar o jogo.
const assert=require("node:assert/strict"),fs=require("fs"),vm=require("vm");
const p={lv:10,hp:100,armor:0,vale:{zone:0}},sounds=[],events=[];
const m={p,t:0,dashTime:0,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),incoming:x=>x,
  max:()=>100,say(){},bellDodge61:()=>events.push(p.ridge.wins),
  ridgeSound61:e=>sounds.push(e.id),soundFX:i=>sounds.push("FX"+i),
  grantXP:n=>n,save(){return true},inArc:()=>true,connectBlade:()=>10,guarding:()=>false};
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
const v=read("vigilia");
vm.runInNewContext(v.slice(v.indexOf("function watchMove"),v.indexOf("function watchStep"))+read("vitoria67")+read("serra"),m);
p.vale.zone=8;
function setup(id){
  const e=m.ridgeFoe(id,id===4?1030:737,id===4?501:540);
  p.x=e.x;p.y=e.y;p.hp=100;p.ridge.wins=0;p.bell61=0;m.valeFoes=[e];m.dashTime=0;
  events.length=sounds.length=0;e.wait=0;return e;
}
function step(e,dt=.02){m.t+=dt;m.ridgeAI(e,dt)}
for(const [offset,dash,hp] of [[58,0,100],[57.99,0,64],[0,.1,100]]){
  const e=setup(4);step(e);p.y+=offset;m.dashTime=dash;step(e,1.41);
  assert.equal(p.hp,100);step(e);assert.equal(p.hp,hp);assert.deepEqual(sounds,[4]);assert.equal(e.impact,m.t);
  if(hp===100){
    assert.deepEqual(events,[0]);m.dashTime=0;p.y=e.y+48;
    for(let i=0;i<125;i++)step(e);
    assert.equal(e.y,e.home.y);assert(e.stun>0);
    m.ridgeHit(false,46);assert.equal(e.hp,e.life-10);
    step(e,.15);assert(e.y>e.home.y);assert.equal(events.length,1);
  }else assert(!events.length&&e.stun<=0);
}
const guarded=setup(4);
m.incoming=()=>0;step(guarded);step(guarded,1.43);m.incoming=x=>x;
assert.equal(p.hp,100);assert(!events.length&&guarded.stun<=0);
const orc=setup(4);orc.hp=1;m.ridgeHit(false,46);m.ridgeDeath(orc,true);
assert.deepEqual(events,[16]);assert(!m.valeFoes.length);
console.log("OK martelo, limite, dash, recuperação, morte");
const bone=setup(2);bone.wait=.4;step(bone);assert(bone.block);
m.ridgeHit(false,46);assert.equal(bone.hp,bone.life);
step(bone,.4);assert(!bone.block&&bone.wind>0);assert.deepEqual(sounds,[2]);
m.ridgeHit(true,80);step(bone,.8);assert.equal(p.hp,100);assert(bone.stun>0&&!bone.wind&&bone.impact===undefined);
m.ridgeHit(false,46);assert.equal(bone.hp,bone.life-20);
step(bone,1.8);assert(bone.block);
step(bone,.5);p.x+=38;step(bone,.6);assert(bone.stun>0&&!bone.block&&!events.length);assert.equal(bone.impact,m.t);
console.log("OK escudo, interrupção, retorno e erro");
for(const id of [2,4]){
  const e=setup(id);p.x=id===2?885:905;p.y=509;e.wait=10;
  for(let i=0;i<250;i++)step(e);
  assert.equal(e.x,id===2?841:947);
  p.x=id===2?896:895;e.wait=0;
  for(let i=0;i<250;i++)step(e);
  assert(!e.wind&&!e.block);assert.equal(e.x,e.home.x);
}
const draco=setup(5);draco.hp=1;draco.turn=1;step(draco);p.x+=82;step(draco,.8);
assert.equal(p.hp,71);assert.deepEqual(sounds,["FX9"]);
console.log("OK margens, som anterior e chamas laterais");
// Integração com os dois módulos de produção. Simulamos apenas saída de áudio e persistência.
vm.runInNewContext(read("arte61")+"\n"+read("travessia61"),m);
const plays=[],writes=[];
m.master={};
m.mixer={
  createBuffer(ch,n,rate){
    const data=new Float32Array(n);
    return {data,getChannelData:()=>data};
  },
  createBufferSource(){return {connect(dest){assert.equal(dest,m.master)},start(){plays.push(this.buffer)}}}
};
m.save=()=>{writes.push([p.ridge.wins,p.bell61,p.xp]);return true};
m.grantXP=n=>(p.xp+=n,n);
p.xp=0;
const foe=setup(4);step(foe);p.x-=60;step(foe,1.43);
assert.deepEqual(writes,[[0,1,0]]);
step(foe,2.7);assert.equal(foe.mark,null);
foe.hp=1;m.ridgeHit(false,80);
assert.deepEqual(writes[1],[16,1,40]);
const early=setup(4);step(early);early.hp=1;m.ridgeHit(false,46);
assert.deepEqual(writes.slice(2),[[16,1,80]]);
const interrupt=setup(2);step(interrupt);m.ridgeHit(true,80);
assert.equal(interrupt.mark,null);
p.mute=true;step(setup(4));assert.equal(plays.length,3);
assert.equal(plays[0],plays[1]);assert.notEqual(plays[0],plays[2]);
for(const buf of plays)assert(buf.data.every(Number.isFinite)&&buf.data.some(x=>Math.abs(x)>.01));
m.save=()=>false;
const retry=setup(4);step(retry);p.y+=60;step(retry,1.43);assert.equal(p.bell61,0);
console.log("OK integração do sino e sons, gravação de XP, falha e mudo");
m.save=()=>{writes.push([p.ridge.wins,p.bell61,p.xp]);return true};
const ally=setup(4);m.ridgeDeath(ally,false);
assert.deepEqual(writes.slice(3),[[16,1,80]]);
console.log("OK vitória de aliado sem XP duplicada");
