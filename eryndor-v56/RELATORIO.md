# V0.56 · A aula de Iara

[Comparação no celular](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v56/provas.html) · [Pasta de referência](../eryndor-v55/)

## 01 · Direção e integração

Parti da versão testada 55, acda5fd, montagem 1a2944d2. A mina e a ponte receberam a última missão, o porto e as estradas receberam rotas na 54, as masmorras de Aster foram trabalhadas na 53 e Serra, Pinheiros, costa e Bruma nas versões 52 a 49. A escola do Trevo tinha prédio e falas após os livros, mas nenhuma aula. Aproveitar a estrada até a cripta permitiu testar exploração e combate em sequência sem modificar a geometria ou exigir outro chefe.

Conectei o movimento às flores e aos diálogos, o estado da aula às rotinas e o resultado à poção compartilhada. No protótipo em x=355 o centro respondia em y=347 e não em y=331. Ampliei a faixa até y=320 para alcançar o jardim pelo caminho. Preservei a prioridade da caravana quando passa em cima dos canteiros. Na primeira integração o painel ainda indicava coordenadas. A segunda mostra uma pista e o atalho indica o bônus até o consumo. Nenhuma missão, botão ou versão antiga foi removida. Próximo teste sugerido é acompanhar a passagem da caravana pelas flores durante a aula em horários diferentes.

## Revisões por agente

Cada arquivo detalha as alternativas testadas, correções, limitações e próximo passo.

- [02 · Arte e som](02.md) — abelha, pouso e comparação independente do áudio.
- [03 · Mundo](03.md) — margem vazia transformada em três canteiros sem barreiras.
- [04 · Combate](04.md) — cura condicional, inclusive no limite exato de um terço.
- [05 · NPCs](05.md) — agendas e memória de Iara e Nilo após a inauguração.
- [06 · História](06.md) — a página danificada e pistas para novas tentativas.
- [07 · Economia](07.md) — técnica permanente, compra e descrições condicionais.
- [08 · Interface](08.md) — objetivo local e indicação de +15 no frasco.
- [09 · Testes](09.md) — falha de gravação, repetição, compra e consumo.

## Reprodução

Sirva as pastas das versões em servidores locais separados nas portas 8055 e 8056. Com Python, Playwright e Node, execute a partir da V0.56 substituindo o caminho do Chromium conforme o ambiente.

```sh
python montar.py --check
python qa/aula.py http://127.0.0.1:8055/ /tmp/chromium before
python qa/aula.py http://127.0.0.1:8056/ /tmp/chromium
python qa/aula_limites.py http://127.0.0.1:8056/ /tmp/chromium
node qa/receita.cjs
python qa/rotas.py http://127.0.0.1:8056/ /tmp/chromium
```

O percurso da aula usa o mesmo perfil sintético de nível 15 após abrir a escola, sem coordenadas. A V0.55 importa de elden54 e a V0.56 de elden55. A partida de teste das rotas é independente. O teste de limites começa com um perfil junto à professora e abre o comércio por função. Não é uma partida desde o prólogo. O combate compara a mesma espécie e o mesmo dano, com pequenas diferenças de posição e instante da animação. Não medi FPS nem testei o som ou a área segura em iPhone físico.

## Registros de execução local
```text
before56
trevo [1, 151.4103999999998, 343, None, 104, 3, 'Iara']
aula [1, 151.4103999999998, 343, None, 104, 3, 'Iara']
jardim [1, 286.6103999999996, 343, None, 104, 3, '']
morcego [2, 213.0736, 343, None, 104, 3, '']
cura [2, 213.0736, 343, None, 144, 2, '']
OK • escola, cripta, combate e poção
aula.56
trevo [1, 151.4, 343, 0, 104, 3, 'Iara']
aula [1, 151.4, 343, 0, 104, 3, 'Iara']
jardim [1, 288.3056000000006, 343, 1, 104, 3, 'Examinar flor']
voo [1, 288.3056000000006, 343, 1, 104, 3, 'Examinar flor']
pouso [1, 288.3056000000006, 343, 1, 104, 3, 'Examinar flor']
licao [1, 154.8320000000007, 343, 2, 104, 3, 'Iara']
morcego [2, 209.59999999999982, 343, 3, 104, 3, '']
cura [2, 209.59999999999982, 343, 3, 159, 2, '']
OK • escola, cripta, combate e poção
aula_limites.56
23 pedidos inválidos rejeitados
Falha da aula revertida
Aula aprendida uma vez
Falha e nova tentativa de cura validadas
Botica • compra revertida, nova compra por 8, sem saldo recusada
Recarga preservou aula e estoque
rotas.56
mapa54 [0, 320, 355, None, None, 0, 56]
lista54 [0, 320, 355, None, None, 0, 56]
eld54 [0, 320, 355, 'vista', None, 0, 56]
estr54 [7, 550, 314.0631999999996, 'vista', None, 0, 56]
mir54 [7, 829.0320000000023, 445.7791999999989, None, None, 0, 56]
volta54 [7, 829.0320000000023, 445.7791999999989, 'watch', 1, 0, 56]
luz54 [0, 728.5480000000033, 389.66319999999985, None, 1, 1, 56]
casco54 [0, 872.411200000006, 349.8, 'apothecary', 2, 1, 56]
botica56 [0, 321.242400000001, 316.8839999999992, None, 2, 2, 56]
mapa54 [0, 321.242400000001, 316.8839999999992, None, 2, 2, 50]
lista54 [0, 321.242400000001, 316.8839999999992, None, 2, 2, 50]
OK • rota, sinal, combate, preço, persistência e retorno
```
