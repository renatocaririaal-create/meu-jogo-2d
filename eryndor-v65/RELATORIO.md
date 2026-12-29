# V0.65 • O recado do vento

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v65/) · [Comparar imagens](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v65/provas.html) · [Base V0.64](https://github.com/renatocaririaal-create/meu-jogo-2d/tree/5fd324fd6c790ac1f3ef30c57d2aa9d7889051eb/eryndor-v64)

## Escolha da região

Revisei as regiões pelo histórico e pelo código. Trevo, Aster e a estrada de acesso ficaram mais tempo sem trabalho conjunto. As últimas rodadas passaram por Âmbar, Pinheiros, Cripta e Templo, Serra e Gruta, Bruma, Castelo e Vésper, Elden e bosque, Mina e Lúmen. Preferi uma ligação entre as bifurcações, a escola e a feira a redesenhar masmorras recém-alteradas. Isso manteve as saídas estáveis e permitiu comparar dois trajetos desde a praça. A revisão geral não foi uma caminhada no mundo inteiro.

## Equipe e provas

O agente principal integrou oito especialistas em grupos. Cada relatório contém o comparativo e os testes da função.

- [01 • Direção e integração](01.md)
- [02 • Os bandidos das Estradas](02.md)
- [03 • Estradas de Elden](03.md)
- [04 · Combate nas Estradas](04.md)
- [05 • Iara e Nilo](05.md)
- [06 • O recado do vento](06.md)
- [07 • Economia e recompensas](07.md)
- [08 • Interface e orientação](08.md)
- [09 • Caminhada pelo norte e regressões](09.md)

## Reprodução da montagem d0b42653

Com Python, Playwright, Chromium em /tmp/chromium e Node, sirva a raiz do repositório em localhost na porta 8080. Rode na pasta da V0.65.

```sh
python montar.py
python montar.py --check
for f in qa/*.cjs; do node "$f" || exit 1; done
a=http://127.0.0.1:8080/eryndor-v64/
b=http://127.0.0.1:8080/eryndor-v65/
python qa/abas65.py "$a" "$b"
python qa/ventos65.py "$a" 64
python qa/ventos65.py "$b" 65
python qa/regressao65.py "$a" 64
python qa/regressao65.py "$b" final
python qa/mundo65.py "$b" fim65
python qa/hud65.py "$b"
python qa/arte65.py
```

As duas rotas usam perfis sintéticos, teclado para caminhada e toque nas ações, sem teletransportar o jogador. O ensaio do giro afasta a patrulha no perfil inicial. O da feira mantém as patrulhas normais. Percorremos Elden, Estradas, Mirante, Trevo, Aster e Feira da Lua. A cura na Cripta e no Templo foi testada em código. As outras regiões não foram percorridas nesta rodada. O painel de poses não é uma gravação. Áudio medido isoladamente, sem avaliação auditiva em iPhone. Não há aferição de desempenho físico.
