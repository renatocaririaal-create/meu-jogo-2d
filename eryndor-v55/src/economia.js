const weapons = ["Espada de viajante", "Sabre de Elden", "Lâmina solar"],
  armors = ["Túnica", "Colete de couro", "Cota de aço"];
const dmg = () => (p.ridge?.smith||0)*4+sealBonus()+valePower(false) + 10 + p.lv * 3 + p.blade * 7 + (p.caveQuest === 3 ? 6 : 0);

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
      info += rivetInfo();
      break;
    case 2:
      return market();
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
      info += "Poções recuperam "+potionPower()+" de vida. Use pela mochila.";
      if (p.mail === 1)
        opts.push([
          "Entregar ervas",
          () => {
            if (p.mail !== 1) return;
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
    '<span class="outfit"><canvas aria-label="Aparência atual" id="outfit"></canvas><span><small>ESTILO ATIVO</small><br>'+disciplines[p.art][0]+'<br><small>Vida máxima · '+max()+'</small></span></span><span class="kit">' +
      tile(weapons[p.blade], dmg() + " de dano") +
      tile(armors[p.armor], "Defesa " + p.armor * 3) +
      "</span>" + (p.maxBlade===2&&p.maxArmor===2?"Coleção da forja completa.":"Visite a forja para obter novas peças.") + rivetInfo(),
    opts,
    bag,
  );
  forgePreview();
}

const nextLevel = () => 100+45*(p.lv-1)+6*Math.max(0,p.lv-3)**2;
function grantXP(amount,enemyLevel) {
  if(p.lv-enemyLevel>=6)return 0;
  const xp=Math.max(1,Math.round(amount/(1+.35*Math.max(0,p.lv-enemyLevel))));
  p.xp+=xp;
  while(p.xp>=nextLevel()){
    p.xp-=nextLevel();
    p.lv++;
    p.hp=max();
  }
  return xp;
}
function collectLoot(e) {
  p.gold += e.boss ? 50 : 7 + e.id * 3;
  const xp = grantXP(e.boss ? 55 : 15, e.id+1);
  let item = e.boss
    ? "Badalo de cristal"
    : Math.random() < 0.12 + e.id * 0.09
      ? "Cristal azul"
      : "Gel de slime";
  p.items[item] = (p.items[item] || 0) + 1;
  return {item,xp};
}
