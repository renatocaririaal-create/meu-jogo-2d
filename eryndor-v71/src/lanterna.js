// Cada depoimento exige uma visita. A escolha e o dia pertencem à partida.
if(!p.lamp||![0,1,2,3].includes(p.lamp.heard)||!["","ivo","yara"].includes(p.lamp.choice))
  p.lamp={heard:0,choice:"",day:-1,care:-1,used:false,thanks:false};
const exposureBonus=()=>p.lamp.choice==="yara"?8:5;

function lampMemory(id){
  const m=p.lamp,ivo=id==="ivo",later=p.vale.days>m.day;
  if(!m.choice)return "";
  if(m.choice===id){
    if(!m.used)return ivo?"Ivo enche dois cantis. “Um pra ida. Outro pra volta. Não me troca a ordem.”":
      "Yara fecha a mão como se abafasse a chama. “Espera o salto. Quando o cristal abrir, aí sim.”";
    if(later)return ivo?"“Lembra quando deixamos a luz aqui? Agora tem gente que volta da mata só pra encher o cantil do próximo.”":
      "“Ainda conto o tempo daquele golpe. Um, dois… flanco. Já ensinei à primeira turma.”";
    return ivo?"“Bebeu da água, foi?” Ele vira o cantil vazio e finalmente solta a alça.":
      "“Vi o clarão na fratura. Belo golpe.” Yara erra o nó da capa duas vezes.";
  }
  if(m.thanks)return ivo?"Ivo ergue o cantil. “Hoje eu contei as voltas também.”":
    "“Recuar também se treina.” Yara aponta para a luz na ponte.";
  if(!m.used)return ivo?"“Deixou a luz com ela. Certo.” Ivo risca um nome na lista. É o dele.":
    "“Então a luz fica com Ivo.” Yara dobra o mapa sem te mostrar o verso.";
  return ivo?"“Vi o sinal dela. E eu aqui, contando os que iam faltar.”":
    "“Vi você voltar à luz da ponte. Meu irmão costumava parar no mesmo lugar.”";
}

function lanternTalk(id){
  const m=p.lamp,ivo=id==="ivo",bit=ivo?1:2;
  const bridgeStory=ivo&&p.caveQuest===3;
  const title=bridgeStory?"Ivo • Vigia da ponte":(ivo?"Ivo":"Yara")+" • A última lanterna";
  const chimeMemory=ivo&&p.chime===2?"Ivo risca o seis no cantil e grava um sete por cima. “Ouvi a sua resposta. Amanhã eu atravesso primeiro.”<br><br>":"";
  const sign=!bridgeStory?"":p.hammer===1?
    "Ivo solta a alça do cantil. “Esse cabo… ainda tem a marca do meu polegar?”":
    p.hammer===2?"Ivo bate três vezes no vidro. “Firme. Amanhã já passa a carroça.”":
    "Ivo aperta um rebite com o polegar. “Na mina ainda bate ferro. E a forja está fria.”";
  const memory=(ivo&&!sign&&!chimeMemory?ivoDuty63():"")+(sign?sign+"<br><br>":"")+chimeMemory;
  const opts=[];
  if(ivo&&ivoKnot63())opts.push(["O nó da Luna",()=>()=>dialog(title,ivoKnot63(),[],()=>lanternTalk("ivo"))]);
  if(bridgeStory)opts.push(["Martelo de Ivo",()=>hammerTalk]);
  if(m.choice){
    if(m.choice!==id&&m.used&&!m.thanks)opts.push(["Contar como a luz ajudou",()=>{
      if(p.lamp.thanks)return;
      p.lamp.thanks=true;
      return ()=>dialog(title,ivo?
        "Ivo tira a lista do bolso. “Viu? Eu só contei quem saiu. Esqueci de contar quem voltou.” Ele escreve seu nome na coluna da direita.":
        "“Foi a primeira vez que eu vi meu irmão chorar. Na volta, com a lanterna já à vista.” Ela abre o mapa no colo e escreve <i>rota de recuo</i>.");
    }]);
    const effect=m.choice==="ivo"?(m.care===p.vale.days?"Cantil vazio. Ivo repõe amanhã.":"Na ponte, até 20 de vida uma vez por dia."):
      "Contra Saltador e Flanqueador expostos, a arma causa +8 em vez de +5.";
    return dialog(title,memory+lampMemory(id)+"<br><br>"+effect,opts);
  }
  const line=ivo&&chimeMemory?"“Vou precisar de luz pra ensinar a turma. Se a lanterna ficar aqui, garanto água pra quem volta. Se for com Yara, manda ela ensinar aquele golpe aos pequenos.”":ivo?
    "Ivo bate duas vezes no vidro. A cada batida, olha por baixo da ponte.<br><br>“Sete saíram. Seis voltaram. Ah, o sétimo sou eu.”<br><br>“Quero a luz aqui. Deixo água pra quem volta e amanhã ensino os pequenos a atravessar. Só… não me peça pra olhar lá embaixo quando baterem de volta.”":
    "Yara aperta o nó da capa até os dedos perderem a cor.<br><br>“Luz baixa. Flanco livre. A lanterna mostra a rachadura na crista depois do salto. Amanhã ensino os recrutas a acertar ali.”<br><br>“Meu irmão diz que é só recuar. Eu dei essa ordem uma vez. Ele não me ouviu.”";
  if(!(m.heard&bit))opts.push([ivo?"Anotar a contagem":"Examinar o mapa",()=>{
    p.lamp.heard|=bit;
    return ()=>lanternTalk(id);
  }]);
  let hint=m.heard&bit?(ivo?"Ouça Yara a sudeste da praça. Escolha A última lanterna.":"Ouça Ivo na entrada oeste da ponte."):"Só restou óleo para uma lanterna. Ouça os dois antes de decidir.";
  if(m.heard===3){
    hint="Escolha permanente. Ivo oferece até 20 de vida na ponte por dia. Com Yara, o bônus de arma contra saltadores expostos sobe de +5 para +8.";
    for(const who of ["ivo","yara"])opts.push([who==="ivo"?"Iluminar a ponte":"Iluminar a caçada",()=>{
      if(p.lamp.choice||p.lamp.heard!==3)return;
      p.lamp.choice=who;p.lamp.day=p.vale.days;
      return ()=>lanternTalk(id);
    }]);
  }
  dialog(title,memory+line+"<br><br>"+hint,opts);
}

function bridgeCare(){
  const m=p.lamp;
  if(m.choice!=="ivo"||m.care===p.vale.days||p.hp>=max()||Math.abs(p.x-625)>30||Math.abs(p.y-345)>32)return;
  const hp=p.hp,prev=m.care,used=m.used;
  p.hp=Math.min(max(),hp+20);m.care=p.vale.days;m.used=true;
  if(!save()){p.hp=hp;m.care=prev;m.used=used;return}
  say("Cantil de Ivo • +"+(p.hp-hp)+" de vida");
}

function handLamp(x,y,lit){
  g.save();g.translate(x,y);
  if(lit)glow(0,0,23+Math.sin(6*t)*2,"#ffbd4399");
  shape("M-3 -5Q0 -12 3 -5M-5 -4L0 -7L5 -4L4 5H-4Z","#734124","#352039",1.2);
  box(-3,-3,6,7,lit?"#ffc052":"#537791");
  if(lit)ellipse(0,1,1.7,2.6,"#fffbc2");
  g.restore();
}
function watchGesture(a){
  const m=p.lamp,ivo=a.id==="ivo",u=t%3;
  if(ivo){
    const beats=p.caveQuest===3&&p.hammer===2?3:2;
    const tap=u<beats*.3?Math.sin(u*Math.PI/.3)**2:0;
    handLamp(a.x+13,a.y-13,!m.choice);
    ellipse(a.x+5+4*tap,a.y-14,3,2.4,"#ffce9a");
  }else{
    const pull=Math.max(0,Math.sin(t*2))*4;
    g.save();g.translate(a.x-7,a.y-18);
    shape("M0 0L-9 6L-5 6L-9 11L1 6Z","#e25046","#552748",1);
    ellipse(-pull,2+pull,3,2.6,"#ffce9a");g.restore();
  }
  if(ivo&&p.caveQuest===3&&p.hammer===1)tag(a.x,a.y-58,"!","#ffcb64");
  else if(!m.choice&&(m.heard===3||!(m.heard&(ivo?1:2))))tag(a.x,a.y-58,"◆","#ffcb64");
}
function drawWatchLights(){
  if(!p.lamp.choice)return;
  const x=p.lamp.choice==="ivo"?650:797,y=x===650?322:316;
  ellipse(x,y,10,3,"#13293966");
  box(x-2,y-31,4,31,"#633c28");box(x-2,y-32,14,3,"#a26d36");
  handLamp(x+10+Math.sin(t*2),y-22,true);
}
