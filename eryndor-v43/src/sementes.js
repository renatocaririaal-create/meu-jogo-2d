// A mira é fixa. O voo de volta acompanha a planta mesmo sob recuo.
function canReflect(e){
  return e.warn>0&&e.warn<=.22&&t-guardStart>=1.35&&dashTime<=0;
}
function returnSeed(e,dt){
  e.rebound.left-=dt;
  if(e.rebound.left>0)return;
  e.rebound=null;
  e.burst=.36;
  const wide=e.id===3;
  for(const other of enemies){
    if(other.boss||!live(other)||other.rebound)continue;
    if(other!==e&&(!wide||dist(other,e)>76))continue;
    other.warn=other.jump=other.landing=0;
    other.flash=.14;
    other.bound=!wide;
    other.stunned=Math.max(other.stunned||0,wide?.95:1.55);
    other.cd=Math.max(other.cd,other.stunned+.38);
  }
}
function seedFlight(x,y,tx,ty,u,color,back){
  const dx=tx-x,dy=ty-y;
  const h=back?23:32;
  const a=x+dx*u,b=y+dy*u-h*Math.sin(Math.PI*u);
  ellipse(a,y+dy*u+(back?14:13*(1-u)),4,1.8,"#132a3877");
  g.save();
  g.translate(a,b);
  g.rotate(Math.atan2(dy-h*Math.PI*Math.cos(Math.PI*u),dx));
  glow(0,0,13,color+"99");
  shape("M-5 0Q-13 -1 -16 -6Q-6 -6 0 0Q-9 7 -13 4Z",color,"#152c49",.9);
  ellipse(0,0,6.5,5,"#182536");
  ellipse(0,0,5.2,3.9,color);
  ellipse(1,-1,2.4,1.6,"#ffffdb");
  g.restore();
}
function drawSeeds(){
  for(const e of enemies){
    if(e.tangled&&live(e)&&e.stunned>0){
      g.save();g.translate(e.x,e.y);
      shape("M-15 1Q21 -2 9 -10Q-6 -16 -13 -6Q-9 1 16 -4",null,"#173e26",4);
      shape("M-15 1Q21 -2 9 -10Q-6 -16 -13 -6Q-9 1 16 -4",null,"#caff56",2);g.restore();
    }
    if((e.id!==1&&e.id!==3)||!live(e))continue;
    const wide=e.id===3,color=wide?"#ff9849":"#cefa48",r=e.rebound;
    if(e.warn>0){
      const u=1-e.warn/e.duration;
      if(u>=.4)seedFlight(e.x+(e.mark.x>e.x?1:-1)*(wide?19:14),e.y-(wide?29:22),e.mark.x,e.mark.y,(u-.4)/.6,color,false);
      if(canReflect(e)){
        g.save();g.translate(e.mark.x,e.mark.y-34);
        shape("M0 -8L8 -5V1Q7 6 0 10Q-7 6 -8 1V-5Z","#174766","#85ffff",1.7);
        shape("M-4 0L-1 3L4 -3",null,cream,1.6);
        g.restore();
      }
    }
    if(r)seedFlight(r.x,r.y,e.x,e.y-(wide?27:16),1-r.left/.32,"#80ffff",true);
    if(e.burst>0){
      const u=1-e.burst/.36,R=(wide?76:21)*Math.sqrt(u);
      g.save();g.globalAlpha*=1-u;
      g.strokeStyle=color;g.lineWidth=3;
      g.beginPath();g.arc(e.x,e.y,R,0,Math.PI*2);g.stroke();
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        ellipse(e.x+R*Math.cos(a),e.y+R*Math.sin(a),5,2,color,a);
      }
      g.restore();
    }
    if(!wide&&e.stunned>0&&e.bound){
      g.save();g.translate(e.x,e.y);
      for(const side of [-1,1]){
        g.save();g.scale(side,1);
        shape("M-10 0Q25 -6 9 -14Q-3 -20 10 -25",null,"#20412d",4);
        shape("M-10 0Q25 -6 9 -14Q-3 -20 10 -25",null,color,1.8);
        ellipse(12,-21,5,2,color,-.7);g.restore();
      }
      g.restore();
    }
  }
}
