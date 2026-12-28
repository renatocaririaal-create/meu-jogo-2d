// O lenço sinaliza ao carroceiro se há perigo. A memória usa as vitórias já salvas.
function tovaMemory(){
  const a=p.vale;
  if(!a.fair)return "Prometi farinha às duas casas. Lenço no alto, carroça parada.";
  if(a.fair===1){
    if(hasWin(4)&&hasWin(5))return "Baixei o lenço. Ouviu as rodas?";
    if(hasWin(4))return "Do moinho já vejo a primeira casa. Falta o goblin, antes da última.";
    if(hasWin(5))return "A última casa deu sinal. Sobrou o cogumelo, logo depois do moinho.";
    return "Passe o moinho. Espie a estrada perto das duas casas.";
  }
  if(a.moss===2)return "O moleiro ainda guarda o primeiro pão pra você.";
  if(hasWin(6))return "Baixei o lenço. Bram te espera à esquerda da botica.";
  if(a.moss===1)return "Lenço no alto outra vez. O Ancião está entre as casas.";
  return "A farinha chegou, mas Bram viu algo na estrada. Procure-o à esquerda.";
}
function tovaGesture(r){
  const a=p.vale;
  const alert=!a.fair || (a.fair===1&&!(hasWin(4)&&hasWin(5))) ||
    (a.moss===1&&!hasWin(6));
  g.save();
  g.translate(r.x+13,r.y-23);
  g.rotate(alert ? .23+.18*Math.sin(t*4):1.54+.05*Math.sin(t*2));
  box(-1,-14,2,17,"#482735");
  shape("M0 -14Q4 -17 11 -12L8 -10L11 -6Q4 -10 0 -7Z","#f5ac32","#572d31",1);
  box(3,-13,2,4,"#fff1b1");
  g.restore();
}
