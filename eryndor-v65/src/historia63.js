// O fio vem da manga de Luna. A fita 999 continua inteira para O Nome no Avesso.
function knotHint63(){
  if(p.knot63===1)return "Nó de soltar • Cura de Luna +4. Uma mão livre pra quem caiu.";
  if(p.knot63===2)return "Nó de segurar • Barreira de Luna +4. A água aperta a volta.";
  if(!p.echo)return "";
  if(!p.party)return "Convide Luna a leste da praça de Elden.";
  if(p.q<3)return "Depois de vencer o guardião, volte à ponte com Luna.";
  const r=ribbonTarget();
  if(r&&r.x===625)return "No meio da ponte, use “"+r.action+"”. Depois, fale com Luna ali mesmo sobre o nó.";
  return "Volte ao meio da ponte de Elden com Luna.";
}

function knotTalk63(){
  if(!atKnot63()||p.knot63)return;
  const choose=n=>()=>{
    if(!grantKnot63(n))return;
    const heal=n===1;
    const line=heal
      ?"Luna puxa a ponta com os dentes. O nó abre. “Aprendi a fazer curativo com uma mão só. A outra era pra segurar meu irmão.”"
      :"Luna dá outra volta no fio. “Ele me puxou do rio assim. Ficou com a marca da corda na mão por um verão inteiro.”";
    const next=p.q===3?"Volte até Mira na praça.":p.ribbon===4?"Consulte o nó nas Crônicas de Elden.":ribbonHint();
    return ()=>dialog(heal?"Nó de soltar":"Nó de segurar",line+
      "<br><br>"+(heal?"Cura":"Barreira")+" +4 • Tática ativada.<br>"+next,
      [["Continuar",()=>{}]]);
  };
  dialog("Nós da correnteza",
    "Luna tira um fio da manga. “Meu irmão me ensinou dois nós. Um pra soltar a faixa. Outro pra segurar a gente na cheia.”"+
    "<br><br>O bônus é permanente. A tática fica ativa e pode ser trocada na mochila.",
    [["Cura +4",choose(1)],["Barreira +4",choose(2)]]);
}
