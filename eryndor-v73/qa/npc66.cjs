const fs=require("fs"),vm=require("vm"),assert=require("assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
const n={zone:6,x:489,y:425,hp:100},p={watch:{resin:2},company:{heroes:[{},n]},time:9,x:170};
let shapes=0;
const c=vm.createContext({p,t:1,dist:(u,v)=>Math.hypot(u.x-v.x,u.y-v.y),landmarks:[0,0,0,n],activeLand:()=>0,box:()=>shapes++,ellipse:()=>shapes++,ink:"",cream:""});
vm.runInContext(read("npcs")+read("npc66")+";this.teo=people[2]",c);
let peak=0,day=0,lines=new Set;
for(const tech of [0,1,2]){
 p.temper66=tech;
 let prior;
 for(let i=0;i<1440;i++){
  p.time=i/60;c.routines();const r=c.teo;
  if(prior)peak=Math.max(peak,c.dist(prior,r));
  prior={...r};
  if([9,16].includes(p.time)){
    assert.equal(r.task,["Polindo âmbar","Ajustando botas","Rebitando placas"][tech]);
    shapes=0;c.workGesture(r);assert(shapes>0);day++;
  }
 }
 n.zone=6;assert.match(c.naraCamp66(),/vira a folha/);n.zone=7;assert.match(c.naraCamp66(),/assinatura/);
 lines.add(c.naraCamp66());lines.add(c.teoWords66());
}
assert.equal(lines.size,6);assert(peak<6.51);
p.watch.resin=1;assert.match(c.naraCamp66(),/santuário/);assert.match(c.teoWords66(),/santuário/);
p.watch.resin=0;p.time=9;c.routines();assert.equal(c.teo.task,"Forja");assert.match(c.naraCamp66(),/leitões/);
const h=read("historia");assert(h.indexOf("if(windowTalk(near))")<h.indexOf("teoWords66()"));
console.log({peak,day,lines:lines.size});
