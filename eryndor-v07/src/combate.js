const enemies = [
  [742, 343],
  [813, 390],
  [878, 342],
  [967, 305],
  [1112, 365],
].map(([x, y], id) => ({
  id,
  x,
  y,
  x0: x,
  y0: y,
  life: [32, 38, 42, 52, 170][id],
  hp: [32, 38, 42, 52, 170][id],
  boss: id === 4,
  cd: 0,
  warn: 0,
}));

function live(e) {
  return !p.dead.includes(e.id);
}
function attack(m) {
  if (p.coast || room || paused() || (m ? magic : cd) > 0) return;
  if (m) magic = p.tide===3 ? 2 : 3;
  else cd = 0.39;
  strike=null;
  let r = m ? 83 : 46;
  fx.push({ x: p.x, y: p.y - 12, r, m, life: 0.28 });
  if(p.vale.zone) return hitVale(m,r);
  if (p.harbor) return hitCrab(m,r);
  if(p.inCave)return hitCave(m,r);
  hitBeasts(m,r);
  for (let e of enemies)
    if (live(e) && (!e.boss || p.q === 2) && dist(e, p) < r + 6) {
      e.hp -= strikeDamage(m);
      e.flash = 0.14;
      if (e.hp <= 0) {
        p.dead.push(e.id);
        if (!e.boss) e.timer = 24;
        const {item,xp} = collectLoot(e);
        advanceQuests(e);
        say("+ " + item + " • " + xp + " XP");
        save();
      }
    }
}

function respawnEnemies(dt) {
  for (let e of enemies)
    if (!e.boss && !live(e)) {
      e.timer = (e.timer ?? 12) - dt;
      if (e.timer <= 0 && (room || dist(p, { x: e.x0, y: e.y0 }) > 105)) {
        p.dead = p.dead.filter((i) => i !== e.id);
        Object.assign(e, { x: e.x0, y: e.y0, hp: e.life, warn: 0, cd: 0 });
      }
    }
}

function updateEnemies(dt) {
  for (let e of enemies) {
    if (!live(e)) continue;
    e.walking=false;
    e.cd -= dt;
    e.flash -= dt;
    if (e.boss && p.q !== 2) continue;
    let d = dist(p, e),
      r = e.boss ? 56 : 29;
    if (e.warn > 0) {
      e.warn -= dt;
      if (e.warn <= 0) {
        if (d < r) {
          p.hp -= Math.max(1, (e.boss ? 30 : 8 + e.id * 2) - p.armor * 3);
          if (p.hp <= 0) {
            p.x = 320;
            p.y = 355;
            p.hp = max();
            ally = { x: 300, y: 355 };
            say("Mira levou você de volta à vila.");
            save();
          }
        }
        e.cd = e.boss ? 1.1 : 0.9;
      }
    } else if (d < r - 6 && e.cd <= 0) e.warn = e.boss ? 0.85 : 0.48;
    else if (d > 18) {
      let target = d < 108 && p.x > 672 ? p : { x: e.x0, y: e.y0 },
        k = Math.min(
          1,
          (dt * (e.boss ? 39 : 31)) / Math.max(1, dist(e, target)),
        );
      e.walking=dist(e,target)>1;
      e.x += (target.x - e.x) * k;
      e.y += (target.y - e.y) * k;
    }
  }
}
