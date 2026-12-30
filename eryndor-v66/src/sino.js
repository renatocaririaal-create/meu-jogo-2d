// Capítulo I • O Sino Partido
function stormView(frame){
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const towers=repeat(19,i=>{
    const h=20+(i*43)%58+Math.max(0,65-Math.abs(i-9)*14);
    return '<g transform="translate('+i*34+' '+(294-h)+')"><path d="M0 140V0L-4 0L15 -'+(h*.38)+'L34 0H30V140Z" fill="#15253f"/><path d="M6 9v7m9 -7v7m8 13v6" stroke="#f7bd72" stroke-width="3"/></g>';
  });
  const rain=repeat(95,i=>'<path d="M'+(i*173%740)+' '+(i*101%420-85)+'l-6 16"/>');
  return `<svg aria-hidden="true" viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice">
  <defs>
  <linearGradient id="storm" x2="0" y2="1"><stop stop-color="#09142e"/><stop offset=".49" stop-color="#485e97"/><stop offset=".78" stop-color="#eda078"/><stop offset="1" stop-color="#241d38"/></linearGradient>
  <linearGradient id="bell"><stop stop-color="#412636"/><stop offset=".12" stop-color="#c17b47"/><stop offset=".3" stop-color="#ffde8b"/><stop offset=".52" stop-color="#a36136"/><stop offset=".85" stop-color="#422639"/><stop offset="1" stop-color="#e59658"/></linearGradient>
  <radialGradient id="lune"><stop stop-color="#cfffff"/><stop offset="1" stop-color="#89eaff" stop-opacity="0"/></radialGradient></defs>
  <rect width="640" height="320" fill="url(#storm)"/>
  <circle cx="396" cy="115" r="138" fill="url(#lune)"/><circle cx="396" cy="115" r="58" fill="#ffefce"/>
  <path d="M0 205L143 100L209 198L254 162L340 217L474 125L506 158L640 74V320H0Z" fill="#383e65"/>
  <path class="rift" d="M290 -5L358 70L327 64L393 145L366 127L413 212L339 118L364 133L297 46L331 54Z" fill="#ceffff"/>
  ${towers}
  <path d="M0 222L132 256L255 286L456 252L640 203V320H0Z" fill="#0a1428"/>
  ${repeat(30,i=>'<path transform="translate('+i*23+' '+(245-Math.abs(i-14)*3+i*17%37)+')" d="M0 55L17 -28L31 55Z" fill="#0a1428"/>')}
  <path d="M0 0H640V320H556V129Q551 16 320 14Q89 16 84 129V320H0Z" fill="#07101f"/>
  <g class="sway" transform="translate(259 0)">
  <path d="M0 0V70" stroke="#201527" stroke-width="11"/><circle cy="68" r="14" fill="none" stroke="#ffcf79" stroke-width="6"/>
  <path d="M-84 210C-39 182 -83 79 0 78C83 79 39 182 84 210Z" fill="url(#bell)" stroke="#ffcf79" stroke-width="3"/>
  <ellipse cy="210" rx="85" ry="14" fill="#241420" stroke="#edb967" stroke-width="5"/>
  <path d="M-55 138Q0 121 55 138M-65 186Q0 167 65 186M0 76L17 106L-9 136L6 153L-17 198" stroke="#ffebb0" fill="none" stroke-width="3"/>
  ${frame===0?'<path d="M0 207v22" stroke="#bd8154" stroke-width="8"/><circle cy="232" r="12" fill="url(#bell)"/>':'<path d="M0 225L12 244L0 277L-12 244Z" fill="#9ffbff"/><circle cy="248" r="59" fill="url(#lune)"/>'}
  </g><g class="rainfall" stroke="#cffaff" opacity=".5">${rain}</g></svg>`;
}
function prologue(i=0){
  const lines=[
    ["O Sino Partido","Na noite em que você caiu do céu, todas as portas de Elden se abriram. Menos uma. Do lado de dentro do sino, alguém batia para sair.","Escutar"],
    ["A milésima voz","“Mais um? Quantos ainda precisam morrer?”<br>“Silêncio. Este consegue nos ouvir.”<br>“Então esconda o nome dele dos deuses.”","Abrir os olhos"],
    ["Luna","“Ei… consegue me ouvir?” A garota afasta a lama do seu pulso. “Essa marca… Meu irmão tinha uma igual. Faz cinco anos que ele sumiu.”<br><br>“A Mira está na praça, logo ao norte. Vou esperar você na ponte.”","Entrar em Elden"]
  ];
  const [title,line,next]=lines[i];
  const finish=()=>{p.prologue=true};
  dialog(title,line,[[next,i<2?()=>prologue(i+1):finish]],finish);
  const el=$("card");
  el.className="opening";
  el.querySelector("small").textContent="ERYNDOR   /   CAPÍTULO I     •     0"+(i+1)+"  /  03";
  el.insertAdjacentHTML("afterbegin",stormView(i));
  el.lastElementChild.textContent=i===2?"Fechar":"Pular abertura";
}
function chronicle(){
  const vow=p.vow==="luna"?"Luna guarda seu segredo. A marca concede 15 de vida máxima.":p.vow==="mira"?"Mira registrou seu nome. O pulso arcano recarrega 0,4 s mais rápido.":"Seu nome ainda não foi registrado.";
  dialog("I · O Sino Partido", (p.q<4?quest():"O sino voltou a tocar. "+vow)+
   "<br><br>Fita 999 · "+ribbonHint()+
   (p.echo?"<br><br>Nós da correnteza · "+knotHint63():"")+
   "<br><br>A Nona Janela · "+windowHint()+
   "<br><br>Olho da Mata · "+springHint()+
   "<br><br>Sino do Regresso · "+chimeHint()+
   "<br><br>Orvalho · "+dewBeds.filter(ripeHerb).length+"/2 disponíveis. Procure flores douradas ao sul e azuis ao norte. Cada planta rende uma poção por dia."+
   "<br><br>Raízes Gêmeas · "+rootHint()+
   "<br><br>"+(p.echo?"Sob a ponte, a voz do irmão de Luna respondeu. O registro 999 leva à Mina dos Ecos.":"Pista opcional · Ouça o eco no meio da ponte de Elden.")+
   (p.q===4?"<br><br>Há 1.200 anos, quatro dos sete reinos caíram na guerra dos doze deuses. A Igreja de Aureth conta que os invocados voltam para casa. Por que seus nomes continuam no sino?":""),
   [...(p.q===4&&!p.vow?[["Decidir o destino do nome",oathScene]]:[]),["Rever abertura",()=>prologue()]],bag);
}
function atEcho(){return !p.echo && Math.abs(p.x-625)<38 && Math.abs(p.y-344)<27}
function hearEcho(){
  dialog("Duas batidas", "Você bate uma vez na madeira. A correnteza para.<br><br>“Luna? Sou eu. Risquei o meu número na entrada da mina. Se a Igreja perguntar, diga que eu voltei pra casa.”<br><br>Uma fita molhada emerge entre as tábuas. Nela, o número 999. A costura tem dois nós diferentes."+(!p.party?"<br><br>Mostre a fita a Luna.":p.q<3?"<br><br>Após vencer o guardião, volte à ponte com Luna.":"<br><br>Examine os nós aqui com Luna."),[["Guardar a fita",()=>{p.echo=true;say("Pista registrada nas Crônicas de Elden")}]]);
}
function oathScene(){
  if(p.vow||p.q!==4)return;
  const choose=who=>()=>{
    if(p.vow||p.q!==4)return;
    p.vow=who;
    if(who==="luna")p.hp=Math.min(max(),p.hp+15);
    return ()=>dialog("II · A Marca do Invocado",who==="luna"?"Luna raspa seu nome com a ponta da faca. A marca aquece. “Amanhã, se perguntarem, você nasceu aqui.”<br><br>+15 de vida máxima.":"Mira sela o registro. “A Igreja vai saber que você está aqui. E eu vou poder abrir os arquivos.” A tinta corre até seu pulso.<br><br>Recarga do pulso arcano reduzida em 0,4 s.",[["Continuar",()=>say("Fale com Mira sobre a mina")]]);
  };
  dialog("O último nome",(p.echo?"Luna encosta a fita no registro 999. As letras formam o nome de seu irmão.":"Luna reconhece a letra do irmão na penúltima linha.")+
    "<br><br>“Deixe que eu apague seu nome”, ela pede. Mira segura o livro. “Sem registro, a Igreja nunca vai abrir os arquivos pra gente.”<br><br>Luna · +15 de vida máxima<br>Mira · −0,4 s de recarga do pulso<br>Escolha permanente nesta partida.",[["Confiar em Luna",choose("luna")],["Confiar em Mira",choose("mira")]]);
}
// O primeiro golpe abaixo de meia vida desperta a onda. O núcleo é seguro.
function bellPulse(e,dt,d){
  if(e.hp>e.life/2||e.warn>0||e.landing>0||d>155){e.chime=0;return false}
  if(!e.chime){
    if(t<(e.nextBell||0))return false;
    e.chime=2;
    say("Sino! Entre no círculo azul ou esquive.");
  }
  e.chime=Math.max(0,e.chime-dt);
  if(!e.chime){
    e.nextBell=t+6;
    e.cd=.65;
    if(d>=34&&d<=106){
      p.hp-=incoming(22);
      if(p.hp<=0){
        p.x=320;p.y=355;p.hp=max();ally={x:300,y:355};
        say("Mira resgatou você");save();
      }
    }
  }
  return true;
}
function drawPulse(e){
  if(!e.chime)return;
  g.save();
  const ring=(r,w,c)=>{
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(e.x,e.y,r,0,Math.PI*2);g.stroke();
  };
  ring(70,72,"#bd183b69");ring(106,2,"#ffe6af");
  ring(34,3,"#61ffff");ring(34+36*e.chime,2,"#fff8e4");
  g.restore();
}
function bellLights(X,Y){
  g.save();
  for(const [x,y] of [[320,306],[625,316],[1090,349]]){
    if(x<X-90||x>X+vw+90||y<Y-85||y>Y+vh+100)continue;
    const gold=x===320?p.vow==="mira":x===625?p.echo:p.q===4;
    for(let j=0;j<13;j++){
      const a=t*(.55+j%4*.11)+j*2.4;
      const u=x+Math.sin(a)*(20+j*4),v=y-18+Math.cos(a*1.7)*26;
      g.globalAlpha=.55+.4*Math.sin(3*a);
      glow(u,v,6,gold?"#ffbb34":"#5cfaff");ellipse(u,v,1,.85,"#fffbd1");
    }
  }
  g.globalAlpha=1;
  // A pista fica acima do corrimão e da cabeça de quem atravessa.
  const knot=knotReady63()&&ribbonTarget()?.x!==625;
  if(knot){
    g.translate(625,275+Math.sin(t*2)*2);
    glow(0,0,17,"#ffcb49b0");
    shape("M0 2C-17 -17 -17 16 0 0C17 -16 17 17 0 -2L6 10L3 10L0 4L-3 10L-6 10Z","#ffce70",ink,1.5);
    ellipse(0,0,3,3,"#ffea99");
    tag(0,-13,"Nó de Luna","#fff2bc");
  }else if(!p.echo&&X+vw>565&&X<670){
    g.translate(625,275+Math.sin(t*2)*3);
    glow(0,0,22,"#59ffffc0");
    shape("M0 -13L7 0L0 12L-7 0Z","#204467","#bfffff",1.6);
    shape("M0 -7L3 0L0 7L-3 0Z","#acfaff");
    tag(0,-18,"Eco",cream);
  }
  g.restore();
}
