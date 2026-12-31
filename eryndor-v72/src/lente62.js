// A janela salva a montagem antes de anunciar a recompensa.
function mountLens62(){
  if(!atLibrary62()||p.star62!==1||p.bruma.wins!==7||![1,2].includes(p.bruma.oath))return;
  p.star62=2;
  return ()=>say("Lente de Vésper • +3 de dano base do Pulso");
}
