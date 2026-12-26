// A vitória persiste. Abandonar a clareira reinicia o duelo.
p.stagWon=p.stagWon===true;
const stag={x:815,y:535,name:"Cervo de Cinza",life:360,active:false};
const stagOpen=()=>p.q===4&&p.hunt===3&&!p.stagWon;
const stagNear=()=>atlasHere()&&stagOpen()&&!stag.active&&dist(p,stag)<43;
function stagTalk(){
  dialog(stag.name,"Duas marcas queimam no seu diário. A letra de Yara desaparece sob uma terceira, feita de fuligem. “Eu guardava este bosque antes que houvesse caçadores.”<br><br>Saia da marca vermelha. Abaixo de meia vida, o cervo alterna raízes e anéis de fogo. Fique no centro azul ou interrompa o anel com o Pulso.<br><br>Sair da clareira reinicia a luta. Vitória · +8 de dano no contra-ataque.",
    [["Desafiar o cervo",()=>{if(stagNear())return ()=>{
      Object.assign(stag,{active:true,hp:stag.life,cd:.6,warn:0,ring:false,flash:0,phase:false});
    }}]]);
}
function hitStag(m,r){
  const e=stag;
  if(!e.active||!inArc(e,m)||dist(p,e)>r+9)return;
  e.hp-=connectBlade(e,m);e.flash=.15;
  if(e.hp<=0){
    p.stagWon=true;
    if(!save()){p.stagWon=false;e.hp=1;say("Falha ao salvar • ataque novamente");return}
    e.active=false;
    say("Galhada de cinza • +8 no contra-ataque");
  }else if(!e.phase&&e.hp<=e.life/2){
    e.phase=true;e.ring=false;e.warn=0;e.cd=.2;
    say("Cinzas • entre no centro azul ou use o Pulso!");
  }else if(m&&e.ring&&e.warn>0){
    e.warn=0;e.cd=1.4;say("Anel interrompido!");
  }
}
function stagStep(dt){
  const e=stag;
  if(!e.active)return;
  const d=dist(e,p);
  if(d>175){e.active=false;say("O cervo voltou a dormir.");return}
  e.flash-=dt;
  if(e.warn>0){
    e.warn=Math.max(0,e.warn-dt);
    if(e.warn)return;
    const hit=e.ring?d>=35&&d<=155:dist(p,e.mark)<40;
    if(hit){
      p.hp-=incoming(Math.max(8,(e.ring?40:30)-p.armor*3));
      if(p.hp<=0){
        e.active=false;p.hp=max();relocate(320,355);save();say("Yara resgatou você.");return;
      }
    }
    e.cd=e.phase?.55:1;
  }else if((e.cd-=dt)<=0){
    e.ring=e.phase&&!e.ring;e.mark={x:p.x,y:p.y};
    e.warn=e.duration=e.ring?1.35:.95;
  }
}
function drawStagMark(){
  const e=stag;
  if(!e.active||!e.warn)return;
  const a=e.ring?e:e.mark,r=e.ring?155:40;
  g.save();g.translate(a.x,a.y);
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);
  if(e.ring){g.moveTo(35,0);g.arc(0,0,35,0,Math.PI*2)}
  g.fillStyle="#cf33355c";g.fill("evenodd");g.lineWidth=2;g.strokeStyle="#ff7053";g.stroke();
  if(e.ring)ellipse(0,0,35,35,"#31dfff75");
  g.beginPath();g.arc(0,0,r,-Math.PI/2,Math.PI*(1.5-2*e.warn/e.duration));
  g.strokeStyle=cream;g.lineWidth=4;g.stroke();g.restore();
}
function drawStag(){
  const e=stag,c=e.active&&e.phase?"#ff9955":"#8ff5ee";
  g.save();g.translate(e.x,e.y);
  ellipse(0,0,24,7,"#19233f77");
  if(e.active)glow(0,-26,37,c+"77");
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    shape("M4 -19L7 0H12L13 -21Z","#423b54",ink,1);
    g.restore();
  }
  g.translate(0,Math.sin(t*3)*1.6);
  shape("M-14 -18L-16 -32L-7 -46H7L16 -32L14 -18L0 -9Z","#55445e",ink,2);
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    shape("M6 -45L17 -53L15 -66M16 -56L27 -62L30 -75M24 -60L23 -70M26 -62L36 -64",null,c,3);
    shape("M8 -40L24 -49L18 -36L9 -34Z","#856783",ink,1);
    g.restore();
  }
  shape("M-13 -45L0 -52L13 -45L6 -25L0 -21L-6 -25Z",e.active&&e.flash>0?"white":"#dbc6a7",ink,2);
  shape("M-10 -40L-3 -37L-6 -34ZM10 -40L3 -37L6 -34Z",ink);
  ellipse(0,-26,4,3,ink);glow(0,-44,7,c);ellipse(0,-44,2,3,c);
  if(e.active){box(-37,-83,74,6,ink);box(-36,-82,72*e.hp/e.life,4,c)}
  tag(0,-91,e.active&&e.warn?(e.ring?"Anel • Pulso!":"Raízes!"):e.name,cream);
  g.restore();
}
