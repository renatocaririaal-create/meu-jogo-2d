// O marco fica na margem gramada, fora dos dois corredores de trânsito.
function drawPost59(){
  if(p.x-vw/2>280||p.y+vh*.42<445)return;
  g.save();g.translate(221,535);
  const rim="#4c2830",copper="#ce7441",lit=p.post59>=3;
  ellipse(-2,1,29,5,"#19342355");
  ellipse(1,0,15,3,"#14272e73");
  for(const d of [-1,1]){
    box(13*d-3,-25,6,25,rim);box(13*d-2,-23,3,21,copper);
    box(13*d-4,-6,8,6,"#50434a");box(13*d-3,-5,6,3,"#ada494");
  }
  box(-19,-44,38,33,rim);box(-17,-43,34,30,"#993647");
  box(-16,-40,30,23,"#d95141");
  box(-12,-37,24,5,rim);box(-12,-37,24,1,"#ffbf69");
  box(-11,-33,22,1,"#ab3d35");
  shape("M-10 -30H10V-18H-10Z",cream,rim,1.2);
  shape("M-10 -30L0 -23L10 -30",null,"#b78053",1.3);
  ellipse(0,-23,2.4,2.4,rim);ellipse(0,-23,1.8,1.8,"#df4938");
  shape("M-24 -41L-15 -52L15 -52L24 -41Z","#226271",ink,1.5);
  shape("M-14 -51H15M-18 -46H19",null,"#68b5ae",1.5);
  box(-23,-42,46,2,"#f1bc61");
  for(const x of [-15,15])ellipse(x,-14,1,1,"#ffd779");
  // A carta desaparece da bolsa e passa à caixa quando Dália conclui a entrega.
  if(lit){
    glow(0,-34,17+2*Math.sin(2*t),"#ffdf7977");
    shape("M-9 -36L-8 -42L9 -40L9 -36Z",cream,rim,.9);
    shape("M-8 -42L0 -37L9 -40",null,"#9d5e37",1);
    ellipse(0,-37,1.5,1.5,"#b92b2b");
  }
  box(22,-36,3,24,rim);
  g.save();g.translate(24,-36);
  g.rotate(lit?.1*Math.sin(t*3):-.36);
  shape("M0 0H13L10 4L13 8H0Z",lit?"#4be6b0":"#ffc955",rim);
  g.restore();
  // Heras e flores silvestres acompanham a base de pedra.
  for(const x of [-20,-15,17,21,24]){
    ellipse(x,-1,2.3,5,"#387042",x/13);
    ellipse(x,-3,1.5,3.5,"#82b54c",x/21);
  }
  ellipse(-20,-6,2.2,2,"#fff1c4");ellipse(20,-6,2,2,"#ffcc61");
  g.restore();
}

// Os rastros seguem o arco do caminho, sem cobrir a trave nem as lanternas.
const pineTracks59=[[884,447,-.05],[881,433,-.16],[894,399,-.21],
 [893,386,-.26],[873,338,-.63],[859,326,-.74],[854,314,-.73],[840,310,-.94],[827,300,-1.04]];
function drawTrack59(){
  if(p.x+vw/2<764||p.y-vh*.59>460)return;
  const picked=p.post59>=2;
  g.save();
  for(const [x,y,a] of pineTracks59){
    g.save();g.translate(x,y);g.rotate(a);
    ellipse(0,.5,3.4,2.5,"#ffe4a999");
    ellipse(0,0,3.3,2.1,"#7a472cb3");
    for(let j=-1;j<2;j++)ellipse(j*2.6,-4+j*j,1,1.5,"#683f30bc",.44*j);
    g.restore();
  }
  if(!picked){
    for(const [x,y,rot] of [[921,456,.4],[915,394,-.5],[854,336,.48],[829,313,-.3]]){
      g.save();g.translate(x,y);g.rotate(rot+.18*Math.sin(t*3+y));
      ellipse(1,2,6,2,"#743e2e59");
      shape("M-6 -3L5 -4L6 2L1 4L-2 2L-5 3Z",cream,"#996243",.8);
      shape("M-4 -2L2 -2M-3 0H0",null,"#b75a3a");
      g.restore();
    }
    g.translate(lostBag59.x,lostBag59.y);
    ellipse(0,1,20,5,"#763b3152");
    ellipse(-1,0,14,3,"#51372b66");
    const pulse=Math.sin(t*3);
    glow(0,-8,23+2*pulse,"#ffe073b5");
    g.rotate(.13);
    shape("M-15 -10Q-22 -32 3 -24Q18 -20 15 -5",null,"#532d35",4);
    shape("M-15 -10Q-22 -32 3 -24Q18 -20 15 -5",null,"#b8663d",2);
    shape("M-11 -13L-7 -23L5 -19L3 -12Z",cream,"#613334");
    shape("M-14 -17L13 -17L15 -2Q12 1 -10 1L-14 -2Z","#913d2f",ink,1.4);
    shape("M-14 -17H13V-10Q0 -5 -14 -10Z","#e4863d","#5d3736",1.2);
    shape("M-12 -15H11M-9 -2H10",null,"#ffcb75");
    box(-3,-17,6,14,"#652d2e");
    box(-3,-10,6,5,"#ffc954");box(-2,-9,4,3,ink);
    g.translate(12,-22+pulse*2);
    shape("M0 -7L1 -1L5 0L1 1L0 7L-1 1L-5 0L-1 -1Z",cream,"#bd7023",.7);
  }
  g.restore();
}
