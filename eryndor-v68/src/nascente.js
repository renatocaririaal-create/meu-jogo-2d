const forestSpring={x:790,y:216,name:"Olho da Mata"};
if(![0,1,2].includes(p.spring))p.spring=0;
let springStill=0,mothFlight=null;
function springHint(){
  return ["Faça um saltador errar a queda após a ponte.",
    "Siga as asas azuis ao norte da primeira trilha. Pare junto à água e baixe a arma.",
    "Asa de vidro • a esquiva recarrega 0,3 s mais rápido."][p.spring];
}
function wakeMoths(e){
  if(p.spring!==0)return;
  p.spring=1;
  mothFlight={x:e.x,y:e.y,start:t};
  say("Asas azuis fugiram para o norte • Olho da Mata");
  save();
}
function springNear(){
  return atlasHere()&&dist(p,forestSpring)<37;
}
function springReady(){
  return p.spring===1&&springNear()&&springStill>=1.5;
}
function springStep(dt){
  if(p.spring!==1||!springNear()||walk||dashTime>0||held||keys[" "]||guarding())springStill=0;
  else springStill=Math.min(1.5,springStill+dt);
}
function springTalk(){
  dialog("O Olho da Mata","A mariposa pousa no seu dedo. A água reflete um menino de botas grandes demais, batendo duas vezes na superfície. A terceira batida vem da ponte.<br><br>Quando ele some, fica uma asa transparente sobre a água. Sob a luz, as nervuras formam três noves.<br><br>Asa de vidro • reduz em 0,3 s a recarga da esquiva.",[
    ["Guardar a asa",()=>{
      if(!springReady())return;
      p.spring=2;
      if(p.pin==="spring")p.pin=null;
      return ()=>say(springHint());
    }]
  ]);
}
function glassMoth(x,y,a,scale){
  g.save();g.translate(x,y);g.scale(scale,scale);g.rotate(.32*Math.sin(a));
  const flap=.28+.72*Math.abs(Math.sin(a*3));
  for(const side of [-1,1]){
    g.save();g.scale(side*flap,1);
    shape("M0 0Q3 -7 8 -6Q8 -1 4 1Q6 5 2 5Z","#61e1ec","#133b64",1);
    ellipse(4,-2,1.9,1,"#fffad8",-.8);g.restore();
  }
  ellipse(0,0,1,3,"#112340");g.restore();
}
// O musgo e as pedras são compostos uma vez, sem consumir a semente do mundo.
function paintSpring(){
  const layer=document.createElement("canvas");
  layer.width=272;layer.height=196;
  const ctx=layer.getContext("2d");
  ctx.scale(2,2);ctx.translate(68,49);
  function spot(x,y,w,h,a,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,a,0,7);ctx.fill();
  }
  for(let j=0;j<70;j++){
    const a=j*2.4,r=1+.12*Math.sin(j*5);
    spot(42*r*Math.cos(a),24*r*Math.sin(a),13,6,a,"#21432133");
  }
  spot(0,0,44,24,.03,"#254841");
  spot(-1,1,41,21,.03,"#42a597");
  spot(1,-2,37,17,.03,"#22687b");
  spot(3,-5,29,13,-.08,"#194560");
  for(let j=0;j<25;j++){
    const a=j*.251,r=1+.08*Math.sin(j*4),x=43*r*Math.cos(a),y=23*r*Math.sin(a);
    const w=4.5+2.3*Math.cos(j*3);
    spot(x,y,w+1,4.6,a+.85,"#223943");spot(x,y-2,w,3.8,a+.85,"#647976");
    spot(x-1,y-4,w*.8,1.5,a+.85,"#acb98c");
    if(j%3)spot(x+3,y-4,w*.6,2.5,a,"#7caa47");
  }
  for(let j=0;j<7;j++){
    const x=20*Math.cos(1.9*j),y=12*Math.sin(2.4*j);
    spot(x,y,5,2,.2,"#194b44");spot(x,y-1,4.5,2,.2,"#78ae5b");
  }
  return layer;
}
const springLayer=paintSpring();
function drawSpring(){
  const {x,y}=forestSpring;
  g.drawImage(springLayer,x-68,y-49,136,98);
  g.save();
  for(let j=0;j<3;j++){
    const u=(t*.48+j/3)%1;
    g.globalAlpha=.7*(1-u);g.strokeStyle="#9efffb";g.lineWidth=.9;g.beginPath();
    g.ellipse(x,y,29*u,12*u,0,0,7);g.stroke();
  }
  g.restore();
  if(p.spring!==1)return;
  const n=p.lightMode?3:6;
  for(let j=0;j<n;j++){
    const k=(t*.19+j/n)%1;
    const a=t*4+j*2.4;
    glassMoth(x+13*Math.sin(k*7)+6*Math.sin(a),y+123*(1-k)-8+3*Math.cos(a),a,.66);
  }
  if(mothFlight){
    const k=(t-mothFlight.start)/3;
    if(k>=1)mothFlight=null;
    else for(let j=0;j<3;j++){
      const a=t*5+j*2;
      glassMoth(mothFlight.x*(1-k)+x*k+13*Math.sin(a),mothFlight.y*(1-k)+y*k-25+7*Math.cos(a),a,1);
    }
  }
}
// A mariposa e a indicação de espera ficam à frente das copas.
function drawSpringCue(){
  if(p.spring===2&&dashTime>0&&dashVector){
    for(const side of [-1,1]){
      const [dx,dy]=dashVector;
      glassMoth(p.x-dx*18+side*dy*10,p.y-13-dy*18-side*dx*10,t*6,.85);
    }
    return;
  }
  if(p.spring!==1||dist(p,forestSpring)>245)return;
  const {x,y}=forestSpring,u=springStill/1.5;
  const mx=(x+19*Math.cos(t*2))*(1-u)+(p.x+13)*u;
  const my=(y-27+9*Math.sin(t*3))*(1-u)+(p.y-19)*u;
  glow(mx,my,18,"#8ffbffae");glassMoth(mx,my,t*3,1.2);
  if(springNear()){
    const top=Math.min(y-53,p.y-54);
    tag(x,top,u>=1?"Asa de vidro":"Fique imóvel","#bcffff");
    box(x-21,top+4,42,4,ink);box(x-20,top+5,40*u,2,"#88fff4");
  }
}
