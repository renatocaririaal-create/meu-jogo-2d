# V0.66 • A têmpera da mata

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v66/) · [36 imagens](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v66/provas.html) · [Base V0.65](https://github.com/renatocaririaal-create/meu-jogo-2d/tree/ab16e2920614e4a9fa34d26a5546d8d525a7d767/eryndor-v65)

## Escolha do percurso

A revisão do mapa pelo código e histórico mostrou Estradas, Trevo e Aster na V0.65, Mina, Lúmen e Âmbar na V0.64, bosque e ponte na V0.63, Bruma e Castelo na V0.62, Serra e Gruta na V0.61 e Cripta e Templo na V0.60. Pinheiros recebeu o correio na V0.59. A ligação com a forja aproveita uma caçada existente e leva uma decisão de equipamento para todas as regiões que usam esquiva ou contra-ataque. Mantive a malha de saídas e o bônus anterior da raposa para reduzir o risco de travar partidas.

## Participação e evidências

A direção integrou os especialistas em grupos sucessivos. A verificação 09 foi retomada com a mesma montagem. Cada página abaixo registra diferenças, testes e pendências por função.

- [01 • Integração e partidas](01.md)
- [02 • Guardião de resina](02.md)
- [03 • Da chaminé à clareira](03.md)
- [04 • O guardião de resina](04.md)
- [05 • Téo e Nara](05.md)
- [06 • A têmpera da mata](06.md)
- [07 • Técnicas e balcão de Rui](07.md)
- [08 • Leitura da investida e da técnica](08.md)
- [09 • Regressões na Forja de Elden](09.md)

## Reprodução • 2def7eff

Com Python, Playwright, Node e Chromium em /tmp/chromium, sirva a raiz por localhost na porta 8080. Execute na pasta da V0.66.

```sh
python montar.py
python montar.py --check
for f in qa/*.cjs; do node "$f" || exit 1; done
a=http://127.0.0.1:8080/eryndor-v65/
b=http://127.0.0.1:8080/eryndor-v66/
python qa/aviso66.py "$a" "$b"
python qa/arte66.py
python qa/mundo66.py "$a" /tmp/chromium old66
python qa/mundo66.py "$b" /tmp/chromium fim66
python qa/pinha66.py "$a" 65
python qa/pinha66.py "$b" 66
python qa/pinha66.py "$b" precisa
python qa/qa66.py "$a" 65
python qa/qa66.py "$b" 66
python qa/hud66.py "$b"
```

Os 57 scripts de código passaram. As caminhadas usam perfis sintéticos de nível 20 com teclado e toque, sem teletransportar o jogador. A rota longa passa por Elden, Estradas, Santuário, clareira e Forja. O teste de mundo inclui a fogueira e o de Aparo começa com a pinha. O teste precisa simula uma gravação recusada no último golpe e repete a tentativa. A indicação de segundos na luta arredonda para cima. As brechas reais são de 3,2 e 4,4 segundos.

As demais regiões não foram percorridas nesta rodada. O teste de Téo e Nara verifica a lógica e chamadas de desenho. As poses isoladas e as medidas de som não substituem a avaliação em aparelho físico. Sem medição de FPS, bateria ou escuta em iPhone.
