# Eryndor V0.4 em desenvolvimento

Base estável preservada em eryndor-v31, revisão 818e1cb. A nova versão importa elden31 quando ainda não existe elden04 na mesma origem. O cache usa o prefixo eryndor-v04-. Se a leitura falhar, a sessão não grava por cima do original.

## Coordenação

Trabalhe em uma branch por tarefa a partir de dev/eryndor-v04. Edite src e mantenha ordem.txt atualizado. A direção monta index.html e sw.js e integra as contribuições. Cada entrega precisa identificar revisão, testes, evidências e pendências.

- [01 Direção](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/1) • P0 • Isolar a versão e proteger partidas
- [02 Arte](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/2) • P1 • Renovar vegetação, caminhos e silhuetas
- [03 Mundo](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/3) • P1 • Corrigir colisões e abrir uma região vizinha
- [04 Combate](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/4) • P1 • Diferenciar inimigos e equilibrar progressão
- [05 NPCs](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/5) • P1 • Criar rotinas persistentes em Elden
- [06 História](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/6) • P0 • Validar entregas e preparar a continuação
- [07 Economia](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/7) • P0 • Garantir consistência de vendas e recompensas
- [08 Interface](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/8) • P1 • Corrigir Voltar e revisar mochila no celular
- [09 Testes](https://github.com/renatocaririaal-create/meu-jogo-2d/issues/9) • P0 • Validar a versão integrada e documentar regressões

## Validação local

Nesta pasta, com Python 3, Playwright e Chromium instalados, execute em um terminal

```sh
python montar.py
python montar.py --check
python -m http.server 8000 --bind 127.0.0.1
```

Em outro terminal, na mesma pasta

```sh
python qa/persistencia.py http://127.0.0.1:8000/
python qa/transacoes.py http://127.0.0.1:8000/
python qa/loja.py http://127.0.0.1:8000/
python qa/smoke.py http://127.0.0.1:8000/
python qa/realroute.py http://127.0.0.1:8000/
```

Os quatro primeiros testes usam cenários preparados. O último começa em uma partida nova e usa teclado e toque para completar o sino, entrar, sair e reentrar na mina, derrotar os lobos e o golem e voltar pelo diálogo do jogo. A segunda missão roda offline. A simulação de toque no Chromium não substitui o teste em iPhone físico.
