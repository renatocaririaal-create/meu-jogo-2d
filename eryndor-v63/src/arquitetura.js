// A base das fachadas acompanha a linha das cercas.
function paintHamlet(){
  const ink="#3a2028",oak="#834324",white="#ffe3b1";
  function pane(x,y){
    box(x-7,y-8,14,18,ink);
    box(x-5,y-6,10,13,fade(0,y-6,0,13,"#db7730","#fff6b3"));
    box(x-1,y-6,2,13,oak);box(x-5,y-1,10,2,oak);
    box(x-9,y+7,18,3,oak);box(x-9,y+7,18,1,white);
  }
  function door(){
    shape("M-11 0V-22Q0 -37 11 -22V0Z",ink);
    shape("M-8 -1V-21Q0 -32 8 -21V-1Z",oak);
    for(let x=-6;x<=6;x+=4)box(x,-22,1,21,"#5a2a24");
    box(-8,-17,16,2,ink);box(-8,-5,16,2,ink);ellipse(5,-11,1.5,1.5,"#ffdc67");
    box(-13,-2,26,3,"#ac8060");box(-15,1,30,2,"#715554");
  }
  g.save();g.lineJoin="round";
  for(const [x,h,reed] of [[2620,38,true],[3080,59,false]]){
    g.save();g.translate(x,285);
    ellipse(5,0,52,9,"#25222b75");
    box(19,-h-33,12,32,ink);box(21,-h-31,8,28,"#ab6144");box(17,-h-35,16,5,"#753725");box(17,-h-35,16,2,"#ffbd78");
    box(-43,-h,86,h,ink);box(-40,-h+2,80,h-6,fade(0,-h,0,h,"#ce8b55",white));
    for(const i of [-41,-14,11,37])box(i,-h,5,h,"#5e3026");
    for(const i of [-27,26]){
      pane(i,-19);
      if(!reed)pane(i,-44);
      box(i-10,-10,20,5,oak);
      for(let k=-2;k<=2;k++)ellipse(i+k*4,-12+(k%2),3,2.7,k%2?"#d74938":"#547434");
    }
    if(!reed){box(-42,-32,84,5,oak);pane(0,-44)}
    door();
    g.translate(0,-h);
    shape("M-49 5L-26 -23H26L49 5Z",reed?"#ab632b":"#822b27",ink,3);
    for(let row=0;row<5;row++){
      const r=26+row*4.5,y=-22+row*5.5;
      box(-r,y,2*r,4,reed?["#ffda76","#de9e39"][row%2]:["#db5638","#ab3730"][row%2]);
      for(let k=-r+2;k<r;k+=reed?4:9)box(k,y,1,4,reed?"#f7c556":"#7c3024");
    }
    shape("M-22 4L0 -16L22 4Z",white,ink,2);
    shape("M-24 4L0 -18L24 4",null,oak,5);ellipse(0,-3,4,4,ink);ellipse(0,-3,2.5,2.5,"#ffc562");
    g.restore();
  }
  g.translate(2508,285);
  ellipse(3,0,43,8,"#29242e70");
  shape("M-35 0L-22 -84H22L35 0Z",fade(-33,0,66,0,"#ffe5ac","#ab704b"),ink,2);
  for(let i=0;i<33;i++){
    const y=-7-(i*27)%72,x=((i*41)%47-23)*(1+y*.003);
    box(x,y,5,2,i%2?"#8e493c5a":"#fff4c280");
  }
  box(-34,-8,68,6,oak);box(-31,-39,62,5,oak);
  door();pane(0,-56);
  shape("M-29 -79Q-26 -100 0 -115Q26 -100 29 -79Z",fade(-27,0,54,0,"#ec673e","#8d2d30"),ink,2);
  box(-30,-80,60,5,oak);
  g.restore();
}
function millBlades(){
  if(Math.abs(p.x-2508)>vw/2+56)return;
  g.save();g.translate(2508,205);g.rotate(t*.53+.53);
  for(let i=0;i<4;i++){
    g.rotate(Math.PI/2);
    shape("M-1 -15V-52H-13L-9 -15Z","#ffebbf","#532c28",1.6);
    for(let j=0;j<5;j++)box(-11+j*.8,-51+j*7,10,1,"#b38151");
    box(-2,-54,4,54,"#49272a");box(-1,-53,1,52,"#d08441");
  }
  ellipse(0,0,8,8,"#422532");ellipse(0,0,6,6,"#c87b37");ellipse(0,0,3,3,"#ffdf82");
  g.restore();
}
function paintRack(){
  const iron="#26233b",gold="#f4bc5c",rim="#e3f6ff";
  g.save();g.translate(765,178);g.lineJoin="round";
  ellipse(0,46,58,8,"#19112680");
  box(-56,-47,112,95,iron);
  for(let i=0;i<11;i++)box(-54+i*10,-44,9,87,i%2?"#533040":"#482739");
  for(const y of [-47,-5,40]){
    box(-56,y,112,6,"#79423a");box(-56,y,112,1,"#cc8857");
    for(const x of [-52,52])ellipse(x,y+3,1,1,gold);
  }
  shape("M-22 -40H22V19L0 34L-22 19Z","#952439",gold,1.4);
  const metal=fade(-16,0,32,0,"#616387","#badbf0");
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    shape("M11 -13Q23 -17 26 -2L12 2Z",metal,iron,2);
    g.translate(35,0);g.rotate(.17);
    shape("M-4 12V-27L0 -36L4 -27V12Z",metal,iron,1.7);
    box(-2,-27,2,37,rim);box(-2,13,4,17,iron);
    shape("M-11 9L0 12L11 9V14L0 16L-11 14Z",gold,iron,1);
    ellipse(0,30,4,4,gold);
    g.restore();
  }
  shape("M-17 -9L-9 -15L0 -10L9 -15L17 -9L11 15L0 20L-11 15Z",metal,iron,2);
  shape("M-12 -6L0 1L12 -6M0 1V16",null,rim,2);
  shape("M0 -6L4 0L0 6L-4 0Z","#54d5de",gold,2);
  shape("M-11 -18V-27Q0 -42 11 -27V-18L0 -12Z",metal,iron,2);
  shape("M-10 -25L0 -22L10 -25V-20L0 -17L-10 -20Z",iron);
  box(-1,-33,2,18,gold);
  g.restore();
}
