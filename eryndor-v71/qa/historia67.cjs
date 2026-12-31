const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8');
let screen,visits=0,distance=10,claims=0;
const p={vale:{zone:1,route:0,victories:0},pots:3,alloy67:false};
const c=vm.createContext({p,dialog:(title,text,actions,back)=>{screen={title,text,actions,back}},
  dist:()=>distance,resident:i=>({i}),visitVale:r=>{assert.equal(r.i,3);visits++},
  valeTarget:()=>({i:3})});
vm.runInContext(read('vale').match(/const hasWin=.*/)[0]+'\n'+read('historia67')+'\n'+read('premio67'),c);
const claim=c.claimAlloy67;c.claimAlloy67=()=>{claims++;return claim()};
const act=label=>screen.actions.find(([name])=>name===label)[1];
const click=label=>act(label)()?.();
for(const [bits,hint] of [[0,/Cripta.*Templo/],[1,/Vença o escorpião/],[4,/Vença o morcego/],[10,/Cripta.*Templo/]]){
  p.vale.victories=bits;c.alloyTalk67();assert.match(screen.text,hint);assert.equal(screen.actions.length,0);
}
p.vale.victories=5;c.alloyTalk67();
click('Na borda do anel');assert.match(screen.text,/madeira/);assert.equal(claims,0);
click('Tentar de novo');const accept=act('No centro do anel');
c.p=structuredClone(p);accept();c.p=p;
distance=70;accept();distance=10;p.vale.zone=2;accept();p.vale.zone=1;
p.vale.victories=1;accept();assert.equal(claims,0);p.vale.victories=5;
const show=accept();assert.equal(p.pots,5);assert.doesNotMatch(screen.text,/poções/);
show();assert.match(screen.text,/2 poções.*5 PV/);accept();assert.equal(claims,1);
screen.back();assert.equal(visits,1);
for(const [route,hint] of [[0,/porta/],[1,/fonte/],[2,/guarda/]]){
  p.vale.route=route;c.alloyTalk67();assert.match(screen.text,hint);assert.equal(screen.actions.length,0);
}
console.log('Ravi OK • pistas, erro, retorno, distância, zona, vitórias, entrega única e três memórias');
