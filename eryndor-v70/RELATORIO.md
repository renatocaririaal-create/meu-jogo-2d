# V0.70 • O sino das Andorinhas

[Galeria de combate e percurso](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v70/provas.html) · [Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v70/)

A base é eryndor-v69, commit 6dc0ce9. Retomamos a pasta 70 em andamento. O levantamento do código e do histórico situou Castelo e Bruma na 69, Serra e Gruta na 68, Cripta, Solar e Bruma na 67, Pinheiros e Elden na 66, Estradas e Aster na 65, costa e Mina na 64 e bosque na 63. Voltamos ao litoral porque o chefe anunciava uma investida parada e a praia já tinha uma lente com história. Uma nova decisão ligada à travessia aproveita o espaço sem alterar as colisões das outras regiões. A próxima revisão deve comparar a ponte do bosque com as saídas do Vale, sobretudo a sobreposição de personagens.

## Participação e provas por função

1. [Integração, rotas e migração](01.md)
2. [Arte, animação e medições de áudio](02.md)
3. [Mundo, acesso e colisões](03.md)
4. [Combate e esquiva](04.md)
5. [Luz, Dina e memória](05.md)
6. [História e escolha](06.md)
7. [Economia e prêmios](07.md)
8. [HUD e controles](08.md)
9. [Regressão de missão, compra e salvamento](09.md)

As notas individuais registram testes isolados e revisões intermediárias. O resumo integrado abaixo corresponde à montagem bc429be5. Não foram removidas missões, recompensas antigas ou versões.

## Reprodução

Execute na pasta da versão. Sirva a pasta pai em localhost na porta 8080. Os percursos usam Chromium em /tmp/chromium e Playwright para Python. Os testes usam perfis descartáveis, comandos de teclado e toques nos menus. Nenhum teste de percurso coloca o personagem na área de destino.

```sh
python montar.py
python montar.py --check
for f in qa/*.cjs; do node "$f" || exit 1; done
python qa/arte70.py
python qa/origem70.py http://127.0.0.1:8080/eryndor-v
python qa/boia70.py http://127.0.0.1:8080/eryndor-v69/ 69
python qa/boia70.py http://127.0.0.1:8080/eryndor-v70/ final70
python qa/frete70.py http://127.0.0.1:8080/eryndor-v70/ 70
python qa/recife70.py http://127.0.0.1:8080/eryndor-v70/ /tmp/chromium
```

## Limites

Os comparativos mostram a mesma rota no Chromium móvel local, com variações de tempo e posição. A aventura foi percorrida com nível 20. O teste da barca parte de um canal já aberto. O caminho terrestre usa a pérola já entregue. A passagem de nível 13 testa a migração real entre duas versões na mesma origem. A revisão geral dos outros mapas foi pelo código e histórico. Não medimos FPS ou áudio em iPhone físico, nem completamos a campanha desde o nível 1. O áudio foi medido em amostras digitais.

## Resultado integrado

| Prova | Antes | Resultado observado |
|---|---|---|
| Montagem e regressão | 79 arquivos Node na base | 86 de 86 passaram. A montagem e a conferência retornaram bc429be5 |
| Mesma origem | V0.69, nível 13 e 78 moedas | V0.70 importou a partida. A chave anterior permaneceu igual e ambas abriram offline com caches distintos |
| Missão pelo píer | Elden, 3 poções, 56 moedas, nenhuma lanterna | Acendemos as três, derrotamos o chefe, recolhemos a boia e viajamos a Lúmen. Cancelamos Frete. Salvamento levou de 438 para 488 PV e de 3 para 5 poções. Relemos sem rede, voltamos a Âmbar e entregamos a pérola. Retorno a Elden com 131 moedas |
| Frete por terra | 56 moedas e canal fechado | A falha simulada preservou a boia e o saldo. A nova tentativa deu 116 moedas no total e o aviso de erro sumiu. A leitura offline não duplicou o pagamento |
| Maré de vidro | 50 PV por poção | 55 após a escolha do recife, mesmo após recolher a boia, comprar com Nilo e reabrir offline |

A galeria identifica uma pose de abertura da revisão intermediária 44e42b4d. Na montagem final o herói também foi atingido ao tentar sair da faixa. A temporização das capturas varia quando vários testes executam juntos. As imagens não são uma medição de desempenho.
