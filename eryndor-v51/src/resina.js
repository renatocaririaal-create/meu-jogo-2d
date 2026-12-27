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
      return ()=>dialog("Pinha de âmbar",resinHint()+"<br><br>"+(p.grove===3?"Escolha a habilidade em Mochila → Grupo → Raposa espiritual.":rootHint()));
    }]]);
}
function startTusk(){
  if(p.vale.zone!==6||p.watch.resin||!resinNear())return;
  const hp=60+7*p.lv;
  tusk={x:618,y:614,hp,life:hp,phase:"buscar",wait:.62,face:1,hit:-2,impact:-2};
}
function tuskPhase(e,phase,time){
  e.phase=phase;e.wait=time;e.duration=time;
}
function tuskFree(){
  p.watch.resin=1;
  if(!save()){
    p.watch.resin=0;tusk=null;say("Falha ao salvar • Tente a caçada novamente");return;
  }
  tusk=null;say("Javali livre • Leve a casca ao santuário");
}
function tuskHit(m,r){
  const e=tusk;
  if(!e||dist(p,e)>r+6||!inArc(e,m))return;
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
    e.start={x:e.x,y:e.y};e.sent=false;
    for(let s=2;s<=238;s+=2){
      const q={x:e.x+s*e.dx,y:e.y+s*e.dy};
      if(q.x<378||q.x>802||q.y<525||q.y>675)break;
      e.length=s;
      if(stumps.some(a=>dist(q,a)<27&&dist(q,a)<dist(e.start,a))){e.crash=true;break}
    }
    tuskPhase(e,"mira",1.03);return;
  }
  if(e.phase==="mira"){
    if(e.wait<=0)tuskPhase(e,"corrida",Math.max(.12,e.length/340));
    return;
  }
  if(e.phase==="corrida"){
    const s=clamp(1-e.wait/e.duration,0,1)*e.length;
    e.x=e.start.x+s*e.dx;e.y=e.start.y+s*e.dy;
    if(!e.sent&&dist(e,p)<26){
      e.sent=true;
      p.hp-=incoming(Math.max(3,Math.round(max()*.16)-p.armor*2));
      if(p.hp<=0){tusk=null;p.hp=max();valeMove(6,489,425);save();say("A patrulha levou você à fogueira");return}
    }
    if(e.wait>0)return;
    e.impact=t;
    if(e.crash){
      e.hp-=Math.ceil(e.life*.5);
      if(e.hp<=0)return tuskFree();
      tuskPhase(e,"rachou",3.2);playAction(7,1,.58);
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
function drawTuskMark(e){
  if(e.phase!=="mira"&&e.phase!=="corrida")return;
  g.save();g.translate(e.start.x,e.start.y);g.rotate(Math.atan2(e.dy,e.dx));
  box(0,-26,e.length,52,"#64162d91");
  box(0,-26,e.length*(e.phase==="mira"?1-e.wait/e.duration:1),52,"#ff572887");
  for(const y of [-26,24])box(0,y,e.length,2,e.crash?"#ffed83":"#ff907c");
  for(let x=18;x<e.length-14;x+=32){
    g.save();g.translate(x,0);shape("M-4 -11L10 0L-4 11L1 0Z","#fff3d2");g.restore();
  }
  g.restore();
}
function drawTusk(e){
  const rush=e.phase==="corrida",ready=e.phase==="mira",open=e.phase==="rachou";
  const recoil=Math.max(0,1-(t-e.hit)*6),bounce=Math.max(0,1-(t-e.impact)*3);
  g.save();g.translate(e.x,e.y);g.scale(e.face,1);
  ellipse(0,0,36,10,shade);
  g.save();g.translate(-6*recoil-7*bounce,ready?6:open?4:Math.sin(t*5)*1.3);
  for(let j=0;j<4;j++){
    const step=(rush||e.walking&&!ready&&!open)?Math.sin(t*(rush?31:14)+j*3.9):0;
    g.save();g.translate((j<2?-20:15)+j%2*8+step*5,-12-Math.abs(step)*4);
    shape("M-6 -5L5 -7L3 10L-4 11Z",j%2?"#80422d":"#38212a",ink);
    box(-4,8,9,4,ink);g.restore();
  }
  shape("M-26 -21Q-44 -23 -38 -35Q-33 -27 -23 -30Z","#4b2731",ink);
  shape("M-30 -13Q-37 -36 -12 -40L10 -49L8 -42L24 -44L22 -38L32 -34L38 -12L17 -7L-7 -8Z",recoil?"#ffdab9":"#502738",ink,2);
  shape("M-30 -21Q-21 -36 3 -31L14 -18L1 -13L-18 -15Z","#9f5333");
  for(let i=0;i<3;i++){
    g.save();g.translate(-22+i*12,-28-i*4);g.rotate(open?-.55:-.2);
    shape("M-10 4L-6 -14L3 -9L10 -16L8 3L-1 10Z",open?"#884126":"#e88319","#622d20",1.6);
    shape("M-9 3L-6 -14L3 -9L10 -16L4 -5L-3 -6Z","#ffdf68");
    if(open)shape("M0 -8L-4 1L1 0L-1 9L5 -3L0 -2Z","#fffbb4");
    g.restore();
  }
  g.translate(16,ready||rush?5:0);
  shape("M-9 -37L4 -31L14 -35L24 -17L28 -9L10 -6L0 -12L-8 -10L-4 -19Z","#763930",ink,2);
  ellipse(23,-13,7,6,"#d57a57");ellipse(26,-14,2,3,ink);
  shape("M11 -10Q21 -12 18 -26Q27 -10 15 -6Z M4 -11Q11 -10 9 -19Q17 -9 9 -6Z","#fff1bb",ink,1);
  ellipse(10,-23,4,3,ink);ellipse(11,-23,2,2,ready?"#ff4628":"#ffce52");
  if(ready)glow(11,-23,13,"#ff3816bb");
  g.restore();
  if(bounce||recoil)for(let i=0;i<9;i++){
    const d=(1-Math.max(bounce,recoil))*33;
    ellipse(14+d*Math.cos(i*2.4),-23+d*Math.sin(i*2.4),2,4,"#ffed96",i);
  }
  g.restore();
  box(e.x-30,e.y-63,60,7,ink);box(e.x-29,e.y-62,58*e.hp/e.life,5,open?"#79ffe4":"#ffc94f");
  if(open)box(e.x-29,e.y-54,58*e.wait/e.duration,2,cream);
}
