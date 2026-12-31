function archiveHint60(){
  const ice=p.vale.zone===2,dx=(ice?350:510)-p.x,dy=(ice?150:506)-p.y;
  const copied=p.archive60&(ice?1:2);
  if(sheltered60()){
    if(copied)return ice?"Volte ao salão ↓":"Volte ao salão ↑";
    if(atArchive60())return "Ler inscrição";
    return "Livro "+(Math.abs(dx)>Math.abs(dy)?(dx>0?"→":"←"):(dy>0?"↓":"↑"));
  }
  const attack=valeFoes.find(e=>e.wind>0);
  if(attack)return attack.id===crownId()?crownHint(attack):"Saia da marca!";
  if(valeFoes.some(e=>e.open>t||e.openUntil>t))return "Ataque agora!";
  if(copied||valeFoes.some(e=>e.trial))return "";
  if(crownReady()&&dist(p,{x:470,y:343})<57)return "";
  if(Math.abs(dx)<56)return ice?"Abrigo ↑":"Abrigo ↓";
  return "";
}
function archivePanel60(){
  const bits=p.archive60;
  if(p.guide60)return "✓ Bússola da Patrulha · +8 de vida máxima";
  if(bits===3)return "Mapas 2/2 · Leve as cópias a Sena na Vila das Brumas.";
  return "Mapas "+(bits?1:0)+"/2 · Copie as inscrições nos abrigos.<br>"+
    (bits&1?"✓ Cripta de Gelo":"Cripta de Gelo ↑ norte")+" · "+
    (bits&2?"✓ Templo Solar":"Templo Solar ↓ sul");
}
function senaHint60(){
  if(p.archive60!==3||p.guide60||p.x>=1880)return "";
  const npc=resident(2),dx=npc.x-p.x,dy=npc.y-p.y;
  if(Math.abs(dx)<72&&valeTarget()?.i===2)return "Fale com Sena";
  return "Sena "+(Math.abs(dx)>Math.abs(dy)?(dx>0?"→":"←"):(dy>0?"↓":"↑"));
}
