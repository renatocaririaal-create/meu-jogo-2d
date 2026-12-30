// O contorno permanece no limite de dano. Só a trama interna fecha.
function drawDrill69(){
  const d=drill69;
  if(!d||p.vale.zone!==10)return;
  const u=Math.max(0,Math.min(1,d.progress)),line=d.kind==="line";
  const wind=d.phase==="warn",hit=d.phase==="strike",ready=d.phase==="open"&&!d.failed;
  const dark="#20172e",gold="#ffcd72",ice="#80ffec",light=ready?ice:hit?"#fff7c5":"#ff7754";
  g.save();g.lineJoin="round";
  if(wind||hit||ready){
    g.save();g.translate(ready?750:d.x,ready?315:d.y);
    const area=new Path2D();
    if(ready)area.arc(0,0,68,0,Math.PI*2);
    else if(line)area.rect(-140,-40,280,80);
    else area.arc(0,0,96,0,Math.PI*2);
    g.fillStyle=ready?"#0b504d80":wind?"#b5123f92":"#fa4926bd";
    g.fill(area);
    g.lineWidth=5;g.strokeStyle=dark;g.stroke(area);
    g.lineWidth=2.5;g.strokeStyle=ready?ice:"#ffb079";g.stroke(area);
    g.clip(area);
    if(ready){
      g.beginPath();g.arc(0,0,63,-1.57,-1.57+6.283*(1-u));
      g.lineWidth=3;g.strokeStyle="#fafeca";g.stroke();
    }else{
      g.strokeStyle=hit?"#ffe68599":"#ffbbb33d";g.lineWidth=4;
      for(let x=-240;x<240;x+=20){
        g.beginPath();g.moveTo(x,-100);g.lineTo(x+100,100);g.stroke();
      }
      const f=wind?1-u:u;
      g.strokeStyle="#fff8bd";g.lineWidth=hit?7:2;g.beginPath();
      if(line)for(let sign of [-1,1]){
        g.moveTo(-140,sign*f*38);g.lineTo(140,sign*f*38);
      }else g.arc(0,0,f*93,0,Math.PI*2);
      g.stroke();
      for(let i=0;i<12;i++){
        g.save();
        if(line){g.translate(-115+46*(i%6),i<6?-32:32);if(i>=6)g.rotate(Math.PI)}
        else{g.rotate(i*Math.PI/6);g.translate(0,-86)}
        shape("M-7 -4L0 1L7 -4L0 8Z","#fff6ae",dark,1.5);g.restore();
      }
    }
    g.restore();
  }
  // Pés fixos, tronco suspenso e malhos articulados.
  g.translate(750,315);
  if(Math.hypot(p.x-750,p.y-315)<28)g.globalAlpha*=.55;
  ellipse(0,0,29,9,"#17163288");
  for(let side of [-1,1]){
    g.save();g.scale(side,1);
    shape("M4 1L5 -17H14L19 -1L17 3H4Z","#4c465e",dark,2);
    shape("M5 -6L16 -8L19 -3L5 -2Z",gold,dark);
    g.restore();
  }
  const pull=wind?u*u:hit?Math.max(-.55,1-6*u):-.55*(1-u);
  g.translate(0,-24-5*pull);
  g.rotate((line?.15:.04)*pull);
  if(wind&&!line&&u<.18)g.translate(4*Math.sin(70*u)*(1-u/.18),0);
  for(let side of [-1,1]){
    g.save();g.scale(side,1);g.translate(15,-6);
    g.rotate(-.56-(line?.88:1.58)*pull);
    shape("M-4 1H4V17H-4Z","#9cb7c6",dark,2);
    ellipse(0,0,9,9,dark);ellipse(0,0,7,7,gold);ellipse(0,0,4,4,"#985337");
    shape("M-7 10H7L9 23L0 27L-9 23Z","#677994",dark,2);
    shape("M-8 12H8V16H-8Z",gold,dark);
    shape("M-4 20H4",null,light,3);
    g.restore();
  }
  shape("M-15 -10H15L12 8L0 16L-12 8Z","#475976",dark,2);
  shape("M-14 -7L0 0L14 -7L12 0L0 8L-12 0Z",gold,dark);
  shape("M0 -5L7 3L0 12L-7 3Z",light,dark,2);
  g.translate(0,-13+Math.max(0,-pull*6));
  shape("M-11 5V-6L-6 -12H6L11 -6V5L0 9Z","#aa623d",dark,2);
  shape("M-11 -5L-6 -12H6L11 -5Z",gold,dark);
  shape("M-11 -3H11L8 3L0 6L-8 3Z",dark);
  shape("M-7 0L0 2L7 0",null,light,2.6);
  if(hit||ready)for(let i=0;i<7;i++){
    const f=hit?u:(u+i*.37)%1;
    ellipse((i-3)*(6+8*f),-9-22*f,1.6*(1-f),4*(1-f),light,(i-3)*.23);
  }
  g.restore();
}

// Catraca de aviso, impacto abafado e soltura da mola.
const drillBank69=new Map();
function soundDrill69(phase,kind){
  if(!mixer||!master||p.mute)return;
  const key=phase+kind;
  if(!drillBank69.has(key)){
    const warn=phase==="warn",impact=phase==="strike",line=kind==="line";
    const hz=mixer.sampleRate,span=warn?.39:impact?.22:.29;
    const buffer=mixer.createBuffer(1,Math.ceil(hz*span),hz),a=buffer.getChannelData(0);
    let seed=482,low=0;
    for(let i=0;i<a.length;i++){
      seed=seed*16807%2147483647;
      const s=i/hz,n=seed/1073741824-1;
      low+=(n-low)*(line?.38:.16);
      const t=warn?s%(line?.13:.0975):s;
      const envelope=Math.min(1,t*980,(a.length-1-i)*180/hz);
      const metal=Math.sin(t*(line?7240:4800))+ .45*Math.sin(t*(line?11642:8622));
      a[i]=envelope*(warn?(.13*metal+.23*low)*Math.exp(-42*t):
        impact?(.21*Math.sin(s*510+16*(1-Math.exp(-48*s)))+.29*low)*Math.exp(-15*s):
        (.12*metal+.12*(n-low))*Math.exp(-13*s));
    }
    drillBank69.set(key,buffer);
  }
  const source=mixer.createBufferSource();
  source.buffer=drillBank69.get(key);source.connect(master);source.start();
}
