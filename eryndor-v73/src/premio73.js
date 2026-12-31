// A transmissão não gasta o duelo de hoje nem repete vitórias anteriores.
function premio73(vila){
  if(!podeSinal73(vila,1))return;
  p.sinal73=2;
  return ()=>say("Sinal recebido • +20% de XP base no Eco de Vésper");
}
