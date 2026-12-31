// A corredeira estreita a corrente antes da ponte. A pesca fica na água calma, ao sul.
const shoals63=[[201,-23,10],[204,-11,6],[213,-18,5],[224,18,9],[219,28,6],[236,10,5],[269,-24,8],[273,-14,4],[478,21,7]];
let bank63;
function makeBank63(){
  const canvas=document.createElement("canvas");
  canvas.width=540;canvas.height=660;
  const previous=g;
  try{
    g=canvas.getContext("2d");
    g.scale(2,2);g.translate(-510,-175);
    for(const [y,off,r] of shoals63){
      g.save();
      g.translate(river(y)+off,y);
      g.scale(r/10,r/10);
      ellipse(1,3,13,6,"#1038568c");
      shape("M-10 1L-8 -4L-2 -7L6 -6L10 0L6 4L-3 5Z","#36545c","#244650",.7);
      shape("M-9 0L-7 -4L-2 -7L6 -6L8 -3L0 -2L-3 2Z","#879889");
      shape("M-7 -4L-2 -7L6 -6L0 -5Z","#fff2b4");
      shape("M-9 -3Q-5 -9 6 -7M-11 0Q-10 5 -5 6M9 -2Q13 2 9 6",null,"#baffed",1.2);
      g.restore();
    }
    // Touceiras de taboa em remansos, sem bloquear as duas bocas da ponte.
    for(const [y,d] of [[232,-1],[258,1],[295,-1],[396,1],[464,-1],[490,1]]){
      const x=river(y)+34*d;
      ellipse(x,y,10,3,"#11485c8a");
      for(let j=-2;j<=2;j++){
        g.save();g.translate(x+j*2,y+Math.sin(j)*2);
        g.rotate(j*.32);
        shape("M-1 1Q-3 -8 0 -14Q0 -6 1 0Z",j%2?"#6ca554":"#357553","#215944",.5);
        if(j===0||j===1){
          const top=j?-12:-18;
          line(0,0,0,top,.9,"#dfda76");
          ellipse(0,top,1.4,3.8,"#883828");
          ellipse(-.3,top-1,.7,2.4,"#f2ac48");
        }
        g.restore();
      }
    }
    // Linhas de rodagem da vila terminam nas tábuas gastas.
    for(const d of [-1,1]){
      const y=342+d*12;
      g.strokeStyle=fade(511,0,60,0,"#94441b00","#87411969");
      g.lineWidth=2;
      g.beginPath();g.moveTo(511,y+19);g.quadraticCurveTo(548,y+7,568,y);g.stroke();
      box(568,y-3,108,5,"#76392942");
      box(568,y-3,108,1,"#ffe29c70");
    }
    box(568,319,108,8,fade(0,319,0,8,"#4f262995","#572b2800"));
    box(578,373,79,9,fade(0,373,0,9,"#113c5788","#10395500"));
    // Pegadas alternadas curvam para o caminho real, sem sugerir outra saída.
    for(let j=0;j<8;j++){
      const x=681+j*10,y=path(x)+(j%2?7:13);
      g.save();g.translate(x,y);g.rotate(-.33);
      g.globalAlpha=.82-.065*j;
      ellipse(0,0,2.1,2.5,"#7c472f");
      for(let k=-1;k<=1;k++)ellipse(k===0?3.7:2.5,k*2.2,1.1,.9,"#7c472f");
      g.restore();
    }
  }finally{g=previous}
  return canvas;
}
function drawCrossing63(){
  if(Math.abs(p.x-645)>vw/2+136||Math.abs(p.y-340)>vh*.65+165)return;
  if(!bank63)bank63=makeBank63();
  g.drawImage(bank63,510,175,270,330);
  if(p.lightMode)return;
  g.save();
  g.strokeStyle="#e0ffff";g.lineWidth=.95;
  for(const [y,off,r] of shoals63){
    const u=(t*1.2+y*.33)%1;
    g.globalAlpha=.8*(1-u);
    g.beginPath();
    g.ellipse(river(y)+off,y+r*.63+u*11,r*(.7+u),1+u*2,0,.25,2.9);
    g.stroke();
  }
  g.restore();
}
