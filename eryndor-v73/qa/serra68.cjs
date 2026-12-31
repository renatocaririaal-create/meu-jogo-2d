const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=n=>fs.readFileSync('src/'+n+'.js','utf8');
for(const id of [0,1,2,3,4,5,6,7,8]){
 let success=false;
 const p={vale:{zone:0},bell61:0,hp:26,lv:4,xp:22,ridge:{raid:id===6}};
 const c=vm.createContext({p,say(){},grantXP(){p.hp=200;p.lv++;p.xp=1;return 100},save:()=>success});
 vm.runInContext(read('vitoria67')+read('travessia61')+read('ninho68')+read('serra'),c);
 p.vale.zone=id===8?9:8;
 const e={id:id===8?3:id,matron:id===8,hp:0};
 c.valeFoes=[e];
 const before=JSON.stringify(p);
 c.ridgeDeath(e,true);
 assert.equal(JSON.stringify(p),before);assert.equal(e.hp,1);assert.equal(c.valeFoes.length,1);
 success=true;e.hp=0;c.ridgeDeath(e,true);c.ridgeDeath(e,true);
 assert.equal(c.valeFoes.length,0);
 if(id===8)assert(p.ridge.matron&&p.lv===4);
 else {assert.equal(p.lv,5);if(id===4)assert.equal(p.bell61,1);if(id===6)assert.equal(p.ridge.escorts,1);else assert.equal(p.ridge.wins,1<<id)}
 p.x=402;p.y=602;assert.equal(c.nearNest68(),id!==8);p.x++;assert(!c.nearNest68());
}
console.log('Serra e Gruta • 9 falhas, retomadas e chamadas repetidas, limite do ninho');
