// Contornos comuns ao retrato, ao mapa e à animação de ataque.
function forgeSword(level,len,thrust=false){
  g.save();
  g.scale(len/26,thrust?1.16:1);
  const edge=["#96c4df","#37e6ec","#ffc440"][level];
  const bevel=["#415683","#176496","#b44823"][level];
  const body=[
    "M3 -2L20 -2.5L26 0L20 2.5L3 2Z",
    "M3 -2Q17 -1 26 -5Q23 3 4 3Z",
    "M3 -3L8 -4L10 -2L19 -3L26 0L19 3L10 2L8 4L3 3Z"
  ][level];
  if(level)glow(15,-1,15,level===1?"#30ffff78":"#ff981699");
  shape(body,fade(7,-3,0,6,"#ffffeb",edge),ink,1.05);
  shape(level===1?"M4 0Q19 0 25 -4Q21 2 4 2Z":"M4 0H25L19 2L4 1.4Z",bevel);
  shape(level===1?"M5 -1Q19 -1 25 -4":"M5 -1L20 -1.5L25 0",null,"#ffffff",.7);
  if(level===2)for(let r=10;r<21;r+=4)shape("M"+r+" -1.2l2 1.2 -2 1.2 -1 -1.2Z","#fff39a");
  shape("M-6 -1.3H4V1.3H-6Z","#714033",ink,.9);
  shape(level===2?"M0 0L6 -8L5 -3L9 -4L5 0L9 4L5 3L6 8Z":"M2 -6L5 -4L4 0L5 4L2 6L1 0Z","#ffd36b",ink,.8);
  ellipse(3,0,1.7,1.7,ink);ellipse(3,0,1.1,1.1,level===2?"#fb6042":edge);
  g.restore();
}
function forgeArmor(n){
  if(!n)return;
  if(n===1){
    shape("M-6 -16L6 -8M6 -16L-6 -8",null,"#533040",3);
    shape("M-6 -16L6 -8M6 -16L-6 -8",null,"#dd9058",1.7);
    for(const d of [-1,1])ellipse(d*4,-9,1,1,cream);
  }else{
    shape("M-7 -16L0 -13L7 -16L6 -9L0 -6L-6 -9Z",fade(-6,-14,11,6,"#e6fbff","#37557b"),ink,.8);
    shape("M-6 -12L0 -9L6 -12M0 -14V-8",null,"#bffaff",1);
    shape("M0 -15L2 -12L0 -9L-2 -12Z","#56ebf0",ink,.6);
  }
  shape("M-6 -8L0 -7L6 -8V-6L0 -5L-6 -6Z","#56343b",ink,.6);
  box(-1.6,-8,3.2,2.7,"#ffc966");
}
function forgeShoulder(n){
  shape("M4 -14Q7 -20 11 -14L10 -11L5 -12Z",fade(6,-17,2,6,n===2?"#faffff":"#ffb571",n===2?"#41618b":"#7b3930"),ink,.8);
  shape("M5 -13L10 -12",null,"#ffe88c",.9);
  if(n===2)shape("M6 -11L10 -10L9 -8L6 -9Z","#7799ae",ink,.6);
}
function forgePreview(){
  const canvas=$("outfit");
  if(!canvas)return;
  portrait(canvas,p.profile);
}
// Borboletas pousam perto dos canteiros e fogem quando o herói passa.
const gardenWings=[[236,365],[389,388],[497,312],[194,274],[560,359],[338,258],[715,389],[841,292]].map(([x,y],i)=>({x,y,i,alert:0}));
function drawGarden(X,Y,dt){
  if(X<235&&X+vw>172&&Y<200&&Y+vh>116)forgeStack66();
  if(p.time<6||p.time>=19)return;
  g.save();
  for(const b of gardenWings){
    if(b.x<X-75||b.x>X+vw+75||b.y<Y-80||b.y>Y+vh+80)continue;
    if(!paused())b.alert=clamp(b.alert+dt*(dist(p,b)<48?2.6:-.46),0,1);
    const a=t*1.3+b.i*7.3,flight=b.alert,side=b.i%2?1:-1;
    const x=b.x+Math.sin(a)*12+side*flight*32,y=b.y+7*Math.sin(2*a)-flight*25;
    ellipse(x,y+3+flight*17,2.6,1,"#27234044");
    g.save();g.translate(x,y-4);g.rotate(Math.cos(a)*.65);
    const flap=.26+.74*Math.abs(Math.sin(t*14+b.i));
    for(const d of [-1,1]){
      g.save();g.scale(flap*d,1);
      shape("M0 0Q5 -6 4 -1L2 1Q3 5 0 2Z",side>0?"#ffbd45":"#9ffafa","#453452",.55);
      ellipse(2.8,-1.6,.8,.6,cream);g.restore();
    }
    g.restore();
  }
  g.restore();
}
// Reaproveita a boca da chaminé do telhado. Evita cobrir a porta e o letreiro.
function forgeStack66(){
  g.save();g.translate(193,165);
  const hot=p.time>=7&&p.time<19;
  box(-9,-1,18,4,ink);
  box(-7,0,14,2,hot?"#ffb254":"#9c7f67");
  if(hot){
    for(let j=0;j<7;j++){
      const u=(t*.22+j/7)%1;
      const x=u*(15+Math.sin(t*1.7+u*6)*8);
      g.globalAlpha=.55*(1-u);
      ellipse(x,-3-u*46,4+u*10,3+u*7,"#fff3cf");
      ellipse(x-2,-6-u*46,2+u*6,3+u*5,"#edf7ff");
    }
    g.globalAlpha=1;
    for(let k=0;k<4;k++){
      const u=(t*.86+k/4)%1;
      ellipse(Math.sin(t*2+k)*5+4*u,-2-u*20,1-u*.8,1.8-u,"#ffb740");
    }
  }
  g.restore();
}
