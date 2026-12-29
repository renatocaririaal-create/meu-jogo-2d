const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const src=name=>fs.readFileSync('src/'+name+'.js','utf8');
const context=vm.createContext({p:{lamp:{heard:0,choice:""},vale:{days:1}},dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)});
vm.runInContext(src("npcs")+src("npc63")+src("companhia").split('function npcMove')[1].split('function migrate')[0].replace(/^\(h,a/,'function npcMove(h,a')+src("vigilia").slice(src('vigilia').indexOf('function watchMove'),src('vigilia').indexOf('function watchStep')),context);
for(let i=0;i<1440;i++){
  let a=vm.runInContext('workShift(shifts[2][1],'+i/60+')',context);
  for(let x of [560,570,574])assert(Math.hypot(x-a.x,345-a.y)<43);
}
for(let hz of [20,60,120]){
 const east={zone:0,x:510,y:346},west={zone:0,x:740,y:346};
 let sep=Infinity;
 for(let i=0;i<4*hz;i++){
  context.npcMove(east,{x:800,y:346},80,1/hz);
  context.npcMove(west,{x:460,y:346},80,1/hz);
  sep=Math.min(sep,context.dist(east,west));
 }
 console.log(hz,east.x,west.x,sep);
 assert(east.x>701&&west.x<530);assert(sep>=26);
}
vm.runInContext(src("lanterna"),context);
for(const [hour,detail] of [[1,"vigia"],[8,"cantis"],[13,"pegadas"],[18,"cabo"]]){
  vm.runInContext('Object.assign(people[4],workShift(shifts[2][1],'+hour+'))',context);
  assert(context.ivoDuty63().includes(detail));
}
let panel;
context.dialog=(title,message,options,back)=>panel={title,message,options,back};
context.p.caveQuest=3;
for(const [k,word] of [[0,""],[1,"cantil"],[2,"cabo"]]){
 context.p.knot63=k;
 context.lanternTalk("ivo");
 assert(panel.options.some(a=>a[0]==="Martelo de Ivo"));
 const choice=panel.options.find(a=>a[0]==="O nó da Luna");
 assert.equal(!!choice,k!==0);
 if(choice){
  choice[1]()();
  assert(panel.message.includes(word));panel.back();
  assert(panel.options.some(a=>a[0]==="Anotar a contagem"));
 }
 context.lanternTalk("yara");
 assert(!panel.options.some(a=>a[0]==="O nó da Luna"));
}
for(const [x,y,goal] of [[300,350,850],[750,420,320],[705,214,550],[561,342,685],[684,333,561]]){
 const h={x,y,zone:0};
 for(let i=0;i<600;i++){
  context.npcMove(h,{x:goal,y:346},80,1/60);
  if(h.x>=576&&h.x<678)assert(h.y>=321&&h.y<=365);
 }
 assert.equal(h.x,goal);assert.equal(h.y,346);
}
console.log("1440 minutos, 3 trajetórias duplas, 5 travessias, 4 afazeres e 3 reações OK");
