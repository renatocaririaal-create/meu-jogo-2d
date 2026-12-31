const people = [
  ["Mira", 320, 298, "#bf3e42", "#713132", ""],
  ["Luna", 410, 350, "#387e83", "#edb36e", ""],
  [
    "Téo",
    165,
    292,
    "#426996",
    "#623332",
    "Rui melhora suas armas na forja. É a casa a oeste da guilda.",
  ],
  [
    "Ada",
    480,
    289,
    "#77467a",
    "#ec934e",
    "O sino da guilda tocou sozinho quando você apareceu.",
  ],
  [
    "Ivo",
    540,
    342,
    "#577780",
    "#434354",
    "Na ponte, espere o guardião erguer a coroa e saia do círculo vermelho.",
  ],
  [
    "Nina",
    186,
    397,
    "#bb5a40",
    "#653443",
    "A trilha a leste leva ao guardião.",
  ],
  ["Breno", 310, 440, "#386178", "#c09061", "Fale com Mira para descansar."],
  ["Léo", 477, 556, "#558953", "#47374e", "O rio corta o vale de norte a sul."],
  ["Yara",474,399,"#24705a","#ffd675",""],
].map(([name, x, y, c, h, msg]) => ({ name, x, y, c, h, msg }));

const residentIds = ["mira","luna","teo","ada","ivo","nina","breno","leo","yara"];
people.forEach((a,i)=>a.id=residentIds[i]);
if (!p.visits || typeof p.visits!=="object" || Array.isArray(p.visits)) p.visits={};
function recordVisit(a) {
  const n = p.visits[a.id];
  p.visits[a.id] = Number.isSafeInteger(n) && n>0 ? Math.min(9999,n+1) : 1;
  return p.visits[a.id];
}

// Horas locais, com paradas longas. Ao carregar, a posição vem da hora salva.
function workShift(stops,hour=p.time){
  let j=0;
  while(j+1<stops.length&&hour>=stops[j+1][0])j++;
  const [,x,y,task]=stops[j],next=stops[j+1];
  if(!next)return {x,y,task,walk:false};
  const [,nx,ny]=next,span=Math.hypot(nx-x,ny-y)/390;
  if(!span||next[0]-hour>=span)return {x,y,task,walk:false};
  const u=1-(next[0]-hour)/span;
  return {x:x+(nx-x)*u,y:y+(ny-y)*u,task:"A caminho",walk:true};
}
const shifts=[
  [2,[[0,165,294,"Descanso"],[7,165,316,"Forja"],[12,201,350,"Entrega"],[14,165,316,"Forja"],[19,165,294,"Descanso"]]],
  [3,[[0,480,296,"Descanso"],[8,480,320,"Loja"],[13,464,352,"Encomendas"],[15,480,314,"Loja"],[20,480,296,"Descanso"]]],
  [4,[[0,546,325,"Vigia"],[6,551,319,"Cantis"],[11,544,329,"Ronda"],[17,555,324,"Cabos"],[21,546,325,"Vigia"]]],
  [5,[[0,194,393,"Descanso"],[7,210,375,"Ervas"],[12,245,364,"Feira"],[15,210,375,"Ervas"],[18,194,393,"Descanso"]]],
  [6,[[0,266,478,"Pousada"],[6,298,451,"Forno"],[11,304,480,"Entregas"],[15,298,451,"Forno"],[20,266,478,"Pousada"]]],
  [7,[[0,477,556,"Botica"],[7,391,556,"Fardos"],[11,369,481,"Encomendas"],[16,391,556,"Fardos"],[19,477,556,"Botica"]]]
];
function routines(){
  for(const [i,stops] of shifts){
    const a=people[i];
    if((activeLand()!==0||Math.abs(p.x-a.x)>550)&&a.lastHour===Math.floor(p.time*4))continue;
    a.lastHour=Math.floor(p.time*4);
    const shift=i===2&&p.watch.resin===2?teoWork66():workShift(stops);
    if(p.semente71&&(i===3||i===5))seedWork71(a,shift);
    Object.assign(a,shift);
  }
}
function workGesture(a){
  if(a.walk||!a.task||a.task==="Descanso")return;
  const x=a.x+10,y=a.y-13+Math.sin(t*3+a.x);
  if(p.semente71&&(a.id==="ada"||a.id==="nina"))return seedGesture71(a,x,y);
  if(a.id==="teo"&&apprenticeGesture66(a,x,y))return;
  if(a.id==="breno"&&p.mill){
    ellipse(x,y,8,4,wood);ellipse(x,y-2,7,4,"#dc8b35");
    for(let i=-3;i<=3;i+=3)ellipse(x+i,y-3,.8,2,cream,.48);
  }else if(a.id==="nina"&&a.task==="Ervas"){
    for(let i=-1;i<=1;i++)ellipse(x+i*3,y-2,2,5,"#91ce54",i*.6);
    box(x-5,y,10,5,wood);
  }else if(a.task==="Forja"){
    g.save();g.translate(x,y);g.rotate(Math.sin(t*4)*.72);
    box(-1,-10,3,13,wood);box(-6,-12,12,5,ink);box(-5,-12,10,3,"#bed6e5");g.restore();
  }else if(["Encomendas","Loja","Fardos"].includes(a.task)){
    box(x-6,y-6,13,11,wood);box(x-5,y-5,11,9,"#bc7844");box(x-1,y-5,2,9,cream);
  }
}

function followCompanion(dt) {
  if (p.party) {
    let d = dist(ally, p);
    if(activeLand()===0&&p.x<700)villageFollow(ally,0,148,dt);
    else if (d > 25) {
      ally.x += (p.x - ally.x) * dt * 5;
      ally.y += (p.y - ally.y) * dt * 5;
    }
    if (p.tactic===0 && aid <= 0 && p.hp < max()) {
      p.hp = Math.min(max(), p.hp + lunaHeal63());
      aid = 5;
      lunaRay(p,0);
      fx.push({ x: p.x, y: p.y - 10, r: 25, m: true, life: 0.28 });
    }
  }
}
