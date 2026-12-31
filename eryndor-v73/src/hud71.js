// A pista ocupa o cabeçalho. O objetivo e a ação da ponte continuam independentes.
function seedHint71(){
  if(room||door||p.inCave||p.harbor||p.coast||p.vale.zone||p.q!==3||atKnot63())return "";
  if(p.semente71===1)return "Mostre a semente a Ada";
  if(p.semente71||p.x<890)return "";
  if(nearSeed71())return "Tronco oco · opcional";
  const dx=1154-p.x,dy=285-p.y;
  const vertical=dy< -18?"norte":dy>18?"sul":"";
  const horizontal=dx< -18?"oeste":dx>18?"leste":"";
  const direction=vertical&&horizontal
    ? (dy<0?(dx<0?"noroeste":"nordeste"):(dx<0?"sudoeste":"sudeste"))
    : vertical||horizontal;
  return "Opcional · tronco a "+direction;
}
function seedBag71(){
  if(p.q!==3&&p.q!==4)return "";
  const notes=[
    "Procure o tronco oco a nordeste do Bosque do Sino.",
    "Mostre a semente a Ada na loja a leste da guilda de Elden.",
    "Horta · Cada poção cura mais 6 PV, até sua vida máxima.",
    "Vigia · Você recebe 1 de dano a menos por golpe, com mínimo de 1."
  ];
  return '<small class="section">Semente dourada · '+(p.semente71>1?"Permanente":"Opcional")+'</small>'+notes[p.semente71||0];
}
