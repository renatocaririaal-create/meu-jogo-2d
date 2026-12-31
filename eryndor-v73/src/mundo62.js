// O piso tem uma borda de bronze além da região pisável.
function skyHalf62(x){
  return Math.max(46,92*Math.sqrt(Math.max(0,1-((x-537)/331)**2)));
}
function moveSky62(dx,dy,actor=p){
  actor.x=clamp(actor.x+dx,60,850);
  const h=skyHalf62(actor.x);
  actor.y=clamp(actor.y+dy,343-h,343+h);
}
function paintSky62(){
  g.save();
  const brass="#cf975e",night="#10152c",light="#ffe1a2";
  box(0,0,930,560,fade(0,0,0,310,"#080e2a","#75589c"));
  glow(315,179,242,"#60aff744");
  glow(554,118,94,"#fff2b84d");
  for(let i=0;i<850;i++){
    const r=.27+rand()**4;
    ellipse(R(930),R(258),r,r,pick(["#ffefccac","#a2deff9c","#dfc7ff76"]));
  }
  shape("M568 87A34 34 0 1 0 588 126A30 30 0 0 1 568 87","#ffe4ad");
  // Três desenhos ligados por estrelas duplas.
  for(const group of [
    [[104,163],[145,135],[168,172],[210,154],[230,110],[251,130]],
    [[332,121],[388,157],[427,145],[449,116],[402,95],[388,157],[361,193]],
    [[658,149],[672,104],[709,138],[738,121],[792,145],[823,105]]
  ]){
    shape("M"+group.join("L"),null,"#a3ecff85",1);
    for(const [x,y] of group){
      glow(x,y,11,"#97f9ffac");ellipse(x,y,2,2,"#edffff");
      box(x-5,y,10,.7,"#edffff");box(x,y-5,.7,10,"#edffff");
    }
  }
  for(let j=0;j<3;j++){
    let path="M-20 560";
    for(let x=-20;x<980;x+=24)path+="L"+x+" "+(194+j*37+R(53));
    shape(path+"L980 560Z",["#453e72","#282952",night][j]);
  }
  box(0,310,930,250,fade(0,0,0,250,night,"#060b1b"));
  for(let i=0;i<240;i++)ellipse(R(930),310+R(250),.85,.85,"#979af964");
  // Nervuras da cúpula e escala do meridiano.
  for(const mirror of [false,true]){
    g.save();
    if(mirror){g.translate(930,0);g.scale(-1,1)}
    for(const path of ["M22 381Q-2 46 415 -35","M277 265Q289 23 448 -36"]){
      shape(path,null,night,20);shape(path,null,"#60455a",12);shape(path,null,brass,2);
    }
    g.restore();
  }
  shape("M0 196Q465 -110 930 196",null,night,18);
  shape("M0 196Q465 -110 930 196",null,brass,2);
  for(let i=-45;i<=45;i++){
    const u=i/45;
    g.save();g.translate(465+465*u,43+153*u*u);g.rotate(Math.atan(.658*u));
    box(-1,1,2,i%5?4:9,light);g.restore();
  }
  // Luneta apontada para a lua.
  g.save();g.translate(791,215);
  shape("M-5 0L-44 75H-31L0 12L22 89H34L6 0Z","#805267",night,4);
  g.rotate(.38);
  box(-104,-15,96,30,fade(0,-15,0,30,brass,"#412542"));
  box(-8,-9,43,18,"#865d57");
  for(const x of [-104,-91,-25,-9,28])box(x,-17,x>0?6:7,34,fade(0,-17,0,34,light,"#935449"));
  ellipse(-104,0,5,16,"#80e2eb");ellipse(0,0,12,12,night);ellipse(0,0,8,8,brass);
  g.restore();

  // Tambor suspenso com janelas de vidro azul.
  ellipse(537,374,365,109,"#18182f");
  for(let i=-15;i<=15;i++){
    const a=i*.097,x=537+362*Math.sin(a),y=350+109*Math.cos(a);
    g.save();g.translate(x,y);g.scale(Math.cos(a),1);
    shape("M-10 16V3Q0 -13 10 3V16Z","#436191","#100f26",3);
    shape("M0 -1L4 7L0 14L-4 7Z","#a6ecfa");
    g.restore();
  }
  for(const [w,h,c] of [[365,111,night],[363,109,brass],[360,106,"#27203a"],[356,104,"#977067"],[354,102,fade(0,241,0,204,"#293157","#43527b")]]){
    ellipse(537,343,w,h,c);
  }
  g.save();g.translate(537,343);g.scale(1.032,.298);
  for(let i=0;i<96;i++){
    g.rotate(Math.PI/48);
    box(-1, i%4?312:294,2,i%4?29:47,"#fcd69c87");
    if(!(i%8))box(-1.2,98,2.4,196,"#15193661");
    if(!(i%12)){
      shape("M0 -284L-24 -57L0 0Z","#aabcee3b");
      shape("M0 -284L24 -57L0 0Z","#14173353");
    }
  }
  for(const r of [43,97,103,225,292,301]){
    g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.lineWidth=2;g.strokeStyle="#c9d9fa66";g.stroke();
  }
  g.restore();
  for(let i=0;i<600;i++)ellipse(280+R(514),291+R(104),R(4)+1,.45,"#e9fbff13");
  // Passarela, guardas e portão oeste.
  box(36,283,180,131,night);
  box(36,287,211,111,brass);
  for(let x=39;x<246;x+=26){
    box(x,290,25,105,fade(0,290,0,105,"#2b3257","#535d88"));
    box(x,291,1,103,"#8491b5");
    for(const y of [295,389])ellipse(x+12,y,2,2,brass);
  }
  for(const x of [54,131,208]){
    box(x-8,258,16,34,night);box(x-10,258,20,4,brass);
    glow(x,249,26,"#ffb86294");ellipse(x,250,5,8,light);
    box(x-6,397,12,26,night);box(x-7,397,14,4,brass);
  }
  // O cobre separa a soleira da área de recuo. A linha clara é o limite do combate.
  box(89,297,51,92,"#76ebdf27");
  for(const x of [140,vesperGate62]){
    box(x-4,297,8,92,night);
    box(x-2,297,4,92,x===140?brass:"#8ffae3");
    for(const y of [306,343,380]){
      g.save();g.translate(x,y);
      shape("M-7 0L0 -9L7 0L0 9Z",night,light,1.5);
      shape("M-3 0L0 -5L3 0L0 5Z",x===140?brass:"#8ffae3");
      g.restore();
    }
  }
  for(const x of [113,165,185]){
    g.save();g.translate(x,343);
    shape("M5 -9L-6 0L5 9L5 4L0 0L5 -4Z","#a4ebe2",night,1);
    g.restore();
  }
  shape("M31 354V282Q31 251 60 236Q89 251 89 282V354Z",night,brass,4);
  shape("M39 351V282Q39 259 60 247Q81 259 81 282V351Z",fade(0,251,0,100,"#344177","#70dade"));
  // Soleira em três degraus rasos, alinhada com o eixo de retorno.
  for(let i=0;i<3;i++){
    const x=32-i*3,y=350+i*5,w=56+i*6;
    box(x,y,w,5,night);box(x,y,w,3,"#56638c");box(x,y,w,1,brass);
  }
  g.restore();
}
// A haste sobe com a aproximação lateral. O contato continua no pedestal.
function liftSky62(x,y){
  const u=clamp((110-Math.abs(x-690))/55,0,1);
  return Math.max(0,313-y+70)*u*u*(3-2*u);
}
function drawSky62(){
  g.save();
  const clock=matchMedia("(prefers-reduced-motion: reduce)").matches?0:t;
  for(let i=0;i<16;i++){
    const x=102+i*47,y=103+(i*71)%108;
    ellipse(x,y,1,1+1.7*(1+Math.sin(clock*1.5+i)),"#ddfbffb3");
  }
  tag(60,225,"Saída","#ffedc0");
  shape("M49 263L62 254V259H73V267H62V272Z","#fff6c3","#122237",1.6);
  if(valeFoes.length)tag(166,280,"← Abrigo","#a3ffea");
  const oath=p.bruma.oath;
  if(oath){
    const col=oath===1?"#8affcb":"#ffe479";
    for(const x of [320,537,754]){
      const y=350+109*Math.sqrt(1-((x-537)/362)**2);
      glow(x,y,32,col+"88");crestBruma73(oath,x,y,1.16,true);
    }
  }
  if(!valeFoes.length){
    // Após a vitória o mosaico orienta o regresso ou a coleta. Nunca sob a mira.
    for(let x=270;x<635;x+=43){
      g.save();g.translate(x,343);g.scale(p.star62?-1:1,1);
      shape("M-9 -6L8 0L-9 6L-4 0Z",p.star62?"#ffdc98":"#99f8ff","#192041",1);
      g.restore();
    }
    g.translate(690,343);
    const ready=!p.star62,col=ready?"#92fcff":"#bf976c";
    ellipse(0,0,29,8,"#12152d96");
    shape("M-19 0L-6 -6V-20H6V-6L19 0Z","#c58854","#1b1830",2);
    const lift=liftSky62(p.x,p.y);
    if(lift){
      box(-3,-19-lift,6,lift+6,"#33223b");
      box(-1,-19-lift,2,lift+6,"#ffd999");
    }
    g.translate(0,-30-lift);
    for(const a of [0,1.1,-1.1]){
      g.beginPath();g.ellipse(0,0,22,a?8:22,a,0,7);
      g.strokeStyle="#201634";g.lineWidth=4;g.stroke();
      g.strokeStyle="#f7be77";g.lineWidth=2;g.stroke();
    }
    if(ready){
      glow(0,0,42,"#8effff88");
      ellipse(0,0,9,9,col);ellipse(2,-2,5,5,"#fafdfc");
      g.translate(0,3*Math.sin(clock*2));
      shape("M-8 -41L0 -32L8 -41Z",col,"#142044",2);
      tag(0,-50,"Astrolábio",col);
    }else if(p.star62===2)shape("M-6 0L-1 5L7 -5",null,"#affadc",3);
  }
  g.restore();
}
