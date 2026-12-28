// Em Elden, a equipe usa a mesma malha de colisão do guia de viagem.
const formationRoutes=new WeakMap();
function companionDepth(h){
  return Math.abs(h.x-p.x)<23&&Math.abs(h.y-p.y)<32?Math.min(h.y,p.y-.1):h.y;
}
function villageFollow(h,index,speed,dt){
  // Partidas antigas podem ter um seguidor dentro da cerca ou de uma casa.
  if(!free(h.x,h.y)){
    outer:for(let r=2;r<=160;r+=2)for(let i=0;i<16;i++){
      const x=h.x+r*Math.cos(i*Math.PI/8),y=h.y+r*Math.sin(i*Math.PI/8);
      if(free(x,y)){h.x=x;h.y=y;break outer}
    }
  }
  const cohort=p.party?[ally,...squad()]:squad();
  const side=index===1?1:-1;
  const offsets=index===0?[[-32,-18],[32,-18],[0,44],[-36,8],[36,8],[0,-44]]:
    [[40*side,20],[42*side,-17],[30*side,0],[0,44],[0,-44],[68*side,0],[-39*side,18]];
  let goal=p,best=Infinity;
  for(let i=0;i<offsets.length;i++){
    const [dx,dy]=offsets[i],a={x:p.x+dx,y:p.y+dy};
    if(!free(a.x,a.y)||!walkableLine(p,a))continue;
    const cost=i+(cohort.some(o=>o!==h&&dist(o,a)<29)?12:0)+
      (people.some(o=>o!==people[1]&&dist(o,a)<28)?9:0);
    if(cost<best){goal=a;best=cost}
    if(!cost)break;
  }
  if(dist(h,goal)<4){h.walking=false;return}
  let next=goal;
  if(!walkableLine(h,goal)){
    let route=formationRoutes.get(h);
    if(!route||t>=route.until){
      route={until:t+.32,points:pathToMark(goal,h).slice(1)};
      formationRoutes.set(h,route);
    }
    while(route.points.length&&dist(h,route.points[0])<.5)route.points.shift();
    next=route.points[0];
    if(!next||!walkableLine(h,next)){h.walking=false;return}
  }else formationRoutes.delete(h);
  const x=h.x,y=h.y;
  watchMove(h,next,speed,dt);
  if(!free(h.x,h.y)){h.x=x;h.y=y;formationRoutes.delete(h)}
}
