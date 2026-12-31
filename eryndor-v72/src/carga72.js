// Confirme novamente o interlocutor ao tocar. A feira e o vale usam o mesmo mapa.
function atSeller72(r){
  return p.vale.zone===1&&vendors[r.vendor]===r&&dist(p,r)<70;
}
function atNilo72(){
  return p.vale.zone===1&&dist(p,resident(1))<70;
}
function openCargo72(){
  if(p.carga72||p.vale.moss!==2||!atSeller72(vendors[0]))return;
  p.carga72=1;
  return ()=>say("Manifesto • Procure Nilo em Aster, a oeste");
}
