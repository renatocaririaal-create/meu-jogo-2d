# Eryndor V0.4 • Ecos de cristal

[Jogar no navegador](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v04/)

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

## A luz de volta

Siga para oeste da praça e entre na Costa de Lúmen. Depois de concluir a mina, examine o farol com a runa. Para retornar, siga para leste. O setor salva a posição, o estado da luz e o grupo. Os moradores guardam o número de encontros por identidade em visits. O golem passa à segunda fase com metade da vida.

Em um terminal com o servidor local em execução, teste também a costa e o tempo entre quadros. Substitua o caminho do executável conforme o ambiente.

```sh
python qa/lumen.py http://127.0.0.1:8000/ /tmp/chromium
python qa/quadros.py http://127.0.0.1:8000/ /tmp/chromium atual
```

O teste de Lúmen prepara uma partida após a mina e percorre o caminho com os controles. O de quadros registra a mediana e o percentil 95 de 60 intervalos em milissegundos por tela. Para validar no iPhone 14 Pro, conferir as duas orientações, a área segura, os controles simultâneos, o retorno do segundo plano e a recarga offline após a primeira visita.
