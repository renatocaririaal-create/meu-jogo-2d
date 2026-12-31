function say(s) {
  const toastBox = $("toast");
  toastBox.textContent = s;
  const loot = [...prices.keys(), ...relics, "Poção"].find((name) =>
    s.includes(name),
  );
  if (loot) toastBox.insertAdjacentHTML("afterbegin", icon(loot));
  toast = 3;
}
function resetInput() {
  keys = {};
  held = false;
  v = [0, 0];
  $("knob").style.transform = "";
}
function dialog(name, msg, actions = [], back = () => {}) {
  // Atualiza uma vez o cenário e o HUD ao trocar de diálogo.
  frozen=false;
  resetInput();
  $("modal").hidden = false;
  $("card").className = "";
  $("card").scrollTop = 0;
  $("card").innerHTML =
    "<small>ERYNDOR &nbsp; ◆ &nbsp; V0.71 • " + (p.vale.zone===10 ? "CASTELO" : p.vale.zone===9 ? "GRUTA" : p.vale.zone===8 ? "SERRA" : p.vale.zone===7 ? "ESTRADAS" : p.vale.zone===6 ? "PINHEIROS" : p.vale.zone>=4 ? "BRUMA" : p.vale.zone>=2 ? vaults[p.vale.zone-2].toUpperCase() : p.vale.zone===1 ? (p.x>2510 ? "TRILHA DA LUA" : p.x>=1880 ? "FEIRA DA LUA" : valleyTowns[clamp(Math.round((p.x-160)/500),0,3)].toUpperCase()) : p.harbor ? "ÂMBAR" : p.coast ? "LÚMEN" : p.inCave ? "MINA" : "ELDEN") + "</small><h2>" +
    name +
    "</h2><p>" +
    msg +
    "</p>";
  for (let [label, cb] of [...actions, ["Voltar", back]]) {
    let el = document.createElement("button");
    el.textContent = label;
    const item = [...weapons, ...armors, "Poção"].find(
      (n) => label === n || label.startsWith(n + " "),
    );
    if (item) {
      el.classList.add("item-action");
      el.setAttribute("aria-label", label);
      el.insertAdjacentHTML("afterbegin", icon(item));
    }
    el.onclick = () => {
      if (!el.isConnected || !paused() || el.disabled) return;
      el.disabled = true;
      $("modal").hidden = true;
      // Cada opção é consumida uma vez. Reverta também o inventário aninhado.
      const before = structuredClone(p);
      const previousRoom = room;
      const previousAlly = { ...ally };
      const afterSave = cb();
      if (save()) {
        // Uma nova confirmação bem-sucedida substitui o erro do clique anterior.
        if ($("toast")?.textContent === "Ação cancelada • Falha ao salvar") $("toast").textContent = "";
        if (typeof afterSave === "function") afterSave();
      } else if (JSON.stringify(before) !== JSON.stringify(p)) {
        p = before;
        room = previousRoom;
        ally = previousAlly;
        say("Ação cancelada • Falha ao salvar");
      }
    };
    $("card").append(el);
  }
  stampArt();
}

let packTab=0;
function openPack(){packTab=0;bag()}
function bag() {
  const sections=[
    ["Itens","M4 8h16v13H4z M8 8V6a4 4 0 018 0v2M4 13h16M10 12v3h4v-3",[
      ["Equipamento",gear]
    ]],
    ["Herói","M12 2l8 3v6q0 6-8 11-8-5-8-11V5zM12 7v9M8 11h8",[
      ["Personagem",()=>customize(bag)],["Artes de combate",artMenu],
      ["Maestrias",masteryMenu],["Ofícios e talentos",workshop],
      ...(p.vale.zone===4||p.vale.zone===5?[["Selos de Bruma",brumaMenu]]:[])
    ]],
    ["Grupo","M11 8a4 4 0 11-8 0 4 4 0 018 0M1 20v-2a6 5 0 0112 0v2M15 5a4 4 0 010 8M16 15q6 0 6 5",[
      ["Aventureiros",companyPanel],["Minha guilda",expeditionMenu],
      ["Táticas de Luna",lunaMenu],["Raposa espiritual",foxMenu]
    ]],
    ["Mundo","M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17",[
      ["Missões e objetivos",()=>guide(bag)],["Mapa de Elden",localAtlas],
      ["Mapa das estradas",roadMap],["Crônicas de Elden",chronicle]
    ]],
    ["Ajustes","M3 7h5m4 0h9M3 17h10m4 0h4M8 4h4v6H8zM13 14h4v6h-4z",[
      ["Som",soundMenu],[p.lightMode?"Modo leve • ligado":"Modo leve • desligado",toggleLight]
    ]]
  ];
  const opts=sections[0][2];
  if (p.pots)
    opts.push([
      "Poção × " + p.pots,
      () => {
        const gain=drinkPotion();
        if(gain)return ()=>say("+"+gain+" de vida");
      },
    ]);
  sections[4][2].push(
    [
      "Recomeçar",
      () =>
        dialog(
          "Recomeçar a V0.71?",
          "As partidas de versões anteriores continuarão guardadas.",
          [
            [
              "Apagar V0.71",
              () => {
                room = null;
                p = structuredClone(start);
                return () => location.reload();
              },
            ],
          ],
          bag,
        ),
    ],
  );
  const party=p.party||squad().length?["Você",...(p.party?["Luna"]:[]),...squad().map(h=>h.name)].join(", "):"Solo";
  dialog("Mochila · "+p.gold+" moedas",stock()+(p.vale.fair===2?flaskBadge():""),
    sections.flatMap(section=>section[2]));
  const card=$("card"),items=card.querySelector("p"),title=card.querySelector("h2");
  card.classList.add("inventory","pack");
  card.querySelector("small").remove();
  const buttons=[...card.querySelectorAll("button")],back=buttons.pop();
  const make=(tag,cls,parent)=>{
    const node=document.createElement(tag);node.className=cls;parent.append(node);return node;
  };
  title.textContent="Mochila";
  make("span","separator",title).textContent=" · ";
  make("span","coins",title).textContent=p.gold+" moedas";
  const nav=make("nav","packTabs",card),body=make("div","packBody",card);
  nav.setAttribute("aria-label","Seções da mochila");
  const tabs=[],panels=[];
  function show(i){
    packTab=i;
    panels.forEach((panel,k)=>{
      panel.hidden=i!==k;
      tabs[k].setAttribute("aria-pressed",String(i===k));
    });
    body.scrollTop=0;
  }
  sections.forEach(([label,path,actions],i)=>{
    const tab=make("button","",nav);
    tab.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+label;
    tab.onclick=()=>show(i);
    tabs.push(tab);
    const pane=make("div","packPane",body);
    panels.push(pane);
    if(i===0){
      const stats=make("div","packStats",pane);
      make("span","",stats).textContent="Nível "+p.lv+" · Rank "+rank();
      make("span","",stats).textContent="Vida "+p.hp+"/"+max();
      make("div","packActions",pane).append(...buttons.splice(0,actions.length));
      make("div","packTitle",pane).textContent="Em uso";
      pane.append(items);
      return;
    }
    make("div","packInfo",pane).textContent=[
      "", "Nível "+p.lv+" · Rank "+rank()+" · XP "+p.xp+"/"+nextLevel(),
      "Grupo · "+party,"Exploração e história","Preferências desta partida"
    ][i];
    for(const btn of buttons.splice(0,actions.length)){
      if(btn.textContent==="Recomeçar"){
        make("div","packTitle",pane).textContent="Partida";
        btn.className="packReset";
      }
      btn.setAttribute("aria-label",btn.textContent);
      pane.append(btn);
    }
  });
  const foot=make("footer","packFoot",card);
  make("span","",foot).textContent=(saved?"Salvamento local":"Sem salvamento")+" · "+offline;
  foot.append(back);
  show(packTab);
}
function guide(back) {
  if(p.vale.zone)return valeMenu();
  dialog(
    (p.harbor ? "Porto de Âmbar · " : p.coast?"Costa de Lúmen · ":"Vila de Elden · ") + clock(),
    "<strong>Norte</strong>　Forja · Guilda · Loja<br><strong>Sul</strong>　Pousada · Botica<br><strong>Leste</strong>　Ponte e bosque<br><strong>Oeste</strong>　Costa de Lúmen<br><br>" +
      channelNote()+"<br>"+quest() +
      "<br>Ecos de cristal · " +
      [
        "Restaure o sino e fale com Mira",
        "Mina além da ponte",
        "Fale com Mira",
        "Runa equipada ✓",
      ][p.caveQuest] +
      (p.caveQuest===3 ? "<br><strong>Martelo de Ivo</strong> · "+[
        "Procure o autômato no fundo da mina, a leste. Defenda ou saia do círculo para abrir a guarda.",
        "Entregue o martelo a Ivo na margem da ponte do lado da vila.",
        "Rebite da Ponte equipado ✓",
      ][p.hammer] : "") +
      "<br><strong>Maré de Âmbar · " + portGoal() + "</strong><br>Saia ao sul da praça e siga à esquerda na primeira placa até a barca." +
      "<br>Patrulha · " +
      ["Na guilda", p.count + "/3 slimes", "Volte à guilda", "Concluída"][
        p.job
      ] +
      "<br>Entrega · " +
      ["Na guilda", "Procure Noa na botica", "Volte à guilda", "Concluída"][
        p.mail
      ] +
      "<br><br>Aproxime-se das portas e toque em Entrar. No PC use WASD, E para interagir, espaço para atacar, Shift para esquivar, Q para magia e B para a mochila.",
    back === journey ? [] : [["Jornada",journey]],
    back,
  );
}

function showAction() {
  if(nearSeed71()){ $("use").hidden=false; $("use").textContent="Tronco oco"; return; }
  if(chimeNear()&&!chiming){$("use").hidden=false;$("use").textContent="Ouvir o sino";return;}
  if(springReady()){ $("use").hidden=false; $("use").textContent="Estender a mão"; return; }
  if(stagNear()){ $("use").hidden=false; $("use").textContent="Tocar galhada"; return; }
  if(herbNear()){ $("use").hidden=false; $("use").textContent="Colher orvalho"; return; }
  if(atPool()){ $("use").hidden=false; $("use").textContent="Pescar"; return; }
  if(eveAction()){ $("use").hidden=false; $("use").textContent=eveAction(); return; }
  if(ribbonNear()){ $("use").hidden=false; $("use").textContent=ribbonTarget().action; return; }
  if(knotReady63()){ $("use").hidden=false; $("use").textContent="Nós de Luna"; return; }
  if(rootNear()){ $("use").hidden=false; $("use").textContent="Tocar a raiz"; return; }
  if(atEcho()){ $("use").hidden=false; $("use").textContent="Ouvir o eco"; return; }
  if (coastalGate()) {
    $("use").hidden=false;
    $("use").textContent="Costa de Lúmen";
    return;
  }
  if (atGate()) {
    $("use").hidden = false;
    $("use").textContent =
      p.caveQuest === 2 ? "Voltar a Elden" : "Entrar na mina";
    return;
  }
  $("use").hidden = !near && !door;
  if (door) $("use").textContent = "Entrar • " + door.name;
  else if (near) $("use").textContent = "Falar • " + near.name;
}

$("task").onclick = () => p.vale.zone ? valeMenu() : (door || atGate() ? interact() : journey());
$("bag").onclick = openPack;
$("use").onclick = interact;
