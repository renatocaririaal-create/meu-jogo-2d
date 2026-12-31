const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
let page,notice;
const p={x:0,vale:{zone:1,moss:2},pots:3,carga72:0};
const ctx={p,resident:i=>({x:i===1?0:500}),dist:(a,b)=>Math.abs(a.x-b.x),
  dialog:(title,msg,buttons=[])=>{page={title,msg,buttons}},
  say:s=>notice=s};
vm.runInNewContext(["carga72","premio72","historia72"].map(n=>fs.readFileSync("src/"+n+".js","utf8")).join("\n"),ctx);
const run=fn=>{page=null;const after=fn();assert.equal(page,null);if(after)after()};
const action=name=>page.buttons.find(([label])=>label===name)[1];
ctx.manifesto72();assert(!page);
p.carga72=1;ctx.manifesto72();
for(const wrong of ["Botica","Estábulo"]){
  assert.match(page.msg,/meia-lua/);run(action(wrong));
  assert.match(page.msg,wrong==="Botica"?/redonda/:/furo/);
  assert.equal(p.carga72,1);assert.equal(p.pots,3);
  run(action("Tentar de novo"));
}
const choose=action("Fornos comunitários");
p.x=70;run(choose);assert(!page);assert.equal(p.carga72,1);
p.x=0;p.vale.zone=0;ctx.manifesto72();assert(!page);
p.vale.zone=1;p.pots=Number.MAX_SAFE_INTEGER;run(choose);
assert.equal(p.carga72,1);assert.match(notice,/poções/);
p.pots=3;run(choose);assert.match(page.msg,/\+2 poções/);
assert.equal(p.carga72,2);assert.equal(p.pots,5);
run(choose);assert(!page);ctx.manifesto72();
assert.match(page.msg,/caneca/);assert.equal(page.buttons.length,0);assert.equal(p.pots,5);
console.log("Manifesto • pistas, duas tentativas, distância, zona, saldo, entrega única e memória OK");
