// O relógio do ataque também move as marcas no piso. Os contornos ficam fixos.
function vesperMark62(e,q,impact){
  g.save();
  g.beginPath();g.rect(vesperGate62,0,930-vesperGate62,560);g.clip();
  g.translate(e.tx,e.ty);
  const light=impact?"#fff9dd":"#ffdf94";
  if(impact)g.globalAlpha*=impact;
  const area=new Path2D();
  if(e.line)area.rect(vesperGate62-e.tx,-28,930-vesperGate62,56);
  else area.arc(0,0,e.radius,0,Math.PI*2);
  g.fillStyle=impact?"#ffbb655e":"#ff314e70";g.fill(area);
  g.strokeStyle="#8b1634";g.lineWidth=3;g.stroke(area);
  g.strokeStyle=light;g.lineWidth=1.25;g.stroke(area);
  g.clip(area);
  if(e.line){
    const half=impact?28*impact:28*q;
    g.fillStyle=impact?"#fff6c7bf":"#ff584d7a";
    g.fillRect(-e.tx,-half,930,2*half);
    for(const d of [-1,1]){
      g.save();g.scale(1,d);g.translate(0,half);
      for(let x=225;x<930;x+=36){
        g.save();g.translate(x-e.tx,0);
        shape("M-5 -5L0 0L5 -5",null,light,1.7);
        g.restore();
      }
      g.restore();
    }
  }else{
    const r=e.radius*(impact?impact:q);
    g.beginPath();g.arc(0,0,r,0,Math.PI*2);
    g.fillStyle=impact?"#fff6c7bf":"#ff584d7a";g.fill();
    g.strokeStyle=light;g.stroke();
    for(let i=0;i<8;i++){
      g.rotate(Math.PI/4);
      g.save();g.translate(0,e.radius);
      shape(e.repeat62?"M-5 0L-3 -8L-1 0ZM1 0L3 -8L5 0Z":"M-3 0L0 -9L3 0Z",light);g.restore();
    }
  }
  g.restore();
}

function vesperArt62(e){
  const casting=e.wind>0,breach=e.openUntil>t,echo=e.echo;
  const q=casting?clamp(1-e.wind/e.delay,0,1):0;
  const hit=clamp((e.flash||0)/.16,0,1);
  const impact=clamp(1-(t-(e.impact??-10))/.22,0,1);
  const trim=echo?"#9bfff4":"#ffd374",cloth=echo?"#305e8d":"#653b92";
  const dark=echo?"#162f55":"#311f59",edge="#141832";
  const flare=casting?"#ff754e":breach?"#89ffc4":trim;
  if(casting||impact)vesperMark62(e,q,impact);
  g.save();g.translate(e.x,e.y);g.lineJoin="round";
  ellipse(0,0,22,5,"#10173289");
  g.save();
  const facing=((casting||impact)?e.tx:p.x)<e.x?-1:1;
  g.scale(facing,1);
  g.translate(-hit*6+impact*4,-5+Math.sin(3*t)*1.5-q*4+(breach?5:0));
  g.rotate(-.18*hit+.14*impact);
  // Círculo graduado e meridiano de latão. Só as luas sobrevivem no Eco.
  g.save();g.translate(0,breach?-29:-33);g.rotate(breach?.14:.11*Math.sin(t*2));
  glow(0,0,45,flare+"63");
  if(echo){
    for(const d of [-1,1]){
      g.save();g.scale(d,1);g.translate(3*Math.sin(t*4)+q*4,0);
      shape("M14 -24Q43 -2 16 20Q35 -4 14 -24Z",trim,edge,1.2);
      shape("M23 -20L28 -26L29 -18L26 -16Z","#f1ffff");
      g.restore();
    }
  }else{
    ellipse(0,0,27,27,edge);ellipse(0,0,25,25,"#60405b");
    ellipse(0,0,22,22,"#202347");
    g.rotate(t*.25+q*1.4);
    for(let i=0;i<24;i++){
      g.rotate(Math.PI/12);
      shape(i%6?"M0 -26V-22":"M-3 -24L0 -31L3 -24L0 -19Z",i%6?null:flare,trim,1.2);
    }
    g.beginPath();g.ellipse(0,0,25,12,.12,0,Math.PI*2);g.lineWidth=1;g.strokeStyle=trim;g.stroke();
  }
  g.restore();
  // Manto com forro em sombra e pontas soltas na segunda aparição.
  shape(echo?"M0 -43Q-20 -38 -25 1L-15 -9L-10 3L-4 -6L4 2L14 -9L23 -1Q19 -38 0 -43Z":
    "M0 -43Q-17 -42 -25 -3Q0 7 25 -3Q17 -42 0 -43Z",dark,edge,2);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    shape("M0 -30L14 -32L19 -7L9 -3Z",cloth);
    shape("M2 -26L10 -5L18 -9",null,trim,1.4);
    if(echo)ellipse(16,3+Math.sin(t*4+d)*2,1.5,3,trim,d*.3);
    // Braços abertos traçam a faixa. Mãos altas fecham o círculo.
    g.translate(12,-28);g.rotate(breach?.8:casting?(e.line?-.18:-.87)*q-.35:.26+Math.sin(t*3)*.1);
    shape("M-7 -7L13 -5L15 7L3 12L-5 6Z",cloth,edge,1.7);
    shape("M10 -5L12 8",null,trim,3);
    ellipse(17,-1,5,4,edge);ellipse(17,-2,4,3,trim);
    if(casting){
      glow(20,-2,12+7*q,"#ff7143cc");
      if(e.line)shape("M15 -2L22 -5L33 -2L22 1Z","#fff7cf");
      else {ellipse(22,-2,4+q*3,4+q*3,"#fff7cf");ellipse(22,-2,2+q*3,2+q*3,"#ff603c")}
    }
    g.restore();
  }
  g.save();g.translate(0,breach?6:0);
  shape("M-15 -34Q-16 -47 0 -57Q16 -47 15 -34L0 -21Z",cloth,edge,2);
  shape("M-13 -35L0 -46L13 -35L0 -23Z",edge,trim,1.5);
  // Ocular de luneta e fivela estelar.
  ellipse(-5,-34,2,breach?.6:3,trim);
  ellipse(6,-35,7,7,edge);ellipse(6,-35,6,6,trim);
  ellipse(6,-35,4.5,4.5,breach?edge:casting?"#d93931":"#126881");
  ellipse(7,-36,3,breach?.6:2,breach?trim:"#fffdda",breach?0:-.65);
  g.restore();
  if(!breach)shape("M0 -26L3 -22L8 -20L3 -18L0 -12L-3 -18L-8 -20L-3 -22Z",flare,edge,1);
  if(hit)glow(0,-26,34,"rgba(255,253,220,"+hit+")");
  g.restore();
  // Nas laterais, desloque apenas a legenda enquanto o corpo estiver visível.
  const {a,e:left}=g.getTransform(),right=g.canvas.width-left;
  if(Math.min(left,right)>-22*a)g.translate(clamp(0,35-left/a,right/a-35),0);
  const y=-86;
  tag(0,y,e.name,echo?trim:cream);
  box(-30,y+3,60,6,edge);box(-29,y+4,58*clamp(e.hp/e.max,0,1),4,"#ff7869");
  if(breach)tag(0,y+20,"Brecha","#9fffd1");
  g.restore();
}

// Dois ruídos ressonantes mono, gerados uma vez por tipo de aviso.
const vesperBank62=[];
function vesperSound62(e){
  if(!mixer||p.mute)return;
  const key=e.line?1:0;
  if(!vesperBank62[key]){
    const rate=24000,buf=mixer.createBuffer(1,rate*.6,rate);
    const data=buf.getChannelData(0);
    let seed=527,low=0;
    for(let i=0;i<data.length;i++){
      const s=i/rate;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const air=seed/2147483648-1;
      low+=(air-low)*.15;
      if(e.line){
        // O assobio sobe numa única passagem.
        const a=2*Math.PI*s*(640+970*s);
        data[i]=Math.sin(Math.PI*s/.6)*(.085*Math.sin(a)+.03*Math.sin(2.27*a)+.055*(air-low));
      }else{
        // Três batidas cada vez mais próximas.
        const u=s-(s<.24?0:s<.41?.24:.41);
        const release=(s<.24?.24:s<.41?.41:.6)-s;
        const a=2*Math.PI*u*(350-600*u);
        data[i]=Math.min(1,u*290,release*65)*Math.exp(-24*u)*(.16*Math.sin(a)+.08*Math.sin(a*1.83)+.14*low);
      }
    }
    vesperBank62[key]=buf;
  }
  const source=mixer.createBufferSource();
  source.buffer=vesperBank62[key];source.connect(master);source.start();
}
