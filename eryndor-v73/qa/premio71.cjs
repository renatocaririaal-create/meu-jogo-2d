const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
const src=["estado","ponte63","premio63","premio65","raposa","tatica","herbario-premio","premio71","janela","artes","serra"].map(read).join("\n")+
  "\nfunction drinkPotion()"+read("celular").split("function drinkPotion()")[1].split('$("flask")')[0];
function world(data){
  const node={hidden:true,setAttribute(){},querySelector:()=>node};
  const ctx=vm.createContext({structuredClone,localStorage:data,room:null,enemies:[],valeFoes:[],t:0,dashTime:0,
    $:()=>node,resinWon:()=>false,crossing:false,mobileHUD(){},playAction(){},say(){},followCompanion(){},clamp:x=>x});
  const run=s=>vm.runInContext(s,ctx);
  run(src);
  run("ridgeNear=()=>null");
  return {run,p:run("p"),ctx};
}
for(const q of [3,4])for(const n of [2,3]){
  let raw=JSON.stringify({q,semente71:1,gold:8,items:{Gel:3},pots:2,vale:{zone:0}});
  const data={getItem:k=>k==="elden73"?raw:null,setItem(k,v){assert.equal(k,"elden73");raw=v}};
  const a=world(data);
  function deny(choice){
    const before=JSON.stringify(a.p);
    assert.equal(a.ctx.grant71(choice),false);
    assert.equal(JSON.stringify(a.p),before);
  }
  for(const bad of [1,0,4,"2",null,NaN,2.1])deny(bad);
  for(const bad of [0,2,5,"3",3.1,Infinity,NaN]){a.p.q=bad;deny(n)}
  a.p.q=q;
  for(const bad of [0,"1",null,NaN]){a.p.semente71=bad;deny(n)}
  a.p.semente71=1;
  const expected={...structuredClone(a.p),semente71:n};
  assert.equal(a.ctx.grant71(n),true);
  assert.deepEqual(structuredClone(a.p),expected);
  deny(2);deny(3);
  assert.equal(a.run("save()"),true);
  const {run,p,ctx}=world(data);
  assert.equal(p.semente71,n);assert.equal(ctx.grant71(5-n),false);
  const h=n===2?6:0,d=n===3?1:0;
  for(let z=0;z<=10;z++){
    p.vale.zone=z;
    assert.equal(ctx.potionPower(),50+h);
    assert.equal(ctx.incoming(20),20-d);
  }
  p.vale.zone=0;
  for(const area of ["inCave","harbor","coast","room"]){
    const target=area==="room"?ctx:p;
    target[area]=true;
    assert.equal(ctx.potionPower(),50+h);
    assert.equal(ctx.incoming(20),20-d);
    target[area]=false;
  }
  p.hp=10;
  const prev=raw,write=data.setItem;
  data.setItem=()=>{throw Error("quota")};
  ctx.quickHeal();
  assert.equal(raw,prev);assert.equal(p.hp,10);assert.equal(p.pots,2);
  data.setItem=write;
  assert.equal(ctx.drinkPotion(),50+h);
  assert.equal(ctx.drinkPotion(),40-h);
  assert.equal(p.hp,100);assert.equal(p.pots,0);
  p.pots=1;assert.equal(ctx.drinkPotion(),0);assert.equal(p.pots,1);
  p.vale.zone=1;p.wind65=2;p.vale.fair=2;p.windowCase=5;p.lens58=3;p.tide=2;p.ridge.silk=true;
  assert.equal(ctx.potionPower(),111+h);
  assert.equal(ctx.incoming(1),1);
  p.herb=p.vale.letter=3;
  p.hp=33;
  for(let z=0;z<=10;z++){
    p.vale.zone=z;
    assert.equal(ctx.potionPower(),120+h+([1,2,3].includes(z)?6:0));
  }
  p.hp=100;p.vale.zone=1;
  p.grove=3;p.foxMode="moon";p.foxWard=true;
  p.party=true;p.tactic=2;
  assert.equal(ctx.incoming(12),0);assert.equal(p.foxWard,false);assert.equal(run("aid"),0);
  assert.equal(ctx.incoming(14),0);assert.equal(run("aid"),5);
  p.foxWard=true;run("aid=0");
  assert.equal(ctx.incoming(30),4-d);
  p.grove=0;p.party=false;
  run("guardStart=0;p.bruma={}");
  assert.equal(ctx.incoming(20),0);
  ctx.t=.4;assert.equal(ctx.incoming(20),6-d);
  ctx.dashTime=1;assert.equal(ctx.incoming(20),0);
  p.vale.zone=9;
  run("venom=1.01;ridgeStep(.02,0,0)");
  assert.equal(p.hp,97+d);
}
console.log("OK • 4 escolhas e recargas, 11 zonas, estoque, combinações, proteções e veneno");
