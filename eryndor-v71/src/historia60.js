// Cada cópia guarda só o seu bit. A ordem de exploração é livre.
function inscription60(){
  if(!atArchive60())return;
  const z=p.vale.zone,ice=z===2,bit=ice?1:2;
  const text=ice?
    "Sob o gelo, um mapa da patrulha. Sete riscos descem a serra. O oitavo volta sozinho.<br><br>“Sena, leve os sete. Deixei a bússola no teu bolso.”":
    "O cobre guarda um mapa sob a fuligem. Um traço sai da neve e termina num pequeno sol.<br><br>“Cheguei pelo túnel. Deixe o fogo aceso pra quem vier atrás.”";
  const next=ice?"Templo Solar • abrigo ao sul":"Cripta de Gelo • abrigo ao norte";
  const done="Sena • Vila das Brumas";

  const copied=!!(p.archive60&bit);
  const hint=p.guide60?"Na margem, Sena acrescentou o nome de Nélia.":p.archive60===3?done:copied?next:p.archive60?"É a outra metade do mapa.":"A patrulha usava dois abrigos.";
  dialog(ice?"O oitavo risco":"O fogo de vigia",text+"<br><br>"+(copied?"✓ Cópia guardada<br>":"")+hint,
    copied?[]:[["Copiar inscrição",()=>{
      if(p.vale.zone!==z||!atArchive60()||(p.archive60&bit))return;
      p.archive60|=bit;
      return ()=>say(p.archive60===3?done:next);
    }]]);
}

function senaStory60(){
  const ready=()=>p.archive60===3&&p.vale.zone===1&&valeTarget()?.i===2;
  if(!ready())return;
  if(p.guide60)return dialog("Sena • O oitavo nome",
    "Sena molha a pena e risca “desaparecida” da lista de vigia. Ao lado de Nélia, escreve “abriu o túnel”.<br><br>“Quando passar pelo Templo, repare na letra. Aquele sol era a assinatura dela.”");
  dialog("Sena • O caminho de Nélia",
    "Sena sobrepõe os mapas. O oitavo risco encaixa no caminho do sol.<br><br>“Nélia voltou pra abrir uma saída. Eu passei anos contando só sete.” Ela solta a bússola do cinto.<br><br>Bússola da Patrulha • +8 de vida máxima e até 8 de cura.",
    [["Receber bússola",()=>{
      if(!ready()||p.guide60)return;
      if(!awardGuide60())return say("Sena guarda a bússola para você");
      return ()=>say("Bússola da Patrulha • +8 de vida máxima");
    }]]);
}
