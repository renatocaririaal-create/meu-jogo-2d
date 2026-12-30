// A companhia guarda os únicos exemplares de cada NPC. Na expedição só há IDs.
const clubNames=["Aurora de Elden","Lobos do Vale","Guardiões de Âmbar"];
const fieldRanks=["F","E","D","C","B","A","S"],meritSteps=[0,3,9,18,33,57,90];
const squadOrders=["Seguir","Atacar","Proteger"];
const squadTalents=["Cura","Golpe duplo","Escudo"];
const huntsBoard=[
  {name:"Ronda",goal:2,merit:2,gold:12,desc:"Qualquer criatura de caça livre"},
  {name:"Presas da mata",goal:4,merit:5,gold:32,desc:"Lobos em Pinheiros"},
  {name:"Abismo",goal:5,merit:9,gold:56,desc:"Aranhas na Gruta da Serra"}
];
p.expedition??={name:"",ids:[],order:0,merit:0,points:0,job:null,completed:0};
function fieldRank(){
  const floor=p.q===4?(p.job===3&&p.mail===3?2:1):0;
  return Math.max(floor,meritSteps.findLastIndex(n=>n<=(p.expedition?.merit||0)));
}
const squad=()=>p.expedition.ids.map(i=>p.company.heroes[i]);
const enlisted=h=>p.expedition.ids.includes(h.i);
const needsTrust=h=>[0,1,0,1,2,2][h.i%6];
const fieldOpen=()=>!!territories[activeLand()];
function foundClub(name){
  if(p.expedition.name||!clubNames.includes(name))return;
  p.expedition.name=name;
  bulletin("Você fundou "+name+".");
  expeditionMenu();
}
function inviteHunter(h){
  const e=p.expedition;
  if(!e.name||enlisted(h)||e.ids.length>=2||p.company.heroes[h.i]!==h)return;
  if(h.life.trust<needsTrust(h)){
    return dialog(h.name,"Quero conhecer você melhor. Ajude nas minhas caçadas em "+territories[h.zone]+".<br><br>Confiança · "+h.life.trust+"/"+needsTrust(h),[],recruitPanel);
  }
  const old=p.company.leagues[h.league];
  if(old)old.members=old.members.filter(id=>id!==h.i);
  h.league=null;e.ids.push(h.i);h.plan="A caminho";
  h.life.actions=[];h.target=-1;h.goal=null;h.think=0;
  remember(h,"Entrei para "+e.name+".");
  expeditionMenu();
}
function dismissHunter(h){
  const e=p.expedition;
  if(!enlisted(h))return;
  e.ids=e.ids.filter(id=>id!==h.i);
  h.target=-1;h.think=0;h.goal=null;h.life.next=0;
  remember(h,"Voltei a viajar por conta própria.");
  expeditionMenu();
}
function recruitPanel(){
  const candidates=p.company.heroes.filter(h=>!enlisted(h)).sort((a,b)=>
    Number(b.life.trust>=needsTrust(b))-Number(a.life.trust>=needsTrust(a))||
    Number(b.zone===activeLand())-Number(a.zone===activeLand())||a.i-b.i);
  dialog("Convidar","Quem aceita vem pela estrada. Ajude os demais na mesma caça para ganhar confiança.",
    candidates.map(h=>[h.name+" · "+squadTalents[h.i%3]+" · "+(h.life.trust>=needsTrust(h)?"Aceita":h.life.trust+"/"+needsTrust(h)),
    ()=>inviteHunter(h)]),expeditionMenu);
  $("card").classList.add("recruit-list");
}
function expeditionMenu(){
  const e=p.expedition;
  if(!e.name)return dialog("Minha guilda","Escolha o nome da sua guilda. A fundação é gratuita. Você poderá recrutar dois aventureiros além de Luna.",
    clubNames.map(n=>[n,()=>foundClub(n)]),bag);
  const options=[["Contratos",contractsPanel]];
  if(e.ids.length<2)options.push(["Convidar",recruitPanel]);
  if(e.ids.length){
    for(const [i,n] of squadOrders.entries())options.push([(i===e.order?"✓ ":"")+n,()=>{e.order=i;expeditionMenu()}]);
    for(const h of squad())options.push(["Liberar "+h.name,()=>dismissHunter(h)]);
  }
  const rows=squad().map(h=>"<strong>"+h.name+" · Nv. "+scoutLevel(h.i)+" · "+squadTalents[h.i%3]+
    "</strong><br>"+territories[h.zone]+" · "+h.plan+" · "+Math.ceil(h.hp)+" PV<br>"+
    (h.fieldXP||0)+" XP de grupo · "+(h.purse||0)+" moedas");
  dialog(e.name,"Rank "+rank()+" · "+e.points+" pontos de guilda<br>"+meritLine()+
    "<br><br>"+(rows.join("<br><br>")||"Nenhum companheiro recrutado.")+
    "<br><br>"+(fieldOpen()?["Seguir mantém a formação e ajuda nos seus alvos.","Atacar permite buscar inimigos próximos.","Proteger prioriza ameaças ao seu lado."][e.order]:"O grupo aguarda em uma região de caça.")+
    "<br>O grupo atua em Elden, Estradas, Bruma, Pinheiros, Serra e Gruta.",options,bag);
}
function meritLine(){
  const i=fieldRank(),e=p.expedition;
  return "Mérito "+e.merit+(i===6?" · Rank máximo":" / "+meritSteps[i+1]+" para "+fieldRanks[i+1]);
}
function qualifies(w,id){
  return id===0||(id===1&&w.zone===6&&w.kind===-1)||(id===2&&w.zone===9&&w.kind===3);
}
function contractsPanel(){
  const e=p.expedition,j=e.job;
  const rows=huntsBoard.map((b,i)=>"<strong>"+["Fácil","Médio","Difícil"][i]+" · "+b.name+"</strong><br>"+b.desc+
    " · "+(j?j.count+"/":"")+b.goal+"<br>"+b.gold+" moedas · "+(12*b.merit)+" XP · +"+b.merit+" mérito");
  let options=[];
  if(!j)options=huntsBoard.map((b,i)=>[b.name,()=>{
    if(!e.job)e.job={id:i,count:0};
    contractsPanel();
  }]);
  else if(j.count>=huntsBoard[j.id].goal)options.push(["Receber recompensa",()=>claimHunt(j)]);
  else options.push(["Cancelar contrato",()=>{if(e.job===j)e.job=null;contractsPanel()}]);
  dialog("Contratos",meritLine()+"<br><br>"+(j?rows[j.id]:rows.join("<br><br>"))+
    "<br><br>Procure o losango dourado. Acerte o alvo nos últimos 6 segundos da luta. Quem estiver perto no último abate divide a recompensa. O mérito é seu.",options,expeditionMenu);
}
function claimHunt(j){
  const e=p.expedition,b=huntsBoard[j.id];
  if(!e.name||e.job!==j||!b||j.count!==b.goal)return;
  const before=rank();
  e.job=null;e.completed++;e.merit+=b.merit;
  const coins=splitLoot(12*b.merit,b.gold,(j.team||[]).map(i=>p.company.heroes[i]));
  return ()=>say("+"+coins+" moedas · "+(12*b.merit)+" XP · +"+b.merit+" mérito"+(rank()!==before?" · Rank "+rank():""));
}
function splitLoot(xp,coins,group){
  const part=Math.floor(xp/(group.length+1)),money=Math.floor(coins/(group.length+1));
  for(const h of group){
    h.fieldXP=(h.fieldXP||0)+part;
    h.purse=(h.purse||0)+money;
  }
  const paid=coins-money*group.length;
  p.gold+=paid;grantXP(xp-part*group.length,p.lv);
  return paid;
}
function expeditionKill(w){
  const e=p.expedition,j=e.job;
  if(!e.name)return false;
  const team=squad().filter(h=>h.zone===w.zone&&h.rest<=0&&dist(h,w)<140);
  const xp=8+2*p.lv,share=xp-Math.floor(xp/(team.length+1))*team.length;
  splitLoot(xp,0,team);
  e.points+=w.invader?6:1;
  let msg="Caçada · +"+share+" XP";
  if(j&&qualifies(w,j.id)&&j.count<huntsBoard[j.id].goal){
    const b=huntsBoard[j.id];
    j.count++;
    if(j.count===b.goal)j.team=team.map(h=>h.i);
    msg+=j.count===b.goal?" · Resgate em Minha guilda":" · "+b.name+" "+j.count+"/"+b.goal;
  }
  say(msg);
  return true;
}
function squadStep(h,dt){
  const e=p.expedition,z=activeLand(),c=p.company;
  h.target=-1;h.skillWait=Math.max(0,(h.skillWait||0)-dt);
  if(h.hp<=29||h.energy<=5)h.rest=1;
  if(h.rest>0){
    h.plan="Recuperando";
    h.hp=Math.min(100,h.hp+dt*10);h.energy=Math.min(100,h.energy+dt*13);
    if(h.hp>=100&&h.energy>=100)h.rest=0;
    return;
  }
  if(!territories[z]){h.plan="Aguardando";return}
  if(h.zone!==z)return migrate(h,z,dt);
  const side=e.ids.indexOf(h.i)?-1:1;
  const slot={x:p.x+side*29,y:p.y+17};
  const village=z===0&&p.x<700;
  if(village&&dist(h,p)>155){h.plan="Reagrupando";return villageFollow(h,side===1?1:2,143,dt)}
  if(dist(h,p)>155){h.plan="Reagrupando";return npcMove(h,slot,143,dt)}
  const skill=h.i%3;
  const targets=c.beasts.filter(w=>w.zone===z&&w.hp>0&&dist(w,p)<[85,144,70][e.order]&&
    (e.order!==0||w.assist!=null&&c.clock-w.assist<6));
  const priority=w=>dist(w,p)-(w.prey===-1&&e.order===2?100:0)-(w.assist!=null&&c.clock-w.assist<6?60:0);
  const w=targets.sort((a,b)=>priority(a)-priority(b))[0];
  if(!h.skillWait&&skill===0&&p.hp<max()*.8&&dist(h,p)<85){
    p.hp=Math.min(max(),p.hp+Math.ceil(max()*.09));h.skillWait=15;h.pulse=c.clock+.6;
  }
  if(!w){
    h.plan="Em formação";h.energy=Math.min(100,h.energy+dt*2);
    if(village)return villageFollow(h,side===1?1:2,126,dt);
    if(dist(h,slot)>5)watchMove(h,slot,126,dt);
    return;
  }
  h.target=w.id;h.plan=squadOrders[e.order];
  if(skill===2&&!h.skillWait&&dist(h,p)<90){
    h.shield=c.clock+3;h.skillWait=12;h.pulse=c.clock+.6;
  }
  if(dist(h,w)>35)return watchMove(h,w,121,dt);
  if(h.wait>0)return;
  const double=skill===1&&!h.skillWait;
  if(double){h.skillWait=7;h.pulse=c.clock+.5}
  h.cut=.31;h.angle=Math.atan2(w.y-h.y,w.x-h.x);h.wait=.93;h.energy-=3;
  const damage=(9+scoutLevel(h.i)*2+p.lv*1.5);
  beastDamage(w,damage,h);
  if(double&&w.hp>0)beastDamage(w,damage,h);
}
