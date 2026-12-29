function paintPort(){
  const layer=document.createElement("canvas"),oldG=g,oldSeed=seed;
  seed=525;
  layer.width=2240;layer.height=1080;
  g=layer.getContext("2d");g.scale(2,2);
  g.fillStyle=fade(0,0,0,200,"#4989ad","#ffe3a0");g.fillRect(0,0,1120,540);
  for(let i=0;i<72;i++)ellipse(R(1120),60+R(110),12+R(56),2+R(4),"#fffacc62");
  for(let j=0;j<3;j++){
    g.beginPath();g.moveTo(0,225);
    for(let x=0;x<1150;x+=18)g.lineTo(x,157+22*j-(26+R(38))*Math.abs(Math.cos(x/85+j)));
    g.lineTo(1140,225);g.fillStyle=["#8faab2","#577e91","#315b72"][j];g.fill();
  }
  g.fillStyle=fade(0,194,0,330,"#258c97","#113e64");g.fillRect(0,194,1120,346);
  for(let i=0;i<2500;i++)ellipse(R(1120),196+R(340),2+R(10),.65,pick(["#e0fffc75","#99efed5c","#18335a55"]));
  for(let i=0;i<3;i++){
    g.save();g.translate(830+i*113,232-i*8);
    shape("M-44 -8L44 -8L28 4H-26Z","#603349",ink);
    box(-2,-70,3,65,wood);
    shape("M-5 -65L-34 -13H-5Z",cream,wood);
    shape("M3 -65L30 -14H3Z","#e37550",wood);
    g.restore();
  }
  // Pinte cada faixa do litoral de uma vez para evitar sobreposição entre fatias.
  for (const [edge,color] of [[22,"#60cbbf"],[13,"#fff2cb"],[9,"#d5a26d"],[0,"#edc48c"]]){
    g.beginPath();
    g.moveTo(24-edge,351);
    g.quadraticCurveTo(25-edge,260-edge,120,268-edge);
    for(let x=120;x<=1130;x+=4)g.lineTo(x,267+9*Math.cos(x/77)-edge);
    for(let x=1130;x>=110;x-=4)g.lineTo(x,442+8*Math.sin(x/68)+edge);
    g.quadraticCurveTo(27-edge,447+edge,24-edge,351);
    g.fillStyle=color;
    g.fill();
  }
  for(let i=0;i<230;i++){
    const x=88+R(1032),y=279+R(153);
    ellipse(x,y,R(20)+8,R(4)+2,pick(["#ffdfaf44","#b5633520","#fff1c33f"]));
  }
  for(let i=0;i<2300;i++){
    const x=70+R(1040),y=282+R(150);
    ellipse(x,y,R(4)+.6,.45+rand(),pick(["#ad634052","#ffe7b4","#fff6d6aa"]));
  }
  for(let x=30;x<786;x+=12){
    const h=38+R(4);
    box(x,347,12,h,"#683c3b");box(x,345,11,h-3,pick(["#bd7650","#cf935b","#cb8654"]));
    box(x,345,1,h-3,"#ffd08b");
    for(let j=0;j<4;j++) box(x+R(10),349+R(22),1,R(9),"#87433566");
    for(let y of [348,376])ellipse(x+5,y,1,1,"#573842");
  }
  for(let x=55;x<780;x+=75)for(let y of [344,387]){
    box(x,y-13,7,15,wood);ellipse(x+3,y-13,4,2,cream);
  }
  for(let i=0;i<34;i++){
    const x=140+R(604);g.drawImage(canopies[i%9],x-55,146+R(38),107,111);
  }
  for(const [x,c] of [[175,"#a84744"],[334,"#217b83"],[536,"#974352"],[695,"#375480"]]){
    g.save();g.translate(x,292);
    ellipse(6,0,72,10,shade);
    box(-53,-78,106,78,ink);box(-50,-75,100,72,"#ffe1a3");
    for(let a of [-49,-14,12,44])box(a,-74,5,73,wood);
    for(let y of [-47,-12])box(-50,y,100,4,wood);
    box(-11,-35,22,35,"#523044");box(-8,-31,16,30,"#94533d");ellipse(5,-14,1.6,1.6,goldPort);
    for(let a of [-32,30]){
      box(a-10,-36,21,20,wood);box(a-8,-34,17,16,"#357187");
      box(a-8,-26,17,2,cream);box(a,-34,2,16,cream);
    }
    shape("M-68 -53L-42 -99H42L68 -53Z",c,ink,2);
    for(let j=0;j<6;j++)for(let i=-4-j;i<=4+j;i++){
      const xx=i*6;
      box(xx,-98+j*7,5,6,j%2?"#00000015":"#ffffff12");
      box(xx,-93+j*7,6,1,"#ffc18666");
    }
    shape("M-36 -53L0 -111L36 -53Z",wood,ink);
    shape("M-27 -57L0 -101L27 -57Z",cream);
    ellipse(0,-74,10,10,wood);ellipse(0,-74,8,8,"#4c8293");
    box(-1,-83,2,18,cream);box(-9,-75,18,2,cream);
    for(let j=0;j<10;j++){
      box(-60+j*12,-54,12,12,j%2?cream:c);
      ellipse(-54+j*12,-42,6,4,j%2?cream:c);
    }
    for(let a of [-58,57]){
      box(a,-49,3,48,wood);tuft(a,0,10,grass);
      for(let k=0;k<6;k++)flower(a+R(16)-8,R(6)-8,pick(petals));
    }
    g.restore();
  }
  for(let x=40;x<800;x+=22){
    const y=197+17*Math.sin(x/53);
    shape("M"+x+" "+y+"l15 1 -8 15Z",pick([cream,"#df6350","#62b9a4"]),wood,.6);
  }
  for(let i=0;i<100;i++){
    const x=70+R(1030),y=428+Math.sin(x/68)*8+R(15);
    if(i%4)ellipse(x,y,3+R(4),2,pick(["#94736b","#b47f69","#ffe6bd"]));
    else tuft(x,y,7,grass);
  }
  g=oldG;seed=oldSeed;
  return layer;
}
const goldPort="#ffce60";
function drawCrab(){
  const b=crab, line=b.turn%2, charge=b.warn>0?1-b.warn/.9:0;
  const slam=b.turn>0?Math.max(0,(b.wait-.54)/.24):0;
  crabCue(b);
  g.save();g.translate(b.x,b.y);
  if(b.warn>0 || slam>0){
    g.save();
    // Levar o herói ao cais interrompe a preparação. Preserve a borda segura.
    g.beginPath();g.rect(770-b.x,-540,350,1080);g.clip();
    const strip=b.warn>0?line:!line, y=b.ty-b.y;
    g.beginPath();
    if(strip)g.rect(-168,y-22,336,44);
    else g.arc(0,0,71,0,Math.PI*2);
    if(slam){
      g.globalAlpha=slam;
      g.strokeStyle="#fffad4";g.lineWidth=4;g.stroke();
      g.fillStyle="#a2ffff77";g.fill();
    }else{
      g.fillStyle=charge>.76?"#bf203d9a":"#d52f4266";g.fill();
      g.strokeStyle="#8c2441";g.lineWidth=3;g.stroke();
      g.strokeStyle=cream;g.lineWidth=1.6;g.stroke();
      g.strokeStyle=goldPort;g.lineWidth=3;
      g.beginPath();
      if(strip){
        for(let d of [-1,1]){
          g.moveTo(168*d,y-19);g.lineTo(d*(168-168*charge),y-19);
          g.moveTo(168*d,y+19);g.lineTo(d*(168-168*charge),y+19);
          for(let v of [-1,1]){
            g.save();g.translate(105*d,y+v*12);g.scale(1,v);
            shape("M-7 -5L0 1L7 -5L0 6Z",cream);g.restore();
          }
        }
      }else g.arc(0,0,67,-Math.PI/2,(2*charge-.5)*Math.PI);
      g.stroke();
    }
    g.restore();
  }
  ellipse(0,1,44+slam*6,9,shade);
  ellipse(0,0,29,6,"#65314455");
  g.save();
  g.translate(b.flash>0?Math.sign(b.x-p.x)*b.flash*26:0,Math.sin(t*6)*1.2+3*charge);
  g.scale(1+slam*.08,1-slam*.17);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    for(let i=2;i>=0;i--){
      const step=Math.sin(t*11+i*2.2+d)*(1-charge);
      g.save();g.translate(i*4,-i*5-2*Math.max(0,step));
      g.rotate(step*.085);
      shape("M13 -9L32 -12L38 3L28 -4L14 0Z","#ba4341",ink,1.4);
      shape("M24 -9L31 -11L34 -5L30 -8Z","#ffb544");g.restore();
    }
    g.translate(18,-10);
    g.rotate((line?.53:-.38)*charge+slam*.45+Math.sin(t*4+d)*.05);
    shape("M-1 0Q47 9 26 -33L20 -18L9 -30Q1 -18 12 -9Z",fade(0,-27,0,27,"#ffae40","#c13242"),ink,2);
    shape("M11 -12L21 -9L26 -18Q29 -1 11 -7Z","#ffcf63");
    ellipse(26,-19,1.4,3,cream,-.3);
    g.restore();
  }
  ellipse(0,-17,26,19,ink);
  ellipse(0,-17,24,17,b.flash>0?"#fff9e3":fade(0,-34,0,34,"#ffab32","#aa233f"));
  shape("M-21 -13Q0 -1 21 -13Q0 9 -21 -13Z","#ffd27d");
  shape("M-14 -32L-18 -47L-7 -40L0 -51L7 -40L18 -47L14 -32Z",fade(0,-47,0,16,cream,"#ffac20"),ink,1.6);
  box(-13,-36,26,2,ink);
  shape("M0 -44L5 -37L0 -31L-5 -37Z","#139d98",ink);
  ellipse(-1,-39,1,1.5,cream);
  for(let d of [-1,1]){
    ellipse(10*d,-20,5,7,ink,d*charge*.35);
    ellipse(10*d+Math.sign(p.x-b.x)*1.2,-21,2.2,3.6,charge>.75?goldPort:cream);
    ellipse(18*d,-16,2,1.1,"#ffe09f");
  }
  g.restore();
  tag(0,-79,b.warn>0?(line?"Saia da faixa!":"Afaste-se!"):"Casco-Rei",cream);
  box(-35,-76,70,5,ink);box(-34,-75,68*b.hp/b.life,3,"#ff614d");
  g.restore();
}
function drawHarbor(){
  portCanvas??=paintPort();
  const X=clamp(p.x-vw*.5,0,1120-vw),Y=clamp(p.y-vh*.62,0,540-vh);
  g.save();g.translate(-X,-Y);g.drawImage(portCanvas,0,0,1120,540);
  for(let i=0;i<83;i++)ellipse((i*89+t*9)%1120,470+i%13*5,5+Math.sin(i+t)*4,.7,"#e0ffffa8");
  drawShore58();
  drawBeacon58();
  drawDock(true);
  if(p.pennant===2)blueFlag(769,380,true);
  tag(64,319,"← Barca",cream);
  for(const [i,l] of lamps.entries()){
    const on=p.lamps&(1<<i);
    box(l.x-2,l.y-38,4,40,wood);
    if(on)glow(l.x,l.y-35,30+Math.sin(t*4),"#fff99c");
    ellipse(l.x,l.y-35,8,11,ink);ellipse(l.x,l.y-35,6,9,on?"#fff995":"#527387");
    box(l.x-8,l.y-45,16,3,wood);
    if(!on&&p.tide===1)tag(l.x,l.y-49,"◆",goldPort);
  }
  for(const a of ports){
    hero(a.x,a.y,a.c,a.h,a.walk,false);
    portGesture58(a);
    tag(a.x,a.y-42,a.name+(a.id==="ines" && [0,2].includes(p.tide)?" ◆":""),cream);
  }
  if(crabActive())drawCrab();
  if(p.party)hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
  for(const f of fx){
    g.beginPath();g.arc(f.x,f.y,f.r*(1-f.life*2.7),t*10,t*10+(f.m?6.29:4.8));
    g.strokeStyle=f.m?"#64fbff":"#fff9c7";g.lineWidth=3;g.stroke();
  }
  if(dark()>.05){
    g.fillStyle="rgba(28,31,80,"+dark()*.42+")";g.fillRect(X,Y,vw,vh);
    for(const l of lamps)glow(l.x,l.y-35,36,"#ffd07966");
  }
  g.restore();
}
