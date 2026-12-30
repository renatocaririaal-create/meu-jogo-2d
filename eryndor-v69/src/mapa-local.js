// A malha guarda só as ligações que passam pelas colisões reais de Elden.
const atlasHere=()=>!room&&!p.inCave&&!p.harbor&&!p.coast&&!p.vale.zone&&!crossing;
const atlasStops=[
  ...rooms.map(r=>({name:r.name,x:r.x,y:r.y})),
  {name:"Ponte",x:625,y:345},{name:"Mina",x:1190,y:350},
  {name:"Lúmen",x:60,y:345},{name:"Estradas",x:320,y:525},{name:"Pesca",x:566,y:432}
];
const trailGrid={cols:130,rows:68,edges:null,route:[],key:"",origin:null};
function walkableLine(a,b){
  const n=Math.max(1,Math.ceil(dist(a,b)/2));
  for(let j=1;j<=n;j++)if(!free(a.x+(b.x-a.x)*j/n,a.y+(b.y-a.y)*j/n))return false;
  return true;
}
function gridPoint(i){return {x:(i%130)*10,y:Math.floor(i/130)*10}}
function prepareTrail(){
  if(trailGrid.edges)return;
  const edges=trailGrid.edges=new Uint8Array(130*68);
  for(let i=0;i<edges.length;i++){
    const a=gridPoint(i);
    if(!free(a.x,a.y))continue;
    edges[i]=16;
    for(const [step,flag,back] of [[1,1,2],[130,4,8]]){
      if(edges[i-step]&&walkableLine(a,gridPoint(i-step))){
        edges[i]|=flag;edges[i-step]|=back;
      }
    }
  }
}
function pathToMark(goal,from=p){
  prepareTrail();
  const edges=trailGrid.edges,queue=new Int32Array(edges.length),prev=new Int32Array(edges.length);
  prev.fill(-1);
  let first=0,end=0,best=-1,gap=Infinity;
  const start=Math.round(from.y/10)*130+Math.round(from.x/10);
  for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){
    const i=start+130*y+x;
    if(edges[i]&&walkableLine(from,gridPoint(i))){prev[i]=i;queue[end++]=i}
  }
  const offsets=[-1,1,-130,130];
  while(first<end){
    const i=queue[first++],a=gridPoint(i);
    const d=(a.x-goal.x)**2+(a.y-goal.y)**2;
    if(d<gap){best=i;gap=d;if(d<=25)break}
    for(let k=0;k<4;k++){
      if(!(edges[i]&(1<<k)))continue;
      const j=i+offsets[k];
      if(prev[j]===-1){prev[j]=i;queue[end++]=j}
    }
  }
  if(best<0||gap>60**2)return [];
  const raw=[];
  for(let i=best;;i=prev[i]){raw.push(gridPoint(i));if(prev[i]===i)break}
  raw.push({x:from.x,y:from.y});raw.reverse();
  if(free(goal.x,goal.y)&&walkableLine(raw.at(-1),goal))raw.push({x:goal.x,y:goal.y});
  const line=[raw[0]];
  for(let i=0;i<raw.length-1;){
    let j=Math.min(i+16,raw.length-1);
    while(j>i+1&&!walkableLine(raw[i],raw[j]))j--;
    line.push(raw[j]);i=j;
  }
  return line;
}
function trackedPoint(pin){
  if(pin==="trial")return trialTarget();
  if(!pin)return null;
  if(pin==="chime")return p.chime===1?chimeSpot:null;
  if(pin==="spring")return p.spring===1?forestSpring:null;
  if(pin==="dew")return dewBeds.find(ripeHerb)||null;
  if(pin==="window")return windowPoint();
  if(pin==="stag")return stagOpen()?stag:null;
  if(pin==="roots"){
    const r=groveRoots.find(r=>!(p.grove&r.bit));
    return r||null;
  }
  if(pin==="fita"){
    if(!p.echo)return atlasStops[5];
    const r=ribbonTarget()||evePoint();
    return r?{x:r.x,y:r.y,name:r.label}:null;
  }
  if(Number.isInteger(pin.stop))return atlasStops[pin.stop]||null;
  return Number.isFinite(pin.x)&&Number.isFinite(pin.y)?{x:pin.x,y:pin.y,name:"Meu destino"}:null;
}
function guideLine(goal){
  const m=trailGrid,key=goal.x+","+goal.y;
  if(key!==m.key||!m.origin||dist(m.origin,p)>17||
    (m.route.length>1&&dist(m.origin,p)>2&&!walkableLine(p,m.route[1]))){
    m.key=key;m.origin={x:p.x,y:p.y};m.route=pathToMark(goal);
  }
  return m.route;
}
function drawGuideTrail(X,Y){
  if(p.routeKey||!p.pin||!atlasHere())return;
  const goal=trackedPoint(p.pin);
  if(!goal){p.pin=null;return}
  const line=guideLine(goal);
  if(!line.length)return;
  const end=line.at(-1);
  if(dist(p,end)<13&&typeof p.pin==="object"){
    p.pin=null;say("Chegada • "+goal.name);return;
  }
  g.save();g.lineJoin=g.lineCap="round";
  g.beginPath();g.moveTo(p.x,p.y);
  for(let i=1;i<line.length;i++)g.lineTo(line[i].x,line[i].y);
  g.setLineDash([2,10]);g.lineDashOffset=-t*11;
  g.strokeStyle="#193947b0";g.lineWidth=5;g.stroke();
  g.strokeStyle="#ffec8c";g.lineWidth=2.6;g.stroke();
  g.setLineDash([]);
  if(end.x>X-10&&end.x<X+vw+10&&end.y>Y-10&&end.y<Y+vh+42){
    g.translate(end.x,end.y-(p.pin==="dew"?32:6)+Math.sin(t*4)*2);
    glow(0,-8,18,"#ffe682aa");
    shape("M0 3L-7 -8L0 -16L7 -8Z","#ffe08c",ink,1.2);
    ellipse(0,-8,3,3,"#166775");
  }
  g.restore();
}
function localAtlas(){
  if(!atlasHere())return dialog("Mapa de Elden","A trilha local fica disponível ao ar livre na vila e no Bosque do Sino. Se você marcou um destino, a trilha volta quando retornar.",[["Mapa das estradas",roadMap]],bag);
  let draft=p.pin||null;
  const mark=()=>{
    const goal=trackedPoint(draft);
    if(!goal||!pathToMark(goal).length)return say("Escolha um ponto acessível.");
    p.routeKey=null;p.pin=draft;trailGrid.key="";
    return ()=>say("Siga a trilha • "+goal.name);
  };
  const opts=[["Seguir trilha",mark]];
  if(p.pin)opts.push(["Apagar trilha",()=>{p.pin=null}]);
  dialog("Mapa de Elden",'<canvas id="atlasView" width="1300" height="680" aria-label="Mapa da vila e do bosque"></canvas><span id="atlasNote" aria-live="polite"></span><span id="atlasList"></span>',opts,bag);
  const card=$("card"),c=$("atlasView"),ctxMap=c.getContext("2d"),list=$("atlasList");
  card.className="atlas";
  const confirm=card.querySelector("button");
  const choices=atlasStops.map((s,stop)=>[s.name,{stop}]);
  if(p.grove!==3)choices.push(["Raízes","roots"]);
  if(trackedPoint("fita"))choices.push(["Fita 999","fita"]);
  if(trackedPoint("trial"))choices.push(["Prova de Yara","trial"]);
  if(trackedPoint("spring"))choices.push(["Olho da Mata","spring"]);
  if(trackedPoint("chime"))choices.push(["Sino do Regresso","chime"]);
  if(trackedPoint("dew"))choices.push(["Orvalho","dew"]);
  if(windowPoint())choices.push(["A Nona Janela","window"]);
  if(stagOpen())choices.push(["Cervo de Cinza","stag"]);
  for(const [title,key] of choices){
    const b=document.createElement("button");
    b.textContent=title;b.onclick=()=>{draft=key;paint()};list.append(b);
  }
  function paint(){
    const goal=trackedPoint(draft),line=goal?pathToMark(goal):[];
    confirm.disabled=!line.length;
    [...list.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(JSON.stringify(draft)===JSON.stringify(choices[i][1]))));
    const previous=g,original=seed;
    try{
      g=ctxMap;g.drawImage(ground,0,0,W,H);
      for(const o of props.slice().sort((a,b)=>a.y-b.y))o.draw();
      caveGate();
      box(0,0,W,H,"#06223354");
      g.save();g.textAlign="center";g.font="bold 36px Georgia";g.lineWidth=8;g.strokeStyle="#142839";g.fillStyle=cream;
      for(const [title,x] of [["Vila de Elden",320],["Bosque do Sino",955]]){
        g.strokeText(title,x,94);g.fillText(title,x,94);
      }
      g.restore();
      for(const r of atlasStops){ellipse(r.x,r.y,13,13,ink);ellipse(r.x,r.y,9,9,cream)}
      if(line.length){
        g.save();g.lineWidth=14;g.lineJoin="round";g.beginPath();g.moveTo(p.x,p.y);
        for(const r of line)g.lineTo(r.x,r.y);
        g.strokeStyle=ink;g.stroke();g.strokeStyle="#ffdf67";g.lineWidth=7;g.stroke();g.restore();
        const e=line.at(-1);g.save();g.translate(e.x,e.y);
        shape("M0 0L-21 -35L0 -62L21 -35Z","#ffce56",ink,5);ellipse(0,-35,9,9,ink);g.restore();
      }
      ellipse(p.x,p.y,22,22,ink);ellipse(p.x,p.y,17,17,"#74fbff");ellipse(p.x,p.y,8,8,"#106687");
    }finally{g=previous;seed=original}
    $("atlasNote").textContent=goal?(line.length?"◆ "+goal.name+" · "+Math.round(line.slice(1).reduce((n,r,i)=>n+dist(r,line[i]),0)/10)+" passos":"Ponto inacessível. Toque mais perto da estrada."):"Você está em azul. Toque no mapa ou escolha um destino.";
  }
  c.onclick=e=>{
    const r=c.getBoundingClientRect();
    draft={x:Math.round((e.clientX-r.left)*W/r.width),y:Math.round((e.clientY-r.top)*H/r.height)};
    paint();
  };
  paint();
}
