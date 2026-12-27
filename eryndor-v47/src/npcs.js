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

const routes = [
  [2, 165, 292, 164, 352],
  [3, 480, 289, 473, 352],
  [4, 540, 342, 601, 343],
  [5, 186, 397, 234, 352],
  [6, 310, 440, 319, 551],
  [7, 477, 556, 340, 563],
];
function routines() {
  for (let [i, x, y, b, c] of routes) {
    // A posição deriva da hora salva. Fora da câmera a simulação é mais espaçada.
    if ((p.coast || room || p.inCave || Math.abs(p.x-x)>550) &&
        people[i].lastHour===Math.floor(p.time*4)) continue;
    people[i].lastHour=Math.floor(p.time*4);
    let a = people[i],
      k = (1 - dark()) * clamp(0.5 + Math.sin(p.time * 3 + i) * 0.75, 0, 1);
    a.walk = k > 0 && k < 1;
    a.x = x + (b - x) * k;
    a.y = y + (c - y) * k;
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
      p.hp = Math.min(max(), p.hp + 14 + (p.ribbon===4&&p.vow==="luna"?6:0));
      aid = 5;
      lunaRay(p,0);
      fx.push({ x: p.x, y: p.y - 10, r: 25, m: true, life: 0.28 });
    }
  }
}
