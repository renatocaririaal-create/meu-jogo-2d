// O eco é temporário. Apenas a sintonia da relíquia fica na partida.
function crownId(){return p.vale.zone===2?1:3}
function crownReady(){return (p.vale.zone===2||p.vale.zone===3)&&!valeFoes.length&&hasWin(crownId())}
function tuned(id){return !!(p.vale.resonance&(1<<id))}
function crownTalk(){
  if(!crownReady())return;
  const id=crownId(),ice=id===1;
  const reward=ice?"Anel da Geada · esquiva recarrega 0,2 s antes":"Sol de Aster · +12 de dano no contra-ataque perfeito";
  if(tuned(id))return dialog("Selo desperto",reward+". O efeito depende da relíquia equipada em Talentos e relíquias.",[["Talentos e relíquias",talents]]);
  dialog(ice?"Memória da Geada":"Memória do Sol",(ice?
    "Um nome gravado sob o gelo. “Ajoelhe-se aos pés do rei quando a coroa se abrir.” Entre no centro do anel ou saia dele. Afaste-se do círculo cheio.":
    "Uma escama traz a inscrição de Ravi. “A luz se divide antes de queimar.” Saia da faixa única. Entre duas faixas, fique no centro.")+
    "<br><br>Evite o ataque e aproveite a abertura. O eco se desfaz se você sair ou recarregar.<br><br>"+reward+".",[
      ["Desafiar eco",()=>()=>{if(!crownReady()||tuned(id))return;
        const hp=(ice?280:340)+14*Math.min(p.lv,28);
        valeFoes.push({id,hp,max:hp,x:623,y:343,wind:0,wait:.55,trial:true,name:ice?"Eco da Geada":"Eco Solar"});
      }]]);
}
function crownWin(e){
  const old=p.vale.resonance||0;
  p.vale.resonance=old|(1<<e.id);
  if(!save()){p.vale.resonance=old;say("Falha ao salvar · tente o selo novamente")}
  else say(e.id===1?"Anel desperto · esquiva mais rápida":"Sol desperto · contra-ataque +12");
  valeFoes=valeFoes.filter(a=>a!==e);
}
function crownHint(e){
  if(e.wind>0)return {disk:"Saia do círculo",ring:"Centro seguro",ray:"Saia da faixa",split:"Fique entre os raios"}[e.pattern];
  if(e.open>t)return "Guarda aberta · ataque!";
  return e.name;
}
function crownDanger(e,a){
  const d=Math.hypot(a.x-e.tx,a.y-e.ty);
  switch(e.pattern){
    case "ring":return d>48&&d<141;
    case "disk":return d<49;
    case "split":return Math.abs(Math.abs(a.y-e.ty)-55)<29;
    case "ray":return Math.abs(a.y-e.ty)<28;
  }
}
function crownStep(e,dt){
  const ice=e.id===1;
  e.walking=false;
  if(e.wind>0){
    e.wind-=dt;
    if(e.wind>0)return;
    e.impact=t;
    const missed=dashTime>0||!crownDanger(e,p);
    if(!missed)p.hp-=incoming(Math.max(2,(e.trial?Math.ceil(max()*.22):ice?23:34)-3*p.armor-(p.vale.route===2?4:0)));
    e.open=missed?t+1.3:0;
    e.wait=missed?1.53:1.02;
    playAction(7,ice?.7:1.3,.55);
    if(p.hp<=0){p.hp=max();valeMove(1,ice?520:1470);save();say("Sena resgatou você")}
    return;
  }
  if(e.open>t)return;
  e.wait-=dt;
  const d=dist(e,p);
  if(d>231)return;
  if(d<(e.trial?178:122)&&e.wait<=0){
    const special=((e.turn||0)%2)===(e.trial?0:1);
    e.turn=(e.turn||0)+1;
    e.pattern=ice?(special?"ring":"disk"):(special?"split":"ray");
    e.tx=special&&ice?e.x:p.x;
    e.ty=special?(ice?e.y:clamp(p.y,293,395)):p.y;
    e.wind=e.delay=e.trial?.98:1.14;
    soundFX(9);
  }else if(d>36&&(!e.trial||e.turn))watchMove(e,p,e.trial?55:39,dt);
}
function crownMark(e){
  const progress=e.wind>0?1-e.wind/e.delay:1;
  const ice=e.id===1;
  g.save();g.translate(e.tx,e.ty);
  g.globalAlpha=e.wind>0?1:Math.max(0,1-(t-e.impact)*4);
  if(ice){
    const ring=e.pattern==="ring",radius=ring?141:49;
    g.beginPath();g.arc(0,0,radius,0,Math.PI*2);
    if(ring){g.moveTo(48,0);g.arc(0,0,48,0,Math.PI*2)}
    g.fillStyle="#e4486394";g.fill("evenodd");g.strokeStyle="#ffae99";g.lineWidth=2;g.stroke();
    if(ring)ellipse(0,0,46,46,"#58ffc347");
    g.strokeStyle="#eaffff";g.beginPath();g.arc(0,0,ring?141-progress*93:49*progress,0,Math.PI*2);g.stroke();
    for(let i=0;i<16;i++){
      g.rotate(Math.PI/8);g.save();g.translate(0,ring?85:36);
      g.scale(.7,.3+progress);
      shape("M-5 0L0 -16L5 0L0 5Z","#b7eeff",ink);g.restore();
    }
  }else{
    for(const y of e.pattern==="split"?[-55,55]:[0]){
      const h=e.pattern==="split"?29:28;
      box(-e.tx,y-h,930,h*2,"#e2443296");
      for(const s of [-1,1])box(-e.tx,y+s*h-1,930,2,"#ffe0a1");
      box(-e.tx,y-progress*h,930,2*h*progress,"#ffb64068");
      for(let i=0;i<22;i++)ellipse(i*45-e.tx+progress*44,y,12,2,"#fff4ac");
    }
  }
  g.restore();
}
function crownArt(e){
  const ice=e.id===1,open=e.open>t,charge=e.wind>0?1-e.wind/e.delay:0;
  if(e.wind>0||t-e.impact<.25)crownMark(e);
  const c=ice?"#90faff":"#ffce5c";
  g.save();g.translate(e.x,e.y);
  ellipse(0,0,34,9,shade);
  if(e.trial)glow(0,-34,64,ice?"#588fffa8":"#fb623798");
  g.translate(0,open?9:Math.sin(t*4)*2-charge*5);
  if(ice){
    shape("M-31 0L-23 -42L0 -54L22 -42L32 0L13 -5L0 2L-13 -6Z","#1c3e67",ink,2);
    shape("M-21 -36L0 -26L20 -36L12 -14L0 -8L-13 -14Z","#468ebc","#a1eaff",1.3);
    for(const s of [-1,1]){
      g.save();g.scale(s,1);g.translate(24+charge*7,-19-charge*26);
      shape("M-8 -17L7 -25L12 -7L6 8L-8 4Z","#3679a5",ink,2);
      shape("M-6 -12L7 -25L9 -8Z",c);ellipse(2,5,8,6,"#81cfee");g.restore();
    }
    shape("M-18 -49L0 -58L18 -49L12 -32L0 -24L-13 -34Z","#111f3b",ink,2);
    g.save();g.translate(0,-charge*9);
    shape("M-20 -45L-26 -66L-10 -55L0 -75L11 -55L25 -67L19 -45L0 -39Z","#479dc5",ink,2);
    shape("M-7 -54L0 -72L7 -54L0 -44Z","#edffff");
    shape("M-22 -60L-8 -49L0 -43L17 -51L19 -46L0 -39L-18 -46Z",c);g.restore();
  }else{
    for(let i=12;i>=0;i--){
      const x=31*Math.sin(i*.56+t*2),y=-i*.7;
      ellipse(x,y,12-i*.45,8,i%2?"#b44b31":"#e57b38");ellipse(x,y-3,4,2,c);
    }
    g.translate(Math.sin(t*3)*5,-charge*7);
    shape("M-11 -3Q-28 -24 0 -53Q20 -40 8 -28L9 -4Z","#df6b2a",ink,2);
    for(const s of [-1,1]){
      g.save();g.scale(s,1);g.rotate(charge*.22);
      shape("M0 -54L29 -62L25 -34L4 -14Z","#9a3042",ink,2);
      shape("M4 -44L26 -58L20 -41L10 -37L23 -37L8 -25Z",c);g.restore();
    }
    shape("M0 -64L16 -46L11 -29L0 -21L-12 -30L-16 -47Z","#722638",ink,2);
    shape("M0 -65L6 -49L0 -43L-6 -49Z",c);
    if(!open)shape("M0 -23L0 -14L-4 -10M0 -14L3 -11",null,"#ff7b72",2);
  }
  for(const s of [-1,1])ellipse(s*6,-36,3,open?1:3,c);
  if(charge||open||t-e.hurt<.15)glow(0,-35,16+15*charge,open?"#66ffe9dd":"#ffffffbc");
  g.restore();
  tag(e.x,e.y-95,e.name,cream);box(e.x-32,e.y-92,64,6,ink);box(e.x-31,e.y-91,62*e.hp/e.max,4,open?"#66ffe5":"#ff796b");
}

// Painéis fixos no fundo. Os detalhes de movimento usam apenas a área visível.
function crownHall(ice){
  for(let x=48;x<930;x+=140){
    g.save();g.translate(x,234);
    if(ice){
      shape("M-39 -5L-28 -68L-7 -38L10 -123L26 -82L19 -43L44 -65L28 -2Z","#254565",ink,2);
      shape("M-7 -38L10 -123L4 -15L-15 0Z","#5488a1");
      shape("M4 -15L26 -82L16 -19Z M-39 -5L-28 -68L-25 -21Z","#396580");
      shape("M-47 -4L-25 -12L0 -6L22 -14L47 -3L30 3L0 -1L-38 5Z","#9ccdde");
      glow(2,-40,66,"#50dfff66");
      shape("M-9 -41L4 -76L11 -45L1 -19Z","#71d8ee",ink,1.4);
      shape("M-9 -41L4 -76L1 -19Z","#e3fdff");
    }else{
      box(-19,-117,38,116,"#352337");box(-15,-104,10,98,"#754242");
      for(const y of [-110,-95,-21,-9])box(-24,y,48,7,"#ab6751");
      shape("M-20 -90H20V-24L0 -40L-20 -24Z","#922f38","#dc9650",2);
      glow(0,-62,51,"#ff8e3699");
      g.translate(0,-63);
      for(let i=0;i<8;i++){g.rotate(Math.PI/4);shape("M-3 -10L0 -22L3 -10Z","#ffcd65")}
      ellipse(0,0,9,9,"#ffb843");ellipse(0,0,6,6,"#ffe399");
    }
    g.restore();
  }
}
function crownMotes(){
  const ice=p.vale.zone===2;
  for(let j=0;j<46;j++){
    const x=(j*157)%920+7*Math.sin(j+t),f=(t*.29+j*.381)%1;
    if(Math.abs(x-p.x)>vw/2+110)continue;
    ellipse(x,ice?120+f*118:231-f*90,1.2,ice?1.4:2.3,ice?"#a5efffc4":"#ffb444dd",f);
  }
}
