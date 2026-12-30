// O centro da flor também é o ponto de chegada. O voo não altera o estado da coleta.
function beeFlight(x,y){
  const phase=t*1.48;
  const u=Math.max(0,Math.cos(phase)*.64+.36);
  const flight=u*u*(3-2*u);
  const dx=flight*16*Math.sin(phase*2);
  const height=flight*(16+2.5*Math.sin(t*6));
  const edge="#322439";
  g.save();
  g.translate(x+dx,y);
  ellipse(0,.8,6-flight*2,1.7,"#21192c63");
  g.translate(0,-5-height);
  g.rotate(.23-.32*flight+.1*Math.sin(t*5));
  ellipse(-1,0,6.8,5,edge);
  ellipse(-1,0,5.7,4,"#ef911e");
  ellipse(-1,-1,5.4,2.8,"#ffdc4e");
  ellipse(-3.2,0,1.3,4.2,edge,.1);
  ellipse(1,0,1.3,4.1,edge,.1);
  ellipse(6.7,-3.6,.55,2.65,edge,.52);
  ellipse(8,-5.65,1,1,"#ffde68");
  ellipse(4.4,0,3.5,3.7,edge);
  ellipse(5.5,-1,1,1.25,"#f0ffed");
  ellipse(-2.8,3.7,1.7,1.3,"#ffc732");
  const flap=flight*(.72+.52*Math.sin(t*40));
  for(let j=0;j<2;j++){
    const angle=.15+j*.5+flap;
    const wx=-4.4*Math.cos(angle),wy=-3-4.4*Math.sin(angle);
    ellipse(wx,wy,5.2,2.75,"#1d405f",angle);
    ellipse(wx,wy,4.4,2,"#bcf9ff",angle);
    ellipse(wx,wy-.5,3,.65,"#fff",angle);
  }
  g.restore();
}
// Roçar de pétalas e toque de confirmação, sem emitir som em cada ciclo de voo.
function pollenSound(){
  playAction(6,1.56,.4);
  playAction(7,2.1,.23);
}
