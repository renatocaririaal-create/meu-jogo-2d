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
  flash: 0,
  warn: 0,
}));

function live(e) {
  return !p.dead.includes(e.id);
}
function attack(m) {
  if(sheltered60())return;
  if ((!m&&projectile) || crossing || p.coast || room || paused() || (m ? magic : cd) > 0) return;
  springStill=0;
  if (m) magic = pulseDelay63();
  else cd = disciplines[p.art][2];
  guardStart=Math.min(guardStart,t-.63);
  strike=null;
  let r = m ? 83 : disciplines[p.art][1];
  if(!m){
    aimBlade();
    if(p.art>=2)launchSound(p.art);else playAction(6,p.art?[1,1.38,1.58,.7][p.art]:[1,1.09,.93][swing.kind],p.art?.72:.91);
    if(p.art>=2)return launchShot(p.art,r);
  }else fx.push({ x: p.x, y: p.y - 12, r, m, life: 0.28 });
  dispatchHit(m,r);
}
function dispatchHit(m,r){
  if(typeof drill69!=="undefined"&&drill69)return strikeCourt69(m);
  if(p.vale.zone) return hitVale(m,r);
  if (p.harbor) return hitCrab(m,r);
  if(p.inCave)return hitCave(m,r);
  companyHit(m,r);
  hitBeasts(m,r);
  hitStag(m,r);
  for (let e of enemies)
    if (inArc(e,m) && live(e) && (!e.boss || p.q === 2) && dist(e, p) < r + 6) {
      e.hp -= connectBlade(e,m);
      if(m&&(e.id===1||e.id===3)&&e.warn>0)trialStep(2,e);
      e.flash = 0.14;
      // Um pulso interrompe a preparação do disparo, sem cancelar saltos.
      if(m&&e.hp>0&&(e.id===1||e.id===3)&&e.warn>0){
        e.warn=0;e.bound=false;e.stunned=.95;e.cd=1.25;
        say("Disparo interrompido!");
      }
      if(!m&&!landingShot&&!e.boss){
        const len=Math.max(1,dist(e,p)),push=strike.crit?12:5;
        e.x+=push*(e.x-p.x)/len;e.y+=push*(e.y-p.y)/len;
      }
      if (e.hp <= 0) {
        p.dead.push(e.id);
        if(!e.boss)scatterCrest(e);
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
        Object.assign(e, { x: e.x0, y: e.y0, hp: e.life, flash:0, warn: 0, cd: 0, landing:0, jump:0, stunned:0, rebound:null, burst:0, bound:false, seedRun:null, tangled:false, ripple:null, giro71:0, side63:0, bracing63:false, cover63:false, read63:false });
      }
    }
}

function updateEnemies(dt) {
  tickSnare(dt);
  for (let e of enemies) {
    if (!live(e)) continue;
    e.walking=false;
    e.bracing63=e.cover63=false;
    e.cd -= dt;
    e.flash=Math.max(0,e.flash-dt);
    if(e.ripple&&(e.ripple.age+=dt)>=.42)e.ripple=null;
    if (e.boss && p.q !== 2) continue;
    e.landing=Math.max(0,(e.landing||0)-dt);
    if(e.burst>0)e.burst=Math.max(0,e.burst-dt);
    if(e.rebound){returnSeed(e,dt);continue}
    if(e.id===3&&e.seedRun&&recoverAmber(e,dt))continue;
    if(e.stunned>0){e.stunned=Math.max(0,e.stunned-dt);if(!e.stunned)e.tangled=false;continue;}
    const d=dist(p,e),spitter=e.id===1||e.id===3;
    if(e.boss && bellPulse(e,dt,d))continue;
    if(e.warn>0){
      e.warn=Math.max(0,e.warn-dt);
      const u=1-e.warn/e.duration;
      if(!spitter){
        // O impacto alcança a marca com as patas. O corpo fica na borda.
        const v=clamp((u-.44)/.56,0,1);
        const side=e.origin.x>=e.mark.x?1:-1;
        const edge=e.boss?e.mark.x:clamp(e.mark.x+side*22,674,1240);
        e.jump=Math.sin(v*Math.PI)*(e.boss?29:18);
        const destX=e.id===2?clamp(e.mark.x+side*12,674,1240):edge;
        e.bracing63=e.id===0&&u<.44;
        // A saída deve persistir até a decolagem. Cruzar e voltar não dá bônus.
        if(e.bracing63)e.read63=dist(p,e.mark)>=e.radius;
        e.x=clamp(e.origin.x+(destX-e.origin.x)*v+coil63(e,u),674,1240);
        const destY=e.id===2?clamp(e.mark.y+e.flank*32,85,620):e.mark.y;
        e.y=e.origin.y+(destY-e.origin.y)*v;
      }
      if(!e.warn){
        e.landing=.25;e.jump=0;
        const missed=dashTime>0||dist(p,e.mark)>=e.radius;
        if(e.id===1&&missed&&free(e.mark.x,e.mark.y))
          snare={x:e.mark.x,y:e.mark.y,age:0};
        if(e.id===3&&missed&&dist(p,e.mark)>=e.radius&&free(e.mark.x,e.mark.y))
          e.seedRun={x:e.mark.x,y:e.mark.y,age:0};
        if(!missed){
          if(e.id===0&&guarding()&&t-guardStart<=.22){
            incoming(Math.max(1,8-p.armor*3));
            crystalParry(e);
            continue;
          }
          if(spitter&&guarding()&&t-guardStart<=.22){
            incoming(Math.max(1,8+e.id*2-p.armor*3)); // Defesa perfeita mantém o contra-ataque normal.
            e.rebound={x:p.x,y:p.y-16,left:.32};
            findChime();
            e.landing=0;
            continue;
          }
          p.hp-=incoming(Math.max(1,(e.boss?30:8+e.id*2)-p.armor*3));
          if(p.hp<=0){
            p.x=320;p.y=355;p.hp=max();ally={x:300,y:355};
            say("Mira levou você de volta à vila.");save();
          }
        }
        if(!spitter&&!e.boss&&missed){
          trialStep(1,e);
          wakeMoths(e);
          const early=(e.id===0&&e.read63)||(e.id===2&&pouso71(e));
          e.stunned=early?1.1:.72;
          e.cd=early?1.83:1.45;
        }else e.cd=spitter?1.5:e.boss?1.1:.95;
      }
      continue;
    }
    const home={x:e.x0,y:e.y0};
    // A segunda linha guarda o interior. Saltos já anunciados terminam normalmente.
    const bridge=p.x<780;
    const chasing=!(bridge&&e.id===2)&&p.x>672 && d<145 && dist(home,p)<184;
    // Um salta, o outro cerca. O pouso também reserva tempo para a resposta.
    const partner=e.id===0?enemies[2]:e.id===2?enemies[0]:null;
    // Na saída da ponte, o primeiro par alterna os avisos até o pouso.
    const other=e.id<2 ? enemies[1-e.id] : null;
    const par=e.id===2?enemies[3]:e.id===3?enemies[2]:null;
    const waiting=(par&&live(par)&&(par.warn>0||par.landing>0))||(bridge&&other&&live(other)&&(other.warn>0||other.landing>0))||partner&&live(partner)&&(partner.warn>0||partner.landing>0);
    if(e.id===2&&chasing){
      const plant=dist(enemies[1],p)<dist(enemies[3],p)?enemies[1]:enemies[3];
      if(p.y<130)e.flank=1;
      else if(p.y>575)e.flank=-1;
      else if(live(plant)&&dist(plant,p)<115&&Math.abs(plant.y-p.y)>12)e.flank=plant.y>p.y?-1:1;
      else if(live(partner)&&Math.abs(partner.y-p.y)>12)e.flank=partner.y>p.y?-1:1;
      else if(!e.flank)e.flank=e.y>p.y?1:-1;
    }
    const support=bridge&&chasing&&e.id===1&&live(other);
    const flank=support?flankFlower63(e,other):null;
    // Não lança sobre o aliado nem fora do alcance de interrupção.
    e.cover63=support&&(dist(other,e)<54||d<48||d>86);
    if(chasing&&!waiting&&!e.cover63&&d<(spitter?112:e.boss?85:53)&&e.cd<=0){
      e.read63=false;
      e.origin={x:e.x,y:e.y};
      // Só o batedor antecipa a corrida. A marca fica fixa após a mira.
      e.mark=e.id===3?mira71(e):{x:p.x,y:p.y};
      e.radius=spitter?23:e.boss?45:24;
      e.warn=e.duration=spitter?.92:e.boss?.96:e.id===2?.8:.64;
      if((e.id===2||e.id===3)&&typeof aviso71==="function")aviso71(e);
      else if(!e.boss&&typeof forestCue63==="function")forestCue63(e);
    }else if(!e.landing){
      let target=home;
      if(chasing){
        if(e.cover63)target=flank;
        else if(e.id===1&&snare&&d<96)target={x:e.x+(e.x-snare.x),y:e.y+(e.y-snare.y)};
        else if(support)target=flank;
        else if(spitter&&d<52)target={x:e.x+(e.x-p.x),y:e.y+(e.y-p.y)};
        else if(e.id===2){
          // Contorna a marca do parceiro antes de fechar a distância.
          const radius=waiting?62:36;
          target={x:p.x+(e.x>=p.x?1:-1)*Math.min(26,d*.35),y:p.y+e.flank*radius};
        }else if(waiting&&bridge&&e.id===0){
          target={x:p.x+(e.x>=p.x?1:-1)*28,y:p.y-10};
        }else if(waiting){
          target={x:p.x+(e.x>=p.x?1:-1)*46,y:p.y};
        }else if(e.id===3&&d<96&&e.cd>0){
          // Reposiciona após o tiro, alternando os lados da estrada.
          target=orbita71(e);
        }else if(d>(spitter?82:21))target=p;
        else continue;
      }else if(dist(home,e)<34){
        target={x:e.x0+18*Math.sin(t*.88+e.id),y:e.y0+12*Math.cos(t*.68+e.id)};
      }
      const k=Math.min(1,dt*(chasing?43:19)/Math.max(1,dist(e,target)));
      e.walking=dist(e,target)>1;
      e.x=clamp(e.x+(target.x-e.x)*k,674,1240);
      e.y=clamp(e.y+(target.y-e.y)*k,85,620);
    }
  }
}
