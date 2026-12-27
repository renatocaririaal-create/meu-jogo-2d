// As transições só começam ao caminhar para fora da região. O save nunca guarda meia travessia.
let crossing=null,landed=false;
function routeChart(){
  const z=p.vale.zone;
  const [x,y]=z===10?[267,137]:z>=8?[150,163]:p.harbor?[33,77]:z===7?[150+(p.x-550)*.24,32+(p.y-100)*.214]:
    z===6?[33,137]:z===4||z===5?[267,137]:z?[267,77]:[150,28];
  return `<svg viewBox="0 0 300 192" width="100%" style="margin-top:10px;background:#102631;border-radius:12px" role="img" aria-label="Duas encruzilhadas ao sul de Elden. Sua posição aparece em dourado.">
  <g stroke="#638d69" stroke-width="9" fill="none" stroke-linecap="round"><path d="M150 28V163 M33 77H267 M33 137H267"/></g>
  <path d="M150 28V163 M33 77H267 M33 137H267" fill="none" stroke="#ffe0a0" stroke-width="2" stroke-dasharray="4 4"/>
  <g fill="#ffedce" text-anchor="middle" font-size="12" font-weight="bold"><text x="150" y="16">Elden</text><text x="43" y="61">Cais</text><text x="260" y="61">Aster</text><text x="43" y="121">Pinheiros</text><text x="260" y="121">Bruma</text><text x="150" y="184">Serra</text></g>
  <path d="M92 77Q74 107 92 137M209 77Q232 107 209 137" stroke="#eed39a" fill="none" stroke-width="3"/><g fill="#fff1cf" font-size="11"><text x="34" y="101">Moinho</text><text x="227" y="101">Mirante</text></g><circle cx="${x}" cy="${y}" r="7" fill="#ffc14a" stroke="#fff4d5" stroke-width="2"/></svg>`;
}
function roadMap(){
  const z=p.vale.zone;
  const here=p.channel===3&&(p.coast||p.harbor)?(p.harbor?"Âmbar · píer de Lúmen entre a botica e a hospedaria":"Lúmen · barca de Âmbar a meio caminho do farol"):p.harbor?"Âmbar · siga à esquerda até a barca":p.inCave?"Mina · saia pela esquerda":p.coast?"Lúmen · volte a leste":room?"Saia pela porta do prédio":
    ["Elden · desça pela estrada da praça","Aster · volte pela esquerda","Cripta · saia pela esquerda","Templo · saia pela esquerda","Bruma · siga para oeste pela Vila do Cedro","Câmara · saia pela esquerda","Pinheiros · siga a leste pelo santuário","Estradas · siga as placas"][z]||"Serra · siga ao norte para voltar";
  dialog("Mapa das estradas","<strong>"+here+"</strong>"+routeChart()+"<br>Da praça de Elden, caminhe para o sul entre a pousada e a botica. Continue andando para atravessar as divisas.<br><br><strong>Primeira placa</strong><br>← Cais de Âmbar　 ·　 Vale de Aster →<br>Para a Feira da Lua, continue a leste em Aster.<br><br><strong>Segunda placa, mais ao sul</strong><br>← Pinheiros　 ·　 Coroa de Bruma →<br><br>Entre as duas estradas, o moinho liga o cais a Pinheiros e o mirante liga Aster a Bruma.<br><br>Continue ao sul para a Serra das Cinzas. Para voltar a Elden, siga ao norte entre as placas.",[]);
}
function depart(zone,x,y,name,sea=false){
  crossing={zone,x,y,name,sea,age:0,duration:sea?3.6:.64};
  $("use").hidden=true;held=false;projectile=null;guardStart=counterEnd=-10;dashTime=0;fx=[];chain=0;swing=null;sparks=[];
  return true;
}
function advanceTravel(dt){
  if(!crossing)return false;
  const c=crossing;c.age+=dt;
  if(!c.arrived&&c.age>=c.duration*.5){
    c.arrived=true;
    const input=[keys,v,$("knob").style.transform];
    if(c.direct){
      const old={coast:p.coast,harbor:p.harbor,x:p.x,y:p.y};
      const port=c.direct==="porto";
      p.coast=!port;p.harbor=port;p.x=port?411:485;p.y=port?386:339;
      if(!save()){
        Object.assign(p,old);crossing=null;
        say("A barca voltou • Falha ao salvar");return true;
      }
      if(port)coastLayer=null;else portCanvas=null;
      resetCrab();ally={x:p.x+24,y:p.y+3};near=door=null;
      return true;
    }
    if(p.harbor)changePort(false);
    valeMove(c.zone,c.x,c.y);
    if(c.zone===0&&c.sea)changePort(true);
    [keys,v,$("knob").style.transform]=input;

    if(!save())say("Não foi possível salvar a chegada");
  }
  if(c.age>=c.duration){landed=c.sea&&!!(keys.a||keys.arrowleft||v[0]<0);crossing=null;}
  return true;
}
function checkExit(dx,dy){
  if(landed){if(dx<0)return true;landed=false}
  if(room||p.coast||p.inCave)return false;
  if(p.harbor)return dx<0&&p.x<=62&&depart(7,172,310,"Cais de Elden",true);
  switch(p.vale.zone){
    case 0:return dy>0&&Math.abs(p.x-320)<42&&p.y>=535&&depart(7,550,165,"Estradas de Elden");
    case 1:return dx<0&&p.x<=74&&depart(7,949,310,"Estradas de Elden");
    case 4:return dx<0&&p.x<=99&&Math.abs(p.y-400)<80&&depart(7,949,590,"Estradas de Elden");
    case 6:return dx>0&&p.x>=1000&&Math.abs(p.y-478)<88&&depart(7,157,590,"Estradas de Elden");
  }
  return false;
}
function roadLabel(){
  if(p.y>365&&p.y<535&&onBypass(p.x,p.y))return p.x<550?"↑ Cais · Moinho · Pinheiros ↓":"↑ Aster · Mirante · Bruma ↓";
  const top=p.y<450;
  return "<small>ESTRADAS DE ELDEN</small>"+(p.y<218?"↑ Elden · Rotas ↓":top?"← Cais　 Aster →":"← Pinos · Serra ↓ · Bruma →");
}
function roadStep(dt,dx,dy){
  const y=p.y<450?310:590;
  // Os arbustos delimitam os dois ramais e o caminho central.
  const open=(x,b)=>onBypass(x,b)||Math.abs(x-550)<=64||Math.abs(b-310)<=52||Math.abs(b-590)<=52;
  const x=clamp(p.x+dx,95,1010),b=clamp(p.y+dy,100,688);
  if(open(x,p.y))p.x=x;
  if(open(p.x,b))p.y=b;
  roadLife(dt);
  followCompanion(dt);fx=fx.filter(f=>(f.life-=dt)>0);
  if(p.y>=682&&dy>0)return depart(8,550,218,"Serra das Cinzas");
  if(p.y<=104&&dy<0)return depart(0,320,490,"Vila de Elden");
  if(p.x<=105&&dx<0)return y===310?depart(0,115,355,"Porto de Âmbar",true):depart(6,952,478,"Vigília dos Pinheiros");
  if(p.x>=1000&&dx>0)return y===310?depart(1,115,343,"Vale de Aster"):depart(4,145,400,"Coroa de Bruma");
}
