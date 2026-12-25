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
};
let p = structuredClone(start),
  saved = true;
try {
  Object.assign(
    p,
    JSON.parse(
      localStorage.getItem("eldenEquipe") ||
        localStorage.getItem("elden2") ||
        localStorage.getItem("elden1"),
    ),
  );
} catch {}
let ally = { x: p.x - 22, y: p.y },
  save = () => {
    try {
      localStorage.setItem(
        "eldenEquipe",
        JSON.stringify(room ? { ...p, x: room.x, y: room.y + 13 } : p),
      );
    } catch {
      saved = false;
    }
  },
  max = () => 80 + p.lv * 20,
  dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

let keys = {},
  v = [0, 0],
  held = false,
  near,
  cd = 0,
  magic = 0,
  aid = 0,
  fx = [],
  toast = 0,
  walk = false,
  paused = () => !$("modal").hidden;
