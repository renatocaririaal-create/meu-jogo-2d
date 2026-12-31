const vm=require("vm"),fs=require('fs'),assert=require('assert');
const code=['arquivo60','historia60'].map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n');
for (const path of [[2,3],[3,2]]){
 const p={vale:{},archive60:0};
 let d,awards=0,msg;
 const c={p,valeTarget:()=>({i:2}),dialog:(name,text,actions=[])=>d={name,text,actions},say:v=>msg=v,awardGuide60:()=>{awards++;p.guide60=true;return true}};
 vm.runInNewContext(code,c);
 for(const zone of path){
   p.vale.zone=zone;Object.assign(p,zone===2?{x:350,y:150}:{x:510,y:506});
   c.inscription60();
   const [name,act]=d.actions[0];
   assert.equal(name,"Copiar inscrição");
   if(process.argv[2]){
     const prev=p.archive60;
     p.x+=43;act();assert.equal(p.archive60,prev);p.x-=43;
   }
   act()?.();c.inscription60();assert.equal(d.actions.length,0);
 }
 assert.equal(p.archive60,3);
 p.vale.zone=1;c.senaStory60();
 const [name,claim]=d.actions[0];
 assert.equal(name,'Receber bússola');claim()?.();
 if(process.argv[2]){claim();assert.equal(awards,1)}
 c.senaStory60();assert.equal(d.actions.length,0);
 console.log(path.join('-'),d.name,'OK')
}
