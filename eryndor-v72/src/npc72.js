// A carga é a única memória destas falas. Conversar não altera a entrega.
function marketWords72(r){
  if(p.vale.moss!==2)return "";
  const stage=p.carga72||0;
  if(r.vendor===0)return "<br>"+[
    "Leva o manifesto da farinha até Nilo, em Aster? Falta a assinatura dele.",
    "Guardei uma cópia. Leve o original a Nilo, em Aster, a oeste.",
    "Nilo devolveu o recibo com uma migalha na dobra. Foi o melhor pagamento da viagem."
  ][stage];
  if(r.vendor===1)return "<br>"+[
    "Amarrei o alecrim com uma fita. Bram ainda tem o manifesto, aqui à esquerda.",
    "Esse selo é do Bram! Mostre o manifesto a Nilo em Aster. O alecrim vai depois.",
    "Reconheci meu alecrim pelo cheiro antes de abrir o embrulho. Nilo mandou pão pra botica!"
  ][stage];
  return "";
}
function villageWords72(i){
  if(i!==1||p.vale.moss!==2)return "";
  return "<br>"+[
    "Deixei uma linha em branco no registro da feira. Bram ficou com o manifesto lá na feira.",
    "Conheço esse selo. Abra o Manifesto da Lua e me ajude a ler a marca na dobra.",
    "A farinha chegou aos fornos comunitários. Mandei o recibo pro Bram e um pão de alecrim pra Lira."
  ][p.carga72||0];
}
function loaf72(){
  shape("M-10 1Q-9 -6 0 -6Q9 -6 10 1Q10 6 0 6Q-10 6 -10 1Z","#d98631",ink,1.5);
  shape("M-6 0L-3 -4M-1 0L2 -4M4 0L6 -3",null,"#ffdf91",2);
  for(let i=0;i<2;i++){
    const u=(t*.65+i*.5)%1;
    g.globalAlpha=.8*(1-u);
    const x=i*6-3+Math.sin(u*6);
    ellipse(x,-7-u*9,1,2,cream);
  }
}
function cargoGesture72(r){
  if(p.vale.moss!==2)return;
  const stage=p.carga72||0,bob=Math.sin(t*2+(r.vendor??2));
  g.save();
  if(r.vendor===1&&stage!==2){
    g.translate(r.x+17,r.y-21);
    g.rotate(.27+bob*.16);
    shape("M0 2V-17",null,ink,2);
    for(let j=0;j<3;j++){
      shape("M0 0Q-7 -1 -7 -6L0 -2L6 -7Q7 -2 0 0Z","#88d394",ink,1);
      g.translate(0,-5);
    }
    box(-3,12,6,3,stage?"#d05240":"#e9bf71");
  }else if(stage===2&&r.vendor!==0){
    g.translate(r.x+18,r.y-16+1.5*bob);
    loaf72();
  }else{
    g.translate(r.x+18,r.y-19+2*bob);
    g.rotate(.12*bob);
    shape("M-7 -9H7V9H-7Z",cream,ink,1.5);
    shape("M-4 -5H4M-4 -2H2",null,"#955c40",1.5);
    if(stage===2)shape("M-4 3L-1 6L4 1",null,"#23754d",2);
    else if(!stage)shape("M0 2Q0 6 6 5Q1 10 0 2Z","#bc3332",ink,.7);
  }
  g.restore();
}
