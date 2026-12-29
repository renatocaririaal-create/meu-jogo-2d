// Uma instância por visita. A missão conserva a vitória sobre o golem.
let caveEnemies = [];
if (![0,1,2].includes(p.hammer)) p.hammer=0;

function resetCaveEnemies() {
  const positions = [
    [242, 290],
    [395, 253],
    [535, 317],
  ];
  if (p.caveQuest === 1) positions.push([785, 290]);
  caveEnemies = positions.map(([x, y], id) => {
    const boss = id === 3;
    const life = boss ? 285 : 60;
    return {
      x,
      y,
      id,
      boss,
      life,
      hp: life,
      home: { x, y },
      cd: 0,
      flash: 0,
      warn: 0,
      impact: 0,
      walking: false,
      radius: boss ? 71 : 34,
      windup: boss ? 1.1 : .94,
      mineWolf: !boss, openFor:0, leap:0,
    };
  });
  if(p.caveQuest===3 && !p.hammer) caveEnemies.push(hammerEnemy());
}

function hitCave(m, r) {
  for (const e of caveEnemies) {
    if (e.hp <= 0 || dist(p, e) > r + (e.boss ? 14 : 6)) continue;
    if(!inArc(e,m))continue;
    if(e.hammer){
      e.hp-=hammerDamage(e,m);
      e.flash=.14;
      if(e.hp>0) continue;
      p.hammer=1;
      if(!save()){
        p.hammer=0;
        e.hp=1;
        say("Sem espaço para salvar • Tente o golpe de novo");
        return;
      }
      return hammerRecovered();
    }
    e.hp -= connectBlade(e,m);
    e.flash = 0.14;
    if (e.boss && e.hp>0 && e.hp<=e.life/2 && !e.awake) {
      e.awake=true;
      e.windup=.92;
      e.cd=.6;
      e.warn=0;
      e.radius=82;
      say("Golem desperto • Esquive para fora do círculo");
    }
    if (e.hp > 0) continue;

    const xp = grantXP(e.boss ? 75 : 22,e.boss ? 7 : 4);
    const gold = e.boss ? 85 : 14;
    const item = e.boss
      ? "Núcleo de cristal"
      : Math.random() < 0.25
        ? "Cristal azul"
        : "Presa de lobo";
    p.gold += gold;
    p.items[item] = (p.items[item] || 0) + 1;
    say(item + " • +" + xp + " XP • +" + gold + " moedas");
    if (e.boss) return caveWon();
    save();
  }
}

function tickCaveEnemies(dt) {
  for (const e of caveEnemies) {
    if (e.hp <= 0) continue;
    e.flash -= dt;
    e.impact -= dt;
    e.cd -= dt;
    e.walking = false;
    if(e.hammer){hammerStep(e,dt);continue}
    const d = dist(p, e);
    if(e.mineWolf){if(wolfStep(e,d,dt))return caveLost();continue}
    if (e.warn > 0) {
      // O centro permanece fixo durante o aviso, para permitir a esquiva.
      e.warn -= dt;
      if (e.warn <= 0) {
        e.impact = 0.2;
        e.cd = e.awake ? .95 : e.boss ? 1.25 : .92;
        if (d < e.radius) {
          p.hp-=incoming(Math.max(1, (e.boss ? 43 : 16) - 3 * p.armor));
          if (p.hp <= 0) return caveLost();
        }
      }
      continue;
    }
    if (e.impact > 0) continue;
    if (e.cd <= 0 && d < e.radius - 7) {
      e.warn = e.windup;
      continue;
    }
    const chase = d < (e.boss ? 165 : 117) && p.x > 130;
    const target = chase ? p : e.home;
    const distance = dist(e, target);
    if (distance <= (chase ? (e.boss ? 34 : 19) : 1)) continue;
    const step = Math.min(1, (dt * (e.boss ? 37 : 66)) / distance);
    e.walking = true;
    e.x += (target.x - e.x) * step;
    e.y += (target.y - e.y) * step;
  }
}

function drawCaveEnemies() {
  const visible = caveEnemies.filter((e) => e.hp > 0).sort((a, b) => a.y - b.y);
  for (const e of visible) {
    if(e.hammer)continue;
    if (e.warn <= 0 && e.impact <= 0) continue;
    if(e.mineWolf){wolfTrail(e);continue}
    const progress = e.warn > 0 ? 1 - e.warn / e.windup : 1;
    g.save();
    ellipse(e.x, e.y, e.radius, e.radius, "#ed344c40");
    g.strokeStyle = "#ffb09f";
    g.lineWidth = 1.3;
    g.stroke();
    g.beginPath();
    g.arc(e.x, e.y, e.radius * progress, 0, Math.PI * 2);
    g.lineWidth = e.warn > 0 ? 2 : 5;
    g.strokeStyle = e.warn > 0 ? "#ff6054" : "#ffe5af";
    g.stroke();
    g.restore();
  }
  for (const e of visible) {
    if(e.hammer){hammerArt(e);continue}
    g.save();
    g.translate(e.x, e.y);
    g.lineJoin = "round";
    if (e.boss) drawCrystalGolem(e);
    else drawEchoWolf(e);
    g.restore();
    let y = e.y - (e.boss ? 78 : 45 + e.leap);
    if(e.mineWolf&&Math.abs(e.x-p.x)<52&&y>=p.y-47&&y<=p.y+9)y=e.y+16;
    const w = e.boss ? 66 : 36;
    tag(
      e.x,
      y,
      e.awake ? "Golem desperto • II" : e.boss ? "Golem de cristal • Nv. 7" : e.openFor>0?"Exposto +7":"Lobo • Nv. 4",
      e.warn > 0 ? "#ffbc86" : "#ddf7ff",
    );
    box(e.x - w / 2, y + 3, w, 4, ink);
    box(e.x - w / 2 + 1, y + 4, ((w - 2) * e.hp) / e.life, 2, "#ff7069");
  }
}

function drawCaveWolf(e) {
  const step = e.walking ? Math.sin(t * 16 + e.id) * 2.1 : 0;
  const coat = e.flash > 0 ? "#fff2dc" : "#738ba9";
  ellipse(0, 0, 18, 4, "#0b142580");
  g.scale((e.faceX??p.x) < e.x ? -1 : 1, 1);
  for (const side of [-1, 1]) {
    for (const leg of [-1, 1]) {
      const x = side * 8 + leg * 2;
      const y = side * leg * step;
      box(x, y - 8, 4, 8, "#273659");
      box(x, y - 3, 5, 3, "#cadde9");
    }
  }
  g.translate(0, e.warn > 0 ? 2 : -Math.abs(step));
  shape("M-9 -13 Q-16 -12 -22 -21 Q-24 -7 -11 -6Z", coat, ink);
  shape("M-14 -10 L-9 -17 L4 -18 L12 -13 L8 -5 L-10 -6Z", coat, ink);
  shape(
    "M-3 -19 L4 -23 L12 -17 L7 -3 L2 -6 L0 -10 L-4 -11 L0 -15Z",
    "#d0e8f5",
    ink,
  );
  shape(
    "M3 -17 L2 -26 L9 -21 L15 -25 L16 -14 L21 -11 L17 -7 L8 -8 L1 -14 L5 -14Z",
    coat,
    ink,
  );
  shape("M7 -13 L13 -11 L20 -12 L17 -8 L10 -9Z", "#e9effb");
  ellipse(20, -12, 2, 1.4, ink);
  ellipse(12, -15, 2.5, 1.8, ink, 0.23);
  ellipse(12.5, -15, 1.7, 1, e.warn > 0 ? "#ff5635" : "#ffe995", 0.23);
  if (e.warn > 0) glow(12, -15, 9, "#ff6c3eaa", "#ff733300");
}

function drawCrystalGolem(e) {
  const raised = e.warn > 0 ? 1 - e.warn / e.windup : 0;
  const rock = e.flash > 0 ? "#fff6df" : "#514976";
  const gem = e.warn > 0 ? "#ff6658" : e.awake ? "#ffb542" : "#3ed6f3";
  ellipse(0, 0, 33, 8, "#0a12288e");
  for (const side of [-1, 1]) {
    g.save();
    g.scale(side, 1);
    g.translate(0, e.walking ? Math.sin(t * 9) * side * 2 : 0);
    shape("M4 -19 L15 -21 L22 -4 L17 0 L4 0 L1 -7Z", rock, ink, 2);
    shape("M5 -13 L16 -16 L18 -12 L6 -9Z", gem);
    g.restore();
  }
  g.translate(0, e.impact > 0 ? 4 : Math.sin(t * 3) * 1.4);
  shape("M-19 -42 L0 -51 L19 -42 L15 -19 L0 -12 L-15 -19Z", rock, ink, 2);
  for (const side of [-1, 1]) {
    g.save();
    g.scale(side, 1);
    shape("M11 -37 L10 -47 L21 -60 L25 -44 L21 -35Z", gem, ink, 1.5);
    shape("M12 -47 L21 -58 L17 -43 L13 -40Z", "#e3faff");
    shape("M14 -40 L27 -45 L35 -34 L26 -19 L18 -23Z", rock, ink, 2);
    shape("M15 -39 L26 -43 L32 -35 L23 -37Z", "#9b97c7");
    g.translate(0, -raised * 23);
    shape("M20 -28 L35 -30 L40 -18 L34 -8 L24 -8 L17 -16Z", rock, ink, 2);
    shape("M20 -24 L35 -27 L37 -23 L20 -20Z", gem);
    g.restore();
  }
  shape("M-13 -46 L-9 -56 L0 -62 L9 -56 L13 -46 L7 -38 L-7 -38Z", rock, ink, 2);
  shape("M-10 -48 L0 -45 L10 -48 L6 -43 L-6 -43Z", gem, ink);
  glow(0, -28, 20, gem + "ab", gem + "00");
  shape("M0 -40 L9 -29 L0 -16 L-9 -29Z", gem, "#d8f8ff", 1.1);
  shape("M0 -39 L0 -29 L-7 -29Z", "#fcffff");
}
