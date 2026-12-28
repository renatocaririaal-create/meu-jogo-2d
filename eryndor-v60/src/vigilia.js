let tusk=null;
p.watch={marks:0,paid:false,hunts:[0,0],...p.watch};
const landmarks=[
  {x:550,y:227,name:"Cascata"},
  {x:903,y:477,name:"Santuário"},
  {x:178,y:580,name:"Torre caída"},
  {x:489,y:425,name:"Fogueira"}
];
let scouts=[];
const scoutLevel=i=>[1,1,8,6,2,3][i%6]+Math.floor((p.watch.hunts[i]||0)/3)+Math.floor((p.company?.heroes?.[i]?.fieldXP||0)/100);
function watchSpawn(){
  tusk=null;
  scouts=p.company.heroes.filter(h=>h.zone===6);
  valeFoes=p.company.beasts.filter(w=>w.zone===6);
}
function watchMenu(){
  const b=p.watch;
  const rows=landmarks.slice(0,3).map((a,i)=>((b.marks&(1<<i))?"✓ ":"◇ ")+["↑ ","→ ","↙ "][i]+a.name);
  dialog("Vigília dos Pinheiros","Acenda as três pedras e volte à fogueira central. Os lobos atacam em dupla. Saia das marcas antes do salto.<br><br>"+
    postPanel59()+"<br><br>"+resinHint()+"<br><br>"+rows.join("<br>")+"<br><br>Téo · Nv. "+scoutLevel(0)+"　Nara · Nv. "+scoutLevel(1)+
    "<br>"+(b.paid?"✓ Bênção da mata · +15 de vida máxima":"Recompensa · +15 de vida máxima"),
    [["Mapa das estradas",roadMap]]);
}
function watchNear(){return landmarks.findIndex(a=>dist(a,p)<61)}
function watchLabel(){
  if(tusk)return "<small>GUARDIÃO DE RESINA</small>"+(["mira","corrida"].includes(tusk.phase)?"Saia da faixa!":tusk.phase==="rachou"?"Ataque a casca!":"Alinhe com o tronco");
  if(p.watch.resin===1)return "<small>PINHEIROS</small>Volte ao santuário";
  const b=p.watch,i=[0,1,2,3].find(j=>!(b.marks&(1<<j))),a=landmarks[i];
  const angle=Math.atan2(a.y-p.y,a.x-p.x);
  const arrow=dist(p,a)<61?"aqui":["leste","sudeste","sul","sudoeste","oeste","noroeste","norte","nordeste"][(8+Math.round(angle*4/Math.PI))%8];
  return "<small>VIGÍLIA DOS PINHEIROS</small>"+(b.paid?(resinWon()?"Mata protegida ✓":"Pegadas ao sul"):a.name+" · "+arrow);
}
function watchTalk(){
  const i=watchNear(),b=p.watch;
  if(resinNear())return resinTalk();
  if(i===1&&b.resin===1)return pineGift();
  if(i<0)return;
  if(i===3){
    if(b.marks===7&&!b.paid)return dialog("Vigília cumprida","As três pedras voltaram a brilhar. A floresta reconhece seus passos.",[["Receber bênção",()=>{
      if(b.paid||b.marks!==7)return;
      b.paid=true;p.hp=max();say("Vida máxima +15");
    }]]);
    return dialog("Fogueira da patrulha",(resinWon()?"Nara risca o javali da lista de caça. “Três pares de pegadas hoje. Ainda bem que você ouviu os pequenos.”":b.resin===1?"Nara examina a casca. “Vê essas ranhuras? Encaixa nas patas da raposa de pedra, lá no santuário.”":"Nara dobra a ordem de caça. “Ouvi leitões na trilha ao sul do santuário. Antes de atacar o pai, veja o que prende as presas dele.”"),[["Descansar",()=>{advanceValeDay();p.hp=max()}],["Mapa da vigília",watchMenu]]);
  }
  const bit=1<<i;
  if(b.marks&bit)return say("Pedra já acesa");
  dialog(landmarks[i].name,["Atrás da queda d’água, uma estrela foi gravada na rocha.","Uma raposa de pedra guarda o último reflexo do sol. Pegadas descem para a clareira ao sul.","Há marcas de garras nas pedras da velha torre."][i],
    [["Acender pedra",()=>{b.marks|=bit;say(b.marks===7?"Volte à fogueira":"Pedra acesa")} ]]);
}
function watchMove(o,a,speed,dt){
  const d=dist(o,a),k=Math.min(1,speed*dt/Math.max(1,d));
  o.walking=d>2;o.x+=(a.x-o.x)*k;o.y+=(a.y-o.y)*k;
}
function watchStep(dt,dx,dy){
  p.x=clamp(p.x+dx,86,1014);p.y=clamp(p.y+dy,210,686);
  const i=watchNear();
  $("use").hidden=i<0;$("use").textContent=landmarks[i]?.name||"";
  tuskStep(dt);
  if(resinNear()){$("use").hidden=false;$("use").textContent=p.watch.resin?"Ver clareira":"Pegadas partidas"}
  if(i===1&&p.watch.resin===1)$("use").textContent="Devolver casca";
  if(atBag59()){$("use").hidden=false;$("use").textContent="Bolsa postal"}
  if(held||keys[" "])attack(false);
  fx=fx.filter(f=>(f.life-=dt)>0);followCompanion(dt);
  stirDen59();
  companyStep(dt);
}
