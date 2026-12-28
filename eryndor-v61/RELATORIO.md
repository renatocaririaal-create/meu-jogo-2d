# V0.61 • O sino da travessia

[Jogo](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v61/) · [Galeria com ampliação](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v61/provas.html) · [Referência anterior](../eryndor-v60/) · [Primeira integração no GitHub](https://github.com/renatocaririaal-create/meu-jogo-2d/commit/1f845fa2124669f9fb6ee2cfa11b0036caab9f00)

## Escolha da região

A V0.60 abriu a Cripta e o Templo, com retorno pelo Vale. As anteriores passaram pelo correio em Pinheiros e Estradas, ponte de Elden e Porto, Aster e Bruma, Trevo, Mina e Costa. A revisão de cobertura foi feita pelo histórico e pelo código. A Serra ainda combinava pouca orientação na travessia com dois guardas de silhuetas parecidas. Era possível testar tanto a luta quanto o desfecho partindo da praça, sem reproduzir toda a campanha. A reforma de Vésper fica para outra rodada. A passagem sul das Estradas recebeu um marco, sem alterar o moinho nem a rota postal.

## Nove funções

Cada ficha registra mudanças em linhas separadas, o que foi substituído, revisões do protótipo, provas, limites e próximos refinamentos. A direção integrou os grupos. As frentes 02 a 04 retomaram os arquivos interrompidos da mesma versão.

| Responsável | Comparativo |
|---|---|
| 01 | [Programação, integração, save e marco](01.md) |
| 02 | [Armaduras, movimento, impacto e medição de áudio](02.md) |
| 03 | [Tablado, margens, mina, colisões e sino](03.md) |
| 04 | [Desarme, reação, perseguição e esquiva](04.md) |
| 05 | [Lia, Ivo, abrigo e memória](05.md) |
| 06 | [Missão, escolha e consequências](06.md) |
| 07 | [Partilha e segurança da bancada](07.md) |
| 08 | [Perigo, direção, placa e guia](08.md) |
| 09 | [Regressão, falha de escrita e toque](09.md) |

## Reprodução em Chromium

Montagem 3791d618. Use Python com Playwright, NumPy e Node. A partir da pasta da V0.61, sirva V0.60 e V0.61 em portas diferentes com python -m http.server. Substitua URL60, URL61 e CHROMIUM. O teste de retorno abre o próprio servidor em 8869 e usa /tmp/chromium.

```
python montar.py
python montar.py --check
for f in qa/*61.cjs; do node "$f" || exit 1; done
CHROMIUM=/tmp/chromium python qa/arte61.py
python qa/sinal61.py CHROMIUM
python qa/sino61.py URL60 CHROMIUM before
python qa/sino61.py URL61 CHROMIUM
python qa/retorno61.py
```

Partidas de teste de nível 20. Movimento por teclado e ações por toque no ramo do minério. Controle virtual no ramo dos peixes. Sem teletransporte. A galeria compara o caminho nos mesmos locais em 393 × 740, com variações de posição e tempo. A folha de monstros usa poses isoladas. A separação de Rui e Bancada foi revista nas imagens. Em grupos densos ainda pode haver sobreposição temporária entre os nomes de outros viajantes ou o herói e o nome do alvo.

Não houve campanha completa, teste em Safari físico, medição de FPS ou escuta nos alto-falantes do aparelho. A decoração junto ao rio é atravessável. Os resultados das regiões visitadas não se estendem aos mapas não percorridos.

## Saídas locais

```
V0.60 • caminho de referência
estrada [7, 550, 577.5056000000001, 480, 0, None, 'Falar • Breno']
aldeia [8, 550, 320.27359999999925, 480, 0, None, 'Aldeia da Névoa']
escudo [8, 707.7056000000022, 517.8735999999984, 480, 0, None, '']
ponte [8, 884.4848000000044, 517.8735999999984, 480, 4, None, '']
martelo [8, 988.4848000000056, 517.8735999999984, 480, 4, None, '']
sino [8, 988.4848000000056, 417.34719999999874, 480, 4, None, '']
torre [8, 988.4848000000056, 424.2735999999988, 480, 20, None, '']
volta [8, 548.2736000000015, 316.78960000000063, 480, 20, None, 'Aldeia da Névoa']
OK
V0.61 • missão e bancada
estrada [7, 550, 577.5160000000001, 480, 0, 0, 'Falar • Breno']
aviso [7, 550, 639.9056000000007, 480, 0, 0, 'Marco da Serra']
aldeia [8, 550, 318.53679999999986, 480, 0, 0, 'Aldeia da Névoa']
pedido [8, 550, 318.53679999999986, 480, 0, 0, 'Aldeia da Névoa']
escudo [8, 711.1791999999997, 512.6735999999992, 480, 0, 0, '']
ponte [8, 886.2528000000005, 512.6735999999992, 480, 4, 0, '']
martelo [8, 988.4952000000001, 512.6735999999992, 480, 4, 0, '']
sino [8, 988.4952000000001, 424.30479999999955, 480, 4, 1, 'Sino da ponte']
torre [8, 988.4952000000001, 420.8312000000016, 480, 20, 1, 'Sino da ponte']
volta [8, 546.4951999999976, 313.388800000002, 480, 20, 2, 'Aldeia da Névoa']
escolha [8, 546.4951999999976, 313.388800000002, 480, 20, 2, 'Aldeia da Névoa']
memoria [8, 546.4951999999976, 313.388800000002, 480, 20, 3, 'Aldeia da Névoa']
Forja [1, 1, 1, 'ore']
OK
OK • turnos, abrigo, sono, retorno e notícias
OK • relógio da Serra e invasão noturna
OK • carga única, bancada, limites e reversão das quatro escolhas
OK sete perfis, V60 preservada, quota, vitória sem gravação parcial
História 61 • marco, toque, falha, retorno, escolha e duas memórias OK
OK combate, ponte, sino, retorno, regiões, guia e placas
OK martelo, limite, dash, recuperação, morte
OK escudo, interrupção, retorno e erro
OK margens, som anterior e chamas laterais
OK integração do sino e sons, gravação de XP, falha e mudo
OK vitória de aliado sem XP duplicada
1 0.5 71
1 4 71
1 17 71
1 220 71
-1 0.5 71
-1 4 71
-1 17 71
-1 220 71
Quinas, trajeto de ida e volta e limites OK
2000 diagonais em 1 e 16 quadros e quatro reparos de posição OK
Sino em (997,426), raio aberto 44 e exclusividade da Serra OK
```
