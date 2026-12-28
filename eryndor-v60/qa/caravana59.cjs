// Executar na pasta da versão. Sem alterar a partida do navegador.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=f=>fs.readFileSync('src/'+f+'.js','utf8');
let buttons,near=false;
const p={company:{},vale:{zone:7},ridge:{}},reset=()=>{
  p.gold=20;p.pots=1;p.ridge.fish=1;p.company.stock=1;p.post59=2;
};
const env={p,atPost59:()=>near,say(){},flaskTerms:()=>'',dialog:(title,msg,b)=>buttons=b};
vm.runInNewContext([read('premio59'),read('economia58'),read('economia').split('function service')[0],
  read('serra').split('function ridgeTalk')[0]].join('\n'),env);
reset();assert.equal(env.awardPost59(),false);near=true;
env.tradeCart();const stale=buttons[0][1];
assert.equal(env.awardPost59(),true);assert.equal(env.awardPost59(),false);
stale();assert.equal(p.gold,20);
for(const zone of [1,7,8])for(const stage of [0,1,2,3]){
  reset();p.vale.zone=zone;p.post59=stage;env.tradeCart();
  const cost=stage===3?8:10;
  assert.equal(buttons[0][0],"Comprar poção • "+cost);
  for(let i=0;i<2;i++)buttons[0][1]();
  assert.deepEqual([p.pots,p.company.stock,p.gold],[2,0,20-cost]);
  for(let i=0;i<2;i++)buttons[1][1]();
  assert.deepEqual([p.ridge.fish,p.gold],[0,25-cost]);
}
function reject(object,key,value,buy){
 reset();object[key]=value;const before=structuredClone(p);
 if(buy)env.buyCart59(10);else env.sellCart59();
 assert.deepEqual(structuredClone(p),before);
}
for(const v of [-1,1.1,'1',NaN,Infinity,Number.MAX_SAFE_INTEGER+1]){
 reject(p,'gold',v,true);reject(p,'gold',v,false);reject(p,'pots',v,true);
 reject(p.company,'stock',v,true);reject(p.ridge,'fish',v,false);
}
reject(p,'pots',Number.MAX_SAFE_INTEGER,true);reject(p,'gold',Number.MAX_SAFE_INTEGER,false);
reject(p.company,'stock',7,true);reject(p,'gold',9,true);
console.log("OK • entrega única, oferta antiga, 12 ofertas, estoque, venda e limites");
