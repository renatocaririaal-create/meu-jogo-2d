// Na trilha, a marca fica fixa até o impacto. Só o goblin a acompanha.
function trilhaStep72(e,dt){
  e.walking=false;
  e.impact72=Math.max(0,(e.impact72||0)-dt);
  if(e.wind>0){
    e.wind=Math.max(0,e.wind-dt);
    if(e.id===5){
      const u=Math.max(0,1-e.wind/.24);
      e.x=e.fromX72+(e.tx-e.fromX72)*u;
      e.y=e.fromY72+(e.ty-e.fromY72)*u;
    }
    if(e.wind>0)return;
    e.impact72=.16;
    e.wait=e.id===6?1.44:1.15;
    if(dashTime>0||dist(p,{x:e.tx,y:e.ty})>=e.radius){
      e.open=t+(e.id===6?1.28:1);
    }else{
      const damage=[14,24,40][e.id-4]-3*p.armor-(p.vale.route===2?4:0);
      p.hp-=incoming(Math.max(2,damage));
    }
    return;
  }
  e.wait-=dt;
  if(e.open>t||e.impact72>0)return;
  const d=dist(e,p);
  if(Math.abs(p.x-e.home)>183||d>210){
    e.x+=(e.home-e.x)*dt*3;
    e.y+=(345-e.y)*dt*3;
    return;
  }
  const mushroom=e.id===4,goblin=e.id===5;
  const slam=e.id===6&&e.nextSlam72;
  if(e.wait<=0&&d<(mushroom?42:goblin?93:slam?48:98)){
    const center=mushroom||slam?e:p;
    e.tx=center.x;e.ty=center.y;
    e.fromX72=e.x;e.fromY72=e.y;
    e.rage72=e.id===6&&e.hp<=e.max/2;
    e.move72=mushroom?"Esporos":goblin?"Bote":slam?"Abalo":"Raízes";
    e.radius=mushroom?46:goblin?31:slam?68:e.rage72?49:42;
    e.wind=e.delay=mushroom ? .8 : goblin ? .95 : slam ? (e.rage72 ? 1.14 : 1.26) : (e.rage72 ? .9 : 1.08);
    if(e.id===6)e.nextSlam72=!slam;
    aviso72(e);
  }else if(d>26){
    e.walking=true;
    const k=dt*(mushroom?53:goblin?34:32)/d;
    e.x+=(p.x-e.x)*k;e.y+=(p.y-e.y)*k;
  }
}
