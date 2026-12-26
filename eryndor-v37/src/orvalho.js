p.dewDays=dewBeds.map((_,i)=>{
  const d=p.dewDays?.[i];
  return Number.isSafeInteger(d)&&d>=0&&d<=p.vale.days?d:-1;
});
function ripeHerb(b){return p.dewDays[b.slot]!==p.vale.days}
function herbNear(){return atlasHere()&&dewBeds.find(b=>ripeHerb(b)&&dist(p,b)<30)}
function harvestHerb(b){
  dialog(b.name,"O cálice guarda uma gota de seiva. A marca da botica está gravada na pedra. “Deixe as raízes no chão. Amanhã haverá mais.”<br><br>Uma poção recupera até "+potionPower()+" de vida.",
    [["Preparar poção",()=>{
      if(herbNear()!==b||!Number.isSafeInteger(p.pots+1))return;
      p.dewDays[b.slot]=p.vale.days;p.pots++;
      return ()=>say("Poção +1 • "+b.name);
    }]]);
}
function drawMeadow(X,Y){
  g.save();g.lineCap="round";g.lineWidth=.85;
  for(let i=0;i<reedBands.length;i+=p.lightMode?2:1){
    const {x,y,h,tip}=reedBands[i];
    if(x<X-18||x>X+vw+18||y<Y||y>Y+vh+14)continue;
    const dx=x-p.x,dy=y-p.y;
    const touch=Math.max(0,1-(dx*dx+dy*dy)/540);
    const bend=Math.sin(t*2.1+x*.046+y*.022)*2+touch*(dx<0?-6:6);
    g.strokeStyle=tip+"b8";g.beginPath();
    for(let j=-1;j<=1;j++){
      g.moveTo(x+j*2,y);g.quadraticCurveTo(x+j*3,y-h*.5,x+j*4+bend,y-h*(1-.6*touch));
    }
    g.stroke();
  }
  for(const b of dewBeds){
    if(b.x<X-50||b.x>X+vw+50||b.y<Y-25||b.y>Y+vh+50)continue;
    g.save();g.translate(b.x,b.y);
    ellipse(0,1,15,5,"#142b3970");
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4;
      ellipse(Math.cos(a)*8,Math.sin(a)*4,8,3,j%2?"#155c51":"#429357",a);
    }
    if(ripeHerb(b)){
      const sway=Math.sin(t*2+b.slot)*2;
      g.strokeStyle="#255542";g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(sway,-15);g.stroke();
      g.translate(sway,-15);
      glow(0,0,23,b.color+"a0");
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3+t*.12;
        ellipse(Math.cos(a)*6,Math.sin(a)*5,6,3,b.color,a);
        ellipse(Math.cos(a)*7,Math.sin(a)*6,3,.8,"#fffce7",a);
      }
      ellipse(0,0,4,4,ink);ellipse(0,-1,3,3,cream);
      for(let j=0;j<4;j++)ellipse(14*Math.sin(j*2+t),-((j*7+t*8)%24),1,1,cream);
    }
    g.restore();
  }
  g.restore();
}
