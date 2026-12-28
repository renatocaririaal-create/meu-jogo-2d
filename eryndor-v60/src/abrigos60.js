// O corredor antigo continua inteiro. Os limites novos consideram o centro dos pés.
function shelterMove60(dx,dy){
  const ice=p.vale.zone===2,cx=ice?350:510;
  const span=y=>y>=253&&y<=435?Infinity:
    ice?Math.min(81,45+(y-124)*.85):Math.sqrt(Math.max(0,1-((y-435)/96)**2))*106;
  const x=clamp(p.x+dx,60,850),y=clamp(p.y+dy,ice?124:253,ice?435:524);
  const side=span(p.y);
  p.x=clamp(x,cx-side,cx+side);
  if(Math.abs(p.x-cx)<=span(y))p.y=y;
}
function paintShelter60(ice){
  g.save();
  if(ice){
    g.translate(350,253);
    // Galeria de cristal. A abóbada recorta a fileira de pontas do salão.
    const rock="M-114 -8L-114 -101L-62 -164H62L114 -101V-8Z";
    shape(rock,"#172e50",ink,4);
    shape("M-106 -10V-101L-58 -153H58L106 -101V-10","#417699","#86d3ed",2);
    shape("M-93 -11V-89L-51 -137H51L93 -89V-11",fade(0,-136,0,12,"#213d62","#365669"),"#12314a",3);
    for(const d of [-1,1]){
      g.save();g.scale(d,1);
      shape("M99 -6V-96L56 -145H0",null,"#b9f6fa",1.5);
      shape("M85 -9V-83L47 -130H0",null,"#5e9cb8",1.3);
      for(let i=0;i<5;i++)box(94,-18-i*17,11,2,"#25507a");
      for(let j=0;j<3;j++){
        g.save();g.translate(106-j*19,-85-j*20);g.scale(.8,1+j*.13);
        shape("M-16 -10L-4 -58L10 -22L22 -37L19 -5L2 6Z","#3577a0",ink,2);
        shape("M-16 -10L-4 -58L-1 -9L2 6Z","#8ceaf4");
        shape("M-4 -58L10 -22L-1 -9Z","#50b4dd");
        shape("M10 -22L22 -37L14 -17Z","#c3ffff");
        g.restore();
      }
      shape("M79 -73L55 -42L39 -41L34 -33M55 -42L66 -26L56 -16",null,"#88dfff66",1.4);
      g.restore();
    }
    for(let j=0;j<4;j++){
      const w=95-4*j;
      box(-w,-24+j*7,w*2,6,"#487085");box(-w,-24+j*7,w*2,1,"#94c3cf");
    }
    glow(0,-117,75,"#5dcbe457");
    g.translate(0,-103);
    for(let i=0;i<6;i++){
      g.rotate(Math.PI/3);
      shape("M0 0V44M-10 24L0 34L10 24M-10 15L0 25L10 15",null,"#a2feff73",2);
    }
  }else{
    // Balcão solar. As aduelas descem sobre o abismo.
    g.translate(510,435);
    shape("M-128 0A128 120 0 0 0 128 0",ink);
    for(let i=0;i<16;i++){
      const a=i*Math.PI/16,b=a+Math.PI/16;
      g.beginPath();g.moveTo(0,0);g.ellipse(0,0,125,111,0,a,b);g.closePath();
      g.fillStyle=i%2?"#94503d":"#ad603e";g.fill();g.strokeStyle="#462635";g.lineWidth=2;g.stroke();
    }
    shape("M-126 0A126 112 0 0 0 126 0",null,"#f1b765",2);
    shape("M-116 0A116 101 0 0 0 116 0",fade(0,0,0,107,"#643641","#47283e"),"#321e30",3);
    for(let i=0;i<13;i++){
      g.save();g.scale(1,.85);g.rotate((i+.5)*Math.PI/13);
      shape("M55 0L87 -7L109 0L87 7Z",i%2?"#b96c3f":"#96503f","#cf864a");
      shape("M55 0L87 0L87 -7Z","#edaf5d");
      g.restore();
    }
    shape("M-79 0A79 65 0 0 0 79 0M-75 0A75 61 0 0 0 75 0",null,"#f3af59",1.3);
    for(const x of [-111,111]){
      ellipse(x,2,18,8,ink);box(x-12,-30,24,31,"#80413b");
      box(x-10,-30,6,30,"#b76b42");
      for(const y of [-33,-26,-5])box(x-15,y,30,4,"#ffbf66");
      ellipse(x,-33,16,5,"#422139");glow(x,-42,30,"#ff9438a0");
      g.save();g.translate(x,-34);
      shape("M-5 0Q-14 -7 -2 -24Q-4 -16 5 -13Q12 0 -5 0","#ff913f");
      shape("M-3 0L0 -11L4 -2Z","#fff8b0");
      g.restore();
    }
    g.translate(0,71);
  }
  ellipse(0,0,24,11,ink);
  ellipse(0,-3,23,10,ice?"#70c7db":"#e19b4c");
  ellipse(0,-4,19,8,ice?"#213d62":"#763748");
  g.restore();
}

// A placa flutua acima do herói até se ele passa por trás do pedestal.
// Transição suave enquanto cruza a linha de leitura.
function pageLift60(x,y){
  const k=clamp((85-Math.hypot(p.x-x,p.y-y))/50,0,1);
  return k*k*(3-2*k)*(38+Math.max(0,y-p.y));
}
function drawShelter60(){
  const ice=p.vale.zone===2,x=ice?350:510,y=ice?150:506;
  if(Math.abs(p.x-x)>vw/2+65)return;
  const found=p.archive60&(ice?1:2),accent=ice?"#98f5ff":"#ffd376";
  g.save();g.translate(x,y);
  if(!found){
    for(let i=0;i<3;i++){
      const u=(t*.58+i/3)%1;
      g.globalAlpha=Math.sin(u*Math.PI)*.8;
      ellipse(Math.sin(i*9)*12,(ice?1:-1)*(29+102*(1-u)),2,2,accent);
    }
    g.globalAlpha=1;
    g.translate(0,-22-pageLift60(x,y)+Math.sin(t*3)*2);glow(0,0,24,accent+"85");
    shape("M-12 -9L0 -6L12 -9V6L0 9L-12 6Z",cream,ink,2);
    shape("M0 -6V9M-9 -4L-3 -2M3 -2L9 -4M-9 0L-3 2M3 2L9 0",null,"#885348",1.4);
    box(2,4,3,7,"#cf4934");
  }else {
    g.translate(0,-18-pageLift60(x,y));
    ellipse(0,-5,12,12,ink);
    ellipse(0,-5,10,10,ice?"#265979":"#713638");
    shape("M-7 -5L-2 0L7 -10",null,accent,2.4);
  }
  g.restore();
}
