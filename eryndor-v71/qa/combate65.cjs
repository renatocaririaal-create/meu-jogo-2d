// Teste determinístico de geometria, temporização e dano com a IA real e aliados isolados.
const assert=require('node:assert/strict'), fs=require('node:fs');
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(a,b,c)=>Math.max(b,Math.min(a,c));
const p={x:400,y:590,hp:100,armor:0,company:{heroes:[],beasts:[]}},strike={},finishes=[],t=0;
const watchMove=()=>{},activeLand=()=>7,squad=()=>[],max=()=>100,incoming=n=>n,hookGoblin=()=>false,oakOrc=()=>false;
let dashTime=0;
const cues=[],roadSound65=(w,k)=>cues.push(k),connectBlade=()=>20,battleScene=()=>7;
const load=n=>fs.readFileSync('src/'+n+'.js','utf8');
const body=load('companhia').split('function roamingBeast')[1].split('function companyStep')[0];
const {step,hit,damage,aim,eligible,dodge}=eval(load('combate65')+'\nfunction roamingBeast'+body+
 '\n({step:roamingBeast,hit:roadStrike65,damage:banditDamage65,aim:banditAim65,eligible:roadBandit65,dodge:roadDodge65})');
for(const dt of [.025,.033,.05]){
  for(const id of [4,5]){
    for(const mode of ['hold','move','dash']){
      let w={id,kind:1,zone:7,x:364,y:590,hp:31,home:{x:364,y:590},wait:0,flash:0,warn:0};
      p.company.beasts[id^1]={hp:0};
      p.hp=100;p.y=590;p.x=400;dashTime=0;cues.length=0;
      step(w,dt);
      assert.equal(w.warn,id===4?.85:1.05);
      assert(!hit(w,dodge(w,p)));
      assert(!eligible({...w,invader:true}));
      assert(!eligible({...w,zone:4}));
      for(const d of [0,12,13,20,21,57,58]){
        assert.equal(hit(w,{x:w.mark.x,y:590+d}),id===4?d<=12:d>=21&&d<=57);
      }
      if(mode==='move'){if(id===4)p.y+=20;else p.x=370}
      if(mode==='dash')dashTime=.15;
      while(w.warn>0){step(w,dt);w=JSON.parse(JSON.stringify(w))}
      assert.equal(w.x,id===4?442:364);
      assert.equal(p.hp,mode==='hold'?88:100);
      assert.equal(w.open65,mode==='hold'?0:.95);
      assert.equal(damage(w,true),20);
      assert.equal(damage(w,false),mode==='hold'?20:32);
      assert.equal(damage(w,false),20);
      assert.deepEqual(cues,mode==='hold'?['warn','hit']:['warn','miss','counter']);
    }
  }
}
const edge={home:{x:364,y:590},id:4,zone:7,kind:1,x:364,y:642,hp:80,warn:.4,flash:0,wait:0};
step(edge,.03);assert.equal(edge.warn,0);assert(edge.wait>0);
aim(edge,{x:364,y:650});assert.equal(edge.mark.y,642);assert(hit(edge,edge));
console.log('OK · 18 duelos, retomada, fronteiras dos golpes, dano único e migração');
