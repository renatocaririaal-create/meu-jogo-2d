function say(s) {
  $("toast").textContent = s;
  toast = 3;
}
function resetInput() {
  keys = {};
  held = false;
  v = [0, 0];
  $("knob").style.transform = "";
}
function dialog(name, msg, actions = []) {
  resetInput();
  $("modal").hidden = false;
  $("card").scrollTop = 0;
  $("card").innerHTML =
    "<small>ERYNDOR &nbsp; ◆ &nbsp; V0.3 • ELDEN</small><h2>" +
    name +
    "</h2><p>" +
    msg +
    "</p>";
  for (let [label, cb] of [...actions, ["Voltar", () => {}]]) {
    let el = document.createElement("button");
    el.textContent = label;
    el.onclick = () => {
      $("modal").hidden = true;
      cb();
      save();
    };
    $("card").append(el);
  }
}

function bag() {
  let opts = [
    ["Equipamento", gear],
    ["Mapa e missões", guide],
  ];
  if (p.pots)
    opts.push([
      "Poção × " + p.pots,
      () => {
        if (p.hp >= max()) return say("Vida cheia");
        p.pots--;
        p.hp = Math.min(max(), p.hp + 50);
        say("Vida recuperada");
      },
    ]);
  opts.push(
    [
      "Voltar à praça",
      () => {
        relocate(320, 353);
      },
    ],
    [
      "Recomeçar",
      () =>
        dialog("Recomeçar a V0.3?", "A partida da V0.2 continuará guardada.", [
          [
            "Apagar V0.3",
            () => {
              room = null;
              p = structuredClone(start);
              save();
              location.reload();
            },
          ],
        ]),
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
      "/60<br>Grupo · " +
      (p.party ? "Você e Luna" : "Solo") +
      "<br>" +
      weapons[p.blade] +
      " · " +
      dmg() +
      " de dano<br>" +
      armors[p.armor] +
      " · Defesa " +
      p.armor * 3 +
      "<br>" +
      Object.entries(p.items)
        .filter(([n, k]) => k)
        .map(([n, k]) => n + " × " + k)
        .join(" · ") +
      '<br><small style="margin-top:9px">' +
      (saved ? "Salvamento local" : "Sem salvamento") +
      " • " +
      offline +
      "</small>",
    opts,
  );
}
function guide() {
  dialog(
    "Vila de Elden · " + clock(),
    "<strong>Norte</strong>　Forja · Guilda · Loja<br><strong>Sul</strong>　Pousada · Botica<br><strong>Leste</strong>　Ponte e bosque<br><br>" +
      quest() +
      "<br>Ecos de cristal · " +
      [
        "Restaure o sino e fale com Mira",
        "Mina além da ponte",
        "Fale com Mira",
        "Runa equipada ✓",
      ][p.caveQuest] +
      "<br>Patrulha · " +
      ["Na guilda", p.count + "/3 slimes", "Volte à guilda", "Concluída"][
        p.job
      ] +
      "<br>Entrega · " +
      ["Na guilda", "Procure Noa na botica", "Volte à guilda", "Concluída"][
        p.mail
      ] +
      "<br><br>Aproxime-se das portas e toque em Entrar. No PC use WASD, E para interagir, espaço para atacar, Shift para esquivar, Q para magia e B para a mochila.",
    [["Mochila", bag]],
  );
}

function showAction() {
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

$("task").onclick = () => (door || atGate() ? interact() : guide);
$("bag").onclick = bag;
$("use").onclick = interact;
