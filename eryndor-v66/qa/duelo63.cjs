const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function scene(hz,root='src'){
 const env={p:{x:720,y:343,hp:800,dead:[2,3,4],armor:0},t:0,dashTime:0,walk:false,direction:[1,0],guarding:()=>false,
  incoming:v=>v,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(v,l,h)=>Math.max(l,Math.min(h,v)),trialStep(){},wakeMoths(){},free:()=>true,snare:null,tickSnare(){},cues:[],forestCue63:e=>env.cues.push(e.id)};
 vm.runInNewContext(['duelo63.js','combate.js'].map(n=>fs.existsSync(root+'/'+n)?fs.readFileSync(root+'/'+n,'utf8'):'').join('\n')+';this.foes=enemies;',env);
 env.step=()=>{env.t+=1/hz;env.updateEnemies(1/hz)};
 return env;
}
function probe(hz,root){
 const s=scene(hz,root),[frog,bloom]=s.foes;
 Object.assign(bloom,{x:744,y:348});
 let first=0,windX=0,min=Infinity;
 for(let i=0;i<6*hz;i++){
   s.step();
   assert(!(frog.warn>0&&bloom.warn>0));
   if(bloom.warn>0&&!first)first=s.t;
   if(bloom.warn>0)min=Math.min(min,s.dist(frog,bloom));
   if(s.t<.27)windX=Math.max(windX,frog.x-742);
 }
 return {first,min,windX,cues:s.cues}
}
for(const h of [20,60,144]) console.log(h,fs.existsSync('../v62/src')?probe(h,'../v62/src'):fs.existsSync('../eryndor-v62/src')?probe(h,'../eryndor-v62/src'):'sem 62',probe(h,'src'));
for(const hz of [20,60,144]){
 const data=probe(hz,'src');
 assert(data.windX>9&&data.first>0&&data.first<1.7&&data.min>=54);
 assert(data.cues.length>=5&&data.cues.every((n,i)=>n===i%2));
 for(const when of [.18,.48,2]){
   const s=scene(hz), [a]=s.foes;
   s.p.dead.push(1);
   s.step();
   while(a.warn>0){if(s.t+1e-7>=when)s.p.x=685;s.step()}
   assert.equal(s.p.hp,when===2?792:800);
   assert.equal(a.stunned,when===.18?1.1:when===.48?.72:undefined);
 }
 let ranges=[];
 for(const y of [165,343,570])for(const dy of [-40,0,40])for(const dx of [-60,0,28,69,104]){
   const s=scene(hz),[a,b]=s.foes;
   s.p.y=y;a.y0=b.y0=y;
   Object.assign(a,{x:735,y:y+dy});
   Object.assign(b,{x:s.p.x+dx,y});
   for(let i=0;i<hz*5&&!b.warn;i++)s.step();
   assert(b.warn>0,'Flor precisa atacar em cada cenário');
   assert(s.dist(a,b)>=54&&s.dist(b,s.p)<=86);ranges.push(s.dist(b,s.p));
 }
 console.log(hz,Math.min(...ranges),Math.max(...ranges));
}
const s=scene(60), [a,b]=s.foes;
s.step();
while(a.warn>0){
 s.p.x=(s.t<.12||s.t>.4)?685:720;
 s.step();
}
assert.equal(a.stunned,.72);
s.p.dead.push(0);
b.x=790;b.y=343;b.cd=0;
s.step();
assert(b.warn>0&&!b.cover63);
console.log("135 flancos, leitura do salto, retorno à mira e flor sozinha OK");
// Intervalos em milissegundos. O renderizador limita cada passo a 50 ms.
const gaps=[16,16,16,92,33,8,17,50,14,70,8,27];
for(let offset=0;offset<gaps.length;offset++){
 const tick=(s,i)=>{
   const dt=Math.min(.05,gaps[(offset+i)%gaps.length]/1000);
   s.t+=dt;s.updateEnemies(dt);
 };
 const s=scene(60), [frog,flower]=s.foes;
 Object.assign(flower,{x:744,y:348});
 for(let i=0;s.t<6;i++){
   tick(s,i);
   assert(!(frog.warn>0&&flower.warn>0));
   if(flower.warn>0){
     assert(s.dist(frog,flower)>=54);
     assert(s.dist(s.p,flower)>=48&&s.dist(s.p,flower)<=86);
   }
 }
 assert(s.cues.length>=5&&s.cues.every((v,i)=>v===i%2));
 for(const when of [.18,.48,2]){
   const duel=scene(60),[f]=duel.foes;
   duel.p.dead.push(1);
   tick(duel,0);
   for(let i=1;f.warn>0;i++){
     assert(i<100);
     if(duel.t>=when)duel.p.x=685;
     tick(duel,i);
   }
   assert.deepEqual(duel.cues,[0]);
   assert.equal(f.landing,.25);
   assert.equal(duel.p.hp,when===2?792:800);
   assert.equal(f.stunned,when===.18?1.1:when===.48?.72:undefined);
 }
}
console.log('12 ciclos irregulares de alternância e 36 impactos OK');
