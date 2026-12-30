// A luta só vive na clareira. A descoberta e a libertação acompanham o save.
const tuskGate={x:702,y:614},stumps=[{x:425,y:614},{x:748,y:614}];
const resinNear=()=>!tusk&&dist(p,tuskGate)<55;
const resinWon=()=>p.watch?.resin===2;
function resinHint(){
  if(resinWon())return "✓ Pinha de âmbar · Faísca ganha +4 de dano solar ou +4 de absorção lunar.";
  if(p.watch.resin===1)return "Volte ao santuário a leste para devolver a resina.";
  return "Pegadas partidas descem do santuário para a clareira ao sul. Atraia o javali até um dos troncos dourados e saia da frente.";
}
function resinTalk(){
  if(resinWon())return dialog("A clareira voltou a florir","Dois leitões fuçam a terra fofa. Na trilha do pai, as marcas agora vêm em pares, sem o sulco das presas.");
  if(p.watch.resin===1)return dialog("A casca vazia",resinHint());
  dialog("O guardião de resina","Um javali tenta arrancar a crosta que prende suas presas. Há lascas iguais nas raízes do santuário.<br><br>Fique entre ele e um dos <strong>troncos dourados</strong>. Quando a faixa aparecer, saia de lado. Acerte a resina rachada ou provoque outra colisão. Se sair da clareira, você pode recomeçar.",[["Libertar o javali",()=>()=>startTusk()]]);
}
function pineGift(){
  dialog("O coração da pinha",p.grove===3?"Faísca fareja a casca e espirra. A raposa de pedra abre a boca. Dentro há uma pinha que pulsa no ritmo da cauda dela.":
    "A raposa de pedra solta uma pinha dourada. Sob as patas há um desenho de duas raízes além da ponte de Elden. A pinha guardará sua força até você libertar Faísca.",[
    ["Guardar pinha",()=>{
      if(p.watch.resin!==1)return;
      p.watch.resin=2;
      return ()=>dialog("Pinha de âmbar",resinHint()+"<br><br>Há um desenho no fundo da pinha. Uma presa, um tronco e uma fenda, nessa ordem. Ao lado, a marca de <strong>Rui</strong>, da Forja a oeste da guilda de Elden.<br><br>"+(p.grove===3?"Escolha a habilidade em Mochila → Grupo → Raposa espiritual.":rootHint()));
    }]]);
}
function startTusk(){
  if(p.vale.zone!==6||p.watch.resin||!resinNear())return;
  const hp=60+7*p.lv;
  tusk={x:618,y:614,hp,life:hp,phase:"buscar",wait:.62,face:1,hit:-2,impact:-2};
}
function tuskPhase(e,phase,time){
  e.phase=phase;e.wait=time;e.duration=time;
  if(phase==="mira"||phase==="corrida"||phase==="rachou")tuskSound66(phase);
}
function tuskFree(){
  if(!tusk||p.watch.resin)return;
  p.watch.resin=1;
  if(!save()){
    p.watch.resin=0;
    tusk.hp=1;
    tusk.retry66=t+.6;
    tuskPhase(tusk,"rachou",4.4);
    say("Falha ao salvar • Acerte a casca de novo");
    return;
  }
  tusk=null;say("Javali livre • Leve a casca ao santuário");
}
function tuskHit(m,r){
  const e=tusk;
  if(!e||t<e.retry66||dist(p,e)>r+6||!inArc(e,m))return;
  if(e.phase!=="rachou"){
    if(t-(e.lastHint??-5)>2){e.lastHint=t;say("Casca dura • Atraia até o tronco")}
    return;
  }
  e.hit=t;
  e.hp-=connectBlade(e,m);
  if(e.hp<=0)tuskFree();
}
function tuskStep(dt){
  const e=tusk;
  if(!e)return;
  if(p.x<345||p.x>848||p.y<505){
    tusk=null;say("O javali recuou • Volte às pegadas");return;
  }
  e.wait-=dt;
  if(e.phase==="buscar"){
    e.face=p.x<e.x?-1:1;
    const d=dist(p,e);
    if(d>203){watchMove(e,p,69,dt);return}
    if(e.wait>0)return;
    // A direção fica travada antes da corrida. A faixa termina no primeiro obstáculo.
    const angle=Math.atan2(p.y-e.y,p.x-e.x);
    e.dx=Math.cos(angle);e.dy=Math.sin(angle);e.length=0;e.crash=false;
    e.start={x:e.x,y:e.y};e.sent=false;e.precise66=false;
    for(let s=2;s<=238;s+=2){
      const q={x:e.x+s*e.dx,y:e.y+s*e.dy};
      if(q.x<378||q.x>802||q.y<525||q.y>675)break;
      e.length=s;
      if(stumps.some(a=>dist(q,a)<27&&dist(q,a)<dist(e.start,a))){e.crash=true;break}
    }
    tuskPhase(e,"mira",1.03);return;
  }
  if(e.phase==="mira"){
    if(e.wait<=0){
      e.rx66=p.x-e.x;e.ry66=p.y-e.y;
      tuskPhase(e,"corrida",Math.max(.12,e.length/340));
    }
    return;
  }
  if(e.phase==="corrida"){
    const s=clamp(1-e.wait/e.duration,0,1)*e.length;
    e.x=e.start.x+s*e.dx;e.y=e.start.y+s*e.dy;
    // Distância no segmento relativo desde o último quadro, inclusive em celular lento.
    const x=p.x-e.x,y=p.y-e.y,dx=x-e.rx66,dy=y-e.ry66;
    const k=clamp(-(e.rx66*dx+e.ry66*dy)/Math.max(.00001,dx*dx+dy*dy),0,1);
    const gap=Math.hypot(e.rx66+dx*k,e.ry66+dy*k);
    e.rx66=x;e.ry66=y;
    if(!e.sent&&gap<34)e.precise66=true;
    if(!e.sent&&gap<26){
      e.sent=true;
      e.precise66=dashTime>0;
      p.hp-=incoming(Math.max(3,Math.round(max()*.16)-p.armor*2));
      if(p.hp<=0){tusk=null;p.hp=max();valeMove(6,489,425);save();say("A patrulha levou você à fogueira");return}
    }
    if(e.wait>0)return;
    e.impact=t;
    if(e.crash){
      e.hp-=Math.ceil(e.life*.5);
      if(e.hp<=0)return tuskFree();
      tuskPhase(e,"rachou",e.precise66?4.4:3.2);
      if(e.precise66)say("Por um fio • +1,2 s de brecha");
    }else tuskPhase(e,"volta",.45);
    return;
  }
  if(e.phase==="rachou"&&e.wait>0)return;
  if(e.phase==="rachou")tuskPhase(e,"volta",0);
  if(e.wait>0)return;
  e.face=e.x<600?1:-1;
  const home={x:600,y:614};
  if(dist(e,home)>3)watchMove(e,home,91,dt);
  else tuskPhase(e,"buscar",.38);
}

function drawResinTrail(){
  g.save();g.translate(862,465);
  ellipse(0,0,21,6,shade);
  shape("M-16 0Q-30 -6 -19 -23Q-18 -12 -10 -15L-7 -25L-13 -39L-2 -33L6 -34L15 -42L12 -24L4 -18L11 0Z","#657880",ink,2);
  shape("M-9 -30L3 -26L11 -33L9 -23L2 -18Z M-6 -14L3 -17L7 -2L-1 -2Z","#bcd2bc");
  ellipse(2,-21,3,2,p.watch.resin?"#ffdb59":ink);
  if(p.watch.resin)glow(2,-21,16,"#ffbb42bb");
  g.restore();
  for(let j=0;j<10;j++){
    const x=891-j*20,y=506+18*j-.74*j*j+(j%2?4:-4);
    for(const k of [-1,1])ellipse(x+k*2,y+k*2,2,4,"#76452dae",.65+k*.18);
  }
  for(const a of stumps){
    g.save();g.translate(a.x,a.y);
    ellipse(0,1,31,10,shade);
    shape("M-29 1L-17 -9L-16 -31L-6 -24L4 -36L13 -23L18 -29L16 -6L27 5L7 1L1 8L-5 2Z","#73412e",ink,2);
    shape("M-23 -2L-13 -11L-14 -26L-6 -20L-9 -6Z M3 -30L7 -22L3 -3L-2 3Z","#c67c33");
    glow(0,-21,27,"#ffad2aa0");
    shape("M-16 -30L-6 -24L4 -36L13 -23L17 -28L13 -15L9 -19L6 -9L3 -21L-10 -18Z","#ffe36b","#a95618",1);
    ellipse(4,-26,3,4,"#fffacc");g.restore();
  }
  if(!tusk&&!p.watch.resin){
    glow(700,608,21+4*Math.sin(t*4),"#fff46bac");
    if(dist(p,tuskGate)>60)tag(699,583,"Pegadas",cream);
  }
  if(p.watch.resin){
    for(let j=0;j<2;j++){
      const x=505+43*j+12*Math.sin(t+j),y=666+4*Math.sin(3*t+j);
      ellipse(x,y,13,4,shade);ellipse(x,y-7,12,8,"#733922");ellipse(x+9,y-6,6,6,"#4b2926");
      ellipse(x+9,y-12,2,3,ink);ellipse(x+12,y-6,1,1,cream);
      for(let i=0;i<3;i++)ellipse(x-i*4,y-10,1,3,"#efb96e",-.35);
    }
  }
}
function drawTuskMark(e){lane66(e)}
function drawTusk(e){amberGuard66(e)}
