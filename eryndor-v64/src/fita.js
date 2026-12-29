// O Nome no Avesso. O estado persistente avança apenas nos diálogos confirmados.
if(![0,1,2,3,4].includes(p.ribbon))p.ribbon=0;
if(p.ribbon===4)p.items["Laço de Nilo"]=1;
function ribbonBonus(){
  return p.vow==="luna"?"Único • Luna cura 6 a mais":"Único • +4 de dano de pulso";
}
function ribbonTarget(){
  if(!p.echo||p.q!==4||!["luna","mira"].includes(p.vow)||p.ribbon===4)return null;
  const south=p.vow==="luna";
  return [
    {x:625,y:345,action:"Chamar Luna",label:"Fita 999"},
    south?{x:818,y:416,action:"Abrir o ninho",label:"Ninho de junco"}:
          {x:1090,y:282,action:"Ler o lacre",label:"Lacre de Aureth"},
    {x:1119,y:345,action:"Bater na pedra",label:"Pedra 999"},
    {x:625,y:345,action:"Entregar a fita",label:"Luna"}
  ][p.ribbon];
}
function ribbonHint(){
  if(!p.echo)return "Ouça o eco no meio da ponte de Elden e guarde a fita.";
  if(p.q!==4||!p.vow)return "Restaure o sino e escolha em quem confiar.";
  return ["Chame Luna no meio da ponte de Elden.",
    p.vow==="luna"?"Primeira trilha ao sul após a ponte. Procure um ninho.":"Última trilha ao norte antes da mina. Procure um lacre.",
    "Na estrada, toque a pedra logo antes da entrada da mina.",
    "Volte ao meio da ponte para mostrar a mensagem a Luna.",
    "Laço de Nilo • "+ribbonBonus()+"<br>"+eveHint()][p.ribbon];
}
function ribbonNear(){
  const r=ribbonTarget();
  return !!r&&!room&&!p.inCave&&!p.vale.zone&&!p.coast&&!p.harbor&&!atGate()&&dist(p,r)<32;
}
function ribbonNext(step){
  if(!ribbonNear()||p.ribbon!==step)return;
  p.ribbon++;
  if(p.ribbon===4)p.items["Laço de Nilo"]=1;
  return ()=>say(ribbonHint());
}
function ribbonTalk(){
  if(!ribbonNear())return;
  const south=p.vow==="luna";
  if(!p.ribbon)return dialog("Luna • O Nome no Avesso",
    (p.party?"Luna solta sua mão.":"Luna chega correndo à ponte.")+
    " “Eu costurei esta fita no casaco do Nilo. Ele sempre virava a costura pra fora. Dizia que o avesso era o único lugar onde a Igreja não lia.”<br><br>"+
    (south?"“Você confiou em mim. Vou te mostrar onde escondíamos nossas cartas.”":"“Mira abriu os arquivos. O último lacre com a letra dele foi deixado na trilha da mina.”"),
    [["Procurar a mensagem",()=>ribbonNext(0)]]);
  if(p.ribbon===1)return dialog(south?"As cartas de infância":"Arquivo de Aureth",
    south?"Entre os juncos, um desenho de duas janelas e uma porta. “Duas batidas minhas, uma da Luna, duas minhas. Se a pedra responder, ainda estou aqui.”":
    "A cera guarda a impressão de uma chave. No verso, a ordem dos vigias para abrir a pedra. “Uma batida na entrada, duas na ronda, uma na saída.”",
    [["Memorizar o ritmo",()=>ribbonNext(1)]]);
  if(p.ribbon===2)return ribbonKnock("");
  dialog("Luna • A terceira margem",
    "“Nilo ainda está lá.” "+
    (p.knot63===1?"Com uma puxada, Luna abre a costura da fita. A outra mão continua na sua. ":
     p.knot63===2?"Luna prende a fita ao corrimão com duas voltas. Uma onda cobre a ponte. A fita aguenta. Só então ela abre a costura. ":
     "Luna descostura a fita. ")+
    "Dentro dela, duas mechas de cabelo presas a um cristal. "+
    (south?"“Ele guardou a minha também. Quando eu te curar, ele vai sentir que estamos aqui.”":"“Mira encontrou a data do registro. Foi escrito amanhã. Tente usar o pulso. Quero saber se ele escuta do outro lado.”")+
    "<br><br>"+icon("Laço de Nilo")+" Laço de Nilo<br>"+ribbonBonus(),
    [["Receber o laço",()=>ribbonNext(3)]]);
}
function ribbonKnock(seq,miss=false){
  if(p.ribbon!==2||!ribbonNear())return;
  const key=p.vow==="luna"?"212":"121";
  if(seq===key)return dialog("A voz sob a pedra",
    "“Luna, não atravesse. A ponte tem três margens. Na terceira, cada vez que o sino toca, eu acordo na véspera.”<br><br>A fita vira do avesso. No lugar de 999 aparece uma assinatura fresca. Nilo.",
    [["Levar a resposta",()=>ribbonNext(2)]]);
  const knock=n=>()=>{const s=seq+n;return key.startsWith(s)?ribbonKnock(s):ribbonKnock("",true)};
  dialog("Pedra 999",(miss?"A pedra ficou fria. Recomece o ritmo.":"Cada marca indica quantas vezes bater.")+
    "<br><br>Memória · "+key.split("").join(" — ")+"<br>Sua resposta · "+seq.padEnd(3,"·").split("").join(" — "),
    [["Uma batida",knock("1")],["Duas batidas",knock("2")]]);
}
function drawRibbon(X,Y){
  const r=ribbonTarget();
  if(!r||Math.abs(r.x-X-vw/2)>vw/2+50||Math.abs(r.y-Y-vh/2)>vh/2+80)return;
  g.save();g.translate(r.x,r.y-16);
  if(p.ribbon===2)shape("M-13 3L-9 -19L-1 -26L9 -19L13 3Z","#526478",ink,1.5);
  else if(p.ribbon===1&&p.vow==="luna")for(let i=0;i<4;i++)ellipse(0,-i*2,10+i,3,i%2?"#9d5d30":"#f1b768",.1*i);
  else if(!p.party&&p.ribbon!==1)hero(19,8,people[1].c,people[1].h,false,false);
  g.translate(0,-15+Math.sin(t*3)*2);
  glow(0,0,22,"#ffc069dc");
  g.rotate(.13*Math.sin(t*4));
  shape("M-2 0L-9 12L-4 10L-2 13L2 1L8 12L8 7L12 8L3 0Z","#c63363",ink,.7);
  shape("M0 0Q-14 -12 -10 1Q-9 6 0 2Q12 8 10 -4Q9 -9 0 0Z","#ff7496",ink,.8);
  ellipse(0,0,2.7,2.7,"#b5ffff");
  g.restore();tag(r.x,r.y-49,r.label,"#ffe89b");
}
