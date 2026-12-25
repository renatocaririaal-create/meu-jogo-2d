const rooms = [
  ["Guilda", 320, 258, "#246878", "Selma", "Balcão"],
  ["Forja", 164, 258, "#a13c29", "Rui", "Forjar"],
  ["Loja", 484, 258, "#535193", "Eva", "Comprar"],
  ["Pousada", 165, 527, "#38548a", "Lia", "Descansar"],
  ["Botica", 477, 527, "#327659", "Noa", "Poções"],
].map(([name, x, y, tone, host, verb], id) => ({
  name,
  x,
  y: y + 12,
  tone,
  host,
  verb,
  id,
}));

const clock = () =>
  String(Math.floor(p.time)).padStart(2, "0") +
  "h" +
  String(Math.floor((p.time % 1) * 60)).padStart(2, "0");
// O filtro é nulo das 06h às 18h, inclusive após descanso ou recarga.
function dark() {
  const n=clamp(Math.max((6-p.time)/2,(p.time-18)/2),0,1);
  return n*n*(3-2*n);
}
let room = null,
  door = null;
function enter(r) {
  toast = 0;
  room = r;
  p.x = 320;
  p.y = 396;
  resetInput();
  near = null;
  save();
}
function leave() {
  p.x = room.x;
  p.y = room.y + 13;
  room = null;
  ally = { x: p.x - 20, y: p.y };
  resetInput();
  near = null;
  save();
}

function inside(dt, dx, dy) {
  p.x = clamp(p.x + dx, 207, 433);
  p.y = clamp(p.y + dy, 302, 417);
  let atDesk = p.y < 342 && Math.abs(p.x - 320) < 48,
    exit = p.y > 384 && Math.abs(p.x - 320) < 36;
  $("use").hidden = false;
  $("use").textContent = atDesk ? room.verb : exit ? "Sair" : "Sair da casa";
  near = null;
  door = null;
}
function interior() {
  g.save();
  g.fillStyle = fade(0, 0, 0, vh, "#0c1724", "#213348");
  g.fillRect(0, 0, vw, vh);
  let z = Math.min(vw / 329, vh / 250);
  g.translate(vw / 2, vh * 0.56);
  g.scale(z, z);
  g.translate(-320, -326);
  let color = room.tone;
  box(172, 220, 296, 216, "#101b29");
  box(176, 222, 288, 208, "#623529");
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 6; j++) {
      let x = 181 + j * 48,
        y = 275 + i * 11;
      box(x, y, 47, 10, (i + j) % 3 ? "#ae6441" : "#bc7447");
      box(x, y, 46, 1, "#e3955d");
      box(x + 3, y + 5, 1, 1, wood);
    }
  box(177, 225, 286, 54, "#deb078");
  for (let x of [177, 229, 277, 355, 402, 453]) {
    box(x, 224, 10, 58, wood);
    box(x, 224, 2, 57, "#c18047");
  }
  for (let x of [244, 369]) {
    box(x, 230, 28, 38, ink);
    for (let j = 0; j < 4; j++)
      box(
        x + 3 + (j % 2) * 12,
        233 + 16 * Math.floor(j / 2),
        10,
        14,
        dark() > 0.5 ? "#7288c4" : "#fce8ac",
      );
  }
  box(268, 304, 104, 112, "#723c33");
  box(270, 305, 100, 109, cream);
  box(272, 307, 96, 105, color);
  for (let i = 0; i < 3; i++) {
    g.save();
    g.translate(320, 321 + i * 35);
    g.rotate(Math.PI / 4);
    box(-10, -10, 20, 20, "#ffda87");
    box(-8, -8, 16, 16, color);
    box(-4, -4, 8, 8, "#dda252");
    g.restore();
  }
  for (let x of [182, 437]) {
    box(x, 283, 21, 126, wood);
    for (let y = 286; y < 400; y += 23) {
      box(x + 2, y, 17, 19, "#542933");
      for (let i = 0; i < 3; i++) {
        let c = ["#e3a74e", "#4ba0aa", "#b44536", "#7aad59"][
          (y + i + room.id) % 4
        ];
        if (room.id === 4 || room.id === 2) {
          ellipse(x + 5 + i * 5, y + 12, 2.5, 4, c);
          box(x + 4 + i * 5, y + 5, 2, 5, cream);
        } else box(x + 4 + i * 5, y + 4, 4, 13, c);
      }
      box(x, y + 18, 21, 3, "#d59159");
    }
  }
  hero(320, 282, color, "#9c643f", false, false);
  box(259, 277, 122, 22, wood);
  box(258, 273, 124, 12, "#db9657");
  box(258, 273, 124, 2, cream);
  for (let x of [267, 360]) {
    box(x, 265, 6, 11, cream);
    ellipse(x + 3, 263, 2, 4, "#ffba48");
    glow(x + 3, 263, 28, "#ffe58fbb", "#ff9f3800");
  }
  tag(320, 238, room.host + " • " + room.verb, cream);
  if (room.id === 1) {
    box(185, 229, 38, 48, ink);
    for (let j = 0; j < 7; j++)
      ellipse(190 + j * 4, 263, 4, 7 + 6 * Math.sin(t * 4 + j), "#ff9c32");
    glow(204, 260, 43, "#ff982acc", "#ff690000");
  }
  if (room.id === 3) {
    box(183, 230, 40, 49, color);
    box(185, 231, 36, 14, cream);
    box(183, 251, 40, 3, "#ffdc86");
  }
  if (room.id === 0) {
    box(182, 229, 42, 43, wood);
    for (let i = 0; i < 4; i++)
      box(186 + 18 * (i % 2), 232 + 18 * Math.floor(i / 2), 14, 16, cream);
  }
  if (room.id === 4 || room.id === 2)
    for (let i = 0; i < 4; i++) {
      ellipse(
        191 + i * 8,
        265,
        4,
        6,
        ["#bf356a", "#328979", "#784593", "#add639"][i],
      );
      box(189 + i * 8, 255, 4, 6, cream);
    }
  box(293, 416, 54, 14, "#432a2b");
  tag(320, 426, "↓ Saída", cream);
  if (p.party) hero(224, 342, people[1].c, people[1].h, false, false);
  hero(p.x, p.y, blue, silver, walk, true);
  g.restore();
}

function free(x, y) {
  return (
    x > 25 &&
    x < W - 25 &&
    y > 140 &&
    y < H - 15 &&
    (Math.abs(x - river(y)) > 48 || (y >= 321 && y <= 365)) &&
    !blocks.some(
      (b) => Math.abs(x - b.x) < b.w + 4 && y > b.y - b.h && y < b.y + 5,
    )
  );
}
