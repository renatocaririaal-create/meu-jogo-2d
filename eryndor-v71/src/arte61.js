// Dois efeitos mono curtos. Síntese no primeiro uso, sem temporizadores de parede.
const ridgeBank61={};
function ridgeSound61(e){
  if(!mixer||p.mute)return;
  const orc=e.id===4;
  if(!ridgeBank61[e.id]){
    const rate=24000,buf=mixer.createBuffer(1,rate*(orc?.78:.32),rate);
    const data=buf.getChannelData(0),starts=[0,.108];
    let seed=181,low=0;
    for(let i=0;i<data.length;i++){
      const u=i/rate;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const noise=seed/2147483648-1;
      low+=(noise-low)*.12;
      if(orc){
        // Esforço grave crescente, com atrito no cabo.
        const phase=6.283185*(86*u+44*u*u)+.4*Math.sin(56*u);
        data[i]=Math.pow(Math.sin(Math.PI*u/.78),.7)*(.073*Math.sin(phase)+.060*Math.sin(2*phase)+.023*Math.sin(3*phase)+.13*low);
      }else{
        // Dois estalos de osso, com ressonâncias metálicas inarmônicas.
        for(const start of starts){
          const v=u-start;
          if(v<0)continue;
          const phase=6.283185*v*(start?1150:820);
          data[i]+=Math.min(1,v*700)*Math.exp(-29*v)*(.138*Math.sin(phase)+.08*Math.sin(phase*2.36)+.135*noise*Math.exp(-130*v));
        }
      }
    }
    ridgeBank61[e.id]=buf;
  }
  const source=mixer.createBufferSource();
  source.buffer=ridgeBank61[e.id];source.connect(master);source.start();
}
function ridgeSkin61(e){
  const orc=e.id===4,wind=e.wind>0,hit=clamp((e.flash||0)/.15,0,1);
  const q=wind?clamp(1-e.wind/e.delay,0,1):0;
  const slam=clamp(1-(t-(e.impact??-10))/.28,0,1);
  const step=e.walking&&!wind&&!(e.stun>0)&&!slam?Math.sin(t*11):0;
  const bob=Math.sin(t*4)*.7-Math.abs(step)*1.6+slam*3;
  g.save();
  g.lineJoin="round";
  const facing=(wind||slam||e.stun>0)&&e.mark?e.mark:p;
  if(facing.x<e.x)g.scale(-1,1);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);g.translate((orc?8:5)+step*d,Math.min(step*d*3,0));
    shape("M-3 -12H3L2 -4L5 -2V1H-3Z",orc?"#593437":"#ece1c8",ink,1.6);
    if(orc)box(-3,-6,6,2,"#dea652");
    g.restore();
  }
  g.translate(-3*hit+slam*2,bob+1);
  g.scale(1,.93);
  if(orc)ridgeOrc61(q,slam,hit,e.stun>0);
  else ridgeBones61(e,q,slam,hit);
  g.restore();
}
function ridgeOrc61(q,slam,hit,stunned){
  const green="#88bb52",gold="#ffbd50",hot=q>.66?"#ff8047":gold;
  shape("M-16 -32H16L12 -15L14 -6L2 -9L-5 -4L-14 -7L-12 -18Z","#733838",ink,2);
  shape("M-16 -30L12 -31L10 -16L-10 -13Z","#425268",ink,2);
  shape("M-11 -15L12 -19V-14L-11 -10Z",gold,ink);
  shape("M-13 -25L-10 -15L-15 -9L-22 -12L-21 -25Z",green,ink,2);
  shape("M-24 -21L-21 -32L-25 -39L-16 -35L-10 -42L-7 -30L-10 -20Z","#475369",ink,2);
  shape("M-22 -24L-20 -31L-11 -35L-9 -31L-18 -29Z","#a6b6b5");
  shape("M-23 -21L-10 -20",null,gold,2);
  g.save();g.translate(-1,-32+q*3+4*stunned);g.rotate(-hit*.27-(stunned?.22:0));
  shape("M-5 -10L-7 -17L0 -14L5 -18L6 -9Z","#cf4727",ink,1.5);
  shape("M-10 -5L-4 -11L8 -10L11 -5L16 -8L12 1L12 9L4 13L-7 11L-10 2L-17 -7Z",green,ink,2);
  shape("M-8 0L-5 4H11V9L4 12L-6 10Z","#558945");
  if(stunned)shape("M-5 0L0 -1M5 -1L10 0",null,ink,2);
  else shape("M-5 -4L2 -1L-4 1ZM5 -1L10 -4L9 1Z",hot,ink,1.4);
  shape("M-5 6H10",null,ink,2);
  shape("M-6 7L-7 0L-2 7ZM7 7L11 1L10 8Z","#ffefc9",ink);
  g.restore();
  // Após um erro, o malho continua apoiado até o fim da brecha.
  const lift=Math.sin(Math.min(1,q*1.3)*1.57),down=stunned?1:slam;
  shape("M10 -23L19 -21L20 -14L13 -10L9 -13Z",green,ink,1.6);
  g.translate(15+2*down,-16-7*lift+(stunned?3-3*slam:0));
  g.rotate(1.17-.97*lift+.70*down);
  shape("M-2 7V-23H2V7Z",wood,ink,1.5);
  shape("M-10 -18V-29H10V-18Z","#63637b",ink,2);
  shape("M-9 -28H9L5 -25H-9Z","#cee1e6");
  for(const x of [-8,5])box(x,-28,3,10,hot);
  shape("M0 -28L4 -24L0 -20L-4 -24Z",hot);
  ellipse(0,0,6,6,ink);ellipse(0,0,4.5,4.5,green);
}
function ridgeBones61(e,q,slam,hit){
  const bone="#fff1cc",guard=e.block&&!q,broken=e.stun>0;
  shape("M-10 -21L-12 -4L-4 -8L0 -5L9 -9L10 -21Z","#493558",ink,1.5);
  shape("M0 -22V-8M-7 -18L0 -16L7 -18M-6 -14L0 -12L6 -14",null,bone,2);
  g.save();g.translate(0,-30+3*q+3*broken);g.rotate(-.36*hit+(broken?.23:0));
  shape("M-10 -1Q-11 -10 0 -10Q11 -10 10 0L9 4L6 5V9H-6V5L-10 3Z",bone,ink,1.8);
  shape("M0 1L2 4H-2ZM-2 6V9M2 6V9",ink,ink);
  for(const d of [-1,1]){
    ellipse(5*d,0,3.6,3.4,ink,-d*.3);
    if(!broken||q)ellipse(5*d+.6,0,1.3,1.4,q?"#ff7f4a":"#70efff");
  }
  g.restore();
  const arm=`M6 -19L10 -16L${11+4*q} ${-14-3*q}`;
  shape(arm,null,ink,5);shape(arm,null,bone,2);
  g.save();g.translate(11+4*q,-14-3*q);
  g.rotate(.84-.78*q+(broken?1:slam)*1.18);
  shape("M0 -21L3 -16L2 -4H-2L-3 -16Z","#d1edee",ink,1.4);
  shape("M0 -19V-5H2Z","#7898b2");
  box(-5,-5,10,2,"#e6ad52");ellipse(0,0,3.5,3.5,ink);ellipse(0,0,2,2,bone);
  g.restore();
  g.translate(guard?0:-11,guard?-15:-12);
  g.rotate(broken?-.92:-q*.34);
  if(!guard)g.scale(.72,.8);
  shape("M-11 -8L0 -11L11 -8L10 3L0 12L-10 3Z",guard?"#96ffff":"#a2a9bd",ink,2);
  shape("M-8 -6L0 -8L8 -6L7 2L0 8L-7 2Z",guard?"#19688c":"#485574");
  shape(broken?"M0 -9L-4 0L1 1L-2 8":"M0 -6L4 0L0 6L-4 0Z",broken?null:guard?"#caffff":"#e7b963",broken?"#fff4cb":null,2);
}
