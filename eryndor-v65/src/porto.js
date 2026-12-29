// Setor independente. Só o avanço da missão e as lanternas entram na partida.
let portCanvas = null;
const ports = [
  {id:"ines",name:"Inês",x:151,y:342,c:"#b43546",h:"#f7ad60"},
  {id:"ruiMar",name:"Nilo",x:320,y:310,c:"#2b8a86",h:"#363754"},
  {id:"sol",name:"Sol",x:555,y:310,c:"#77467a",h:"#f5d199"},
  {id:"luz",name:"Luz",x:733,y:387,c:"#426996",h:"#aa4b38"},
];
const lamps = [{x:251,y:381},{x:473,y:330},{x:682,y:365}];
const litCount = () => lamps.filter((_,i)=>p.lamps & (1<<i)).length;
const portGoal = () => [
  "Fale com Inês no cais",
  litCount()===3 ? "Derrote Casco-Rei →" : "Lanternas • "+litCount()+"/3 →",
  "← Entregue a pérola a Inês",
  "Broche equipado ✓"
][p.tide];
function changePort(enter) {
  p.harbor=enter;
  p.x=enter ? 115 : 320;
  p.y=355;
  near=door=null;
  fx=[];dashTime=0;
  ally={x:p.x-20,y:p.y};
  if (!enter) portCanvas=null;
  resetCrab();
}
function portTarget(){
  if(atWreck58())return {wreck:true,name:"Examinar destroços"};
  if(quayNear())return {dock:true,name:p.channel===3?"Barca para Lúmen":"Aviso do cais"};

  const i=lamps.findIndex(l=>dist(l,p)<42);
  if (i>=0 && p.tide===1 && !(p.lamps & (1<<i))) return {name:"Acender lanterna",i};
  const npc=ports.find(n=>dist(n,p)<48);
  return npc ? {name:"Falar • "+npc.name,npc} : null;
}
function harborTalk(){
  const target=portTarget();
  if (!target) return;
  if(target.wreck)return wreckStory58();
  if(target.dock)return dockTalk();
  if (target.i!==undefined) {
    const mask=1<<target.i;
    p.lamps|=mask;
    if(!save()){p.lamps&=~mask;return say("Falha ao salvar • Tente novamente")}
    return say(litCount()===3?"Casco-Rei despertou a leste!":"Lanterna acesa • "+litCount()+"/3");
  }
  const a=target.npc,n=recordVisit(a);
  if(a.id==="ines"){
    if(!p.tide) return dialog("Inês • Capitã do porto",inesWatch64()+(p.channel===3?
      "Dina me contou que vocês abriram a passagem. Meu filho ainda está no mar. Acenda as três lanternas a leste e recupere a pérola do Casco-Rei para trazer o barco dele de volta.":p.beacon?
      "Você acendeu o farol de Lúmen! Fomos nós que respondemos. Casco-Rei roubou nossa pérola. Acenda as três lanternas a leste para tirá-lo da areia.":
      "Meu filho está no último barco da noite. Sem as luzes ele vai bater nos recifes. Acenda as três lanternas a leste e recupere a pérola de Casco-Rei."),
      [["Aceitar • Maré de Âmbar",()=>{if(!p.tide)p.tide=1}]]);
    if(p.tide===2) return dialog("Inês • Velas no horizonte",inesWatch64()+"Ouviu o sino? Meu filho está chegando! Aceite o broche da frota. Seu pulso arcano recarrega um segundo mais rápido.",
      [["Receber 75 moedas e broche",()=>{
        if(p.tide!==2 || !quantity("Pérola da maré") || !Number.isSafeInteger(p.gold+75)) return;
        delete p.items["Pérola da maré"];
        p.items["Broche de Âmbar"]=1;
        p.gold+=75;p.tide=3;grantXP(45,5);
        say("Broche de Âmbar • "+broochEffect63());
      }]]);
    return dialog("Inês",inesWatch64()+(p.tide===3&&p.channel===3?"Meu filho trouxe uma carta de Dina. O canal continua aberto. A barca de Lúmen está depois da botica.":p.tide===3?"Quando o vento sul voltar, vou levar você às ilhas. Até lá, nossa barca está à sua disposição.":"Siga a praia para a direita. Ao ver uma faixa vermelha, saia dela antes do ataque."));
  }
  const prefix=portLine58(a,n);
  if(a.id==="luz"&&p.pennant===1)return signalAnswer();
  if(a.id==="luz" && p.lens58===1)return lensStory58();
  if(a.id==="luz"&&p.lens58>=2)return dialog("Luz • Vigia",lensEpilogue58());
  const cost=niloCost58();
  if(a.id==="ruiMar")return dialog("Nilo • Boticário",prefix+(p.pennant===2?"Luz salvou meu carregamento com o seu aviso. ":"")+(p.lens58===2?"Desconto de duas moedas pela luz no cais. ":"")+"Preparei poções de algas. " + flaskTerms(),[["Poção • "+cost,()=>buyNilo58(cost)]]);
  if(a.id==="sol")return dialog("Sol • Hospedaria",prefix+(p.mill?"O pão do moinho chegou na barca. ":"")+"Pode descansar na varanda. O som do mar faz bem.",[["Descansar",()=>{p.hp=max();p.time=7;}]]);
  if(p.tide>=2)return dialog("Luz • Vigia",prefix);
  dialog("Luz • Vigia",prefix+(p.pennant===2?"Minha bandeira agora aponta para o norte. ":"")+(p.tide===3?"O barco chegou em segurança.":"Casco-Rei alterna golpes circulares e investidas. Esquive para cima ou para baixo quando a areia ficar vermelha."));
}

let crab;
function resetCrab(){
  const life=105+Math.min(8,p.lv)*13;
  crab={x:947,y:350,hp:life,life,wait:.55,warn:0,turn:0,flash:0};
}
resetCrab();
const crabActive=()=>p.tide===1 && litCount()===3;
function hitCrab(m,r){
  if(!inArc(crab,m)||!crabActive() || p.x<770 || dist(crab,p)>r+22)return;
  crab.hp-=connectBlade(crab,m);
  crab.flash=.13;
  if(crab.hp>0)return;
  p.tide=2;
  p.items["Pérola da maré"]=1;
  if(!save()){
    p.tide=1;delete p.items["Pérola da maré"];crab.hp=1;
    return say("Falha ao salvar • Tente novamente");
  }
  say("Pérola da maré • Brilho a leste");
}
function harborStep(dt,x,y){
  p.x=clamp(p.x+x,45,1060);p.y=clamp(p.y+y,288,421);
  for (const [i,a] of ports.entries()){
    if(!i)continue;
    portRoutine58(a,i);
  }
  const target=portTarget();
  $("use").hidden=!target;
  $("use").textContent=target?.name || "";
  followCompanion(dt);
  fx=fx.filter(f=>(f.life-=dt)>0);
  if(held || keys[" "]) attack(false);
  if(!crabActive() || p.x<770){crab.warn=0;return}
  crab.flash-=dt;
  if(crab.warn>0){
    crab.warn-=dt;
    if(crab.warn>0)return;
    const line=crab.turn%2===1;
    const hit=line?Math.abs(p.y-crab.ty)<22 && Math.abs(p.x-crab.x)<168:dist(crab,p)<71;
    if(hit)p.hp-=incoming(Math.max(1,(line?24:18)-3*p.armor));
    crab.turn++;crab.wait=.78;
    if(p.hp<=0){
      p.x=148;p.y=352;p.hp=max();ally={x:125,y:352};resetCrab();resetInput();
      save();say("Inês resgatou você • Lanternas mantidas");
    }
  } else if((crab.wait-=dt)<=0 && dist(crab,p)<(crab.turn%2?156:66)){
    crab.ty=p.y;crab.warn=.9;
  } else if(dist(crab,p)>42) {
    const d=dist(crab,p);
    crab.x=Math.max(810,crab.x+(p.x-crab.x)*dt*43/d);crab.y+=(p.y-crab.y)*dt*43/d;
  }
}
