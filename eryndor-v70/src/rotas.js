// O identificador persiste. O caminho é recalculado após cada fronteira.
const destinations={
  bell70:["Dina em Lúmen","costa",485,339],
  plaza:["Praça de Elden",0,320,355],mine:["Entrada da mina",0,1190,350],
  coast:["Farol de Lúmen","costa",180,335],port:["Porto de Âmbar","porto",151,342],
  mill:["Moinho",7,273,448],vista:["Mirante",7,843,450],
  pine:["Santuário",6,903,477],fog:["Guilda de Bruma",4,550,319],
  ridge:["Aldeia da Névoa",8,523,317],rift:["Fenda da Gruta",8,196,692],
  castle:["Trono",10,550,260],town:["Aster",1,660,330],
  ice:["Cripta de Gelo",1,520,315],sun:["Templo Solar",1,1470,315],
  apothecary:["Botica de Âmbar","porto",320,310],fair:["Feira da Lua",1,2190,343],watch:["Luz no porto","porto",733,389]
};
function routeInfo(){return Object.hasOwn(destinations,p.routeKey)?destinations[p.routeKey]:null}
function selectRoute(k){
  p.routeKey=k;
  return ()=>say("Siga a trilha azul · "+destinations[k][0]);
}
function chooseRoute(){
  const groups=[
    ["Vila e estradas",["plaza","mine","mill","vista"]],
    ["Litoral",["coast","port","apothecary",...(p.buoy70===1?["bell70"]:[]),...(p.pennant===1?["watch"]:[])]],
    ["Vale de Aster",["town","fair","ice","sun"]],
    ["Sul e Bruma",["pine","ridge","rift","fog","castle"]]
  ];
  const keys=groups.flatMap(([,ids])=>ids);
  dialog("Escolher destino","A trilha azul acompanha as travessias. A marca local de Elden fica guardada.",keys.map(k=>[destinations[k][0],()=>selectRoute(k)]),roadMap);
  const panel=$("card"),buttons=[...panel.querySelectorAll("button")];
  panel.className="routePicker";
  for(const [title,ids] of groups){
    const section=document.createElement("section"),label=document.createElement("strong");
    label.textContent=title;section.append(label);
    for(const id of ids){
      const button=buttons[keys.indexOf(id)];
      if(id===p.routeKey)button.classList.add("current");
      section.append(button);
    }
    panel.insertBefore(section,buttons.at(-1));
  }
}
const routePoint=(x,y,name)=>({x,y,name});
function nextGate(){
  const info=routeInfo();
  if(!info)return null;
  const [name,d,x,y]=info,z=battleScene(),at=routePoint;
  if(z==="porto"&&(p.routeKey==="watch"||p.routeKey==="apothecary")){
    const npc=ports[p.routeKey==="watch"?3:1];
    return {...at(npc.x,npc.y,name),final:true};
  }
  if(z===d)return {...at(x,y,name),final:true};
  if(z==="sala")return null;
  if(z==="mina")return at(85,290,"Sair da mina");
  if(z==="costa")return d==="porto"&&p.channel===3?at(485,339,"Barca para Âmbar"):at(890,345,"Voltar a Elden");
  if(z==="porto")return d==="costa"&&p.channel===3?at(411,386,"Barca para Lúmen"):at(48,355,"Saída do porto");
  if(z===0)return d==="costa"?at(60,345,"Costa de Lúmen"):at(320,535,"Saída sul");
  if(z===1)return at(60,343,"Estradas");
  if(z===2||z===3||z===5)return at(93,343,"Sair da masmorra");
  if(z===4)return d===10?at(550,285,"Entrar no castelo"):at(85,400,"Estradas");
  if(z===6)return at(1014,478,"Estradas");
  if(z===8)return at(550,161,"Estradas");
  if(z===9)return at(310,347,"Sair da gruta");
  if(z===10)return at(550,510,"Sair do castelo");
  if(z===7){
    if(d===1)return at(1010,310,"Vale de Aster");
    if(d===4||d===10)return at(1010,590,"Coroa de Bruma");
    if(d===6)return at(95,590,"Pinheiros");
    if(d===8)return at(550,688,"Serra das Cinzas");
    if(d==="porto")return at(95,310,"Cais de Âmbar");
    return at(550,100,"Elden");
  }
}
function routeStep(){
  if(!p.routeKey||crossing||pilot||room)return;
  const a=nextGate();
  if(!a?.final||dist(p,a)>31)return;
  p.routeKey=null;
  if(save())say("Chegada · "+a.name);
  else say("Chegada · falha ao salvar");
}
// Busca sobre as mesmas colisões das duas encruzilhadas. Uma árvore por destino.
let roadField=null;
function roadOpen(x,y){
  return onBypass(x,y)||Math.abs(x-550)<=64||Math.abs(y-310)<=52||Math.abs(y-590)<=52;
}
function roadPath(goal,from=p){
  const key=goal.x+":"+goal.y;
  const idx=a=>Math.round(a.y/10)*110+Math.round(a.x/10);
  const point=i=>({x:i%110*10,y:Math.floor(i/110)*10});
  if(roadField?.key!==key){
    const prev=new Int16Array(7700),cost=new Int32Array(7700).fill(1e8),queue=[idx(goal)];
    cost[queue[0]]=0;
    prev[queue[0]]=-1;
    for(let j=0;j<queue.length;j++){
      const i=queue[j];
      for(const q of [i-1,i+1,i-110,i+110]){
        if(q<=0||q>=prev.length||cost[q]<=cost[i]+10)continue;
        const {x,y}=point(q);
        if(x<100||x>1010||y<100||y>690||!roadOpen(x,y))continue;
        // Favorece a terra batida mesmo quando a margem também é transitável.
        let offset=Math.min(Math.abs(x-550),Math.abs(y-310),Math.abs(y-590));
        if(y>=310&&y<=590)offset=Math.min(offset,Math.abs(x-bypassX(y,x>550)));
        const total=cost[i]+10+Math.round(offset*.6);
        if(total>=cost[q])continue;
        cost[q]=total;prev[q]=i;queue.push(q);
      }
    }
    roadField={key,prev};
  }
  const path=[from],prev=roadField.prev;
  let i=idx(from);
  if(!prev[i])i=[i-1,i+1,i-110,i+110].find(j=>prev[j]);
  while(i>0&&path.length<200){path.push(point(i));i=prev[i]}
  path.push(goal);
  return path;
}
function worldPath(a){
  if(atlasHere())return guideLine(a);
  const z=p.vale.zone;
  if(z===7)return roadPath(a);
  if(z===8&&p.x>=842)return [p,...(p.x>946?[{x:p.x,y:509}]:[]),{x:816,y:509},a];
  if(z===4&&p.x>820&&a.y<358)return [p,{x:780,y:400},a];
  if(z===4&&p.x<280&&a.y<358)return [p,{x:320,y:400},a];
  return [p,a];
}
function worldTrail(){
  if(!p.routeKey||crossing||pilot||room)return;
  const a=nextGate();
  if(!a)return;
  const line=worldPath(a);
  if(!line.length)return;
  g.save();g.lineJoin=g.lineCap="round";
  g.beginPath();g.moveTo(p.x,p.y);
  let left=66,arrow;
  for(let i=1;i<line.length;i++){
    const q=line[i],b=i===1?p:line[i-1],d=dist(b,q);
    g.lineTo(q.x,q.y);
    if(!arrow&&d>0&&left<=d)arrow=[b.x+(q.x-b.x)*left/d,b.y+(q.y-b.y)*left/d,Math.atan2(q.y-b.y,q.x-b.x)];
    left-=d;
  }
  g.setLineDash([3,9]);g.lineDashOffset=-t*13;
  g.strokeStyle="#082e4fc9";g.lineWidth=5;g.stroke();
  g.strokeStyle="#83faff";g.lineWidth=2.6;g.stroke();g.setLineDash([]);
  if(arrow){
    g.save();g.translate(arrow[0],arrow[1]);g.rotate(arrow[2]);
    shape("M-9 -8L10 0L-9 8L-4 0Z","#b5ffff","#12314d",2);g.restore();
  }else{
    g.translate(a.x,a.y-52+2*Math.sin(t*4));glow(0,0,19,"#54eaffaa");
    shape("M-8 -5L0 6L8 -5Z","#a3ffff",ink,2);
  }
  g.restore();
}
function routeActions(){
  const opts=[["Escolher destino",chooseRoute]];
  if(routeInfo())opts.push(["Parar de guiar",()=>{p.routeKey=null}]);
  return opts;
}
function routeText(){
  const info=routeInfo();
  if(!info)return "";
  const a=nextGate();
  return "<br>Destino · "+info[0]+(a?.final?"":"<br>Agora · "+(a?.name||"Saia do prédio"));
}

function flagTalk(){
  dialog("O aviso de Luz","A bandeira do mirante emperrou. Abaixo dela, três riscos na madeira. “Se o banco de areia mudar de lado, vire a faixa azul para o mar. Luz.”<br><br>Você vê espuma cobrindo a passagem antiga. O canal agora corre pelo norte. Leve o aviso à vigia, na praia depois da hospedaria.",[
    ["Marcar Luz no mapa",()=>{if(!p.pennant)p.pennant=1;return selectRoute("watch")}]
  ]);
}
function signalAnswer(){
  const wrong=()=>()=>dialog("Luz • A maré","“O vento rasgou metade da faixa. Preciso do lado em que a água ainda corre.”<br><br>Você se lembra da espuma ao sul e da água funda ao norte.",[["Responder de novo",signalAnswer]]);
  dialog("Luz • A maré","Luz enrola uma faixa azul na mão. “O barco do Nilo está trazendo remédios. Qual lado do canal ficou aberto?”",[
    ["Canal sul",wrong],["Canal norte",()=>{
      if(p.pennant!==1)return;
      p.pennant=2;
      if(p.routeKey==="watch")p.routeKey=null;
      return ()=>dialog("A faixa azul","Luz ergue a bandeira. Uma vela responde perto das pedras. “O Nilo vai poder cobrar menos. Passe na botica antes de ir.”<br><br>Poções no porto agora custam 6 moedas.",[["Marcar botica",()=>selectRoute("apothecary")]]);
    }]]);
}
function blueFlag(x,y,up){
  g.save();g.translate(x,y);
  ellipse(0,0,14,4,shade);box(-2,-70,4,71,wood);box(-1,-70,1,69,"#e7b776");
  ellipse(0,-71,4,4,"#ffdb72");g.translate(0,up?-68:-45);
  const f=4*Math.sin(t*4);
  shape("M1 0Q14 -4 29 "+f+"L22 7L30 "+(15+f)+"Q16 11 1 16Z","#208cc5",ink,1.3);
  shape("M4 4L18 7L5 12Z",cream);g.restore();
}
function routeStar(){
  const dest=routeInfo();
  if(!dest)return "";
  const z=dest[1];
  const [x,y]=p.routeKey==="mine"?[267,28]:z==="costa"?[33,28]:z===7?(p.routeKey==="vista"?[220,107]:[79,107]):z===8?[150,163]:
    z===6?[33,137]:z===4||z===10?[267,137]:z===1?[267,77]:z==="porto"?[33,77]:[150,28];
  return '<path transform="translate('+x+' '+y+')" d="M0 -10L8 0L0 10L-8 0Z" fill="#69efff" stroke="#06242e" stroke-width="2"/>';
}
