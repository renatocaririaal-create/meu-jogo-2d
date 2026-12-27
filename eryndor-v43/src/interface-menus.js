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
  resetInput();
  $("modal").hidden = false;
  $("card").className = "";
  $("card").scrollTop = 0;
  $("card").innerHTML =
    "<small>ERYNDOR &nbsp; ◆ &nbsp; V0.43 • " + (p.vale.zone>=8 ? "SERRA" : p.vale.zone===7 ? "ESTRADAS" : p.vale.zone===6 ? "PINHEIROS" : p.vale.zone>=4 ? "BRUMA" : p.vale.zone ? "ASTER" : p.harbor ? "ÂMBAR" : p.coast ? "LÚMEN" : p.inCave ? "MINA" : "ELDEN") + "</small><h2>" +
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

function bag() {
  let opts = [
    ["Crônicas de Elden",chronicle],
    ["Mapa de Elden",localAtlas],
    ["Táticas de Luna",lunaMenu],
    ["Raposa espiritual",foxMenu],
    ["Maestrias",masteryMenu],
    ["Mapa das estradas",roadMap],
    ["Aventureiros",companyPanel],["Minha guilda",expeditionMenu],["Artes de combate",artMenu],
    ["Ofícios e talentos",workshop],["Som",soundMenu],
    ["Equipamento", gear],
    ["Personagem", () => customize(bag)],
    [p.lightMode?"Modo leve • ligado":"Modo leve • desligado",toggleLight],
    ...(p.vale.zone===4||p.vale.zone===5?[["Selos de Bruma",brumaMenu]]:[]),
    ["Mapa e missões", () => guide(bag)],
  ];
  if (p.pots)
    opts.push([
      "Poção × " + p.pots,
      () => {
        const gain=drinkPotion();
        if(gain)return ()=>say("+"+gain+" de vida");
      },
    ]);
  opts.push(
    [
      "Recomeçar",
      () =>
        dialog(
          "Recomeçar a V0.43?",
          "As partidas de versões anteriores continuarão guardadas.",
          [
            [
              "Apagar V0.43",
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
  dialog(
    "Mochila · " + p.gold + " moedas",
    "Nível " +
      p.lv +
      " · Rank " +
      rank() +
      " · Vida " +
      p.hp +
      "/" +
      max() +
      " · XP " +
      p.xp +
      "/" + nextLevel() + "<br>Grupo · " +
      (p.party||squad().length?["Você",...(p.party?["Luna"]:[]),...squad().map(h=>h.name)].join(", "):"Solo") +
      stock() +
      (p.vale.fair===2 ? flaskBadge() : "") +
      '<small style="margin-top:6px">' +
      (saved ? "Salvamento local" : "Sem salvamento") +
      " • " +
      offline +
      "</small>",
    opts,
  );
  const card = $("card");
  card.classList.add("inventory");
  const controls = document.createElement("div");
  controls.className = "bag-controls";
  controls.append(...card.querySelectorAll("button"));
  card.append(controls);
}
function guide(back) {
  if(p.vale.zone)return valeMenu();
  dialog(
    (p.harbor ? "Porto de Âmbar · " : "Vila de Elden · ") + clock(),
    "<strong>Norte</strong>　Forja · Guilda · Loja<br><strong>Sul</strong>　Pousada · Botica<br><strong>Leste</strong>　Ponte e bosque<br><strong>Oeste</strong>　Costa de Lúmen<br><br>" +
      quest() +
      "<br>Ecos de cristal · " +
      [
        "Restaure o sino e fale com Mira",
        "Mina além da ponte",
        "Fale com Mira",
        "Runa equipada ✓",
      ][p.caveQuest] +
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
  if(chimeNear()&&!chiming){$("use").hidden=false;$("use").textContent="Ouvir o sino";return;}
  if(springReady()){ $("use").hidden=false; $("use").textContent="Estender a mão"; return; }
  if(stagNear()){ $("use").hidden=false; $("use").textContent="Tocar galhada"; return; }
  if(herbNear()){ $("use").hidden=false; $("use").textContent="Colher orvalho"; return; }
  if(atPool()){ $("use").hidden=false; $("use").textContent="Pescar"; return; }
  if(eveAction()){ $("use").hidden=false; $("use").textContent=eveAction(); return; }
  if(ribbonNear()){ $("use").hidden=false; $("use").textContent=ribbonTarget().action; return; }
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
$("bag").onclick = bag;
$("use").onclick = interact;
