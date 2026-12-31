const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const p={star62:0,bruma:{wins:0,oath:0}};
let depth=0,reduced=false,origins=[],people=[],stars=0;
function finite(...a){assert(a.every(Number.isFinite))}
const ctx={p,t:0,ink:'dark',cream:'white',wood:'brown',matchMedia:()=>({matches:reduced}),
  hero(x,y,...a){finite(x,y);people.push([x,y,...a])},
  g:{save(){depth++},restore(){assert(depth-->0)},translate(x,y){finite(x,y);origins.push([x,y])}},
  tag:()=>{},ellipse(x,y,w,h,c){finite(x,y,w,h);if(c==='#fff2a3')stars++},
  shape(d){assert(!/NaN|Infinity|undefined/.test(d))},glow(x,y,r){finite(x,y,r)},box(x,y,w,h){finite(x,y,w,h)}};
vm.runInNewContext(fs.readFileSync(__dirname+'/../src/cora62.js','utf8'),ctx);
assert.match(ctx.coraNews62(),/atlas/);
p.bruma.wins=7;
for(const oath of [0,1,2])for(const stage of [0,1,2]){
  p.star62=stage;p.bruma.oath=oath;
  const before=JSON.stringify(p),shown=stage===2&&oath>0;
  origins=[];people=[];stars=0;ctx.drawVillage62();
  assert.equal(depth,0);assert.equal(stars,shown?4:0);assert.equal(people.length,shown?2:0);
  if(shown)assert.deepEqual(origins[0],[oath===1?916:184,373]);
  else assert.equal(origins.length,0);
  assert.match(ctx.coraNews62(),stage===0?/Vésper/:stage===1&&!oath?/juramento/:oath===1?/Sol/:oath===2?/Cedro/:/Vésper/);
  ctx.drawCora62();assert.equal(depth,0);assert.equal(JSON.stringify(p),before);
}
for(const fps of [20,60,144]){
  let prev=ctx.coraPose62(0);
  for(let i=0;i<=fps*10;i++){
    ctx.t=i/fps;const a=ctx.coraPose62(ctx.t);
    assert(Math.hypot(a.x-prev.x,a.y-prev.y)<=41/fps);
    assert(a.x>=298&&a.x<=360&&a.y>=254&&a.y<=305);
    if(a.walk)assert(!a.pen&&!a.lift);
    people=[];ctx.drawCora62();assert.equal(depth,0);
    assert.deepEqual(people[0].slice(0,2),[a.x,a.y]);prev=a;
  }
}
assert.equal(ctx.coraPose62(1).lift,1);assert.equal(ctx.coraPose62(4.25).pen,1);
reduced=true;
for(const t of [0,1,3,7,9]){
  ctx.t=t;people=[];ctx.drawCora62();assert.deepEqual(people[0].slice(0,2),[360,305]);
}
console.log("OK • Cora, mapa, juramentos, ciclo em 20/60/144 FPS e movimento reduzido");
for(const s of [3.9999,4,7.9999,8])assert.equal(ctx.coraPose62(s).desk,s>=4&&s<8);
let msg;
ctx.secretPath=()=>"Classe de teste";ctx.dialog=(title,body)=>{msg=body};
vm.runInNewContext(fs.readFileSync(__dirname+'/../src/anais.js','utf8'),ctx);
ctx.libraryTalk();
assert.match(msg,/Cora.*Cedro.*Classe de teste.*Arsenal/);
console.log("OK • troca de gesto e diálogo da Biblioteca");
