const fs=require("fs"),vm=require("vm"),assert=require("assert");
const root=process.argv[2]||'src';
const part=(n,s,e)=>fs.readFileSync(root+'/'+n+'.js','utf8').split(s).slice(1).map((a,i)=>i?'':s+a.split(e)[0]).join('');
const code=part('coroas','function crownDanger','function crownMark')+part('sentinelas','function sentinelStep','function sentinelDamage')+part('vigilia','function watchMove','function watchStep')+part('vale','function hitVale','function valeLabel')+part('combate','function attack(','function dispatchHit');
for(const zone of [2,3]){
 const y=zone===2?253:435,away=y+(zone===2?-1:1);
 const p={x:zone===2?350:510,y,hp:500,armor:0,vale:{zone}};
 const m={p,t:2,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(x,a,b)=>Math.min(Math.max(x,a),b),incoming:x=>x,dashTime:0,impactSound60(){},soundFX(){},playAction(){}};
 vm.runInNewContext(code,m);
 const pair=()=>m.valeFoes=[0,1].map(i=>({id:(zone-2)*2+i,x:p.x+8,y,wait:0,wind:0,hp:100}));
 const [a,b]=pair();
 m.sentinelStep(a,.02);m.crownStep(b,.02);
 console.log(zone,'avisos iniciais',m.valeFoes.filter(f=>f.wind>0).length);
 if(root==="src")assert(a.wind>0&&!b.wind);
 a.wind=.01;b.wind=0;
 m.sentinelStep(a,.02);m.crownStep(b,.02);
 console.log(zone,'próximo aviso no impacto',b.wind>0);
 if(root!=='src')continue;
 assert(!b.wind);
 m.t+=.4;m.crownStep(b,.02);assert(b.wind>0);
 assert(!m.sheltered60());p.y=away;assert(m.sheltered60());
 const hp=p.hp;
 for(const boss of [false,true]){
  p.y=y;
  const e=pair()[Number(boss)],step=boss?m.crownStep:m.sentinelStep;
  step(e,.02);assert(e.wind>0);
  p.y=away;
  for(let i=0;i<160;i++){m.t+=.02;step(e,.02)}
  assert.equal(hp,p.hp);assert(e.wind<=0);assert(!e.open&&!e.openUntil);
  assert(Math.abs(e.x-(boss?690:315))<Math.abs(p.x+8-(boss?690:315)));
 }
 m.attack(true);m.attack(false);m.hitVale(true,120);
 p.y=y;m.landingShot={from:{y:away}};m.hitVale(false,130);
 p.vale.zone=4;p.y=600;assert(!m.sheltered60());
 console.log('OK',zone,'abrigo, retorno, limiar, disparos e Bruma');
}
