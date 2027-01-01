# As duas janelas · V0.73

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v73/) · [Comparar as versões](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v73/provas.html) · [V0.72](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v72/)

## Decisão e escopo

A base foi eryndor-v72 em ead1588. A revisão por histórico e código cobriu Elden e bosque, costa e porto, mina, Vale, Cripta e Solar, Bruma e Observatório, Pinheiros, Estradas, Serra e Gruta e Castelo. A feira de Aster recebeu a V0.72, Elden a 71, Âmbar e Lúmen a 70, a guarda do castelo a 69, Serra e Gruta a 68 e Cripta e Solar a 67. O Observatório já tinha uma arena própria desde a 62. O Eco ainda repetia um círculo e o mapa de Cora acabava na leitura de uma carta. Essa sequência permitia testar ambos os juramentos com efeitos visíveis nas duas vilas. Mudar os três chefes de uma vez aumentaria o risco de regressão sem a mesma cobertura. A próxima revisão pode voltar às saídas da Mina e aos trajetos de iniciantes.

## Participação acumulada na mesma versão

Cada link detalha as mudanças, substituições, verificações e limites da função. A direção coordenou oito especialidades em grupos sucessivos. A revisão de mundo interrompida foi retomada e concluída.

| Função | Resultado e evidência |
|---|---|
| [01 · Integração](01.md) | Migração, datas do duelo e proteção das entregas em 180 combinações de partida |
| [02 · Arte e som](02.md) | Duas silhuetas, preparação e reação, 28 poses e medições isoladas dos sete efeitos |
| [03 · Mundo](03.md) | Fim do salto de 78 px nas cercas, novos marcos das pousadas e sinalização do abrigo |
| [04 · Combate](04.md) | O Eco alterna faixa inclinada, círculo e X. A primeira luta preserva os ataques antigos |
| [05 · NPCs](05.md) | Ari, Zel e Cora acompanham o sinal. A pena percorre o atlas sem saltar entre estrelas |
| [06 · História](06.md) | A carta dá início a um enigma diferente conforme a vila que ficou sem farol |
| [07 · Economia](07.md) | O bônus de 20% do XP base só vale nas vitórias seguintes contra o Eco |
| [08 · Interface](08.md) | Guia do duelo, indicação de caminho pelas cercas e objetivos em nove dimensões de tela |
| [09 · Testes](09.md) | Falhas de escrita, repetição de toques, memória após recarga e vitória no dia seguinte |

## Percursos e limites

O Chromium emulou uma tela de 360 × 740 com toque para interações e teclado para caminhar e lutar. Os perfis sintéticos de nível 20 começam em Elden, com o primeiro Vésper já vencido e um juramento escolhido. Não foram injetadas posições nos percursos. O teste de colisões usa posições controladas separadamente.

Na montagem inicial 54290c56, o rosto ficava atrás da placa e o herói podia esconder a brecha. Na revisão 8f55c980, repetimos 103 suítes Node, 9.603 verificações de mundo, o teste gráfico de 670.668 pontos e a migração offline com as duas versões. Uma tentativa de esquiva falhou durante a captura do círculo. Mudamos o teste para iniciar o movimento antes da captura e medir a margem antes do golpe. Os tempos do jogo ficaram iguais.

A rota Cedro → Sol confirmou três reversões de gravação e preservou os 276 XP após recarregar, com 230 de base e 46 do sinal. Não há medição de FPS em iPhone, escuta em alto-falante real ou avaliação completa do equilíbrio no início do jogo. O efeito de aviso pode terminar após recuar para a ponte. O teste de áudio não inclui a trilha. As demais regiões não foram percorridas nesta versão.

## Como repetir

Com Python, Playwright, NumPy, Node e Chromium em `/tmp/chromium`, mantenha as duas pastas lado a lado. Na V0.73 execute os seguintes comandos.

```sh
python montar.py
python montar.py --check
for f in qa/*.cjs; do node "$f" || exit 1; done
python qa/arte73.py /tmp/chromium /tmp/poses73.png
python qa/mundo73.py "file://$PWD/index.html"
python qa/referencia73.py
python qa/janelas73.py
python qa/inverso73.py
```

Para a migração, sirva a pasta pai em localhost com `python -m http.server 8774` e rode `python qa/origem73.py http://127.0.0.1:8774/eryndor-v` dentro da V0.73. A galeria publicada preserva também duas capturas anteriores aos ajustes. A V0.72 continua disponível em sua própria pasta e o índice da raiz foi preservado.

## Resultado final

A rota Elden → Estradas → Bruma → Observatório → Castelo → Sol → Cedro → Elden passou na montagem 8f55c980, incluindo falha ao retirar e montar a lente, resposta errada, nova tentativa, memória após a entrega, salvamento antigo inalterado e volta sem rede. Nas três esquivas, o teste registrou respectivamente 190, 137 e 207 ms de aviso restantes ao terminar o deslocamento. Esses valores são desta partida, não estimativas de latência do celular. Conferimos a placa e a posição da barra na nova captura. As 25 imagens da galeria abriram em 375 × 667 e o toque ampliou a prancha final.
