// Os temporizadores pertencem à partida. Em versões antigas, o padrão era 12 s após recarregar.
function restoreWood63(state,foes){
  const fallen=Array.isArray(state.dead)?state.dead:[];
  state.dead=foes.filter(e=>fallen.includes(e.id)).map(e=>e.id);
  for(const e of foes){
    if(e.boss||!state.dead.includes(e.id))continue;
    const time=state.rest63?.[e.id];
    e.timer=Number.isFinite(time)?Math.min(24,Math.max(0,time)):12;
  }
  if(state.q===1){
    if(!Number.isSafeInteger(state.k)||state.k<0)state.k=0;
    if(state.k>=3){state.k=3;state.q=2}
  }
  if(state.q<3)state.dead=state.dead.filter(id=>id!==4);
}
restoreWood63(p,enemies);
function atKnot63(){
  return !p.vale.zone&&!room&&!p.coast&&!p.harbor&&!p.inCave&&p.party&&p.echo&&p.q>=3&&Math.abs(p.x-625)<38&&Math.abs(p.y-344)<27;
}
// Constrói uma cópia sem tocar no progresso se a escrita falhar.
function snapshot63(state,foes,inside){
  const rest63=foes.slice(0,4).map(e=>state.dead.includes(e.id)?Math.max(0,e.timer??12):0);
  return {...state,rest63,...(inside?{x:inside.x,y:inside.y+13}:{})};
}
function knotReady63(){
  return !p.knot63&&atKnot63()&&!ribbonNear();
}
