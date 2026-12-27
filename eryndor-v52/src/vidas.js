// Preferências, hora de dormir e pesos de exploração e companhia.
const temperaments=[
  ["Valente","Dominar a Gruta",23,1,1],
  ["Curiosa","Mapear as seis regiões",22,2,1],
  ["Ambicioso","Subir três níveis",0,1,.8],
  ["Sociável","Criar três amizades",21,1,2],
  ["Desbravadora","Mapear as seis regiões",23,2,1.2],
  ["Comerciante","Entregar 10 troféus",22,.7,1.3]
];
function innerLife(h){
  return h.life??={food:80+((h.i%6)*3),social:65+(h.i%6)*5,clean:95,ration:1,
    ties:Array(hunters.length).fill(0),trust:0,history:[],actions:[],next:0,
    sleepDay:-2,delivered:0,baseLevel:scoutLevel(h.i),visits:0,meals:0,
    sleepCount:0,patrols:0,washes:0,ambition:0,until:0};
}
function remember(h,msg){
  const l=innerLife(h);
  l.history.unshift("Dia "+(p.vale.days+1)+" · "+msg);
  l.history.length=Math.min(l.history.length,5);
}
function bond(a,b,n){
  for(const [one,other] of [[a,b],[b,a]]){
    const l=innerLife(one),old=l.ties[other.i];
    const v=l.ties[other.i]=clamp(old+n,-5,10);
    if(old<3&&v>=3)remember(one,"Fiz amizade com "+other.name+".");
    if(old>-2&&v<=-2)remember(one,"Disputei uma caça com "+other.name+".");
  }
}
function lifeGoal(h){
  const l=innerLife(h);
  if(l.ambition)return "Veterano · ajudar a companhia";
  return temperaments[h.i%6][1];
}
function checkGoal(h){
  const l=h.life;
  if(l.ambition)return;
  if([h.cleared>0,(h.visited&977)===977,scoutLevel(h.i)>=l.baseLevel+3,
     l.ties.filter(v=>v>=3).length>=3,(h.visited&977)===977,l.delivered>=10][h.i%6]){
    remember(h,"Consegui cumprir meu objetivo de "+lifeGoal(h).toLowerCase()+".");
    l.ambition=1;
    recordHunt(h.name+" agora ajuda os recrutas da companhia.");
  }
}
// Busca de menor custo sobre fatos. Recalcular se o contexto mudar.
const CAMP=1, SUPPLY=2, FED=4, CLEAN=8, SLEPT=16;
function lifeRoute(h,goal){
  const l=h.life,d=dist(h,refuge(h.zone));
  const options=[
    ["abrigo",0,CAMP,d/82+.1],["preparar",CAMP,SUPPLY,3],
    ["comer",SUPPLY,FED,2],["banho",CAMP,CLEAN,3],["dormir",CAMP,SLEPT,10]
  ];
  const queue=[{bits:(d<10?CAMP:0)|(l.ration?SUPPLY:0),cost:0,path:[]}],seen=new Set();
  while(queue.length){
    queue.sort((a,b)=>a.cost-b.cost);
    const item=queue.shift(),bits=item.bits;
    if((bits&goal)===goal)return item.path;
    if(seen.has(bits))continue;
    seen.add(bits);
    for(const [name,need,effect,cost] of options)
      if((bits&need)===need&&!(bits&effect))
        queue.push({bits:bits|effect,cost:item.cost+cost,path:[...item.path,name]});
  }
  return [];
}
const lifeLabels={abrigo:"Voltando ao abrigo",preparar:"Preparando comida",comer:"Comendo",banho:"Se lavando",dormir:"Dormindo",visita:"Conversando",viajar:"Explorando"};
function lifePlan(h,actions){
  const l=h.life;
  l.actions=actions;l.duration=0;l.until=p.company.clock+36;
  h.target=-1;h.think=0;h.goal=null;
}
function lifeChoice(h){
  const l=h.life,c=p.company,[,,bed,explore,company]=temperaments[h.i%6];
  const night=(p.time-bed+24)%24<5,evening=p.time>=17&&p.time<22;
  const date=p.vale.days-(p.time<5&&bed!==0?1:0);
  const takingFire=c.beasts.some(w=>w.zone===h.zone&&w.hp>0&&dist(w,h)<72);
  const choices=[];
  function want(score,start){if(score>0)choices.push({score,start})}
  if(l.food<42)want((42-l.food)*2+(evening?12:0),()=>lifePlan(h,lifeRoute(h,FED)));
  if(l.clean<35)want(35-l.clean+10,()=>lifePlan(h,lifeRoute(h,CLEAN)));
  if(night&&l.sleepDay!==date)want(58+(100-h.energy)*.2,()=>{
    lifePlan(h,lifeRoute(h,SLEPT|(l.food<45?FED:0)|(l.clean<30?CLEAN:0)));l.night=date;
  });
  if(l.social<46&&!takingFire){
    const partner=c.heroes.filter(a=>a!==h&&!enlisted(a)&&a.rest<=0&&!a.life.actions.length&&a.zone===h.zone&&
      dist(a,h)<380&&!c.beasts.some(w=>w.zone===a.zone&&w.hp>0&&dist(w,a)<75))
      .sort((a,b)=>dist(h,a)-dist(h,b)+30*(l.ties[b.i]-l.ties[a.i]))[0];
    if(partner)want((50-l.social)*company+(evening?18:0),()=>{
      lifePlan(h,["visita"]);lifePlan(partner,["visita"]);
      l.peer=partner.i;partner.life.peer=h.i;
    });
  }
  if(!takingFire&&c.clock>=(l.roamAt??30+(h.i%6)*6)){
    const lands=[0,4,6,7,8,9].filter(z=>z!==h.zone);
    const fresh=lands.filter(z=>!(h.visited&(1<<z)));
    const pool=fresh.length?fresh:lands;
    want((fresh.length?24:14)*explore+Math.random()*14,()=>{
      l.dest=pool[Math.floor(Math.random()*pool.length)];
      l.roamAt=c.clock+55+Math.random()*35;
      lifePlan(h,["viajar"]);
    });
  }
  const hunt=takingFire?65:h.target>=0?29:15;
  choices.sort((a,b)=>b.score-a.score);
  if(choices.length&&choices[0].score>hunt)choices[0].start();
}
function lifeStep(h,dt){
  const l=h.life,c=p.company;
  l.food=Math.max(0,l.food-dt*.54);
  l.clean=Math.max(0,l.clean-dt*.31);
  l.social=Math.max(0,l.social-dt*.46);
  if(h.rest>0){l.actions=[];return false}
  if(c.clock>=l.next){
    l.next=c.clock+.8+Math.random()*.5;
    checkGoal(h);
    if(l.food<10&&!l.actions.includes("comer"))lifePlan(h,lifeRoute(h,FED));
    if(!l.actions.length)lifeChoice(h);
  }
  const act=l.actions[0];
  if(!act)return false;
  if(c.clock>l.until){l.actions=[];return false}
  h.plan=lifeLabels[act];
  if(act==="viajar"){
    if(h.zone!==l.dest){migrate(h,l.dest,dt);return true}
    l.patrols++;remember(h,"Explorei "+territories[h.zone]+".");
  }else if(act==="visita"){
    const a=c.heroes[l.peer];
    if(a.zone!==h.zone||a.life.actions[0]!=="visita"||a.life.peer!==h.i||
        c.beasts.some(w=>w.zone===h.zone&&w.hp>0&&dist(w,h)<54)){
      l.actions=[];return false;
    }
    h.plan="Conversando com "+a.name;
    if(dist(a,h)>32){h.plan="Indo ver "+a.name;npcMove(h,a,72,dt);return true}
    if((l.duration+=dt)<3)return true;
    bond(h,a,2);
    for(const one of [a,h]){
      one.life.social=100;one.life.visits++;one.life.actions=[];
      remember(one,"Conversei com "+(one===h?a:h).name+" em "+territories[h.zone]+".");
    }
    recordHunt(h.name+" e "+a.name+" trocaram histórias em "+territories[h.zone]+".");
    return true;
  }else if(act==="abrigo"){
    const dest=refuge(h.zone);
    if(dist(h,dest)>9){npcMove(h,dest,82,dt);return true}
  }else{
    if(act!=="comer"&&dist(h,refuge(h.zone))>12){l.actions=[];return false}
    if((l.duration+=dt)<({comer:2,preparar:3,banho:3,dormir:14})[act])return true;
    if(act==="preparar")l.ration=1;
    if(act==="comer"&&l.ration){l.ration=0;l.food=100;l.meals++}
    if(act==="banho"){l.clean=100;l.washes++}
    if(act==="dormir"){h.energy=100;h.hp=100;l.sleepDay=l.night;l.sleepCount++}
  }
  l.actions.shift();l.duration=0;
  return true;
}
function sharedFight(w,hunter,mate){
  const c=p.company;
  if(mate){
    bond(hunter,mate,1);
    for(const one of [hunter,mate])one.life.social=Math.min(100,one.life.social+10);
  }
  if(w.assist==null||c.clock-w.assist>=6||w.zone!==activeLand())return;
  for(const h of c.heroes){
    if(h.zone!==w.zone||dist(w,h)>90||h.target!==w.id&&w.prey!==h.i)continue;
    const l=innerLife(h);
    l.trust=Math.min(10,l.trust+1);
    l.rescue=h.hp<45?"Você me salvou em "+territories[h.zone]+"!":"Lembro da nossa caçada em "+territories[h.zone]+".";
    remember(h,l.rescue);
    recordHunt(h.name+" passou a confiar mais em você.");
  }
}
function lifeRoster(){
  dialog("Histórias de viagem","Escolha um aventureiro para ver seus planos, amizades e lembranças.",
    p.company.heroes.map(h=>[h.name,()=>lifeCard(h)]),companyPanel);
}
function lifeCard(h){
  const l=innerLife(h),names=p.company.heroes;
  const ties=names.filter(a=>l.ties[a.i]>=3||l.ties[a.i]<=-2)
    .map(a=>a.name+(l.ties[a.i]>0?" (amizade)":" (rivalidade)")).join(", ");
  dialog(h.name+" · "+temperaments[h.i%6][0],
    (enlisted(h)?p.expedition.name:banners[h.league]?.[0]||"Independente")+"<br><strong>"+lifeGoal(h)+"</strong><br>"+territories[h.zone]+" · "+h.plan+
    (l.actions.length>1?" → "+l.actions.slice(1).map(a=>lifeLabels[a]).join(" → "):"")+
    "<br><br>Energia "+Math.round(h.energy)+"% · Saciedade "+Math.round(l.food)+"%"+
    "<br>Higiene "+Math.round(l.clean)+"% · Social "+Math.round(l.social)+"%"+
    "<br><br>Confiança em você · "+l.trust+"/10<br>"+(l.rescue||"Ajude na mesma caçada para ganhar confiança.")+
    "<br><br>"+(ties||"Ainda conhecendo o grupo.")+"<br><br><strong>Memórias</strong><br>"+
    (l.history.join("<br>")||"Minha jornada está começando."),[],lifeRoster);
}
