// A luz segue o juramento. A outra vila recebe a carta celeste.
function starTalk62(){
  if(!nearStar62())return;
  const title="O céu partido";
  if(p.star62===2)return dialog(title,"✓ A lente está na Biblioteca. Cora guardou uma carta da vila para você.");
  const destino=recipientCora62()?"Biblioteca do castelo, na ala oeste":"Guilda diante do castelo para fazer o juramento";
  if(p.star62===1)return dialog(title,"Você já retirou a lente. Vá à "+destino+".");
  dialog(title,"Uma lente solta divide o reflexo da lua em dois. No aro, um bilhete.<br><br>“Se encontrar a outra metade do céu, traga a lente à Biblioteca do castelo.”<br>— Cora, bibliotecária",[
    ["Retirar lente",()=>{
      if(!nearStar62()||p.star62!==0)return;
      p.star62=1;
      return ()=>say(recipientCora62()?"Lente recolhida • Biblioteca do castelo":"Lente recolhida • Faça o juramento na Guilda");
    }]
  ]);
}
function libraryStar62(){
  if(!atLibrary62())return;
  const title="O céu partido",cedro=p.bruma.oath===1;
  if(p.bruma.wins!==7)return dialog(title,"Cora abre um atlas pela metade. “A outra página ficou no céu. Vença as duas sentinelas de Bruma e depois Vésper no Observatório ao sul.”");
  if(!p.star62)return dialog(title,"“Falta a lente”, diz Cora. “Volte ao Observatório ao sul de Bruma. Procure o Astrolábio a leste depois da luta.”");
  const mapa=recipientCora62();
  if(!mapa)return dialog(title,"Cora cobre a lente. “Antes de traçar o mapa, preciso saber onde vai ficar a luz.”<br><br>Faça o juramento na Guilda, diante do castelo. A escolha é permanente.");
  const luz=cedro?"Cedro":"Sol";
  if(p.star62===1)return dialog(title,"Cora alinha a lente sobre o atlas. “O farol continua em "+luz+". Se você segurar o aro, copio o mapa do céu para "+mapa+".”<br><br>Bônus passivo • +3 de dano no pulso",[
    ["Montar a lente",()=>mountLens62()]
  ]);
  const carta=cedro?"“Do poste da praça dá pra ver as quatro estrelas do mapa. Quando a última toca a chaminé, corro pra ajudar a mãe a sovar o pão.”":
    "“Meu irmão ligou as quatro estrelas do mapa com um fio. Deu o desenho da trilha dos pinheiros! Agora sei onde o pai dobra pra voltar.”";
  const pista=p.sinal73===2?"Cora desenha duas janelas no atlas. “Agora dá pra ler uma vila pela luz da outra.”":
    p.sinal73===1?"Transmita o sinal na pousada de "+luz+".":
    "Guarde a pista da carta. As crianças esperam na pousada de "+mapa+", a vila sem farol.";
  dialog(title,"Cora entrega a resposta de "+mapa+".<br><br>"+carta+"<br><br><b>As duas janelas</b><br>"+pista+"<br><br>✓ Mapa do céu em "+mapa+" • Farol em "+luz+" • +3 de dano no pulso");
}
