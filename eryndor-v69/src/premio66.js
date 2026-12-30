// A entrega usa o mesmo alcance do balcão em inside(). O menu chama save
// e só então executa o retorno. Em caso de falha ele restaura a partida.
function atRui66(){
  return room?.id===1 && p.y>=302 && p.y<342 && Math.abs(p.x-320)<48;
}
function temperReward66(choice){
  if(!atRui66()||p.watch.resin!==2||p.temper66!==0||![1,2].includes(choice))return;
  p.temper66=choice;
  return ()=>say(choice===1?"Avanço • Esquiva recarrega 0,2 s antes":"Aparo • +0,6 s para contra-atacar");
}

function forgeOffer66(actions,blade){
  const highest=blade?"maxBlade":"maxArmor", equipped=blade?"blade":"armor";
  const buyer=p, rank=p[highest], catalog=blade?weapons:armors;
  if(![0,1].includes(rank))return;
  const price=(blade?[25,80]:[20,60])[rank], next=rank+1;
  actions.push([catalog[next]+" • "+price,()=>{
    if(p!==buyer||!atRui66()||p[highest]!==rank)return;
    // Uma peça nova não pode reduzir o nível de outra já equipada.
    if(!Number.isSafeInteger(p[equipped])||p[equipped]<0||p[equipped]>rank||
       !Number.isSafeInteger(p.gold)||p.gold<0){
      say("Confira o saldo e o equipamento");
      return;
    }
    if(p.gold<price){say("Faltam "+(price-p.gold)+" moedas");return}
    p.gold-=price;
    p[equipped]=p[highest]=next;
    return ()=>say(catalog[next]+" • Saldo "+p.gold);
  }]);
}
