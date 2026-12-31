const fs=require("fs"),vm=require("vm"),assert=require("node:assert/strict");
const read=name=>fs.readFileSync("src/"+name+".js","utf8");
function load(state,withClaim=true){
  let raw=JSON.stringify(state),writes=0;
  const localStorage={getItem:key=>key==="elden71"?raw:null,
    setItem(key,value){assert.equal(key,"elden71");writes++;raw=value}};
  const c=vm.createContext({structuredClone,localStorage,enemies:[],room:null,
    disciplines:[[0,0,0,1]],dmg:()=>10,spellDamage:()=>10,foxCharge:()=>0,
    trainArt:()=>0,rivetBonus:()=>0,tuned:()=>true,t:0,swing:null,landingShot:null});
  const run=code=>vm.runInContext(code,c);
  run(["estado","ponte63","serra","observatorio62","bruma",...(withClaim?["premio69"]:[])].map(read).join("\n"));
  run("Math.random=()=>1");
  function damage(counter=false,magic=false,shot=false,critical=false){
    c.swing={counter:!shot&&counter};c.landingShot=shot?{counter}:null;
    run("strike=null;hitTime=t;chain="+(critical?2:0));
    const result=c.strikeDamage(magic);
    assert.equal(c.strikeDamage(magic),result);
    return result;
  }
  return {c,p:run("p"),max:run("max"),save:run("save"),damage,writes:()=>writes,state:()=>JSON.parse(raw)};
}
const base={x:400,y:320,hp:49,vale:{zone:10},drill69:1};
const legacy=load({...base,drill69:undefined},false);
assert.equal(legacy.max(),100);assert.equal(legacy.damage(true),18);
for(const id of [2,3]){
  const a=load(base);
  for(const bad of ["2",2.5,NaN,null,0,1,4,undefined]){
    assert.equal(a.c.claim69(bad),false,String(bad));assert.equal(a.p.drill69,1);
  }
  a.p.drill69=0;assert(!a.c.claim69(id));a.p.drill69=1;
  a.p.x=401;assert(!a.c.claim69(id));a.p.x=400;
  a.p.vale.zone=8;assert(!a.c.claim69(id));a.p.vale.zone=10;
  assert.equal(a.c.claim69(id),true);assert.equal(a.writes(),0);
  assert(a.save());assert.equal(a.writes(),1);
  for(const b of [a,load(a.state())]){
    assert(!b.c.claim69(2));assert(!b.c.claim69(3));
    assert.equal(b.p.drill69,id);assert.equal(b.p.hp,49);
    const bonus=id===2?3:0;
    assert.equal(b.max(),id===3?110:100);
    assert.equal(b.damage(),10);assert.equal(b.damage(true,true),10);
    assert.equal(b.damage(true),18+bonus);assert.equal(b.damage(true,false,true),18+bonus);
    b.p.stagWon=true;b.p.vale.sun=true;b.p.vocation="Guardião";
    assert.equal(b.damage(true,false,false,true),50+bonus);
    assert.equal(b.max(),id===3?145:135);
  }
}
console.log("Arsenal • legado, bloqueios, escolhas exclusivas, recarga, vida, dano e crítico OK");
