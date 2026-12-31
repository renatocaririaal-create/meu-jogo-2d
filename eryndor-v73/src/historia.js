const quest = () => {
  if(p.q===1){
    if(p.x>=680)return "Derrote slimes · "+p.k+"/3";
    return (atEcho()?"Ouça o eco · ":"Atravesse a ponte → · ")+p.k+"/3 slimes";
  }
  if(p.q===3)return knotReady63()?"Nó opcional · Volte a Mira ←":"Volte até Mira ←";
  if(p.q===0)return "Fale com Mira ↑";
  if(p.q===2)return "Derrote o guardião →";
  return "Sino restaurado ✓";
};
function interact() {
  if (paused()) return;
  if(p.vale.zone) return valeTalk();
  if (p.harbor) return harborTalk();
  if (p.coast) return coastAction();
  if (coastalGate()) return crossCoast(true);
  if (p.inCave) {
    if (p.caveQuest === 2) return relocate(320, 330);
    if (atExit()) relocate(1140, 350);
    return;
  }
  if (atGate()) return usePortal();
  if (room) return p.y < 342 && Math.abs(p.x - 320) < 48 ? service() : leave();
  if (door) return enter(door);
  if(nearSeed71())return trunkTalk71();
  if(chimeNear()&&!chiming)return chimeTalk();
  if(springReady())return springTalk();
  if(atEcho()) return hearEcho();
  if(stagNear())return stagTalk();
  if(herbNear())return harvestHerb(herbNear());
  if(atPool())return fishJournal();
  if(eveAction())return eveTalk();
  if(ribbonNear())return ribbonTalk();
  if(knotReady63())return knotTalk63();
  if(rootNear())return hearRoot(rootNear());
  if (!near) return;
  const encounters = recordVisit(near);
  if(near.id==="ivo")return lanternTalk("ivo");
  if(near.id==="yara")return yaraTrial();
  if (near === people[0]) {
    if(p.q===4&&!p.vow)return oathScene();
    if (readyToSeal() && !p.vocation) return chooseClass();
    if (p.vocation) return dialog("Mira • A fenda se fechou","Elden está em paz. A guilda ainda tem trabalho para você.",[["Descansar",()=>{p.hp=max()}]]);
    if (p.q === 4) return chapter();
    if (!p.q)
      return dialog(
        "Mira • Guilda de Elden",
        "Eu ouvi mil batidas. Na última, o sino rachou e você caiu do céu. O guardião fugiu com o badalo de cristal. Se quiser voltar pra casa, precisamos dele.<br><br>Chame Luna na saída leste. Atravesse a ponte e derrote três slimes para atrair o guardião.",
        [
          [
            "Aceitar missão",
            () => {
              p.q = 1;
              p.k = 0;
              say("Luna está a leste, antes da ponte.");
            },
          ],
        ],
      );
    if (p.q === 3)
      return dialog(
        "Mira • O sino de Elden",
        "Quando o badalo encaixa, alguém do seu mundo chama seu nome. A fenda se abre sobre as montanhas. No metal, sob a ferrugem, aparecem 999 nomes. O seu começa a surgir na última linha.",
        [
          [
            "Receber 100 moedas",
            () => {
              if (p.q !== 3 || !quantity("Badalo de cristal")) return say("Confira o badalo de cristal");
              p.q = 4;
              p.gold += 100;
              p.hp = max();
              return oathScene;
            },
          ],
        ],
      );
    return dialog(
      "Mira",
      p.q === 4
        ? "Agora você é um aventureiro de rank E. A vila está em paz."
        : "Luna conhece a mata. Use o pulso arcano perto dos monstros e saia das marcas vermelhas.",
      [["Descansar", () => (p.hp = max())]],
    );
  }
  if (near === people[1])
    return dialog(
      "Luna • Curandeira",
      p.caveQuest===3 && !p.beacon
        ? "A runa está brilhando. Vamos até o farol a oeste da praça? Eu posso curar você no caminho."
        : "Meu irmão batia duas vezes na porta. Eu respondia com uma. Ontem ouvi as duas batidas debaixo da ponte. Vem comigo? Eu cuido dos seus ferimentos.",
      [
        [
          "Formar grupo",
          () => {
            p.party = true;
            ally = { x: 410, y: 350 };
            say("Luna entrou • Mochila → Táticas de Luna");
          },
        ],
      ],
    );
  if(windowTalk(near))return;
  if(near.id==="nina")return dialog(near.name,words71(near,encounters));
  if(near.id==="teo"&&p.watch.resin)return dialog("Téo • Aprendiz de Rui",teoWords66());
  if(near.id==="breno"||near.id==="leo")return breadTalk(near);
  dialog(near.name, encounters===1 ? near.msg :
    (p.beacon ? "Eu vi as três luzes no mar! " : "Que bom ver você de novo. ") + near.msg);
}

const rank = () =>fieldRanks[fieldRank()];

function ranking() {
  let rows = [
    ...p.company.heroes.map(h=>[h.name,scoutLevel(h.i)]),
    ["Ivo", 4],
    ["Nina", 2],
    ["Breno", 1],
    ["Você", p.lv],
  ].sort((a, b) => b[1] - a[1]);
  dialog(
    "Ranking de Elden",
    rows
      .map(
        ([n, l], i) =>
          (n === "Você" ? "<strong>" : "") +
          (i + 1) +
          "º　" +
          n +
          " · Nv. " +
          l +
          (n === "Você" ? " ◆ Rank " + rank() + "</strong>" : ""),
      )
      .join("<br>"),
    [["Aventureiros",companyPanel],["Missões", guild]],
    guild,
  );
}
function guild() {
  let opts = [["Ranking", ranking],["Minha guilda",expeditionMenu]];
  if (!p.job)
    opts.push([
      "Aceitar patrulha",
      () => {
        p.job = 1;
        say("Derrote 3 slimes além da ponte");
      },
    ]);
  if (p.job === 2)
    opts.push([
      "Receber 45 moedas",
      () => {
        if (p.job !== 2 || p.count < 3 || !Number.isSafeInteger(p.count))
          return say("A patrulha exige três slimes");
        p.job = 3;
        p.gold += 45;
        say("Patrulha concluída");
      },
    ]);
  if (!p.mail)
    opts.push([
      "Levar encomenda",
      () => {
        p.mail = 1;
        say("Procure Noa na botica a sudeste");
      },
    ]);
  if (p.mail === 2)
    opts.push([
      "Receber 35 moedas",
      () => {
        if (p.mail !== 2) return say("Entrega indisponível");
        p.mail = 3;
        p.gold += 35;
        say("Entrega concluída");
      },
    ]);
  dialog(
    "Quadro da guilda",
    "O sino de Elden · " +
      quest() +
      "<br><br>Patrulha do bosque · " +
      [
        "Derrote 3 slimes por 45 moedas.",
        p.count + (p.x>=680?"/3":"/3 slimes"),
        "Resgate disponível",
        "Concluída",
      ][p.job] +
      "<br>Correio de Elden · " +
      [
        "Entregue ervas à botica por 35 moedas.",
        "Leve as ervas até Noa.",
        "Resgate disponível",
        "Concluído",
      ][p.mail] +
      "<br><br>Conclua as três missões para alcançar o rank D.",
    opts,
  );
}

function advanceQuests(e) {
  if (e.boss) p.q = 3;
  else {
    if (p.q === 1 && ++p.k === 3) p.q = 2;
    if (p.job === 1 && ++p.count === 3) p.job = 2;
  }
}
