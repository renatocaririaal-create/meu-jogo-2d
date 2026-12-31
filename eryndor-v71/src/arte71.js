// O centro da sombra continua em (x,y). A marca e o dano pertencem ao combate.
function fera71(e,x,y){
  const u=e.warn>0?1-e.warn/e.duration:0,air=(e.jump||0)/18;
  const hit=clamp((e.flash||0)/.14,0,1),down=e.stunned>0;
  const sign=e.id===3?amberFacing(e):((e.warn>0?e.mark:p).x>x?1:-1);
  const step=e.walking?Math.sin(t*13+e.id):0;
  ellipse(x,y,16-5*air,4-air,"#10223768");
  g.save();g.translate(x,y-18*air);g.scale(sign,1);g.translate(-4*hit,0);g.rotate(-.23*hit);
  if(e.id===2)flanco71(e,u,air,hit,down,step);
  else vespa71(e,u,hit,down);
  g.restore();
}
function flanco71(e,u,air,hit,down,step){
  const line="#251b43",lilac=hit>.6?"white":"#eabfff";
  const coil=Math.sin(Math.PI*clamp(u/.44,0,1));
  const low=down?1:Math.max(coil,(e.landing||0)*4);
  // Patas alternadas, com os pés apoiados na compressão.
  for(const d of [-1,1]){
    g.save();g.scale(d,1);g.translate(9,-6-Math.max(0,d*step)*4);
    g.rotate(-air*.88+low*.18);
    shape("M-4 2Q1 -15 10 -8Q16 -4 8 2L15 5L11 7H0Z","#7853bc",line,1.5);
    shape("M1 4L8 2L13 5H1Z",lilac);
    g.restore();
  }
  g.translate(0,3*low-2*Math.abs(step)+.8*Math.sin(6*t));
  for(const d of [-1,1]){
    g.save();g.scale(d,1);g.translate(8,-16);
    g.rotate(.44+low*.85-air*.64+.05*Math.sin(8*t));
    shape("M-5 2Q1 -5 0 -22L6 -15L9 -20Q14 -3 3 4Z",lilac,line,1.5);
    shape("M0 1L3 -13L5 -8L9 -13Q8 0 0 1Z","#7649c5");
    g.restore();
  }
  shape("M-16 -10L-13 -24L0 -20L13 -24L16 -10Q12 0 0 0Q-12 0 -16 -10Z",fade(0,-23,0,22,hit>.6?"white":"#a278f8","#493579"),line,1.6);
  shape("M-13 -19L0 -13L13 -19L10 -7L0 -9L-10 -7Z",line);
  shape("M-9 -6Q0 -9 9 -6Q0 3 -9 -6Z","#fff3dd");
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    shape(down||hit>.6?"M4 -11H10V-10H4Z":"M3 -12L11 -16L9 -10L5 -10Z",u?"#ff8744":"#fff693");
    g.restore();
  }
  g.save();g.translate(0,-19-4*coil);g.scale(1,e.flank||1);
  shape("M-6 -4L0 -1L6 -4L0 5Z",e.warn>0?"#ffed65":lilac,line,1.3);g.restore();
}
function vespa71(e,u,hit,down){
  const line="#391a33",gold="#ffcc50",red=hit>.6?"white":"#f66530";
  const dive=e.seedRun?clamp((e.seedRun.age-.37)*5,0,1):0;
  const load=u<.4?u/.4:0,recoil=u>=.4?Math.max(0,1-(u-.4)*6):0;
  g.translate(-5*recoil,down?-9:-25+10*dive+2*Math.sin(t*6));
  g.rotate(down?.19:.32*dive-.1*load);
  for(const d of [-1,1]){
    g.save();g.translate(-3,-4);g.scale(d,1);
    g.rotate(down?1.8:.43+.32*Math.sin(t*26+d*.6)+load*.32);
    shape("M0 0Q-5 -15 7 -22L10 -12L14 -14Q13 -3 0 2Z","#fff2bde6",line,1.25);
    shape("M0 0L6 -17M3 -8L10 -10",null,"#bf6227",1);g.restore();
    g.save();g.translate(2*d,4);g.rotate(.37*d-.45*dive);
    shape("M0 0L-3 6L1 9",null,line,2);g.restore();
  }
  g.save();g.translate(-6,0);g.rotate(.16*Math.sin(t*8)-.35*dive);
  shape("M-23 7L-16 -2Q-9 -13 2 -6L2 5Q-7 11 -15 5Z",gold,line,1.6);
  shape("M-15 -3L-10 -7L-8 7L-12 6Z",line);g.restore();
  shape("M2 -7Q10 -18 20 -14",null,line,2);ellipse(20,-14,2.4,2.4,line);ellipse(20,-14,1.6,1.6,gold);
  ellipse(2,0,12,10,line);ellipse(2,0,10.5,8.5,red);
  shape("M-8 -5L9 -3L3 4L-3 3Z",line);
  shape(down||hit>.6?"M-2 0H5V1H-2Z":"M-3 -3L6 -2L2 2L-1 1Z","#fff9c6");
  g.translate(11,1);g.rotate(-.16*load);
  shape("M-2 -3L10 -7V7L-2 3Z","#bc3543",line,1.5);
  ellipse(10,0,5,8,line);ellipse(10,0,3.5,6,gold);ellipse(10,0,2,4,line);
  if(load){
    glow(11,0,16*load,"#ff963b");
    ellipse(11,0,6*load,6*load,"#ffea67");ellipse(12,-1,3*load,3*load,"white");
  }
}
const banco71=new Map();
function aviso71(e){
  if(p.mute||!mixer||!master||(e.id!==2&&e.id!==3))return;
  if(!banco71.has(e.id)){
    const hz=24000,b=mixer.createBuffer(1,hz*.32,hz),a=b.getChannelData(0);
    for(let i=0;i<a.length;i++){
      const s=i/hz,u=s/.32,w=2*Math.PI;
      if(e.id===2){
        const v=s%.16,phase=w*v*(430-750*v);
        a[i]=.146*Math.min(1,v*260,(.16-v)*140)*Math.exp(-21*v)*(Math.sin(phase)+.45*Math.sin(2.31*phase));
      }else{
        const phase=w*s*(510+680*s);
        a[i]=.106*Math.sin(Math.PI*u)*Math.sin(phase+.83*Math.sin(phase*1.97))*(.74+.26*Math.sin(w*41*s));
      }
    }
    banco71.set(e.id,b);
  }
  const src=mixer.createBufferSource();
  src.buffer=banco71.get(e.id);src.connect(master);src.start();
}
