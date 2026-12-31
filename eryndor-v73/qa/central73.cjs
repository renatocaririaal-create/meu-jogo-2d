const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync('src/estado.js','utf8');
let n=0;
for(const wins of [3,7])for(const oath of [0,1,2,3,'1'])for(const star62 of [0,1,2])for(const sinal73 of [0,1,2,-1,'2',3]) {
 const old=JSON.stringify({bruma:{wins,oath},star62,sinal73,gold:87});
 const db={elden72:old,elden71:'{"gold":11}'};
 const c={structuredClone,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v},room:null,enemies:[],snapshot63:p=>p};
 vm.runInNewContext(src+';this.read=p;this.write=save;',c);
 const ok=wins===7&&[1,2].includes(oath);
 assert.equal(c.read.sinal73,ok&&star62===2&&[1,2].includes(sinal73)?sinal73:0);
 assert.equal(c.read.bruma.oath,ok?oath:0);
 assert(c.write());assert.equal(db.elden72,old);assert.equal(JSON.parse(db.elden73).gold,87);
 db.elden73='{}';assert(!c.write());n++;
}
console.log(n,'migrações, juramentos e conflitos OK')
const c={p:{vale:{zone:4},bruma:{wins:7},star62:2},crossing:false,brumaTarget:()=>"Pousada",advanceValeDay(){this.days++},max:()=>100};
vm.runInNewContext(fs.readFileSync('src/janelas73.js','utf8'),c);
for(const oath of [1,2])for(const vila of [1,2])for(const etapa of [0,1,2]){
 c.p.bruma.oath=oath;c.p.sinal73=etapa;c.p.x=vila===1?184:916;
 assert.equal(c.podeSinal73(vila,etapa),etapa!==2&&((etapa===1)===(vila===oath)));
 c.crossing=true;assert(!c.podeSinal73(vila,etapa));c.crossing=false;
 c.p.vale.zone=10;assert(!c.podeSinal73(vila,etapa));c.p.vale.zone=4;
}
console.log("Duas vilas, duas escolhas, travessia, mapa errado e conclusão OK")
for(const [day,last,expected] of [[5,99,5],[5,4,4],[0,-1,-1],[2,"3",2],[-1,9,0]]){
 const raw=JSON.stringify({vale:{days:day},bruma:{lastDuel:last,wins:7,oath:1}});
 const env={structuredClone,localStorage:{getItem:k=>k==='elden72'?raw:null}};
 vm.runInNewContext(src+';this.read=p;',env);
 assert.equal(env.read.bruma.lastDuel,expected);
}
console.log('Calendário de duelos OK')
