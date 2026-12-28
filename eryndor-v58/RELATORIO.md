# V0.58 • Maré de vidro

[Comparar as duas versões](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v58/provas.html) · [Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v58/) · [Referência V0.57](https://github.com/renatocaririaal-create/meu-jogo-2d/tree/69de9dce66046fa4ae8da37a8350496d5cc1ab11/eryndor-v57)

## Escolha do trabalho

Aster e o Arsenal de Bruma receberam a V57. Trevo, a mina, as rotas costeiras e as masmorras vieram nas anteriores. Na revisão do histórico, o vazio da praia oriental persistia apesar da rota do Mirante. Na ponte de Elden a aglomeração afeta a primeira luta. Selecionamos esses dois pontos porque permitem comparar trajetos curtos, observar a resposta dos monstros e testar os efeitos de uma escolha tanto antes como depois do fim da missão antiga. Redesenhar salas de Gelo, Solar e Vésper exigiria revalidar chefes e passagens. Ficam para outra rodada, junto com a exploração em Pinheiros, Serra e Bruma.

## Participação e provas

Cada ficha separa as mudanças, revisões e limites. O agente 01 integrou os demais em grupos de até três.

| Agente | Ficha de trabalho |
|---|---|
| 01 • direção | [Integração, migração e cache](01.md) |
| 02 • arte | [Casco-Rei, movimentos e medição de áudio](02.md) |
| 03 • mundo | [Naufrágio, rastros e piso da ponte](03.md) |
| 04 • combate | [Separação, ataques alternados e flanqueamento](04.md) |
| 05 • NPCs | [Turnos, gestos e memória](05.md) |
| 06 • história | [Dedicatória, decisão e reencontro](06.md) |
| 07 • economia | [Preço, cura e transações](07.md) |
| 08 • interface | [Ordem de avisos, rótulos e direção](08.md) |
| 09 • testes | [Rota tardia, falhas de disco e reabertura](09.md) |

## Reprodução

Na pasta numerada, monte com Python, inicie o servidor e execute os testes em outro terminal na mesma pasta. Substitua /tmp/chromium pelo executável local. Para a referência, use o servidor da V57 em outra porta e adicione before no fim de cada chamada de mare.py. O script usa teclado para caminhar e toques nos botões. Perfis preparados sem coordenadas, nível 20. As reaberturas usam a partida gravada. Não usamos teletransporte.

```
python montar.py
python montar.py --check
python -m http.server 8982 --bind 127.0.0.1
```
```
python qa/mare.py http://127.0.0.1:8982/ /tmp/chromium praia
python qa/mare.py http://127.0.0.1:8982/ /tmp/chromium ponte
python qa/recife58.py http://127.0.0.1:8982/ /tmp/chromium
python qa/pincas.py /tmp/chromium
node qa/ponte58.cjs
node qa/turnos58.cjs
node qa/lente.cjs
node qa/receita.cjs
```

Chromium 158 emulado, 393 × 710. A visita incluiu praça, Estradas, Âmbar, ponte e entrada do Bosque. A cura muda em todas as regiões, mas foi medida em Âmbar. Não houve campanha integral, teste em iPhone físico, audição nos alto-falantes ou medição de FPS. As figuras ainda podem se aproximar muito na ponte e a interface pode omitir nomes em grupos densos. O saldo após o combate varia com a duração da luta. Não inferimos equilíbrio de nível 1 a partir do perfil avançado.

## Registros de execução

mare.py imprime x, y, etapa de Âmbar, vida e moedas. recife58.py imprime também a lente, estoque e potência. A montagem 21c23f2e inclui a segunda correção das boias e a prioridade do aviso de ataque sobre o nome da raiz.

### re57

```
casco [874.1688000000046, 355, 1, 480, 56]
faixa [874.1688000000046, 355, 1, 476, 56]
praia [988.5584000000049, 391.38960000000003, 2, 476, 56]
OK
```

### ponte.57

```
ponte [625.0424000000017, 355, 0, 480, 56]
bando [772.3688000000028, 355, 0, 480, 56]
luta [772.3688000000028, 355, 0, 480, 69]
OK
```

### ultima.58

```
casco [874.1480000000056, 355, 1, 480, 56]
faixa [874.1480000000056, 355, 1, 476, 56]
praia [990.2744000000072, 391.3999999999999, 2, 476, 56]
lente [990.2744000000072, 391.3999999999999, 2, 476, 56]
escolha [728.5480000000051, 391.3999999999999, 2, 480, 56]
memoria [728.5480000000051, 391.3999999999999, 2, 480, 56]
nilo [322.96880000000436, 322.0736000000003, 2, 480, 56]
boia [322.96880000000436, 322.0736000000003, 2, 480, 50]
OK
```

### ponte.58

```
ponte [625.0424000000015, 355, 0, 480, 56]
bando [772.3480000000028, 355, 0, 480, 56]
luta [772.3480000000028, 355, 0, 480, 63]
OK
```

### recife2.58

```
Praça [320, 355, 240, 0, 3, 50, 56]
s !!crossing [320, 535.2528000000011, False]
s p.y>=307 [550, 317.51599999999956, False]
a !!crossing [104.5368000000014, 317.51599999999956, False]
d p.x>=1020 [1021.453600000007, 355, True]
s p.y>=390 [1021.453600000007, 393.1368000000004, True]
Lente [1021.453600000007, 393.1368000000004, 240, 0, 3, 50, 56]
Falha na retirada [1021.453600000007, 393.1368000000004, 240, 0, 3, 50, 56]
a p.x<=731 [728.5376000000059, 393.1368000000004, True]
Falha na escolha [728.5376000000059, 393.1368000000004, 240, 1, 3, 50, 56]
Recife [728.5376000000059, 393.1368000000004, 240, 3, 4, 55, 56]
Falha na cura [728.5376000000059, 393.1368000000004, 240, 3, 4, 55, 56]
Cura [728.5376000000059, 393.1368000000004, 295, 3, 3, 55, 56]
d p.x>=1018 [1019.7376000000079, 393.1368000000004, True]
a p.x<=335 [331.64240000000393, 393.1368000000004, True]
w p.y<=319 [331.64240000000393, 318.61040000000065, True]
Compra e reabertura [331.64240000000393, 318.61040000000065, 295, 3, 4, 55, 48]
OK
```

### audio58.log

```
../v57 ['0.0000', '0.0000', '0.0000', '0.0000', '0.0000', '0.0000']
. ['0.0000', '0.0657', '0.1412', '0.0659', '0.1329', '0.0000']
```
