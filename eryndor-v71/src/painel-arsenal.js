function arsenalTalk(){
  if(!rackAvailable(p.art))return;
  const actions=disciplines.map(([name],i)=>[name,()=>{
    const details=rackPreview(i);
    if(!details)return;
    const equip=i===p.art?[]:[["Equipar "+name,()=>rackEquip(i)]];
    dialog(i===p.art?"Em uso":"Trocar técnica",details,equip,arsenalTalk);
  }]);
  actions.push(["Equipamento",gear]);
  actions.push(["Treinar",()=>beginCourt69]);
  dialog("Arsenal","Em uso · <strong>"+disciplines[p.art][0]+"</strong>　Reserva · "+disciplines[p.reserve][0]+
    "<br>Toque para comparar. <strong>"+courtSummary69()+"</strong>",actions);
  const card=$("card");
  card.classList.add("disciplines");
  const style=document.createElement("style");
  style.textContent=`
    #card.disciplines{padding:15px;width:min(430px,95vw)}
    #card.disciplines p{margin:8px 0 12px;font:500 14px/1.4 system-ui}
    #card.disciplines section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
    #card.disciplines button{margin:0;padding:6px 3px;justify-content:center;gap:5px;min-height:44px;font-size:14px;background:#253341}
    #card.disciplines button.selected{background:#215f57;border-color:#9fe1c9}
    #card.disciplines button.training{grid-column:1/-1;grid-row:3;background:#ffd891;color:#172536}
    @media(max-height:430px) and (min-width:510px){
      #card.disciplines{padding:10px 14px;width:min(630px,96vw)}
      #card.disciplines h2{margin:0;font-size:22px}
      #card.disciplines p{margin:4px 0 8px}
      #card.disciplines section{grid-template-columns:repeat(4,minmax(0,1fr))}
      #card.disciplines button.training{grid-column:span 2;grid-row:auto}
    }`;
  card.append(style);
  const grid=document.createElement("section");
  const buttons=[...card.querySelectorAll("button")];
  for(const [i,button] of buttons.entries()){
    if(i<disciplines.length){
      button.classList.toggle("selected",p.art===i);
      button.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+disciplines[i][5]+'"/></svg>');
    }
    if(i===disciplines.length+1)button.classList.add("training");
    grid.append(button);
  }
  card.append(grid);
}
