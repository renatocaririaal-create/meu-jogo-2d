// As janelas usam o juramento e o atlas. Os lampiões continuam independentes.
function etapaJanela73(){
  return p.star62===2&&p.bruma.wins===7&&[1,2].includes(p.bruma.oath)?p.sinal73||0:-1;
}
function memoria73(vila){
  const cedro=vila===1,origem=vila!==p.bruma.oath,etapa=etapaJanela73();
  if(etapa<0)return cedro?"Ari deixou a capa secando junto ao fogo.":"Zel guardou um banco perto da janela.";
  if(!etapa)return origem?"Há uma carta aberta com o selo de Cora.":"A cortina ainda está presa com um nó.";
  if(etapa===1)return origem?"Quatro riscos no peitoril marcam o compasso.":"Uma vela espera ao lado da cortina.";
  return cedro?"O pai voltou pela curva dos pinheiros. Deixou as botas na porta.":
    "A última estrela toca a chaminé. A menina já tem farinha até no nariz.";
}
function noticia73(town){
  const etapa=etapaJanela73();
  if(etapa<=0)return "Em "+town+", as crianças já acharam as quatro estrelas do mapa!";
  if(etapa===1)return "Aprendeu as quatro piscadas em "+town+"? Leve o sinal à pousada de "+(town==="Sol"?"Cedro":"Sol")+".";
  return town==="Sol"?"Desenhei a chaminé de Sol. A menina me mandou um pão do tamanho do atlas!":
    "Colei uma agulha dos pinheiros de Cedro na página da trilha. Ainda tem cheiro de resina.";
}
function vigia73(a){
  const etapa=etapaJanela73(),ari=a.bit===1;
  if(etapa<0)return "";
  const fala=etapa===0?(ari?"O menino vive enrolando um fio nos dedos.":"A menina escreve cartas até na farinha."):
    etapa===1?(a.bit===p.bruma.oath?"A pousada fica logo ali. Ensine as quatro piscadas.":
      "Quatro piscadas na janela das crianças. Nosso código de ronda tem três."):
    ari?"Quatro piscadas na janela! Vi o pai do menino dobrar nos pinheiros.":
      "Vieram quatro piscadas da janela. Quando olhei pra chaminé, já dava pra sentir o pão.";
  return "<br><br>"+fala;
}
// Primeiro a pousada do farol, depois a resposta. O ciclo de dez segundos
// também acompanha o tempo que Cora passa à mesa.
function brilho73(vila,clock){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return 1;
  const u=clock%10-(vila===p.bruma.oath?0:5);
  return u>=0&&u<4?Math.sin(Math.PI*(u%1))**2:0;
}
function janelas73(clock){
  for(const vila of [1,2]){
    const x=vila===1?238:862,y=284,k=brilho73(vila,clock);
    g.save();g.translate(x,y);
    shape("M-12 10V-5L0 -15L12 -5V10Z",wood,ink,2);
    box(-8,-5,16,13,ink);
    if(k)glow(0,1,9+17*k,"#ffe888aa");
    for(const dx of [-6,1])for(const dy of [-3,2])box(dx,dy,5,4,k>.45?"#fffac0":"#986353");
    box(-13,9,26,3,"#f3b861");g.restore();
  }
}
function ronda73(){
  return workShift([[0,-16,3],[6,-16,3],[8,0,10],[12,8,0],[17,0,10],[19,-16,3],[24,-16,3]]);
}
function aceno73(a,x,y){
  const dir=a.bit===1?-1:1,k=brilho73(a.bit,coraTime62());
  g.save();g.translate(x,y);
  const h=-16-10*k;
  shape("M"+(dir*7)+" -13L"+(dir*17)+" "+h,null,ink,5);
  ellipse(dir*17,h,3,3,"#ffc290");
  g.restore();
}
