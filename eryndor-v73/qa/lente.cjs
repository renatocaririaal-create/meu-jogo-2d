const fs=require('fs'),assert=require('node:assert/strict');
const load=name=>fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8');
const p={vale:{},hp:170,pots:1,gold:8,harbor:true,tide:2,lens58:1},max=()=>300;
let who='luz';
const portTarget=()=>who&&{npc:{id:who}},say=()=>{};
const {win,cost,buy,power,terms,drink}=eval(load('economia58')+
  load('premio65')+load('janela').split('function windowWitness')[0]+load('herbario-premio')+
  load('economia').split('function service')[0]+
  load('celular').split('let lastDrink')[0].slice(load('celular').indexOf('function drinkPotion'))+
  ';({win:awardLens58,cost:niloCost58,buy:buyNilo58,power:potionPower,terms:flaskTerms,drink:drinkPotion})');
for(const key of [null,'ruiMar','luz'])for(const tide of [1,2,3])for(const harbor of [false,true])
for(const lens58 of [0,1,2,3])for(const mode of [2,3,'2',4]){
  who=key;Object.assign(p,{lens58,tide,harbor,pots:1});
  const accepted=key==='luz'&&tide>=2&&harbor&&lens58===1&&[2,3].includes(mode);
  assert.equal(win(mode),accepted);
  assert.equal(win(mode),false);
  assert.equal(p.pots,accepted&&mode===3?2:1);
  assert.equal(p.lens58,accepted?mode:lens58);
}
who='luz';p.lens58=1;
for(const n of [-1,0.5,Number.MAX_SAFE_INTEGER]){
  p.pots=n;assert(!win(3));who='ruiMar';buy(cost());assert.equal(p.pots,n);assert.equal(p.gold,8);who='luz';
}
who='ruiMar';
for(const [lens58,pennant,value] of [[0,0,8],[2,0,6],[2,2,4],[3,2,6]]){
  Object.assign(p,{lens58,pennant,pots:0,gold:value});
  assert.equal(cost(),value);buy(0);assert.equal(p.pots,0);
  buy(value);buy(value);assert.deepEqual([p.pots,p.gold],[1,0]);
}
assert.equal(power(),55);assert.equal(drink(),55);
Object.assign(p,{vale:{fair:2,letter:3},herb:3,hp:100,pots:2,ridge:{silk:true},windowCase:5});
assert.equal(power(),120);assert.match(terms(),/105 PV.*120 PV.*recife/);
console.log(terms());
p.hp=299;assert.equal(drink(),1);assert.equal(drink(),0);assert.equal(p.pots,1);
console.log('OK concessão, repetição, teto, local, preço, saldo, dose e vida máxima');
