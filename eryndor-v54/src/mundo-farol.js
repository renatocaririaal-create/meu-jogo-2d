// O setor costeiro usa uma única camada estática descartável em resolução 2×.
const coastalGate = () => !p.harbor && !room && !p.inCave && !p.coast && p.x < 72 && Math.abs(p.y-340)<43;
const atBeacon = () => Math.hypot(p.x-180,p.y-315)<65;
let coastLayer = null;
function crossCoast(entering) {
  const old = [p.coast,p.x,p.y];
  p.coast=entering;
  p.x=entering?852:80;
  p.y=345;
  if (!save()) {
    [p.coast,p.x,p.y]=old;
    return say("Travessia cancelada • Falha ao salvar");
  }
  resetInput();
  dashTime=0;
  fx=[];
  near=door=null;
  ally={x:p.x-20,y:p.y};
  if (!entering) coastLayer=null;
  say(entering?"Costa de Lúmen • Siga para oeste":"Elden • Praça a leste");
}
function coastAction() {
  if(pilot)return stopPilot();
  if(jettyNear())return dockTalk();
  if (p.x>865) return crossCoast(false);
  if (!atBeacon()) return;
  if (p.beacon) return dialog("Farol de Lúmen","Do outro lado do mar, três luzes respondem ao seu sinal.");
  if (p.caveQuest!==3) return dialog("O farol adormecido","Há uma cavidade em forma de runa. Um eco vem das minas a leste de Elden.");
  dialog(p.party?"Luna • A luz de volta":"A luz de volta",
    p.party?"Eu via esse farol da janela quando era pequena. Se a runa acordar a chama, talvez alguém do outro lado responda.":"A runa vibra junto ao cristal apagado. Há uma inscrição no bronze. “Uma luz chama outra.”",
    [["Acender o farol",()=>{
      if (p.beacon || !p.coast || !atBeacon() || p.caveQuest!==3) return;
      p.beacon=true;
      say("Lúmen • Três luzes no horizonte");
    }]]);
}
function coastStep(dt,x,y) {
  if(pilot)return channelStep(dt,x,y);
  p.x=clamp(p.x+x,80,905);
  p.y=clamp(p.y+y,310,413);
  $("use").hidden=p.x<=865 && !atBeacon();
  $("use").textContent=p.x>865?"Voltar a Elden":p.beacon?"Observar o mar":"Examinar farol";
  if(jettyNear()){
    $("use").hidden=false;
    $("use").textContent=p.channel===3?"Barca para Âmbar":"Falar • Dina";
  }
  followCompanion(dt);
  fx=fx.filter(f=>(f.life-=dt)>0);
}
function coastArt() {
  let original=g, originalSeed=seed;
  seed=927;
  const layer=document.createElement("canvas");
  layer.width=1920; layer.height=1080;
  g=layer.getContext("2d"); g.scale(2,2);
  const sky=g.createLinearGradient(0,0,0,215);
  sky.addColorStop(0,"#4698c9"); sky.addColorStop(.56,"#9bd8ec"); sky.addColorStop(1,"#ffe7b5");
  g.fillStyle=sky; g.fillRect(0,0,960,218);
  glow(310,169,120,"#ffca85b0");
  ellipse(310,169,24,24,"#ffefbb");
  for(let i=0;i<75;i++) ellipse(R(960),R(125),1,.7,"#fff2c59a");
  for(let i=0;i<46;i++) ellipse(R(960),100+R(86),12+R(65),1+R(3),"#ffe2c04d");
  for(let j=0;j<2;j++){
    g.beginPath(); g.moveTo(0,220);
    for(let x=0;x<=980;x+=20) g.lineTo(x,198+j*11-(12+R(35))*Math.abs(Math.cos(x/113+j)));
    g.lineTo(980,222);g.closePath();g.fillStyle=j?"#544870":"#936484";g.fill();
  }
  g.fillStyle=fade(0,214,0,105,"#6fcad2","#245170"); g.fillRect(0,214,960,110);
  for(let i=0;i<960;i++){
    const x=R(960),y=214+R(86);
    ellipse(x,y,1+R(14),.6,Math.abs(x-310)<(y-183)*.67?"#ffdfa7aa":"#e7c3e342");
  }
  shape("M0 328 Q140 244 322 296 T650 285 L960 215 V540 H0Z","#343450");
  shape("M0 333 Q140 251 322 301 T650 290 L960 220 V540 H0Z",fade(0,292,0,200,"#66895c","#183b46"));
  for(let i=0;i<36;i++){
    const x=610+R(365),y=314-R(24),z=.55+rand()*.66;
    g.drawImage(canopies[i%9],x-55*z,y-111*z,112*z,116*z);
  }
  for(let i=0;i<72;i++){
    const x=R(960), y=318+R(94);
    ellipse(x,y,8+R(44),3+R(9),pick(["#d7d55d26","#093d4933","#94c67f4a"]));
  }
  for(let x=0;x<=960;x+=3){
    const y=353+8*Math.sin(x/74);
    ellipse(x,y,9,21+R(4),"#b7775f");
  }
  for(let x=0;x<=960;x+=3){
    const y=351+8*Math.sin(x/74);
    ellipse(x,y,9,17+R(4),"#dcaa72");
    if(R(4)===0) stone(x,y+R(24)-12,3+R(5),2+R(2),rand()*.55);
  }
  for(let i=0;i<1800;i++){
    const x=R(960),y=315+R(202);
    if(Math.abs(y-353-8*Math.sin(x/74))<22) ellipse(x,y,1+R(4),.9,"#8756414f");
    else if(y>324 || x<240 || x>670) {
      ellipse(x,y,.8,2+R(4),pick(["#9bbd72","#3b6753","#f5bd74"]),rand()-.5);
      if(i%7===0) flower(x,y-4,pick(petals));
    }
  }
  for(let x=10;x<980;x+=46){
    box(x,427,5,26,"#503947");box(x,427,5,3,"#f8b063");
    line(x,433,x+46,433,3,"#865347");
  }
  for(let i=0;i<26;i++) g.drawImage(canopies[i%9],i*41-40,457+R(45),112,116);
  for(let i=0;i<95;i++){
    const x=R(960),y=388+R(38);
    tuft(x,y,3+R(6),grass);
    if(i%2) flower(x,y-3,pick(petals));
  }
  for(let x of [57,93,255,279,650,700]) tuft(x,309,11,grass);
  g.translate(180,311);
  ellipse(9,0,56,10,"#18274088");
  shape("M-37 0L-19 -119H19L37 0Z",fade(-33,0,65,0,"#716281","#ffda99"),ink,2);
  shape("M-29 -48L-25 -74H25L29 -48Z","#b84343");
  shape("M-10 0V-17Q0 -33 10 -17V0Z","#352f49",ink);
  for(let i=0;i<42;i++){
    let y=-R(102),x=R(34)-17;
    box(x,y,3+R(6),1.5,"#4229432a");
  }
  for(let y of [-39,-89]) box(-4,y,8,13,"#3b3353");
  shape("M-30 -119H30L23 -111H-23Z","#4a334a",ink);
  shape("M-17 -120V-147H17V-120Z","#558393",ink,3);
  for(let x of [-11,0,11]) box(x,-146,1.5,26,ink);
  for(let x=-30;x<=30;x+=10) box(x,-129,1.4,11,ink);
  box(-30,-129,61,1.3,ink);
  shape("M-26 -146L0 -170L26 -146Z","#bc4949",ink,2);
  box(-1,-180,2,13,cream);ellipse(0,-181,3,3,"#ffcd67");
  g=original;seed=originalSeed;
  return layer;
}
function drawCoast() {
  if(pilot)return paintChannel();
  coastLayer ??= coastArt();
  const X=clamp(p.x-vw/2,0,960-vw),Y=clamp(p.y-vh*.79,0,540-vh);
  g.save();g.translate(-X,-Y);
  g.drawImage(coastLayer,0,0,960,540);
  const dusk=dark();
  if(dusk>0){
    g.fillStyle="rgba(16,27,75,"+dusk*.56+")";
    g.fillRect(X,Y,vw,vh);
    glow(p.x,p.y-14,54,"#ffde8555");
  }
  if(p.beacon){
    const beam=fade(180,178,370,0,"#fff6af99","#fff6af00");
    const y=180+Math.sin(t*.8)*31;
    g.beginPath();g.moveTo(180,178);g.lineTo(560,y-40);g.lineTo(560,y+40);g.fillStyle=beam;g.fill();
    glow(180,178,56,"#fff695");ellipse(180,178,10,10,"#fffad3");
    for(const x of [251,277,300]) glow(x,208,8+Math.sin(t*3+x)*3,"#fff6ba");
  }
  for(let i=0;i<48;i++){
    const x=(i*43+t*7)%930,y=220+i%7*8;
    ellipse(x,y,5+Math.sin(t+i)*3,.65,"#ffe9c48c");
  }
  drawDock(false);
  tag(875,301,"Elden →",cream);
  if(p.party) hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
  g.restore();
}
