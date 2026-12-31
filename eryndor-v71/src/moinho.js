// Os caminhos e a arte usam a mesma linha central.
function bypassX(y,east){
  return (east?794:310)+(east?49:-36)*Math.sin((y-310)*Math.PI/280);
}
function onBypass(x,y){
  return y>=310&&y<=590&&[false,true].some(e=>Math.abs(x-bypassX(y,e))<49);
}
const millGate={x:273,y:448},lookout={x:843,y:450};
function roadStop(){
  if(dist(p,{x:522,y:650})<46)return "Marco da Serra";
  return dist(p,millGate)<48?"Comporta":dist(p,lookout)<48?"Mirante":"";
}
function openStop(){
  if(roadStop()==="Marco da Serra")return passNotice61();
  if(roadStop()==="Mirante"){
    const a=incident;
    const report=a?(a.y<450?"Ao norte":"Ao sul")+(a.x<550?", a oeste":", a leste")+
      (a.fight?(valeFoes.length?", Sena luta na estrada.":", a patrulha abriu passagem."):", vi a carroça de Dora."):"";
    return dialog("Mirante das Andorinhas",report+(p.pennant===2?"<br>A faixa azul voltou a indicar o canal norte.":"<br>A bandeira azul está presa pela metade.")+"<br><br>O telhado dourado a nordeste é o Trevo. Ao sul, o cedro marca a entrada de Bruma. A fumaça além da passagem central vem da Serra.",[["O recado do vento",()=>windNote65],["Ver caminhos",roadMap],...(p.pennant===2?[]:[[p.pennant?"Reler aviso":"Examinar bandeira",flagTalk]])]);
  }
  if(roadStop()!=="Comporta")return;
  if(p.mill)return dialog("Moinho do Cais",p.mill===1?
    "O primeiro saco de farinha seguiu para o sul de Elden. Breno espera entre a pousada e a botica.":
    "O rodado gira. Na porta, Breno gravou seu nome na madeira.");
  dialog("A roda parada","Uma viga caiu entre as pás. Na tábua de entregas, alguém riscou o nome da pousada de Elden três vezes. Um bilhete de Breno ainda está pregado ali.<br><br>“Se faltar farinha amanhã, vou ter que mandar os viajantes embora.”",
    [["Soltar a viga",()=>{
      if(p.mill)return;
      p.mill=1;
      return ()=>say("A roda voltou a girar • Procure Breno ao sul da praça");
    }]]);
}
function breadTalk(a){
  if(a.id==="leo")return dialog("Léo • Entregas",p.mill?
    "Chegou farinha! Breno até me deixou levar o primeiro pão pro pessoal da barca.":
    "Levei trigo pro moinho e voltei com o saco inteiro. Desça pela saída sul, vire à esquerda rumo ao cais e siga o riacho para o sul.");
  if(!p.mill)return dialog("Breno • Pousada","Só sobrou a casca. O moinho parou e eu prometi café pra doze pessoas. Saia ao sul, vire para o cais e desça na placa do moinho.");
  if(p.mill===1)return dialog("Breno • A primeira fornada","“Doze hóspedes, treze pães.” Ele parte o último ao meio e guarda uma metade no bolso. “Essa é pro moleiro. Leve provisões pra viagem.”",
    [["Receber 2 poções",()=>{if(p.mill===1){p.mill=2;p.pots+=2;return ()=>say("Breno • +2 poções")}}]]);
  dialog("Breno • Pousada","Guardei a ponta mais tostada pra você. O moleiro ainda conta a história da viga toda vez que passa por aqui.");
}
function paintBypasses(){
  g.save();
  for(const [w,c] of [[43,"#506636"],[37,"#d8bb78"],[29,"#266676"],[23,"#42a9aa"]])
    shape("M-25 501Q164 556 204 469Q225 425 205 403T117 391",null,c,w);
  for(let i=0;i<95;i++){
    const y=410+R(69);
    ellipse(201+R(18),y,1,2+R(4),"#b5fff94d",.15);
  }
  // Moinho de madeira junto ao canal.
  ellipse(178,451,66,16,"#17392d66");
  box(135,388,80,60,wood);box(139,390,72,53,"#f4d8a1");
  for(let x=144;x<216;x+=30)box(x,390,5,55,wood);
  box(134,411,80,5,wood);box(152,419,18,28,"#553434");
  for(let i=0;i<5;i++){
    const y=356+i*8;
    shape("M"+(147-i*4)+" "+y+"h"+(56+i*8)+"l5 12h-"+(66+i*8)+"Z",i%2?"#b95330":"#d06c36","#743331",2);
  }
  for(let i=0;i<3;i++)ellipse(130+i*10,445-i%2*6,7,9,"#d59f52");
  // Encosta de Aster, com um pátio de observação.
  for(let i=0;i<36;i++){
    const x=918+R(163),y=374+Math.floor(i/6)*27+R(14);
    g.save();g.translate(x,y);const z=.6+rand()*.65;g.scale(z,z);
    ellipse(0,2,36,12,"#25383a77");
    shape("M-30 0L-22 -18L-4 -29L17 -26L29 -8L22 6L-9 9Z","#525860","#434750",2);
    shape("M-30 0L-22 -18L-4 -29L17 -26L6 -10L-12 -6Z","#b5a584");
    shape("M-12 -6L6 -10L17 -26L29 -8L7 -4L-9 9Z","#898177");
    shape("M-22 -18L-4 -29L17 -26L-1 -23Z","#dfca98");
    if(i%3)tuft(-21,6,6,grass);
    g.restore();
  }
  fence(895,462,6);
  for(const [x,y,label] of [[354,385,"Moinho ↓"],[346,547,"↑ Cais"],[746,387,"Mirante ↓"],[743,548,"↑ Aster"]])waySign(x,y,label);
  g.restore();
}
function millMotion(){
  if(p.x>610)windBell65();
  if(p.x<570){
    g.save();g.translate(211,440);
    if(p.mill)g.rotate(t*.86);
    for(let i=0;i<10;i++){
      g.rotate(Math.PI/5);box(-3,-30,6,30,"#492c29");box(-2,-29,3,27,"#bc7741");
      box(-8,-31,16,6,wood);box(-7,-31,14,3,"#efb962");
    }
    ellipse(0,0,9,9,ink);ellipse(0,0,6,6,"#e8bb73");g.restore();
    if(!p.mill)shape("M182 459L236 427",null,"#563831",7);
    else for(let i=0;i<9;i++)ellipse(201+i*2,470+(t*25+i*7)%21,2,1.5,"#c5fff4bf");
  }else for(let i=0;i<5;i++){
    const x=914+64*Math.cos(t*.45+i),y=385+i*17+12*Math.sin(t*.64+i);
    const wing=5*Math.sin(t*6+i);
    g.save();g.translate(x,y);shape("M-7 "+wing+"L0 2L7 "+wing,null,"#293848",1.8);g.restore();
  }
}
