// A mira é fixada no começo do golpe. O pulso continua omnidirecional.
let swing=null,sparks=[],swingCount=0;
function aimBlade(){
  const targets=p.vale.zone?valeFoes.concat(localBeasts()):p.harbor?(crabActive()?[crab]:[]):p.inCave?caveEnemies:
    enemies.filter(e=>live(e)&&(!e.boss||p.q===2)).concat(beasts.filter(wild),localBeasts(),stag.active?[stag]:[]);
  if(p.vale.zone===6&&tusk)targets.unshift(tusk);
  if(typeof drill69!=="undefined"&&drill69)targets.unshift({x:750,y:315,hp:1});
  let target=null,best=p.art>=2?disciplines[p.art][1]:76;
  for(const e of targets){
    const d=dist(e,p);
    if(e.hp>0&&d<best){target=e;best=d}
  }
  const angle=target&&best>1?Math.atan2(target.y-p.y,target.x-p.x):Math.atan2(direction[1],direction[0]);
  swingCount=swing&&t-swing.time<1.12?(swingCount+1)%3:0;
  swing={time:t,angle,kind:swingCount,art:p.art,target,counter:counterEnd>t};
  counterEnd=-10;
}
function inArc(e,m){
  if(landingShot&&!m)return (!landingShot.contact||landingShot.art===3)&&dist(e,landingShot)<=(landingShot.art===3?35:17);
  if(m||!swing||dist(e,p)<10)return true;
  return (e.x-p.x)*Math.cos(swing.angle)+(e.y-p.y)*Math.sin(swing.angle)>=dist(e,p)*.28;
}
function connectBlade(e,m){
  let value=strikeDamage(m)+(!m&&e.snag>0&&hookGoblin(e)?6:0)+(!m&&e.stunned>0&&(e===enemies[0]||e===enemies[2])?exposureBonus():0);
  if(!m&&e.zone===6&&e.kind<0&&e.pineOpen>0){value+=7;e.pineOpen=0}
  if(!m&&e.mineWolf&&e.openFor>0)value+=7;
  if(!m&&e.stunned>0&&(e===enemies[0]||e===enemies[2])&&p.lamp.choice==="yara"&&!p.lamp.used){p.lamp.used=true;save()}
  if(!m&&e.warn>0&&oakOrc(e))value=oakGuard(e,value);
  if(p.harbor&&e===crab)value+=bonus70();
  strike.shown=value;
  if(strike.moonBolt)lunaRay(e,1);
  const hit=landingShot||swing;
  if(!m&&hit&&!hit.contact){
    hit.contact=true;
    playAction(7,strike.crit?.9:1.05,strike.crit?1.18:1);
  }
  if(!m&&chain===3&&swing&&!landingShot)swing.kind=2;
  if(e.hp>0&&e.hp<=value)finishes.push({x:e.x,y:e.y,start:t,scene:battleScene()});
  sparks.push({scene:battleScene(),time:t,x:e.x,y:e.y-13,color:m?"#81ffff":strike.crit?"#ffbd37":"#fff2b5",heavy:strike.crit});
  return value;
}
function drawHits(){
  drawLunaRays();
  sparks=sparks.filter(s=>s.scene===battleScene()&&t-s.time<.26);
  for(const s of sparks){
    const u=(t-s.time)/.26;
    g.save();g.translate(s.x,s.y);g.globalAlpha=1-u;
    glow(0,0,s.heavy?30:18,s.color);
    for(let j=0;j<8;j++){
      g.rotate(2.4);
      g.save();g.translate(3+u*(12+j*2),0);g.scale((j%3+1)*.45,1);
      shape("M-5 0L2 -1.3L8 0L2 1.3Z",j%2?"white":s.color);g.restore();
    }
    g.restore();
  }
}
function bladePose(){
  if(!swing||t-swing.time>=disciplines[swing.art][2]||g!==ctx||room||p.coast)return null;
  const u=(t-swing.time)/disciplines[swing.art][2],k=swing.kind,thrust=k===2;
  const v=Math.min(1,u/.68),ease=v*v*(3-2*v);
  const force=Math.sin(Math.PI*Math.pow(u,.76));
  const a=swing.angle+(thrust?0:(k===0?1:-1)*(ease-.36)*2.15);
  return {a,force,thrust,reach:9+force*(thrust?11:5),u};
}
function swingArm(pose,skin){
  if(swing.art)return drawTechnique(pose,skin);
  const {a,force,reach,thrust,u}=pose;
  g.save();g.translate(0,-12);g.rotate(a);
  const len=22+p.blade*2+force*6;
  const edge=["#bdf6ff","#4eeaff","#ffcc45"][p.blade];
  if(u<.7){
    g.save();g.globalAlpha=force*.8;
    if(thrust){
      for(const d of [-1,1]){
        g.scale(1,d);shape("M0 6L42 3L29 6Z",edge);
      }
    }else{
      g.scale((reach+len)/43,swing.kind===1?-1:1);
      shape("M43 0Q43 -19 19 -34Q35 -15 27 0Z",edge+"95");
      shape("M43 0Q43 -19 19 -34Q40 -16 39 0Z","#fffde0");
    }
    g.restore();
  }
  shape("M3 -3L"+reach+" -2V2L3 3Z","#547aa5",ink,1);
  g.translate(reach,0);
  forgeSword(p.blade,len,thrust);
  ellipse(-1,0,2.6,2.6,ink);ellipse(-1,0,1.9,1.9,skin[2]);
  g.restore();
}
