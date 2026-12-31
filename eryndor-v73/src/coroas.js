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
function sheltered60(a=p){
  if(p.vale.zone===5)return a.x<vesperGate62;
  return (p.vale.zone===2||p.vale.zone===3)&&(a.y<253||a.y>435);
}
// O ataque já armado termina na arena. Recuar pelo portal não dá bônus de esquiva.
function regroup60(e,dt){
  if(!sheltered60()){e.beyond60=0;return false}
  e.beyond60=(e.beyond60||0)+dt;
  if(e.wind>0)return false;
  if(e.beyond60>.55){
    const x=e.trial?623:e.id%2?690:315;
    if(dist(e,{x,y:343})>2)watchMove(e,{x,y:343},53,dt);
  }
  return true;
}
function otherWind60(e){
  return (p.vale.zone===2||p.vale.zone===3)&&valeFoes.some(a=>a!==e&&a.hp>0&&(a.wind>0||t-a.impact<.25));
}
function crownStep(e,dt){
  const ice=e.id===1;
  e.walking=false;
  if(regroup60(e,dt))return;
  if(e.wind>0){
    e.wind-=dt;
    if(e.wind>0)return;
    e.impact=t;
    if(sheltered60()){e.open=0;e.wait=1.02;return}
    const missed=dashTime>0||!crownDanger(e,p);
    if(!missed)p.hp-=incoming(Math.max(2,(e.trial?Math.ceil(max()*.22):ice?23:34)-3*p.armor-(p.vale.route===2?4:0)));
    e.open=missed?t+1.3:0;
    e.wait=missed?1.53:1.02;
    impactSound60(ice);
    if(p.hp<=0){p.hp=max();valeMove(1,ice?520:1470);save();say("Sena resgatou você")}
    return;
  }
  if(e.open>t)return;
  e.wait-=dt;
  const d=dist(e,p);
  if(d>231)return;
  if(d<(e.trial?178:122)&&e.wait<=0){
    if(otherWind60(e))return;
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
  const slam=Math.max(0,1-(t-(e.impact??-1))/.23);
  const recoil=Math.max(0,1-(t-(e.hurt??-1))/.15);
  g.save();g.translate(e.x,e.y);
  ellipse(0,0,34-5*charge,9,shade);
  if(e.trial)glow(0,-34,59,ice?"#588fffa8":"#fb623798");
  if(slam)for(let i=0;i<9;i++){
    const a=i*6.283/9,d=32+30*(1-slam);
    ellipse(Math.cos(a)*d,Math.sin(a)*d*.35-6,4*slam,1.7*slam,ice?"#adffff":"#ffe58b",a);
  }
  g.translate((p.x<e.x?1:-1)*recoil*4,open?3:Math.sin(t*4)*1.5-charge*2);
  g.scale(1+slam*.12,1-slam*.23-(open?.1:0));
  if(ice)iceKing60(charge,open,slam);
  else sunAsp60(charge,open,slam);
  if(charge||open||recoil)glow(0,-29,16+12*charge,open?"#66ffe965":recoil?"#ffffffba":"#fff9bb52");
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
