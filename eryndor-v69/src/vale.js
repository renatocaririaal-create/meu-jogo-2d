// O vale usa a mesma partida. O equipamento vinculado não entra no estoque de venda.
p.vale={zone:0, fair:0, moss:0, victories:0, ring:false, sun:false, route:0, letter:0,
  steel:0, rune:0, days:0, ...p.vale};
const valleyTowns=["Vila do Trevo","Cidade de Aster","Vila das Brumas","Cidade de Solária"];
const vaults=["Cripta de Gelo","Templo Solar"];
const villageNames=["Iara","Nilo","Sena","Ravi"];
const professions=[["Aprendiz","Curandeira","Mestra"],["Mensageiro","Escriba","Cronista"],
  ["Batedora","Patrulheira","Capitã"],["Ferreiro","Armeiro","Mestre da forja"]];
const hasWin=i=>!!(p.vale.victories & (1<<i));
const talentPoints=()=>[0,1,2,3].filter(hasWin).length-p.vale.steel-p.vale.rune;
function secretPath(){
  const a=p.vale;
  if(!a.route || a.letter!==3 || a.steel+a.rune!==4)return "";
  return a.route===1?"Sentinela do Vale":"Oráculo Solar";
}
function valePower(m){
  const a=p.vale;
  return (m?a.rune*6+(a.ring?8:0):a.steel*4+(a.sun?12:0))+
    (secretPath()===(m?"Oráculo Solar":"Sentinela do Vale")?10:0);
}
function valeMenu(){
  if(p.vale.zone===10)return castleGuide62();
  if(p.vale.zone>=8)return ridgeGuide();
  if(p.vale.zone===7)return roadMap();
  if(p.vale.zone===6)return watchMenu();
  if(p.vale.zone>=4)return brumaMenu();
  const a=p.vale,actions=[];
  actions.push(["Mapa das estradas",roadMap]);
  if(a.zone===2||a.zone===3)actions.push(["Sair da masmorra",()=>valeMove(1,a.zone===2?520:1470)]);
  actions.push(["Talentos e relíquias",talents],["Moradores",villagers],["Créditos da feira",fairCredits]);
  const text=[
    archivePanel60(),
    "De oeste para leste → Trevo · Cripta (520) · Aster · Brumas · Templo (1470) · Solária · Feira da Lua (2190).",
    "Rota da Lua • "+fairGoal(),
    !a.zone?"Saia ao sul da praça e vire à direita na primeira placa.":"Toque no objetivo para consultar a rota ou voltar.",
    !a.letter?"Carta de Iara • Fale com Iara no Trevo.":a.letter===1?"Entregue a carta a Nilo em Aster.":a.letter===2?"Leve a resposta a Iara no Trevo.":"✓ A carta chegou. A escola abriu no Trevo.",
    !a.route?"Duas auroras • Vença os dois chefes e procure Ravi em Solária.":a.route===1?"✓ As nascentes voltaram. Iara cura os viajantes.":"✓ A forja acendeu. Ravi reforça sua defesa no vale (+4).",
    "Após limpar cada masmorra, procure o selo central. Desvie do ataque para abrir a guarda e causar +15 de dano por golpe.",
    "Segredo • Conclua as duas histórias e aprenda os quatro talentos."
  ];
  dialog("Vale de Aster",text.join("<br><br>"),actions);
}
function talents(){
  const a=p.vale, actions=[];
  for(const [key,name,skills] of [["steel","Aço",["Fio vivo","Corte duplo"]],["rune","Runas",["Faísca","Trovão"]]]){
    if(a[key]<2 && talentPoints()>0)actions.push(["Aprender "+skills[a[key]],()=>{
      if(talentPoints()>0&&a[key]<2)a[key]++;
      talents();
    }]);
  }
  for(const [id,key,name] of [[1,"ring","Anel da Geada"],[3,"sun","Sol de Aster"]]){
    if(hasWin(id))actions.push([(a[key]?"Remover ":"Equipar ")+name,()=>{a[key]=!a[key];talents()}]);
  }
  dialog("Talentos e relíquias","Cada inimigo único concede um ponto. Disponíveis • "+talentPoints()+
    "<br><br>Aço "+a.steel+"/2 · +4 por grau na espada<br>Fio vivo → Corte duplo"+
    "<br><br>Runas "+a.rune+"/2 · +6 por grau no pulso<br>Faísca → Trovão"+
    "<br><br>"+(hasWin(1)?tile("Anel da Geada","Raro · +8 no pulso"+(tuned(1)?" · Esquiva 0,2 s mais rápida":""),a.ring?"Em uso":""):"Anel raro • Cripta")+
    "<br>"+(hasWin(3)?tile("Sol de Aster","Lendário · +12 na espada"+(tuned(3)?" · Contra-ataque +12":""),a.sun?"Em uso":""):"Amuleto lendário • Templo")+
    "<br>"+(secretPath()?secretPath()+(a.route===1?" • +10 na espada":" • +10 no pulso"):"Classe secreta bloqueada")+
    "<br>Espada "+dmg()+" · Pulso "+spellDamage(),actions,valeMenu);
}
function resident(i){
  const a=p.vale;
  const rank=Math.min(2,Math.floor(a.days/2)+Number(i<2?a.letter===3:!!a.route));
  const home=160+i*500;
  const task=[a.letter===3?"Na escola":"Colhendo ervas","Separando cartas","Em ronda","Na forja"][i];
  const work=workShift([[0,home,306,"Em casa"],[6.5+i*.4,home-38,326,task],
    [12+i*.3,home+44,346,[a.letter===3?"Na escola":"Na horta","Levando cartas","No posto","Entregando ferramentas"][i]],
    [16+i*.3,home+10,331,"Na feira"],[20,home,306,"Em casa"]]);
  return eclipseResident67(windResident65(resident60(schoolResident({i,...work,name:villageNames[i],job:professions[i][rank]}))));
}
function villagers(){
  dialog("Vida no vale","Dia "+(p.vale.days+1)+" • Os moradores avançam de ofício a cada dois dias e com sua ajuda.<br><br>"+
    villageNames.map((n,i)=>{const r=resident(i);return n+" · "+r.job+"<br>"+valleyTowns[i]+" · "+r.task}).join("<br><br>"),[],valeMenu);
}
function visitVale(r){
  const a=p.vale,i=r.i,actions=[];
  let line=r.task+" • "+r.job;
  function letter(stage){
    if(a.letter!==stage)return;
    if(stage===2&&(!Number.isSafeInteger(p.gold)||p.gold<0||!Number.isSafeInteger(p.gold+45)))
      return say("Abra espaço para 45 moedas e volte a Iara");
    a.letter++;valeLayer=null;
    if(stage===2){p.gold+=45;say("Escola inaugurada • +45 moedas")}
    else say(stage?"Volte a Iara":"Procure Nilo em Aster →");
  }
  if(i===0){
    line+=["<br>Queremos abrir uma escola. Leve meu pedido de livros a Nilo?", "<br>Nilo mora na cidade de Aster, a leste.", "<br>Os livros chegaram! Posso abrir a escola.", "<br>As crianças já leem as cartas dos viajantes."][a.letter];
    if(!a.letter)actions.push(["Levar a carta",()=>letter(0)]);
    if(a.letter===2)actions.push(["Entregar resposta",()=>letter(2)]);
  }
  if(i===1&&a.letter===1){
    line="<br>Separei os livros do arquivo. Diga a Iara que a escola já pode abrir.";
    actions.push(["Receber resposta",()=>letter(1)]);
  }
  line+=residentLine60(i);
  if(i===3)actions.unshift(["A liga do eclipse",()=>alloyTalk67]);
  if(i===2&&p.archive60===3)actions.unshift([p.guide60?"Rever mapas":"Reunir mapas",()=>senaStory60]);
  if(i===3&&!a.route){
    line+="<br><br><strong>Duas auroras</strong> • A chama de dois guardiões pode alimentar a nascente ou a forja. A água cura no Trevo. A forja reduz o dano recebido no vale em 4. A escolha é permanente.";
    if(hasWin(1)&&hasWin(3))for(const route of [1,2])
      actions.push([route===1?"Nascentes • Sentinela":"Forja • Oráculo",()=>{
        if(a.route)return;valeLayer=null;
        a.route=route;
        say(route===1?"A água voltou ao Trevo":"A forja de Solária despertou");
      }]);
    else line+="<br>Para escolher o destino da chama, vença os dois chefes.";
  }
  if(i===3&&hasWin(1)&&hasWin(3))line+=tuned(1)&&tuned(3)?"<br>Ravi pousa o martelo. “Ouvi os dois metais cantarem daqui. Guarde as peças juntas.”":"<br>Ravi bate no anel e escuta a nota. “Há uma memória em cada peça. Limpe a masmorra e procure o selo no meio do salão.”";
  if(a.route)line+=a.route===1?"<br>A água voltou, mas a forja está fria.":"<br>A guarda tem armas novas, mas a fonte secou.";
  if(i===0&&a.route===1)actions.push(["Água da fonte",()=>{p.hp=max();say("Vida restaurada")}]);
  if(i===0||i===3)actions.push(["Descansar",()=>{p.hp=max();advanceValeDay();say("Amanheceu no vale")}]);
  line+=schoolLine(i);
  if(i===0&&a.letter===3)actions.unshift(["Aula de campo",()=>schoolTalk]);
  if(i===0&&p.wind65===1)actions.unshift(["O recado do vento",()=>windTalk65]);
  dialog(r.name,line+windMemory65(i)+eclipseMemory67(i),actions);
}
function advanceValeDay(){p.time=7;p.vale.days++}
let valeLayer,valeFoes=[];
function valeMove(zone,x,y=343){
  if(typeof drill69!=="undefined")drill69=null;
  p.vale.zone=zone;
  p.x=x;p.y=y;ally={x:x-20,y};
  dashTime=0;fx=[];near=door=null;resetInput();
  valeLayer=null;resetVault();
  chain=0;if(zone===7)roadEvent();else if(zone>=8)ridgeSpawn();else if(zone===6)watchSpawn();else if(zone===4||zone===5)spawnBruma();
}
function resetVault(){
  const zone=p.vale.zone;
  valeFoes=[];
  if(zone>=4)return;
  if(zone===1)valeFoes=fairEnemies();
  if(zone<2)return;
  for(let j=0;j<2;j++){
    const id=(zone-2)*2+j;
    if(hasWin(id))continue;
    const hp=[64,180,98,280][id]+Math.min(24,p.lv)*(j?10:3);
    valeFoes.push({id,x:j?690:315,y:340,hp,max:hp,wait:.5,wind:0,
      name:["Morcego polar","Rei da Geada","Escorpião","Serpente solar"][id]});
  }
}
resetVault();
function valeTarget(){
  if(atArchive60())return {name:"Ler inscrição",archive:true};
  if(p.vale.zone===1&&travelingShop()&&dist(p,travelingShop())<27)return {name:"Caravana",cart:true};
  const bed=flowerTarget();
  if(bed)return bed;
  if(p.vale.zone===1 && dist(p,{x:campSite-20,y:315})<72)return {name:"Acampar",camp:true};
  if(crownReady()&&dist(p,{x:470,y:343})<57)return {name:"Selo da coroa",seal:true};
  if(p.vale.zone>1)return p.x<136?{name:"Sair",exit:true}:null;
  return [...vendors,...villageNames.map((_,i)=>resident(i)), ...vaults.map((name,i)=>({name,x:520+950*i,y:315,zone:i+2}))]
    .find(r=>dist(p,r)<70);
}
function valeTalk(){
  if(atBag59()||atPost59())return postTalk59();
  if(p.vale.zone>=8)return ridgeTalk();
  if(p.vale.zone===7){if(roadStop())return openStop();if(incident&&!incident.fight&&dist(p,incident)<39)tradeCart();return}
  if(p.vale.zone===6)return watchTalk();
  if(p.vale.zone>=4)return brumaTalk();
  const r=valeTarget();
  if(r?.archive)return inscription60();
  if(r?.bed!==undefined)return inspectFlower(r.bed);
  if(r?.seal)return crownTalk();
  if(r?.cart)return tradeCart();
  if(!r)return;
  if(r.vendor!==undefined)return tradeFair(r);
  if(r.camp)return dialog("Fogueira de Aster","Recupere a vida e passe a noite no acampamento entre Aster e Brumas.",[["Descansar até amanhecer",()=>{p.hp=max();advanceValeDay();say("O dia amanheceu no vale") }]]);
  if(r.exit)return valeMove(1,p.vale.zone===2?520:1470);
  if(r.zone)return valeMove(r.zone,90);
  visitVale(r);
}
function valeStep(dt,dx,dy){
  if(p.vale.zone>=8)return ridgeStep(dt,dx,dy);
  if(p.vale.zone===7)return roadStep(dt,dx,dy);
  if(p.vale.zone===6)return watchStep(dt,dx,dy);
  if(p.vale.zone>=4)return brumaStep(dt,dx,dy);
  const dungeon=p.vale.zone>1;
  if(dungeon)shelterMove60(dx,dy);
  else {p.x=clamp(p.x+dx,60,3090);p.y=clamp(p.y+dy,294,409)}
  const target=valeTarget();
  $("use").hidden=!target;
  $("use").textContent=target?.name||"";
  if(held||keys[" "])attack(false);
  fx=fx.filter(f=>(f.life-=dt)>0);
  followCompanion(dt);
  for(const e of valeFoes){
    if(e.id===0||e.id===2){
      sentinelStep(e,dt);
      if(p.hp<=0){p.hp=max();valeMove(1,e.id===0?520:1470);say("Sena resgatou você");save();return}
      continue;
    }
    if(dungeon&&(e.id===1||e.id===3)){
      crownStep(e,dt);
      if(p.vale.zone===1)return;
      continue;
    }
    e.walking=false;
    if(e.wind>0){
      e.wind-=dt;
      if(e.wind<=0){
        const hit=e.id===3?Math.abs(p.y-e.ty)<28:dist(p,{x:e.tx,y:e.ty})<e.radius;
        if(hit&&dashTime<=0){
          p.hp-=incoming(Math.max(2,[10,23,15,34,14,24,40][e.id]-3*p.armor-(p.vale.route===2?4:0)));
          if(p.hp<=0){
            p.hp=max();valeMove(1,e.id>=4?2190:p.vale.zone===2?520:1470);
            say("Sena resgatou você");save();return;
          }
        }
        e.wait=e.id===6?1.44:1.15;
      }
      continue;
    }
    e.wait-=dt;
    const d=dist(e,p);
    if(e.home && (Math.abs(p.x-e.home)>183 || d>210)){
      e.x+=(e.home-e.x)*dt*3;
      e.y+=(345-e.y)*dt*3;
      continue;
    }
    if(d>230)continue;
    if(e.id===6&&d<83&&e.wait<=0){
      const rage=e.hp<=e.max/2;
      e.tx=p.x;e.ty=p.y;e.radius=rage?62:44;
      e.wind=e.delay=rage?.94:1.2;
    }else if(d<(e.id===5?49:e.id%2?115:38)&&e.wait<=0){
      e.tx=p.x;e.ty=p.y;e.radius=e.id===1?48:33;e.wind=e.id%2?.95:.65;
    }else if(d>26){
      e.walking=true;
      const k=dt*(e.id===6?32:e.id%2?34:53)/d;
      e.x+=(p.x-e.x)*k;e.y+=(p.y-e.y)*k;
    }
  }
}
function hitVale(m,r){
  if(sheltered60() || (landingShot && sheltered60(landingShot.from)))return;
  if(p.vale.zone===6&&tusk)tuskHit(m,r);
  companyHit(m,r);
  if(p.vale.zone>=7)return ridgeHit(m,r);
  if(p.vale.zone===6)return;
  if(p.vale.zone>=4)return brumaHit(m,r);
  for(const e of valeFoes){
    if(dist(e,p)>r+8||(!e.trial&&hasWin(e.id)))continue;
    if(!inArc(e,m))continue;
    e.hurt=t;
    e.hp-=(e.id===0||e.id===2)?sentinelDamage(e,m):connectBlade(e,m)+(e.open>t?15:0);
    if(e.hp>0)continue;
    if(e.trial)return crownWin(e);
    const confirm=prepareWin67(e,p.vale);
    p.vale.victories|=1<<e.id;
    if(e.id===1)p.vale.ring=true;
    if(e.id===3)p.vale.sun=true;
    grantXP(e.id===6?85:e.id%2?60:20,e.id+4);
    if(!confirm())continue;
    if(e.id>=4)say(e.name+" vencido • "+fairGoal());
    else say(["Morcego vencido","Anel da Geada equipado","Escorpião vencido","Sol de Aster equipado"][e.id]+" • +1 talento");
  }
  valeFoes=valeFoes.filter(e=>e.trial||!hasWin(e.id));
}
function valeLabel(){
  if(p.vale.zone>=8)return ridgeLabel();
  if(p.vale.zone===7)return postHint59()||windHint65()||roadLabel();
  if(p.vale.zone===6)return postHint59()||watchLabel();
  if(p.vale.zone>=2&&p.vale.zone<=4){const alert=sentinelHint67();if(alert)return alert}
  if(p.vale.zone>=4)return brumaLabel();
  const z=p.vale.zone;
  if(z===1){
    const hint=windHint65()||schoolHint();
    if(hint)return hint;
    const ravi=raviHint67(),sena=senaHint60();
    if(sena&&(!ravi||p.x<1410))return "<small>Mapas 2/2</small>"+sena;
    if(ravi)return ravi;
  }
  if(z===1&&p.x>=1880)return "<small>"+(p.x>2510?"Trilha da Lua":"Feira da Lua")+" • "+Math.round(p.x)+"</small>"+fairGoal();
  if(z===2||z===3){
    const note=archiveHint60();
    if(note)return "<small>"+vaults[z-2]+"</small>"+note;
    const boss=valeFoes.find(e=>e.id===crownId());
    const hint=boss&&(boss.trial||dist(p,boss)<230)?crownHint(boss):!valeFoes.length?
      (tuned(crownId())?"Saída a oeste":p.x>527?"Selo a oeste":p.x<414?"Selo a leste":"Toque no selo"):
      "Inimigos · "+valeFoes.length;
    return "<small>"+vaults[z-2]+"</small>"+hint;
  }
  const name=z>1?vaults[z-2]:valleyTowns[clamp(Math.round((p.x-160)/500),0,3)];
  return "<small>"+name+" • "+(z>1?"Subsolo":weatherName())+"</small>"+
    (z>1?(valeFoes.length?"Inimigos • "+valeFoes.length:"Área limpa ✓ · Sair"):Math.round(p.x)+" · Rota e talentos");
}
