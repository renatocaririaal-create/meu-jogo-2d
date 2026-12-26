// Os identificadores 0–5 e os 14 primeiros inimigos pertencem às partidas antigas.
function populateWorld(){
  const names="Lia Ravi Ciro Ayla Lira Noé Elio Iris Hugo Hana Flora Davi Runa Iuri Leon Maya Celina Aron Dara Gael Soren Kiara Mila Otto".split(" ");
  const camps=[[7,230,590],[4,320,420],[8,345,396],[6,780,391],[9,385,379],[0,744,340]];
  const coats=["#983f48","#335ba2","#37725c","#764fa5","#af6637","#347b89"];
  const hair=["#ebba61","#4a3143","#a9bacf","#bc613e"];
  names.forEach((name,n)=>{
    const [z,x,y]=camps[(n+Math.floor(n/6))%6],k=Math.floor(n/6);
    hunters.push([name,z,x+65*k,y+((n+k)%3-1)*22,hunters[(n+k)%6][4],coats[n%6],hair[k]]);
  });
  dens.push([0,840,260],[0,985,400],[0,1090,290],[0,1120,420],
    [4,246,428],[4,810,415],[4,240,568],[4,850,583],
    [6,195,545],[6,880,515],[6,366,260],[6,664,268],
    [7,190,590],[7,885,590],[7,550,248],[7,550,456],
    [8,203,471],[8,767,478],[8,236,655],[8,745,695],
    [9,431,282],[9,704,490],[9,535,479],[9,763,366]);
}
const banners=[
  ["Sol Errante","#ffbf57"],["Maré de Prata","#77e0ff"],["Rosa de Ferro","#ff809b"],
  ["Folha Velada","#85e397"],["Lua do Norte","#ccb0ff"]
];
function upgradeWorld(c){
  if(c.heroes.length<hunters.length){
    const fresh=newCompany();
    c.heroes.push(...fresh.heroes.slice(c.heroes.length));
    c.beasts.push(...fresh.beasts.slice(c.beasts.length));
  }
  for(const h of c.heroes){
    const l=innerLife(h);
    while(l.ties.length<hunters.length)l.ties.push(0);
  }
  for(const w of c.beasts)if(!w.invader&&[0,4,8].includes(w.zone)){
    w.tribe=w.id%2;
    if(w.tribe)w.kind=4;
    else w.kind=0;
  }
  c.leagues??=[];c.chronicle??=[];c.council??=c.clock+4;
  c.fronts??=[0,4,8].map((zone,i)=>({zone,force:[12,12],delay:[35,65,5][i],
    wins:0,losses:0,attacks:0,control:-1,occupation:0}));
}
function bulletin(msg,z){
  const c=p.company;
  c.chronicle.unshift(msg);c.chronicle.length=Math.min(14,c.chronicle.length);
  if(z===activeLand())say(msg);
}
function enlist(g,h){
  h.league=g.id;g.members.push(h.i);
  remember(h,"Entrei para "+banners[g.id][0]+".");
}
function council(c){
  // Um convite exige encontro físico e considera laços, experiência e profissão.
  const free=c.heroes.filter(h=>h.league==null&&!enlisted(h)&&h.rest<=0);
  const affinity=(a,b)=>a.life.ties[b.i]*35+(a.style!==b.style?18:0)-dist(a,b)*.15;
  function recruit(h){
    return free.filter(b=>b!==h&&b.league==null&&b.zone===h.zone&&dist(b,h)<230&&h.life.ties[b.i]>-2)
      .sort((a,b)=>affinity(h,b)-affinity(h,a))[0];
  }
  if(c.leagues.length<banners.length){
    for(const a of free.sort((a,b)=>b.kills-a.kills)){
      const b=recruit(a);
      if(!b)continue;
      const g={id:c.leagues.length,members:[],points:0,defense:0,base:a.zone,rival:null};
      enlist(g,a);enlist(g,b);c.leagues.push(g);
      bulletin(a.name+" e "+b.name+" fundaram "+banners[g.id][0]+" em "+territories[a.zone]+".");
      break;
    }
  }
  for(const g of c.leagues){
    if(g.members.length<6){
      for(const i of g.members){
        const a=c.heroes[i],b=a.rest<=0&&recruit(a);
        if(!b)continue;
        enlist(g,b);bulletin(a.name+" recrutou "+b.name+" para "+banners[g.id][0]+".");break;
      }
    }
    const opponents=c.leagues.filter(o=>o!==g);
    const gap=o=>Math.abs(g.points-o.points)-(g.base===o.base?6:0);
    g.rival=opponents.sort((a,b)=>gap(a)-gap(b))[0]?.id??null;
  }
}
const tribes=["Goblins","Orcs"];
function frontierStep(c,dt){
  if(c.clock>=c.council){c.council=c.clock+6;council(c)}
  for(const f of c.fronts){
    if(f.siege){
      const live=f.siege.ids.map(i=>c.beasts[i]).filter(w=>w.hp>0);
      const gate=refuge(f.zone);
      f.siege.time-=dt;
      for(const w of live)if(dist(w,gate)<60)f.siege.wall=Math.max(0,f.siege.wall-dt*8);
      if(live.length&&f.siege.wall>0&&f.siege.time>0)continue;
      const lost=f.siege.wall<=0;
      if(lost){f.losses++;f.occupation=45}else{f.wins++;f.control=-1}
      bulletin(territories[f.zone]+(lost?" perdeu a fronteira por 45 s.":" repeliu a invasão!"),f.zone);
      for(const w of live){w.hp=0;w.warn=0;w.raid=false;w.down=0}
      f.siege=null;f.delay=48;f.force=[0,0];
      continue;
    }
    if(f.occupation>0){
      f.occupation-=dt;
      if(f.occupation<=0)f.control=-1;
    }
    if(f.delay>0){f.delay-=dt;continue}
    // Cada facção ganha influência com seus monstros vivos e perde com suas baixas.
    const force=f.force;
    for(let k=0;k<2;k++){
      const alive=c.beasts.filter(w=>!w.invader&&w.zone===f.zone&&w.hp>0&&w.tribe===k).length;
      force[k]+=dt*(1.05+alive*.85);
    }
    if(Math.max(...force)<100)continue;
    f.control=force[0]===force[1]?Math.floor(Math.random()*2):Number(force[1]>force[0]);
    const ids=[],gate=refuge(f.zone);
    for(let j=0;j<2;j++){
      let w=c.beasts.find(b=>b.invader&&b.zone===f.zone&&b.slot===j);
      if(!w){w={zone:f.zone,id:c.beasts.length,invader:true,slot:j};c.beasts.push(w)}
      const x=f.zone===0?gate.x+200+j*48:gate.x+(j?180:-180),y=gate.y+(f.zone===0?0:135);
      const life=(65+12*p.lv)*(f.control?3.6:2.8);
      Object.assign(w,{x,y,home:{x,y},kind:f.control?4:0,life,hp:life,wait:1,warn:0,flash:0,
        down:0,prey:-2,raid:true,assist:null,tribe:f.control});
      ids.push(w.id);
    }
    f.siege={ids,time:45,wall:100};f.attacks++;
    bulletin(tribes[f.control]+" atacam "+territories[f.zone]+"!",f.zone);
  }
}
function frontierKill(w,h){
  const c=p.company,f=c.fronts.find(a=>a.zone===w.zone);
  if(f&&!w.invader&&!f.siege)f.force[w.tribe]=Math.max(0,f.force[w.tribe]-2);
  const g=c.leagues[h?.league];
  if(!g)return;
  g.points+=w.invader?6:1;
  if(w.invader){g.defense++;remember(h,"Defendi "+territories[w.zone]+" com "+banners[g.id][0]+".")}
}
function frontierPanel(){
  const c=p.company;
  const lines=c.fronts.map(f=>{
    const text=f.siege?tribes[f.control]+" atacando · muralha "+Math.ceil(f.siege.wall)+"%":
      f.occupation>0?tribes[f.control]+" dominam por "+Math.ceil(f.occupation)+" s":
      "Goblins "+Math.floor(f.force[0])+"% · Orcs "+Math.floor(f.force[1])+"%";
    return "<strong>"+territories[f.zone]+"</strong><br>"+text+"<br>Defesas "+f.wins+" · Quedas "+f.losses;
  });
  dialog("Fronteiras",lines.join("<br><br>")+"<br><br>A primeira facção a alcançar 100% invade. Intercepte os atacantes com o anel vermelho antes que derrubem a muralha. Em áreas ocupadas os monstros voltam mais rápido.",
    [["Notícias",chroniclePanel],["Guildas",leaguePanel]],companyPanel);
}
function chroniclePanel(){
  dialog("Notícias",p.company.chronicle.join("<br><br>")||"As patrulhas saíram há pouco.",[],frontierPanel);
}
function leaguePanel(){
  const c=p.company;
  const lines=c.leagues.slice().sort((a,b)=>b.points-a.points).map(g=>
    '<strong style="color:'+banners[g.id][1]+'">◆ '+banners[g.id][0]+"</strong> · "+g.points+
    " pts<br>"+g.members.map(i=>c.heroes[i].name).join(", ")+
    "<br>Invasores derrotados · "+g.defense+(g.rival!=null?"<br>Rival · "+banners[g.rival][0]:""));
  if(p.expedition.name)lines.unshift("<strong>◆ "+p.expedition.name+"</strong> · "+p.expedition.points+" pts<br>"+["Você",...squad().map(h=>h.name)].join(", "));
  dialog("Guildas", (lines.join("<br><br>")||"Quando se encontram, aventureiros livres podem fundar uma guilda. Feche o menu para o tempo avançar.")+
    "<br><br>Cada caça vale 1 ponto. Um invasor vale 6. Grupos rivais disputam os mesmos alvos.",
    [["Fronteiras",frontierPanel],["Notícias",chroniclePanel]],companyPanel);
}
