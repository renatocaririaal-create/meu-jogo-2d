// Todas as referências entre agentes são índices, para salvar sem ciclos.
const territories={0:"Elden",4:"Bruma",6:"Pinheiros",7:"Estradas",8:"Serra",9:"Gruta"};
const havens={0:[320,349],4:[550,327],6:[489,425],7:[550,590],8:[535,340],9:[332,363]};
const hunters=[
  ["Téo",6,512,440,"rastreador","#23695b","#693c2e"],
  ["Nara",6,580,443,"duelista","#754892","#da7946"],
  ["Kael",0,377,355,"protetor","#305589","#d6d5eb"],
  ["Yuna",8,510,368,"exploradora","#ad483d","#473347"],
  ["Maíra",4,535,327,"exploradora","#51773c","#eca85c"],
  ["Enzo",8,457,355,"protetor","#355966","#98603a"]
];
const dens=[
  [6,350,465],[6,725,440],[6,295,335],[6,810,324],
  [7,364,590],[7,723,590],[8,345,536],[8,617,621],
  [4,364,484],[4,721,478],[9,601,409],[9,703,305],[0,797,440],[0,1014,246]
];
populateWorld();
const atPoint=([x,y])=>({x,y});
const refuge=z=>atPoint(havens[z]);
function newCompany(){
  const heroes=hunters.map(([name,zone,x,y],i)=>{
    p.watch.hunts[i]??=0;
    return {name,i,zone,x,y,wait:0,cut:0,hp:100,energy:100,rest:0,think:0,
      target:-1,plan:"Observando",kills:0,trips:0,visited:1<<zone,cleared:0,loot:0,style:hunters[i][4]};
  });
  const beasts=dens.map(([zone,x,y],id)=>{
    const life=(65+12*p.lv)*(zone===9?2:1);
    return {id,zone,x,y,kind:zone===9?3:zone===7?1:zone===4||zone===0?0:-1,home:{x,y},life,hp:life,wait:.5,warn:0,flash:0,down:0,prey:-2};
  });
  const c={heroes,beasts,log:[],clock:0,stock:4,day:p.vale.days,prosper:0};
  upgradeWorld(c);
  return c;
}
p.company??=newCompany();
upgradeWorld(p.company);
if(p.vale.zone===6)watchSpawn();
const activeLand=()=>room||p.harbor||p.inCave||p.coast?-1:p.vale.zone;
function localBeasts(){return p.company.beasts.filter(e=>e.zone===activeLand()&&e.hp>0)}
function recordHunt(s){
  const log=p.company.log;
  log.unshift(s);log.length=Math.min(log.length,9);
}
function companyPanel(){
  const c=p.company;
  const rows=c.heroes.filter(h=>h.zone===activeLand()).sort((a,b)=>scoutLevel(b.i)-scoutLevel(a.i)).map(h=>
    "<strong>"+h.name+" · Nv. "+scoutLevel(h.i)+"</strong>　"+territories[h.zone]+
    "<br>"+h.plan+" · "+Math.ceil(h.hp)+" PV · "+p.watch.hunts[h.i]+" abates");
  dialog("Companhia Livre","30 aventureiros · "+c.leagues.length+" guildas<br><br>"+(rows.join("<br><br>")||"Nenhum aventureiro nesta área.")+"<br><br>Aldeia da Névoa · etapa "+(villageStage()+1)+"/3 · "+c.prosper+" entregas.<br>Os aventureiros decidem onde caçar mesmo quando você está longe. As atividades pausam com o menu aberto.",
    [["Guildas",leaguePanel],["Fronteiras",frontierPanel],["Histórias de viagem",lifeRoster],["Diário da companhia",()=>dialog("Últimas notícias",c.log.join("<br><br>")||"A companhia saiu para caçar.",[],companyPanel)],["Ranking da guilda",ranking]]);
}
// Ligações físicas. Para ir de Pinheiros à Serra é preciso cruzar a estrada.
const exits={0:{7:[320,538]},4:{7:[100,400]},6:{7:[1004,478]},7:{0:[550,122],4:[997,590],6:[106,590],8:[550,680]},8:{7:[550,172],9:[196,692]},9:{8:[304,348]}};
function nextLand(z,dest){
  if(z===dest)return z;
  if(exits[z][dest])return dest;
  if(z===9||dest===9&&z===7)return 8;
  return 7;
}
function npcMove(h,a,s,dt){
  if(h.zone===0){
    if(h.y>383&&h.x<380&&a.x>380)a={x:320,y:348};
    else if(h.x>336&&a.x<380&&a.y>383)a={x:320,y:348};
    a=crossingPlan63(h,a);
  }
  if(h.zone===7&&Math.abs(h.x-550)>55&&Math.abs(a.y-590)>51)a={x:550,y:590};
  if(h.zone===7&&Math.abs(h.y-590)>51&&Math.abs(a.x-550)>55)a={x:550,y:590};
  watchMove(h,a,s,dt);
}
function migrate(h,z,dt){
  const to=nextLand(h.zone,z),gate=atPoint(exits[h.zone][to]);
  h.plan="Rumo a "+territories[z];
  npcMove(h,gate,83,dt);
  if(dist(h,gate)>6)return;
  Object.assign(h,atPoint(exits[to][h.zone]));
  h.zone=to;h.visited|=1<<to;h.trips++;h.think=2.6;h.cut=0;
  if(to!==7)recordHunt(h.name+" chegou a "+territories[to]+".");
}
function pickHunt(h){
  const c=p.company;
  const g=c.leagues[h.league],teams=[];
  for(const a of c.heroes)if(a!==h&&a.target>=0&&a.rest<=0)(teams[a.target]??=[]).push(a);
  let best=-Infinity,id=-1;
  for(const w of c.beasts){
    if(w.hp<=0)continue;
    const here=w.zone===h.zone,d=here?dist(h,w):0;
    const allies=teams[w.id]||[];
    // Feridos, perigo próximo, disponibilidade de ajuda e distância pesam na decisão.
    const friend=allies.find(a=>a.zone===w.zone&&a.hp<60);
    let score=(here?155-d*.28:-20)+(1-w.hp/w.life)*42+Math.random()*27;
    if(h.target===w.id)score+=48;
    if(here&&d<85)score+=150;
    if(w.zone===9)score+=h.style==="exploradora"?67:12;
    if(here&&w.zone===8&&w.raid)score+=h.style==="protetor"?140:68;
    if(friend)score+=94+(h.life.ambition?55:0);
    if(allies.length)score+=h.life.ties[allies[0].i]*9;
    if(w.invader)score+=(here?170:35)+(h.style==="protetor"?100:0)+(g?.base===w.zone?60:0);
    if(g){
      if(allies.some(a=>a.league===g.id))score+=48;
      if(g.rival!=null&&allies.some(a=>a.league===g.rival))score+=here?36:12;
      if(g.base===w.zone)score+=12;
    }
    if(h.i%6===0&&!h.life.ambition&&w.zone===9)score+=37;
    if(h.i%6===2&&!h.life.ambition)score+=35*(1-w.hp/w.life);
    if(h.life.trust&&w.zone===activeLand()&&dist(w,p)<100)score+=90+12*h.life.trust;
    if(w.zone!==9&&!friend)score-=allies.length*77;
    if(w.zone===9&&allies.length===1)score+=55;
    if(allies.length>=2)score-=155;
    if(h.lastZone===w.zone&&!here)score-=18;
    if(score>best){best=score;id=w.id}
  }
  h.target=id;h.think=.8+Math.random()*.55;
}
function hunterStep(h,dt){
  const c=p.company;
  h.wait-=dt;h.cut-=dt;h.think-=dt;h.walking=false;
  if(enlisted(h))return squadStep(h,dt);
  if(h.hp<=29||h.energy<=10||h.loot>=(h.i%6===5?3:5))h.rest=Math.max(h.rest,1);
  if(lifeStep(h,dt))return;
  if(h.rest>0){
    h.target=-1;
    const a=refuge(h.zone);
    a.x+=((h.i%3)-1)*21;
    if(dist(h,a)>8){h.plan=h.hp<31?"Recuando":"Voltando ao abrigo";npcMove(h,a,82,dt);return}
    h.plan="Descansando";
    if(h.loot){c.prosper+=h.loot;h.life.delivered+=h.loot;h.loot=0}
    h.hp=Math.min(100,h.hp+dt*18);h.energy=Math.min(100,h.energy+dt*21);
    if(h.hp>=100&&h.energy>=100){h.rest=0;h.think=0;h.breaks=(h.breaks||0)+1}
    return;
  }
  const last=c.beasts[h.target];
  if(h.think<=0||last&&last.hp<=0){
    const committed=last&&last.hp>0&&last.zone!==h.zone&&h.intent>0;
    if(!committed){pickHunt(h);h.intent=8}
    else h.think=.6;
  }
  h.intent-=dt;
  const w=c.beasts[h.target];
  h.energy-=dt*.48;
  if(!w){
    if(h.zone===9)return migrate(h,8,dt);
    if(!h.goal||dist(h,h.goal)<7){
      const x=Math.random(),y=Math.random();
      h.goal=h.zone===0?{x:318+x*710,y:341+y*13}:h.zone===7?{x:160+x*790,y:574+y*32}:h.zone===8?{x:180+x*585,y:345+y*400}:{x:154+x*764,y:370+y*250};
    }
    h.plan="Procurando rastros";npcMove(h,h.goal,46,dt);return;
  }
  h.goal=null;
  if(w.zone!==h.zone)return migrate(h,w.zone,dt);
  const teammate=c.heroes.find(a=>a!==h&&a.target===h.target&&a.zone===h.zone&&a.rest<=0);
  h.plan=teammate?"Em dupla com "+teammate.name:w.raid?"Defendendo a vila":"Caçando";
  if(roadBandit65(w)&&w.warn>0&&w.start65&&h.energy>25&&h.style==="duelista"&&roadStrike65(w,h)){
    npcMove(h,roadDodge65(w,h),93,dt);return;
  }
  if(!roadBandit65(w)&&w.warn>0&&dist(h,w.mark)<29&&h.energy>25&&h.style==="duelista"){
    const a=Math.atan2(h.y-w.y,h.x-w.x)+1.1;
    npcMove(h,{x:h.x+52*Math.cos(a),y:h.y+52*Math.sin(a)},93,dt);return;
  }
  if(dist(w,h)>33){
    const a=teammate?{x:w.x+(teammate.i<h.i?17:-17),y:w.y}:w;
    npcMove(h,a,h.style==="rastreador"?86:74,dt);
  }else if(h.wait<=0){
    h.cut=.31;h.angle=Math.atan2(w.y-h.y,w.x-h.x);h.wait=.84;h.energy-=3;
    beastDamage(w,w.life*(.205+Math.min(.14,.014*scoutLevel(h.i)))/(w.zone===9?1.8:1),h);
  }
}
function beastDamage(w,n,hunter){
  if(w.hp<=0)return;
  w.hp=Math.max(0,w.hp-n);w.flash=.14;
  if(w.hp>0)return;
  if(roadBandit65(w)){w.start65=null;w.open65=w.impact65=0}
  if(w.zone===6&&w.kind<0){w.pineLand=0;w.pineOpen=0}
  const c=p.company;
  w.down=(w.zone===9?46:22)+Math.random()*14;w.warn=0;const partner=hunter&&c.heroes.find(a=>a!==hunter&&a.zone===w.zone&&a.target===w.id&&dist(a,w)<80);
  if(hunter&&w.zone===activeLand()&&dist(w,p)<220)finishes.push({x:w.x,y:w.y,start:t,scene:battleScene()});
  sharedFight(w,hunter,partner);
  frontierKill(w,hunter);
  w.prey=-2;
  if(hunter){
    p.watch.hunts[hunter.i]++;hunter.kills++;hunter.loot++;hunter.lastZone=w.zone;
    const mate=partner;
    for(const other of c.heroes)if(other!==hunter&&other!==mate&&other.target===w.id&&
      other.zone===w.zone&&dist(other,w)<150)bond(hunter,other,-1);
    if(w.zone===9){hunter.cleared++;if(mate)mate.cleared++}
    recordHunt(hunter.name+(mate?" e "+mate.name:"")+(mate?" venceram":" venceu")+
      (w.raid?" um invasor":w.kind===3?" uma aranha":w.kind===4?" um orc":w.kind===0?" um goblin":w.kind===1?" um bandido":" um lobo")+" em "+territories[w.zone]+".");
  }
  if(w.zone===activeLand()&&w.assist!=null&&c.clock-w.assist<6&&!expeditionKill(w)){
    const xp=grantXP(8+2*p.lv,p.lv);say("Caçada • +"+xp+" XP");
  }
  w.assist=null;w.raid=false;
}
function companyHit(m,r){
  for(const w of localBeasts())if(dist(w,p)<r+6&&inArc(w,m)){
    w.assist=p.company.clock;beastDamage(w,banditDamage65(w,m),null);if(w.hp<=0)save();
  }
}
function roamingBeast(w,dt){
  const c=p.company,here=w.zone===activeLand();
  w.walking=false;w.flash-=dt;w.wait-=dt;
  if(w.hp<=0){
    if(w.invader)return;
    w.down-=dt*(c.fronts.some(f=>f.zone===w.zone&&f.occupation>0)?2:1);
    if(w.down<=0&&(!here||dist(w.home,p)>110)){
      const life=(65+12*p.lv)*(w.zone===9?2:1);
      Object.assign(w,w.home,{pineOpen:0,pineLand:0,crush:0,offBalance:0,snag:0,cutTime:0,launch:null,hp:life,life,wait:1,assist:null,raid:w.zone===8&&Math.random()<.45});
    }
    return;
  }
  const road=roadBandit65(w);
  if(road){
    // Na migração, descarte a mira antiga em disco sem atingir ninguém.
    if(w.warn>0&&(!w.start65||!w.mark)){w.warn=0;w.wait=.45}
    w.impact65=Math.max(0,(w.impact65||0)-dt);
    w.open65=Math.max(0,(w.open65||0)-dt);
    if(w.impact65>0||w.open65>0)return;
  }
  const pine=w.zone===6&&w.kind<0&&!w.invader;
  if(pine){
    w.pineLand=Math.max(0,(w.pineLand||0)-dt);
    w.pineOpen=Math.max(0,(w.pineOpen||0)-dt);
    if(w.pineLand>0||w.pineOpen>0)return;
  }
  const hook=hookGoblin(w),oak=oakOrc(w);
  if(oak){
    w.ring=Math.max(0,(w.ring||0)-dt);
    w.crush=Math.max(0,(w.crush||0)-dt);
    if(w.offBalance>0){w.offBalance=Math.max(0,w.offBalance-dt);return}
    if(w.crush>0)return;
  }
  if(hook){
    w.cutTime=Math.max(0,(w.cutTime||0)-dt);
    if(w.snag>0){w.snag=Math.max(0,w.snag-dt);return}
  }
  const actors=c.heroes.filter(h=>h.zone===w.zone&&h.rest<=0);
  if(here)actors.push(p);
  if(w.warn>0){
    w.warn-=dt;
    if(road&&w.id===4){
      const u=clamp(1-w.warn/.16,0,1);
      w.x=w.start65.x+(w.mark.x-w.start65.x)*u;
      w.y=w.start65.y+(w.mark.y-w.start65.y)*u;
    }
    if(hook){
      // Uma partida anterior pode ser retomada no meio da preparação.
      w.launch??={x:w.x,y:w.y};
      const u=clamp(1-w.warn/.26,0,1);
      const k=u*u*(3-2*u);
      const edge=w.mark.x+(w.launch.x>w.mark.x?21:-21);
      w.x=w.launch.x+(edge-w.launch.x)*k;
      w.y=w.launch.y+(w.mark.y-w.launch.y)*k;
    }
    if(w.warn<=0){
      if(pine){
        w.pineLand=.18;
        // A esquiva deixa a fera vulnerável, salvo se acertar outro membro do grupo.
        if(!actors.some(a=>dist(a,w.mark)<=27&&(a!==p||dashTime<=0)))w.pineOpen=.82;
      }
      if(road){
        w.impact65=.2;
        const hit=actors.some(a=>(a!==p||dashTime<=0)&&roadStrike65(w,a));
        if(!hit)w.open65=.95;
        if(here&&dist(w,p)<170)roadSound65(w,hit?"hit":"miss");
      }else if(oak)w.crush=.38;
      else if(!hook)Object.assign(w,w.mark);
      w.wait=1.25;
      if(hook){
        w.launch=null;w.cutTime=.28;
        const hit=actors.some(a=>dist(a,w.mark)<=27&&(a!==p||dashTime<=0));
        if(!hit)w.snag=1;
      }
      for(const a of actors){
        if(road ? !roadStrike65(w,a) : oak ? !inHammerArc(w,a) : dist(a,w.mark)>27)continue;
        if(a===p){
          if(dashTime<=0){
            const shield=squad().some(h=>h.zone===w.zone&&h.shield>c.clock&&dist(p,h)<95&&h.rest<=0);
            p.hp-=incoming(Math.ceil(Math.max(3,Math.round(.12*max())-p.armor*3)*(shield?.5:1)));
          }
        }else{
          a.hp=Math.max(0,a.hp-(w.zone===9?21:13));
          if(a.hp<=29)a.rest=1;
        }
      }
    }
    return;
  }
  const pack=c.beasts[w.id<4?w.id^2:w.id^1];
  const center=w.raid?refuge(w.zone):w.home;
  if(w.invader)center.x+=w.slot?26:-26;
  const candidates=actors.filter(a=>dist(a,center)<210&&
    (a!==p||w.zone===6||w.zone===9||w.assist!=null||dist(w,p)<58));
  const partner=candidates.find(a=>(a===p?-1:a.i)===pack.prey);
  const target=pack.hp>0&&partner&&dist(w,partner)<230?partner:candidates.sort((a,b)=>dist(a,w)-dist(b,w))[0];
  w.prey=target?(target===p?-1:target.i):-2;
  if(!target||dist(w,target)>(pack.hp>0&&dist(pack,target)<100?235:140)){
    watchMove(w,center,38,dt);return;
  }
  w.faceX=target.x;
  if(pine){
    // Uma fera cerca pela mata enquanto a outra mantém o alvo ocupado.
    // Só altere a aproximação após terminar o salto já iniciado.
    const cover=pack.hp>0&&pack.prey===w.prey&&(pack.warn>0||pack.pineLand>0);
    if(cover||w.wait>0&&dist(w,target)<45){
      const side=w.id>pack.id?1:-1;
      const x=clamp(target.x+side*35,86,1014);
      const y=clamp(target.y+(target.y<448?1:-1)*(Math.abs(target.x-x)<16?39:19),210,686);
      watchMove(w,{x,y},cover?68:53,dt);
      return;
    }
  }
  if(road){
    if(w.wait<=0&&dist(w,target)<(w.id===4?77:56)){
      banditAim65(w,target);
      if(here&&dist(w,p)<170)roadSound65(w,"warn");
    }else banditMove65(w,target,dt);
    return;
  }
  if(w.wait<=0&&dist(w,target)<(oak?66:51)){
    if(here&&dist(w,p)<170)soundFX(w.kind<0?8:9);
    if(hook)w.launch={x:w.x,y:w.y};
    w.warn=oak?1.08:.68;w.mark={x:target.x,y:target.y};
  }else{
    if(oak&&w.wait>0&&dist(w,target)<44)return;
    if(hook&&w.wait>.45&&dist(w,target)<42){
      const a=Math.atan2(w.y-target.y,w.x-target.x)+(w.id%4?1:-1)*.7;
      watchMove(w,{x:target.x+46*Math.cos(a),y:target.y+46*Math.sin(a)},53,dt);
      return;
    }
    const flank=w.id>pack.id&&pack.hp>0&&dist(w,target)>50;
    const a=Math.atan2(pack.y-target.y,pack.x-target.x)+Math.PI;
    const r=flank?46:0;
    watchMove(w,{x:target.x+r*Math.cos(a),y:target.y+r*Math.sin(a)},w.wait>0?13:58,dt);
  }
}
function companyStep(dt){
  const c=p.company;
  c.tick=(c.tick||0)+dt;
  if(c.tick<1/40&&c.day===p.vale.days)return;
  dt=c.tick;c.tick=0;
  c.clock+=dt;
  if(c.day!==p.vale.days){c.day=p.vale.days;c.stock=4+villageStage()}
  frontierStep(c,dt);
  for(const h of c.heroes)hunterStep(h,dt);
  for(const w of c.beasts)roamingBeast(w,dt);
  if(p.vale.zone===6)scouts=c.heroes.filter(h=>h.zone===6);
  if(p.hp<=0&&territories[activeLand()]){
    p.hp=max();valeMove(0,320,355);say("Resgate da companhia");save();
  }
}

function villageStage(){return Math.min(2,Math.floor(p.company.prosper/12),p.vale.days)}
