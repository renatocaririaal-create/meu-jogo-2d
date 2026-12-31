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
  const e=valeFoes.find(a=>a.matron);
  const hint=e&&spiderHint68(e);
  if(hint)return hint;
  if(web>0)return "Teia · use o pulso";
  if(venom>0)return "Veneno · "+Math.ceil(venom)+" s";
  if(!silkClear()){
    return e&&e.x<p.x?"Guardiã a oeste":"Guardiã a leste";
  }
  if(!b.silk){
    if(silkReady())return "Casulo ao norte";
    if(b.west!==1)return p.x<440?"Prisma do poente":"Prisma a sudoeste";
    return p.x<605?"Prisma a leste":"Prisma da nascente";
  }
  if(!p.nest68)return silkNear()==="Bolsa de Íris"?"Abra a Bolsa de Íris":"Bolsa de Íris "+bearing62(650,257);
  return b.chest?"Saída a oeste":"Baú a leste";
}
function silkTalk(a){
  const b=p.ridge;
  if(a==="Bolsa de Íris")return bagTalk68();
  if(a==="Casulo"){
    if(!silkReady())return dialog("Três batidas","Uma voz abafada conta os intervalos entre as gotas. “Ainda estou aqui! Leve a luz do cristal do poente até o outro. Depois aponte para mim!”");
    return dialog("Íris • A colhedora","O último fio se desfaz. Íris guarda um frasco no bolso e esconde as mãos atrás das costas.<br><br>“Eu disse à aldeia que essa seda já estava solta. Cortei a teia com os ovos dentro. Amanhã vou devolver o que sobrou.”",[
      ["Dividir o antídoto",()=>{
        if(!silkReady()||b.silk||!silkClear())return;
        b.silk=true;
        return ()=>dialog("Infusão de seda","Íris ensina a filtrar o remédio com os fios vazios. Cada poção recupera mais 15 de vida, em qualquer região. O veneno das aranhas dura metade do tempo.<br><br>Toc, toc. Íris olha para o chão. “Os ovos! Abra a <strong>Bolsa de Íris</strong> aqui mesmo, onde estava o casulo.”");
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
  const {task,story}=irisDuty68();
  const warning=p.ridge.raid?"“Saqueador! Vou dar o sinal. Ajude Bia e Rui!”<br><br>":"";
  return dialog("Íris • "+task,warning+story+"<br><br>Infusão ativa · "+potionPower()+" de vida por poção. Veneno reduzido a 2 segundos.");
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
  const q=e.matron,charge=e.wind>0?1-.8*e.wind/e.delay:0;
  const age=t-e.impact,cast=age>=0&&age<.27?Math.sin(Math.PI*Math.sqrt(age/.27)):0;
  const hurt=Math.max(0,e.flash||0)/.15,down=e.stun>0?1-cast:0;
  const step=e.walking&&!charge&&!down&&!cast,breath=Math.sin(t*(step?14:3.4));
  const dark="#161328",edge=q?"#58cfc2":"#e37158",gem=q?"#94fff5":"#ffca56";
  g.save();g.lineJoin="round";g.lineCap="round";
  if(q)g.scale(1.21,1.21);
  ellipse(0,-1,25+cast*5,6,shade);
  g.translate(-hurt*4,breath+charge*2+down*4-hurt*3+cast*3);
  g.rotate(hurt*.19+down*.14);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    for(let j=0;j<4;j++){
      const wave=step?Math.sin(t*15+Math.PI*(j+(d>0))):0;
      const lift=j===3?charge*14-cast*6:0;
      const x=[17,24,27,19][j]+wave*2+charge*4+cast*5-down*5;
      const y=-28+j*6-lift+down*6+breath*d;
      const a=[24,34,36,26][j]-(j===3?charge*9:0)+wave*3+cast*5-down*9;
      const b=-14+j*6+Math.min(0,wave)*6-lift+hurt*3;
      const leg=`M6 ${-18+3*j} L${x} ${y} L${a} ${b}`;
      shape(leg,null,dark,q?6:5);
      shape(leg,null,q?"#30748c":"#993c59",q?3.5:2.5);
      shape(`M${x} ${y}l${(a-x)*.54} ${(b-y)*.54}`,null,edge,2);
      ellipse(x,y,2,1.7,gem);
    }
    g.restore();
  }
  g.scale(1+charge*.13+down*.12,1-charge*.14-down*.22+cast*.1);
  if(q){
    shape("M-15 -19L-17 -34L-8 -29L0 -38L8 -29L17 -34L15 -19L0 -10Z",hurt?cream:"#165672",dark,2);
    shape("M-16 -32L-9 -22L-12 -22L0 -14L12 -22L9 -22L16 -32L5 -26L0 -36L-5 -26Z",edge);
    shape("M0 -34L6 -26L0 -18L-6 -26Z","#128d9d",dark,1.6);
    shape("M0 -33L0 -20L-5 -26Z",gem);
  }else{
    ellipse(0,-21,14,14,dark);ellipse(0,-21,12,12,hurt?cream:"#772e56");
    shape("M-10 -29Q0 -33 10 -29L3 -25L9 -19L-9 -19L-3 -25Z",edge);
    shape("M-6 -29H6L0 -24Z",gem);
    ellipse(-9,-25,1.4,3,"#ffc0ae",.45);
  }
  g.translate(0,cast*4-charge*2);
  shape("M-13 -15Q0 -24 13 -15L10 -5L0 0L-10 -5Z",dark);
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    ellipse(9,-15,1.5,1.5,gem);
    ellipse(5,-11,q?4:3.3,down?1:3,gem,down?.3:-.32);
    if(!down)ellipse(5,-11,1,2,dark);
    g.translate(5,-5);g.rotate(-charge*.8+cast*.38);
    shape("M-2 0Q-3 4 -1 9Q5 4 3 -1Z","#fff1cf",dark,1);
    g.restore();
  }
  if(charge&&(!e.pattern68||e.pattern68==="web")){
    glow(0,-4,22*charge,"#ffffffe6");
    ellipse(0,-4,5*charge,5*charge,"#f8ffff");
  }
  g.restore();
  if(down)for(let j=0;j<3;j++){
    const angle=5*t+j*2.094;
    g.save();g.translate(21*Math.cos(angle),-(q?39:32)+4*Math.sin(angle));
    shape("M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z","#ffdc68",dark);g.restore();
  }
}
