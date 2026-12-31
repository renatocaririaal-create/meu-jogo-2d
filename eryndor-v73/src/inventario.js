const prices = new Map([
  ["Gel de slime", 5],
  ["Cristal azul", 16],
  ["Presa de lobo", 10],
]);
const relics = ["Badalo de cristal", "Núcleo de cristal", "Runa do eco", "Pérola da maré", "Broche de Âmbar","Laço de Nilo"];
function quantity(name) {
  const count = p.items[name];
  return Number.isSafeInteger(count) && count > 0 ? count : 0;
}
function normalizeBag() {
  if (!p.items || typeof p.items !== "object" || Array.isArray(p.items))
    p.items = {};
  for (const name of Object.keys(p.items))
    if (!quantity(name)) delete p.items[name];
}
normalizeBag();
function icon(name) {
  const svg = itemIcon(name);
  return '<span class="jewel" aria-hidden="true">' + svg + "</span>";
}
function tile(name, detail, mark = "") {
  return (
    '<span class="tile">' +
    icon(name) +
    '<span class="meta"><strong>' +
    name +
    "</strong><span>" +
    detail +
    "</span></span>" +
    mark +
    "</span>"
  );
}
function stock() {
  const gearRows = [
    tile(weapons[p.blade], dmg() + " de dano"),
    tile(armors[p.armor], "Defesa " + p.armor * 3),
  ];
  const materials = [...prices.keys(), ...relics]
    .filter(quantity)
    .map((name) =>
      tile(
        name,
        prices.has(name)
          ? prices.get(name) + " moedas por unidade"
          : name === "Laço de Nilo" ? ribbonBonus()
          : name === "Broche de Âmbar" ? "Raro • "+broochEffect63()
          : name === "Núcleo de cristal"
            ? (p.caveQuest===3?"Lembrança da mina":"Leve a Mira em Elden")
          : name === "Runa do eco"
            ? (p.caveQuest===3?"+6 de dano de espada"+(p.signal64===3?" • Farol +6 de vida máxima":""):"Inativa")
            : "Item de missão",
        '<span class="qty">×' + quantity(name) + "</span>",
      ),
    );
  return (
    '<span class="kit">' +
    gearRows.join("") +
    "</span>" +
    seedBag71() +
    (materials.length
      ? '<small class="section">Materiais e relíquias</small><span class="kit">' +
        materials.join("") +
        "</span>"
      : "")
  );
}
function sellOne(name) {
  const count = quantity(name),
    price = prices.get(name);
  if (
    !price ||
    !count ||
    room?.id !== 2 ||
    !Number.isSafeInteger(p.gold + price)
  )
    return false;
  if (count === 1) delete p.items[name];
  else p.items[name] = count - 1;
  p.gold += price;
  if (save()) return true;
  p.items[name] = count;
  p.gold -= price;
  return false;
}
function market(message = "") {
  dialog("Loja de Eva", "", [
    ["Poção • 10", () => purchase(10, () => p.pots++)],
  ]);
  const card = $("card");
  card.classList.add("market");
  card.querySelector("p").remove();
  const panel = document.createElement("div");
  panel.className = "shelves";
  panel.innerHTML =
    '<div class="balance">' +
    icon("Moedas") +
    '<strong id="coins"></strong><span id="receipt" role="status"></span></div>';
  card.querySelector("h2").after(panel);
  const receipt = $("receipt");
  function refresh() {
    $("coins").textContent = p.gold + " moedas";
    for (const row of panel.querySelectorAll(".listing")) {
      const n = quantity(row.dataset.name);
      row.querySelector(".qty").textContent = "×" + n;
      const btn = row.querySelector("button");
      btn.disabled = n === 0;
      btn.textContent = n ? "Vender 1" : "Sem estoque";
    }
  }
  for (const [name, price] of prices) {
    let row = document.createElement("div");
    row.className = "listing";
    row.dataset.name = name;
    row.innerHTML = tile(
      name,
      price + " moedas por unidade",
      '<span class="qty"></span>',
    );
    const btn = document.createElement("button");
    btn.setAttribute("aria-label", "Vender " + name);
    btn.onclick = () => {
      if (!row.isConnected || !paused() || btn.disabled) return;
      if (sellOne(name))
        receipt.textContent = "+" + price + " • " + name;
      else if (!saved) receipt.textContent = "Venda cancelada • Falha ao salvar";
      refresh();
    };
    row.append(btn);
    panel.append(row);
  }
  refresh();
}
