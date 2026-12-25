const weapons = ["Espada de viajante", "Sabre de Elden", "Lâmina solar"],
  armors = ["Túnica", "Colete de couro", "Cota de aço"];
const dmg = () => 10 + p.lv * 3 + p.blade * 7+(p.caveQuest===3?6:0);

function purchase(cost, fn) {
  if (p.gold < cost) return say("Faltam " + (cost - p.gold) + " moedas");
  p.gold -= cost;
  fn();
  say("Compra concluída • " + p.gold + " moedas restantes");
}

function service() {
  let opts = [],
    info = p.gold + " moedas · ";
  switch (room.id) {
    case 0:
      return guild();
    case 1:
      info += "Forje uma arma ou armadura. Cada melhoria já vem equipada.";
      if (p.maxBlade < 2) {
        let price = [25, 80][p.maxBlade];
        opts.push([
          weapons[p.maxBlade + 1] + " • " + price,
          () => purchase(price, () => (p.blade = ++p.maxBlade)),
        ]);
      }
      if (p.maxArmor < 2) {
        let price = [20, 60][p.maxArmor];
        opts.push([
          armors[p.maxArmor + 1] + " • " + price,
          () => purchase(price, () => (p.armor = ++p.maxArmor)),
        ]);
      }
      if (!opts.length) info += " Você já tem todas as peças.";
      break;
    case 2:
      info += "Venda materiais ou compre suprimentos.";
      for (let [item, price] of [
        ["Gel de slime", 5],
        ["Cristal azul", 16],
      ])
        if (p.items[item])
          opts.push([
            "Vender " + item + " · " + price,
            () => {
              p.items[item]--;
              p.gold += price;
              say("Venda realizada • " + p.gold + " moedas");
            },
          ]);
      opts.push(["Poção • 10", () => purchase(10, () => p.pots++)]);
      break;
    case 3:
      info +=
        "A hospedagem é gratuita. Descanse para recuperar a vida e mudar o horário.";
      for (let h of [7, 19])
        opts.push([
          h === 7 ? "Até amanhecer" : "Até anoitecer",
          () => {
            p.time = h;
            p.hp = max();
            leave();
          },
        ]);
      break;
    case 4:
      info += "Poções recuperam 50 de vida. Use pela mochila.";
      if (p.mail === 1)
        opts.push([
          "Entregar ervas",
          () => {
            p.mail = 2;
            p.pots++;
            say("Noa agradece! Volte à guilda.");
          },
        ]);
      opts.push(["Poção • 8", () => purchase(8, () => p.pots++)]);
      break;
  }
  dialog(room.host + " • " + room.name, info, opts);
}
function gear() {
  let opts = [];
  for (let i = 0; i <= p.maxBlade; i++)
    if (i !== p.blade)
      opts.push([
        weapons[i],
        () => {
          p.blade = i;
          say("Arma equipada");
        },
      ]);
  for (let i = 0; i <= p.maxArmor; i++)
    if (i !== p.armor)
      opts.push([
        armors[i],
        () => {
          p.armor = i;
          say("Armadura equipada");
        },
      ]);
  dialog(
    "Equipamento",
    weapons[p.blade] +
      " · " +
      dmg() +
      " de dano<br>" +
      armors[p.armor] +
      " · Defesa " +
      p.armor * 3 +
      "<br><br>Visite a forja a oeste da guilda para obter novas peças.",
    opts,
  );
}

function collectLoot(e) {
  p.gold += e.boss ? 50 : 7 + e.id * 3;
  p.xp += e.boss ? 60 : 25;
  if (p.xp >= 60) {
    p.lv++;
    p.xp -= 60;
    p.hp = max();
  }
  let item = e.boss
    ? "Badalo de cristal"
    : Math.random() < 0.12 + e.id * 0.09
      ? "Cristal azul"
      : "Gel de slime";
  p.items[item] = (p.items[item] || 0) + 1;
  return item;
}
