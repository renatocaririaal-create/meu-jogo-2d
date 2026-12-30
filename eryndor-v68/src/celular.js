// Só repõe o item se a etapa de entrega já estiver registrada.
// Não reabre a luta, não entrega moedas nem avança a missão.
if(!loadFailed){
  if(!Array.isArray(p.dead))p.dead=[];
  if(p.q===3){
    if(!p.dead.includes(4))p.dead.push(4);
    if(!quantity("Badalo de cristal"))p.items["Badalo de cristal"]=1;
  }
  if(p.q===4&&p.caveQuest===2&&!quantity("Núcleo de cristal"))
    p.items["Núcleo de cristal"]=1;
}
function drinkPotion(){
  if(!Number.isSafeInteger(p.pots)||p.pots<=0){say("Sem poções");return 0}
  if(p.hp>=max()){say("Vida cheia");return 0}
  const gain=Math.min(max()-p.hp,potionPower());
  p.hp+=gain;
  p.pots--;
  return gain;
}
let lastDrink=-1;
function quickHeal(){
  if(paused()||crossing||t-lastDrink<.45)return;
  const hp=p.hp,stock=p.pots,gain=drinkPotion();
  if(!gain)return;
  if(!save()){
    p.hp=hp;p.pots=stock;
    return say("Falha ao salvar • Poção devolvida");
  }
  lastDrink=t;
  say("+"+gain+" de vida");
  mobileHUD();
}
$("flask").innerHTML=itemIcon("Poção");
$("quickHeal").onclick=quickHeal;
function hudText(id,value){
  const el=$(id);
  if(el.textContent!==value)el.textContent=value;
}
function cooldownLabel(id,seconds){
  const el=$(id);
  const label=seconds>0?(Math.ceil(seconds*10)/10).toFixed(1).replace(".",","):"";
  if(el.dataset.wait!==label)el.dataset.wait=label;
}
function mobileHUD(){
  hudText("remaining",p.pots>99?"99+":String(p.pots));
  hudText("lifeText",Math.ceil(p.hp)+" / "+max());
  $("quickHeal").classList.toggle("empty",!p.pots);
  const flask=$("quickHeal"),boost=p.pots>0&&herbalReady();
  if(flask.classList.contains("herbal")!==boost){
    flask.classList.toggle("herbal",boost);
    if(boost)flask.setAttribute("aria-description","Aula de Iara, mais 15 de cura");
    else flask.removeAttribute("aria-description");
  }
  $("lifeBar").classList.toggle("urgent",p.hp<=max()*.3);
  cooldownLabel("spell",magic);
  cooldownLabel("dash",dashDelay);
  cooldownLabel("guard",guarding()?0:1.35-(t-guardStart));
}
function toggleLight(){
  p.lightMode=!p.lightMode;
  return ()=>{resize();say(p.lightMode?"Modo leve ativado":"Resolução normal restaurada")};
}
function schoolHint(){
  if(p.vale.zone!==1||p.vale.letter!==3||p.herb===3||p.routeKey||p.x>750)return "";
  const title="<small>Escola do Trevo</small>";
  if(p.herb===1){
    if(flowerTarget())return title+"Observe a abelha";
    if(p.x<258||p.x>452)return title+(p.x<258?"Flores →":"← Flores");
    return title+(p.y<382?"Flores ↓":"Flores ↑");
  }
  if(!p.herb&&p.x>260)return "";
  const iara=resident(0);
  if(dist(p,iara)<70)return title+"Fale com Iara";
  if(Math.abs(p.y-iara.y)>Math.abs(p.x-iara.x))return title+(p.y<iara.y?"Iara ↓":"Iara ↑");
  return title+(p.x<iara.x?"Iara →":"← Iara");
}
