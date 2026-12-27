// O impacto responde à defesa. Não conta como esquiva nem como Pulso de Yara.
const crystalRadius=105;
function crystalParry(e){
  e.stunned=1.35;e.cd=1.9;e.flash=.14;
  e.ripple={x:e.mark.x,y:e.mark.y,age:0};
  let stopped=false;
  for(const a of enemies){
    if((a.id!==1&&a.id!==3)||!live(a)||!(a.warn>0)||dist(a,e.mark)>crystalRadius)continue;
    a.warn=a.landing=0;
    a.bound=false;a.flash=.14;a.stunned=.8;a.cd=1.25;
    stopped=true;
  }
  say(stopped?"Cristal • disparo interrompido!":"Cristal • Saltador exposto!");
}
function drawCrystalCue(e){
  if(!live(e))return;
  if(canReflect(e)){
    g.save();g.translate(e.mark.x,e.mark.y-49);
    shape("M0 -9L9 -6V1Q8 7 0 11Q-8 7 -9 1V-6Z","#133e68","#7cffff",1.8);
    shape("M-4 0L-1 4L5 -4",null,cream,2);g.restore();
  }
  if(!e.ripple)return;
  const {x,y,age}=e.ripple,u=age/.42,r=crystalRadius*Math.sqrt(u);
  g.save();g.translate(x,y);g.globalAlpha*=1-u;
  g.strokeStyle="#a2ffff";g.lineWidth=2.6;
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke();
  for(let j=0;j<14;j++){
    g.rotate(Math.PI/7);g.save();g.translate(r*.85,0);
    shape("M-9 0L0 -2L4 0L0 2Z","#82faff","#2278a9",.7);g.restore();
  }
  g.restore();
}
function drawCrystalFrog(e,u,step,dazed,hit){
  const edge="#112d49",teal="#147ba0",shine=hit>.6?"#fff":"#70f6ec";
  const leap=(e.jump||0)/18,coil=Math.sin(Math.PI*Math.min(1,u/.5));
  const crush=(e.landing||0)*4;
  const lift=leap*4-coil*5-crush*4-(dazed?4:0)+Math.sin(5*t)*.7;
  // As pernas traseiras se esticam no voo e dobram sob o corpo no impacto.
  for(const side of [-1,1]){
    g.save();g.translate(-8, -6+side*2);
    g.rotate(.42-leap*.85+step*side*.32);
    ellipse(-5,0,8,6,edge);ellipse(-5,0,7,5,teal);
    g.translate(-9,2);g.rotate(leap*2.3+coil*.43);
    shape("M-2 -2Q4 -5 12 0L16 3L10 3L12 6L-2 2Z",shine,edge,1.3);
    g.restore();
  }
  g.save();g.translate(0,-lift);
  for(let i=0;i<3;i++){
    g.save();g.translate(-12+i*5,-13);g.rotate(-.95+i*.36-coil*.55);
    shape("M-5 1L-4 -7L0 -16L5 -7L4 2Z","#3aaadb",edge,1.3);
    shape("M0 -14L3 -6L0 -2L-3 -6Z",shine);g.restore();
  }
  ellipse(0,-11,16,10,edge);ellipse(0,-11,15,9,teal);
  ellipse(4,-9,11,6,"#b2eee6");
  for(let i=0;i<3;i++)ellipse(-11+i*4,-12-i%2*3,1.5,1.3,shine);
  g.save();g.translate(6,-15);g.rotate(leap*.3-coil*.22);
  ellipse(1,0,13,9,edge);ellipse(1,0,12,8,hit>.6?"white":"#43d9dc");
  for(const x of [-4,8]){
    ellipse(x,-6,5.8,6.5,edge);
    ellipse(x,-6,4.3,dazed?.7:4.9,u>0?"#ff8863":"#ffcf54");
    if(!dazed){ellipse(x+1,-6,2,3.5,edge);ellipse(x+2,-8,1,1,cream)}
  }
  shape("M-6 2Q3 7 12 1",null,edge,1.4);
  g.restore();g.restore();
  g.save();g.translate(5,-9-lift);g.rotate(-leap*1.12+step*.23);
  shape("M-3 0Q-5 8 1 10L12 10L9 7L12 6L4 6L3 0",teal,edge,1.4);
  for(let i=0;i<3;i++)ellipse(6+i*3,9-i,1.7,1.6,shine);
  g.restore();
}
