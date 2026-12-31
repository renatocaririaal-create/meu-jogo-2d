// A margem bloqueia X, o guarda-corpo bloqueia Y. Só descontamos o tempo
// efetivamente bloqueado em cada eixo, mesmo se a esquiva cruzar duas quinas.
function movePass61(dx,dy){
  const left=842,right=946,top=474,bottom=544;
  let x=clamp(p.x,75,1325),y=clamp(p.y,161,856);
  if(x>left&&x<right&&(y<top||y>bottom)){
    // Coordenada antiga dentro da água. Corrigir para a borda mais próxima.
    const gap=Math.min(x-left,right-x,Math.abs(y-top),Math.abs(y-bottom));
    if(gap===x-left)x=left;
    else if(gap===right-x)x=right;
    else y=clamp(y,top,bottom);
  }
  p.x=clamp(x+dx,75,1325);
  p.y=clamp(y+dy,161,856);
  let remaining=1;
  if(x<=left||x>=right){
    const edge=x<=left?left:right;
    if(x<=left?p.x<=left:p.x>=right)return;
    const arrival=(edge-x)/dx;
    const height=y+arrival*dy;
    // Ao chegar antes da abertura, deslizar até a quina, sem ganhar distância.
    p.x=edge;
    if(height<top&&dy<=0||height>bottom&&dy>=0)return;
    y=clamp(height,top,bottom);
    remaining-=arrival+(dy?(y-height)/dy:0);
    if(remaining<=0)return;
    x=edge;
    p.x=clamp(x+remaining*dx,75,1325);
  }
  const onDeck=dx?Math.min(remaining,((dx>0?right:left)-x)/dx):remaining;
  p.y=clamp(clamp(y+onDeck*dy,top,bottom)+(remaining-onDeck)*dy,161,856);
}

// Faixa transparente independente do mapa, reutilizada ao voltar da gruta.
let banks61;
function paintPass61(){
  const canvas=document.createElement("canvas"),prior=g;
  canvas.width=900;canvas.height=1500;
  g=canvas.getContext("2d");
  try{
    g.scale(2,2);g.translate(-760,-134);
    for(let i=0;i<29;i++){
      const y=200+i*23+6*Math.sin(i*3.7);
      if(y>450&&y<567)continue;
      g.save();g.translate(839-8*Math.cos(i*1.8),y);
      ellipse(0,0,15,5,"#16444268");
      for(let j=-2;j<=2;j++){
        const h=13+6*Math.sin(j+i);
        shape(`M0 1Q${j*3} -11 ${j*7} ${-h}Q${j*4} -4 2 1`,j%2?"#186558":"#81c451");
        if(j===1||j===-2)ellipse(j*7,-h,1.6,4,"#cc7937",j*.2);
      }
      g.restore();
      g.save();g.translate(948+7*Math.sin(i*1.4),y);g.scale(1+.27*Math.cos(i),.7+.3*Math.sin(i));
      shape("M-12 -4L-4 -14L9 -12L16 1L4 7L-13 4Z","#4e4455","#373142");
      shape("M-12 -4L-4 -14L9 -12L4 -4Z","#948598");
      shape("M4 -4L9 -12L16 1L4 7Z","#675467");
      if(i%3===1)shape("M-8 -7L-2 -5L-4 1L3 3",null,"#ffb869",2);
      g.restore();
    }
    // Cesto, vara e linha junto à pesca.
    ellipse(806,372,18,5,shade);
    shape("M794 357H817L814 372H797Z","#ad6031",ink);
    ellipse(805,357,12,4,"#492936");
    for(const y of [361,365,369])box(797,y,17,1.5,"#efb458");
    shape("M808 365Q846 319 868 338",null,"#663423",3);
    shape("M808 364Q846 318 868 337",null,"#ffc985");
    shape("M868 337L875 375",null,"#fffadd");
    // Tábuas sobre as antigas cercas, com rebites e amarras.
    box(830,462,136,89,"#4c2930");
    box(847,551,94,14,"#14375566");
    for(let i=0;i<17;i++){
      const x=830+i*8;
      box(x,466,7.4,79,["#bc6f40","#ca8343","#e59a53","#d88747"][i%4]);
      box(x+1,478+i*11%28,1,21,"#ffe79d85");
      for(const y of [479,539])ellipse(x+4,y,1.2,1.2,"#4f3540");
    }
    // Sombra das longarinas, espuma a jusante e amarras fora da faixa de passagem.
    for(const x of [854,932]){
      shape(`M${x-7} 558q6 10 14 0m-12 6q5 6 10 0`,null,"#b2ece1",1.5);
    }
    for(const y of [470,562]){
      box(830,y-10,136,8,"#522d34");
      for(let x=832;x<964;x+=44)
        shape(`M${x} ${y-13}q22 9 44 0`,null,"#ffd48a",1.6);
      box(830,y-6,136,4,"#edac5d");
      for(let x=832;x<=964;x+=44){
        box(x-4,y-17,9,21,"#563542");box(x-3,y-14,5,16,"#a75636");
        ellipse(x,y-17,4.5,2.4,"#ffc970");
        for(let j=0;j<3;j++)box(x-5,y-11+3*j,11,2,"#e6b069");
      }
    }
    // Os dormentes seguem a curva da estrada original.
    for(let j=0;j<=14;j++){
      const u=j/14;
      g.save();g.translate(1119-166*u+108*u*u,267+234*u);
      g.rotate(Math.atan((166-216*u)/234));
      box(-13,-2,26,5,"#7d503b");box(-13,-2,26,1,"#dd995a");
      g.restore();
    }
    for(const x of [-8,8]){
      g.save();g.translate(x,0);
      shape("M1119 267Q1036 384 1061 501",null,"#443743",4);
      shape("M1119 267Q1036 384 1061 501",null,"#c4bfb5",1.5);g.restore();
    }
    g.save();g.translate(1125,279);
    shape("M-57 -2L-50 -32L-21 -58L15 -62L49 -38L59 -7L29 3L24 -9H-21L-29 3Z","#51495b",ink,2);
    shape("M-50 -32L-21 -58L15 -62L-5 -32L-29 -23Z","#847d91");
    shape("M15 -62L49 -38L24 -27L-5 -32Z","#696277");
    shape("M-21 -8V-32H21V-8Z","#211d32");
    for(const d of [-1,1]){
      box(d*21-4,-32,8,34,"#743f30");box(d*21-4,-32,2,34,"#ef9c48");
      shape(`M${d*36} -4l-6 -11 5 -10 6 12Z`,"#7ce3db","#1f485b");
    }
    box(-29,-34,58,7,"#bb6a32");box(-29,-34,58,2,"#ffbd61");
    g.restore();
    return canvas;
  }finally{g=prior}
}
function drawPass61(){
  if(!banks61)banks61=paintPass61();
  g.drawImage(banks61,760,134,450,750);
  g.save();
  const bob=Math.sin(t*3);
  ellipse(875,375,8+bob,2,"#cfedf884");
  ellipse(875,372+bob,2.6,4,"#ff663a");
  ellipse(875,371+bob,2.6,2,"#fff3bf");
  g.translate(997,426);
  const state=p.bell61||0,ready=state===1,ring=state===2;
  ellipse(0,0,28,6,shade);
  for(const d of [-1,1]){
    box(d*22-4,-79,8,80,"#472939");box(d*22-3,-79,4,77,"#a66034");
    box(d*22-5,-8,10,8,"#505064");
    box(d*22-5,-72,10,4,state>=2?"#60e8d5":"#e7a150");
  }
  box(-31,-83,62,9,"#563141");box(-31,-83,62,3,"#f3b15c");
  if(state===3){
    // Selo legível pela forma mesmo sob a iluminação noturna.
    ellipse(0,-79,10,10,"#184644");
    shape("M-6 -79l4 4 8 -9",null,"#9cffee",3);
  }
  g.translate(0,-74);
  if(ready){
    glow(0,12,44+6*bob,"#ffdf54ee");
    shape("M-8 -25L0 -18L8 -25",null,ink,6);
    shape("M-8 -25L0 -18L8 -25",null,"#fff299",3);
  }
  if(ring)for(const d of [-1,1]){
    g.save();g.scale(d,1);g.translate((t*12)%10,0);
    shape("M28 2Q38 12 28 23",null,"#acfff5",2);g.restore();
  }
  g.rotate(ring ? .36*Math.sin(7*t) : ready ? .11*bob : 0);
  shape("M-15 24C-5 16 -15 3 0 1C15 3 5 16 15 24Z",fade(-11,0,23,0,"#ffc251","#9e4c27"),ink,2);
  shape("M-7 17Q-6 6 -2 6",null,"#fff2a5",2);
  ellipse(0,24,15,3,"#602e29");
  ellipse(ring?4*Math.sin(7*t-1):0,26,3,4,"#ffbf50");
  box(-15,20,30,3,state>=2?"#9cffee":"#ffdb7b");
  g.restore();
}
