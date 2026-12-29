function roadMark65(w){
 if(!w.start65||!w.mark||!(w.warn>0||w.impact65>0))return;
 const spin=w.id===5,hit=w.impact65>0,progress=hit?1:1-w.warn/(spin?1.05:.85);
 g.save();g.translate(w.mark.x,w.mark.y);
 g.fillStyle=hit?"#ffcb6670":"#d5254677";g.strokeStyle=cream;g.lineWidth=1.5;
 const area=new Path2D();
 if(spin){
   area.arc(0,0,57,0,7);area.moveTo(21,0);area.arc(0,0,21,0,7);
 }else{
   const a=w.start65||w,dx=a.x-w.mark.x,dy=a.y-w.mark.y;
   g.rotate(Math.atan2(-dy,-dx));area.roundRect(-Math.hypot(dx,dy)-12,-12,Math.hypot(dx,dy)+24,24,12);
 }
 g.fill(area,"evenodd");g.stroke(area);
 if(spin){
   g.beginPath();g.arc(0,0,20,0,7);g.strokeStyle="#72ffe0";g.lineWidth=2;g.stroke();
   g.rotate(progress*4);
   for(let i=0;i<6;i++){
     g.rotate(Math.PI/3);
     shape("M-15 -50Q-2 -54 9 -50L7 -54L16 -48L5 -44L8 -47Z",hit?"#fffadc":"#ffd698");
   }
   g.beginPath();g.arc(0,0,22+progress*34,0,7);g.strokeStyle="#fff2a4";g.stroke();
 }else{
   g.translate(-Math.hypot(w.start65.x-w.mark.x,w.start65.y-w.mark.y)*(1-progress),0);
   shape("M-7 -7L3 0L-7 7M1 -7L11 0L1 7",null,"#fff6bd",2.5);
 }
 g.restore();
}
function bandit65(w){
 const spin=w.id===5,hit=w.impact65>0,open=w.open65>0&& !hit;
 const face=((spin||!(w.warn>0)&&!hit?w.faceX??p.x:w.mark?.x??p.x)<(w.start65&&(w.warn>0||hit)?w.start65.x:w.x))?-1:1;
 const stride=w.walking?Math.sin(t*12+w.id):0;
 const charge=w.warn>0?1-w.warn/(spin?1.05:.85):0;
 const coat=spin?"#1b5669":"#852b40",trim=spin?"#51d4bb":"#ff7d4f",gold="#ffcc6c";
 g.save();g.translate(w.x,w.y);
 ellipse(0,0,17,5,shade);
 box(-17,-51,34,4,ink);box(-16,-50,32*w.hp/w.life,2,"#ff765f");
 if(open)tag(0,-55,"Brecha","#9ffff1");
 g.scale(face,1);
 for(const i of [-1,1]){
   g.save();g.translate(i*(6+stride*3),Math.min(0,stride*i*4));
   shape("M-3 -12H3L4 -4L6 -1V1H-4Z","#493447",ink,1.5);
   box(-3,-6,6,2,"#bf7848");g.restore();
 }
 g.translate((hit?5:0)-(w.flash>0?3:0)-charge*3,Math.abs(stride)*2+(open?6:charge*4)+Math.sin(t*4)*.6);
 if(w.flash>0)glow(0,-20,25,"#fff4af");
 g.rotate(open?.25:hit?.16:-charge*.12);
 g.save();g.translate(-7,-20);g.rotate(.16*Math.sin(7*t+w.id));
 shape(spin?"M2 -2L-11 1L-16 14L-10 11L-6 16H4Z":"M0 -2L-23 -7L-17 0L-25 3L-4 5Z",coat,ink,1.6);
 shape(spin?"M-10 3L-13 10L-6 6Z":"M-19 -4L0 0L-10 1Z",trim);
 g.restore();
 shape("M-10 -22L-13 -5L-3 -3L1 -7L4 -4L12 -6L9 -22Z",coat,ink,1.7);
 shape("M-9 -19L9 -11M-10 -10L10 -13",null,ink,4);
 shape("M-9 -19L9 -11M-10 -10L10 -13",null,"#b27a52",2);
 ellipse(3,-12,2,2,gold);
 if(spin){
   shape("M-13 -28Q-13 -43 0 -41Q13 -40 13 -26Z","#51567c",ink,1.5);
   shape("M-12 -33Q1 -44 13 -31L16 -28L-16 -28Z","#8695ad",ink,1.5);
   shape("M0 -40H5L4 -31H1Z",gold);
 }else{
   shape("M-11 -19Q-16 -31 -7 -37L-11 -42Q10 -43 13 -28L9 -20Z",coat,ink,1.8);
   shape("M-5 -40Q6 -40 9 -32L0 -35Z",trim);
 }
 shape("M-8 -27Q1 -33 11 -28L10 -21L3 -17L-8 -21Z",ink,ink);
 for(const i of [-1,1])ellipse(3+4*i,-26,2,1.3,w.warn>0?"#ff9248":"#fff9c2",-i*.3);
 shape("M-10 -24L2 -22L11 -24L9 -18L2 -15L-10 -19Z",trim,ink,1.3);
 shape("M-6 -21L3 -19L8 -21L2 -16Z",coat);
 for(const i of spin?[-1,1]:[1]){
   g.save();g.translate(i*11,-13);g.scale(i,1);
   g.rotate(open?.7:hit?(spin?1-w.impact65*10:0):spin?-.2-charge*1.15:-.9+charge*.9);
   if(spin){
     shape("M0 -2Q16 1 22 -11Q24 6 0 4Z","#cfe5eb",ink,1.6);
     shape("M5 2Q17 1 20 -5",null,"white",1.6);
   }else{
     shape("M-16 -1.6H18L28 0L18 2H-16Z","#b47745",ink,1.3);
     shape("M14 -4L31 0L14 4L17 0Z","#ddf6ff",ink,1.2);
     box(11,-3,3,6,gold);
   }
   ellipse(0,0,5,5,ink);ellipse(0,-1,3.6,3,gold);g.restore();
 }
 g.restore();
}
// Sinais curtos de metal e ar. Um buffer por gesto, sem alocação no desenho.
const roadBank65=new Map();
function roadSound65(w,phase){
 if(!mixer||p.mute)return;
 const spin=w.id===5,key=phase==="warn"&&spin?"spin":phase;
 if(!roadBank65.has(key)){
   const hz=24000,b=mixer.createBuffer(1,9600,hz),out=b.getChannelData(0);
   let seed=457,air=0;
   for(let i=0;i<out.length;i++){
     const s=i/hz,u=key==="spin"&&s>=.15?s-.15:s;
     seed=(Math.imul(seed,1664525)+1013904223)>>>0;
     air+=.29*(seed/2147483648-1-air);
     const env=Math.min(1,330*u,60*(key==="spin"&&s<.15?.15-s:.4-s));
     const f=key==="spin"?(s<.15?580:430):key==="warn"?340+760*u:key==="hit"?176-140*u:796;
     const a=u*6.283185*f;
     out[i]=env*(key==="miss"?.31*air*Math.sin(s*7.854)*Math.exp(-5*s):
       Math.exp(-(key==="hit"?17:13)*u)*(.13*Math.sin(a)+.055*Math.sin(a*2.65)+air*(key==="hit"?.24:.06)));
   }
   roadBank65.set(key,b);
 }
 const source=mixer.createBufferSource();
 source.buffer=roadBank65.get(key);source.connect(master);source.start();
}
function windBell65(){
  const sway=Math.sin(t*3.1);
  g.save();g.translate(880,414);
  shape("M15 9L3 -6H15Z",wood,ink,1);
  box(-6,-9,21,5,ink);box(-5,-8,20,3,"#c57e43");box(-5,-8,20,1,cream);
  g.rotate(sway*.09);
  ellipse(0,-2,3,4,ink);ellipse(0,-2,1.5,2,cream);
  ellipse(0,13,3,4,ink);
  shape("M-9 12Q-6 10 -6 5Q-5 -5 3 0Q6 2 6 5Q6 10 9 12V14H-9Z","#d27a26",ink,1.4);
  shape("M-7 11Q-4 9 -4 5Q-3 -2 1 1L2 10Z","#ffc54d");
  shape("M-4 7L-3 3",null,"#ffef9a",2);
  box(-8,11,16,1,"#fff49a");
  if(p.wind65===0||p.wind65===2){
    g.save();g.translate(0,15);g.rotate(.43+sway*.25);
    shape("M0 0V8",null,ink,1.5);
    shape("M-4 7H5L3 20L-4 19Z","#fff5cc",ink,1);
    box(-2,10,5,1,wood);box(-2,12,4,1,wood);ellipse(1,16,1.5,1.5,"#b52d30");
    for(const y of [2,5])ellipse(0,y,1.8,1.1,ink);
    g.restore();
    if(p.wind65===2){
      for(const i of [-1,1]){
        g.save();g.translate(i*6,14);g.rotate(.25+sway*.19+i*.12);
        shape("M-2 0Q-4 7 0 16L2 13V0Z","#52ed9c","#134d48",1);
        g.restore();
      }
    }
  }
  if(p.wind65===3){
    shape("M-4 21L0 14L4 21",null,ink,1.5);
    box(-10,20,20,15,ink);box(-9,21,18,13,"#ac4833");
    box(-9,21,18,2,cream);box(-9,24,18,1,ink);
    shape("M0 33Q-7 25 -1 26L0 28Q3 23 5 27Q5 30 0 33Z","#fff4c8");
  }
  g.restore();
}
