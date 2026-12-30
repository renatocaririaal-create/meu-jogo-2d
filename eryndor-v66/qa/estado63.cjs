const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync('src/'+name+'.js','utf8');
for(const [q,k,dead,rest63,timer,expected] of [
 [1,2,[0,0,4,7],null,12,1],[1,3,[0,4],[22],22,2],[2,3,[0,4],[-1],0,2],
 [3,3,[0,4],[99],24,3],[4,3,[0,4],[1.25],1.25,4],[1,null,[0],['5'],12,1]
]){
 const original=JSON.stringify({q,k,dead,rest63,star62:2,bruma:{wins:7,oath:1},cargo61:'ore',bell61:3});
 const data={elden62:original};
 const c=vm.createContext({structuredClone,room:null,localStorage:{getItem:n=>data[n],setItem:(n,v)=>data[n]=v}});
 vm.runInContext(read('estado')+'\n'+read('combate').split('function live')[0]+read('ponte63')+'\nthis.out={save,p,enemies}',c);
 const {save,p,enemies}=c.out;
 assert.equal(p.q,expected);assert.equal(enemies[0].timer,timer);assert.deepEqual([...p.dead],q>=3?[0,4]:[0]);
 assert.equal(p.star62,2);assert.equal(p.cargo61,'ore');
 enemies[0].timer=4.7;c.room={x:40,y:80};assert.ok(save());assert.equal(data.elden62,original);
 const written=JSON.parse(data.elden66);assert.equal(written.rest63[0],4.7);assert.equal(written.y,93);assert.equal(p.y,355);
}
console.log('OK 6 perfis de migração, temporizadores, guardião, interior e legado');
