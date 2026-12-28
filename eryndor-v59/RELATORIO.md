# V0.59 • Correio da Mata

[Jogo](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v59/) · [Comparativo de 18 imagens](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v59/provas.html) · [Versão anterior](https://github.com/renatocaririaal-create/meu-jogo-2d/tree/63429360fa831259f86ed8958f5a857a4439d752/eryndor-v58)

## 28 de dezembro de 2026

Parti da V58 testada, com index da pasta numerada conferido byte a byte contra o Pages. A revisão do histórico mostrou o porto e a ponte na V58, Aster e o castelo de Bruma na V57, Trevo e a mina nas duas anteriores. Para esta versão priorizei o ramal oeste das Estradas e Pinheiros, onde a patrulha podia esvaziar a trilha antes da chegada. O percurso permite combinar exploração, combate, entrega e comércio sem alterar a geometria das masmorras. Lúmen, vila, interiores, Gruta e salas de Gelo, Solar e Vésper seguem sem remodelação nesta versão. A redação dos objetivos foi revista em tela de celular.

## Equipe e evidências por melhoria

A integração retomou o trabalho interrompido da mesma V59. O agente 01 coordenou as outras oito funções em grupos. As fichas distinguem simulação, inspeção visual e caminhada real.

| Responsável | Comparativos, decisões e limites |
|---|---|
| 01 · direção e integração | [Migração, reativação da toca e serviços simultâneos](01.md) |
| 02 · arte e som | [Silhuetas, oito fases e áudio medido separadamente](02.md) |
| 03 · mundo | [Posto, pegadas, papéis e área de interação](03.md) |
| 04 · gameplay | [Duplas, saltos, recuo e punição do erro](04.md) |
| 05 · NPCs | [Turnos, gestos e memória de Dália](05.md) |
| 06 · roteiro | [Duas ordens de descoberta, entrega e reencontro](06.md) |
| 07 · economia | [Desconto, validação de estoque e vendas](07.md) |
| 08 · interface | [Direção, prioridades e registro](08.md) |
| 09 · QA | [Desistência, falhas de armazenamento, recompensa e recarga](09.md) |

## Reprodução

Execute na pasta da versão com Python, Playwright, Chromium e Node disponíveis. Use outro terminal para os testes com o servidor ativo. Para comparar a referência, sirva a pasta anterior em outra porta e passe before ao final de postal.py.

```
python montar.py
python montar.py --check
python -m http.server 8859 --bind 127.0.0.1
```

```
python qa/postal.py http://127.0.0.1:8859/ /tmp/chromium
python qa/descoberta59.py http://127.0.0.1:8859/ /tmp/chromium
python qa/resina.py http://127.0.0.1:8859/ /tmp/chromium
python qa/pelo59.py /tmp/chromium
node qa/toca59.cjs
node qa/parada59.cjs
node qa/matilhas59.cjs
node qa/cartas59.cjs
node qa/caravana59.cjs
node qa/lente.cjs
```

Chromium 158 em 393 × 710, perfil preparado de nível 20 sem coordenadas, teclas para caminhar e toques nos botões. Os registros de postal.py mostram zona, x, y, vida, moedas, etapa e feras locais com distância e preparação. Os caçadores também podem causar dano. O ensaio de resina rodou na montagem 4511a977 antes da troca dos símbolos diagonais. As duas rotas postais foram repetidas na 14928981.

Não aferimos FPS em aparelho, áudio em alto-falante, campanha completa ou equilíbrio inicial. Os personagens ainda podem sobrepor parte do lobo ou do telhado do pórtico. A loja comum a Aster, Serra e Estradas foi exercitada em Node. Não fizemos compra em cada cidade no navegador. A próxima prioridade sugerida é variar as salas das masmorras e revalidar os caminhos até os chefes.

## Saídas de teste

### r58

```
posto [7, 250.14720000000094, 591.358399999999, 488, 56, None, [[27, 729, -0.0], [28, 400, -2]]]
entrada [6, 952, 478, 488, 56, None, [[2, 531, -0.0], [22, 760, 0], [24, 554, 45]]]
trilha [6, 899.9999999999993, 342.8000000000003, 488, 56, None, [[2, 503, 68], [22, 733, 0]]]
toca [6, 837.5999999999988, 342.8000000000003, 488, 56, None, [[2, 433, -2], [22, 674, 0]]]
lobo [6, 797.7367999999982, 342.8000000000003, 488, 56, None, [[22, 636, 0]]]
bolsa [6, 797.7367999999982, 289.06320000000034, 488, 56, None, [[22, 655, 0]]]
ataque [6, 797.7367999999982, 289.06320000000034, 488, 56, None, [[22, 568, -0.0]]]
volta [7, 229.79999999999993, 590, 488, 56, None, []]
OK
```

### final59

```
posto [7, 251.88400000000073, 586.1792000000003, 488, 56, 0, [[27, 647, -2], [28, 386, -2]]]
pedido [7, 251.88400000000073, 586.1792000000003, 488, 56, 0, [[27, 653, -2], [28, 390, -2]]]
entrada [6, 952, 478, 488, 56, 1, [[0, 581, 0], [2, 552, -2], [22, 760, 0]]]
trilha [6, 899.9999999999985, 344.52640000000014, 488, 56, 1, [[0, 471, -0.0], [2, 426, -2], [22, 733, 0]]]
toca [6, 837.5895999999981, 344.52640000000014, 488, 56, 1, [[0, 419, -0.0], [2, 363, -2], [3, 22, 0], [22, 673, 0]]]
lobo [6, 797.7263999999974, 344.52640000000014, 488, 56, 1, [[0, 387, -0.0], [2, 307, 51], [3, 32, 38], [22, 635, 0]]]
bolsa [6, 797.7263999999974, 289.06320000000034, 488, 56, 1, [[0, 403, -0.0], [2, 299, -0.0], [3, 64, -0.0], [22, 655, 0]]]
ataque [6, 797.7263999999974, 289.06320000000034, 488, 56, 1, [[0, 342, -2], [22, 655, 0]]]
Vida do lobo 305 0
carta [6, 797.7263999999974, 289.06320000000034, 488, 56, 1, [[0, 342, -2], [22, 655, 0]]]
volta [7, 228.0632, 590, 488, 56, 2, [[4, 138, 0]]]
entrega [7, 228.0632, 590, 488, 56, 2, [[4, 134, 0]]]
fim [7, 228.0632, 590, 488, 56, 3, [[4, 133, 43]]]
OK
```

### alt59

```
Praça [0, 320, 355, 0, 10, 56]
Bolsa [6, 799.4735999999975, 290.8000000000004, 0, 10, 56]
Falha na coleta [6, 799.4735999999975, 290.8000000000004, 0, 10, 56]
Reabertura [6, 799.4735999999975, 290.8000000000004, 2, 10, 56]
Posto [7, 236.72639999999993, 590, 2, 10, 56]
Falha na entrega [7, 236.72639999999993, 590, 2, 10, 56]
Reabertura [7, 236.72639999999993, 590, 3, 8, 56]
Entrega [7, 236.72639999999993, 590, 3, 8, 56]
OK
```

### resina59

```
entrada [6, 952, 478, 488, None, None]
trilha [6, 702.4103999999965, 613.1896000000013, 488, None, None]
investida [6, 702.4103999999965, 613.1896000000013, 488, None, 'mira']
impacto [6, 702.4103999999965, 557.7264000000006, 488, None, 'rachou']
livre [6, 702.4103999999965, 609.7160000000014, 488, 1, None]
pinha [0, 320, 463.99999999999955, 488, 2, None]
OK • migração, trilha, investida, entrega offline e retorno
```

### matilhas59.out

```
{ y: 424, overlap: 0, close: 0, bad: 0, n: [ 7, 6 ], damage: 144 }
{ y: 210, overlap: 0, close: 0, bad: 0, n: [ 7, 6 ], damage: 144 }
{ y: 686, overlap: 0, close: 0, bad: 0, n: [ 7, 6 ], damage: 144 }
miss OK
hit OK
hunter OK
dash OK
leave OK
dupla 22 { close: 0, both: 0 }
dupla 24 { close: 0, both: 0 }
Toca 3, salto, erro e recuperação comum OK
```

### cartas59.out

```
OK • duas ordens de descoberta, distância, prêmio recusado e repetição
```

### toca59.out

```
OK rollback, limite de tentativas, uma única toca, vida da fera ferida
```

### caravana59.out

```
OK • entrega única, oferta antiga, 12 ofertas, estoque, venda e limites
```
