const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync('src/'+n+'.js','utf8');
for(const choice of [2,3]){
 const p={x:843,y:450,vale:{zone:7},pennant:choice===2?0:2,wind65:0};
 let page,paid=0;
 const c=vm.createContext({p,incident:null,roadMap(){},flagTalk(){},
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  dialog:(title,text,buttons=[],back)=>page={title,text,buttons,back},
  resident:()=>({x:160,y:331}),windOffer65:()=>"Opções",say(){},windReward65:n=>{assert.equal(n,choice);paid++;p.wind65=n}});
 vm.runInContext(read('moinho')+'\n'+read('historia65'),c);
 const action=s=>page.buttons.find(([label])=>label===s)?.[1];
 c.openStop();
 assert.ok(action("Ver caminhos"));
 assert.equal(!!action("Examinar bandeira"),choice===2);
 action('O recado do vento')()();
 const take=action('Guardar bilhete');
 assert.equal(p.wind65,0);
 p.y=350;take();assert.equal(p.wind65,0);
 p.y=450;take();assert.equal(p.wind65,1);
 c.windNote65();assert.ok(!action('Guardar bilhete'));assert.match(page.text,/Trevo/);
 p.x=160;p.y=331;
 p.vale.zone=1;c.windTalk65();
 assert.ok(!page.text.includes('turma'));
 p.vale.letter=3;c.windTalk65();assert.match(page.text,/turma/);
 p.herb=3;c.windTalk65();assert.match(page.text,/herbário/);
 const claim=action(choice===2?'Receber ervas':'Receber moedas');
 p.x=240;claim();assert.equal(paid,0);p.x=160;
 claim();claim();take();
 p.vale.zone=7;p.x=843;p.y=450;c.windNote65();
 assert.match(page.text,choice===2?/verdes/:/caixa/);
 assert.ok(!action('Guardar bilhete'));
 assert.equal(p.wind65,choice);assert.equal(paid,1);
}
console.log("Duas escolhas, com e sem bandeira.");
