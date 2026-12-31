function trunkTalk71(){
  if(!nearSeed71())return;
  dialog("Tronco oco","Toc, toc. Você bate na casca. Do fundo do tronco, uma semente dourada responde no mesmo ritmo.<br><br>Leve a semente a Ada, na loja a leste da guilda de Elden.",[
    ["Guardar semente",()=>{
      if(!nearSeed71())return;
      p.semente71=1;
      return ()=>say("Semente guardada • Siga as setas até Elden e procure Ada na loja");
    }]
  ]);
}
function byAda71(){
  return p.semente71===1&&!room&&!p.vale.zone&&!p.inCave&&!p.coast&&!p.harbor&&
    near?.id==="ada"&&dist(near,p)<43;
}
function seedChoice71(){
  if(!byAda71())return;
  dialog("Ada • Uma só raiz","Ada bate duas vezes no balcão. A semente responde.<br><br>“Ontem ninguém ouviu o bicho na ponte. O vigia levou uma mordida e eu gastei a última gota de seiva. Podemos repor a seiva na horta ou plantar um alarme vivo na ponte.”<br><br>Onde plantar? A escolha é permanente.",[
    ["Horta · +6 PV por poção",()=>()=>plantSeed71(2)],
    ["Vigia · −1 de dano recebido",()=>()=>plantSeed71(3)]
  ]);
}
function plantSeed71(n){
  if(!byAda71()||(n!==2&&n!==3))return;
  const garden=n===2,name=garden?"Horta":"Vigia";
  const effect=garden?"Cada poção cura mais 6 PV, até sua vida máxima.":"Cada golpe que causa dano tira 1 PV a menos, até o mínimo de 1.";
  dialog("Ada • "+name,(garden?"“Nina cuida das mudas e eu preparo as poções. A ponte fica sem o aviso das raízes.”":"“As raízes vão avisar do perigo pelas solas das botas. As poções ficam sem a seiva da horta.”")+"<br><br>"+effect+" Não dá para replantar.",[
    ["Confirmar "+name,()=>{
      if(!byAda71()||!grant71(n))return;
      return ()=>dialog(name+" • Elden", (garden?
        "Duas batidas no regador. Nina afasta uma folha e Ada recolhe a seiva em dois frascos. Um vai para o vigia. O outro fica na loja.":
        "Duas batidas sob seus pés. Antes que o bicho salte do mato, o vigia já ergueu o escudo. Desta vez, a dentada fica na madeira.")+"<br><br>"+effect,[["Continuar",()=>{}]]);
    }]
  ],()=>seedChoice71);
}
