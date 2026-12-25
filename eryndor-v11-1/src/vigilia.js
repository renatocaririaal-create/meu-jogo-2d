// Só as conquistas e a experiência da dupla persistem entre expedições.
p.watch={marks:0,paid:false,hunts:[0,0],...p.watch};
const landmarks=[
  {x:550,y:227,name:"Cascata"},
  {x:903,y:477,name:"Santuário"},
  {x:178,y:580,name:"Torre caída"},
  {x:489,y:425,name:"Fogueira"}
];
const patrols=[
  [[441,445],[292,493],[178,580],[265,380],[490,268]],
  [[612,408],[806,476],[903,477],[817,302],[620,263]]
];
let scouts=[];
const scoutLevel=i=>1+Math.min(9,Math.floor(p.watch.hunts[i]/3));
function watchSpawn(){
  scouts=patrols.map((route,i)=>({i,name:i?"Nara":"Téo",x:512+i*65,y:440,
    hp:100,wait:0,route,point:0,rest:0,cut:0}));
  valeFoes=[[350,465],[725,440],[295,335],[810,324]].map(([x,y],id)=>{
    const life=65+12*p.lv;
    return {x,y,id,life,hp:life,home:{x,y},warn:0,wait:.4,flash:0,down:0};
  });
}
if(p.vale.zone===6)watchSpawn();
function watchMenu(){
  const b=p.watch;
  const rows=landmarks.slice(0,3).map((a,i)=>((b.marks&(1<<i))?"✓ ":"◇ ")+["↑ ","→ ","↙ "][i]+a.name);
  dialog("Vigília dos Pinheiros","Acenda as três pedras e volte à fogueira central. Os lobos atacam em dupla. Saia das marcas antes do salto.<br><br>"+
    rows.join("<br>")+"<br><br>Téo · Nv. "+scoutLevel(0)+"　Nara · Nv. "+scoutLevel(1)+
    "<br>"+(b.paid?"✓ Bênção da mata · +15 de vida máxima":"Recompensa · +15 de vida máxima"),
    [["Mapa das estradas",roadMap]]);
}
function watchNear(){return landmarks.findIndex(a=>dist(a,p)<61)}
function watchLabel(){
  const b=p.watch,i=[0,1,2,3].find(j=>!(b.marks&(1<<j))),a=landmarks[i];
  const angle=Math.atan2(a.y-p.y,a.x-p.x);
  const arrow=dist(p,a)<61?"◆":["→","↘","↓","↙","←","↖","↑","↗"][(8+Math.round(angle*4/Math.PI))%8];
  return "<small>VIGÍLIA DOS PINHEIROS</small>"+(b.paid?"Mata protegida ✓":a.name+" "+arrow);
}
function watchTalk(){
  const i=watchNear(),b=p.watch;
  if(i<0)return;
  if(i===3){
    if(b.marks===7&&!b.paid)return dialog("Vigília cumprida","As três pedras voltaram a brilhar. A floresta reconhece seus passos.",[["Receber bênção",()=>{
      if(b.paid||b.marks!==7)return;
      b.paid=true;p.hp=max();say("Vida máxima +15");
    }]]);
    return dialog("Fogueira da patrulha","Téo vigia o oeste e Nara, o leste. A cada três caçadas eles ficam mais fortes.",[["Descansar",()=>{advanceValeDay();p.hp=max()}],["Mapa da vigília",watchMenu]]);
  }
  const bit=1<<i;
  if(b.marks&bit)return say("Pedra já acesa");
  dialog(landmarks[i].name,["Atrás da queda d’água, uma estrela foi gravada na rocha.","Uma raposa de pedra guarda o último reflexo do sol.","Há marcas de garras nas pedras da velha torre."][i],
    [["Acender pedra",()=>{b.marks|=bit;say(b.marks===7?"Volte à fogueira":"Pedra acesa")} ]]);
}
function watchMove(o,a,speed,dt){
  const d=dist(o,a),k=Math.min(1,speed*dt/Math.max(1,d));
  o.walking=d>2;o.x+=(a.x-o.x)*k;o.y+=(a.y-o.y)*k;
}
function watchDamage(w,n,hunter){
  w.hp-=n;w.flash=.14;
  if(w.hp>0)return;
  w.hp=0;w.down=22;w.warn=0;
  if(hunter)p.watch.hunts[hunter.i]=Math.min(27,p.watch.hunts[hunter.i]+1);
  if(w.assist!=null&&t-w.assist<6){
    const xp=grantXP(8+2*p.lv,p.lv);
    say("Caçada • +"+xp+" XP");
  }
  save();
}
function watchHit(m,r){
  for(const w of valeFoes)if(w.hp>0&&dist(w,p)<r+6&&inArc(w,m)){
    w.assist=t;watchDamage(w,connectBlade(w,m),null);
  }
}
function watchStep(dt,dx,dy){
  p.x=clamp(p.x+dx,86,1014);p.y=clamp(p.y+dy,210,686);
  const i=watchNear();
  $("use").hidden=i<0;$("use").textContent=landmarks[i]?.name||"";
  if(held||keys[" "])attack(false);
  fx=fx.filter(f=>(f.life-=dt)>0);followCompanion(dt);
  for(const h of scouts){
    h.wait-=dt;h.cut-=dt;h.walking=false;
    if(h.rest>0){
      watchMove(h,landmarks[3],85,dt);
      if(dist(h,landmarks[3])<8){h.rest-=dt;if(h.rest<=0)h.hp=100}
      continue;
    }
    const prey=valeFoes.filter(w=>w.hp>0&&dist(w,h)<144).sort((a,b)=>dist(a,h)-dist(b,h))[0];
    if(!prey){
      const next=h.route[h.point],a={x:next[0],y:next[1]};
      watchMove(h,a,53,dt);
      if(dist(h,a)<5)h.point=(h.point+1)%h.route.length;
      continue;
    }
    if(dist(h,prey)>33)watchMove(h,prey,63,dt);
    else if(h.wait<=0){
      h.cut=.31;h.angle=Math.atan2(prey.y-h.y,prey.x-h.x);h.wait=.95;
      watchDamage(prey,Math.round(prey.life*(.2+.014*scoutLevel(h.i))),h);
    }
  }
  for(const w of valeFoes){
    w.walking=false;w.flash-=dt;w.wait-=dt;
    if(w.hp<=0){
      w.down-=dt;
      if(w.down<=0&&dist(w.home,p)>110)Object.assign(w,w.home,{hp:w.life,wait:1,assist:null});
      continue;
    }
    if(w.warn>0){
      w.warn-=dt;
      if(w.warn<=0){
        Object.assign(w,w.mark);w.wait=1.25;
        for(const a of [p,...scouts]){
          if(dist(a,w)>27||(a===p?dashTime>0:a.rest>0))continue;
          if(a===p){
            p.hp-=Math.max(3,Math.round(.12*max())-p.armor*3);
            if(p.hp<=0){p.hp=max();valeMove(6,550,445);say("Resgate da patrulha");save();return}
          }else if((a.hp-=13)<=25){a.hp=Math.max(0,a.hp);a.rest=4}
        }
      }
      continue;
    }
    const pack=valeFoes[w.id^2];
    const targets=[p,...scouts.filter(h=>h.rest<=0)].filter(a=>dist(a,w.home)<224);
    // O parceiro se abre para o lado oposto da presa antes de saltar.
    const target=w.id>=2&&pack.hp>0&&targets.includes(pack.prey)?pack.prey:
      targets.sort((a,b)=>dist(a,w)-dist(b,w))[0];
    w.prey=target;
    if(!target||dist(target,w)>(pack.hp>0&&dist(pack,target)<100?235:128)){
      watchMove(w,w.home,38,dt);continue;
    }
    w.faceX=target.x;
    if(w.wait<=0&&dist(w,target)<51){
      soundFX(8);w.warn=.68;w.mark={x:target.x,y:target.y};
    }else{
      const flank=w.id>=2&&pack.hp>0&&dist(w,target)>50;
      const a=Math.atan2(pack.y-target.y,pack.x-target.x)+Math.PI;
      const r=flank?46:0;
      watchMove(w,{x:target.x+r*Math.cos(a),y:target.y+r*Math.sin(a)},w.wait>0?13:58,dt);
    }
  }
}
