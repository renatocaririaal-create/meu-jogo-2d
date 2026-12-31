const previous68=require('fs').existsSync('../eryndor-v67/src')?'../eryndor-v67':'../v67';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=(n,root='.')=>fs.readFileSync(root+'/src/'+n+'.js','utf8');
function scene(matron=true,old=false){
 const p={x:495,y:345,vale:{zone:0},lv:10,hp:100,armor:0},audio=[];
 const m={p,t:0,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),max:()=>100,guarding:()=>false,
  dashTime:0,incoming:x=>x,say(){},soundFX(){},spiderSound68:(e,k)=>audio.push(k)};
 const v=read('vigilia');
 vm.createContext(m);
 vm.runInContext(v.slice(v.indexOf('function watchMove'),v.indexOf('function watchStep'))+
  (old?read('serra',previous68):read('serra')+read('luta68')),m);
 p.vale.zone=matron?9:8;
 const e={...m.ridgeFoe(3,565,345),wait:0,matron};
 function tick(dt=.02){m.t+=dt;m.ridgeAI(e,dt)}
 return {m,p,e,tick,audio,status:()=>vm.runInContext('[web,venom].join()',m)};
}
for(const old of fs.existsSync(previous68+'/src/serra.js')?[true,false]:[false]){
 for(const matron of [true,false]){
  const {p,e,tick,m,audio}=scene(matron,old);
  tick();m.dashTime=.1;tick(.86);assert.equal(p.hp,100);assert.equal(e.stun>0,!old);
  if(!old){assert.deepEqual(audio,['warn','miss']);assert.equal(e.impact,m.t)}
  const a=scene(matron,old);
  a.tick();a.p.y=399;a.tick(.86);assert(a.e.stun>0);assert.equal(a.p.hp,100);
  a.p.y=345;a.p.x=535;a.tick(2);a.tick();a.p.x+=matron?0:-25;a.tick(1.2);
  assert.equal(a.p.hp,old?92:100);
 }
 console.log(old?'v67':'v68','dash, saída a sul, segunda marca');
}
for(const [queen,d,hit] of [[true,39.99,false],[true,40,true],[true,107.99,true],[true,108,false],[false,49.99,true],[false,50,false]]){
 const {m,e,p,tick,status,audio}=scene(queen);
 e.turn=1;e.pattern68="web";p.x=535;tick();p.x=565-d;tick(1.2);
 assert.equal(p.hp,hit?92:100);assert.equal(status(),!hit?'0,0':queen?'2,4':'0,4');
 assert.deepEqual(audio,['warn',hit?'hit':'miss']);
 if(hit&&queen){tick(2);assert(e.wind<=0);m.valeFoes=[];m.ridgeHit(true,80);assert.equal(status(),"0,4")}
}
for(const rate of [30,60,120]){
 const {e,p,tick}=scene(false);e.turn=1;e.pattern68="web";
 for(let i=0;i<rate*1.2;i++){p.x=565+55+Math.min(95,i*95/rate);p.y=345;tick(1/rate);if(e.wind>0)break}
 assert(e.wind>0,'perseguição sem ataque');assert.equal(e.pattern68,'web');
}
console.log('OK limites, efeitos, recuperação, perseguição');
