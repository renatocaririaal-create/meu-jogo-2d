const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync('src/'+n+'.js','utf8');
for(const [signal64,beacon,caveQuest,expected] of [[0,false,1,0],[3,true,3,3],[3,false,3,0],[2,true,3,2],[3,true,1,0],['3',true,3,0]]){
 const old=JSON.stringify({q:4,signal64,beacon,caveQuest,party:true,echo:true,knot63:2,star62:2,bruma:{wins:7,oath:2},dead:[0],rest63:[11]});
 const db={elden63:old};
 const c=vm.createContext({structuredClone,room:null,say:()=>{},localStorage:{getItem:k=>db[k],setItem:(k,v)=>{if(c.fail)throw Error('quota');db[k]=v}}});
 vm.runInContext(read('estado')+'\n'+read('combate').split('function live')[0]+read('ponte63')+read('premio63')+read('eco64')+read('economia').slice(read('economia').indexOf('const nextLevel'),read('economia').indexOf('function collectLoot'))+';this.out={p,save,enemies}',c);
 const {p,save,enemies}=c.out;
 assert.equal(p.signal64,expected);assert.equal(p.knot63,2);assert.equal(p.star62,2);assert.equal(enemies[0].timer,11);assert.ok(save());
 if(caveQuest===1){
   p.xp=99;p.hp=10;
   const before=JSON.stringify(p),boss={boss:true,hp:0,warn:.2};
   c.fail=true;assert.equal(c.mineDrop64(boss),false);assert.equal(boss.hp,1);assert.equal(JSON.stringify(p),before);
   c.fail=false;boss.hp=0;assert.ok(c.mineDrop64(boss));assert.equal(p.caveQuest,2);assert.equal(p.lv,2);assert.equal(p.gold,85);
   assert.equal(c.mineDrop64(boss),false);assert.equal(p.items['Núcleo de cristal'],1);
   assert.equal(JSON.parse(db.elden72).caveQuest,2);
 }
 assert.equal(db.elden63,old);
}
console.log('OK 6 migrações, quota na subida de nível, repetição, núcleo único');
const c=vm.createContext({p:{caveQuest:2}});
vm.runInContext(read('caverna-combate').split('function drawCaveEnemies')[0]+';resetCaveEnemies();this.count=caveEnemies.length;',c);
assert.equal(c.count,0);
console.log("OK retorno após vitória sem novos alvos na entrega");
