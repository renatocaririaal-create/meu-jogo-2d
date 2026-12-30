// Apêndices atrás do tronco, ancorados na mesma origem que as patas.
function forestMantle63(e,x,y){
  const frog=e.id===0;
  if(!frog&&e.id!==1)return;
  const face=(frog||!(e.warn>0)?p.x:e.mark.x)>x?1:-1;
  const phase=e.warn>0?1-e.warn/e.duration:0;
  const lift=e.jump||0;
  const load=Math.sin(Math.PI*clamp(phase/(frog?.5:.4),0,1));
  const walk=e.walking?Math.sin(t*12+e.id):0;
  const hit=clamp((e.flash||0)/.14,0,1);
  const limp=e.stunned>0;
  const edge="#152743";
  g.save();g.translate(x,y-lift-2*Math.abs(walk));g.scale(face,1);
  g.translate(-hit*4,0);g.rotate(-hit*.24+(limp?.13:0));
  if(frog){
    // A cauda de geodo abre o leque no recuo e dobra no salto.
    g.translate(-10,-8);
    for(let k=-1;k<=1;k++){
      g.save();g.rotate(k*(.34+.32*load)+.09+.21*load+.08*walk+.23*hit+lift*.015+(limp?.35:0));
      g.scale(1+(k===0?.17:0)+.08*load,1);
      shape("M0 3L-10 4L-19 0L-11 -4L0 -4Z",hit>.65?"#fff":"#329ada",edge,1.2);
      shape("M-17 0L-11 -3L-4 0L-9 2Z",e.bracing63?"#ffdd83":"#aeffff");
      shape("M-17 0L-11 -3L-8 -1Z","white");
      if(e.bracing63)ellipse(-13,0,2,1.5,"#fff8ca");
      g.restore();
    }
  }else{
    g.translate(-3,-7);
    for(const s of [-1,1]){
      g.save();g.scale(s,1);g.rotate(Math.sin(t*4+s)*.07+load*.15+(e.cover63?-.45:0));
      shape("M0 0Q18 11 28 -12L22 -10L23 -13Q9 -12 0 0Z","#38a350",edge,1.2);
      shape("M3 0Q14 -2 25 -10Q15 2 3 0Z","#d1f77c");
      shape("M17 -4Q19 -11 27 -11L23 -6Z","#fabe52");
      g.restore();
    }
  }
  g.restore();
}
// A bolsa vocal infla durante o recuo do saltador.
function forestAccent63(e,x,y){
  if(e.id!==0&&e.id!==1)return;
  const frog=e.id===0,u=e.warn>0?1-e.warn/e.duration:0;
  const face=(frog||!(e.warn>0)?p.x:e.mark.x)>x?1:-1;
  const hit=clamp((e.flash||0)/.14,0,1);
  const step=e.walking?Math.sin(12*t+e.id):0;
  const limp=e.stunned>0;
  g.save();g.translate(x,y-(e.jump||0)-2*Math.abs(step));g.scale(face,1);
  g.translate(-hit*4,0);g.rotate(-hit*.24+(limp?.13:0));
  if(frog){
    const coil=Math.sin(Math.PI*clamp(u/.5,0,1));
    const breath=e.bracing63?coil:.08+.08*Math.sin(5*t);
    const lift=(e.jump||0)*4/18-coil*5-(e.landing||0)*16-(limp?4:0)+Math.sin(5*t)*.7;
    g.translate(14,-8-lift);
    ellipse(0,0,4+3*breath,3+2*breath,e.bracing63?"#ffd35d":"#adefe1");
    ellipse(1,-1,1.5,.7,"#ffffdf");
  }else{
    const load=Math.sin(Math.PI*clamp(u/.4,0,1));
    const kick=Math.max(0,1-Math.abs(u-.43)*10);
    g.translate(2-5*load+6*kick+Math.sin(4*t)*1.5,-23+5*load+(limp?9:0));
    g.rotate(limp?.6:-.12-.22*load+.14*kick);
    // Antera curva com pólen acumulado e disparo de esporos.
    g.translate(-8,-9);g.rotate(.15*Math.sin(7*t)+kick*.7+hit*.6);
    shape("M0 0Q-6 -8 5 -9",null,"#172635",3);
    shape("M0 0Q-6 -8 5 -9",null,"#faffaa",1.2);
    ellipse(5,-9,3.5+load,2.9+load,"#172635");
    ellipse(5,-9,2.5+load,1.9+load,load>.01?"#efff71":"#ffb355");
    ellipse(4,-10,1,.7,"#ffffee");
    if(kick)for(let j=0;j<3;j++)ellipse(7+kick*5,-9-3*j,1,1,"#ffef8f");
  }
  g.restore();
}

// Quatro avisos curtos. Ruído filtrado para as bocas, estalos de pedra para os saltadores.
const forestBank63=[];
function forestCue63(e){
  if(!mixer||p.mute)return;
  const id=e.id;
  if(!forestBank63[id]){
    const hz=24000,buf=mixer.createBuffer(1,hz*.36,hz),out=buf.getChannelData(0);
    let seed=1881+id*127,low=0,air=0;
    for(let i=0;i<out.length;i++){
      const s=i/hz;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const noise=seed/2147483648-1;
      low+=.23*(noise-low);
      if(id%2){
        const phase=2*Math.PI*s*((id===1?870:1440)+750*s);
        air+=.63*(noise-air);
        out[i]=Math.sin(Math.PI*s/.36)*(.072*(air-low)+.037*Math.sin(phase));
      }else{
        const u=id===2&&s>=.16?s-.16:s;
        const phase=2*Math.PI*u*(id===0?480:710);
        out[i]=Math.min(1,250*u,100*((id===2&&s<.16?.16:.36)-s))*Math.exp(-22*u)*(.13*Math.sin(phase)+.068*Math.sin(2.39*phase)+.056*low);
      }
    }
    forestBank63[id]=buf;
  }
  const src=mixer.createBufferSource();
  src.buffer=forestBank63[id];src.connect(master);src.start();
}
