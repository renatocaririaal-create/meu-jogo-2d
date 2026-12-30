// A pista e a recompensa persistem. O ritmo só existe durante a tentativa.
const chimeSpot={x:733,y:524,name:"Sino do Regresso"};
if(![0,1,2].includes(p.chime))p.chime=0;
let chiming=null,lastChimeGuard=null;
function chimeHint(){
  return ["Prenda uma fera nos cipós ou devolva uma semente com o escudo.",
    "Siga os vaga-lumes ao sul da ponte e examine o sino.",
    "Badalo de cobre • uma defesa perfeita reduz em 1 s a recarga restante do Pulso."][p.chime];
}
function findChime(){
  if(p.chime)return;
  p.chime=1;
  if(!save()){p.chime=0;return}
  say("Vaga-lumes ao sul • Sino do Regresso");
}
function chimeNear(){return atlasHere()&&p.chime!==2&&dist(p,chimeSpot)<37}
function chimeTalk(){
  if(!p.chime)return dialog(chimeSpot.name,"Um fio de cobre se perde nas raízes. "+chimeHint());
  dialog(chimeSpot.name,"Na madeira, sete riscos e seis nomes. A letra é de Ivo. “Se a ponte sumir na neblina, bata duas vezes. Eu vou buscar você.”<br><br>Toque no escudo quando o círculo ficar azul. Responda duas vezes. Se errar, espere a próxima onda.",[
    ["Chamar Ivo",()=>()=>{chiming={age:0,hits:0}}]
  ]);
}
function tickChime(dt){
  if(!chiming)return;
  if(!chimeNear()){chiming=null;return}
  chiming.age+=dt;
  if(chiming.age>=2.65)chiming.age=0;
}
function chimeBlue(){return chiming&&chiming.age>=1.55&&chiming.age<2.35}
function answerChime(){
  if(!chiming||!chimeNear())return;
  if(!chimeBlue()){say("Fora do ritmo");toast=.75;return}
  if(!chiming.hits){
    chiming.hits=1;chiming.age=0;
    say("Uma batida volta do rio…");
    return;
  }
  chiming=null;
  dialog("A sétima volta","Duas respostas vêm da ponte. Uma terceira vem debaixo dos seus pés. No verso do badalo está gravado 999.<br><br>Ivo grita da margem. “Sete! Hoje voltaram sete!”<br><br>Badalo de cobre • cada defesa perfeita desconta 1 s da recarga do Pulso.",[
    ["Guardar o badalo",()=>{
      if(p.chime!==1||!chimeNear())return;
      p.chime=2;
      if(p.pin==="chime")p.pin=null;
      return ()=>say(chimeHint());
    }]
  ]);
}
function drawChime(){
  if(p.chime===1){
    for(let i=0;i<13;i+=p.lightMode?2:1){
      const u=(i/13+t*.14)%1,x=763+8*Math.sin(5*u)-30*u*u+6*Math.sin(i+t*3),y=365+152*u;
      glow(x,y,8,"#ffb4349c");ellipse(x,y,1.6,1.4,"#fff8aa");
    }
  }
  g.save();g.translate(chimeSpot.x-22,chimeSpot.y);g.scale(-1,1);
  ellipse(1,1,32,8,"#15372d66",-.14);
  shape("M-30 4Q-17 -4 -23 -37L-28 -47L-19 -44L-12 -55L-14 -39Q-3 -49 19 -41L27 -45L20 -36Q0 -39 -13 -31Q-18 -6 -7 0L-19 -1Z","#654131","#2a2731",1.6);
  shape("M-22 0Q-17 -15 -19 -35L-13 -40Q-4 -45 11 -41",null,"#c08a53",2);
  for(let i=0;i<9;i++)ellipse(i*5-20,-43-Math.sin(i)*3,6,3,i%2?"#91af45":"#487446",i*.7);
  for(let i=0;i<7;i++)ellipse(i*6-22,1+Math.sin(i*5)*2,5,3,i%2?"#607853":"#849760",i);
  g.translate(4,-39);g.rotate((chiming?.28:.07)*Math.sin(t*(chiming?7:2)));
  shape("M0 0V9",null,"#f3c870",2);
  ellipse(0,21,4,4,"#462832");
  shape("M-11 21Q-6 18 -7 13Q-6 6 0 7Q7 6 7 14L11 21Z",fade(0,7,0,16,"#ffde73","#b75d32"),"#482436",1.5);
  shape("M-9 19H9M-4 12V16",null,"#fff1ae",1.6);
  if(p.chime===1)glow(0,18,21,"#ffc44466");
  g.restore();
}
function drawChimeCue(){
  const blue=chimeBlue()&&t-guardStart>=1.35,r=blue?23:Math.max(17,47-chiming.age*15.5);
  g.save();g.translate(p.x,p.y-14);
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);
  g.strokeStyle=blue?"#68fbff":"#ffdb72";g.lineWidth=blue?3:1.4;g.stroke();
  tag(0,56,(blue?"Escudo!":"Espere")+"  "+chiming.hits+"/2",blue?"#a8fcff":cream);
  g.restore();
}
