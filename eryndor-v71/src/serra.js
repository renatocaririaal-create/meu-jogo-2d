p.ridge={wins:0,ore:0,fish:0,smith:0,miner:0,angler:0,chest:false,crown:false,guard:0,
  mined:-1,fished:-1,raidDay:-1,raid:false,escorts:0,...p.ridge};
const ridgeNames=["Goblin","Bandido","Esqueleto","Aranha","Orc","Draco de Cinza","Saqueador","Batedor"];
const ridgeSites=[
  [523,317,"Aldeia da Névoa"],[774,364,"Pescar"],[196,692,"Fenda na rocha"],
  [259,369,"Acampamento"],[1125,279,"Minerar"],[634,418,"Bancada"]
];
let venom=0,web=0,workers=[],nextEvent=0,caravan;
function ridgeFoe(id,x,y){
  const life=Math.round((54+p.lv*10)*[1,.75,1.45,1,2,6,1,.72][id]);
  return {id,x,y,home:{x,y},hp:life,life,wait:.6,wind:0,phase:1,turn:0,flash:0,block:false};
}
function ridgeSpawn(){
  caravan=null;web=venom=0;valeFoes=[];workers=[];
  if(p.vale.zone===8){
    for(const [id,x,y] of [[0,299,425],[1,177,365],[2,737,540],[3,366,698],[4,1030,501],[5,1216,722]])
      if(!(p.ridge.wins&(1<<id)))valeFoes.push(ridgeFoe(id,x,y));
    if(p.ridge.raid)valeFoes.push(ridgeFoe(6,549,476));
    workers=[["Ivo",437,318],["Lia",677,274],["Bia",540,393],["Rui",567,408]].map(([name,x,y],i)=>({i,x,y,name,wait:0,cut:0}));
    nextEvent=t+9+Math.random()*12;
  }
  if(p.vale.zone===9&&!(p.ridge.chest||p.ridge.matron))valeFoes=[{...ridgeFoe(3,565,345),matron:true}];
}
if(p.vale.zone>=8)ridgeSpawn();
function ridgeGuide(){
  const step=["Desvie do martelo ou vença o orc.","Toque o sino ao norte da saída leste da ponte.","Volte pela ponte à Aldeia da Névoa e abra “O sino da ponte” para escolher a carga.","✓ Carga recebida. Use a bancada a sudeste da aldeia."][p.bell61];
  dialog("Serra das Cinzas",
    "<b>Ponte a leste</b> · "+step+"<br>Use o pulso perto do esqueleto para quebrar o escudo. Quando o orc erguer o martelo, saia da marca. Ataque enquanto ele estiver preso."+
    "<br><br>↑ Estradas de Elden · ← Bandidos · ↙ Passagem entre pinheiros e pedras. Desvie da teia para atordoar a aranha ou use o pulso para se soltar. Na gruta, siga os prismas."+
    "<br><br>Pesque no rio. Após a ponte, minere ao norte ou enfrente o dragão ao sul. Desvie do fogo e ataque quando ele pousar. Depois, vá ao castelo ao norte da guilda de Bruma.",
    [["Ofícios e talentos",workshop],["Mapa das estradas",roadMap]]);
}
function ridgeLabel(){
  if(p.vale.zone===9)return "<small>GRUTA OCULTA</small>"+silkLabel();
  if(p.vale.zone===10)return "<small>CASTELO DA COROA</small>"+castleGoal62();
  const spider=valeFoes.find(e=>e.id===3);
  const hint=(spider&&spiderHint68(spider))||guardHint61()||
    (web>0?"Na teia · use o pulso":venom>0?"Veneno · "+Math.ceil(venom)+" s":"")||
    (p.ridge.silk&&nestHint68())||routeHint61();
  return "<small>SERRA DAS CINZAS</small>"+hint;
}
function workshop(){
  const b=p.ridge,actions=[["Árvore de talentos",talents],["Guia da serra",ridgeGuide]];
  const atBench=()=>p.ridge===b&&p.vale.zone===8&&dist(p,{x:634,y:418})<56;
  const enough=n=>Number.isSafeInteger(n)&&n>=2;
  const forge=()=>enough(b.ore)&&Number.isSafeInteger(b.smith)&&b.smith>=0&&b.smith<3;
  const brew=()=>enough(b.fish)&&canBottle58();
  if(atBench()){
    if(forge())actions.unshift(["Forjar fio • 2 minérios",()=>{
      if(!atBench()||!forge())return;
      b.ore-=2;b.smith++;
      return ()=>say("Fio reforçado • +4 de ataque");
    }]);
    if(brew())actions.unshift(["Preparar poção • 2 peixes",()=>{
      if(!atBench()||!brew())return;
      b.fish-=2;p.pots++;
      return ()=>say("+1 Poção");
    }]);
  }
  dialog("Ofícios e talentos","⛏ Mineração · "+b.miner+" coletas · 🪨 "+b.ore+" minérios<br>🎣 Pesca · "+b.angler+" capturas · 🐟 "+b.fish+" peixes<br>⚒ Forja · "+b.smith+"/3 · +"+b.smith*4+" de ataque<br><br>Pesque e minere uma vez por dia na serra. A cada três coletas, o rendimento básico aumenta até três unidades. Na bancada, use dois minérios para reforçar o fio ou dois peixes para fazer uma poção."+
    (b.silk===true&&p.nest68===2?"<br><b>Íris · +1 minério por coleta para sempre</b> (até 4).":"")+
    (b.chest?"<br>💎 Safira oculta · +6 de magia":"")+(b.crown?"<br>👑 Coroa de cinzas · +35 de vida":"")+
    "<br>Escolha seu visual pelo retrato e sua classe com Mira após selar a Fenda.",actions);
}
function ridgeNear(){
  if(typeof drill69!=="undefined"&&drill69)return null;
  const z=p.vale.zone;
  if(z===10)return p.y>482?"Sair do castelo":p.y<282&&Math.abs(p.x-550)<78?"Trono":p.x<401?"Biblioteca":p.x>699?"Arsenal":null;
  if(z===9)return p.x<330?"Sair":p.x>724?"Baú":silkNear();
  if(nearNest68())return "Ninho de seda";
  if(nearBell61())return "Sino da ponte";
  if(p.ridge.silk&&dist(p,{x:421,y:385})<39)return "Falar com Íris";
  if(caravan&&dist(p,caravan)<38)return "Mercadora";
  return ridgeSites.find(([x,y])=>dist(p,{x,y})<55)?.[2];
}
function tradeCart(){
  const cost=cartCost59();
  const seal=p.post59===3?"<br>Fecho do carteiro • 2 moedas a menos por poção.":"";
  const count=cartStock59()?p.company.stock:"indisponível";
  dialog("Dora • Caravana","Um peixe vale 5 moedas. Estoque diário de poções · "+count+"."+seal+"<br>"+flaskTerms(),[
    ["Comprar poção • "+cost,()=>buyCart59(cost)],
    ["Vender peixe • 5",sellCart59]]);
}
function ridgeTalk(){
  const a=ridgeNear(),b=p.ridge;
  if(!a)return;
  if(a==="Ninho de seda")return nestTalk68();
  if(a==="Sino da ponte")return bellTalk61();
  if(a==="Falar com Íris")return silkVillage();
  if(p.vale.zone===9&&a!=="Sair"&&a!=="Baú")return silkTalk(a);
  if(a==="Mercadora")return tradeCart();
  if(a==="Bancada")return workshop();
  if(a==="Fenda na rocha")return depart(9,352,347,"Gruta oculta");
  if(a==="Sair")return depart(8,239,672,"Serra das Cinzas");
  if(a==="Sair do castelo")return depart(4,550,324,"Bruma");
  if(a==="Biblioteca")return libraryTalk();
  if(a==="Arsenal")return arsenalTalk();
  if(a==="Trono"){
    if(!(b.wins&32)||b.crown)return dialog(a,b.crown?"A coroa agora é sua.":"Vença o dragão no sudeste da serra e volte com a escama.");
    return dialog(a,"A escama de Draco desperta a coroa.",[["Receber coroa",()=>{if(!b.crown){b.crown=true;p.hp=max();return ()=>portrait($("face"),p.profile)}}]]);
  }
  if(a==="Baú"){
    if(valeFoes.length||b.chest)return say(b.chest?"Baú vazio":"Derrote a guardiã");
    return dialog(a,"Uma safira pulsa entre as moedas.",[["Recolher tesouro",()=>{if(!b.chest&&Number.isSafeInteger(p.gold+45)){b.chest=true;p.gold+=45;say("Safira • +6 de magia")}}]]);
  }
  if(a==="Aldeia da Névoa")return dialog(a,villageNews61()+"<br><br>"+"Durma até o amanhecer. A bancada fica a sudeste.<br><br>"+(b.silk?"Íris trabalha a sudoeste da aldeia.":"Íris sumiu atrás de seda. Siga para sudoeste, até a fenda entre os pinheiros."),[["O sino da ponte",villageBell61],["Descansar",()=>{if(b.raid)return say("Defenda a aldeia primeiro");advanceValeDay();p.hp=max();web=venom=0}]]);
  if(a==="Acampamento")return dialog(a,"No sul, entre as raízes, há uma passagem para a gruta.");
  if(a==="Minerar"||a==="Pescar")return gather68(a==="Minerar");
}
function ridgeHit(m,r){
  if(m&&web>0){web=0;say("O pulso rompeu a teia")}
  for(const e of [...valeFoes]){
    if(dist(p,e)>r+(e.id===5?24:6)||!inArc(e,m))continue;
    if(e.flying&&!m&&!landingShot){say("No ar • use o pulso");continue}
    if(e.id===2&&e.block&&!m){say("Escudo • use o pulso");continue}
    if(e.id===2&&m){
      e.block=false;e.wind=0;e.mark=null;e.walking=false;e.stun=2.5;e.wait=3;
      say("Escudo quebrado · ataque!");
    }
    e.hp-=connectBlade(e,m);e.flash=.15;
    if(e.hp<=0)ridgeDeath(e,true);
  }
}
function ridgeDeath(e,player){
  if(p.vale.zone===7){valeFoes=[];say("Rota segura");return}
  if(!valeFoes.includes(e))return;
  const commit=prepareWin67(e,p.ridge);
  const remove=()=>{if(commit())valeFoes=valeFoes.filter(a=>a!==e)};
  if(p.vale.zone===9){
    if(e.matron){p.ridge.matron=true;say("Guardiã vencida · Prisma no canto inferior esquerdo")}
    remove();
    return;
  }
  if(e.id===6){p.ridge.raid=false;p.ridge.escorts=Math.min(9,p.ridge.escorts+1);say("Bia e Rui • aldeia protegida")}
  else p.ridge.wins|=1<<e.id;
  if(player){
    const xp=grantXP(e.id===5?180+10*p.lv:30+p.lv,p.lv);
    say(e.id===5?"Escama de Draco • volte ao trono":"+"+xp+" XP");
  }
  if(e.id===4)bellDodge61(true);
  remove();
}
function ridgeRaid(){
  const b=p.ridge;
  if(b.raid||b.raidDay===p.vale.days)return;
  b.raid=true;b.raidDay=p.vale.days;
  valeFoes.push(ridgeFoe(6,550,486));say("Ataque à aldeia!");save();
}
function villageStep(dt){
  const sleeping=p.time<6||p.time>=20;
  if(t>=nextEvent){
    nextEvent=t+22+Math.random()*14;
    if(Math.random()<.6&&!p.ridge.raid&&p.ridge.raidDay!==p.vale.days)ridgeRaid();
    else if(!caravan){caravan={x:396,y:384};say("Caravana na aldeia")}
  }
  if(caravan){caravan.x+=dt*15;if(caravan.x>746)caravan=null}
  const raid=valeFoes.find(e=>e.id===6);
  for(const h of workers){
    h.asleep=sleeping&&!raid;h.wait-=dt;h.cut-=dt;
    if(h.i<2){workerStep61(h,dt,raid);continue}
    if(h.asleep)continue;
    h.group=!!raid;
    const a=raid||workShift(h.i===2?
      [[0,540,393,"Posto"],[7,436,359,"Acampamento"],[13,499,387,"Aldeia"],[18,540,393,"Posto"]]:
      [[0,567,408,"Posto"],[8,635,414,"Bancada"],[14,681,369,"Rio"],[19,567,408,"Posto"]]);
    if(!raid||dist(h,a)>31)watchMove(h,raid?{x:a.x+(h.i===2?-18:18),y:a.y+6}:a,55,dt);
    else if(h.wait<=0){h.wait=1;h.cut=.32;h.angle=Math.atan2(a.y-h.y,a.x-h.x);a.hp-=a.life*(.067+.005*Math.min(p.ridge.escorts,9));if(a.hp<=0)ridgeDeath(a,false)}
  }
}
function ridgeStep(dt,dx,dy){
  const z=p.vale.zone;
  if(web>0){web-=dt;dx*=.28;dy*=.28}
  if(venom>0){const old=Math.ceil(venom);venom-=dt;if(Math.ceil(venom)<old)p.hp-=guard71(Math.ceil(max()*.025))}
  if(z===8){
    movePass61(dx,dy);
    if(p.y<=162&&dy<0&&Math.abs(p.x-550)<78)return depart(7,550,621,"Estradas");
    villageStep(dt);
  }else{
    p.x=clamp(p.x+dx,277,823);p.y=clamp(p.y+dy,232,536);
  }
  if(z===10)tickCourt69(dt);
  const a=ridgeNear();$("use").hidden=!a;$("use").textContent=a||"";
  followCompanion(dt);fx=fx.filter(f=>(f.life-=dt)>0);
  if(held||keys[" "])attack(false);
  for(const e of [...valeFoes])ridgeAI(e,dt);
  if(p.hp<=0){p.hp=max();valeMove(8,550,354);say("Resgate da aldeia");save()}
}
function ridgeAI(e,dt){
  const id=e.id,dragon=id===5,spider=id===3,d=dist(e,p);
  e.wait-=dt;e.flash-=dt;e.stun=(e.stun||0)-dt;
  e.block=id===2&&e.stun<=0&&e.wind<=0&&e.wait<.65;
  e.phase=dragon&&e.hp<e.life*.5?2:1;
  if(e.wind>0){
    e.wind-=dt;
    if(e.wind<=0){
      if(spider)return spiderStrike68(e);
      e.flying=false;e.wait=dragon?(e.phase===2?.92:1.7):id===4?2:1.15;
      if(id===2||id===4)e.impact=t;
      const missed=dashTime>0||(dist(e.mark,p)>=e.radius&&!e.flames?.some(a=>dist(a,p)<34));
      if(missed&&(id===4||id===2)){
        e.stun=id===4?2.6:1.25;e.wait=e.stun+.5;e.walking=false;
        say(id===4?"Martelo preso · ataque!":"Guarda aberta · ataque!");
        if(id===4)bellDodge61();
      }
      if(!missed){
        p.hp-=incoming(Math.max(3,Math.round(max()*[.10,.13,.16,.08,.36,.29,.11,.08][id])-p.armor*2));
      }
      if(id===0){
        e.flee=1.35;
        if(!e.called&&!(p.ridge.wins&128)){
          e.called=true;valeFoes.push(ridgeFoe(7,e.home.x-45,e.home.y));say("O goblin chamou reforços!");
        }
      }
    }
    return;
  }
  if(e.stun>0)return;
  if((id===2||id===4)&&t-e.impact>=.28)e.mark=null;
  if(e.evade>0){
    const step=Math.min(e.evade,dt)*145;e.evade-=dt;
    e.x=clamp(e.x+Math.cos(e.side)*step,100,805);e.y=clamp(e.y+Math.sin(e.side)*step,180,815);
    e.walking=true;return;
  }
  if(id===6&&d>92){watchMove(e,{x:550,y:330},23,dt);return}
  if(e.flee>0){e.flee-=dt;watchMove(e,{x:e.home.x-75,y:e.home.y-30},84,dt);return}
  if(dist(p,e.home)> (dragon?238:153)||zBank(e.home)!==zBank(p)){
    e.block=false;watchMove(e,e.home,45,dt);return;
  }
  if(spider)return spiderAim68(e,d,dt);
  if(d<(dragon?172:id===4?63:40)&&e.wait<=0){
    e.mark={x:p.x,y:p.y};e.turn++;
    e.delay=e.wind=dragon?(e.phase===2?.77:1.24):id===4?1.42:.57;
    e.radius=dragon?(e.phase===2?65:47):id===4?58:28;
    e.flying=dragon;
    e.flames=dragon&&e.phase===2&&e.turn%2===0?[-1,1].map(d=>({x:e.mark.x+d*82,y:e.mark.y})):[];
    if(id===2||id===4){
      e.walking=false;e.block=false;ridgeSound61(e);
    }else soundFX(9);
  }else if(d>29){
    // Os guardas miram a ponte sem cortar caminho pela água.
    if(p.vale.zone===8&&(id===2||id===4)){
      const x=id===2?Math.min(p.x,841):Math.max(p.x,947);
      watchMove(e,{x,y:p.y},42,dt);
    }else watchMove(e,p,dragon?54:42,dt);
  }else e.walking=false;
}
function zBank(a){return p.vale.zone===8&&a.x>895}
function drawTrader(a){
  hero(a.x,a.y,"#77467a","#a7503c",true,false);
  tag(a.x,a.y-43,"Dora · trocas",cream);
  g.save();g.translate(a.x-33,a.y-4);
  shape("M-18 -10V-25Q-16 -41 13 -33L19 -23V-10Z","#f8d99a",ink);
  shape("M-18 -21Q-16 -40 -1 -32L4 -22V-10H-18Z","#854b37",ink);
  for(const x of [4,12])shape("M"+x+" -32l5 9v12",null,"#c95540",3);
  box(-21,-14,42,13,wood);box(-20,-13,40,4,"#cc914a");
  for(const x of [-13,12]){
    g.save();g.translate(x,0);g.rotate(a.x/7);ellipse(0,0,7,7,ink);ellipse(0,0,5,5,"#a36736");
    box(-5,-1,10,2,cream);box(-1,-5,2,10,cream);ellipse(0,0,2,2,wood);g.restore();
  }
  g.restore();
}
function travelingShop(){
  const h=p.time;
  if(h<6||h>=20)return null;
  const phase=(h-6)/14;
  return {x:153+1510*(1-Math.abs(2*phase-1)),y:376};
}
function guardPoint(){
  return workShift([[0,567,184,"Portão"],[6,564,310,"Cais"],[9,565,570,"Passagem"],
    [12,565,368,"Escolta"],[16,565,590,"Serra"],[19,565,310,"Cais"],[22,567,184,"Portão"]]);
}
function drawRoadLife(){
  const a=guardPoint();hero(a.x,a.y,"#576c90","#24273b",a.walk,false);
  tag(a.x,a.y-44,"Guarda",cream);
  g.save();g.translate(a.x+10,a.y-10);shape("M-6 -9H6V1L0 8L-6 1Z","#40748d","#ffcc73");g.restore();
  for(let j=0;j<68;j++){
    const x=155+(j*71)%773,y=332+(j*61)%222;
    if(Math.abs(x-550)<43)continue;
    ellipse(x,y,1,4,"#488349cc",.52*Math.sin(t*2+j));
  }
}
// A patrulha e os viajantes compartilham os perigos da estrada.
let incident=null;
function roadEvent(){
  valeFoes=[];
  const east=Math.random()<.5;
  incident={day:p.vale.days,east,x:east?771:338,y:east?310:590,cut:0,wait:0};
  if(Math.random()<.6){
    valeFoes=[ridgeFoe(1,incident.x+52,incident.y)];
    incident.fight=true;
  }
}
function roadLife(dt){
  if(!incident||incident.day!==p.vale.days)roadEvent();
  const a=incident,e=valeFoes[0];
  a.cut-=dt;a.wait-=dt;
  if(a.fight&&e){
    if(dist(a,e)>30)watchMove(a,e,43,dt);
    else if(a.wait<=0){
      a.wait=1.15;a.cut=.34;e.hp-=e.life*.087;e.flash=.1;
      if(e.hp<=0)valeFoes=[];
    }
    if(e.hp>0){
      const d=dist(p,e);
      if(d<90)ridgeAI(e,dt);
      else if(dist(e,a)>27)watchMove(e,a,30,dt);
    }
    if(p.hp<=0){p.hp=max();valeMove(0,320,355);say("A guarda resgatou você");save();return}
  }else if(a.fight){
    a.x+=dt*(a.east?54:-54);if(a.x<115||a.x>981)incident={...a,fight:false,east:!a.east};
  }else if(!a.fight){
    a.x+=(a.east?-1:1)*dt*24;
    if(a.x<150||a.x>952)a.east=!a.east;
  }
  const trade=!a.fight&&dist(p,a)<39;
  const stop=roadStop();$("use").hidden=!trade&&!stop;if(trade||stop)$("use").textContent=stop||"Caravana";
  if(held||keys[" "])attack(false);
}
function drawIncident(){
  const a=incident;if(!a)return;
  if(!a.fight)return drawTrader(a);
  const e=valeFoes[0];
  if(e)ridgeMonster(e);
  hero(a.x,a.y,"#75485f","#e09b42",!!e,false);
  tag(a.x,a.y-46,e?"Sena":"Rota segura",cream);
  if(a.cut>0&&e){
    g.save();g.translate(a.x,a.y-12);g.rotate(Math.atan2(e.y-a.y,e.x-a.x)+a.cut*3-.5);
    shape("M6 -2H29L36 0L29 2H6Z","#b4efff",ink);g.restore();
  }
}
