function arsenalTalk(){
  if(!rackAvailable(p.art))return;
  const actions=disciplines.map(([name],i)=>[name,()=>{
    const details=rackPreview(i);
    if(!details)return;
    const equip=i===p.art?[]:[["Equipar "+name,()=>rackEquip(i)]];
    dialog(i===p.art?"Em uso":"Trocar técnica",details,equip,arsenalTalk);
  }]);
  actions.push(["Equipamento",gear]);
  dialog("Arsenal","Em uso · <strong>"+disciplines[p.art][0]+"</strong>　Reserva · "+disciplines[p.reserve][0]+
    "<br>Toque para comparar antes de equipar.",actions);
  const card=$("card");
  card.classList.add("disciplines");
  const grid=document.createElement("section");
  grid.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:7px";
  const buttons=[...card.querySelectorAll("button")];
  for(const [i,button] of buttons.entries()){
    button.style.cssText="margin:0;padding:8px 5px;justify-content:center;gap:6px;min-height:44px";
    if(i<disciplines.length){
      button.classList.toggle("selected",p.art===i);
      button.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+disciplines[i][5]+'"/></svg>');
    }
    grid.append(button);
  }
  card.append(grid);
}
