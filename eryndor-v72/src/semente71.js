// A área do tronco é independente do lacre, da raiz e da porta da Mina.
function nearSeed71(){
  return p.semente71===0 && (p.q===3||p.q===4) &&
    !room&&!p.vale.zone&&!p.harbor&&!p.coast&&!p.inCave &&
    Math.hypot(p.x-1154,p.y-285)<26;
}
