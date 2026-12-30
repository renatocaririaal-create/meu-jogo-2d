// O trio é lido da costa, na mesma ordem das lentes e dos cristais.
function signalTalk64(missed=false){
  if(!p.coast||!atBeacon()||!p.beacon)return;
  if(p.caveQuest!==3)return dialog("Farol de Lúmen","Três luzes piscam no mar. Leve o núcleo a Mira em Elden para entender o sinal.");
  const step=p.signal64;
  if(step===3){
    const reply=p.vow==="luna"
      ?"No vidro, a runa revela um recado para Luna. “Se a Igreja vier atrás de mim, procure minha sombra na terceira margem.”"
      :p.vow==="mira"?"A runa projeta uma linha do livro que Mira abriu. “Passageiro 999. Desembarcou em Lúmen antes da partida.” A data é de amanhã."
      :"O reflexo da runa desenha um nome no vidro do farol. Você reconhece a sua letra.";
    return dialog("As três vigias","O barco passa entre as pedras. Os três lampiões ficam acesos juntos.<br><br>"+reply+"<br><br><strong>Vida máxima +6</strong> • Bônus permanente ativo.");
  }
  const names=["Esquerda","Centro","Direita"],order=[1,0,2];
  const scene=[
    "O barco está à deriva junto aos recifes. Os três lampiões piscam como os cristais da mina.",
    "A luz do meio volta pelo espelho. Uma marinheira ergue uma ponta da vela.",
    "A luz da esquerda se firma. A vela se abre. Falta um sinal para marcar a passagem."
  ];
  const answer=index=>()=>{
    if(step!==p.signal64||!p.coast||!atBeacon()||!p.beacon||p.caveQuest!==3)return;
    if(index!==order[step])return ()=>signalTalk64(true);
    if(step===2){
      if(!grantSignal64())return;
    }else p.signal64++;
    // O diálogo só avança após a confirmação do salvamento.
    return ()=>signalTalk64();
  };
  const buttons=names.map((name,index)=>[name,answer(index)]);
  buttons.push(["Rever sinais",()=>()=>dialog("Memória da pedra",
    "A runa reproduz a sequência vista da praia.<br><br><strong>"+order.map(i=>names[i]).join(" → ")+"</strong><br><br>Próximo sinal • "+names[order[step]],[],()=>signalTalk64())]);
  const hint=missed?"A névoa engoliu o clarão. Tente <strong>"+names[order[step]]+"</strong>. Você manteve os acertos.":scene[step];
  dialog("As três vigias",hint+"<br><br><strong>"+step+"/3</strong> • Repita os sinais do barco com as lentes do farol.",buttons);
}
