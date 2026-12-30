// Só as duas sentinelas fixas. Um invasor da mesma classe conserva a rotina da fronteira.
function roadBandit65(w){
  return w.zone===7&&w.kind===1&&!w.invader&&(w.id===4||w.id===5);
}
function roadStrike65(w,a){
  if(w.id===5){const d=dist(w.mark,a);return d>=21&&d<=57}
  const s=w.start65, x=w.mark.x-s.x,y=w.mark.y-s.y;
  const k=clamp(((a.x-s.x)*x+(a.y-s.y)*y)/Math.max(.0001,x*x+y*y),0,1);
  return Math.hypot(a.x-s.x-k*x,a.y-s.y-k*y)<=12;
}
function banditAim65(w,target){
  w.start65={x:w.x,y:w.y};
  w.mark={...w.start65};
  w.warn=w.id===4?.85:1.05;
  if(w.id===4){
    const angle=Math.atan2(target.y-w.y,target.x-w.x);
    // A lâmina não atravessa o limite da estrada e a marca mostra o alcance efetivo.
    const dx=Math.cos(angle),dy=Math.sin(angle);
    const r=Math.min(78,dx?(dx>0?1009-w.x:96-w.x)/dx:78,dy?(dy>0?642-w.y:538-w.y)/dy:78);
    w.mark.x+=dx*Math.max(0,r);
    w.mark.y+=dy*Math.max(0,r);
  }
}
function banditMove65(w,target,dt){
  // O girador tenta recuperar distância antes de firmar o pé. Nunca persegue durante o giro.
  let x=target.x,y=target.y;
  if(w.id===5&&dist(w,target)<35){
    const a=Math.atan2(w.y-y,w.x-x);
    x+=Math.cos(a)*39;y+=Math.sin(a)*39;
  }
  watchMove(w,{x:clamp(x,96,1009),y:clamp(y,538,642)},w.wait>0?39:62,dt);
}
function banditDamage65(w,m){
  const n=connectBlade(w,m);
  if(!roadBandit65(w)||!(w.open65>0)||m)return n;
  w.open65=0;
  roadSound65(w,"counter");
  strike.shown=n+12;
  if(w.hp>n&&w.hp<=n+12)finishes.push({x:w.x,y:w.y,start:t,scene:battleScene()});
  return n+12;
}
function roadDodge65(w,h){
  if(w.id===5)return w.mark;
  // Use a perpendicular à estocada, escolhendo o lado livre se houver cerca.
  const angle=Math.atan2(w.mark.y-w.start65.y,w.mark.x-w.start65.x);
  const x=-Math.sin(angle),y=Math.cos(angle);
  let sign=(h.x-w.start65.x)*x+(h.y-w.start65.y)*y<0?-1:1;
  if(Math.abs(h.y+sign*y*23-590)>50)sign=-sign;
  return {x:h.x+sign*x*23,y:h.y+sign*y*23};
}
