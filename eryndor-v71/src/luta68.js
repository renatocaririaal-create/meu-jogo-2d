// A marca fica fixa até o impacto. O limite externo já é seguro.
function spiderDanger68(e,a){
  if(!e.mark)return false;
  const d=dist(e.mark,a);
  return d>=e.inner68&&d<e.radius;
}
function spiderAim68(e,d,dt){
  // Após a teia, no máximo um segundo de aproximação antes de repetir o tiro.
  const follow=e.pattern68==="web";
  if(!e.matron&&follow&&e.wait<=0&&web<=0&&d>43)
    e.chase68=(e.chase68||0)+dt;
  const alternate=follow&&(e.chase68||0)<1;
  const bite=alternate&&!e.matron;
  if(d>=108||e.wait>0||web>0||(bite&&d>43)){
    if(d>29)watchMove(e,p,bite?70:42,dt);
    else e.walking=false;
    return;
  }
  e.turn++;
  e.chase68=0;
  e.pattern68=!alternate?"web":bite?"bite":"ring";
  const center=alternate?e:p;
  e.mark={x:center.x,y:center.y};
  e.inner68=e.pattern68==="ring"?40:0;
  e.radius=!alternate?34:bite?50:108;
  e.delay=e.wind=!alternate?.84:bite?.92:1.12;
  e.walking=false;
  spiderSound68(e,"warn");
}
function spiderStrike68(e){
  e.impact=t;
  e.walking=false;
  if(dashTime>0||!spiderDanger68(e,p)){
    e.stun=1.6;
    e.wait=e.stun+.35;
    spiderSound68(e,"miss");
    return;
  }
  e.wait=1.15;
  spiderSound68(e,"hit");
  p.hp-=incoming(Math.max(3,Math.round(max()*.08)-p.armor*2));
  if(!guarding()){
    if(e.pattern68!=="bite")web=2;
    venom=p.ridge.silk?2:4;
  }
}
