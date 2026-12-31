function foundBuoy70(){
  if(!nearBuoy70())return;
  dialog("O sino das Andorinhas","Uma onda vira a boia de nó azul. Lá dentro, um sino de cobre tilinta. Entre duas andorinhas gravadas na borda, você lê “Dina • Lúmen”.<br><br>Procure Dina junto à vela vermelha no cais de Lúmen.",[
    ["Guardar boia",()=>{
      if(!nearBuoy70())return;
      p.buoy70=1;
      return ()=>say("Boia guardada • Dina no cais de Lúmen • "+(p.channel===3?"Pegue a barca no píer":"Saia de Elden a oeste"));
    }]
  ]);
}
function bellStory70(){
  if(!jettyNear()||![1,2,3].includes(p.buoy70))return;
  const title="O sino das Andorinhas";
  if(p.buoy70===1)return dialog(title,"Dina passa o dedo pelas andorinhas. “Meu pai gravou uma pra cada um de nós. Hoje só tenho uma equipe. Três toques chamam o bote de socorro. Um toque libera a barca de carga. Onde prendo o sino?”<br><br>Escolha permanente. Recompensa imediata.",[
    ["Salvamento · +2 poções e cura total",()=>()=>confirmBell70(2)],
    ["Frete · +60 moedas",()=>()=>confirmBell70(3)]
  ],()=>dockTalk);
  const account=p.buoy70===2?
    "<strong>Salvamento</strong> · Diário de Dina<br>“Três toques e o bote já estava na água. Puxamos dois pescadores do recife. Um deles só quis saber se salvamos o chapéu. Está secando no meu leme.”<br><br>✓ 2 poções e cura total recebidas":
    "<strong>Frete</strong> · Diário de Dina<br>“Um toque e a barca partiu. O padeiro cobriu o forno com as telhas antes da chuva. Mandou um pão em forma de barco e um bilhete. ‘Na volta, tem lugar pra farinha?’”<br><br>✓ 60 moedas recebidas";
  dialog(title,account,[],()=>dockTalk);
}
function confirmBell70(n){
  if(!jettyNear()||p.buoy70!==1||(n!==2&&n!==3))return;
  const rescue=n===2;
  dialog("O sino das Andorinhas","“"+(rescue?"Três toques no bote de socorro.":"Um toque na barca de carga.")+" Depois que eu rebitar o sino, ele fica lá pra sempre.”<br><br>Você recebe agora "+(rescue?"2 poções e cura total.":"60 moedas."),[
    ["Confirmar "+(rescue?"Salvamento":"Frete"),()=>claimBuoy70(n)?bellStory70:null]
  ],()=>bellStory70);
}
