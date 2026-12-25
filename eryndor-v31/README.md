# Eryndor V0.3.1 • Ecos de cristal

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v31/) · [V0.2](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v2/)

Conclua a missão do sino, fale de novo com Mira e atravesse a ponte. O portal fica a leste da clareira do guardião. Use Shift ou o botão de seta dupla para esquivar na direção do movimento. Derrote o golem e volte até Mira.

Na primeira abertura, o jogo importa a partida local mais avançada pela missão principal e pelo nível. A V0.3.1 prioriza a partida da V0.3 e grava separadamente em elden31. Os inimigos da mina reaparecem ao reentrar ou recarregar. A vitória sobre o chefe é permanente.

A nova área fica em caverna-arte.js, caverna-combate.js e caverna.js.

## Quem cuida de cada parte

As nove funções abaixo orientam a divisão de tarefas. Um agente pode assumir mais de uma função por sessão. Os caminhos de código são relativos a `src/`.

| Função | Arquivos principais | O que conferir na entrega |
|---|---|---|
| 01 Direção e integração | estado.js, simulacao.js, inicio.js, ordem.txt, offline.template e montar.py | Compatibilidade dos saves e início sem erros |
| 02 Gráficos | graficos-*.js | Personagens, monstros, efeitos e cenário legíveis no celular |
| 03 Mundo | mundo-*.js | Caminhos, colisões, portas, interiores e retorno à praça |
| 04 Combate | combate.js | Dano, alcance, tempo de recarga, morte e reaparecimento |
| 05 NPCs | npcs.js | Rotinas, recrutamento e cura de Luna |
| 06 História | historia.js | Diálogos, missões, objetivos e ranking sem recompensas duplicadas |
| 07 Economia | economia.js | Compras, vendas, equipamentos, XP e drops |
| 08 Interface | pagina.html, interface.css, interface-*.js | Mochila, controles de toque, teclado e telas pequenas |
| 09 Testes | ../qa/smoke.py | Regressões, recarga offline e persistência em perfil de teste |

## Trabalho em paralelo

1. A direção registra a tarefa, o resultado esperado e os arquivos de cada área. Use a mesma revisão inicial para todos. Em conversas separadas, compartilhe o link desta pasta e a revisão do GitHub.
2. Cada área entrega as mudanças em arquivos próprios e indica o que testou. Para edições no GitHub, use uma branch por tarefa, como `equipe/combate-esquiva`. Combine mudanças em arquivos compartilhados com a direção.
3. A direção reúne as alterações e executa a montagem uma vez. Os arquivos JavaScript compartilham escopo e seguem a ordem de `src/ordem.txt`. Inclua cada novo arquivo JS nessa lista uma vez.
4. Testes verifica a versão integrada. A direção publica a cópia de teste e verifica o link. A pasta estável fica separada.

### Pedido para outra conversa

> Trabalhe em Eryndor na função [número e nome]. Use a pasta eryndor-v3 na revisão [commit]. Tarefa [objetivo]. Entregue [resultado observável]. Indique os arquivos modificados, os testes realizados e o que depende das outras áreas. Deixe a montagem e a publicação para a direção.

## Montagem e verificação

Na pasta `eryndor-v3`, com Python 3, execute os comandos abaixo. O gerador reúne as fontes em `index.html` e cria `sw.js` com uma versão própria do cache. Edite as fontes em `src/` para preservar mudanças na próxima montagem.

```sh
python montar.py
python montar.py --check
python -m http.server 8000 --bind 127.0.0.1
```

Em outro terminal, na mesma pasta, prepare o Playwright e rode o teste.

```sh
python -m pip install playwright
python -m playwright install chromium
python qa/smoke.py http://127.0.0.1:8000/
python qa/loja.py http://127.0.0.1:8000/
python qa/realroute.py http://127.0.0.1:8000/
```

O teste usa uma partida descartável e posiciona o personagem nas portas. Confira também o caminho a pé, a ponte, a luta do guardião e a fluidez no iPhone. Anote o aparelho e a orientação da tela ao informar falhas.
