// Som pontual de pinça e espuma. Estado transitório, sem gravar no save.
let shellCue, shellTurn, shellWarn;
function crabCue(b){
  const warn=b.warn>0;
  if(shellCue===b){
    if(warn&&!shellWarn)playAction(7,b.turn%2?1.8:1.1,.38);
    if(shellTurn!==b.turn){
      playAction(6,b.turn%2?1.44:.82,b.turn%2?.26:.54);
      playAction(7,b.turn%2?.65:1.45,.78);
    }
  }
  shellCue=b;shellWarn=warn;shellTurn=b.turn;
}
