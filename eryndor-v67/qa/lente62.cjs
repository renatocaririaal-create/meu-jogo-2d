const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
let writes=0,ok=false,notice=[],buttons=[],library=true;
const c=vm.createContext({
  p:{lv:1,xp:0,blade:0,x:600,gold:71,vale:{zone:10,days:4},star62:1,bruma:{wins:7,oath:1}},
  structuredClone,room:null,ally:{},paused:()=>true,stampArt(){},document:{createElement:()=>({isConnected:true})},
  $:()=>({style:{},append:b=>buttons.push(b)}),save(){writes++;return ok},say:s=>notice.push(s),
  ridgeNear:()=>library?"Biblioteca":"Ponte",valePower:()=>0,max:()=>100,
  dist:()=>0,inArc:()=>true,sentinelDamage:()=>100,vesperDamage62:()=>100,vesperGate62:210
});
const run=s=>vm.runInContext(s,c);
const menus=read("interface-menus");
run(["economia","fenda","vitoria67","bruma","observatorio62","lente62"].map(read).join("\n")+
  "\n"+menus.slice(menus.indexOf("function resetInput"),menus.indexOf("\n}\n",menus.indexOf("function dialog("))+2));
for(const [zone,near,star,wins,oath] of [[9,true,1,7,1],[10,false,1,7,1],[10,true,0,7,1],[10,true,1,3,1],[10,true,1,7,0],[10,true,1,7,"2"]]){
  c.p.vale.zone=zone;library=near;c.p.star62=star;Object.assign(c.p.bruma,{wins,oath});
  assert.equal(c.mountLens62(),undefined);assert.equal(c.p.star62,star);
}
for(const oath of [1,2]){
  c.p.star62=1;c.p.bruma.oath=oath;
  const before=JSON.stringify(c.p),base=run("spellDamage()"),blade=run("dmg()");
  for(ok of [false,true]){
    notice=[];buttons=[];writes=0;
    c.dialog("Biblioteca","",[["Montar",c.mountLens62]]);
    buttons[0].onclick();buttons[0].onclick();
    assert.equal(writes,1);assert.equal(notice.length,1);
    if(!ok){assert.equal(JSON.stringify(c.p),before);assert.match(notice[0],/cancelada/)}
    else assert.match(notice[0],/Vésper/);
  }
  c.p=JSON.parse(JSON.stringify(c.p));
  assert.equal(c.mountLens62(),undefined);assert.equal(run("spellDamage()"),base+3);
  assert.equal(run("dmg()"),blade);assert.equal(c.p.gold,71);
}
function win(i,power,echo=false){
  const rolls=[...(i===2?[]:[power>=10?.1:.9]),((power-4)%6+.5)/5];
  c.roll=()=>rolls.shift();run("Math.random=roll");
  c.valeFoes=[{i,hp:1,echo}];c.brumaHit(true,99);
}
const b=c.p.bruma;
Object.assign(b,{wins:0,oath:0});writes=0;
win(0,8);const item=b.seal;
assert.equal(item.power,8);win(0,14);assert.equal(writes,1);
win(1,8);assert.equal(b.spare,null);assert.match(notice.at(-1),/Repetido/);
win(2,20);assert.equal(b.wins,7);assert.equal(b.seal,item);assert.equal(b.spare.power,20);
assert.deepEqual([c.p.lv,c.p.xp,c.p.gold,writes],[2,140,71,3]);
b.oath=1;win(2,16,true);win(2,16,true);
assert.deepEqual([c.p.lv,c.p.xp,c.p.gold,writes,b.spare.power],[3,81,71,4,20]);
for(const [old,drop,expected] of [[10,14,14],[14,11,14],[14,14,14],[8,5,5]]){
  b.wins=1;b.spare={tier:old>=10?1:0,power:old};
  win(1,drop);assert.equal(b.seal,item);assert.equal(b.spare.power,expected);
}
console.log("Lente, diálogo, saldos e reserva OK");
// Todas as combinações de duas sentinelas, com e sem troca antes de Vésper.
let cases=0;
const rewards=[4,5,6,7,8,10,11,12,13,14];
for(const first of rewards)for(const second of rewards)for(const swap of [false,true])for(let last=16;last<=20;last++){
  Object.assign(b,{wins:0,oath:0,seal:null,spare:null});c.p.lv=1;c.p.xp=0;
  win(0,first);win(1,second);
  assert.equal(b.spare?.power??null,first===second?null:second);
  if(swap&&b.spare)[b.seal,b.spare]=[b.spare,b.seal];
  const kept=b.seal;
  win(2,last);
  assert.equal(b.seal,kept);assert.equal(b.spare.power,last);
  assert.deepEqual([c.p.lv,c.p.xp,c.p.gold],[2,140,71]);cases++;
}
console.log(cases,"sequências de recompensas OK");
