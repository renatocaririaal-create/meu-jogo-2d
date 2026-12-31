const start = {
  x: 320,
  y: 355,
  hp: 100,
  lv: 1,
  xp: 0,
  gold: 0,
  q: 0,
  k: 0,
  items: {},
  party: false,
  dead: [],
  time: 9,
  pots: 1,
  armor: 0,
  blade: 0,
  maxArmor: 0,
  maxBlade: 0,
  job: 0,
  count: 0,
  mail: 0,
  caveQuest: 0,
  temper66: 0,
  wind65: 0,
  signal64: 0,
  herb: 0,
  hammer: 0,
  inCave: false,
  coast: false,
  beacon: false,
  harbor: false,
  tide: 0,
  lens58: 0,
  post59: 0,
  archive60: 0,
  star62: 0,
  bell61: 0, cargo61: "",
  guide60: false,
  den59: false,
  lamps: 0,
  visits: {},
  hunt: 0,
  vocation: "",
};
let p = structuredClone(start),
  saved = true,
  loadFailed = false;
let lastWrite65;
try {
  lastWrite65=localStorage.getItem("elden73")??null;
  const current = lastWrite65 ?? localStorage.getItem("elden72") ?? localStorage.getItem("elden71") ?? localStorage.getItem("elden70") ?? localStorage.getItem("elden69") ?? localStorage.getItem("elden68") ?? localStorage.getItem("elden67") ?? localStorage.getItem("elden66") ?? localStorage.getItem("elden65") ??
    localStorage.getItem("elden64") ?? localStorage.getItem("elden63") ?? localStorage.getItem("elden62") ?? localStorage.getItem("elden61") ?? localStorage.getItem("elden60") ?? localStorage.getItem("elden59") ?? localStorage.getItem("elden58") ?? localStorage.getItem("elden57") ?? localStorage.getItem("elden56") ?? localStorage.getItem("elden55") ?? localStorage.getItem("elden54") ?? localStorage.getItem("elden53") ?? localStorage.getItem("elden52") ?? localStorage.getItem("elden51") ?? localStorage.getItem("elden50") ?? localStorage.getItem("elden49") ?? localStorage.getItem("elden48") ?? localStorage.getItem("elden47") ?? localStorage.getItem("elden46") ?? localStorage.getItem("elden45") ?? localStorage.getItem("elden44") ?? localStorage.getItem("elden43") ?? localStorage.getItem("elden42") ?? localStorage.getItem("elden41") ?? localStorage.getItem("elden40") ?? localStorage.getItem("elden39") ?? localStorage.getItem("elden38") ?? localStorage.getItem("elden37") ?? localStorage.getItem("elden36") ?? localStorage.getItem("elden35") ?? localStorage.getItem("elden34") ?? localStorage.getItem("elden33") ?? localStorage.getItem("elden32") ?? localStorage.getItem("elden30") ?? localStorage.getItem("elden29") ?? localStorage.getItem("elden28") ?? localStorage.getItem("elden27") ?? localStorage.getItem("elden26") ?? localStorage.getItem("elden25") ?? localStorage.getItem("elden24") ?? localStorage.getItem("elden23") ?? localStorage.getItem("elden22") ?? localStorage.getItem("elden21") ?? localStorage.getItem("elden20") ?? localStorage.getItem("elden19") ?? localStorage.getItem("elden18") ?? localStorage.getItem("elden17") ?? localStorage.getItem("elden16") ?? localStorage.getItem("elden15") ?? localStorage.getItem("elden14") ?? localStorage.getItem("elden13") ?? localStorage.getItem("elden12") ?? localStorage.getItem("elden11a") ?? localStorage.getItem("elden11") ?? localStorage.getItem("elden10") ?? localStorage.getItem("elden09") ?? localStorage.getItem("elden08") ?? localStorage.getItem("elden07") ?? localStorage.getItem("elden06") ?? localStorage.getItem("elden05") ?? localStorage.getItem("eldenArt05") ?? localStorage.getItem("elden04") ?? localStorage.getItem("elden31") ?? localStorage.getItem("elden3");
  if (current !== null) {
    const state = JSON.parse(current);
    if (!state || typeof state !== "object" || Array.isArray(state))
      throw Error("Partida inválida");
    Object.assign(p, state);
  }
  else {
    const candidates = ["eldenEquipe", "elden2", "elden1"]
      .map((key) => JSON.parse(localStorage.getItem(key)))
      .filter(Boolean);
    const score = (a) =>
      (a.q || 0) * 1000000 +
      (a.lv || 1) * 1000 +
      (a.xp || 0) * 10 +
      (a.job || 0) +
      (a.mail || 0);
    Object.assign(p, candidates.sort((a, b) => score(b) - score(a))[0]);
  }
} catch {
  // Preserve os dados originais se a leitura falhar.
  loadFailed = true;
  saved = false;
}
for (const key of ["gold", "pots"])
  if (!Number.isSafeInteger(p[key]) || p[key] < 0) p[key] = 0;
// Um marcador corrompido podia bloquear a caçada e a entrega ao mesmo tempo.
if(!p.watch||typeof p.watch!=="object"||Array.isArray(p.watch))p.watch={};
if(![0,1,2].includes(p.watch.resin))p.watch.resin=0;
if(!Array.isArray(p.watch.hunts))p.watch.hunts=[];
if(!Number.isInteger(p.watch.marks)||p.watch.marks<0||p.watch.marks>7)p.watch.marks=0;
if(p.watch.paid===true)p.watch.marks=7;
else p.watch.paid=false;
p.alloy67=p.alloy67===true&&Number.isInteger(p.vale?.victories)&&(p.vale.victories&5)===5;
// A carga de Bram já entregue é prova da vitória, mesmo após uma importação parcial.
// No sentido inverso uma vitória sem recibo ainda exige a conversa na feira.
function repairFair72(a){
  if(!a||typeof a!=="object"||Array.isArray(a))return;
  if(!Number.isSafeInteger(a.victories)||a.victories<0||a.victories>127)a.victories=0;
  if(![0,1,2].includes(a.fair))a.fair=0;
  if(![0,1,2].includes(a.moss))a.moss=0;
  if(a.moss===2)a.victories|=64;
  if(a.victories&64)a.moss=a.moss||1;
  if(a.moss)a.fair=2;
  if(a.fair===2)a.victories|=48;
  if(a.victories&48)a.fair=a.fair||1;
}
repairFair72(p.vale);
if(p.vale?.moss!==2||![1,2].includes(p.carga72))p.carga72=0;
if(![1,2].includes(p.nest68)||p.ridge?.silk!==true)p.nest68=0;
if(![1,2].includes(p.temper66)||p.watch.resin!==2)p.temper66=0;
if(![0,1,2,3].includes(p.wind65))p.wind65=0;
if(![0,1,2,3].includes(p.signal64)||!p.beacon||p.caveQuest!==3)p.signal64=0;
if(p.bruma?.wins!==7||![0,1,2].includes(p.star62))p.star62=0;
if(![1,2,3].includes(p.drill69))p.drill69=0;
if(p.star62===2&&![1,2].includes(p.bruma?.oath))p.star62=1;
if(p.star62!==2||![1,2].includes(p.sinal73))p.sinal73=0;
if(!p.bruma||typeof p.bruma!=="object"||Array.isArray(p.bruma))p.bruma={};
if(p.bruma.wins!==7||![1,2].includes(p.bruma.oath))p.bruma.oath=0;
// Uma data impossível não pode bloquear todos os duelos futuros.
if(p.vale&&(!Number.isSafeInteger(p.vale.days)||p.vale.days<0))p.vale.days=0;
if(p.bruma.lastDuel!=null&&(!Number.isSafeInteger(p.bruma.lastDuel)||p.bruma.lastDuel< -1||p.bruma.lastDuel>(p.vale?.days??0)))p.bruma.lastDuel=p.vale?.days??0;
if(![0,1,2,3].includes(p.bell61))p.bell61=0;
if(p.bell61===3&&!["ore","fish"].includes(p.cargo61))p.cargo61="";
if(p.bell61!==3)p.cargo61="";
if(!p.bell61&&(p.ridge?.wins&16))p.bell61=1;
if (![0,1,2,3].includes(p.archive60))p.archive60=0;
p.guide60=p.archive60===3&&p.guide60===true;
if (![0,1,2,3].includes(p.post59))p.post59=0;
if (![0,1,2,3].includes(p.lens58) || ![2,3].includes(p.tide)) p.lens58=0;
if(![1,2,3].includes(p.buoy70)||![2,3].includes(p.tide))p.buoy70=0;
if(![3,4].includes(p.q)||![1,2,3].includes(p.semente71))p.semente71=0;
// Uma vitória registrada continua válida se a lista de mortos foi truncada.
if(p.q===4){
  if(!Array.isArray(p.dead))p.dead=[];
  if(!p.dead.includes(4))p.dead.push(4);
}
if (!Number.isFinite(p.time)) p.time=9;
p.time=((p.time%24)+24)%24;
let ally = { x: p.x - 22, y: p.y },
  save = () => {
    if (loadFailed) return false;
    p.aidLeft=aid;
    try {
      // Uma aba em segundo plano pode acordar com uma cópia antiga.
      if((localStorage.getItem("elden73")??null)!==lastWrite65){
        if(typeof staleTab65==="function")queueMicrotask(staleTab65);
        saved=false;
        return false;
      }
      const next=JSON.stringify(snapshot63(p,enemies,room));
      if(next!==lastWrite65)localStorage.setItem("elden73",next);
      lastWrite65=next;
      saved = true;
      return true;
    } catch {
      saved = false;
      return false;
    }
  },
  max = () => (p.drill69===3?10:0) + (p.signal64===3?6:0) + (p.guide60===true&&p.archive60===3?8:0) + (p.fishBook===3?5:0) + (p.grove===3?8:0) + (p.vow==="luna"?15:0) + (p.ridge?.crown?35:0) + (p.watch?.paid?15:0) + 80 + p.lv * 20 + (p.vocation==="Guardião"?35:0),
  dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

let keys = {},
  v = [0, 0],
  held = false,
  near,
  cd = 0,
  magic = 0,
  aid = Number.isFinite(p.aidLeft) ? Math.max(0,Math.min(5,p.aidLeft)) : 0,
  fx = [],
  toast = 0,
  walk = false,
  paused = () => !$("modal").hidden;
