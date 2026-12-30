const fs=require("fs"),assert=require("assert");
const p={time:0,x:550,hp:100},max=()=>100,litCount=()=>3,vw=800,t=1;
const noop=()=>{},g={save:noop,restore:noop,translate:noop,rotate:noop},box=noop,shape=noop,ellipse=noop,ink="",goldPort="",cream="";
const npcs=fs.readFileSync("src/npcs.js","utf8");
eval(npcs.slice(npcs.indexOf("function workShift"),npcs.indexOf("const shifts"))+fs.readFileSync("src/npc58.js","utf8"));
for(const [id,x,y,i] of [["ruiMar",320,310,1],["sol",555,310,2],["luz",733,387,3]]){
 const a={id}, tasks=new Set();
 let worst=0;
 for(let m=0;m<1440;m++){
   p.time=m/60;portRoutine58(a,i);tasks.add(a.task);
   const d=Math.hypot(a.x-x,a.y-y);
   worst=Math.max(worst,d);assert(d<48);portGesture58(a);
 }
 console.log(id,worst.toFixed(2),[...tasks].join(", "));
 assert(tasks.size>=5);assert.notEqual(portLine58(a,1),portLine58(a,2));
}
for(p.tide of [2,3]) {
  p.lens58=0;assert(portLine58({id:"luz"},1).includes("espuma"));
  p.lens58=2;assert(portLine58({id:"ruiMar"},1).includes("óleo"));
  p.lens58=3;assert(portLine58({id:"ruiMar"},1).includes("cura"));
}
