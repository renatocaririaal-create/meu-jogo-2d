// Use a mesma tabela de alcance e intervalo do ataque.
function rackAvailable(i){
  return Number.isInteger(i)&&i>=0&&i<disciplines.length&&
    p.vale.zone===10&&ridgeNear()==="Arsenal";
}
function rackPreview(i){
  if(!rackAvailable(i))return "";
  const [name,range,delay]=disciplines[i];
  const reserve=disciplines[i===p.art?p.reserve:p.art][0];
  const tip=[
    "Acerte vários inimigos no arco à frente.",
    "Encoste no alvo e encadeie golpes rápidos.",
    "Mantenha distância e acerte um alvo por flecha.",
    "Agrupe alvos. A explosão combina magia e força."
  ][i];
  return "<strong>"+name+"</strong> · "+tip+
    "<br>Alcance "+range+" · intervalo "+String(delay).replace(".",",")+" s"+
    "<br>Reserva · "+reserve;
}
function rackEquip(i){
  if(!rackAvailable(i)||i===p.art)return;
  equipArt(i);
  // O diálogo reverte o personagem se a gravação falhar. Adie também o HUD.
  return ()=>{
    chain=0;
    swing=null;
    syncArt();
    say(disciplines[i][0]+" em uso • Reserva · "+disciplines[p.reserve][0]);
  };
}
