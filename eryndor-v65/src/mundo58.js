// Maré de vidro. O casco encalhado acaba acima do primeiro passo permitido (y=288).
function drawShore58(){
  if(p.x+vw/2<839)return;
  g.save();
  g.translate(991,269);
  ellipse(5,5,68,9,"#73353747",-.06);
  ellipse(7,8,47,5,"#66333d69");
  shape("M-53 -19Q-33 -29 -6 -22L-8 -12L16 -18L56 -28L35 3L-32 9Z","#522c3a",ink,1.5);
  // Mastro partido, amarras e o resto da vela.
  shape("M-29 -13L16 -42L22 -39L17 -39L16 -35L-26 -9Z","#af6940",ink,1.2);
  shape("M-18 -21L13 -40L10 -31L18 -29L8 -28L12 -24L-6 -19Z","#ffe2a8","#7c3f36");
  shape("M2 -33L13 -40L10 -31L18 -29L8 -28L12 -24L4 -24Z","#cb5845");
  shape("M-45 -17Q-31 -48 -16 -21M-39 -21Q-27 -8 -21 -20",null,"#7a4037",1.3);
  for(let i=-2;i<=2;i++){
    const x=i*12+1;
    shape('M'+x+' -7l-3 -16 5 2 2 15Z',"#b35d37",ink,1);
  }
  shape("M-61 -24Q-40 -13 -13 -14L-19 -7L5 -11L-1 -6L20 -12L18 -17L60 -31Q48 3 26 8L-36 11Z",fade(0,-20,0,29,"#d27d44","#7e3e34"),ink,1.6);
  shape("M-58 -21Q-33 -8 -17 -12M21 -15L57 -29M-48 -10Q-24 2 46 -10M-40 2Q-8 9 38 -2",null,"#f6b45a",1.6);
  shape("M-43 -5Q-8 6 42 -6M-38 5Q-8 11 35 1",null,"#542936",1);
  for(const x of [-35,-24,26,36]){
    const y=x>0?-11:-5;
    shape('M'+x+' '+y+'l3 13 4 -1 -3 -14Z',"#8f5038",ink,.8);
    ellipse(x+2,y+2,1,1,cream);
  }
  ellipse(45,-19,5,5,ink);ellipse(45,-19,4,4,goldPort);ellipse(45,-19,3,3,"#26536a");
  shape("M-53 10Q-38 4 -11 9L23 8Q48 1 57 5Q21 17 -53 10","#edc48c");
  g.restore();
  // Os cacos ficam na areia mesmo depois de recolher o vidro.
  const found=!!p.lens58, active=p.tide>=2&&!found;
  for(let i=0;i<10;i++){
    const x=984+4*i+9*Math.sin(i*.74),y=287+i*11;
    ellipse(x,y+1,5,1.8,"#9d533c69");
    ellipse(x,y,3.5,1.6,active?"#339997":"#ac7462",i%2?.4:-.4);
    ellipse(x-1,y-.6,1,.65,cream);
  }
  ellipse(1030,396,14,5,"#a8664566");
  ellipse(1030,395,11,4,"#f9d191");
  if(!active)return;
  const pulse=Math.sin(t*4);
  glow(1030,393,23+3*pulse,"#83fff3");
  ellipse(1030,394,9,7,ink);
  ellipse(1030,394,8,6,goldPort);
  ellipse(1030,394,6.4,4.7,fade(1028,390,4,8,"#17506b","#55f7ed"));
  ellipse(1028,392,2.5,1,cream,-.35);
  g.save();g.translate(1036,387+pulse*2);
  shape("M0 -7L1 -1L5 0L1 1L0 7L-1 1L-5 0L-1 -1Z",cream,"#368780",.65);
  g.restore();
}

// Marchetaria no piso. A seta azul volta para a vila, a âmbar entra na mata.
function drawBridge58(){
  for(const x of [568,676]){
    g.save();g.translate(x,342);g.scale(x===568?-1:1,1);
    const c=x===568?"#247081":"#ac4b31";
    ellipse(-13,0,15,11,"#63334136");
    shape("M-27 -9H-10L-1 0L-10 9H-27L-24 0Z",c,"#673638",1.2);
    shape("M-12 -6L-5 0L-12 6L-9 0Z",cream);
    if(x===568)shape("M-23 0L-18 -6L-13 0H-15V5H-21V0Z",cream);
    else shape("M-18 -7L-14 -1H-16L-13 4H-17V6H-19V4H-23L-20 -1H-22Z",cream);
    g.restore();
  }
  for(let i=0;i<18;i++){
    const x=571+i*6;
    for(const y of [321,354])ellipse(x,y,1,1,"#673638");
    ellipse(x,325+(i*17)%26,.58,1.5+i%3,"#77363470");
  }
}
