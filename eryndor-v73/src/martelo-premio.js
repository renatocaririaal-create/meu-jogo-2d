function claimHammer(){
  if(p.caveQuest!==3||p.hammer!==1)return false;
  p.hammer=2;
  return true;
}
function hasRivet(){return p.caveQuest===3&&p.hammer===2}
function rivetInfo(){
  return hasRivet()?"<br>Rebite da Ponte · +8 de dano ao fechar o combo 3/3 com arma.":"";
}
function rivetBonus(m){
  return !m&&chain===3&&hasRivet() ? 8 : 0;
}
