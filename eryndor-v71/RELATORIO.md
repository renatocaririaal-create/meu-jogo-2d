# V0.71 • A semente do guardião

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v71/) · [Comparativos e poses](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v71/provas.html) · [Versão anterior](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v70/)

A versão parte da pasta eryndor-v70 da main 5354abc. A revisão de regiões considerou Âmbar e Lúmen na 70, Castelo e Bruma na 69, Serra e Gruta na 68, Cripta, Solar e Bruma na 67, Pinheiros e Elden na 66, Estradas e Aster na 65, Mina na 64 e ponte na 63. O interior do bosque reúne inimigos vistos cedo e uma volta longa com pouca decisão. Escolhemos esse percurso pela frequência de uso e pela possibilidade de comparar partidas novas até a entrega. Uma reforma do Vale exigiria revalidar mais transições e progressão. Fica como próxima candidata, junto com a diferenciação de arenas de Vésper.

## Participação e provas

Os registros abaixo separam os resultados por melhoria e indicam correções e próximos testes. As funções 02 a 04 iniciaram nesta mesma versão antes da pausa. 05 a 07 foram retomadas por especialistas após a interrupção, com 08 e 09 em seguida. A direção fez a integração e repetiu os testes. As comparações da narrativa em 06 são entre rascunho e revisão. A V0.70 não tinha a semente nem os destinos.

- [01 · Direção, gravação, alcance e coexistência de missões](01.md)
- [02 · Silhuetas, movimentos e avaliação separada do áudio](02.md)
- [03 · Clareira, trilha e retorno](03.md)
- [04 · Táticas de combate e resposta do jogador](04.md)
- [05 · Rotinas, diálogos e alcance dos moradores](05.md)
- [06 · Coleta, escolhas e consequências](06.md)
- [07 · Cura, proteção, escudos e veneno](07.md)
- [08 · Orientação, mochila e controles](08.md)
- [09 · Testes integrados e regressões](09.md)

## Como repetir

Use Python com Playwright, Chromium em /tmp/chromium e Node. Monte com `python montar.py` e valide com `python montar.py --check`. Sirva a raiz do repositório com `python -m http.server 8000`. Na pasta da V0.71 execute os comandos abaixo, cada navegador com perfil próprio.

```bash
url=http://127.0.0.1:8000/eryndor-v71/
python qa/bosque71.py http://127.0.0.1:8000/eryndor-v70/ 70
python qa/bosque71.py "$url" 71
python qa/origem71.py http://127.0.0.1:8000/eryndor-v
python qa/vigia71.py "$url"
python qa/dano71.py "$url"
python qa/janela.py "$url" /tmp/chromium nina
python qa/regressao71.py "$url" 71
python qa/arte71.py /tmp/chromium
for f in qa/*.cjs; do node "$f" || exit 1; done
```

O roteiro do bosque parte do início, anda por teclado e usa toques em 393 × 740. Inclui Luna, fita, slimes, guardião, tronco, nó, recarga offline, Ada, desistência antes da confirmação, Horta, janela e Mira. A V0.70 passa pelas mesmas coordenadas da clareira sem a interação nova. O percurso de controle de dano e o de falha de gravação começam com perfis preparados em Elden. Não há teletransporte nos percursos.

A regressão regional usou o roteiro regressao69 em modo 71 (perfil de nível 20, sem injeção de falha), passando pelas Estradas, Vale, Cripta de Gelo, Templo Solar e Ravi, com recarga offline. A cópia regressao71 atualiza as chaves para reproduzir o teste a partir de elden70. A receita de Ada foi verificada na ordem Nina e Téo. As outras regiões tiveram cobertura lógica de recompensa, sem percurso completo. Não houve medição em iPhone físico, teste auditivo no aparelho nem comparação de FPS.

## Fechamento da integração

A montagem 40330229 passou pelos 91 arquivos Node, pela migração dos dois caches, pela jornada completa da Horta, pela falha de gravação com Vigia e pelo controle de dano de 8 e 7 PV. A galeria usa o combate de uma passagem anterior à troca das setas por palavras, com as mesmas criaturas e táticas. A orientação, a clareira e a entrega mostram a montagem final. Não foram excluídos itens, regiões ou missões. Os avisos anteriores de duas espécies deram lugar a sinais separados para evitar tocar dois efeitos ao mesmo tempo.
