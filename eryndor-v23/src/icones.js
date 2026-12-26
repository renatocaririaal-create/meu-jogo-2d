// Pequenas ilustrações independentes, sem referências a arquivos ou IDs globais.
function itemIcon(nome) {
  const ink = "#172037",
    gold = "#f5b338",
    pale = "#fff3ac",
    bronze = "#b96427";
  let art = "";
  function path(d, fill, stroke = "none", width = 1.7) {
    art += `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  }
  const line = (d, color, width = 1.5) => path(d, "none", color, width);
  function oval(x, y, rx, ry, fill, stroke = "none", width = 1.7) {
    art += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  }
  function star(x, y, n = 4, c = pale) {
    path(
      `M${x} ${y - n} l${n * 0.25} ${n * 0.75} ${n * 0.75} ${n * 0.25} -${n * 0.75} ${n * 0.25} -${n * 0.25} ${n * 0.75} -${n * 0.25} -${n * 0.75} -${n * 0.75} -${n * 0.25} ${n * 0.75} -${n * 0.25}Z`,
      c,
    );
  }
  function gem(x, y, r, light, dark) {
    art += `<g transform="translate(${x} ${y}) scale(${r / 10})">`;
    path("M0-13 10-2 7 7 0 13-7 7-10-2Z", dark, ink, 1.6);
    path("M0-13 10-2 2 1-10-2Z", light);
    path("M0-13-3-3-10-2Z", "#fffce6");
    path("M-10-2-3-3 0 13-7 7Z", light);
    path("M-3-3 2 1 0 13Z", "#ffffff88");
    path("M2 1 10-2 7 7 0 13Z", "#311f602f");
    line("M0-13 10-2 7 7 0 13-7 7-10-2Z", ink, 1.1);
    art += "</g>";
  }
  oval(24, 41, 15, 2.5, "#07122655");
  switch (String(nome).trim().toLowerCase()) {
    case "anel da geada":
      oval(24,29,14,13,gold,ink);oval(24,29,9,8,ink);gem(24,14,11,"#acffff","#2983cf");star(18,10);break;
    case "sol de aster":
      path("M5 9L24 18L43 9L34 27L24 43L14 27Z",gold,ink);gem(24,24,10,"#fff49b","#e74921");star(25,22,6);break;
    case "pérola da maré":
      path("M4 21Q24 -5 44 21L35 39H13Z","#915494",ink,2);
      line("M9 18L21 36M39 18L27 36M24 10V33","#ffc7c5",2);
      oval(24,26,11,11,"#77dbeb",ink);oval(22,23,7,7,"#dfffff");star(18,18,6,"white");break;
    case "broche de âmbar":
      path("M24 3L31 13L45 16L38 29L39 40L24 36L9 40L10 29L3 16L17 13Z",gold,ink,2);
      oval(24,23,13,13,"#285169",ink);gem(24,23,9,"#fff3a0","#ec6926");star(34,12);break;
    case "espada de viajante":
    case "sabre de elden":
    case "lâmina solar": {
      const blade = String(nome).trim().toLowerCase();
      const sun = blade === "lâmina solar",
        saber = blade === "sabre de elden";
      path("M4 39 15 28 20 33 9 44 4 44Z", "#894242", ink);
      line("M8 36 12 40M11 33 15 37", "#ffbb74", 1.8);
      oval(6.5, 41.5, 3.2, 3.2, gold, ink);
      if (saber) {
        path("M14 28Q31 20 41 3Q45 22 20 35Z", "#b3fffb", ink);
        path("M18 31Q35 20 40 9Q37 23 20 34Z", "#1591bd");
        line("M21 28Q34 18 40 8", "#fff", 1.6);
        path("M26 36Q19 48 8 40Q19 44 21 34Z", gold, ink, 1);
        star(28, 10, 4, "#83ffff");
      } else if (sun) {
        path(
          "M13 27 19 18 23 20 25 12 43 3 36 22 28 24 30 28 21 35Z",
          gold,
          ink,
        );
        path("M18 29 43 3 34 20 26 22 28 27 20 33Z", "#f27332");
        path("M18 29 23 23 26 13 43 3Z", pale);
        line("M20 28 36 12", "#fffdea", 2);
        star(16, 10, 6);
        star(39, 28, 4);
      } else {
        path("M13 28 31 10 44 4 38 17 20 35Z", "#edfaff", ink);
        path("M17 31 42 6 37 16 20 34Z", "#80a4c8");
        line("M19 30 32 17", "#566d96", 1.3);
        star(38, 24, 3, "#d6f7ff");
      }
      path(
        sun
          ? "M4 17 14 24 14 20 27 33 23 33 31 44 20 39 16 33 9 28Z"
          : "M6 22 11 21 27 37 26 42 20 39 9 28Z",
        gold,
        ink,
      );
      line("M10 24 24 38", pale, 1.8);
      gem(17, 31, 4, sun ? "#ff9a60" : "#69f7ff", sun ? "#c12135" : "#2167a8");
      break;
    }
    case "túnica":
      path(
        "M16 6 24 9 32 6 42 12 45 23 36 26 33 21 37 41 24 44 11 41 15 21 12 26 3 23 6 12Z",
        "#4284c5",
        ink,
      );
      path("M24 16 33 8 31 18 36 40 25 42Z", "#224b88");
      path("M15 6 24 10 33 6 24 20Z", "#102e50", ink);
      line(
        "M15 7 24 20 33 7M5 20 13 23M43 20 35 23M13 38 24 41 35 38",
        pale,
        2,
      );
      line("M12 12 8 16M18 31 17 36", "#96d6ed", 2);
      path("M14 24H34V29H14Z", "#833e35", ink);
      path("M21 23H27V30H21Z", gold, ink, 1);
      break;
    case "colete de couro":
      path(
        "M12 6 19 4Q24 19 29 4L36 6Q33 15 40 20L35 40 24 44 13 40 8 20Q15 15 12 6Z",
        "#ad5638",
        ink,
      );
      path("M24 15 33 7 33 18 38 21 34 38 24 42Z", "#703138");
      line("M12 7Q16 17 9 20M36 7Q32 17 39 20M14 37 24 40 34 37", "#ed984d", 2);
      path("M15 6 19 5 24 13 29 5 33 6 24 21Z", "#ffc378", ink, 1.4);
      line("M21 21 27 24M27 21 21 24M21 26 27 29M27 26 21 29", "#ffdb90");
      path("M12 30H36L35 36H13Z", "#583035", ink);
      path("M20 30H28V36H20Z", gold, ink, 1);
      for (const x of [15, 33])
        for (const y of [22, 27]) oval(x, y, 1.3, 1.3, pale);
      break;
    case "cota de aço":
      path("M8 15 15 5H33L40 15 35 40 24 45 13 40Z", "#7895b6", ink);
      path("M24 14 37 12 34 39 24 43Z", "#44577e");
      for (let j = 0; j < 3; j++) line(`M14 ${28 + j * 4}l10 4 10-4`, ink, 2);
      path("M10 14 16 8 24 14 32 8 38 14 35 26 24 32 13 26Z", "#c6e5f3", ink);
      path("M24 15 36 12 34 25 24 30Z", "#7899c5");
      path(
        "M2 20 5 10 15 7 19 13 13 22ZM46 20 43 10 33 7 29 13 35 22Z",
        "#94b7d5",
        ink,
      );
      line("M5 17 7 12 14 10M43 17 41 12 34 10", "#f8ffff", 2.1);
      line("M4 20 12 21M44 20 36 21M15 37 24 41 33 37", gold, 2);
      gem(24, 22, 5, pale, bronze);
      break;
    case "poção":
    case "poções":
      path("M18 7H30V17C47 27 41 44 24 44S1 27 18 17Z", "#bcefff", ink, 2.2);
      path("M12 26Q18 22 25 26T36 25C42 39 24 45 15 38Q9 33 12 26Z", "#c02b58");
      path("M12 26Q19 22 26 26T36 25Q32 36 14 36Q10 32 12 26Z", "#fa4568");
      oval(24, 26, 12, 2.5, "#ff8f98");
      path("M17 4H31L29 12H19Z", "#ac6236", ink);
      path("M15 10H33V15H15Z", gold, ink);
      line("M19 6H25M17 12H27", pale, 1.6);
      line("M18 21Q11 26 14 31", "#fff", 2.6);
      star(31, 32, 3.5);
      break;
    case "gel de slime":
      path(
        "M23 5C20 13 6 19 6 31C6 47 42 48 42 30Q42 20 33 17L33 23Q26 20 23 5Z",
        "#119994",
        ink,
        2,
      );
      path(
        "M23 9C21 15 8 21 9 30Q10 39 26 36Q36 34 32 25Q24 22 23 9Z",
        "#4aefbe",
      );
      line("M19 18Q12 23 13 28", "#e0ffff", 3);
      oval(29, 30, 2, 2, "#dcffe9");
      oval(36, 9, 3, 3, "#81f5cf", ink);
      break;
    case "cristal azul":
      art += '<g transform="rotate(22 24 24)">';
      gem(24, 24, 16, "#57eeff", "#2567cd");
      art += "</g>";
      star(11, 12, 5, "#d0ffff");
      star(37, 33, 4);
      break;
    case "badalo de cristal":
      oval(31, 9, 6, 6, gold, ink);
      oval(31, 9, 2.5, 2.5, ink);
      path("M26 11 33 14 24 33 15 28Z", gold, ink);
      line("M27 14 21 26", pale, 2);
      gem(18, 31, 11, "#cfa3ff", "#6439b5");
      path("M12 21 16 17 29 24 28 29Z", gold, ink);
      star(34, 32, 5);
      break;
    case "núcleo de cristal":
      path(
        "M24 2 30 9 40 8 39 19 46 25 38 31 38 40 29 39 24 46 18 39 8 40 9 31 2 25 9 19 8 8 18 9Z",
        "#79639b",
        ink,
      );
      oval(24, 24, 16, 16, "#312d61", gold, 1.7);
      gem(24, 24, 10, "#f4baff", "#933eeb");
      star(15, 15, 4, "#fff");
      star(34, 31, 3);
      break;
    case "presa de lobo":
      path("M10 43Q24 30 17 12L23 4 39 9Q41 35 10 43Z", "#c68e65", ink, 2);
      path("M14 40Q24 29 19 16L34 20Q31 32 14 40Z", "#ffe6b1");
      path("M18 36Q25 26 21 17L27 20Q26 30 18 36Z", "#fffbed");
      path("M16 10 40 16 38 22 17 17Z", gold, ink);
      gem(28, 16, 4, "#78eaff", "#3888c9");
      break;
    case "runa do eco":
      path("M8 13 19 4 35 6 42 15 39 35 27 44 10 40 5 29Z", "#6f619f", ink, 2);
      path(
        "M12 15 20 8 33 10 37 16 35 33 26 39 13 36 9 28Z",
        "#39335d",
        ink,
        1,
      );
      line("M15 26 24 13 32 24 24 34 19 26 24 21 26 25", "#8affef", 2.8);
      line("M11 12 19 6 30 7", "#c6baf7", 1.8);
      star(35, 13, 5);
      break;
    case "moedas":
    case "moeda":
    case "ouro":
      for (let i = 0; i < 3; i++) {
        oval(18, 36 - i * 6, 15, 6, bronze, ink);
        oval(18, 33 - i * 6, 15, 5, gold, ink);
        line(`M6 ${33 - i * 6}q4 3 13 3`, pale);
      }
      oval(31, 22, 14, 15, bronze, ink);
      oval(30, 20, 14, 15, gold, ink);
      oval(30, 20, 10, 11, "#e08c24", pale, 1.6);
      path("M30 11 36 20 30 29 24 20Z", pale);
      path("M30 11 36 20 30 29Z", gold);
      star(17, 12, 5, "#fff");
      break;
    case "Laço de Nilo":
      path("M20 22L9 42L19 39L22 45L26 25L35 44L36 36L45 37L28 20Z","#bb365f",ink);
      path("M23 18Q2 -3 5 21Q6 34 24 23Q46 35 43 14Q42 3 23 18Z","#ff7390",ink);
      line("M9 16L24 21L38 15",pale,2);gem(24,21,8,"#adffff","#248aaa");star(34,7);break;
    default:
      path("M7 15 24 6 41 15V34L24 43 7 34Z", "#98613b", ink);
      line("M7 15 24 24 41 15M24 24V42M14 11 32 20V37", pale, 2);
  }
  return `<svg class="item-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
}
