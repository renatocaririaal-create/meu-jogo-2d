# As ruas de Aster · V0.57

[Comparativo móvel](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v57/provas.html) · [Referência V0.56](../eryndor-v56/) · [Teste de travessia](qa/travessia.py)

## 01 · Direção e programação central

Confirmei a base 0f7ce9a, montagem f45129af, e as nove funções. A escola do Trevo recebeu a aula na 56, a mina na 55 recebeu o autômato, e as versões 54 a 49 trabalharam rotas, porto, masmorras, Serra, Pinheiros, costa e Bruma. Mantive Aster nesta revisão pelo defeito específico das fachadas no extremo oposto ao Trevo e incluí o Castelo da Coroa. Refazer as colisões das três masmorras teria risco maior e exigiria outras campanhas. Não alterei os interiores das casas.

A primeira inspeção da V0.56 mostrou que a inclinação já vinha nos recortes de imagem. Substituí as chamadas de desenho pelos edifícios frontais do agente 02, alinhando cercas e mantendo os créditos do atlas. O movimento das pás entra depois da camada fixa. O Arsenal passou a usar o suporte de armas no lugar da segunda estante, preservando colunas e Biblioteca. Integrei os diálogos, a memória de Tova e a troca de técnica. A primeira montagem indicava Tova à direita mesmo após ultrapassá-la e o painel escondia o nome do Arsenal. Reposicionei o nome, fiz as setas responderem ao lado do destino e corrigi os cabeçalhos de Castelo e Gruta. Os registros dos agentes distinguem verificações isoladas e integradas.

## Revisões individuais

- [02 · Fachadas, armas, animação e áudio](02.md)
- [03 · Curvas, margens, praça e passagem](03.md)
- [04 · Técnicas, alcance e reserva](04.md)
- [05 · Memória e sinais de Tova](05.md)
- [06 · Correspondência na Biblioteca](06.md)
- [07 · Entrega do Frasco Estelar](07.md)
- [08 · Painel do Arsenal e navegação](08.md)
- [09 · Reversão e persistência](09.md)

## Limites e próximos testes

A estrada tem curvas e uma praça, mas ainda é um percurso longitudinal. Prioridades da próxima inspeção são separar nomes na ponte de Elden, avaliar a praia leste de Âmbar, examinar espaços vazios de Pinheiros, Bruma, Estradas e Serra e diferenciar os caminhos de Gelo, Solar e Vésper. Não houve medição de FPS, teste em iPhone físico, VoiceOver ou audição em alto-falantes.

## Reprodução

Servir cada pasta em uma porta própria. Com Python, Playwright e Node, executar da V0.57 e ajustar o caminho do navegador. As duas caminhadas começam em Elden com partidas sintéticas de nível 24 sem coordenadas. O teste técnico de falha começa no Arsenal em outro perfil. Não representa campanha completa.

```sh
python montar.py --check
for rota in feira castelo; do
  python qa/travessia.py http://127.0.0.1:8056/ /tmp/chromium "$rota" before
  python qa/travessia.py http://127.0.0.1:8057/ /tmp/chromium "$rota"
done
python qa/arsenal_limites.py http://127.0.0.1:8057/ /tmp/chromium
node qa/arsenal.cjs
node qa/frasco.cjs
```

## Registros locais da montagem 2502afa4 e da referência
```text
feira.56
curva [1, 825.6424000000037, 343, 0, 540, 3, '']
praca [1, 2177.580000000015, 343, 0, 540, 3, 'Lira']
tova [1, 2371.7064000000223, 343, 0, 540, 3, 'Tova']
moinho [1, 2510.3592000000285, 343, 0, 540, 3, '']
cogumelo [1, 2621.2856000000306, 343, 0, 540, 3, '']
goblin [1, 2961.012000000042, 343, 0, 540, 3, '']
casa [1, 3051.1384000000457, 343, 0, 540, 3, '']
OK migração, percurso, persistência offline
feira.final
curva [1, 825.6320000000039, 343, 0, 540, 3, '']
praca [1, 2175.8640000000155, 343, 0, 540, 3, 'Lira']
tova [1, 2371.7168000000174, 343, 0, 540, 3, 'Tova']
moinho [1, 2510.380000000021, 343, 0, 540, 3, '']
giro [1, 2510.380000000021, 343, 0, 540, 3, '']
cogumelo [1, 2621.3168000000232, 343, 0, 540, 3, '']
goblin [1, 2961.032800000034, 343, 0, 540, 3, '']
casa [1, 3051.1696000000356, 343, 0, 540, 3, '']
retorno [1, 2389.064000000014, 343, 0, 540, 3, 'Tova']
OK migração, percurso, persistência offline
castelo.56
biblioteca [10, 345.47360000000015, 318.2840000000004, 0, 540, 3, 'Biblioteca']
armas [10, 754.5264000000038, 318.2840000000004, 0, 540, 3, 'Arsenal']
painel [10, 754.5264000000038, 318.2840000000004, 0, 540, 3, 'Arsenal']
OK migração, percurso, persistência offline
castelo.57
biblioteca [10, 345.4839999999997, 318.2632000000003, 0, 540, 3, 'Biblioteca']
carta [10, 345.4839999999997, 318.2632000000003, 0, 540, 3, 'Biblioteca']
armas [10, 754.5368000000037, 318.2632000000003, 0, 540, 3, 'Arsenal']
painel [10, 754.5368000000037, 318.2632000000003, 0, 540, 3, 'Arsenal']
arco [10, 754.5368000000037, 318.2632000000003, 0, 540, 3, 'Arsenal']
OK migração, percurso, persistência offline
limites.final
Falha revertida • Espada, Adagas, saldo e controles preservados
Repetição e botão antigo inofensivos • Adagas, Arco
Recarga offline e partida V0.56 preservadas
48 combinações 11 casos inválidos
normal true false
longe false false
outro mapa false false
falta cogumelo false false
falta goblin false false
save antigo false false
falsa Tova false false
limite interno true false
```
