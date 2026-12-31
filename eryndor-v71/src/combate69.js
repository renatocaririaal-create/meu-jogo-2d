// A faixa acompanha a altura inicial do aprendiz. O disco parte do autômato.
let drill69=null;
function inCourt69(){
  return p.vale.zone===10&&p.x>=610&&p.y<=482;
}
function warnDrill69(score){
  drill69={score,phase:"warn",progress:0,failed:false,
    kind:score?"ring":"line",x:750,y:score?315:p.y};
}
function startDrill69(){
  if(drill69||!inCourt69())return false;
  warnDrill69(0);
  return true;
}
function stepDrill69(dt){
  const d=drill69;
  if(!d)return;
  if(!inCourt69()){
    drill69=null;
    if(p.vale.zone===10)say("Treino encerrado · volte para recomeçar");
    return;
  }
  const seconds=d.phase==="warn"?1.45:d.phase==="strike"?.32:2.2;
  d.progress+=dt/seconds;
  if(d.progress<1-1e-9)return;
  d.progress=0;
  if(d.phase==="warn"){
    // O impacto é instantâneo. O clarão seguinte só mostra o resultado.
    d.failed=d.kind==="line"?Math.abs(p.y-d.y)<40:Math.hypot(p.x-d.x,p.y-d.y)<96;
    d.phase="strike";
  }else if(d.phase==="strike"&&!d.failed)d.phase="open";
  else warnDrill69(d.score);
}
function hitDrill69(){
  const d=drill69;
  if(!d||d.phase!=="open"||Math.hypot(p.x-750,p.y-315)>68)return false;
  if(d.score===0)warnDrill69(1);
  else{
    drill69=null;
    finishDrill69();
  }
  return true;
}
