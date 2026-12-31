// O último semicírculo acompanha a colisão. A cor dourada confirma o tronco.
function lane66(e){
  const rush=e.phase==="corrida";
  if(!rush&&e.phase!=="mira")return;
  const x=rush?Math.hypot(e.x-e.start.x,e.y-e.start.y):0;
  const d=Math.max(0,e.length-x),u=rush?1:clamp(1-e.wait/e.duration,0,1);
  const edge=e.crash?"#fff093":"#ffd4c3";
  g.save();g.translate(e.start.x,e.start.y);g.rotate(Math.atan2(e.dy,e.dx));g.translate(x,0);
  g.beginPath();g.moveTo(0,-26);g.lineTo(d,-26);g.arc(d,0,26,-Math.PI/2,Math.PI/2);g.lineTo(0,26);g.arc(0,0,26,Math.PI/2,1.5*Math.PI);
  g.fillStyle="#6f132da0";g.fill();g.strokeStyle=edge;g.lineWidth=2;g.stroke();g.clip();
  box(-26,-26,(d+52)*u,52,"#f6542288");
  for(let i=12+u*35;i<d-16;i+=35){
    g.save();g.translate(i,0);shape("M-8 -10L6 0L-8 10L-3 0Z","#fff4d1");g.restore();
  }
  g.translate(d,0);
  ellipse(0,0,15,15,"#3b1937bb");
  shape(e.crash?"M0 -12L9 0L0 12L-9 0Z":"M-6 -6L6 6M-6 6L6 -6",e.crash?"#e68626":null,edge,2);
  if(e.crash)shape("M1 -8L-4 1H1L-1 8L5 -2H1Z",cream);
  g.restore();
}
function amberGuard66(e){
  const ready=e.phase==="mira",rush=e.phase==="corrida",open=e.phase==="rachou";
  const weak=e.precise66?"#87fcff":"#fff6a0";
  const run=rush||(!open&&!ready&&e.walking),step=Math.sin(t*(rush?30:14));
  const shock=clamp(1-(t-e.impact)*3,0,1),hit=clamp(1-(t-e.hit)*6,0,1);
  const dip=ready?4:open?5:run?-Math.abs(step)*3:Math.sin(t*4);
  g.save();g.translate(e.x,e.y);g.scale(e.face,1);
  ellipse(1,0,37,9,shade);ellipse(0,0,26,5,"#24173552");
  if(ready||rush)for(let i=0;i<4;i++){
    const v=(i/4+t*(rush?4:2))%1;
    ellipse(-20-v*(rush?36:16),-1-5*Math.sin(v*Math.PI),3*v+1,2,"#ffe0a9aa");
  }
  // O casco de apoio toca a sombra mesmo quando o dorso sobe.
  for(let j=0;j<4;j++){
    const fore=j>1,sign=(j===1||j===2)?-1:1;
    const stride=run?sign*step:ready&&j===3?Math.sin(t*20):0;
    g.save();g.translate((fore?15:-20)+j%2*7+stride*7,-Math.max(0,stride)*5);
    shape("M-6 -17L5 -16L6 -8L2 -2L-5 -2L-3 -8Z",j%2?"#813b2b":"#3c2333",ink,1.4);
    shape("M-5 -5H4L7 0H-6Z",ink);box(2,-4,2,2,"#d9a16a");g.restore();
  }
  g.save();g.translate(-6*hit-7*shock+(ready?-3:rush?3:0),dip);
  g.save();g.translate(-27,-23);g.rotate(.25*step);
  shape("M0 0Q-15 0 -10 -13Q-6 -6 -2 -9Z","#784031",ink,1.6);g.restore();
  shape("M-31 -13Q-39 -39 -12 -38L-16 -44L0 -41L-4 -48L10 -43L18 -49L17 -41L25 -42L21 -35L27 -11Q0 -2 -31 -13Z",hit?"#ffccc1":"#452438",ink,2);
  shape("M-30 -16Q-33 -34 -16 -33L8 -25L-3 -21L6 -19L-2 -14L-16 -14L-12 -11Z","#864131");
  shape("M-26 -18L-23 -25L-10 -23L-13 -20L-7 -19L-16 -17Z","#bf6a3c");
  for(let i=0;i<3;i++){
    g.save();g.translate(-23+i*12,-29-i*3);
    g.rotate((open?-.55:ready?.06:-.27)+.1*i);
    if(i===1)g.scale(1,1.2);
    shape("M-9 -1L-5 -14L0 -19L8 -7L7 1L-2 8Z",open?"#793239":"#d86c19","#462331",1.8);
    shape("M-9 -1L0 -18L-2 -4L-2 7Z",open?"#b55031":"#ffd553");
    shape("M0 -17L7 -7L-2 -4Z",open?"#dd7c36":"#fff5a1");
    if(open)shape("M1 -15L-4 -4L1 -5L-2 6L6 -9L1 -8Z",weak);
    else ellipse(-4,-8,1.3,3,"#fffad1",.48);
    g.restore();
  }
  g.translate(14,-21);g.rotate(ready||rush?.29:open?.18:-.07);
  shape("M-10 0L-14 -14L0 -10L12 -13L20 0L29 5L27 14L4 15L-3 9L-11 11L-6 5L-14 3Z","#773436",ink,2);
  shape("M-3 -7L-12 -20L2 -15L4 -8Z","#9e5747",ink,1.7);
  shape("M-8 -16L0 -13L-1 -9Z","#f49864");
  shape("M2 -6L11 -10L21 5L12 9L8 4L-2 6L4 0Z","#ac5835");
  ellipse(26,9,7,6,"#ec9366");ellipse(29,9,1.5,3,ink);ellipse(24,8,1.4,2,ink);
  shape("M7 10Q16 12 19 -7Q25 9 12 15Z M-1 10Q6 11 6 2Q11 13 4 14Z","#fff2c3",ink,1.4);
  shape("M8 11L12 14L17 10L13 11Z","#e6af66");
  ellipse(9,-1,4,3,ink);ellipse(10,-1,2,2,ready?"#ff5f23":"#ffce52");
  shape("M2 -7L15 -5L13 -2L7 -3Z",ink);
  if(ready)glow(10,-1,11,"#ff4917cc");
  g.restore();
  if(shock||hit)for(let i=0;i<8;i++){
    const d=(1-Math.max(shock,hit))*44;
    ellipse(15+d*Math.cos(i*2.4),-21+d*Math.sin(i*2.4),1.5,4,weak,i);
  }
  g.restore();
  // Na colisão, a barra acima das presas podia cobrir o rosto de Luna.
  const barY=open?e.y+14:e.y-68;
  box(e.x-31,barY,62,7,ink);box(e.x-30,barY+1,60*clamp(e.hp/e.life,0,1),5,open?weak:"#ffbc3b");
  if(open){
    box(e.x-31,barY+8,62,4,ink);box(e.x-30,barY+9,60*clamp(e.wait/e.duration,0,1),2,weak);
  }
}
const tuskBank66=new Map();
function tuskSound66(phase){
  if(!mixer||p.mute)return;
  if(!tuskBank66.has(phase)){
    const b=mixer.createBuffer(1,12000,24000),out=b.getChannelData(0);
    let seed=187,air=0;
    for(let i=0;i<out.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const s=i/24000,n=seed/2147483648-1;
      air+=.27*(n-air);
      const env=Math.min(1,480*s,65*(.5-s));
      const grunt=Math.sin(6.283*s*(115+99*s)+.9*Math.sin(168*s));
      const thump=Math.sin(6.283*s*(133-92*s))*Math.exp(-17*s);
      const splinter=(.09*Math.sin(6350*s)+.06*Math.sin(11680*s)+.22*n)*Math.exp(-14*s);
      out[i]=env*(phase==="mira"?(.12*grunt+.31*air)*Math.sin(s*6.283):
        phase==="corrida"?.22*thump+.4*air*Math.exp(-7*s):.23*thump+splinter);
    }
    tuskBank66.set(phase,b);
  }
  const node=mixer.createBufferSource();node.buffer=tuskBank66.get(phase);node.connect(master);node.start();
}
