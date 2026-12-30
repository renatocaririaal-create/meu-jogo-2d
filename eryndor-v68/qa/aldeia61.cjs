const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let depth=0,sparks=0,fish=0;
function finite(...args){assert(args.every(Number.isFinite))}
const ctx={
  p:{ridge:{ore:0,fish:0}},ink:'#201730',clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),
  g:{save(){depth++},restore(){assert(depth-->0)},translate:finite,rotate:finite},
  box(x,y,w,h){finite(x,y,w,h)},
  shape(path){assert(!/NaN|Infinity|undefined/.test(path))},
  ellipse(x,y,w,h,c){finite(x,y,w,h);if(c==='#ffeb82')sparks++;if(c==='#a7ebf8')fish++}
};
vm.runInNewContext(fs.readFileSync(__dirname+'/../src/aldeia61.js','utf8'),ctx);
function frame(h,dt,raid=false){
  const {x,y}=h;
  ctx.workerStep61(h,dt,raid);
  assert(Math.hypot(h.x-x,h.y-y)<=dt*(raid?93:49)+1e-8);
  assert(h.x<=842);
  ctx.workerGesture61(h);assert.equal(depth,0);
}
for(const fps of [20,60,144])for(let i=0;i<2;i++){
  const h=i?{i,x:677,y:274}:{i,x:437,y:318},stops=new Set();
  sparks=fish=0;
  for(let n=0;n<fps*24;n++){
    frame(h,1/fps);
    if(!h.walking)stops.add(h.job61);
  }
  assert.deepEqual([...stops],[0,1]);
  assert(i?fish>0&&!sparks:sparks>0&&!fish);
  sparks=fish=0;
  for(let n=0;n<fps*4;n++)frame(h,1/fps,true);
  assert.equal(h.job61,2);assert(!h.walking);assert.equal(fish+sparks,0);
  h.asleep=true;const before=[h.x,h.y];frame(h,.04);assert.deepEqual([h.x,h.y],before);
  h.asleep=false;
  for(let n=0;n<fps*5;n++){
    frame(h,1/fps);
    if(!h.walking)break;
  }
  assert.deepEqual([h.x,h.y],i?[819,274]:[437,318]);
  assert.equal(h.job61,0);assert(!h.walking);
}
assert.deepEqual(ctx.p.ridge,{ore:0,fish:0});
for(const [stage,cargo,expected] of [[0,'',/orc/],[1,'',/Toque/],[2,'',/cestos/],[3,'ore',/dois minérios.*sopa/],[3,'fish',/dois peixes.*eixo novo.*carroça/]]){
  ctx.p.bell61=stage;ctx.p.cargo61=cargo;
  assert.match(ctx.villageNews61(),expected);
}
console.log('OK • turnos, abrigo, sono, retorno e notícias');
// Usa o relógio e a prioridade de invasão da própria Serra, sem os guardas.
ctx.p.vale={zone:8,days:1};ctx.p.lv=1;ctx.t=0;
vm.runInNewContext(fs.readFileSync(__dirname+'/../src/serra.js','utf8')+
  '\nworkers=workers.slice(0,2);this.pair=workers;',ctx);
for(const [hour,raid,sleep] of [[5.99,false,true],[6,false,false],[19.99,false,false],[20,false,true],[22,true,false],[22,false,true]]){
  ctx.p.time=hour;ctx.valeFoes=raid?[{id:6}]:[];
  ctx.villageStep(.03);
  for(const h of ctx.pair){
    assert.equal(h.asleep,sleep);
    assert.equal(h.job61===2,raid);
  }
}
console.log('OK • relógio da Serra e invasão noturna');
