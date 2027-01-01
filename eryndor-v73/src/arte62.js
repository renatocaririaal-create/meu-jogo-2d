// A faixa mantém a altura vertical da colisão inclusive nas diagonais.
// As duas asas do X compartilham um preenchimento para não escurecer a interseção.
function vesperMark62(e,q,impact){
  g.save();
  g.beginPath();g.rect(vesperGate62,0,930-vesperGate62,560);g.clip();
  g.translate(e.tx,e.ty);
  const light=impact?"#fff9dd":"#ffedac";
  if(impact)g.globalAlpha*=impact;
  const area=new Path2D(),slopes=e.cross73?[1,-1]:e.line?[e.slope73||0]:[];
  const h=e.cross73?e.radius:28;
  for(const m of slopes){
    const strip=new Path2D();strip.rect(-930,-h,1860,2*h);
    area.addPath(strip,new DOMMatrix([1,m,0,1,0,0]));
  }
  if(!slopes.length)area.arc(0,0,e.radius,0,Math.PI*2);
  g.fillStyle=impact?"#ffbb6580":"#e21f4a85";g.fill(area);
  g.clip(area);
  const u=impact||q;
  if(slopes.length){
    for(const m of slopes){
      g.save();g.transform(1,m,0,1,0,0);
      g.fillStyle=impact?"#fff6c7bf":"#ff584d83";
      g.fillRect(-930,-h*u,1860,2*h*u);
      for(const d of [-1,1]){
        g.save();g.scale(1,d);
        // Na junção do X não há borda segura entre os dois braços.
        if(e.cross73){
          const left=-m*d*h/2-h/2,right=left+h;
          g.save();g.beginPath();g.rect(-930,0,930+left,h);g.rect(right,0,930-right,h);g.clip();
        }
        box(-930,h-4,1860,4,"#771537");
        box(-930,h-2,1860,2,light);
        if(e.cross73)g.restore();
        g.translate(0,h*u);
        for(let x=-Math.ceil((e.tx-vesperGate62)/36)*36;x<960-e.tx;x+=36){
          if(e.cross73&&Math.abs(2*m*x+d*h*u)<h+7)continue;
          g.save();g.translate(x,0);
          shape("M-6 -6L0 0L6 -6",null,light,2);g.restore();
        }
        g.restore();
      }
      g.restore();
    }
  }else{
    const r=e.radius*u;
    ellipse(0,0,r,r,impact?"#fff6c7bf":"#ff584d83");
    g.strokeStyle=light;g.lineWidth=1.4;g.stroke();
    g.strokeStyle="#771537";g.lineWidth=5;g.stroke(area);
    g.lineWidth=2;g.strokeStyle=light;g.stroke(area);
    g.beginPath();g.arc(0,0,e.radius-2,-Math.PI/2,Math.PI*(2*u-.5));
    g.strokeStyle=light;g.lineWidth=3;g.stroke();
    for(let i=0;i<12;i++){
      g.rotate(Math.PI/6);
      g.save();g.translate(0,e.radius);
      shape(i%3?"M-2 0L0 -5L2 0Z":"M-4 0L0 -11L4 0Z",light);g.restore();
    }
  }
  if(impact){
    glow(0,0,50,"#ffffde");
    for(let i=0;i<10;i++){
      g.rotate(Math.PI/5);g.save();g.translate(0,5+31*(1-impact));
      shape("M-2 0L0 17L2 0L0 -7Z",light);g.restore();
    }
  }
  g.restore();
}

// Saias de bronze articuladas e caudas de vapor com fases independentes.
function mantle73(echo,clock,q,fall,trim,edge){
  if(!echo){
    shape("M0 -43Q-18 -40 -25 -3Q0 9 25 -3Q18 -40 0 -43Z",fade(0,-40,0,40,"#934fac","#301946"),edge,2);
    shape("M-6 -27L-10 -3Q0 2 10 -3L6 -27Z","#402366",trim,1);
  }
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    if(echo){
      g.translate(3,-33);
      for(let i=0;i<2;i++){
        g.save();g.rotate((.18+.5*i+.16*Math.sin(clock*4+d+i)+.45*q)*(1-fall));
        shape("M-4 -1Q17 9 4 22Q-1 28 7 36Q-8 33 -5 19L-8 9Z",
          fade(0,0,0,36,i?"#3484bc":"#3a50ac","#67fff47a"),edge,1.4);
        shape("M6 10Q7 16 2 21Q-2 26 2 30",null,trim,1.4);
        ellipse(8,40+2*Math.cos(clock*5+i),1.4,2.5,trim);
        g.restore();
      }
    }else{
      g.translate(6,-31);g.rotate(-.17*q+.06*Math.sin(clock*3+d));
      shape("M-5 -2L9 -2L17 24L6 29Z",fade(0,0,0,29,"#482859","#ba5da8"),edge,1.5);
      shape("M0 8L7 24L14 21",null,trim,1.6);
    }
    g.restore();
  }
}

function vesperArt62(e){
  const casting=e.wind>0,breach=e.openUntil>t,echo=e.echo;
  const q=casting?clamp(1-e.wind/e.delay,0,1):0;
  const hit=clamp((e.flash||0)/.16,0,1);
  const impact=clamp(1-(t-(e.impact??-10))/.22,0,1);
  const clock=matchMedia("(prefers-reduced-motion: reduce)").matches?0:t;
  const fall=breach?1-impact:0;
  const trim=echo?"#9bfff4":"#ffd374",cloth=echo?"#305e8d":"#653b92",edge="#111632";
  const flare=casting?"#ff754e":breach?"#89ffc4":trim;
  if(casting||impact)vesperMark62(e,q,impact);
  g.save();g.translate(e.x,e.y);g.lineJoin="round";
  const lift=(echo?8:4)+Math.sin(clock*3)*(echo?3:1.3)+q*6;
  ellipse(0,1,27-lift*.55+fall*4,6,"#0a112b63");
  ellipse(0,0,20-lift*.55+fall*4,4,"#0a112ba8");
  g.save();
  const facing=((casting||impact)?e.tx:p.x)<e.x?-1:1;
  g.scale(facing,1);
  g.translate(-hit*8+impact*5,-lift*(1-fall));
  g.rotate(-.24*hit+.12*impact);
  g.save();g.translate(0,-33+fall*5);g.rotate(fall*.24+.09*Math.sin(clock*2));
  glow(0,0,45,flare+"63");
  if(echo){
    for(const d of [-1,1]){
      g.save();g.scale(d,1);g.translate(2*Math.sin(clock*4)+q*4,fall*6);
      g.rotate(-.22*q+.34*fall);
      shape("M12 -23Q42 -7 37 12L28 9L25 19Q25 -7 12 -23Z",fade(0,-23,0,42,trim,"#3571ab"),edge,1.6);
      shape("M24 -18L29 -24L30 -16L27 -14Z","#f1ffff");
      g.restore();
    }
  }else{
    ellipse(0,0,27,27,edge);ellipse(0,0,25,25,"#60405b");
    ellipse(0,0,22,22,"#202347");
    g.rotate(clock*.25+q*1.4+impact*1.4);
    for(let i=0;i<24;i++){
      g.rotate(Math.PI/12);
      shape(i%6?"M0 -26V-22":"M-3 -24L0 -31L3 -24L0 -19Z",i%6?null:flare,trim,1.2);
    }
    g.beginPath();g.ellipse(0,0,25,12,.12,0,Math.PI*2);g.lineWidth=1;g.strokeStyle=trim;g.stroke();
  }
  g.restore();
  mantle73(echo,clock,q,fall,trim,edge);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);g.translate(12,-28);
    // Na cruz uma mão sobe e outra desce. A faixa acompanha a inclinação real.
    const pose=e.cross73?d*.85:e.line?d*facing*Math.atan(e.slope73||0):-1.15;
    const idle=.38+.11*Math.sin(clock*3);
    g.rotate(casting?idle+(pose-idle)*Math.min(1,.5+q):impact?pose+.5*(1-impact):idle+.75*fall);
    if(echo)shape("M-4 -4L12 -8L7 -1L14 6L1 5Z","#60ceeb",edge,1.5);
    else shape("M-7 -7L13 -5L15 7L3 12L-5 6Z",cloth,edge,1.7);
    shape("M10 -5L12 6",null,trim,2.5);
    ellipse(17+q*4,-1,5,4,edge);ellipse(17+q*4,-2,4,3,trim);
    if(casting||impact){
      g.translate(21+q*5+(echo&&!e.line?5:0),-2);
      glow(0,0,12+7*q,"#ff7143cc");
      if(e.cross73){
        g.rotate(-pose);
        shape("M-5 -5L5 5M-5 5L5 -5",null,"#fff7cf",3);
      }
      else if(e.line)shape("M-6 0L2 -3L15 0L2 3Z","#fff7cf");
      else {ellipse(0,0,4+q*3,4+q*3,"#fff7cf");ellipse(0,0,2+q*3,2+q*3,"#ff603c")}
    }
    g.restore();
  }
  g.save();g.translate(0,fall*6);g.rotate(fall*.19);
  if(echo){
    shape("M-14 -30Q-23 -46 -16 -56L-8 -45L0 -50L8 -45L16 -56Q23 -46 14 -30L0 -19Z",fade(0,-53,0,32,trim,"#3479ab"),edge,2);
    shape("M-14 -40L0 -36L14 -40L10 -30L0 -21L-10 -30Z",edge);
    for(const d of [-1,1])ellipse(7*d,-33,4,breach?.6:2,flare,-d*.45);
    shape("M0 -47L3 -42L0 -38L-3 -42Z",edge);
  }else{
    shape("M-15 -34Q-16 -47 0 -57Q16 -47 15 -34L0 -21Z",cloth,edge,2);
    shape("M-13 -35L0 -46L13 -35L0 -23Z",edge,trim,1.5);
    ellipse(-5,-34,2,breach?.6:3,trim);
    ellipse(6,-35,7,7,edge);ellipse(6,-35,6,6,trim);
    ellipse(6,-35,4.5,4.5,breach?edge:casting?"#d93931":"#126881");
    ellipse(7,-36,3,breach?.6:2,breach?trim:"#fffdda",breach?0:-.65);
  }
  g.restore();
  if(!breach)shape("M0 -26L3 -22L8 -20L3 -18L0 -12L-3 -18L-8 -20L-3 -22Z",flare,edge,1);
  if(hit){
    glow(0,-26,34,"rgba(255,253,220,"+hit+")");
    g.translate(0,-27);g.globalAlpha*=hit;
    for(let i=0;i<7;i++){
      g.rotate(2*Math.PI/7);g.save();g.translate(0,23+(1-hit)*15);
      shape("M-2 0L0 10L2 0Z","#fffbea",trim);g.restore();
    }
  }
  g.restore();
  const {a,e:left}=g.getTransform(),right=g.canvas.width-left;
  if(Math.min(left,right)>-22*a)g.translate(clamp(0,35-left/a,right/a-35),0);
  // Quem escapou para o norte pode estar entre o nome e a barra de brecha.
  const dy=p.y-e.y;
  const y=Math.abs(p.x-e.x)<60&&dy< -20&&dy> -102 ? 21 : -86;
  tag(0,y,e.name,echo?trim:cream);
  box(-30,y+3,60,6,edge);box(-29,y+4,58*clamp(e.hp/e.max,0,1),4,"#ff7869");
  if(breach){
    tag(0,y+20,"Brecha +45%","#9fffd1");
    box(-29,y+22,58,2,edge);box(-29,y+22,58*clamp((e.openUntil-t)/1.28,0,1),2,"#9fffd1");
  }
  g.restore();
}
// Cinco avisos e duas respostas de contato. Uma amostra mono por efeito.
const vesperBank62=[];
function vesperSound62(e){
  const key=e.cross73?4:(e.echo?2:0)+(e.line?1:0);
  vesperPlay73(key);
}
function vesperImpact73(e,missed){
  vesperPlay73(missed?6:5);
}
function vesperPlay73(key){
  if(!mixer||!master||p.mute)return;
  if(!vesperBank62[key]){
    const rate=24000,duration=[.60,.60,.72,.60,.76,.21,.26][key];
    const buf=mixer.createBuffer(1,Math.round(rate*duration),rate);
    const data=buf.getChannelData(0);
    let seed=527,low=0;
    for(let i=0;i<data.length;i++){
      const s=i/rate,w=Math.PI*2,env=Math.sin(Math.PI*s/duration);
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const air=seed/2147483648-1;
      low+=(air-low)*.15;
      if(key===1||key===3){
        // Silvo de metal ascendente. O Eco desce com vibração.
        const a=w*s*(key===3?1880-1060*s:640+970*s);
        data[i]=env*(key===3?.115*Math.sin(a+.85*Math.sin(173*s))+.045*Math.sin(a*1.46):
          .085*Math.sin(a)+.03*Math.sin(2.27*a)+.055*(air-low));
      }else if(key===0||key===2){
        const stretch=key===2?1.2:1,v=s/stretch;
        const u=v-(v<.24?0:v<.41?.24:.41),release=(v<.24?.24:v<.41?.41:.6)-v;
        const a=w*u*(key===2?720-1050*u:350-600*u);
        data[i]=Math.min(1,u*290,release*65)*Math.exp(-19*u)*(.19*Math.sin(a)+.09*Math.sin(a*1.83)+.14*low);
      }else if(key===4){
        // Dois cortes de direções opostas, com uma pausa entre eles.
        const u=s%.38;
        data[i]=Math.sin(Math.PI*u/.38)**2*(.115*Math.sin(w*u*(s<.38?380+1860*u:1790-1860*u))+.07*air);
      }else{
        const a=w*s*(key===5?210-368*s:1120+721*s);
        data[i]=Math.min(1,s*490,(duration-s)*55)*Math.exp(-14*s)*
          (key===5?.23*Math.sin(a)+.26*low:.13*Math.sin(a)+.08*Math.sin(2.31*a));
      }
    }
    vesperBank62[key]=buf;
  }
  const source=mixer.createBufferSource();
  source.buffer=vesperBank62[key];source.connect(master);source.start();
}
