# V0.67 • A liga do eclipse

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v67/) · [Galeria com 40 capturas e folhas de poses](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v67/provas.html) · [Código anterior](https://github.com/renatocaririaal-create/meu-jogo-2d/tree/d86247f2d8485135ca9e14844fb042559519d5ea/eryndor-v66)

## Por que voltar ao Vale

A revisão do mapa pelo código e pelo histórico mostrou Elden e Pinheiros na 66, Estradas e Trevo na 65, Lúmen, Mina e Âmbar na 64, bosque e ponte na 63, Bruma e Castelo na 62, Serra e Gruta na 61. A Cripta e o Templo receberam galerias na 60, mas seus acessos ainda eram parecidos. Alterar a malha de colisão inteira traria risco a partidas salvas. Preferimos destacar as bifurcações existentes e rever as espécies que também aparecem em Bruma. A falha de salvamento no combate teve prioridade sobre uma nova área.

Em Solária, a liga depende dos dois inimigos comuns. Os chefes continuam ligados à escolha da chama. A recompensa também serve a quem já passou por Bruma, graças ao Eco diário. Não há repetição obrigatória para quem já tem as duas vitórias. As versões antigas permanecem disponíveis.

## Nove funções

A direção integrou os oito especialistas em grupos sucessivos. Cada página registra mudanças, substituições, testes, revisão e limites por função.

1. [Direção e programação central](01.md)
2. [Arte, animações e análise de áudio](02.md)
3. [Mundo, caminhos e colisões](03.md)
4. [Combate e progressão](04.md)
5. [Rotinas e memória](05.md)
6. [História e consequências](06.md)
7. [Economia, liga e cura](07.md)
8. [Interface e orientação](08.md)
9. [Regressão e Bruma](09.md)

## Reprodução

Na pasta da versão, com a 66 ao lado, execute `python montar.py` e `python montar.py --check`. Rode os 65 testes com `for f in qa/*.cjs; do node "$f" || exit 1; done`. Para a parte móvel, use Playwright para Python, Chromium em /tmp/chromium e `python -m http.server 9772 --bind 127.0.0.1`. Em outro terminal, na mesma pasta, execute os comandos abaixo.

```sh
python qa/liga67.py http://127.0.0.1:9772/ 67
python qa/liga67.py http://127.0.0.1:9772/ quota
python qa/mundo67.py http://127.0.0.1:9772/ /tmp/chromium
python qa/bruma67.py http://127.0.0.1:9772/ 67
python qa/arte67.py
```

Os percursos usam perfis sintéticos de nível 20 sem definir posição. Movimento e golpes por teclado, diálogos e entradas por toque em Chromium 393 × 710. A referência usa o mesmo percurso com argumento 66 no servidor da 66, que importa a 65. Para as galerias da 66, a chave do perfil anterior no ensaio de mundo é elden65. Não compare a vida entre quadros como medida de dificuldade, pois o instante da captura varia.

Não percorremos toda a campanha. O teste de Vésper e do Eco usa funções isoladas. Não medimos FPS, conforto do joystick nem som em iPhone físico. O próximo percurso recomendado é testar o Eco após dormir e a volta ao Castelo com a liga em uma partida antiga.

## Verificação integrada • a14b28f9

Os 65 testes passaram. A revisão do contorno substituiu a marca parcialmente encoberta por uma borda visível por cima do grupo. Repetimos as duas lutas em Bruma e as duas masmorras com a entrega de Ravi e recarga sem rede. A galeria traz também o quadro intermediário do Ferrão. Os testes de colisão e quota foram feitos antes da última mudança de desenho. Nenhum mapa anterior foi substituído.

O teste adicional de migração entre jogos na mesma origem está em [qa/origem67.py](qa/origem67.py). Sirva a raiz do repositório na porta 9789 e passe `http://127.0.0.1:9789/eryndor-v` como argumento. O primeiro teste lia a 66 antes da gravação automática ao sair. Corrigimos a comparação para capturar a partida após a saída, antes de abrir a 67. A 67 importou nível 13 e 78 moedas sem alterar a chave da 66. Ambas reabriram sem rede com caches 2def7eff e a14b28f9.
