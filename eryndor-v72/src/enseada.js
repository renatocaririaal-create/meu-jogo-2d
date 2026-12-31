// A posição local da canoa é transitória. Cada par de boias é um ponto de retomada.
let pilot=null;
if(!Number.isInteger(p.channel)||p.channel<0||p.channel>3)p.channel=0;
const jettyNear=()=>p.coast&&dist(p,{x:485,y:339})<51;
const quayNear=()=>p.harbor&&dist(p,{x:411,y:386})<43;
function channelNote(){
  if(p.channel===3)return "Passagem aberta · fale com Dina no cais de Lúmen ou no píer de Âmbar para viajar.";
  return "Em Lúmen, procure a vela vermelha a meio caminho do farol. Dina mapeou "+p.channel+" de 3 passagens.";
}
function shortSail(){
  if(p.channel!==3||crossing||!(jettyNear()||quayNear()))return;
  depart(0,0,0,p.coast?"Porto de Âmbar":"Costa de Lúmen",true);
  crossing.direct=p.coast?"porto":"costa";
}
function dockTalk(){
  if(p.channel===3){
    const message=p.tide===3?"Inês me deu a primeira pérola que o filho trouxe da viagem. Vou guardar no leme.":
      "Já levei remédios do Nilo pra costa. Agora posso fazer a travessia até com neblina.";
    return dialog("Dina • Piloto da enseada",watches64()+"<br><br>"+message,[...bellActions70(),["Viajar para "+(p.coast?"Âmbar":"Lúmen"),()=>shortSail]]);
  }
  if(p.harbor)return dialog("Cais das Andorinhas","Um aviso de Inês está preso à corda. “Um deslizamento fechou a rota de Lúmen. Dina precisa de alguém para sondar o canal. Vá pela saída oeste de Elden.”");
  const note=p.channel?"A corda ainda está amarrada à última boia. Vamos terminar a sondagem?":
    (p.beacon?"O farol me trouxe até aqui. ":"")+"As pedras mudaram de lugar na última chuva. A tripulação de Inês passa o dia dando a volta pelo sul. Me ajuda a marcar um atalho?";
  dialog("Dina • A rota das andorinhas",watches64()+"<br><br>"+note+"<br><br>Conduza a canoa <strong>para cima entre as boias douradas</strong>. A corrente empurra de lado. Cada passagem fica salva. Se encalhar, recue e tente outra vez.",
    [...bellActions70(),[p.channel?"Retomar sondagem":"Conduzir canoa",()=>()=>{pilot={x:.5,y:0,tilt:0,bump:0,foam:0};}]]);
}
function stopPilot(){
  if(!pilot)return;
  dialog("Voltar ao cais?",p.channel+" de 3 passagens marcadas. Você pode retomar na última boia.",[["Desembarcar",()=>()=>{pilot=null;resetInput()}]]);
}
function gapCenter(i){return [.27,.74,.39][i]+(i===2?.085*Math.sin(t*1.45):0)}
const drift=i=>[.05,-.11,.14][i];
function channelStep(dt,dx,dy){
  const a=pilot,i=p.channel;
  $("use").hidden=false;$("use").textContent="Sair da canoa";
  a.bump=Math.max(0,a.bump-dt);
  const tide=drift(i)*Math.sin(Math.PI*a.y);
  const step=Math.max(.00001,104*dt);
  const x=dx/step,forward=-dy/step;
  a.tilt+=(x*.37+tide-a.tilt)*Math.min(1,dt*7);
  if(a.bump>0)return;
  a.x=clamp(a.x+dt*(x*.68+tide),.07,.93);
  const prev=a.y;
  a.y=clamp(a.y+dt*.49*forward,0,1);
  a.foam+=a.y-prev;
  if(a.y<1)return;
  if(Math.abs(a.x-gapCenter(i))>.128){
    a.y=.62;a.bump=.46;playAction(7,.7,.45);return;
  }
  p.channel++;
  if(!save()){
    p.channel=i;a.y=.72;a.bump=.5;say("Não foi possível salvar a passagem");return;
  }
  a.y=0;
  if(p.channel===3){
    pilot=null;resetInput();$("use").hidden=true;
    dialog("Canal de Lúmen aberto","Dina risca a terceira curva no mapa. “Veja as andorinhas. Elas já sabiam o caminho.”<br><br>A barca agora liga Lúmen e Âmbar nos dois sentidos, sem cobrar moedas.",[["Viajar para Âmbar",()=>shortSail]]);
  }
}
function channelLabel(){
  // Estima a deriva lateral até as boias com o remo para frente.
  const driftLeft=drift(p.channel)*(1+Math.cos(Math.PI*pilot.y))/(.49*Math.PI);
  const d=gapCenter(p.channel)-pilot.x-driftLeft;
  return "<small>CANAL DE LÚMEN · "+p.channel+"/3</small>"+(pilot.bump?"Recife · realinhe":Math.abs(d)<.106?"Entre as boias ↑":d>0?"Vire à direita →":"← Vire à esquerda");
}
function reef(x,y,s,j){
  g.save();g.translate(x,y);g.scale(j%2?-s:s,s);g.rotate(.28*Math.sin(j*17));
  ellipse(1,0,23+Math.sin(t*3+j)*2,11,"#60dfca57");
  ellipse(0,3,18,8,"#0d415e96");ellipse(0,2,16,6,"#a5ece3");
  shape("M-14 0L-7 -10L1 -14L9 -10L14 1L1 5Z","#304361","#1b3f53");
  shape("M-14 0L-7 -10L1 -14L9 -10L0 -8L-5 0Z","#739693");
  shape("M-7 -10L1 -14L9 -10L-1 -11Z","#b7c99c");g.restore();
}
function paintChannel(){
  const a=pilot,i=p.channel,w=Math.min(390,vw*.95),left=(vw-w)/2;
  const y0=vh*.69,dy=vh*.32,bar=y0-(1-a.y)*dy-19,mid=gapCenter(i)*w;
  g.save();box(0,0,vw,vh,fade(0,0,0,vh,"#164e76","#2bbaa8"));
  g.translate(left,0);
  for(let j=0;j<(p.lightMode?58:136);j++){
    const y=((j*47+t*19+a.foam*dy)%vh),x=(j*87+Math.sin(t+j)*6)%(w+90)-45;
    ellipse(x,y,3+j%9,.8,j%2?"#9df5e266":"#103f6c44",.12*Math.sin(t+j));
  }
  const offset=a.foam*dy;
  for(const side of [-1,1]){
    const bank=side<0?0:w;
    g.save();g.translate(bank,0);g.scale(-side,1);
    box(-vw,0,vw-12,vh,"#466a52");
    for(let j=Math.floor(-offset/25)-2;j<(vh-offset)/25+2;j++){
      const y=j*25+offset,phase=j*7+side*10;
      const edge=-15+9*Math.sin(phase*.23)+4*Math.cos(phase);
      ellipse(edge-18,y,42,33,"#2d8792");
      ellipse(edge-24,y,41,31,"#465c65");
      ellipse(edge-30,y-6,39,27,i===0?"#568966":i===1?"#708064":"#64776e");
      if(j%3===0)ellipse(edge-31,y-8,23,15,"#97b365");
      reef(edge+4,y+6*Math.sin(phase),.94+.31*Math.cos(phase*1.7),j+18);
    }
    if(vw-w>48){
      for(let k=0;k<Math.ceil((vw-w)/140);k++){
        for(let j=Math.floor(-offset/53)-1;j<(vh-offset)/53+3;j++){
          const q=Math.abs(j*17+k*5+side*11);
          const x=-78-k*70+8*Math.sin(q),y=j*53+offset+16*Math.cos(q*2);
          g.drawImage(canopies[(q%3)*3+(q%4===0?1:0)],x-51,y-86,100,104);
        }
      }
    }
    g.restore();
  }
  for(let j=0;j<6;j++){
    const x=w*(.14+.72*((j*.29+t*.045)%1)),y=(vh*1.5-j*16+offset*.6-t*8)%vh;
    ellipse(x,y,6,2.5,"#13546672",-.12);
    ellipse(x-6,y,2,3,"#124b5d70",Math.sin(9*t+j)*.62);
  }
  // A espuma indica a direção da corrente.
  for(let j=0;j<11;j++){
    const x=w*(.12+.76*((j*.32+t*Math.abs(drift(i)))%1)),y=vh*(.42+.21*((j*.47)%1));
    g.save();g.translate(drift(i)<0?w-x:x,y);g.scale(drift(i)<0?-1:1,1);
    shape("M-9 0Q0 -3 6 0L2 2",null,"#c7ffef75",1.4);g.restore();
  }
  for(const side of [-1,1]){
    const post=mid+side*.17*w;
    for(let x=post+side*17;x>=0&&x<=w;x+=side*20)reef(x,bar+Math.sin(x-post)*5,.82+.15*Math.sin((x-post)*4),Math.round(Math.abs(x-post)));
    const bob=bar+Math.sin(t*4+side)*1.6;
    glow(post,bob,20,"#ffdd7680");
    ellipse(post,bob+4,10,4,"#d4ffed");
    ellipse(post,bob,7,7,ink);ellipse(post,bob,5.5,5.5,"#ffbd38");
    box(post-1,bob-16,2,15,wood);
    g.save();g.translate(post,bob-16);shape("M0 0L11 4L0 8Z","#ffde72",ink);g.restore();
  }
  for(let j=0;j<3;j++){
    g.save();g.translate(mid,bar+15+j*12);
    g.globalAlpha=.48+.31*Math.sin(5*t+j);shape("M-6 4L0 0L6 4",null,cream,2);g.restore();
  }
  g.translate(a.x*w,y0);g.rotate(a.tilt+(a.bump?Math.sin(t*42)*.16:0));
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    shape("M6 0Q11 23 22 36",null,"#bcfff0aa",2);
    g.rotate(.38*Math.sin(t*6));box(5,0,15,2,wood);ellipse(20,1,6,2.6,"#fcce79");g.restore();
  }
  shape("M0 -23Q17 -4 8 19H-8Q-17 -4 0 -23Z","#c97843",ink,2);
  shape("M0 -16Q12 -3 6 15H-6Q-12 -3 0 -16Z","#713c36","#ffc566");
  box(-7,2,14,4,"#e8ae64");ellipse(0,-1,7,7,"#d84436");ellipse(0,-4,5,5,"#ffcb82");
  shape("M-6 -3Q-6 -12 4 -10L7 -3L1 -6Z","#405771",ink);
  g.restore();
}
function drawDock(port){
  const x=port?411:485,y=port?386:339;
  if(!port){
    for(let i=0;i<5;i++){
      const wing=4*Math.sin(t*6+i);
      g.save();g.translate(470+130*Math.sin(t*.26+i*.19),190+i*8+11*Math.cos(t+i));
      shape("M-8 "+wing+"Q-4 -3 0 1Q4 -3 8 "+wing,null,"#243851",1.6);
      g.restore();
    }
  }
  g.save();g.translate(x,y);
  if(!port){
    for(let j=0;j<10;j++){
      box(-22,-80+j*6,44,6,wood);box(-21,-80+j*6,42,5,j%2?"#c58951":"#d3a36a");
    }
    for(const d of [-1,1])for(const j of [-79,-43,-22]){
      ellipse(d*21,j,4,5,wood);ellipse(d*21,j-3,4,3,"#e8ba7c");
    }
  }
  if(!port||p.channel===3){
    g.save();g.translate(port?4:-46,port?105:-73);g.scale(.67,.67);ferry(0,0,false);g.restore();
    hero(-43,port?-16:2,"#bc5140","#303858",false,false);
    dinaHands64(port?-16:2);
    tag(-43,port?-59:-42,p.channel===3?"Dina":"Dina ◆",cream);
  }
  box(22,-44,3,44,wood);
  shape("M24 -44L46 -38L24 -31Z","#be4142",ink);
  if(p.channel===3)glow(23,-37,16,"#ffdf83");
  g.restore();
}
