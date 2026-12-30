// A borda indica o alcance. O traço móvel é o relógio do golpe.
function quake64(e){
  const ring=e.ring64,r=e.radius,hole=ring?e.inner64:0,hit=e.impact>0;
  const u=hit?1:1-e.warn/e.windup;
  g.save();g.translate(e.x,e.y);
  const mark=new Path2D();
  mark.arc(0,0,r,0,Math.PI*2);
  if(ring){mark.moveTo(hole,0);mark.arc(0,0,hole,0,Math.PI*2)}
  g.fillStyle=hit?"#ffda6f85":"#ef284672";g.fill(mark,"evenodd");
  g.strokeStyle="#ffe6bb";g.lineWidth=1.5;g.stroke(mark);
  if(ring){
    g.beginPath();g.arc(0,0,hole-2,0,2*Math.PI);
    g.strokeStyle="#77fdd6";g.lineWidth=2;g.stroke();
  }
  for(let i=0;i<12;i++){
    g.rotate(Math.PI/6);
    g.save();
    g.translate(0,-(ring?hole+10:r-9));
    if(ring)g.rotate(Math.PI);
    shape("M-4 3L0 -1L4 3",null,"#ffe3a5",1.9);
    g.restore();
  }
  g.beginPath();g.arc(0,0,ring?r-(r-hole)*u:r*u,0,Math.PI*2);
  g.lineWidth=hit?4:2;g.strokeStyle=hit?"#fff1af":"#ff6054";g.stroke();
  if(hit){
    const k=clamp(e.impact/.2,0,1);
    g.globalAlpha*=k;
    for(let i=0;i<12;i++){
      g.rotate(Math.PI/6);
      const d=(ring?hole:0)+(r-hole)*(.73+.2*(1-k));
      shape("M0 -"+d+"l3 -6l-5 2Z",i%2?"#ffa958":"#fff4c3",ink,.8);
    }
  }
  g.restore();
}
const golemBank64=[];
function golemCue64(e,impact=false){
  if(!mixer||p.mute)return;
  const id=impact?2:e.ring64?1:0;
  if(!golemBank64[id]){
    const hz=24000,buf=mixer.createBuffer(1,hz*.48,hz),out=buf.getChannelData(0);
    let seed=9237,low=0;
    for(let i=0;i<out.length;i++){
      const s=i/hz,u=id===1&&s>=.18?s-.18:s;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      low+=.18*(seed/2147483648-1-low);
      const end=id===1&&s<.18?.18:.48;
      const fade=Math.min(1,400*u,55*(end-s));
      if(impact)out[i]=fade*Math.exp(-10*s)*(.23*low+.13*Math.sin(6.283*s*(154-115*s))+.043*Math.sin(6.283*s*(462-345*s)));
      else{
        // A segunda batida desce para reforçar a leitura de fora para dentro.
        const phase=u*2*Math.PI*(id?(s>=.18?635:840)-300*u:360+520*u);
        out[i]=(id?.86:1)*fade*Math.exp(-(id?18:13)*u)*(.13*Math.sin(phase)+.072*Math.sin(phase*2.54)+.04*low);
      }
    }
    golemBank64[id]=buf;
  }
  const source=mixer.createBufferSource();
  source.buffer=golemBank64[id];source.connect(master);source.start();
}
