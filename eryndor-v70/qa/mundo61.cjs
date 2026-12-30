const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const p={},ctx={p,clamp:(v,a,b)=>Math.max(a,Math.min(v,b))};
vm.runInNewContext(fs.readFileSync(__dirname+'/../src/mundo61.js','utf8'),ctx);
const move=ctx.movePass61;
for(const side of [1,-1])for(const step of [.5,4,17,220]){
  let crossed=0;
  for(let y=161;y<=856;y++){
    p.x=894-side*76;p.y=y;
    for(let i=0;i<160/step;i++)move(side*step,0);
    const ok=(p.x-894)*side>52;
    assert.equal(ok,y>=474&&y<=544);
    if(ok)crossed++;
    else assert((p.x-894)*side <= -52);
    assert.equal(p.y,y);
  }
  console.log(side,step,crossed);
}
for(const side of [1,-1])for(const d of [1,-1]){
  p.x=894;p.y=509;move(0,d*100);assert.equal(p.y,509+d*35);
  move(side*80,d*80);assert.equal(p.x,894+side*80);assert((p.y-509)*d>35);
}
for(const side of [1,-1])for(const d of [1,-1]){
  p.x=894+side*52;p.y=509+d*90;
  move(-side*210,-d*45);
  assert.equal(p.x,894+side*52);
  move(-side*14,-d*14);
  assert((p.x-894)*side<52);
}
p.x=774;p.y=364;
for(const [x,y] of [[774,509],[997,509],[997,426],[1125,279],[1040,509],[550,509],[550,161]]){
  move(x-p.x,y-p.y);
  assert(Math.hypot(p.x-x,p.y-y)<1e-7);
}
move(-2000,2000);assert.deepEqual(p,{x:75,y:856});
console.log("Quinas, trajeto de ida e volta e limites OK");

// Uma esquiva deve terminar no mesmo ponto em um ou vários quadros.
let seed=61;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
for(let i=0;i<2000;i++){
  const x=700+random()*388,y=300+random()*418;
  const dx=800*random()-400,dy=800*random()-400;
  p.x=x;p.y=y;move(dx,dy);
  const end={...p};
  p.x=x;p.y=y;
  for(let j=0;j<16;j++){
    move(dx/16,dy/16);
    assert(p.x<=842||p.x>=946||p.y>=474&&p.y<=544);
  }
  assert(Math.hypot(p.x-end.x,p.y-end.y)<1e-8,JSON.stringify({x,y,dx,dy,p,end}));
}
for(const [x,y,a,b] of [[843,222,842,222],[943,780,946,780],[888,469,888,474],[911,546,911,544]]){
  p.x=x;p.y=y;move(0,0);assert.deepEqual(p,{x:a,y:b});
}
console.log('2000 diagonais em 1 e 16 quadros e quatro reparos de posição OK');
vm.runInNewContext(fs.readFileSync(__dirname+'/../src/travessia61.js','utf8'),ctx);
p.vale={zone:8};p.x=997;p.y=509;
assert.equal(ctx.nearBell61(),false);
move(0,-39);assert.equal(ctx.nearBell61(),false);
move(0,-.01);assert.equal(ctx.nearBell61(),true);
move(0,-43.99);assert.equal(ctx.nearBell61(),true);
p.vale.zone=9;assert.equal(ctx.nearBell61(),false);
console.log('Sino em (997,426), raio aberto 44 e exclusividade da Serra OK');
