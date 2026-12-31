const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/../src/'+n+'.js','utf8');
const p={q:4,x:320,time:0,watch:{resin:2},temper66:1,vale:{zone:0}};
let msg,buttons,marks=[];
const c={p,t:0,ink:'black',cream:'white',room:null,activeLand:()=>0,
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),dialog:(_,s,b=[])=>{msg=s;buttons=b},
  say:()=>{},ellipse:(...args)=>marks.push(args),box:(...args)=>marks.push(args)};
const sim=read('simulacao'),inside=read('mundo-interiores');
vm.runInNewContext([...['npcs','npc66','npc71','janela','historia71','premio71'].map(read),
  inside.slice(0,inside.indexOf('const clock')),
  'let door,near;function target(){'+sim.slice(sim.indexOf('door = rooms'),sim.indexOf('stepEve(dt)'))+'return !door&&near}',
  'this.people=people'].join('\n'),c);
const max=[0,0,0],jobs=new Set();
for(p.semente71 of [0,1,2,3])for(let m=0;m<1440;m++){
  p.time=m/60;c.routines();
  for(p.windowCase of [0,1,2]){
    const a=c.windowWitness(),point=c.windowPoint();
    p.x=point.x;p.y=point.y;
    assert.equal(c.target()?.id,a.id,JSON.stringify({m,a,point}));
    const d=c.dist(p,a);max[p.windowCase]=Math.max(max[p.windowCase],d);
    if(p.semente71&&a.id!=='teo'){
      marks=[];c.workGesture(a);
      const working=!a.walk&&a.task!=='Descanso';
      assert.equal(marks.length>0,working);
      if(working)jobs.add(a.task);
    }
  }
}
console.log('17280 acessos, distâncias máximas',max,'tarefas',jobs.size);
assert.equal(jobs.size,12);
function tap(name){
 const b=buttons.find(b=>b[0]===name);assert(b,name);const next=b[1]();if(typeof next==='function')next();
}
function talk(id){
 const a=c.people.find(a=>a.id===id);p.x=a.x;p.y=a.y;assert.equal(c.target(),a);
 c.recordVisit(a);assert(c.windowTalk(a));
}
for(const order of [['teo','nina'],['nina','teo']])for(const choice of [2,3])for(const first of [true,false]){
 Object.assign(p,{time:10,visits:{},semente71:1,windowCase:0});c.routines();
 talk('ada');tap('Investigar a janela');
 for(const id of order){talk(id);tap('Anotar pista')}
 assert.equal(p.windowCase,3);
 function seed(){
  talk('ada');tap('Mostrar semente');tap(buttons[choice-2][0]);tap(buttons[0][0]);assert.equal(p.semente71,choice);
 }
 if(first)seed();
 talk('ada');if(!first)tap('Resolver a janela');
 for(const name of ['Gota','Lua','Folha','Gota','Aprender a receita'])tap(name);
 assert.equal(p.windowCase,5);if(!first)seed();
 assert.equal(p.visits.ada,3);assert.equal(p.visits.nina,1);
 talk('ada');assert.match(msg,choice===2?/horta/:/defesa/);
 assert.match(c.words71(c.people[5]),choice===2?/canteiro/:/ramos/);
}
console.log('8 percursos de diálogo completos');
for(const a of [c.people[3],c.people[5]])for(p.semente71 of [2,3]){
 const snapshot=JSON.stringify(p);
 assert.notEqual(c.words71(a,1),c.words71(a,3));
 assert.equal(JSON.stringify(p),snapshot);
}
console.log('4 lembranças tardias sem mutação');
