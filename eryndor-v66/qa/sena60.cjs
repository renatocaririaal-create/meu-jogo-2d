const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=n=>fs.readFileSync('src/'+n+'.js','utf8');
let balance=0,commands=0;
const c={p:{vale:{letter:0},x:660},vw:300,t:2,g:{save(){balance++},restore(){balance--},translate(){},rotate(){}},
 shape(){commands++},ellipse(){commands++},cream:'',ink:''};
vm.runInNewContext('function workShift'+read('npcs').split('function workShift')[1].split('const shifts=')[0]+read('herbario-npc')+read('sena60'),c);
let n=0,far=[0,0,0];
for(const letter of [0,1,2,3]){
 c.p.vale.letter=letter;
 for(let min=0;min<1440;min++)for(let i=1;i<=2;i++){
   c.p.time=min/60;c.p.x=160+i*500;
   const old=c.schoolResident({i}),r=c.resident60(old);
   if(i===1&&letter===3)assert.equal(r,old);
   const d=Math.hypot(r.x-c.p.x,r.y-343);
   assert(d<70&&r.y>=294&&r.y<=409);
   far[i]=Math.max(d,far[i]);
   c.gesture60(r);assert.equal(balance,0);n++;
 }
}
for(const i of [1,2]){
 c.p.vale.letter=0;c.p.x=i*500+160;c.p.time=14;
 const lines=new Set();
 for(let j=0;j<5;j++){
   c.p.archive60=Math.min(j,3);c.p.guide60=j===4;
   lines.add(c.residentLine60(i));c.gesture60(c.resident60({i}));
 }
 assert.equal(lines.size,i===2?5:3);
}
console.log(n,far,commands,'OK');
