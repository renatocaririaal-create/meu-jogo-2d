// Uma única moita, sem colisão para o herói. Só fecha em patas no chão.
let snare=null;
function tickSnare(dt){
  if(!snare)return;
  snare.age+=dt;
  if(snare.age>=2.8||dist(p,snare)>210){snare=null;return}
  if(snare.age<.22)return;
  for(const e of enemies){
    if((e.id!==0&&e.id!==2)||!live(e)||e.jump>0||dist(e,snare)>36)continue;
    e.warn=e.landing=e.jump=0;
    e.stunned=2;
    e.cd=2.45;
    e.tangled=true;
    findChime();
    snare=null;
    say("Cipós prenderam a fera! Ataque com a arma.");
    break;
  }
}
function drawSnare(){
  if(!snare)return;
  const {x,y,age}=snare;
  g.save();g.translate(x,y);
  const k=clamp(age/.22,.01,1);
  g.scale(k,k);
  g.globalAlpha*=Math.min(1,(2.8-age)*4);
  ellipse(0,0,36,36,"#16532946");
  g.strokeStyle="#e0ff88";g.lineWidth=1.7;
  g.beginPath();g.arc(0,0,36,-Math.PI/2,Math.PI*(1.5-age/1.4));g.stroke();
  for(let i=0;i<7;i++){
    g.rotate(2*Math.PI/7);
    g.save();g.rotate(.10*Math.sin(5*t+i));
    shape("M0 0Q-15 -16 1 -32Q-8 -18 5 -4Z","#78b841","#254936",1.2);
    shape("M-4 -16Q-16 -19 -14 -27Q-5 -25 -4 -16Z","#c6ed52","#254936",1);
    g.restore();
  }
  ellipse(0,0,6,4,"#ffda67");
  g.restore();
}
function drawFangBloom(e,u,step,dazed,hit){
  const edge="#19293b",lime="#d7fe73";
  const inhale=Math.sin(Math.PI*clamp(u/.4,0,1));
  const kick=Math.max(0,1-Math.abs(u-.43)*10);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);g.rotate(s*step*.23);
    shape("M-2 -2Q1 -15 18 -13L14 -8L20 -9Q16 2 -2 -2Z","#19805f",edge,1.3);
    shape("M1 -3Q11 -8 15 -10",null,lime,1);g.restore();
  }
  const x=2-5*inhale+6*kick+Math.sin(4*t)*1.5,y=-23+5*inhale+(dazed?9:0);
  g.save();g.scale(1,-y/23);
  shape("M-3 -3Q-13 -17 0 -23L5 -19Q-5 -15 3 -3Z","#5ca741",edge,1.5);
  g.restore();
  g.translate(x,y);g.rotate(dazed?.6:-.12-.22*inhale+.14*kick);
  for(let i=-1;i<=1;i++){
    g.save();g.rotate(i*.85+inhale*.24);
    shape("M0 4Q-14 6 -20 -9L-13 -8L-14 -12Q-2 -10 0 4Z","#158571",edge,1.2);
    shape("M-14 -7L-5 0",null,lime,1);g.restore();
  }
  ellipse(3,0,12,9,edge);
  if(u>0&&u<.43){glow(10,0,13,"#ddff63");ellipse(10,0,3+inhale*2,3+inhale*2,lime)}
  for(const s of [-1,1]){
    g.save();g.scale(1,s);
    g.rotate(-(.1+inhale*.32+kick*.48+(dazed?.18:0)));
    shape("M-10 0Q-8 -16 10 -10L17 -3Q6 -4 -10 0Z",hit>.6?cream:s<0?"#b83558":"#ff6754",edge,1.4);
    shape("M0 -3L3 1L5 -3L9 1L11 -4Z",cream,edge,.8);
    ellipse(6,-7,3,1.2,"#ffcf6c",.3);g.restore();
  }
  ellipse(-6,-4,5,5,edge);ellipse(-6,-4,3.6,dazed?.7:3.5,lime);
  if(!dazed)ellipse(-5,-4,1.4,2.7,edge);
}
