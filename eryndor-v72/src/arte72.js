// A borda fica no raio de colisão. O arco claro mede a carga.
function marcaFeira72(e,u,impact){
  const r=e.radius;
  g.save();g.translate(e.tx,e.ty);
  g.globalAlpha*=impact||1;
  if(!impact)ellipse(0,0,r,r,"#fa423d73");
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);
  g.strokeStyle=impact?"#ffed99":"#812338";g.lineWidth=3;g.stroke();
  if(!impact){
    g.beginPath();g.arc(0,0,r,-Math.PI/2,Math.PI*(2*u-.5));
    g.strokeStyle="#fff5ab";g.lineWidth=2.4;g.stroke();
  }
  for(let i=0;i<8;i++){
    g.rotate(Math.PI/4);
    g.save();g.translate(0,-r+3);
    if(impact){
      g.scale(1,impact);
      if(e.id===6)shape("M-4 0L-6 6L-1 16L-1 8L5 6L3 0Z","#ffae52",ink);
      else ellipse(0,4,2,5,cream);
    }else shape("M-3 0H3L0 5Z",u>.75?"#fff6b6":"#ff8663",ink);
    g.restore();
  }
  g.restore();
}
function broto72(x,y,s,angle){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
  shape("M-2 0Q-4 -5 -1 -11L2 -10L3 0Z",cream,ink,1.4);
  shape("M-7 -8Q-3 -21 3 -16Q7 -13 8 -8Q1 -5 -7 -8Z","#e74722",ink,1.4);
  ellipse(-2,-12,2,1.5,"#ffefb5");ellipse(4,-10,1.1,1.1,cream);
  g.restore();
}
function drawFair72(e){
  const u=e.wind>0?clamp(1-e.wind/e.delay,0,1):0;
  const impact=clamp((e.impact72||0)/.16,0,1);
  g.save();
  if(e.wind>0||impact)marcaFeira72(e,u,impact);
  if(e.id===6)mossGuardian(e);
  else if(e.id===5&&marketLoaded)fairMonster(e);
  else {
    g.save();g.translate(e.x,e.y);
    ellipse(0,0,18,4,shade);
    const hop=e.walking?Math.abs(Math.sin(t*8))*3:0;
    if(e.wind>0||impact){
      for(const side of [-1,1]){
        broto72(side*21,2,.36+.64*u+.4*impact,side*.24);
        broto72(side*15,3,.22+.41*u+.3*impact,-side*.17);
      }
    }
    g.save();g.translate(0,-hop);
    if(p.x>e.x)g.scale(-1,1);
    if(marketLoaded){
      const frame=e.wind>0?Math.min(9,Math.floor(10*u)):Math.floor(t*9)%10;
      const squash=.17*u-.17*impact;
      g.scale(1+squash,1-squash);
      g.drawImage(marketArt,120*frame,e.wind>0?600:480,120,120*156/221,-31,-41,64,64*156/221);
    }else if(e.id===4)broto72(0,0,2,0);
    else shape("M-8 0L-10 -22L-18 -35L0 -30L18 -35L10 -22L8 0Z","#95bb55",ink,2);
    g.restore();
    if(e.wind>0||impact){
      for(let i=0;i<10;i++){
        const phase=i*2.4+u*2.7,dist=17+9*u+(impact?14-6*impact:0);
        const x=Math.cos(phase)*dist,y=-20+Math.sin(phase)*18;
        glow(x,y,6,"#ff752a");ellipse(x,y,1.4+u,1.4+u,"#fff49c");
      }
    }
    g.restore();
    tag(e.x,e.y-57,e.name,cream);
    box(e.x-24,e.y-53,48,4,ink);box(e.x-23,e.y-52,46*e.hp/e.max,2,"#ff796b");
  }
  if(e.wind>0||e.open>t)tag(e.x,e.y+(e.id===6?-102:e.id===5?-83:-69),e.wind>0?e.move72:"BRECHA +15",e.wind>0?"#fff6b3":"#99ffe0");
  g.restore();
}
// Três estalos de esporo, silvo metálico, atrito grave de rocha.
const sonsFeira72=new Map();
function aviso72(e){
  if(p.mute||!mixer||!master||![4,5,6].includes(e.id))return;
  if(!sonsFeira72.has(e.id)){
    const rate=24000,b=mixer.createBuffer(1,rate*.36,rate),a=b.getChannelData(0);
    for(let i=0;i<a.length;i++){
      const s=i/rate,w=2*Math.PI,env=Math.sin(Math.PI*s/.36);
      if(e.id===4){
        const v=s%.12;
        a[i]=.16*Math.min(1,v*350,(.12-v)*140)*Math.exp(-26*v)*Math.sin(w*v*(620-1720*v+130*Math.floor(s/.12)));
      }else if(e.id===5){
        const phase=w*s*(320+1250*s);
        a[i]=.10*env*Math.sin(phase+1.2*Math.sin(phase*2.72));
      }else{
        const phase=w*s*(198-138*s);
        a[i]=.105*env*(Math.sin(phase)+.52*Math.sin(phase*1.52)+.32*Math.sin(phase*3.12))*(.8+.2*Math.cos(w*26*s));
      }
    }
    sonsFeira72.set(e.id,b);
  }
  const src=mixer.createBufferSource();
  src.buffer=sonsFeira72.get(e.id);src.connect(master);src.start();
}
