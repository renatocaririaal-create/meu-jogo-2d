// Ensaios a 40 Hz, sem mover o personagem por comandos de teste no jogo real.
const fs=require("fs"),vm=require("vm"),assert=require("assert");
const root=process.argv[2]||'src';
function extract(file,start,end){
 const s=fs.readFileSync(root+'/'+file+'.js','utf8');
 return s.slice(s.indexOf(start),s.indexOf(end,s.indexOf(start)));
}
const code=fs.readFileSync(root+'/combate65.js','utf8')+extract('vigilia','function watchMove','function watchStep')+
 extract('companhia','function roamingBeast','function companyStep');
function sim(y=424,extra={}){
 const beasts=[0,1,2,3].map(id=>({id,zone:6,kind:-1,x:id<2?680:755,y,home:{x:725,y},hp:id%2?0:305,life:305,down:60,wait:0,warn:0,flash:0,prey:-2}));
 const p={x:720,y,armor:0,hp:9999,company:{beasts,heroes:[],fronts:[]}};
 const ctx={p,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),activeLand:()=>6,soundFX(){},dashTime:0,max:()=>100,squad:()=>[],incoming:n=>n,hookGoblin:()=>false,oakOrc:()=>false,clamp:(a,b,c)=>Math.max(b,Math.min(a,c)),...extra};
 vm.runInNewContext(code,ctx);
 const tick=()=>{for(const w of beasts)ctx.roamingBeast(w,.025)};
 return {beasts,p,ctx,tick};
}
for(const y of [424,210,686]){
 const {beasts,p,tick}=sim(y),[a,,b]=beasts;
 let overlap=0,close=0,bad=0,n=[0,0];
 for(let i=0;i<480;i++){
  const prior=[a.warn,b.warn];tick();
  if(a.warn>0&&b.warn>0)overlap++;
  if(Math.hypot(a.x-b.x,a.y-b.y)<20)close++;
  for(const [j,w] of [a,b].entries()){
   if(w.warn>0&&prior[j]<=0)n[j]++;
   if(w.y<210||w.y>686)bad++;
  }
 }
 console.log({y,overlap,close,bad,n,damage:9999-p.hp});
 if(!process.argv[2])assert(!overlap&&!close&&!bad&&n.every(v=>v>=3));
}
if(!process.argv[2]){
 for(const situation of ["miss","hit","hunter","dash","leave"]){
  const {beasts,p,ctx,tick}=sim();
  beasts[2].hp=0;
  const wolf=beasts[0];
  tick();
  assert.strictEqual(wolf.warn,.68);
  const saved=JSON.parse(JSON.stringify(wolf));
  delete saved.pineLand;delete saved.pineOpen;
  beasts[0]=saved;
  if(situation==="hunter")p.company.heroes=[{i:1,zone:6,rest:0,x:p.x,y:p.y,hp:100}];
  if(situation==="leave")ctx.activeLand=()=>0;
  if(situation==="dash")ctx.dashTime=1;
  if(["hunter","miss"].includes(situation))p.x+=28;
  for(let i=0;i<28;i++)tick();
  assert.strictEqual(saved.x,720);
  assert.strictEqual(saved.pineLand,.18);
  assert.strictEqual(saved.pineOpen,["miss","dash","leave"].includes(situation)?.82:0);
  assert.strictEqual(p.hp,situation==="hit"?9987:9999);
  if(situation==="hunter")assert.strictEqual(p.company.heroes[0].hp,87);
  if(situation==="miss"){
   Object.assign(ctx,{strikeDamage:()=>10,hookGoblin:()=>false,enemies:[],strike:{},swing:null,landingShot:null,sparks:[],chain:0,battleScene:()=>6,t:1});
   vm.runInNewContext(extract("lamina","function connectBlade","function drawHits"),ctx);
   assert.strictEqual(ctx.connectBlade(saved,true),10);
   assert.strictEqual(ctx.connectBlade(saved,false),17);
   assert.strictEqual(ctx.strike.shown,17);
   assert.strictEqual(ctx.connectBlade(saved,false),10);
  }
  for(let i=0;i<34;i++)tick();
  assert.strictEqual(saved.pineOpen,0);
  console.log(situation,"OK");
 }
}
for(const first of [22,24]){
 const {p,beasts,ctx}=sim();
 const a={...beasts[0],id:first},b={...beasts[2],id:first+1};
 beasts[first]=a;beasts[first+1]=b;
 let close=0,both=0;
 for(let i=0;i<480;i++){
  for(const w of [a,b])ctx.roamingBeast(w,.025);
  if(a.warn>0&&b.warn>0)both++;
  if(ctx.dist(a,b)<20)close++;
 }
 console.log("dupla",first,{close,both});
 if(!process.argv[2])assert(!close&&!both);
}
if(!process.argv[2]){
 const {p,ctx,tick,beasts}=sim(324,{save:()=>true,say(){},t:1});
 const w=beasts[3];
 Object.assign(w,{home:{x:810,y:324},pineLand:.16,pineOpen:.5,assist:20});
 Object.assign(p,{lv:20,x:840,y:345,post59:1,vale:{zone:6}});
 beasts[0].hp=beasts[2].hp=0;
 vm.runInNewContext(fs.readFileSync('src/postal.js','utf8'),ctx);
 ctx.stirDen59();
 assert(w.hp===305&&w.pineLand===0&&w.pineOpen===0&&w.assist===null);
 for(let i=0;i<25;i++)tick();
 assert(w.warn===0);
 tick();assert(w.warn===.68);
 p.y=290;
 for(let i=0;i<28;i++)tick();
 assert(w.pineOpen===.82&&p.hp===9999);
 w.hp=0;w.down=0;p.x=540;
 tick();assert(w.hp===305&&w.pineLand===0&&w.pineOpen===0);
 console.log("Toca 3, salto, erro e recuperação comum OK");
}
