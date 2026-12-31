const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
const menus=read("interface-menus");
const code=["estado","economia","bruma","vitoria67","janelas73","premio73","historia73"].map(read).join("\n")+
  "\n"+menus.slice(menus.indexOf("function resetInput"),menus.indexOf("let packTab"))+
  "\nthis.player=()=>p;this.foes=()=>valeFoes;";
function load(db){
  const c=vm.createContext({structuredClone,room:null,enemies:[],snapshot63:p=>p,crossing:false,
    localStorage:{getItem:k=>db[k],setItem(k,v){if(db.fail)throw Error("quota");db[k]=v;db.writes++}},
    postNear:()=>null,memoria73:()=>"",inArc:()=>true,vesperGate62:210,vesperDamage62:()=>1e10,
    paused:()=>true,stampArt(){},document:{createElement:()=>({isConnected:true})},
    $:()=>({style:{},append:b=>c.buttons.push(b)}),say:s=>c.logs.push(s),buttons:[],logs:[]});
  vm.runInContext(code,c);
  c.hit=()=>c.brumaHit(false,90);
  c.send=()=>{
    c.buttons=[];c.brumaTalk();
    const b=c.buttons.find(b=>b.textContent==="Transmitir sinal");assert(b);b.onclick();b.onclick();
  };
  return c;
}
for(const oath of [1,2]){
  const db={writes:0,elden73:JSON.stringify({hp:7,lv:1,xp:6,gold:42,x:oath===1?184:916,y:395,
    vale:{zone:4,days:3},bruma:{wins:7,oath,lastDuel:3},star62:2,sinal73:1,aidLeft:0})};
  let c=load(db);
  const before=structuredClone(c.player());
  for(const v of [0,3-oath,String(oath)])assert.equal(c.premio73(v),undefined);
  c.crossing=true;assert.equal(c.premio73(oath),undefined);c.crossing=false;
  db.fail=true;c.send();assert.equal(db.writes,0);assert.match(c.logs.at(-1),/cancelada/);
  assert.deepEqual(structuredClone(c.player()),before);
  db.fail=false;c.send();assert.equal(db.writes,1);assert.match(c.logs.at(-1),/20%/);
  assert.deepEqual(structuredClone(c.player()),{...before,sinal73:2});
  c=load(db);assert.equal(c.premio73(oath),undefined);
  const p=c.player();Object.assign(p,{x:690,y:340});p.vale.zone=5;c.spawnBruma();
  assert.equal(c.foes().length,0);
  p.vale.days++;c.spawnBruma();const old=JSON.stringify(p),saved=db.elden73;
  db.fail=true;c.hit();assert.equal(JSON.stringify(p),old);assert.equal(db.elden73,saved);
  assert.equal(c.foes()[0].hp,1);assert.match(c.logs.at(-1),/Falha/);
  db.fail=false;c.hit();c.hit();assert.equal(db.writes,2);
  assert.deepEqual([p.lv,p.xp,p.hp,p.bruma.lastDuel,p.gold,p.bruma.seal],[2,0,120,4,42,null]);
  assert.match(c.logs.at(-1),/94 XP.*16/);
  c=load(db);assert.equal(c.foes().length,0);
  c.player().vale.days++;c.spawnBruma();c.hit();assert.equal(c.player().xp,103);
}
console.log("Duas rotas, gravação, cura, nível, recarga e renovação OK");
const db={writes:0,elden73:JSON.stringify({vale:{zone:5,days:0}})},c=load(db),p=c.player();
Object.assign(p,{x:690,y:340,star62:2,vale:{zone:5,days:0}});
Object.assign(p.bruma,{wins:7,oath:1});
for(const sinal73 of [undefined,0,1,"2",2])for(let lv=1;lv<=100;lv++){
  Object.assign(p,{lv,xp:0,sinal73});p.vale.days++;c.spawnBruma();c.hit();
  assert.equal(p.xp,Math.round((70+8*lv)*(sinal73===2?1.2:1)));
}
for(const [lv,xp] of [[0,0],[1.2,0],[1,-1],[1,NaN],[1,"0"],[1,Number.MAX_SAFE_INTEGER],[Infinity,0]]){
  Object.assign(p,{lv,xp});p.vale.days++;c.spawnBruma();c.foes()[0].hp=1;c.hit();
  assert.equal(c.foes()[0].hp,1);assert.equal(db.writes,500);assert.equal(p.xp,xp);
}
console.log("500 cálculos de XP e 7 estados inválidos OK");
// O maior saldo exato cabe. Um ponto a mais não consome a data.
const cap=Number.MAX_SAFE_INTEGER;
Object.assign(p,{lv:1,xp:cap-93,sinal73:2});p.vale.days++;
const last=p.bruma.lastDuel;
c.spawnBruma();c.hit();assert.equal(p.bruma.lastDuel,last);assert.equal(p.xp,cap-93);
p.xp--;c.hit();assert.equal(p.bruma.lastDuel,p.vale.days);assert.equal(db.writes,501);
assert.match(c.logs.at(-1),/94 XP \(78 base \+ 16 do sinal\)/);
assert.ok(Number.isSafeInteger(p.xp)&&p.xp>=0&&p.xp<vm.runInContext("nextLevel()",c));
for(const [days,lastDuel,wins,oath] of [[2,1,3,1],[2,1,7,"1"],[2,-2,7,2],[2,"1",7,2],[2.5,1,7,2],[cap+1,1,7,2]]){
  Object.assign(p,{lv:1,xp:0});Object.assign(p.bruma,{lastDuel,wins,oath});p.vale.days=days;
  c.spawnBruma();c.hit();assert.equal(c.foes()[0].hp,1);assert.equal(p.xp,0);
  assert.equal(p.bruma.lastDuel,lastDuel);assert.equal(db.writes,501);
}
console.log("Teto exato, excesso de 1 XP e seis duelos inconsistentes OK");
// Em duas abas que abriram o mesmo duelo, a segunda não sobrescreve o recibo.
const shared={writes:0,elden73:JSON.stringify({vale:{zone:5,days:9},x:690,y:340,lv:1,xp:0,
  bruma:{wins:7,oath:2,lastDuel:8},star62:2,sinal73:2,aidLeft:0})};
const a=load(shared),b=load(shared);
a.hit();const receipt=shared.elden73;
b.hit();assert.equal(b.player().xp,0);assert.equal(b.player().bruma.lastDuel,8);
assert.equal(shared.writes,1);assert.equal(shared.elden73,receipt);
const fresh=load(shared);assert.equal(fresh.player().xp,94);assert.equal(fresh.foes().length,0);
console.log("Segunda aba desatualizada não duplica o prêmio OK");
// Transmitir com o duelo ainda disponível deixa o Eco de hoje elegível.
const today={writes:0,elden73:JSON.stringify({vale:{zone:4,days:9},x:184,y:395,lv:1,xp:0,
  bruma:{wins:7,oath:1,lastDuel:8},star62:2,sinal73:1,aidLeft:0})};
const d=load(today);d.send();const hero=d.player();
assert.equal(hero.bruma.lastDuel,8);assert.equal(hero.xp,0);
Object.assign(hero,{x:690,y:340});hero.vale.zone=5;d.spawnBruma();d.hit();
assert.equal(hero.xp,94);assert.equal(hero.bruma.lastDuel,9);
hero.vale.days++;hero.star62=1;d.spawnBruma();d.hit();
assert.equal(hero.xp,72);assert.match(d.logs.at(-1),/78 XP$/);
console.log("Duelo disponível preservado e sinal sem lente desativado OK");
