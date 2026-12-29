// Uma instância por visita. A missão conserva a vitória sobre o golem.
let caveEnemies = [];
if (![0,1,2].includes(p.hammer)) p.hammer=0;

function resetCaveEnemies() {
  if(p.caveQuest===2){caveEnemies=[];return}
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
  if(p.caveQuest===2)return;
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
    const finishCount=finishes.length;
    e.hp -= e.boss ? golemHit64(e,m) : connectBlade(e,m);
    e.flash = 0.14;
    if (e.boss && e.hp>0 && e.hp<=e.life/2 && !e.awake) {
      // Uma mudança de fase cancela a marca anterior, nunca o acerto do jogador.
      e.awake=true;
      e.warn=e.impact=e.open64=0;
      e.nextRing64=true;
      e.cd=.6;
      say("Golem desperto • O centro do anel protege");
    }
    if (e.hp > 0) continue;

    if(!mineDrop64(e)){finishes.length=finishCount;return}
    if(e.boss)return caveWon();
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
    if(golemBeat64(e,d,dt))return caveLost();
  }
}

function drawCaveEnemies() {
  const visible = caveEnemies.filter((e) => e.hp > 0).sort((a, b) => a.y - b.y);
  for (const e of visible) {
    if(e.hammer)continue;
    if (e.warn <= 0 && e.impact <= 0) continue;
    if(e.mineWolf){wolfTrail(e);continue}
    quake64(e);
  }
  for (const e of visible) {
    if(e.hammer){hammerArt(e);continue}
    g.save();
    g.translate(e.x, e.y);
    g.lineJoin = "round";
    if (e.boss) drawCrystalGolem(e);
    else drawEchoWolf(e);
    g.restore();
    let y = e.y - (e.boss ? 84 : 45 + e.leap);
    if(e.mineWolf&&Math.abs(e.x-p.x)<52&&y>=p.y-47&&y<=p.y+9)y=e.y+16;
    const w = e.boss ? 66 : 36;
    tag(
      e.x,
      y,
      e.boss&&e.warn>0 ? (e.ring64?"Onda em anel":"Onda circular") : e.boss&&e.open64>0 ? "Brecha +12" : e.awake ? "Golem desperto • II" : e.boss ? "Golem de cristal • Nv. 7" : e.openFor>0?"Exposto +7":"Lobo • Nv. 4",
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

function drawCrystalGolem(e){
  const u=e.warn>0?1-e.warn/e.windup:0;
  const ring=e.ring64&&e.warn>0, open=e.open64>0;
  const hit=clamp(e.impact/.2,0,1), flinch=clamp(e.flash/.14,0,1);
  const wind=Math.sin(Math.min(1,u*1.24)*1.57);
  const stride=e.walking?Math.sin(t*9):0;
  const glowColor=open?"#b3ff71":u?"#ff7250":e.awake?"#ffbf49":"#4cfff4";
  const rock=flinch>.45?"#ffeabd":"#484676", shade="#242443",rim="#9993bf";
  const bend=hit*6+(open?4:0);
  ellipse(0,1,36+hit*5,7,"#090a20aa");
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    g.translate(0,-Math.max(0,side*stride*5));
    shape("M5 -20L16 -22L21 -10L25 -6L24 -1L6 1L3 -6Z",rock,ink,2);
    shape("M5 -15L18 -17L19 -13L6 -10Z",glowColor,ink,.9);
    shape("M7 -6L17 -10L23 -6L13 -4Z",rim);
    shape("M12 -3L23 -5L23 -2L12 0Z",shade);
    g.restore();
  }
  g.translate((p.x<e.x?1:-1)*flinch*4,bend-1.5*Math.abs(stride)+Math.sin(t*3)*1.1-wind*2);
  shape("M-22 -42L0 -50L22 -42L16 -19L0 -11L-16 -19Z",rock,ink,2);
  shape("M-17 -32L0 -25L17 -32L13 -19L0 -13L-13 -19Z",shade);
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    g.translate(0,stride*side*2);
    g.save();g.translate(17,-40);g.rotate((e.awake?.32:.08)+wind*.16);
    shape("M-7 -3L-5 -17L0 -25L6 -13L5 -2Z",glowColor,ink,1.6);
    shape("M0 -23L-1 -11L-5 -5L-4 -16Z","#fffdeb");
    shape("M0 -22L5 -13L3 -3L-2 -4L2 -14Z","#31327861");
    if(e.awake)shape("M4 -2L7 -16L13 -20L11 -6Z",glowColor,ink,1.3);
    g.restore();
    shape("M9 -44L24 -49L34 -39L31 -26L19 -22L13 -32Z",rock,ink,2);
    shape("M12 -42L23 -47L31 -39L24 -41L14 -38Z",rim);
    shape("M27 -39L33 -37L30 -27L19 -24L23 -33Z",shade);
    shape("M14 -36L23 -39L19 -32Z",glowColor);
    // Os punhos giram para fora no anel e sobem no golpe circular.
    g.translate(24,-31);g.rotate(-wind*(ring?1.18:.08)+stride*side*.2);
    const reach=ring?12:12-wind*33;
    shape("M-3 -1L6 -4L12 "+reach+"L3 "+reach+"Z",shade,ink,2);
    g.translate(5+wind*(ring?5:10)+hit*3,reach+hit*4);
    shape("M-11 -8L-4 -14L9 -12L14 1L8 11L-5 12L-12 4Z",rock,ink,2);
    shape("M-9 -7L-3 -12L8 -10L4 -6L-8 -3Z",rim);
    shape("M6 -6L12 1L7 9L-5 10L-8 6L3 4Z",shade);
    shape("M-11 -4L11 -6L12 -2L-11 1Z","#e1ac5f",ink,1);
    for(let j=0;j<3;j++)shape("M"+(-8+j*6)+" 2l4 -1l1 5l-4 1Z",glowColor);
    g.restore();
  }
  // A viseira retoma o sino de Elden.
  g.save();g.translate(0,bend*.4+flinch*2);
  shape("M-14 -43L-10 -48L-8 -57L0 -62L8 -57L10 -48L14 -43L7 -37L-7 -37Z",shade,ink,2);
  shape("M-11 -47L-7 -57L0 -61L7 -57L11 -47L0 -50Z",rock);
  shape("M-8 -54L0 -60L-3 -53L-9 -50Z",rim);
  shape("M-13 -45L0 -48L13 -45L8 -43L0 -45L-8 -43Z","#f4c077");
  shape("M-10 -43L0 -45L10 -43L0 -37Z","#14152a");
  shape("M-7 -42L0 -44L7 -42L0 -39Z",glowColor);
  ellipse(clamp((p.x-e.x)*.05,-3,3),-42,1.4,1.7,"#fffddd");
  g.restore();
  g.translate(0,-27);g.scale(open?1.22:1,open?1.12:1);
  if(open){
    const spread=15+Math.sin(15*t)*1.3;
    for(const side of [-1,1]){
      g.save();g.scale(side,1);g.translate(spread,0);
      shape("M3 -5L-2 0L3 5",null,ink,4);shape("M3 -5L-2 0L3 5",null,"#d5ff93",2);g.restore();
    }
  }
  shape("M0 -12L11 -1L0 14L-11 -1Z",shade,"#c28e57",1.7);
  glow(0,0,15+wind*8,glowColor+"c8",glowColor+"00");
  shape("M0 -9L8 0L0 11L-8 0Z",glowColor,"#fffce7",1.1);
  shape("M0 -8L0 -1L-7 0Z","#fffedf");
  shape("M0 0L7 0L0 10Z","#30325470");
  if(e.awake)shape("M-2 -7L2 -2L-2 2L1 8",null,shade,1.3);
}
