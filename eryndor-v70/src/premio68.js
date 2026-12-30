function stockFits68(stock,amount){
  return Number.isSafeInteger(stock)&&stock>=0&&Number.isSafeInteger(stock+amount);
}

// O diálogo salva a entrega e desfaz os dois campos se a gravação falhar.
function returnEggs68(){
  const b=p.ridge;
  if(b?.silk!==true||p.nest68!==1||!nearNest68()||!stockFits68(b.fish,2))return false;
  b.fish+=2;
  p.nest68=2;
  return true;
}

function gather68(mine){
  if(p.vale.zone!==8||ridgeNear()!==(mine?"Minerar":"Pescar"))return;
  const b=p.ridge,today=p.vale.days;
  const [stamp,job,item]=mine?["mined","miner","ore"]:["fished","angler","fish"];
  const last=b[stamp],count=b[job],stock=b[item];
  if(!Number.isSafeInteger(today)||today<0||
     !Number.isSafeInteger(last)||last< -1||last>today||!stockFits68(count,1))
    return say("Confira o dia e o histórico de coletas");
  if(last===today)return say("Volte amanhã");
  const bonus=mine&&p.nest68===2&&b.silk===true;
  const amount=Math.min(3,1+Math.floor(count/3))+(bonus?1:0);
  if(!stockFits68(stock,amount))return say("Confira o estoque antes de coletar");
  b[stamp]=today;
  b[job]=count+1;
  b[item]=stock+amount;
  if(!save()){
    b[stamp]=last;
    b[job]=count;
    b[item]=stock;
    return say("Falha ao salvar • tente coletar novamente");
  }
  const unit=mine?(amount===1?"minério":"minérios"):(amount===1?"peixe":"peixes");
  say("+"+amount+" "+unit+(bonus?" • inclui +1 de Íris":""));
}
