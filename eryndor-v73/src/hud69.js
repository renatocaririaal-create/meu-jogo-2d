function courtGoal69(d){
  const stage=(d.score+1)+"/2 · ";
  if(d.phase==="strike"&&d.failed)return stage+"Tente de novo";
  const distance=Math.hypot(p.x-750,p.y-315);
  if(d.phase==="open")return stage+(distance>68?"Aproxime-se":"Ataque agora");
  if(d.phase==="strike")return stage+"Prepare o golpe";
  if(d.kind==="line")return stage+(Math.abs(p.y-d.y)<40?"Saia da faixa ↕":"Fique fora");
  return stage+(distance<96?"Saia do disco":"Fique fora");
}
function courtSummary69(){
  if(p.drill69===1)return "Biblioteca ← Fale com Cora e escolha o prêmio.";
  if(p.drill69>=2)return "✓ "+lesson69(p.drill69);
  return "Desvie e ataque duas vezes.";
}
