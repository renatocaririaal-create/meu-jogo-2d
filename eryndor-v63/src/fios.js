// O baú antigo também confirma a vitória sobre a guardiã.
const silkClear=()=>p.ridge.chest||p.ridge.matron;
const silkSites=[{x:390,y:461,name:"Prisma do poente"},{x:650,y:461,name:"Prisma da nascente"},{x:650,y:257,name:"Casulo"}];
const silkReady=()=>p.ridge.west===1&&p.ridge.east===2;
function silkNear(){
  const site=silkSites.find(s=>dist(p,s)<48);
  if(!site)return null;
  return site===silkSites[2]&&p.ridge.silk?"Bolsa de Íris":site.name;
}
function silkLabel(){
  const b=p.ridge;
  if(web>0)return "Teia · use o pulso";
  if(venom>0)return "Veneno · "+Math.ceil(venom)+" s";
  if(!silkClear()){
    const e=valeFoes.find(a=>a.matron);
    return e?.wind>0?"Saia da marca!":e?.stun>0?"Ataque agora!":e&&e.x<p.x?"Guardiã a oeste":"Guardiã a leste";
  }
  if(!b.silk){
    if(silkReady())return "Casulo ao norte";
    if(b.west!==1)return p.x<440?"Prisma do poente":"Prisma a sudoeste";
    return p.x<605?"Prisma a leste":"Prisma da nascente";
  }
  return b.chest?"Saída a oeste":"Baú a leste";
}
function silkTalk(a){
  const b=p.ridge;
  if(a==="Bolsa de Íris")return dialog(a,"Um raminho de arruda e um bilhete. “Deixei a bolsa para as aranhas. A seda é delas. Me encontre na Aldeia da Névoa.”");
  if(a==="Casulo"){
    if(!silkReady())return dialog("Três batidas","Uma voz abafada conta os intervalos entre as gotas. “Ainda estou aqui! Leve a luz do cristal do poente até o outro. Depois aponte para mim!”");
    return dialog("Íris • A colhedora","O último fio se desfaz. Íris guarda um frasco no bolso e esconde as mãos atrás das costas.<br><br>“Eu disse à aldeia que essa seda já estava solta. Cortei a teia com os ovos dentro. Amanhã vou devolver o que sobrou.”",[
      ["Dividir o antídoto",()=>{
        if(!silkReady()||b.silk||!silkClear())return;
        b.silk=true;
        return ()=>dialog("Infusão de seda","Íris ensina a filtrar o remédio com os fios vazios. Cada poção recupera mais 15 de vida, em qualquer região. O veneno das aranhas dura metade do tempo.");
      }]]);
  }
  if(b.silk)return dialog(a,"O cristal ilumina os fios vazios. Agora a colhedora espera na aldeia.");
  if(!silkClear())return say("Afaste a guardiã primeiro");
  const key=a===silkSites[0].name?"west":"east";
  if(key==="east"&&b.west!==1)return dialog(a,"O cristal está frio. O primeiro feixe vem da parede oeste.");
  const turn=n=>()=>{
    b[key]=n;
    say(silkReady()?"O casulo está se abrindo!":key==="west"&&n===1?"Siga a luz para a direita":"A luz se perde na pedra");
  };
  dialog(a,key==="west"?"A luz vem do teto. Há outro prisma à direita, no mesmo nível.":"Três batidas vêm de cima, do outro lado da sala. Aponte o feixe para o casulo.",[
    ["Direita",turn(1)],["Cima",turn(2)],["Esquerda",turn(3)]]);
}
function silkVillage(){
  return dialog("Íris • Aldeia da Névoa","Íris separa os fios vazios num cesto. “Contei a verdade. Agora me pagam para marcar os ninhos, e só colho depois que os filhotes saem.”<br><br>Infusão ativa · "+potionPower()+" de vida por poção. Veneno reduzido a 2 segundos.");
}
function silkBeam(x,y,X,Y){
  const path="M"+x+" "+y+"L"+X+" "+Y;
  shape(path,null,"#39dec842",10);shape(path,null,"#93fff5",2);
  for(let j=0;j<5;j++){
    const f=(t*.55+j/5)%1;
    ellipse(x+(X-x)*f,y+(Y-y)*f,3,3,"#f2fff4");
  }
}
function silkFloor(){
  // Filões e sedimentos pintados uma única vez no terreno.
  for(let j=0;j<470;j++)ellipse(246+R(614),194+R(364),4+R(17),1+R(6),pick(["#16233a4d","#68659429"]),-.32);
  for(let j=0;j<42;j++){
    const x=246+R(605),y=j%2?187+R(24):562+R(32);
    ellipse(x,y,14+R(21),9+R(11),"#1f2c43",-.2);ellipse(x-4,y-6,12+R(10),6,"#384861",-.2);
    if(j%3===0){
      glow(x,y-10,32,"#65e0fa77");
      g.save();g.translate(x,y);
      shape("M-11 0L-15 -23L-4 -14L1 -39L8 -23L5 -3Z","#377598",ink);
      shape("M-4 -14L1 -39L2 -9L-2 -1Z","#a9faff");g.restore();
    }
  }
  for(const [x,y] of [[390,461],[650,461],[650,257]]){
    ellipse(x,y,33,15,"#181f38");ellipse(x,y,29,12,"#6f7080");ellipse(x,y,26,10,"#2d3953");
  }
}
function drawSilk(){
  const b=p.ridge;
  silkBeam(390,190,390,440);
  for(const [i,s] of silkSites.slice(0,2).entries()){
    const x=s.x,k=i?b.east:b.west;
    if(k&&(!i||b.west===1))silkBeam(x,440,k===2?x:k===3?x-105:i?838:650,k===2?(i?208:194):440);
    g.save();g.translate(x,440);
    glow(0,0,37+4*Math.sin(t*3),i&&b.west!==1?"#725a96aa":"#34e2dbbb");
    shape("M0 -21L14 0L0 18L-14 0Z","#2c98a9",ink,2);
    shape("M0 -20L1 6L-13 0Z","#bbfffe");shape("M0 18L1 6L14 0Z","#5de5db");
    g.restore();
  }
  if(!b.silk){
    g.save();g.translate(650,198+2*Math.sin(t*3));
    shape("M0 -62V-14",null,"#d7d9ee",2);ellipse(0,0,17,24,"#9d9eb7");
    for(let j=-2;j<=2;j++)ellipse(0,j*7,16-Math.abs(j),3,"#e2edfa",j*.19);
    if(silkReady())glow(0,0,43,"#8fffeecc");
    g.restore();
    if(dist(p,silkSites[2])>52)tag(650,164,"Casulo",cream);
  }else{ellipse(650,250,12,8,wood);box(645,241,10,4,"#d19a50")}
}
function spiderSkin(e){
  const queen=e.matron,high=e.wind>0?1-e.wind/e.delay:0;
  g.save();if(queen)g.scale(1.22,1.22);
  const shell=queen?"#17677b":"#68365d",tip=queen?"#6cfff3":"#ff9667";
  ellipse(0,-2,26,7,shade);
  g.translate(0,high*4-(e.flash>0?3:0));
  for(const d of [-1,1])for(let j=0;j<4;j++){
    const wave=Math.sin(t*(e.walking?15:4)+j*2+d);
    const x=d*(19+wave*2+high*4),y=-26+6*j-high*9;
    const path="M"+d*5+" -12L"+x+" "+y+"L"+d*(30-Math.abs(j-1)*3)+" "+(-12+5*j+wave*2);
    shape(path,null,ink,4);shape(path,null,queen?"#509ba5":"#bd6371",1.7);
    ellipse(x,y,2,2,tip);
  }
  ellipse(0,-20,15,15,ink);ellipse(0,-21,13,13,e.flash>0?cream:shell);
  shape("M-12 -26L-4 -23L0 -32L4 -23L12 -26L0 -15Z",tip);
  ellipse(0,-9,12,9,"#211b34");
  for(const d of [-1,1]){
    ellipse(d*5,-10,3,2,tip);ellipse(d*9,-13,1,1,cream);
    ellipse(d*4,-3,1.5,4,cream,d*.3);
  }
  if(e.stun>0)for(let i=0;i<3;i++)ellipse(15*Math.cos(6*t+i*2.1),-35+4*Math.sin(6*t+i*2.1),2,2,"#ffda69");
  if(high)glow(0,-5,high*22,"#cfffffaa");
  g.restore();
}
