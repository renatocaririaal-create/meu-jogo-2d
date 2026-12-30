const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
let card,wins=0;
const c={p:{signal64:0,caveQuest:3,coast:true,beacon:true},atBeacon:()=>true,
  dialog:(name,text,actions=[],back=()=>{})=>{card={name,text,actions:[...actions,['Voltar',back]]}},
  grantSignal64:()=>{assert.equal(c.p.signal64,2);c.p.signal64=3;wins++;return true}};
vm.runInNewContext(fs.readFileSync('src/historia64.js','utf8'),c)
function tap(label){
 const action=card.actions.find(([l])=>l===label)
 assert.ok(action,label)
 const after=action[1]()
 if(typeof after==='function') after()
}
c.signalTalk64()
tap('Direita')
assert.equal(c.p.signal64,0)
tap('Centro')
tap('Rever sinais')
assert.ok(card.text.includes('Centro → Esquerda → Direita'))
tap('Voltar')
tap('Esquerda')
tap('Direita')
assert.equal(wins,1)
console.log('OK sequência e releitura')
for(const [vow,clue] of [['mira','amanhã'],['luna','terceira margem'],['','sua letra']]){
 c.p.signal64=0;c.p.vow=vow;c.signalTalk64()
 const order=['Centro','Esquerda','Direita']
 for(const [i,right] of order.entries()){
   const stale=card.actions.find(([name])=>name===right)[1]
   for(const wrong of order.filter(label=>label!==right)){
     tap(wrong);assert.ok(card.text.includes(right));assert.equal(c.p.signal64,i)
   }
   tap('Rever sinais');assert.ok(card.text.includes(order.join(' → ')));tap('Voltar')
   tap('Voltar');c.signalTalk64()
   const prior=card
   const after=stale()
   assert.equal(card,prior)
   assert.equal(c.p.signal64,i+1)
   after()
   stale();assert.equal(c.p.signal64,i+1)
 }
 assert.ok(card.text.includes(clue))
 assert.deepEqual([...card.actions].map(x=>x[0]),['Voltar'])
 c.signalTalk64();assert.ok(card.text.includes('+6'))
}
assert.equal(wins,4)
c.p.signal64=2;c.signalTalk64()
const last=card.actions[2][1]
for(const [key,val] of [['coast',false],['beacon',false],['caveQuest',2]]){
 const old=c.p[key];c.p[key]=val;last();c.p[key]=old
}
c.atBeacon=()=>false;last()
assert.equal(wins,4);assert.equal(c.p.signal64,2)
console.log('OK • 18 erros com pistas, 9 retomadas, 3 leituras finais, repetição e 4 recusas')
