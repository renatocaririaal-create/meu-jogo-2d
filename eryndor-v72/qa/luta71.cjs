const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
function cena(hz,base='src'){
 const c={p:{x:890,y:342,hp:999,armor:0,dead:[0,1,4]},walk:false,direction:[1,0],dashTime:0,t:0,
  incoming:n=>n,guarding:()=>false,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
  tickSnare(){},free:()=>true,say(){},wakeMoths(){},trialStep(){},forestCue63(){if(base==='src')throw Error("som duplicado")},avisos:[],aviso71:e=>c.avisos.push(e.id)};
 vm.runInNewContext(['duelo63','ambar','luta71','combate'].map(n=>base+'/'+n+'.js').filter(n=>fs.existsSync(n)).map(n=>fs.readFileSync(n,'utf8')).join('\n')+';this.pack=enemies',c);
 c.tick=()=>{c.t+=1/hz;c.updateEnemies(1/hz)};
 return c;
}
function dupla(hz,base){
 const c=cena(hz,base),[,,a,b]=c.pack;
 let juntos=0;
 for(let i=0;i<hz*10;i++){
  c.tick();
  if(a.warn&&b.warn)juntos++;
 }
 if(!base){
  assert.equal(juntos,0);
  for(const id of [2,3])assert(c.avisos.filter(i=>i===id).length>=3);
 }
 return juntos;
}
for(const hz of [20,60,144]){
 console.log(hz,fs.existsSync('../v70/src')?dupla(hz,'../v70/src'):'-',dupla(hz));
 for(const lado of [-1,0,1]){
  const c=cena(hz),a=c.pack[2];c.p.dead.push(3);c.tick();
  c.p.y+=lado*a.flank*32;
  for(let i=0;i<hz&&a.warn;i++)c.tick();
  assert.equal(c.p.hp,lado?999:987);
  assert.equal(a.stunned,lado===1?1.1:lado===-1?.72:undefined);
 }
 const c=cena(hz),b=c.pack[3];c.p.dead.push(2);c.walk=true;c.free=()=>false;c.tick();
 assert.equal(b.mark.x,890);c.free=()=>true;c.p.x=884;c.tick();assert.equal(b.mark.x,890);
 const s=b.giro71;
 for(let i=0;i<hz*3&&s===b.giro71;i++)c.tick();
 assert.equal(b.giro71,-s);assert.equal(b.mark.x,909);
}
