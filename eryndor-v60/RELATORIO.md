# V0.60 • Os dois abrigos

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v60/) · [Comparar 13 pares de capturas](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v60/provas.html) · [Base V0.59](../eryndor-v59/)

A V0.59 levou o correio às Estradas e a Pinheiros. As anteriores passaram pela ponte de Elden, Porto, Aster, Bruma, Trevo, Mina e Costa. Depois da revisão dos chefes na V0.53, Gelo e Solar ainda compartilhavam o formato de corredor. Escolhemos duas ramificações com saída pelo mesmo salão para criar exploração e recuo sem desviar a progressão. A reconstrução de Vésper, Serra e das demais regiões ficou fora desta rodada. A revisão de cobertura foi por código e histórico. Não caminhamos por todas as regiões.

## Participação e evidência

A direção coordenou a integração. Os demais agentes trabalharam em grupos sucessivos. Cada ficha abaixo registra resultados separados, alterações e substituições, defeitos encontrados, verificações, limites e próxima revisão.

| Função | Ficha e comparação |
|---|---|
| 01 | [Câmera, interação e migração](01.md) |
| 02 | [Rei, Serpente, fases e medição de som](02.md) |
| 03 | [Duas salas, colisões e leitura](03.md) |
| 04 | [Ataques simultâneos, recuo e retorno](04.md) |
| 05 | [Rotinas, gestos e memória](05.md) |
| 06 | [Inscrições, releituras e consequência](06.md) |
| 07 | [Bônus, proteção contra duplicação e escola](07.md) |
| 08 | [Pistas, combate e mapa](08.md) |
| 09 | [Percurso inverso, falhas de gravação e retomada](09.md) |

## Como repetir

Rode python montar.py e python montar.py --check. Sirva cada versão separadamente com python -m http.server. Execute os scripts a partir da V0.60 com Playwright e o caminho do seu Chromium. Use a URL da V0.59 no primeiro teste e da V0.60 nos outros.

```
python qa/abrigos.py URL59 CHROMIUM before
python qa/abrigos.py URL60 CHROMIUM
python qa/reverso60.py URL60 CHROMIUM
for f in qa/*60.cjs; do node "$f" || exit 1; done
```

Chromium 393 × 710, movimento por teclado e interação por toque. Partida sintética de nível 20 com quatro vitórias, sem modificar posição ou inimigos. Da praça de Elden pelas Estradas e Vale até as duas arenas, volta por Sena e Nilo. Nos dois testes de combate, ressonância 10, quatro talentos, nenhuma duplicação de XP e retorno à praça offline. Na ordem inversa as três falhas de escrita foram provocadas pelo teste. Não houve teste de Safari físico, campanha do zero, medição de FPS ou audição no alto-falante de um iPhone.

## Saídas reais na execução local

```
/tmp/r59
entrada1 [2, 346.53679999999997, 343, 480, None, None, 15]
selo1 [2, 471.32639999999947, 343, 480, None, None, 15]
aviso1 [2, 585.7264000000007, 343, 480, None, 'ring', 15]
brecha1 [2, 585.7264000000007, 343, 480, None, 'ring', 15]
ataque1 [2, 585.7264000000007, 343, 480, None, 'disk', 15]
entrada3 [3, 505.96879999999976, 343, 480, 2, None, 15]
selo3 [3, 469.56879999999984, 343, 480, 2, None, 15]
aviso3 [3, 587.4320000000008, 343, 480, 2, 'split', 15]
brecha3 [3, 587.4320000000008, 343, 480, 2, 'split', 15]
ataque3 [3, 587.4320000000008, 343, 480, 2, 'ray', 15]
sena [1, 1156.2839999999978, 343, 480, 10, None, 15]
mapa [1, 1156.2839999999978, 343, 480, 10, None, 15]
nilo [1, 657.125599999993, 343, 480, 10, None, 15]
OK • dois ecos, talentos, migração, retorno offline
/tmp/final60
entrada1 [2, 346.5263999999994, 343, 480, None, None, 15]
sala1 [2, 346.5263999999994, 164.46320000000006, 480, None, None, 15]
texto1 [2, 346.5263999999994, 164.46320000000006, 480, None, None, 15]
selo1 [2, 473.05279999999897, 344.7159999999999, 480, None, None, 15]
aviso1 [2, 585.7055999999984, 344.7159999999999, 480, None, 'ring', 15]
brecha1 [2, 585.7055999999984, 344.7159999999999, 480, None, 'ring', 15]
ataque1 [2, 585.7055999999984, 344.7159999999999, 480, None, 'disk', 15]
entrada3 [3, 505.9791999999989, 343, 480, 2, None, 15]
sala3 [3, 505.9791999999989, 492.0631999999996, 480, 2, None, 15]
texto3 [3, 505.9791999999989, 492.0631999999996, 480, 2, None, 15]
selo3 [3, 469.579199999999, 342.98960000000017, 480, 2, None, 15]
aviso3 [3, 585.7056000000009, 342.98960000000017, 480, 2, 'split', 15]
brecha3 [3, 585.7056000000009, 342.98960000000017, 480, 2, 'split', 15]
ataque3 [3, 585.7056000000009, 342.98960000000017, 480, 2, 'ray', 15]
sena [1, 1159.7471999999989, 343, 480, 10, None, 15]
mapa [1, 1159.7471999999989, 343, 480, 10, None, 15]
fim [1, 1159.7471999999989, 343, 488, 10, None, 15]
nilo [1, 657.1047999999981, 343, 488, 10, None, 15]
OK • dois ecos, talentos, migração, retorno offline
/tmp/revB.log
Elden [0, False, 480, 480, 0, 320, 355, True]
Templo Solar [1, 1461.6856000000125, 343]
Ler inscrição [3, 505.9895999999995, 492.0631999999993]
Copiar inscrição [3, 505.9895999999995, 492.0631999999993]
Falha Solar [0, False, 480, 480, 3, 505.9895999999995, 492.0631999999993, False]
Ler inscrição [3, 505.9895999999995, 492.0631999999993]
Copiar inscrição [3, 505.9895999999995, 492.0631999999993]
Retomada offline [2, False, 480, 480, 3, 505.9895999999995, 492.0631999999993, True]
Ler inscrição [3, 505.9895999999995, 492.0631999999993]
Voltar [3, 505.9895999999995, 492.0631999999993]
Sair [3, 121.23120000000013, 341.3047999999998]
Sena [1, 1158.031199999998, 343]
Voltar [1, 1158.031199999998, 343]
Cripta de Gelo [1, 523.6623999999956, 343]
Ler inscrição [2, 348.2632, 162.7472000000002]
Copiar inscrição [2, 348.2632, 162.7472000000002]
Falha Gelo [2, False, 480, 480, 2, 348.2632, 162.7472000000002, False]
Ler inscrição [2, 348.2632, 162.7472000000002]
Copiar inscrição [2, 348.2632, 162.7472000000002]
Retomada offline [3, False, 480, 480, 2, 348.2632, 162.7472000000002, True]
Ler inscrição [2, 348.2632, 162.7472000000002]
Voltar [2, 348.2632, 162.7472000000002]
Sair [2, 122.93680000000033, 344.7472000000003]
Sena [1, 1163.0424000000055, 343]
Reunir mapas [1, 1163.0424000000055, 343]
Receber bússola [1, 1163.0424000000055, 343]
Falha Sena [3, False, 480, 480, 1, 1163.0424000000055, 343, False]
Sena [1, 1163.0424000000055, 343]
Reunir mapas [1, 1163.0424000000055, 343]
Receber bússola [1, 1163.0424000000055, 343]
Prêmio [3, True, 488, 488, 1, 1163.0424000000055, 343, True]
Retomada offline [3, True, 488, 488, 1, 1163.0424000000055, 343, True]
Sena [1, 1163.0424000000055, 343]
Rever mapas [1, 1163.0424000000055, 343]
Voltar [1, 1163.0424000000055, 343]
Elden • fim [3, True, 488, 488, 0, 320, 490, True]
OK
```
