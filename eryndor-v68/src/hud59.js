// As setas só entram no trecho conectado da estrada, longe dos atalhos.
function postHint59(){
  const s=p.post59, title="<small>CORREIO DA MATA</small>";
  if(p.vale.zone===7){
    if(p.y<538||p.y>642||p.x>465||roadStop())return "";
    if(cartNear59())return title+(atPost59()?"Dália e Dora":s===3?"Dora • "+cartCost59()+" moedas":"Caravana");
    if(atPost59())return title+["Fale com Dália","← Pinheiros","Entregue a bolsa","Fecho equipado ✓"][s];
    if(p.routeKey)return "";
    if(s===1)return title+"← Pinheiros";
    if(s===2||(!s&&p.x>240))return title+"Dália "+postArrow59(courier59());
    return "";
  }
  if(tusk||p.watch.resin===1||resinNear()||p.x<620)return "";
  if(atBag59())return title+"Recolha a bolsa";
  if(p.routeKey)return "";
  if(s===1)return title+"Bolsa "+postArrow59(lostBag59);
  if(s===2)return title+(Math.abs(p.y-478)<88?"Estradas →":"Santuário "+postArrow59(landmarks[1]));
  return "";
}
function postArrow59(a){
  return ["→","· sudeste","↓","· sudoeste","←","· noroeste","↑","· nordeste"][(8+Math.round(Math.atan2(a.y-p.y,a.x-p.x)*4/Math.PI))%8];
}
function postPanel59(){
  return "<strong>Correio da Mata</strong><br>"+[
    "Procure Dália nas Estradas, antes da entrada de Pinheiros.",
    "Siga o papel rasgado a noroeste do Santuário até a bolsa.",
    "Saia a leste pelo Santuário. Entregue a bolsa a Dália no posto.",
    "✓ Fecho de Carteiro · Poção de Dora por "+cartCost59()+" moedas."
  ][p.post59];
}
