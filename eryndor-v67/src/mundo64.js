// Três lentes da antiga rota do cristal. A pausa separa os grupos de três.
const stillWater64=matchMedia("(prefers-reduced-motion: reduce)");
function lampPhase64(index,clock){
  const elapsed=clock%5-[1,0,2][index];
  return elapsed<0||elapsed>.96?0:Math.min(1,elapsed/.15,(.96-elapsed)/.22);
}
function signalLamp64(index,x,y){
  const power=p.signal64===3 ? .84 : lampPhase64(index,t);
  g.save();g.translate(x,y);
  ellipse(0,0,4,4,"#291f3a");
  ellipse(0,0,3.25,3.25,"#ca975a");
  ellipse(0,0,2.55,2.55,"#68404b");
  if(power>0){
    g.globalAlpha=power;
    glow(0,0,16,"#ffbe49","#ffaf4200");
    shape("M-7 0L-1 -1L0 -8L1 -1L7 0L1 1L0 8L-1 1Z","#ffe496");
    ellipse(0,0,3,3,"#fffce9");
  }
  g.restore();
  return power;
}
function drawMine64(){
  if(clamp(p.x-vw*.46,0,950-vw)+vw<552||p.x-vw*.46>695)return;
  g.save();g.translate(610,171);
  ellipse(0,0,44,6,"#101325aa");
  // Veio de quartzo junto ao arco da arena.
  shape("M-26 1L-19 -4L0 -8L23 -4L39 0L26 3L8 6L-20 4Z","#393857","#202031");
  for(let i=0;i<3;i++){
    const x=(i-1)*24,y=i===1?-38:-24;
    g.save();g.translate(x,0);
    const light=["#5ddeec","#edd4ff","#c88bff"][i];
    shape("M-9 -5L-10 "+y+"L0 "+(y-13)+"L10 "+y+"L8 -4L0 1Z",fade(0,y-12,0,-y+12,light,"#504377"),"#171a39",1.5);
    shape("M0 0L0 "+(y+5)+"L10 "+y+"L8 -4Z","#362b6b99");
    shape("M-10 "+y+"L0 "+(y-13)+"L0 "+(y+5)+"Z","#ffffffe0");
    shape("M-10 "+y+"L-7 "+(y+2)+"L-5 -6L-9 -5Z","#c4faff84");
    shape("M-8 -10L0 -6L8 -10V-7L0 -3L-8 -7Z","#f9b977","#55364d",.7);
    // O reflexo na base mantém o sinal visível sob as notificações.
    const power=signalLamp64(i,0,y+6);
    if(power){
      g.globalAlpha=power;
      shape("M-8 -10L0 -6L8 -10V-7L0 -3L-8 -7Z","#fff6cc");
      shape("M-7 -12L-1 "+(y+9)+"L5 -11L0 -8Z","#ffe07a94");
      if(!p.lightMode)glow(0,-4,14,"#ffe1739a","#ffbd3600");
    }
    g.restore();
  }
  for(const [x,y,r] of [[-37,0,6],[-29,3,3],[-11,3,5],[17,3,4],[37,-2,5]]){
    ellipse(x,y,r,r*.55,"#262442");
    ellipse(x,y-1.5,r*.7,r*.33,"#555177");
  }
  g.restore();
}
// O barco fica no horizonte. Ajuste por largura fixa da tela, sem seguir o herói.
function boatScale64(width){
  return Math.max(.64,Math.min(1,(width-210)/74));
}
function drawShore64(){
  if(p.x-vw/2>298)return;
  const wave=p.lightMode||stillWater64.matches?0:Math.sin(t*1.9);
  const scale=boatScale64(vw);
  g.save();g.translate(Math.min(216+34*scale,vw-34*scale),226+8*(1-scale)+wave);g.scale(scale,scale);
  ellipse(0,0,32,2.1,"#24446799");
  shape("M-32 -8Q-10 -5 31 -8L24 0H-22Z","#683a41","#392c48",1.3);
  shape("M-28 -5Q0 -2 28 -5L26 -3Q0 -1 -25 -3Z","#ffb56a");
  shape("M-20 -7V-12H-5V-7Z","#35253f");
  box(-18,-11,4,2,"#f5c776");box(-12,-11,4,2,"#f5c776");
  box(-1,-37,1.6,30,"#442c46");
  shape("M2 -34Q12 -19 22 -12L2 -10Z","#fed99c","#643552",1);
  shape("M4 -31Q10 -20 18 -13L13 -13Z","#e48b66");
  shape("M-3 -32Q-8 -18 -19 -15L-3 -13Z","#be5561","#592e4a",1);
  // A bandeira sobe ao concluir a resposta. As duas pontas repetem as cores do farol.
  if(p.signal64===3){
    box(-1,-43,1.6,7,"#442c46");
    shape("M0 -43Q-7 -44 -16 -39L-10 -38L-14 -34L0 -36Z","#fce3ae","#563242",.8);
    shape("M-4 -42L-8 -41L-7 -35L-3 -36Z","#be5561");
  }else shape("M0 -37L-11 -35L0 -32Z","#de6a4d","#563242",.7);
  for(let i=0;i<3;i++){
    const x=(i-1)*23,y=i===1?-22:-15;
    box(x-1,y,1.5,-y-7,"#34203c");
    const power=signalLamp64(i,x,y);
    if(!p.lightMode&&power){
      g.globalAlpha=power*.8;
      for(let j=0;j<4;j++)ellipse(x+Math.sin(j+wave)*2,3+j*3,5-j,.8,"#ffe3a3");
      g.globalAlpha=1;
    }
  }
  ellipse(0,1,24,.55,"#f5fcf6");
  g.restore();
}
