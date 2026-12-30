// Ruído filtrado, estalos e transiente grave gerados no primeiro uso.
const spiderBank68=new Map();
function spiderSound68(e,kind){
  if(!mixer||!master||p.mute)return;
  const q=!!e.matron,key=kind+q;
  if(!spiderBank68.has(key)){
    const hz=mixer.sampleRate,span=kind==="warn"?.41:.28;
    const buffer=mixer.createBuffer(1,Math.ceil(hz*span),hz),data=buffer.getChannelData(0);
    let seed=9061,low=0;
    for(let i=0;i<data.length;i++){
      const s=i/hz,u=s/span;
      seed=seed*16807%2147483647;
      const n=seed/1073741824-1;
      low+=(n-low)*(q?.17:.44);
      const a=s%(q?.12:.088),snap=Math.min(1,a*1100)*Math.exp(-55*a);
      const click=snap*(.26*low+.085*Math.sin((q?5400:9600)*a));
      const strike=.23*Math.sin((q?510:860)*s+13*(1-Math.exp(-46*s)))*Math.exp(-18*s);
      const env=Math.min(1,s*620,(1-u)*9);
      data[i]=env*(kind==="warn"?click+.22*low*u*u:
        kind==="hit"?strike+.22*low*Math.exp(-14*s):.31*(n-low)*Math.sin(Math.PI*u)*Math.exp(-7*s));
    }
    spiderBank68.set(key,buffer);
  }
  const node=mixer.createBufferSource();node.buffer=spiderBank68.get(key);
  node.connect(master);node.start();
}

// Mesmos raios e centro usados pela colisão.
function spiderMark68(e){
  const r=e.radius,h=e.inner68||0,u=clamp(1-e.wind/e.delay,0,1);
  const web=e.pattern68==="web",turn=2*Math.PI;
  g.save();g.translate(e.mark.x,e.mark.y);
  ellipse(0,0,r,r,"#bd134bac");
  if(h)ellipse(0,0,h,h,"#175b54");
  function rim(radius,c,width,f=1){
    g.beginPath();g.arc(0,0,radius,-Math.PI/2,turn*f-Math.PI/2);
    g.lineWidth=width;g.strokeStyle=c;g.stroke();
  }
  rim(r,"#401734",5);rim(r,"#ff887e",2);rim(r,"#fff1a3",3,u);
  if(h){rim(h,"#08292c",5);rim(h,"#91ffda",3)}
  if(web){
    rim(r*.54,"#ffdfef",1.3);
    for(let i=0;i<8;i++){g.rotate(turn/8);shape("M0 0V-"+(r-3),null,"#ffdfef",1.2)}
    g.translate(e.x-e.mark.x,e.y-13-e.mark.y);
    for(let i=0;i<12;i++){
      const f=clamp(u-.023*i,0,1);
      ellipse((e.mark.x-e.x)*f,(e.mark.y+13-e.y)*f,5-i*.28,4-i*.2,"#fffaff");
    }
  }else{
    const count=h?16:8;
    for(let i=0;i<count;i++){
      g.rotate(turn/count);g.save();g.translate(0,-r+5+u*(h?36:8));
      shape(h?"M-8 -5L0 0L8 -5L0 11Z":"M-6 0Q-5 9 2 14L5 0Z","#fff2ca","#5e2442",1.5);
      g.restore();
    }
  }
  g.restore();
}
