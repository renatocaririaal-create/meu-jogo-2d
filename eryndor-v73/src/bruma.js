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
  const damage=rivetBonus(m)+Math.round(power*disciplines[art][3]*(crit?1.65:1)*(hit?.counter?1.8:1))+foxCharge()+(m?0:trainArt(art))+(moonBolt?12:0)+(hit?.counter&&p.drill69===2?3:0)+(hit?.counter&&p.stagWon?8:0)+(hit?.counter&&p.vale.sun&&tuned(3)?12:0);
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
  if(z===5)a.push(["Sair da câmara",()=>leaveSky62]);

  if(b.spare)a.push(["Equipar reserva ("+((b.spare.power-(b.seal?.power||0))>=0?"+":"")+(b.spare.power-(b.seal?.power||0))+")",()=>{[b.seal,b.spare]=[b.spare,b.seal];return brumaMenu}]);
  a.push(["Guia de Bruma",guideBruma62]);
  dialog("Coroa de Bruma","<b>"+brumaRoute62()+"</b>"+
    (z===5?"<br>← Portão seguro · Sair da câmara":"<br>← Cedro · Guilda ↑ · Sol →")+
    "<br><br><b>As duas vigílias</b><br>"+relayHint()+
    "<br><br>"+orders[b.style]+" · "+(effects[b.style]||"Aprenda na Guilda")+
    "<br>Equipado · "+sealInfo(b.seal)+"<br>Reserva · "+sealInfo(b.spare)+
    (b.oath===1?"<br>Cedro protegido · regeneração":b.oath===2?"<br>Sol protegido · +5 de dano":"")+
    (b.oath?"<br>Duelo diário · "+(duelReady()?"Eco disponível":"durma na pousada para renovar"):""),a);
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
    if(ready)return "<small>AS DUAS VIGÍLIAS</small>"+ready.name+" · lampião "+(postNear()?"!":bearing62(ready.x,ready.y));
    return "<small>COROA DE BRUMA</small>"+fieldGoal62();
  }
  const title=valeFoes.length?(valeFoes[0].echo?"ECO DE VÉSPER":"VÉSPER"):
    p.star62===2?"LENTE MONTADA":!p.star62?"O CÉU PARTIDO":b.oath?"CASTELO":"JURAMENTO";
  return "<small>"+title+"</small>"+skyGoal62();
}
function brumaTarget(){
  if(p.vale.zone===4&&Math.abs(p.x-550)<31&&p.y<299)return "Entrar no castelo";
  if(p.vale.zone===5)return p.x<140?"Sair":nearStar62()?"Astrolábio":null;
  if(postNear())return postNear().name;
  if(dist(p,{x:550,y:291})<59)return "Guilda";
  if(dist(p,{x:550,y:705})<75)return "Câmara";
  if(dist(p,{x:184,y:395})<54||dist(p,{x:916,y:395})<54)return "Pousada";
}
function brumaTalk(){
  const action=brumaTarget(),b=p.bruma;
  if(p.vale.zone===4&&postNear())return relayTalk(postNear());
  if(action==="Entrar no castelo")return depart(10,550,502,"Castelo da Coroa");
  if(action==="Sair")return leaveSky62();
  if(action==="Astrolábio")return starTalk62();
  if(action==="Câmara")return enterSky62();
  if(action==="Pousada")return historia73(pousada73());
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
    if(e.i===2&&p.x<vesperGate62)continue;
    e.hp-=e.i===2?vesperDamage62(e,m):sentinelDamage(e,m);
    if(e.hp>0)continue;
    const flag=1<<e.i;
    const confirm=prepareWin67(e,b);
    if(e.echo&&duelReady()){
      // Fixe a base antes de uma possível subida de nível.
      const base=Number.isSafeInteger(p.lv)&&p.lv>0?70+8*p.lv:NaN;
      const extra=p.sinal73===2&&p.star62===2?Math.round(base/5):0;
      if(b.wins!==7||![1,2].includes(b.oath)||!Number.isSafeInteger(p.vale.days)||
         !Number.isSafeInteger(b.lastDuel)||b.lastDuel< -1||
         !Number.isSafeInteger(p.xp)||p.xp<0||
         !Number.isSafeInteger(p.xp+base+extra)){
        e.hp=1;e.wind=0;e.wait=1.6;
        say("Dados inválidos • duelo pendente");
        continue;
      }
      b.lastDuel=p.vale.days;
      const xp=grantXP(base+extra,p.lv);
      if(!confirm())continue;
      valeFoes=valeFoes.filter(o=>o!==e);
      say("Duelo vencido • +"+xp+" XP"+(extra?" ("+base+" base + "+extra+" do sinal)":""));
      continue;
    }
    if(b.wins&flag)continue;
    b.wins|=flag;
    const tier=e.pending67?.tier??(e.i===2?2:Math.random()<.3?1:0);
    const seal=e.pending67??={tier,power:4+tier*6+Math.floor(Math.random()*5)};
    // As faixas de poder não se cruzam. Uma cópia antiga não ocupa a reserva.
    if(b.spare&&b.spare.power===b.seal?.power)b.spare=null;
    let result;
    if(!b.seal){b.seal=seal;result="Equipado"}
    else if(b.seal.power===seal.power||b.spare?.power===seal.power)result="Repetido";
    else if(!b.spare||seal.power>b.spare.power){b.spare=seal;result="Reserva"}
    else result="Dispensado";
    const xp=grantXP(e.i===2?140:50,p.lv);
    if(!confirm())continue;
    valeFoes=valeFoes.filter(o=>o!==e);
    say(result+" • "+sealNames[tier]+" +"+seal.power+" • "+xp+" XP");
  }
}
function brumaStep(dt,dx,dy){
  const cave=p.vale.zone===5;
  if(cave)moveSky62(dx,dy);
  else{
    // Deslize pelas quinas. Recupera também posições antigas atrás das cercas.
    if(Math.abs(p.x-550)>274)p.y=Math.max(358,p.y);
    p.x=p.y<358?clamp(p.x+dx,276,824):clamp(p.x+dx,85,1015);
    p.y=clamp(p.y+dy,Math.abs(p.x-550)>274?358:280,704);
  }
  const action=brumaTarget();
  $("use").hidden=!action;$("use").textContent=action||"";
  if(held||keys[" "])attack(false);
  fx=fx.filter(f=>(f.life-=dt)>0);
  followCompanion(dt);
  for(const e of valeFoes){
    if(e.i===2)vesperStep62(e,dt);
    else sentinelStep(e,dt);
    if(p.hp<=0){p.hp=max();valeMove(4,550,330);say("A guilda resgatou você");save();return}
  }
}
