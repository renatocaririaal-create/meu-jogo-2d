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
    "<small>ERYNDOR &nbsp; ◆ &nbsp; V0.9 • " + (p.vale.zone===6 ? "PINHEIROS" : p.vale.zone>=4 ? "BRUMA" : p.vale.zone ? "ASTER" : p.harbor ? "ÂMBAR" : p.coast ? "LÚMEN" : p.inCave ? "MINA" : "ELDEN") + "</small><h2>" +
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
    ["Vigília dos Pinheiros",watchMenu],
    ...(p.vale.zone===6?[]:[["Coroa de Bruma",brumaMenu]]),
    ["Equipamento", gear],
    ["Personagem", () => customize(bag)],
    ...(p.vale.zone>=4?[]:[["Vale de Aster", valeMenu]]),
    ["Mapa e missões", () => guide(bag)],
  ];
  if (p.pots)
    opts.push([
      "Poção × " + p.pots,
      () => {
        if (p.hp >= max()) return say("Vida cheia");
        p.pots--;
        p.hp = Math.min(max(), p.hp + (p.vale.fair===2?75:50));
        say("Vida recuperada");
      },
    ]);
  opts.push(
    [
      "Voltar à praça",
      () => {
        if(p.vale.zone) valeMove(0,320,353);
        else relocate(320, 353);
      },
    ],
    [
      "Recomeçar",
      () =>
        dialog(
          "Recomeçar a V0.9?",
          "A partida da V0.8 continuará guardada.",
          [
            [
              "Apagar V0.9",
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
      (p.party ? "Você e Luna" : "Solo") +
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
      "<br><strong>Maré de Âmbar · " + portGoal() + "</strong><br>Em Elden, toque em Porto de Âmbar perto da praça." +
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
