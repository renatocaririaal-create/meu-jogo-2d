// O registro é sequencial. O bônus é calculado em max(), sem somar atributos no carregamento.
if(![0,1,2,3].includes(p.fishBook))p.fishBook=0;
const pool=atlasStops.find(s=>s.name==="Pesca");
const catches=[
  ["Lambari de vidro",30,21,2200,"As espinhas transparentes mostram a curva do rio."],
  ["Carpa de âmbar",69,16,1900,"Sob cada escama, uma flor da margem ficou presa no tempo."],
  ["Truta do sino",48,13,1750,"Ela canta uma nota quando volta à água. Do fundo, outra voz responde."]
];
function atPool(){return atlasHere()&&dist(p,pool)<34}
function fishJournal(){
  if(!atPool())return;
  const book=catches.map(([name],i)=>i<p.fishBook?"✓ "+name:"◇ ???").join("<br>");
  dialog("Remanso de Elden","“Desenhe o que viu e devolva ao rio.” — Yara<br><br>"+book+
    "<br><br>"+(p.fishBook===3?"Coleção completa · +5 de vida máxima. Você pode praticar sem ganhar outro bônus.":"Registre as três espécies para ganhar 5 de vida máxima."),
    [[p.fishBook===3?"Praticar":"Lançar linha",()=>()=>castLine()]]);
}
function castLine(){
  if(!atPool())return;
  const stage=p.fishBook,index=Math.min(stage,2);
  const [name,center,radius,period,lore]=catches[index];
  let pos=0;
  function reel(){
    if(!atPool()||stage!==p.fishBook)return;
    if(Math.abs(pos-center)>radius)
      return ()=>dialog("A linha afrouxou","O peixe escapou. Espere o ponteiro entrar na faixa dourada.",[["Tentar de novo",()=>()=>castLine()]],fishJournal);
    if(stage<3){
      p.fishBook++;
      if(p.fishBook===3)p.hp=Math.min(max(),p.hp+5);
    }
    return ()=>dialog(name,lore+"<br><br>"+(stage===2?"Coleção completa · +5 de vida máxima":stage===3?"Treino concluído.":"Registro "+p.fishBook+"/3"),
      [["Soltar no rio",()=>fishJournal]]);
  }
  dialog("Pesca · "+(index+1)+"/3","Toque em Puxar quando a linha branca estiver dentro da faixa dourada."+
    '<span class="poolBar"><span style="left:'+(center-radius)+'%;width:'+2*radius+'%"></span><i id="floatMark"></i></span>',
    [["Puxar",reel]],fishJournal);
  const mark=$("floatMark"),start=performance.now();
  function frame(now){
    if(!mark.isConnected||!paused())return;
    pos=100*(1-Math.abs((Math.max(0,now-start)/period)%2-1));
    mark.style.left=pos+"%";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function drawPool(){
  const x=river(pool.y);
  g.save();g.translate(x,pool.y);
  for(let i=0;i<3;i++){
    const a=t*.9+i*2.1;
    g.save();g.translate(Math.sin(a)*17,Math.cos(a)*16);
    g.rotate(Math.atan2(-16*Math.sin(a),17*Math.cos(a)));
    shape("M-4 0L-10 -4L-9 4Z","#174860aa");
    ellipse(0,0,6,2.7,"#174860aa");ellipse(3,-1,.8,.8,cream);
    g.restore();
  }
  for(let j=0;j<4;j++)box(-67,j*7-14,40,6,j%2?"#935934":"#ba8146");
  for(const y of [-13,11]){ellipse(-30,y,4,4,wood);ellipse(-30,y-2,3,3,cream)}
  const u=t%2/2;
  g.translate(-14,Math.sin(t*3)*2);
  g.strokeStyle="rgba(255,255,255,"+(1-u)+")";g.beginPath();g.ellipse(0,0,4+u*12,2+u*5,0,0,Math.PI*2);g.stroke();
  ellipse(0,-3,3,5,cream);ellipse(0,-6,3,3,"#ef5341");
  g.restore();tag(pool.x+12,pool.y-31,"Pesca · "+p.fishBook+"/3",cream);
}
