# V0.72 · O manifesto da Lua

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v72/) · [Galeria comparativa](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v72/provas.html) · [V0.71](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v71/)

Partimos da pasta eryndor-v71, commit d973c8c. O histórico mostra Elden e bosque na 71, Âmbar e Lúmen na 70, Castelo e Bruma na 69, Serra e Gruta na 68, Cripta e Solar na 67, Pinheiros na 66, Estradas e Aster na 65 e Mina na 64. O diagnóstico geral foi por código e histórico. Retomamos o Vale pela repetição dos ataques e pelo caminho longo com poucos pontos de referência. A reforma das arenas de Vésper exigiria revalidar outra sequência de chefes. Fica como candidata para a próxima rodada.

## Participação

A direção integrou as oito frentes especializadas em grupos sucessivos. As revisões retomaram o trabalho da mesma versão. Os relatórios individuais registram as trocas, testes, limites e próximos passos. A lógica anterior de perseguição da feira deu lugar às três táticas. O atlas, o Frasco Estelar, as 90 moedas e as missões antigas foram preservados.

- [01 · Programação central, migração e integração](01.md)
- [02 · Arte, movimentos e medições de áudio](02.md)
- [03 · Fachadas, caminhos e colisões](03.md)
- [04 · Combate, esquiva e dano](04.md)
- [05 · Feirantes, gestos e memória](05.md)
- [06 · Pistas, erro e consequências](06.md)
- [07 · Recompensas e proteção do saldo](07.md)
- [08 · Interface e controles](08.md)
- [09 · Regressão, gravação e repetição](09.md)

## Reprodução

Use Python com Playwright, Chromium em /tmp/chromium e Node com Playwright. A suíte histórica usa a pasta v66 ou eryndor-v66 vizinha. Sirva a raiz do repositório com `python -m http.server 8000` e execute na pasta da V0.72.

```bash
python montar.py
python montar.py --check
url=http://127.0.0.1:8000/eryndor-v72/
python qa/lua72.py http://127.0.0.1:8000/eryndor-v71/ 71
python qa/lua72.py "$url" 72
python qa/origem72.py http://127.0.0.1:8000/eryndor-v
python qa/entregas72.py
python qa/regressao72.py "$url" 72
python qa/arte72.py /tmp/chromium /tmp/poses72.png
for f in qa/*.cjs; do node "$f" || exit 1; done
```

O percurso por teclado e toque começa em Elden com um perfil preparado de nível 20, sem mudar coordenadas por código. Cruza Estradas e Vale, passa por Tova, Cogumelo, Goblin, Bram e Ancião, recarrega offline e retorna a Nilo. A V0.72 também testa uma resposta errada, a entrega e a memória após nova recarga. O perfil facilita observar os golpes e não mede o equilíbrio para iniciantes.

A regressão de masmorras percorreu Estradas, Vale, Cripta de Gelo e Templo Solar até Ravi, incluindo a liga e a recarga offline. Foi feita na integração anterior ao ajuste da posição dos nomes dos portais. A montagem seguinte foi verificada em Aster. Não percorremos todas as demais regiões. Os testes não mediram FPS ou volume percebido em iPhone físico.

## Conferência final

Na montagem ea4130e9, repetimos o percurso até Nilo com recarga offline e conferimos os nomes dos portais no Vale. Os 97 testes Node passaram. A galeria abriu as 21 imagens no Chromium em 375 × 667 e o toque ampliou a última captura.
