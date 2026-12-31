// A vitória e o saque são uma única escrita. Se falhar, ainda há um alvo.
function mineDrop64(e){
  if(e.boss&&p.caveQuest!==1)return false;
  const before={hp:p.hp,lv:p.lv,xp:p.xp,gold:p.gold,caveQuest:p.caveQuest};
  const gold=e.boss?85:14;
  const item=e.boss?"Núcleo de cristal":Math.random()<.25?"Cristal azul":"Presa de lobo";
  const count=p.items[item];
  if(!Number.isSafeInteger(p.gold+gold)||!Number.isSafeInteger((count??0)+1)){
    e.hp=1;say("Confira o saldo e o inventário");return false;
  }
  const xp=grantXP(e.boss?75:22,e.boss?7:4);
  p.gold+=gold;
  p.items[item]=(count??0)+1;
  if(e.boss)p.caveQuest=2;
  if(!save()){
    Object.assign(p,before);
    if(count===undefined)delete p.items[item];else p.items[item]=count;
    e.hp=1;
    e.warn=0;e.cd=1.5;
    say("Falha ao salvar • Repita o golpe");
    return false;
  }
  say(item+" • +"+xp+" XP • +"+gold+" moedas");
  return true;
}
function endFight64(){
  resetInput();
  dashTime=0;fx=[];projectile=null;guardStart=counterEnd=-10;
  chain=0;swing=null;sparks=[];lunaRays=[];
}
