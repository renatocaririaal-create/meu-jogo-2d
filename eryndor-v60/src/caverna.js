const atGate = () => !p.vale.zone &&
  !room && !p.inCave && Math.hypot(p.x - 1200, p.y - 350) < 49;
const atExit = () => Math.hypot(p.x - 85, p.y - 290) <= 45;
function chapter() {
  if (!p.caveQuest)
    return dialog(
      "Mira • A segunda voz",
      (p.vow==="luna"?"A Igreja encontrou uma linha vazia no livro. Temos pouco tempo. ":"Os arquivos dizem que o invocado 999 foi enviado à mina. ")+"O sino tocou de novo. Ouvi a sua voz vindo de uma mina além da ponte, mas você estava aqui comigo. Leve a luz do sino até lá e descubra o que o guardião de pedra está protegendo.",
      [
        [
          "Aceitar • Ecos de cristal",
          () => {
            if (p.q !== 4 || p.caveQuest !== 0) return;
            p.caveQuest = 1;
            p.hp = max();
            p.pots += 2;
            say("Duas poções recebidas • Siga para leste →");
          },
        ],
        ["Descansar", () => (p.hp = max())],
      ],
    );
  if (p.caveQuest === 2)
    return dialog(
      "Mira • A memória da pedra",
      "No núcleo do golem você vê a rua onde morava. A voz que ouviu era sua, do instante em que atravessou a fenda. Mira prende uma lasca do cristal na sua espada. “Agora temos uma pista de como levar você para casa.”",
      [
        [
          "Receber 120 moedas e runa",
          () => {
            if (p.q !== 4 || p.caveQuest !== 2 || !quantity("Núcleo de cristal"))
              return say("Confira o núcleo de cristal");
            p.caveQuest = 3;
            p.gold += 120;
            p.items["Runa do eco"] = 1;
            p.hp = max();
            say("Runa do eco • +6 de dano de espada");
          },
        ],
      ],
    );
  return dialog(
    "Mira",
    p.caveQuest === 1
      ? "Siga para leste, além da ponte e da clareira do guardião. Entre no arco de cristal. Saia de lado quando o lobo se abaixar. Se errar o bote, ele recebe +7 de dano de arma durante 1 s. Saia do círculo do golem."
      : "A runa está ligada a você. Ela funciona com qualquer espada.",
    [["Descansar", () => (p.hp = max())]],
  );
}
function relocate(x, y, inCave = false) {
  room = door = near = null;
  resetInput();
  fx = [];
  p.coast=false;
  p.harbor=false;
  portCanvas=null;
  coastLayer=null;
  p.inCave = inCave;
  p.x = x;
  p.y = y;
  ally = { x: x - 20, y };
  dashTime = 0;
  if (inCave) resetCaveEnemies();
  save();
}
function usePortal() {
  if (!p.caveQuest) return say("Restaure o sino e fale com Mira na praça.");
  if (p.caveQuest === 2) return relocate(320, 331);
  relocate(130, 290, true);
  say("Lobos • Saia da faixa e revide!");
}
function caveLost() {
  p.hp = max();
  relocate(320, 350);
  say("Mira resgatou você. A missão continua.");
}
function caveWon() {
  if (p.caveQuest !== 1) return;
  p.caveQuest = 2;
  save();
  dialog(
    "O eco de casa",
    (p.echo?"Você amarra a fita ao núcleo. Duas batidas. E desta vez, uma terceira. ":"")+"Quando a pedra se parte, uma voz sussurra seu nome. O núcleo ainda pulsa. Leve-o para Mira na praça de Elden.",
    [["Voltar a Elden", () => relocate(320, 330)]],
  );
}
function caveStep(dt, x, y) {
  p.x = clamp(p.x + x, 60, 885);
  p.y = clamp(p.y + y, 180, 395);
  $("use").hidden = !atExit() && p.caveQuest !== 2;
  $("use").textContent = p.caveQuest === 2 ? "Voltar a Elden" : "Sair da mina";
  if (held || keys[" "]) attack(false);
  followCompanion(dt);
  tickCaveEnemies(dt);
  fx = fx.filter((f) => (f.life -= dt) > 0);
}
function drawCave() {
  let x = clamp(p.x - vw * 0.46, 0, 950 - vw),
    y = clamp(p.y - vh * 0.59, 0, 540 - vh);
  g.save();
  g.translate(-x, -y);
  caveFloor();
  hammerGround();
  tag(87, 244, "← Saída", cream);
  drawCaveEnemies();
  if (p.party) hero(ally.x, ally.y, people[1].c, people[1].h, walk, false);
  hero(p.x, p.y, blue, silver, walk, true);
  for (const f of fx) {
    g.beginPath();
    g.arc(
      f.x,
      f.y,
      f.r * (1 - f.life * 2.7),
      t * 10,
      t * 10 + (f.m ? 6.29 : 4.8),
    );
    g.strokeStyle = f.m ? "#8afaff" : "#fff6ae";
    g.lineWidth = 3;
    g.stroke();
  }
  g.restore();
}
let dashTime = 0,
  dashDelay = 0,
  direction = [1, 0],
  dashVector = [1, 0];
function dash() {
  if (p.coast || room || paused() || dashDelay > 0) return;
  dashDelay = (p.eve===5 ? 2 : 2.4)-(p.spring===2?.3:0)-(p.vale.ring&&tuned(1)?.2:0);
  dashTime = 0.18;
  dashVector = null;
}
$("dash").onpointerdown = dash;
function motion(dx, dy, dt) {
  const len = Math.hypot(dx, dy);
  if (len > 0.1) direction = [dx / len, dy / len];
  dashDelay = Math.max(0, dashDelay - dt);
  if (!dashVector) dashVector = direction.slice();
  const active = Math.min(dt, dashTime);
  dashTime -= active;
  if (!active) return [dx, dy];
  fx.push({ x: p.x, y: p.y - 9, m: true, r: 15, life: 0.27 });
  return dashVector.map((n) => n * active * 440);
}
if (p.inCave) resetCaveEnemies();
