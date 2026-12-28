// Uma sequência conta golpes conectados, inclusive quando o pulso atinge vários alvos.
p.bruma={lastDuel:-1,style:0,wins:0,oath:0,seal:null,spare:null,...p.bruma};
const sealBonus=()=>(p.bruma?.seal?.power||0)+(p.bruma?.oath===2?5:0);
let strike=null,chain=0,hitTime=-10;
function strikeDamage(m){
  if(strike)return strike.damage;
  chain=t-hitTime<=1.12?chain%3+1:1;
  hitTime=t;
  const style=p.bruma.style;
  const crit=chain===3||Math.random()<(style===1?.23:.06);
  let power=m?spellDamage():dmg();
  if(m&&style===4)power*=1.4;
  const hit=m?null:landingShot||swing;
  const art=hit?.art||0;
  if(art===3)power=.54*spellDamage()+.46*dmg();
  const moonBolt=m&&p.party&&p.tactic===1&&aid<=0;
  if(moonBolt)aid=5;
  const damage=rivetBonus(m)+Math.round(power*disciplines[art][3]*(crit?1.65:1)*(hit?.counter?1.8:1))+foxCharge()+(m?0:trainArt(art))+(moonBolt?12:0)+(hit?.counter&&p.stagWon?8:0)+(hit?.counter&&p.vale.sun&&tuned(3)?12:0);
  if(style===2&&m || style===3&&chain===3)
    p.hp=Math.min(max(),p.hp+Math.ceil(max()*(style===2?.07:.12)));
  strike={damage,crit,moonBolt};
  return damage;
}
function strikeHUD(){
  if(!strike||!chain||t-hitTime>.73||paused())return;
  g.save();
  tag(vw/2,vh*.44-14*(t-hitTime),(strike.crit?"CRÍTICO ":"")+(strike.shown??strike.damage)+"  ◆  "+chain+"/3",strike.crit?"#ffe082":cream);
  g.restore();
}
const orders=["Sem escola","Assassino","Necromante","Paladino","Invocador"];
const effects=["","23% de crítico","Pulso cura 7% da vida","3º golpe cura 12%","Pulso causa +40%"];
function school(){
  dialog("Guilda da Coroa","Escolha uma técnica. Você pode trocar na guilda sem perder a classe de Elden.",
    orders.slice(1).map((name,i)=>[name+" · "+effects[i+1],()=>{p.bruma.style=i+1;say(name+" • "+effects[i+1])}]));
}
const sealNames=["Quartzo da névoa","Safira do poente","Coração de Vésper"];
function sealInfo(s){
  if(!s)return "Nenhum";
  const color=["#9fffea","#e2aaff","#ffc652"][s.tier];
  return '<svg width="22" height="23" viewBox="0 0 24 24" style="vertical-align:middle"><path fill="'+color+'" stroke="#fff7da" d="'+["M12 2L21 12L12 22L3 12Z","M12 1L21 7V17L12 23L3 17V7Z","M2 4L8 10L12 2L16 10L22 4L19 20H5Z"][s.tier]+'"/><path fill="#443768" d="M12 8L16 13L12 18L8 13Z"/></svg> '+sealNames[s.tier]+" · "+["Raro","Épico","Lendário"][s.tier]+" +"+s.power;
}
function brumaMenu(){
  const b=p.bruma,z=p.vale.zone,a=[];
  a.push(["Mapa das estradas",roadMap]);
  if(z===5)a.push(["Sair da câmara",()=>valeMove(4,550,645)]);

  if(b.spare)a.push(["Equipar reserva ("+((b.spare.power-(b.seal?.power||0))>=0?"+":"")+(b.spare.power-(b.seal?.power||0))+")",()=>{[b.seal,b.spare]=[b.spare,b.seal];return brumaMenu}]);
  dialog("Coroa de Bruma","↑ Guilda no castelo · ← Vila do Cedro · Vila do Sol →<br>Vença as duas sentinelas em qualquer ordem. A câmara fica ao sul do castelo ↓<br><br>"+
    relayHint()+"<br><br>Golpes em até 1,12 s formam um combo. O terceiro é crítico. Desvie das áreas vermelhas.<br>"+orders[b.style]+" · "+(effects[b.style]||"Aprenda na guilda")+
    "<br><br>Selos de ataque e magia<br>Equipado · "+sealInfo(b.seal)+"<br>Reserva · "+sealInfo(b.spare)+
    (b.oath?"<br>Duelo diário na câmara · durma na pousada para renovar.":"")+(b.oath===1?"Cedro protegido · cura em toda a jornada":b.oath===2?"Sol protegido · +5 de dano em toda a jornada":"") ,a);
}
const duelReady=()=>p.bruma.oath && p.bruma.lastDuel<p.vale.days;
function spawnBruma(){
  const z=p.vale.zone;
  valeFoes=[];
  for(const [i,x,y,id,name] of [[0,238,492,0,"Asa de cinza"],[1,862,492,2,"Ferrão real"],[2,690,340,3,"Vésper"]]){
    const echo=i===2&&duelReady();
    if((z===5)!==(i===2)||(!echo&&(p.bruma.wins&(1<<i))))continue;
    const hp=(i===2?290:88)+p.lv*(i===2?45:14);
    valeFoes.push({i,x,y,id,echo,name:echo?"Eco de Vésper":name,home:{x,y},hp,max:hp,wait:.5,wind:0,phase:0});
  }
}
if([4,5].includes(p.vale.zone))spawnBruma();
function brumaLabel(){
  const b=p.bruma;
  if(p.vale.zone===4){
    const ready=posts.find(a=>(b.wins&a.bit)&&!(b.lights&a.bit)&&dist(a,p)<172);
    if(ready)return "<small>AS DUAS VIGÍLIAS</small>"+ready.name+" · lampião "+(ready.x>p.x?"→":"←");
  }
  return "<small>COROA DE BRUMA</small>"+(p.vale.zone===5?(duelReady()?"Eco de Vésper →":b.wins===7?"← Saída":"Vésper →"):
    b.wins===7?(b.oath?(duelReady()?"Duelo ao sul ↓":"Bruma em paz ✓"):"Guilda ↑ · escolha"):
    b.wins===3?"Câmara ao sul ↓":!b.style&&dist(p,{x:550,y:300})<90?"Guilda ↑ · técnica":
    b.wins===1?"Ferrão a leste →":b.wins===2?"← Asa a oeste":"← Sentinelas →");
}
function brumaTarget(){
  if(p.vale.zone===4&&Math.abs(p.x-550)<31&&p.y<299)return "Entrar no castelo";
  if(p.vale.zone===5)return p.x<140?"Sair":null;
  if(postNear())return postNear().name;
  if(dist(p,{x:550,y:291})<59)return "Guilda";
  if(dist(p,{x:550,y:705})<75)return "Câmara";
  if(dist(p,{x:184,y:395})<54||dist(p,{x:916,y:395})<54)return "Pousada";
}
function brumaTalk(){
  const action=brumaTarget(),b=p.bruma;
  if(p.vale.zone===4&&postNear())return relayTalk(postNear());
  if(action==="Entrar no castelo")return depart(10,550,502,"Castelo da Coroa");
  if(action==="Sair")return valeMove(4,550,645);
  if(action==="Câmara"){
    if(b.wins<3)return say("Vença as duas sentinelas");
    return valeMove(5,96);
  }
  if(action==="Pousada")return dialog("Pousada","Descansar até amanhã?",[["Amanhecer",()=>{advanceValeDay();p.hp=max()}]]);
  if(action!=="Guilda")return;
  if(b.wins!==7||b.oath)return school();
  dialog("Um só farol","A luz de Vésper protege uma vila. Escolha permanente em Bruma.",[
    ["Cedro · regenerar vida",()=>{b.oath=1;say("Cedro protegido • Duelo ao sul")}],["Sol · +5 de dano",()=>{b.oath=2;say("Sol protegido • Duelo ao sul")}]]);
}
function brumaHit(m,r){
  const b=p.bruma;
  for(const e of [...valeFoes]){
    if(dist(e,p)>r+6)continue;
    if(!inArc(e,m))continue;
    e.hp-=e.i===2?connectBlade(e,m):sentinelDamage(e,m);
    if(e.hp>0)continue;
    const flag=1<<e.i;
    if(e.echo&&duelReady()){
      b.lastDuel=p.vale.days;
      valeFoes=valeFoes.filter(o=>o!==e);
      const xp=grantXP(70+8*p.lv,p.lv);
      say("Duelo vencido • +"+xp+" XP");
      save();continue;
    }
    if(b.wins&flag)continue;
    b.wins|=flag;
    valeFoes=valeFoes.filter(o=>o!==e);
    const tier=e.i===2?2:Math.random()<.3?1:0;
    const seal={tier,power:4+tier*6+Math.floor(Math.random()*5)};
    if(!b.seal)b.seal=seal;
    else if(!b.spare||seal.power>b.spare.power)b.spare=seal;
    const xp=grantXP(e.i===2?140:50,p.lv);
    say(sealNames[tier]+" +"+seal.power+" • "+xp+" XP");
    save();
  }
}
function brumaStep(dt,dx,dy){
  const cave=p.vale.zone===5;
  p.x=clamp(p.x+dx,cave?60:85,cave?850:1015);
  p.y=clamp(p.y+dy,cave?253:280,cave?435:704);
  if(!cave&&p.y<358&&Math.abs(p.x-550)>274&&Math.abs(p.x-550)<460)p.y=358;
  const action=brumaTarget();
  $("use").hidden=!action;$("use").textContent=action||"";
  if(held||keys[" "])attack(false);
  fx=fx.filter(f=>(f.life-=dt)>0);
  followCompanion(dt);
  for(const e of valeFoes){
    if(e.i!==2){
      sentinelStep(e,dt);
      if(p.hp<=0){p.hp=max();valeMove(4,550,330);say("A guilda resgatou você");save();return}
      continue;
    }
    const d=dist(p,e),boss=e.i===2;
    e.wait-=dt;
    if(e.wind>0){
      e.wind-=dt;
      if(e.wind<=0){
        if(dashTime<=0&&(e.line?Math.abs(p.y-e.ty)<28:dist(p,{x:e.tx,y:e.ty})<e.radius)){
          p.hp-=incoming(Math.max(4,Math.round(max()*[.13,.19,.28][e.i])-3*p.armor));
          if(p.hp<=0){
            p.hp=max();valeMove(4,550,330);say("A guilda resgatou você");save();return;
          }
        }
        e.wait=boss?.48:.78;
      }
      continue;
    }
    const active=boss||dist(e.home,p)<165;
    if(active&&d<[34,103,145][e.i]&&e.wait<=0){
      e.tx=p.x;e.ty=p.y;e.wind=boss?.82:.55;e.radius=[27,40,55][e.i];
      e.line=boss&&++e.phase%2===1;
    }else if(!active||d>30){
      const a=active?p:e.home,k=Math.min(1,dt*(boss?61:45)/Math.max(1,dist(e,a)));
      e.x+=(a.x-e.x)*k;e.y+=(a.y-e.y)*k;
    }
  }
}
