function update(dt) {
  t += dt;
  if(p.bruma.oath===1&&Math.floor(t*3)>Math.floor((t-dt)*3))p.hp=Math.min(max(),p.hp+1);
  if(p.vale.zone!==6||crossing)companyStep(dt);
  if(advanceTravel(dt))return;
  tickShot();
  cd -= dt;
  magic -= dt;
  aid -= dt;
  if ((toast -= dt) < 0) $("toast").textContent = "";
  let dx =
      v[0] + (keys.d || keys.arrowright || 0) - (keys.a || keys.arrowleft || 0),
    dy = v[1] + (keys.s || keys.arrowdown || 0) - (keys.w || keys.arrowup || 0),
    n = Math.max(1, Math.hypot(dx, dy)),
    speed = (dt * 104) / n;
  walk = !!(dx || dy);
  if(p.time+dt/15>=24)p.vale.days++;
  p.time = (p.time + dt / 15) % 24;
  routines();
  let [sx, sy] = motion(dx * speed, dy * speed, dt);
  if(checkExit(sx,sy))return;
  if(p.vale.zone) return valeStep(dt,sx,sy);
  if (p.harbor) return harborStep(dt,sx,sy);
  if (p.coast) return coastStep(dt,sx,sy);
  if (p.inCave) return caveStep(dt, sx, sy);
  respawnEnemies(dt);
  if (room) {
    fx = [];
    return inside(dt, dx * speed, dy * speed);
  }
  const steps = Math.max(1, Math.ceil(Math.hypot(sx, sy) / 3));
  for (let i = 0; i < steps; i++) {
    if (free(p.x + sx / steps, p.y)) p.x += sx / steps;
    if (free(p.x, p.y + sy / steps)) p.y += sy / steps;
  }
  door = rooms.find((r) => dist(p, r) < 22);
  near = people.find((a) => !(p.party && a === people[1]) && dist(a, p) < 43);
  const witness=windowWitness();
  if(witness&&dist(witness,p)<43&&(p.windowCase||p.pin==="window"))near=witness;
  stepEve(dt);
  showAction();
  if (held || keys[" "]) attack(false);
  followCompanion(dt);
  updateEnemies(dt);
  bridgeCare();
  springStep(dt);
  tickChime(dt);
  beastStep(dt);
  stagStep(dt);
  fx = fx.filter((f) => (f.life -= dt) > 0);
}
