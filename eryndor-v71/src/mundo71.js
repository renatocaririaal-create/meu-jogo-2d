// Ramal do tronco. Pintura única, sem consumir a semente de geração do bosque.
{
  g.save();
  for(let i=0;i<43;i++){
    const u=i/42,x=1094+60*u,y=327-42*u-8*Math.sin(Math.PI*u);
    ellipse(x,y,10+u*5,5+u*4,"#e7c57731",-.47);
    if(i%3===0)ellipse(x+6,y+6,3,1.3,i%2?"#fff4a7":"#9f7549",-.32);
  }
  g.translate(1154,285);
  ellipse(4,0,34,18,"#54713673");
  ellipse(2,1,29,15,"#b1b85095");
  for(let i=0;i<22;i++){
    const a=i*2.4,x=Math.cos(a)*32,y=Math.sin(a)*17;
    if(x<0&&y>1)continue;
    ellipse(x,y,5,2,"#375d44",a);
    ellipse(x,y-2,4,1.5,i%2?"#f8cc65":"#bbdc6a",a);
  }
  ellipse(6,0,23,6,"#17373788");
  shape("M-9 -14L18 -21Q28 -15 24 -4L-5 2Z","#633b32",ink,1.6);
  shape("M2 -10L20 -15M3 -6L14 -8L19 -11M4 -2L22 -6",null,"#c88244",1.8);
  shape("M-8 -14L3 -20L8 -19L18 -23L24 -19L21 -16L13 -16L10 -12L4 -14L-4 -9Z","#5e933c","#365132");
  shape("M-4 -15L3 -19L8 -18L17 -21",null,"#d5e76b",2);
  ellipse(-5,-7,10,10,ink);
  ellipse(-5,-7,8.5,9,"#eda862");
  ellipse(-5,-7,6.5,7,"#804827");
  ellipse(-5,-6,5.6,6,"#221d29");
  for(const [x,y] of [[14,-22],[20,-19]]){
    box(x,y-4,2,5,cream);
    ellipse(x+1,y-4,4,2.6,"#ae3926");
    ellipse(x,y-5,1.6,.8,cream);
  }
  g.restore();
  // Pistas em baixo relevo, afastadas da linha central das lutas.
  for(const x of [718,854,994,1052]){
    g.save();g.translate(x,path(x)+18);
    shape("M-9 0L-2 -5L7 -4L10 1L5 5L-6 4Z","#735439","#f7d996");
    shape("M-6 0L0 -3V-1H6V1H0V3Z","#ffe9ac");
    g.restore();
  }
  for(let i=0;i<6;i++){
    g.save();g.translate(1097+8*i,324-6*i-6*Math.sin(i*.55)+(i%2?3:-2));g.rotate(.83);
    ellipse(0,0,2.3,1.9,"#6a4630");
    for(const j of [-1,0,1])ellipse(2.2*j,-3.5+Math.abs(j),.85,1.15,"#6a4630");
    g.restore();
  }
}
function drawHollow71(X,Y){
  if(p.q<3||X+vw<680||Y>405||Y+vh<248)return;
  g.save();
  if(!p.semente71&&X+vw>1125){
    // A semente se ergue acima da dupla na aproximação.
    const lift=clamp((64-Math.hypot(p.x-1154,p.y-285))/40,0,1);
    g.translate(1149+18*lift,279-39*lift);
    const wave=p.lightMode||stillWater64.matches?0:Math.sin(3*t);
    glow(0,0,18+wave*2,"#ffdc56bc");
    shape("M0 4Q-8 2 1 -6Q7 2 0 4Z","#ffb629","#5d332a");
    ellipse(-1,-1,1,2,"#fffbd1",.5);
    shape("M0 -5Q2 -12 9 -10Q7 -4 0 -5Z","#bafa6a",ink);
    g.translate(-5,-16+wave);
    shape("M0 -5L1 -1L5 0L1 1L0 5L-1 1L-5 0L-1 -1Z","#fffbd1");
  }else if(p.semente71===1){
    // O primeiro sinal aponta ao sudoeste, até a estrada.
    glow(1125,306,14,"#ffe35988");
    shape("M1121 300L1118 310L1129 309",null,ink,5);
    shape("M1121 300L1118 310L1129 309",null,cream,2.5);
    for(const x of [718,854,994,1052]){
      if(x<X-20||x>X+vw+20)continue;
      const y=path(x)+18;
      glow(x,y,15,"#ffe35988");
      shape("M"+(x+4)+" "+(y-4)+"l-7 4 7 4",null,ink,5);
      shape("M"+(x+4)+" "+(y-4)+"l-7 4 7 4",null,cream,2.5);
    }
  }
  g.restore();
}
