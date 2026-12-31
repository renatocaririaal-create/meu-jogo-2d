const assert=require("node:assert/strict"),vm=require("vm"),fs=require("fs");
const c={p:{x:410,y:343,vale:{zone:5},bruma:{wins:7}},t:0,vw:280,valeFoes:[{x:554}],clamp:(v,a,b)=>Math.max(a,Math.min(v,b))};
vm.runInNewContext(fs.readFileSync("src/observatorio62.js","utf8"),c);
function step(){c.t+=.016;return c.skyCenter62()}
for(const width of [236,280,340,552]){
  c.vw=width;
  for(const dir of [-1,1]){
    c.valeFoes=[{x:410+144*dir}];
    c.t+=1;
    let x=step();
    for(const actor of [c.valeFoes[0],c.p])assert.ok(Math.abs(x-actor.x)<=width/2-42);
    c.valeFoes=[];
    let y=step();
    assert.ok(Math.abs(y-x)<18,"salto após a vitória");
    for(let i=0;i<80;i++)y=step();
    assert.ok(Math.abs(y-410)<.01);
  }
}
assert.ok(!c.nearStar62());
c.p.x=690;assert.ok(c.nearStar62());
c.valeFoes=[{x:411}];assert.ok(!c.nearStar62());
console.log('OK 4 larguras, 2 lados, retorno e acesso ao astrolábio');
