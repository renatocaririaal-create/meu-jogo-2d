const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=n=>fs.readFileSync('src/'+n+'.js','utf8');
let response,n=0,peak=0,far=0;
const p={vale:{zone:1},herb:0};
const c={p,windTalk65:()=>{},dialog:(name,msg,actions)=>response={name,msg,actions}};
vm.runInNewContext('function workShift'+read('npcs').split('function workShift')[1].split('const shifts=')[0]+read('herbario-npc')+read('sena60')+read('npc65')+read('npc67')+read('npc72')+read('vale').split('let valeLayer')[0],c);
for(const letter of [0,1,2,3])for(let i=0;i<2;i++)for(let wind=0;wind<4;wind++){
 p.vale.letter=letter;p.wind65=wind;
 let last;
 for(let min=0;min<1440;min++){
   p.time=min/60;
   const r=c.resident(i);
   const distance=Math.hypot(r.x-(i?660:158),r.y-343);
   assert(distance<70);far=Math.max(far,distance);
   if(last)peak=Math.max(peak,Math.hypot(last.x-r.x,last.y-r.y));
   last=r;n++;
 }
 p.time=9;
 c.visitVale(c.resident(i));
 const button=response.actions.find(a=>a[0]==='O recado do vento');
 assert.equal(!!button,i===0&&wind===1);
 if(button)assert.equal(button[1](),c.windTalk65);
 if(!i)assert(response.actions.some(a=>a[0]==='Descansar'));
 if(i&&letter===1)assert(response.actions.some(a=>a[0]==='Receber resposta'));
}
console.log({n,peak,far});
assert(peak<=6.500001);
for(let i=0;i<2;i++){
 const jobs=new Set(),lines=new Set();
 for(let n=1;n<=3;n++){
   p.wind65=n;p.time=9;
   jobs.add(c.resident(i).task);
   lines.add(c.windMemory65(i));
 }
 assert.equal(jobs.size,3);assert.equal(lines.size,3);
}
console.log("OK, seis tarefas e seis memórias");
