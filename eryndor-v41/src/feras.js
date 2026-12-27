// Patas, carapaça e pétalas têm pivôs próprios. A sombra fica no solo.
function forestFoe(e,x,y,spit){
  const rare=e.id>=2,air=e.jump||0,hit=Math.max(0,e.flash||0)/.14;
  const phase=e.warn>0?1-e.warn/e.duration:0;
  const load=Math.sin(Math.PI*Math.min(1,phase/.51)),dazed=e.stunned>0;
  const beat=t*12+e.id,step=e.walking?Math.sin(beat):0;
  const face=e.id===3?amberFacing(e):p.x>x?1:-1,accent=spit?(rare?"#ff9762":"#deff65"):(rare?"#f5c3ff":"#93fff6");
  const base=spit?(rare?"#8f2447":"#28694f"):(rare?"#583494":"#145092");
  const edge="#182436",light=hit>.7?"#fff":accent;
  const shadow=e.id===3&&!dazed&&!e.seedRun?4:0;
  ellipse(x,y,17-air*.28-shadow,5-air*.09-shadow*.35,"#15263955");
  ellipse(x,y,11-air*.32,3,"#1527384a");
  g.save();g.translate(x,y-air);g.scale(face,1);
  g.translate(-hit*4,-Math.abs(step)*2);
  g.rotate(-hit*.24+(dazed?.13:0));
  if(e.id===3)drawAmberScout(e,phase,dazed,hit);
  else if(spit){
    for(const side of [-1,1]){
      g.save();g.scale(side,1);g.rotate(step*side*.15);
      shape("M0 -3Q4 -15 17 -9L13 -6L18 -4Q10 2 0 -3Z","#39875c",edge,1);
      shape("M2 -4L13 -7",null,"#b6e179",1);
      g.restore();
    }
    const lean=dazed?6:load*-4+Math.sin(t*4+e.id)*1.4;
    g.translate(lean,-18+load*4+(dazed?7:0));
    shape("M-4 1Q-9 8 -4 15L4 15Q1 8 5 4Z","#46884c",edge,1.3);
    for(let i=-1;i<=1;i++){
      g.save();g.rotate(i*.85+load*.27);
      shape(rare?"M-6 2L-15 -10L-10 -10L-9 -22L1 -9L3 1Z":"M-6 3Q-18 -3 -10 -19Q-1 -16 2 -3Z",
        fade(0,-17,0,18,light,base),edge,1.2);
      shape("M-9 -14L-5 -5",null,"#fff6b4",.9);g.restore();
    }
    ellipse(0,0,11+load*2,10,edge);
    ellipse(0,-.5,10+load*2,9,fade(0,-9,0,16,light,base));
    shape("M-7 -3L2 -1L-4 3Z",edge);
    ellipse(-3,-1,1.2,1.6,cream);
    g.translate(10,-1);g.rotate(-.28-load*.36);
    shape("M-5 -3L5 -6L5 6L-5 4",light,edge,1);
    ellipse(5,0,4,6,edge);ellipse(5,0,3,5,"#ffd376");ellipse(5,0,2.2,3.7,base);
    if(e.warn>0&&phase<.42){glow(6,0,14,"#faff77");ellipse(6,0,2+load*2,3+load,cream)}
  }else{
    if(rare){
      // Lâminas laterais dobram na preparação e abrem no ar.
      const spread=dazed?0:air/18;
      for(const side of [-1,1]){
        g.save();g.scale(side,1);g.translate(10,-10);
        g.rotate(.32+load*.68-spread*.84+Math.sin(beat)*.065);
        shape("M-3 1Q6 -11 16 -9L11 -4L17 -3L7 2L9 5L-2 5Z",base,edge,1.3);
        shape("M0 0L14 -8L7 -1L13 -2L5 2Z",light);
        ellipse(4,0,1.6,1.6,"#fff3aa");
        g.restore();
      }
    }
    const squat=load*4+(e.landing||0)*13+(dazed?3:0);
    for(const side of [-1,1]){
      g.save();g.scale(side,1);g.translate(10,-5);
      g.rotate(-.55*air/18+side*step*.35);
      ellipse(1,0,7,5,edge);ellipse(1,-.5,6,4,base);
      shape("M0 1L6 4L10 3L8 6L-1 5Z",light,edge,1);g.restore();
    }
    g.translate(0,squat);
    for(const side of [-1,1]){
      g.save();g.scale(side,1);g.translate(7,-15);g.rotate(load*.55-air*.023);
      shape(rare?"M-3 3L-2 -15L3 -10L8 -21L7 -4L4 1Z":"M-4 3L0 -13L4 -8L10 -12L6 -1L1 4Z",light,edge,1.3);
      shape("M0 1L5 -8L4 -2Z",base);g.restore();
    }
    shape("M-15 -7Q-16 -21 -6 -22L3 -21Q14 -22 15 -8Q12 1 0 0Q-12 0 -15 -7Z",
      fade(0,-21,0,18,light,base),edge,1.4);
    if(rare)shape("M-14 -18L-5 -16L0 -12L5 -16L14 -18L12 -10L4 -9L0 -11L-4 -9L-12 -10Z","#371d61");
    shape("M-11 -8Q0 -4 12 -8Q8 0 0 -1Q-8 -1 -11 -8Z","#d6f5db");
    for(const side of [-1,1]){
      const ex=side*8+1;
      ellipse(ex,-14,5,5.6,edge);
      if(!dazed&&hit<.4){
        ellipse(ex+1,-14,3,3.8,e.warn>0?"#ff9352":"#ffdc72");
        ellipse(ex+1.5,-14,1,3,edge);ellipse(ex,-16,1,1,"white");
      }else shape("M"+(ex-3)+" -14h6",null,cream,1.2);
    }
    shape("M-4 -7Q0 -5 5 -8",null,edge,1);
    shape("M-3 -20L0 -24L3 -20L0 -16Z",cream,base,.8);
  }
  g.restore();
  let top=y-air-(e.id===3?59:spit?51:rare?53:45);
  if(Math.abs(x-p.x)<43&&top>p.y-48&&top<p.y+6)top=y+12;
  if(dazed)for(let j=0;j<3;j++){
    const a=t*8+j*2.094;
    ellipse(x+Math.cos(a)*11,top+12+Math.sin(a)*3,1.8,1.8,"#ffef74");
  }
  if(dazed||!enemies.some(a=>a!==e&&live(a)&&(a.stunned>0||a.id<e.id)&&Math.abs(a.x-x)<58&&Math.abs(a.y-y)<13))tag(x,top,dazed?(spit?"Atordoado":"Exposto +"+exposureBonus()):["Saltador","Cuspidor","Flanqueador","Batedor"][e.id]+" • "+(e.id+1),dazed?cream:"white");
  box(x-15,top+3,30,4,edge);box(x-14,top+4,28*e.hp/e.life,2,"#ff7268");
}
