// O diálogo grava a escolha junto com os itens e só então exibe o recibo.
function claimCargo61(kind){
  if(p.bell61!==2||!nearVillage61()||(kind!=="ore"&&kind!=="fish"))return;
  const count=p.ridge?.[kind];
  if(!Number.isSafeInteger(count)||count<0||!Number.isSafeInteger(count+2))
    return say("Sem espaço para a carga • escolha novamente");
  p.ridge[kind]=count+2;
  p.cargo61=kind;
  p.bell61=3;
  return ()=>say(kind==="ore"?"+2 minérios • bancada a sudeste":"+2 peixes • bancada a sudeste");
}
