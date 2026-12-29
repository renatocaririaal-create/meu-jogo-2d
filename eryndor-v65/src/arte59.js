// Só toca na passagem para o pouso. Os sinais visuais também funcionam sem áudio.
const pineFalls59=new WeakSet();
function drawPineMark59(w){
  if(w.pineLand>0){
    if(!pineFalls59.has(w)){
      pineFalls59.add(w);
      if(dist(p,w)<150){
        playAction(1,w.id&2?1.21:.87,.62);
        playAction(7,w.pineOpen>0?1.56:1.12,w.pineOpen>0?.38:.21);
      }
    }
    const u=1-w.pineLand/.18;
    g.save();g.globalAlpha=1-u;
    for(let i=0;i<8;i++){
      const a=Math.PI*i/4;
      ellipse(w.x+(14+u*15)*Math.cos(a),w.y+(13+u*13)*Math.sin(a)-5*u,3,1.6,i%2?cream:"#d1a35c",a);
    }
    g.restore();
  }else pineFalls59.delete(w);
  if(!(w.warn>0))return;
  const {x,y}=w.mark,charge=clamp(1-w.warn/.68,0,1);
  ellipse(x,y,27,27,"#cd234686");
  g.save();
  g.lineWidth=1.5;g.strokeStyle="#7c202e";g.stroke();
  g.beginPath();g.arc(x,y,26,-Math.PI/2,Math.PI*(2*charge-.5));
  g.lineWidth=2;g.strokeStyle="#fff6ae";g.stroke();
  g.translate(x,y);
  for(let i=0;i<4;i++){
    g.rotate(Math.PI/2);
    g.save();g.translate(0,18-6*charge);
    shape("M-4 4L0 0L4 4L0 2Z",cream);
    g.restore();
  }
  g.restore();
}
function drawPineWolf59(w){
  const flank=!!(w.id&2), hurt=w.flash>0, open=w.pineOpen>0;
  const air=w.warn>0?Math.max(0,1-w.warn/.24):0;
  const crouch=w.warn>.24?(.68-w.warn)/.44:open?.75:(w.pineLand||0)*4;
  const step=w.walking?Math.sin(15*t+w.id):0,hang=Math.sin(air*Math.PI);
  const fur=hurt?"#ffedd7":flank?"#9d5049":"#455173",light=flank?"#ed9954":"#7bb9c7";
  g.save();
  g.translate(w.x+(air?(w.mark.x-w.x)*air:0),w.y+(air?(w.mark.y-w.y)*air:0));
  ellipse(0,0,20-6*hang,5-hang,"#17233383");
  // O rastro segue o salto. A sombra continua no plano do chão.
  g.translate(0,-15*hang);
  if(open){
    g.save();
    g.translate(0,-23);g.scale(1,.28);g.rotate(5*t);
    for(let i=0;i<3;i++){
      g.rotate(2*Math.PI/3);
      ellipse(0,-11,1.8,3,"#ffe67a");
    }
    g.restore();
  }
  g.save();
  g.scale((w.faceX??p.x)<w.x?-1:1,1);
  for(const side of [-1,1]){
    for(const leg of [-1,1]){
      g.save();g.translate(side*9+leg*2,-10);
      g.rotate(side*(hang*.88+leg*step*.49+crouch*.25));
      shape("M-3 0L-1 8L-2 10H5L4 8H2L3 0",leg===1?fur:ink,ink,.9);
      box(-1,8,4.6,1.7,leg===1?cream:light);g.restore();
    }
  }
  g.translate((hurt?-2:0)-2*crouch,4*crouch-1.4*Math.abs(step)+Math.sin(t*4+w.id)*.6);
  g.save();g.translate(-10,-12);g.rotate((flank?-.35:.19)+.23*Math.sin(t*6+w.id)-hang*.55);
  shape("M1 -3Q-5 1 -15 -9Q-14 -3 -12 -1L-15 -2Q-9 7 0 4Z",fur,ink);
  shape("M-13 -6L-6 -2L-8 -1L-6 3L-13 -1L-10 0Z",cream);g.restore();
  shape("M-14 -11Q-12 -21 -3 -18L7 -20L13 -13L6 -5L-6 -7L-12 -6Z",fur,ink);
  shape("M-12 -13Q-10 -18 -3 -17L-1 -12L-5 -15L-7 -12L-8 -15Z",light);
  shape(flank?"M-4 -17L3 -23L10 -17L9 -5L4 -2L3 -8L-3 -8L0 -12Z":"M-8 -22L1 -21L5 -26L12 -19L9 -5L4 -2L2 -7L-6 -10L-2 -13L-9 -16L-4 -17Z",light,ink);
  shape("M-3 -16L5 -20L9 -12L5 -5L4 -10L1 -9L2 -13Z",cream);
  g.save();g.translate(10,-15+crouch*2);g.rotate(-.16*hang+.12*crouch);
  shape("M-8 1L-5 -4L-8 -13L0 -7L6 -12L7 -1L13 2L9 7H1L-8 3L-4 2Z",fur,ink);
  shape("M-6 -10L-4 -5L-1 -6ZM3 -6L5 -9L5 -6Z","#f7b7a2");
  shape("M-5 1L1 3L7 0L12 2L9 6H3Z",cream);
  if(w.warn>0)shape("M4 4L10 3L7 8Z","white",ink,.6);
  ellipse(12,2,2,1.5,ink);
  ellipse(3,-1,3.4,1.9,ink,.32);
  if(open)shape("M0 -3L5 -1L1 1",null,cream,1);
  else ellipse(4,-1,1.7,1,w.warn>0?"#ff653b":"#ffde75",.32);
  if(w.warn>0)glow(4,-1,10,"#ff733aaa");
  g.restore();g.restore();
  box(-15,-35,30,3,ink);box(-14,-34,28*w.hp/w.life,1.6,open?"#ffd754":"#ff7069");
  if(open){
    tag(0,-38,"Arma +7",cream);
    box(-14,-32,28*Math.min(1,w.pineOpen/.82),1.2,cream);
  }
  g.restore();
}
