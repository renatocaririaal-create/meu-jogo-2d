// A mira usa as dimensões do próprio golpe, em coordenadas do mundo.
function sentinelMark67(e,bat,u,impact,wing){
  g.save();g.translate(e.tx,e.ty);
  const r=e.radius,core=e.core||0;
  if(e.wind>0){
    ellipse(0,0,r,r,"#ab123bbe");
    g.beginPath();g.arc(0,0,r,0,Math.PI*2);
    g.strokeStyle="#521f38";g.lineWidth=4;g.stroke();
    g.beginPath();g.arc(0,0,r,-Math.PI/2,Math.PI*(2*u-.5));
    g.strokeStyle="#fff0a0";g.lineWidth=3;g.stroke();
    if(bat){
      g.rotate(Math.atan2(e.ty-e.startY,e.tx-e.startX)||0);
      g.translate(6*u-4,0);shape("M-14 -6L-6 0L-14 6M-4 -9L7 0L-4 9",null,"#ffe9ac",3);
    }else{
      ellipse(0,0,core,core,"#96ffe1");
      ellipse(0,0,core-2,core-2,"#136963");
      shape("M0 -8L6 -6L5 2Q4 5 0 8Q-4 5 -5 2L-6 -6Z","#c4ffed",ink);
      for(let i=0;i<8;i++){
        g.rotate(Math.PI/4);
        g.save();g.translate(0,r-4-u*6);
        shape("M-4 1L0 -5L4 1L0 -1Z","#ffd694");g.restore();
      }
    }
  }else{
    g.globalAlpha*=1-impact/.24;
    for(let j=0;j<12;j++){
      g.rotate(Math.PI/6);
      const d=(bat?6:core)+impact*83+j%2*5;
      ellipse(0,d,1.9,5,bat?wing:"#ffd278",bat?.6:0);
      ellipse(2,d+6,1.1,1.8,"#fffada");
    }
  }
  g.restore();
}
function batArt67(e,u,spent,flash,wing,ice,lift){
  const dark=ice?"#235989":"#593784",light=ice?"#b4ffff":"#ffd2ef";
  g.translate(0,-12-lift);
  const dive=Math.max(0,(u-.58)/.42);
  if(dive>0)for(const d of [-1,1])ellipse(12*d,-17,1,13*dive,light,d*.33);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    g.rotate(spent?.45:e.wind>0?-.54+.94*dive:.46*Math.sin(t*12));
    g.scale(spent?.66:1-.36*dive,spent?.8:1);
    shape("M3 -1Q12 -22 24 -16Q37 -15 43 -3Q32 -6 33 8Q24 1 20 13Q16 7 6 11Z",dark,ink,2);
    shape("M6 0Q12 -15 22 -14Q34 -13 39 -6L24 -10L29 2L21 -8L19 7L17 -6L8 6Z",wing);
    shape("M5 0Q15 -23 38 -9M19 -14L20 9M19 -14L32 5",null,light,1.3);
    shape("M16 -14L18 -21L21 -15Z",cream,ink);
    g.restore();
  }
  shape("M-9 -3Q-16 -12 -12 -19L-3 -10H3L12 -19Q16 -12 9 -3L12 4L6 3L0 15L-6 3L-12 4Z",flash?"#cb6582":"#302643",ink,1.8);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    shape("M6 -9L11 -15L9 -6ZM0 -5L10 -7L5 -4Z",wing);
    ellipse(5,-1,3,2,e.wind>0?"#ff693d":"#87edff",-.3);
    ellipse(5,-1,1,1.5,"#fffedd");
    shape("M1 4L5 3L4 9Z","#fff1cf");g.restore();
  }
}
function scorpionArt67(e,u,spent,flash,impact){
  const gold=p.vale.zone===4?"#ffbd49":"#ff7842",shell="#913f37";
  const reach=impact<.22?1-impact/.22:0;
  const x=reach?(e.tx-e.x-10)*reach:Math.sin(t*3)*6+6;
  const y=reach?(e.ty-e.y-13)*reach:-44-u*14+(spent?19:0);
  g.beginPath();g.moveTo(0,-10);g.quadraticCurveTo(x*.5-35,y*.5-29,x,y);
  g.strokeStyle=ink;g.lineWidth=6;g.stroke();
  for(let j=0;j<=9;j++){
    const f=j/9,b=f*(1-f),a=f*x-70*b,h=f*y-10*(1-f)-48*b;
    ellipse(a,h,5,5,ink);ellipse(a,h-.4,4,3.7,shell);
    ellipse(a-1,h-1.6,2.8,1.6,gold);
  }
  g.save();g.translate(x,y);
  shape("M-5 0L0 -6L8 -4Q15 1 10 13Q8 6 0 5Z",gold,ink,2);
  shape("M1 -3L7 -2L10 4Z",e.wind>0?"#fff8bf":"#fce7ac");g.restore();
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    for(let i=0;i<3;i++){
      g.save();g.translate(8,-12+i*5);
      g.rotate(spent?.35:i*.17-.2+.13*Math.sin(t*14+i*3+d));
      shape("M0 0L11 -4L17 4L11 0L1 4Z",shell,ink,1.6);g.restore();
    }
    g.translate(19,-16+5*Number(spent));g.rotate(spent?.96:u*-.54+.13*Math.sin(t*5));
    shape("M-5 6Q-11 -4 -3 -14L0 -3L9 -13Q16 3 3 8Z",gold,ink,2);
    shape("M-5 3Q5 5 9 -6Q11 6 2 6Z",shell);
    shape("M-5 -8L-3 1L-6 0ZM4 -4L9 -10L8 -7Z",cream);g.restore();
  }
  shape("M-10 -18L0 -22L10 -18L13 -8L7 0L0 3L-7 0L-13 -8Z",flash?"#e15332":shell,ink,2);
  shape("M-10 -16L0 -19L10 -16L0 -12Z",gold);
  shape("M-6 -5L-3 2L-1 -5H1L3 2L6 -5Z",cream,ink);
  for(const d of [-1,1])ellipse(5*d,-9,3,2,"#fff195",-.3*d);
}
const sentinelBank67=new Map();
function sentinelSound67(e,phase){
  if(!mixer||p.mute)return;
  const key=e.id+phase,bat=e.id===0;
  if(!sentinelBank67.has(key)){
    const b=mixer.createBuffer(1,9600,24000),out=b.getChannelData(0);
    let seed=39,air=0;
    for(let i=0;i<out.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const s=i/24000,n=seed/2147483648-1;
      air+=.24*(n-air);
      const env=Math.min(1,s*360,(.4-s)*45);
      const wing=.35*air*Math.exp(-7*s),thud=.21*Math.sin(6.283*s*(144-150*s))*Math.exp(-16*s);
      const chirp=.11*Math.sin(6.283*s*(680+1400*s)+1.3*Math.sin(96*s))*Math.exp(-5*s);
      const q=s%.086,rattle=(.21*n+.1*Math.sin(9740*q))*Math.min(1,q*820)*Math.exp(-57*q-3*s);
      out[i]=env*(phase==="warn"?(bat?chirp+wing:rattle):
        phase==="hit"?thud+(bat?wing:rattle):
        phase==="miss"?(bat?wing:.62*rattle):
        (bat?chirp:rattle)*.6+.12*Math.sin(6090*s)*Math.exp(-11*s));
    }
    sentinelBank67.set(key,b);
  }
  const node=mixer.createBufferSource();node.buffer=sentinelBank67.get(key);node.connect(master);node.start();
}

// Reponha só a borda do centro seguro sobre os corpos, preservando os rostos.
function sentinelRim67(){
  for(const e of valeFoes){
    if(e.id!==2||!(e.wind>0&&e.core>0))continue;
    g.save();
    const spare=(x,y,w,h)=>{
      g.beginPath();
      g.rect(e.tx-e.core-3,e.ty-e.core-3,2*e.core+6,2*e.core+6);
      g.ellipse(x,y,w,h,0,0,2*Math.PI);
      g.clip("evenodd");
    };
    spare(p.x,p.y-24,11,9);
    if(p.party)spare(ally.x,ally.y-24,10,9);
    if(foxActive()&&!crossing)spare(spiritFox.x+6*spiritFox.face,spiritFox.y-11,9,7);
    g.beginPath();g.arc(e.tx,e.ty,e.core,0,Math.PI*2);
    g.strokeStyle="#073436";g.lineWidth=3.2;g.stroke();
    g.strokeStyle="#96ffe1";g.lineWidth=1.7;g.stroke();
    g.restore();
  }
}
