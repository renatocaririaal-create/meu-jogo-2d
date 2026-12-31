// Sinais da praia. O desenho só lê a simulação e nunca decide acertos.
let shellState70;
const tideBank70=new Map();
function tideSound70(kind){
  if(p.mute||!mixer||!master)return;
  if(!tideBank70.has(kind)){
    const duration={ring:.23,lane:.21,surf:.33,slam:.26,stop:.17,pearl:.29,chip:.1}[kind];
    const buf=mixer.createBuffer(1,Math.round(duration*24000),24000),a=buf.getChannelData(0);
    let seed=113,low=0;
    for(let i=0;i<a.length;i++){
      const s=i/24000,u=s/duration,w=6.283185*s;
      seed=seed*16807%2147483647;
      const noise=seed/1073741824-1;
      low+=.19*(noise-low);
      const shell=Math.sin(w*(370-97*u))+.46*Math.sin(w*881);
      const thud=Math.sin(w*(158-65*u));
      let v;
      switch(kind){
        case "ring": v=(thud+.65*low)*Math.exp(-4*u);break;
        case "lane": v=(shell+.25*noise)*Math.exp(-42*(s%.105))*Math.min(1,(s%.105)*500,(.105-s%.105)*500);break;
        case "surf": v=(low*2+.23*noise)*Math.sin(Math.PI*u);break;
        case "slam": v=(thud*1.25+low*1.3)*Math.exp(-5*u);break;
        case "stop": v=(.7*shell+noise)*Math.exp(-6*u);break;
        case "pearl": v=(Math.sin(w*1121)+.37*Math.sin(w*2471))*Math.exp(-4*u)*.66;break;
        case "chip": v=(.7*noise+.56*shell)*Math.exp(-6*u);break;
      }
      a[i]=.19*v*Math.min(1,i/60,(a.length-1-i)/160);
    }
    tideBank70.set(kind,buf);
  }
  const source=mixer.createBufferSource();
  source.buffer=tideBank70.get(kind);source.connect(master);source.start();
}
function shellAudio70(b){
  const old=shellState70,phase=b.warn>0?(b.turn%2?"lane":"ring"):b.dash70>0?"surf":b.impact70>0?(b.turn%2?"slam":"stop"):"";
  const open=b.open70>0,flash=b.flash>0;
  shellState70={b,phase,open,flash};
  if(phase&&(old?.b!==b||old.phase!==phase))tideSound70(phase);
  if(open&&(old?.b!==b||!old.open))tideSound70("pearl");
  if(flash&&(old?.b!==b||!old.flash))tideSound70("chip");
}
function sand70(b,line,charge,dash,slam){
  const dir=b.dir70||1,dy=b.ty-b.y,length=Math.abs((b.end70??b.x)-b.x);
  g.save();g.beginPath();g.rect(770-b.x,-540,350,1080);g.clip();
  if(b.warn>0||dash){
    const zone=new Path2D();
    if(line){
      g.translate(0,dy);g.scale(dir,1);
      zone.rect(-22,-22,length+44,44);
    }else zone.arc(0,0,71,0,Math.PI*2);
    g.fillStyle=dash?"#fa552eca":charge>.76?"#c91b3cba":"#cb234779";g.fill(zone);
    g.strokeStyle="#471f37";g.lineWidth=5;g.stroke(zone);
    g.strokeStyle="#ffecac";g.lineWidth=2;g.stroke(zone);g.clip(zone);
    if(line){
      for(let x=32+(t*88)%33;x<length+20;x+=33){
        g.save();g.translate(x,0);shape("M-9 -12L6 0L-9 12L-3 0Z",cream,ink,1.6);g.restore();
      }
      for(const d of [-1,1])box(-22,d*18-1.5,(length+44)*(dash?1:charge),3,goldPort);
    }else{
      g.beginPath();g.arc(0,0,66,-Math.PI/2,(2*charge-.5)*Math.PI);
      g.strokeStyle=goldPort;g.lineWidth=4;g.stroke();
      for(let i=0;i<8;i++){
        g.rotate(Math.PI/4);g.save();g.translate(0,-55-charge*4);
        shape("M-8 6L0 -5L8 6L0 2Z",cream,ink,1.5);g.restore();
      }
    }
  }else if(slam){
    g.globalAlpha*=slam;
    for(let i=0;i<14;i++){
      g.rotate(Math.PI/7);
      ellipse(0,12+(1-slam)*(line?43:59),2,4+i%4,i%2?cream:"#86f9ed");
    }
  }
  g.restore();
  if(dash){
    g.save();g.scale(dir,1);
    for(let i=0;i<5;i++){
      const x=-48-((t*310+i*17)%55);
      ellipse(x,-32+i*9,12+i*3,1.6,i%2?cream:"#b7fffe");
    }
    g.restore();
  }
}
