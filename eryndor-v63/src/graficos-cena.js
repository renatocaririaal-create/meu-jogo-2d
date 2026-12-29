let vw, vh, res;
let frozen=false;
function resize() {
  frozen=false;
  let s = Math.max(
    innerWidth / 800,
    innerHeight / 540,
    Math.min(innerWidth / 530, innerHeight / 292, 3),
  );
  if (innerWidth > innerHeight) s = Math.max(s, innerHeight / 470);
  vw = Math.round(innerWidth / s);
  vh = Math.round(innerHeight / s);
  res = Math.min(3, Math.max(2, s * devicePixelRatio));
  if(p.lightMode)res=Math.min(res,1.75);
  C.width = vw * res;
  C.height = vh * res;
  ctx.setTransform(res, 0, 0, res, 0, 0);
}
onresize = resize;
resize();
let last = 0,
  old = "";
function draw(ms) {
  // Mantém o canvas da última cena atrás dos painéis. A interface e o áudio continuam ativos.
  if(paused()&&frozen){
    last=ms;
    soundStep();
    requestAnimationFrame(draw);
    return;
  }
  frozen=paused();
  ctx.setTransform(res,0,0,res,0,0);
  ctx.globalAlpha=1;
  ctx.globalCompositeOperation="source-over";
  ctx.clearRect(0,0,vw+1,vh+1);
  let dt = Math.min(0.05, (ms - last) / 1000);
  last = ms;
  if (!paused()){
    const prevX=p.x,prevY=p.y;
    update(dt);
    routeStep();
    footfall(prevX,prevY,dt);
    followFox(dt);
  }
  let X = clamp(p.x - vw / 2, 0, W - vw),
    Y = clamp(p.y - vh * 0.65, 0, H - vh);
  $("hit").hidden = $("spell").hidden = !!room || p.coast;
  $("dash").hidden = !!room || p.coast;
  $("dash").style.opacity = dashDelay > 0 ? 0.46 : 1;
  $("use").classList.toggle("portal", atGate() || p.inCave);
  $("use").classList.toggle("sailing",!!pilot);

  if(p.vale.zone) drawVale();
  else if (p.harbor) drawHarbor();
  else if (p.coast) drawCoast();
  else if (p.inCave) drawCave();
  else if (room) interior();
  else {
    g.save();
    g.translate(-X, -Y);
    g.drawImage(ground, X * 3, Y * 3, vw * 3, vh * 3, X, Y, vw, vh);
    if (X < 690 && X+vw > 560) for (let j = 0; j < 180; j++) {
      let y = Math.floor((j * 47 + t * 12) % H);
      if (y < 305 || y > 374)
        box(river(y) - 32 + ((j * 17) % 61), y, 3 + (j % 6), 1, "#d8ffffaa");
    }
    if (X < 690 && X+vw > 560) for (let j = 0; j < 160; j++) {
      let y = j * 4.25;
      if (y < Y || y > Y + vh || (y > 305 && y < 375)) continue;
      let x = river(y),
        w = 9 + 6 * Math.sin(t * 2 + j * 0.19);
      for (let d of [-1, 1]) ellipse(x + d * 26, y, w, 0.95, "#103b5c44");
      ellipse(
        x + Math.sin(j * 17 + t * 0.7) * 19,
        y,
        w * 0.68,
        0.45,
        "#ffebaf88",
      );
    }
    for (let i = 0; i < 430; i++) {
      let x = 12 + ((i * 67.75) % 1270),
        y = 150 + ((i * 23.5) % 500);
      if (
        x > 690 || x < X ||
        x > X + vw ||
        y < Y ||
        y > Y + vh ||
        Math.abs(y - path(x)) < 45 ||
        Math.abs(x - river(y)) < 50 ||
        (x < 570 && (y < 391 || Math.abs(x - 320) < 40))
      )
        continue;
      for (let j = -1; j <= 1; j++)
        ellipse(
          x + j * 2,
          y,
          0.66,
          3,
          "#507e3999",
          0.35 * Math.sin(x * 0.06 + t * 2) + j * 0.35,
        );
    }

    if (X + vw > 1130) {caveGate();hammerGate()}
    if(X+vw>660)drawMeadow(X,Y);
    if(X<850&&X+vw>485)drawCrossing63();
    if(X<740&&X+vw>538)drawBridge58();
    drawGuideTrail(X,Y);
    drawRoots(X,Y);
    drawSnare();
    if(X<822&&X+vw>680&&Y+vh>355)drawChime();
    if(X+vw>675&&X<975&&Y<430)drawSpring();
    drawTrialEffects();
    if(X+vw>495&&X<1020)drawWatchLights();
    let sprites = props.filter(
      (o) => o.x > X-128 && o.x < X+vw+128 && o.y > Y - 6 && o.y < Y + vh + 110,
    );
    let nearbyLabel=null;
    for (let a of people) {
      if ((a === people[1] && p.party) || a.x<X-42 || a.x>X+vw+42 || a.y<Y || a.y>Y+vh+60) continue;
      sprites.push({
        y: a.y,
        draw: () => {
          hero(a.x, a.y, a.c, a.h, a.walk, false);
          workGesture(a);
          if(a.id==="ivo"||a.id==="yara")watchGesture(a);
          const coversHero=Math.abs(a.x-p.x)<32&&a.y-p.y>3&&a.y-p.y<52;
          if(!coversHero){
            if(a===near)nearbyLabel=a;
            else tag(a.x,personLabelY58(a),a.name);
          }
          if(a===windowWitness())drawWindowClue(a);
          if (a === people[0] && [0, 3].includes(p.q))
            tag(a.x + 18, a.y - 44 + Math.sin(t * 3) * 1.3, "!", "#ffda4e");
        },
      });
    }
    if (p.party)
      sprites.push({
        y: companionDepth(ally),
        draw: () => hero(ally.x, ally.y, people[1].c, people[1].h, walk, false),
      });
    if(stagOpen()){drawStagMark();sprites.push({y:stag.y,draw:drawStag})}
    for(const e of beasts) if(wild(e)) sprites.push({y:e.y,draw:()=>drawBeast(e)});
    for (let e of enemies)
      if (live(e) && (!e.boss || p.q >= 2) && e.x>X-65 && e.x<X+vw+65 && e.y>Y-60 && e.y<Y+vh+80)
        sprites.push({ y: e.y, draw: () => slime(e) });
    sprites.push({
      y: p.y,
      draw: () => {
        hero(p.x, p.y, blue, silver, walk, true);
        if (!walk) {
          let y = p.y - 46 + Math.sin(4 * t);
          for (let i = 0; i < 4; i++)
            box(p.x - 4 + i, y + i, 9 - i * 2, 1, cream);
        }
      },
    });
    drawCompany(sprites);
    sprites.sort((a, b) => a.y - b.y).forEach((o) => o.draw());
    if(nearbyLabel){
      const a=nearbyLabel,bread=a.id==="breno"&&p.mill===1;
      tag(a.x,personLabelY58(a),a.name+(bread?" !":""),bread?"#ffda4e":cream);
    }
    // Os postes da ponte podem passar na frente dos corpos, mas não dos nomes.
    forestTags58(X,Y);
    drawFlankCue();
    drawAmberSeed();
    drawSeeds();
    drawCrystalCue(enemies[0]);
    drawSpringCue();
    if(chiming)drawChimeCue();
    if (X < 36) tag(68,317,"← Lúmen",cream);
    for (let f of fx) {
      g.beginPath();
      g.arc(
        f.x,
        f.y,
        f.r * (1 - f.life * 2.7),
        t * 10,
        t * 10 + (f.m ? 6.29 : 4.8),
      );
      g.strokeStyle = f.m ? "#b6ffff" : "#fff9c7";
      g.lineWidth = 3;
      g.stroke();
    }
    g.fillStyle = fade(X, Y, vw * 0.85, vh, "#ffe99024", "#1744591a");
    g.fillRect(X, Y, vw, vh);
    for(const [a,b] of [[409,299],[256,455]]){
      if(a<X-100||a>X+vw+60||b<Y-20||b>Y+vh+115)continue;
      for(let j=0;j<17;j++){
        const u=(t*.16+j*.618)%1;
        g.globalAlpha=Math.min(1,u*9,(1-u)*8);
        ellipse(a-34+(j*29)%61+u*41+7*Math.sin(t*2+j),b-83+u*98,1.9,.45+Math.abs(Math.cos(t*3+j))*.65,j%2?"#ff99a3":"#fff0df",t*2+j);
      }
      g.globalAlpha=1;
    }
    for (let j = 0; j < 33; j++) {
      let x = X + ((j * 137 + t * 9) % vw),
        y = Y + ((j * 59 + t * 5) % vh);
      ellipse(x, y, 1.5, 0.6, "#fff4acb0", Math.sin(t + j));
    }
    for (let j = 0; j < 65; j++)
      box(
        (j * 117 + t * 11) % W,
        (j * 73 + Math.sin(t + j) * 8) % H,
        2,
        2,
        "#fffad395",
      );
    let night = dark();
    if (night > 0) {
      g.fillStyle = "rgba(13,24,72," + night * 0.48 + ")";
      g.fillRect(X, Y, vw, vh);
      for (let [x, y] of [
        [265, 278],
        [375, 278],
        [562, 332],
        [681, 285],
        [279, 383],
        [360, 383],
        ...rooms.map((r) => [r.x, r.y - 27]),
      ]) {
        glow(x, y, 53, "rgba(255,173,63," + 0.57 * night + ")", "#ffa63400");
        glow(x, y, 11, "#ffdf79", "#ffb63500");
      }
      glow(p.x, p.y - 18, 52, "#ffd29045", "#ffc16700");
    }
    bellLights(X,Y);
    // O marcador da Fita 999 acompanha a altura do Eco sem mudar seu alcance.
    if(p.party&&p.echo&&p.q===4&&ribbonTarget()?.x===625){
      g.save();g.translate(0,-39);drawRibbon(X,Y+39);g.restore();
    }else drawRibbon(X,Y);
    drawPool();
    drawEve();
    drawGarden(X,Y,dt);
    for (let r of rooms) tag(r.x, r.y - 37, r.name, cream);
    g.restore();
  }
  let label =
    "<small>" +
    (room
      ? room.name
      : p.x < 600
        ? "Vila de Elden"
        : p.x < 680
          ? "Ponte de Elden"
          : "Bosque do Sino") +
    " ◆ " +
    clock().slice(0, 3) +
    "</small>" +
    (room
      ? p.y < 342 && Math.abs(p.x - 320) < 48
        ? "Fale com " + room.host
        : "Aproxime-se do balcão ↑"
      : door
        ? "Entrar • " + door.name
        : p.q === 4 && !p.vow ? "Decida com Mira ↑" : p.q === 4
          ? p.job === 2 || p.mail === 2
            ? "Resgate na guilda"
            : p.mail === 1
              ? "Botica ↘"
              : p.job === 1
                ? "Patrulha · " + p.count + "/3"
                : fieldRank()>=2
                  ? "Rank "+rank()+" ◆ Elden"
                  : "Visite a guilda ↑"
          : quest());
  if (p.inCave)
    label =
      "<small>MINA DOS ECOS</small>" +
      (p.caveQuest === 2
        ? "Volte até Mira"
        : p.caveQuest === 3
          ? hammerHint()
          : "Golem de cristal →");
  else if (!room && p.q === 4 && !door && p.vow && p.caveQuest < 3)
    label =
      "<small>◆ ECOS DE CRISTAL ◆</small>" +
      [
        "Fale com Mira na praça",
        atGate() ? "Entre na mina" : "Além da ponte →",
        "Leve o núcleo a Mira",
      ][p.caveQuest];
  if(p.coast) label="<small>COSTA DE LÚMEN</small>"+(p.beacon?"Farol aceso • Elden →":"← Farol de Lúmen");
  else if(!room && !p.inCave && p.caveQuest===3 && !p.beacon && !door) label="<small>A LUZ DE VOLTA</small>← Costa de Lúmen";
  if(pilot)label=channelLabel();
  else if(p.coast&&jettyNear())label="<small>CAIS DAS ANDORINHAS</small>"+(p.channel===3?"Barca para Âmbar":"Sondagem · "+p.channel+"/3");
  if (p.harbor) label=harborHint58();
  if(!room&&!door&&!p.inCave&&!p.harbor&&!p.coast&&p.beacon&&p.caveQuest===3){
    label="<small>GUARDIÕES DA FENDA</small>"+(p.vocation?"Fenda selada ✓":p.tide!==3?"Cais ao sul ↙":p.hunt!==3?huntHint():"Fale com Mira");
  }
  if(!p.inCave && p.caveQuest===3 && !room && !door && !p.coast && !p.harbor && !p.vale.zone && !p.routeKey){
    const hint=hammerHint();
    if(hint) label="<small>MARTELO DE IVO</small>"+hint;
  }
  if(p.vale.zone) label=valeLabel();
  if(!pilot&&!room && !p.inCave && p.vale.zone<2) drawWeather();
  hudText("roleName",p.profile.name||secretPath()||p.vocation||"Viajante");
  if(!room&&!p.vale.zone&&!p.coast&&!p.harbor&&!p.inCave&&Math.abs(p.x-320)<65&&p.y>412)label="<small>SAÍDA SUL</small>Estradas de Elden ↓";
  if (old !== label) {
    $("task").innerHTML = old = label;
  }
  hudText("lvl","Nv. "+p.lv);
  mobileHUD();
  $("hp").style.width = (p.hp / max()) * 100 + "%";
  $("xp").style.width = (p.xp / nextLevel()) * 100 + "%";
  $("spell").style.opacity = magic > 0 ? 0.45 : 1;
  defenseHUD();
  strikeHUD();
  soundStep();
  drawTravel(X,Y);
  requestAnimationFrame(draw);
}
function hammerHint(){
  if(p.inCave){
    if(p.hammer===2)return "Mina explorada ✓";
    if(p.hammer===1)return atExit()?"Sair da mina":"← Saída para Ivo";
    const boss=caveEnemies.find(e=>e.hammer);
    if(!boss)return "Mina dos Ecos";
    if(dist(p,boss)<115)return boss.openFor>0?"Ataque agora!":"Defenda ou saia";
    return p.x>boss.x?"← Autômato":"Autômato →";
  }
  if(!p.hammer && atGate())return "Autômato na mina";
  if(p.hammer!==1)return "";
  if(near?.id==="ivo")return "Fale com Ivo";
  const ivo=people.find(a=>a.id==="ivo");
  const dx=ivo.x-p.x,dy=ivo.y-p.y;
  if(Math.abs(dy)>Math.abs(dx))return dy<0?"Ivo na ponte ↑":"Ivo na ponte ↓";
  return dx<0?"← Ivo na ponte":"Ivo na ponte →";
}

function harborHint58(){
  const toward=(x,y)=>Math.abs(p.x-x)>30?(p.x>x?"←":"→"):(p.y>y?"↑":"↓");
  if(p.lens58===1){
    const luz=ports[3];
    return "<small>MARÉ DE VIDRO</small>"+(portTarget()?.npc===luz?"Fale com Luz":"Luz "+toward(luz.x,luz.y));
  }
  if(!p.lens58&&p.tide>=2&&(p.x>820||p.tide===3))
    return "<small>OPCIONAL • VIDRO</small>"+(atWreck58()?"Examinar destroços":"Na areia "+toward(1030,395));
  return "<small>PORTO DE ÂMBAR</small>"+portGoal();
}

// A fila prioriza golpes e janelas de reação. Não desenhar texto parcial nas bordas.
function forestTags58(X,Y){
  const rank=e=>e.warn>0?0:e.stunned>0?1:2;
  const pack=enemies.filter(e=>!e.boss&&live(e)&&e.x>=X&&e.x<=X+vw&&e.y>Y&&e.y<Y+vh+40);
  if(!pack.length)return;
  pack.sort((a,b)=>rank(a)-rank(b)||a.id-b.id);
  const used=[];
  for(const e of pack){
    const x=Math.round(e.x),y=Math.round(e.y),dazed=e.stunned>0,spit=e.id%2;
    const warn=e.warn>0;
    const label=warn?(spit&&magic<=0&&dist(p,e)<89?"Pulso!":"Saia!"):dazed?(spit?"Atordoado":"Exposto +"+exposureBonus()):["Saltador","Cuspidor","Flanqueador","Batedor"][e.id]+" • "+(e.id+1);
    const half=warn?23:36,xx=clamp(x,X+half+2,X+vw-half-2);
    const above=y-(e.jump||0)-[45,56,53,59][e.id];
    const freeRow=u=>u>Y+10&&u<Y+vh-9&&
      !used.some(a=>Math.abs(a.x-xx)<a.half+half+3&&Math.abs(a.y-u)<20)&&
      !(Math.abs(p.x-xx)<half+12&&u>p.y-49&&u<p.y+10)&&
      !pack.some(a=>a!==e&&Math.abs(a.x-xx)<half+14&&u>a.y-(a.jump||0)-45&&u<a.y+13);
    const rows=[above,y+17,above-20,y+37];
    const row=rows.find(u=>freeRow(u)&&!groveRoots.some(r=>!(p.grove&r.bit)&&Math.abs(r.x-xx)<half+29&&Math.abs(u-r.y+(r.bit===1&&stagOpen()?48:32))<20))??rows.find(freeRow);
    if(row===undefined)continue;
    used.push({x:xx,y:row,half});
    const c=warn?"#ffb674":dazed?"#ffef74":cream;
    tag(xx,row,label,c);
    box(xx-15,row+3,30,4,"#182436");
    box(xx-14,row+4,28*e.hp/e.life,2,"#ff7268");
    if(warn)box(xx-14,row+7,28*(1-e.warn/e.duration),1.6,c);
    if(dazed)for(let j=0;j<3;j++){
      const a=t*8+j*2.094;
      ellipse(x+Math.cos(a)*11,above+12+Math.sin(a)*3,1.8,1.8,c);
    }
  }
}

function personLabelY58(a){
  if(a.id==="ivo"&&a.x>=560&&a.x<666&&a.y>=314&&a.y<374)
    return Math.min(279,a.y-70);
  return a.y-45;
}
