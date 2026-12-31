// O prêmio só existe após gravar a vitória. Selos são substituídos inteiros.
function prepareWin67(e,region){
  const before={...region}, {hp,xp,lv,bell61}=p;
  return ()=>{
    if(save())return true;
    for(const key of Object.keys(region))if(!(key in before))delete region[key];
    Object.assign(region,before);
    Object.assign(p,{hp,xp,lv,bell61});
    e.hp=1;e.wind=0;e.wait=1.6;
    say("Falha ao salvar • golpeie de novo");
    return false;
  };
}
