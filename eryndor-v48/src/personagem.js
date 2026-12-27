// Índices estáveis no save. A primeira opção mantém o visual original.
const skinTones = [
  ["Pêssego","#e9966c","#ffe2b0","#f69f80"],
  ["Mel","#b85c34","#ffbd79","#e78259"],
  ["Cobre","#8d422d","#d98c58","#ca654c"],
  ["Ébano","#542738","#a85f45","#91433d"]
];
const hairTones = [
  ["Prata","#fffef0","#84a4bf"],["Noite","#565677","#181830"],
  ["Cobre","#ffaf5a","#9e3235"],["Trigo","#fff598","#c07530"],
  ["Ametista","#e1b2ff","#664298"],["Mar","#97f4ee","#196587"]
];
const clothTones = [
  ["Rubi","#de3331","#9e2538","#ff9856"],["Jade","#28c9a3","#105854","#adffe1"],
  ["Safira","#3381ee","#1d3879","#90e7ff"],["Ouro","#ffba28","#9e5122","#fff1ac"],
  ["Íris","#a167ef","#522b86","#f6bdff"]
];
const looks = [
  ["cut","Corte",[["Espetado"],["Franja"],["Maria-chiquinha"]]],
  ["hair","Cabelo",hairTones],["skin","Pele",skinTones],["cape","Capa",clothTones]
];
const profileName = value => typeof value==="string" ? value.normalize("NFC").replace(/[^\p{L}\p{M}0-9 '-]/gu,"").trim().slice(0,16) : "";
function readProfile(data){
  const result={name:profileName(data?.name)};
  for(const [key,,choices] of looks)
    result[key]=Number.isInteger(data?.[key]) && choices[data[key]] ? data[key] : 0;
  return result;
}
p.profile=readProfile(p.profile);
function portrait(canvas,look){
  const close=canvas===$("face"), previous=g;
  canvas.width=canvas.height=close?88:320;
  g=canvas.getContext("2d");
  try{
    const scale=close?3.5:6.6;
    g.scale(scale,scale);
    hero(close?12:23,close?39:44,blue,silver,false,true,look);
  }finally{g=previous}
}
portrait($("face"),p.profile);
function customize(back){
  const draft={...p.profile};
  dialog("Personagem","", [[ "Salvar visual",()=>{
    draft.name=profileName($("nickname").value);
    p.profile=draft;
    return ()=>{portrait($("face"),draft);say("Personagem salvo")};
  }]],back);
  const card=$("card");
  card.classList.add("editor");
  card.querySelector("p").innerHTML='<canvas id="preview" aria-label="Prévia do personagem"></canvas><label>Nome<input id="nickname" maxlength="16" placeholder="Viajante" autocomplete="off"></label>';
  $("nickname").value=draft.name;
  const panel=card.querySelector("p");
  for(const [key,title,options] of looks){
    const row=document.createElement("span");
    row.className="appearance";
    row.innerHTML='<strong>'+title+'</strong><button aria-label="'+title+' anterior">‹</button><span aria-live="polite"></span><button aria-label="'+title+' seguinte">›</button>';
    const refresh=()=>{
      const [name,color]=options[draft[key]];
      const value=row.querySelector("span");
      value.textContent=name;
      if(color)value.style.setProperty("--tone",color);
    };
    row.querySelectorAll("button").forEach((button,i)=>button.onclick=()=>{
      draft[key]=(draft[key]+(i?1:-1)+options.length)%options.length;
      refresh();
      portrait($("preview"),draft);
    });
    refresh();
    panel.append(row);
  }
  portrait($("preview"),draft);
}
$("stats").onclick=()=>{if(!paused())customize()};
