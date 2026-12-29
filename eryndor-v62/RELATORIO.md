# V0.62 • O céu partido

[Comparar as cenas e os dois juramentos](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v62/provas.html) · [Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v62/)

Base c6e3ddd, V0.61, montagem 3791d618. Nova montagem 418e87f2. A Serra recebeu o sino na 61, Gelo e Solar receberam atenção na 60, depois de Pinheiros e Porto. Bruma já tinha sentinelas, mas Vésper ainda dividia a aparência com Solar. Escolhemos dar identidade à Câmara, ligar a vitória às aldeias e aproveitar a Biblioteca. Essa rota permite comparar os dois juramentos sem redesenhar o mundo inteiro ou invalidar partidas. Aster, Mina, Costa, Porto, interiores, Trevo e os demais trechos fora do percurso não tiveram nova caminhada nesta rodada.

## Participação e evidências por função

Cada registro detalha as mudanças, justificativas, revisão e limites.

- [01 · Direção, transições, câmera e migração](01.md)
- [02 · Arte, poses e medição separada de áudio](02.md)
- [03 · Mundo, observatório e limites de caminhada](03.md)
- [04 · Combate, brechas e revanche](04.md)
- [05 · Cora, memória e moradores](05.md)
- [06 · Lente e consequências do juramento](06.md)
- [07 · Recompensa, magia e reserva de selos](07.md)
- [08 · Guia, sinais de combate e controles](08.md)
- [09 · Regressões, Eco e gravação offline](09.md)

## Como reproduzir

Use Python com Playwright, Chromium em /tmp/chromium e Node. Na pasta desta versão, rode os comandos abaixo. Para a comparação anterior, sirva a pasta da 61 em outra porta e passe o argumento adicional 61 ao fim do comando noite62.py com a URL correspondente.

~~~sh
python montar.py
python montar.py --check
for f in qa/*62.cjs; do node "$f" || exit 1; done
python qa/eco62.py
python -m http.server 9262 --bind 127.0.0.1
# Em outro terminal na mesma pasta
python qa/noite62.py http://127.0.0.1:9262/ /tmp/chromium
~~~

Perfis sintéticos de nível 20. O percurso comparativo começa com as sentinelas vencidas. Teclado e toque, sem alterar a posição. O horário dos golpes varia entre partidas. A vida restante não mede dificuldade por si só. A galeria não entra no cache do jogo. Sem medição de FPS em iPhone ou avaliação auditiva em alto-falantes reais.

## Registros locais

Zona, x, y, vida, vitórias, etapa da lente e interação. A etapa não existia na 61.

~~~text
OK 4 larguras, 2 lados, retorno e acesso ao astrolábio
OK • Cora, mapa, juramentos, ciclo em 20/60/144 FPS e movimento reduzido
OK • troca de gesto e diálogo da Biblioteca
Vésper e Eco OK 78 avisos
OK seis perfis, preservação de carga, acesso, limiar e saída
O céu partido • pistas, coleta, retorno, falha ao salvar e duas cartas OK
OK • vigílias, marcas, brecha, retirada, guia, selos, lente e juramentos
Lente, diálogo, saldos e reserva OK
1000 sequências de recompensas OK
Ida e volta, 1582 bordas e movimento independente OK
V0.61
bruma [4, 548.8424000000002, 400, 480, 3, None, '']
portal [4, 548.8424000000002, 672.1264000000023, 480, 3, None, 'Câmara']
entrada [5, 243.3263999999996, 343, 480, 3, None, '']
faixa [5, 411.46319999999935, 343, 480, 3, None, '']
esquiva [5, 411.46319999999935, 292.7368000000002, 480, 3, None, '']
circulo [5, 411.46319999999935, 292.7368000000002, 480, 3, None, '']
vitoria [5, 685.3368000000017, 343, 270, 7, None, '']
biblioteca [10, 352.4104000000001, 352.9368000000009, 270, 7, None, 'Biblioteca']
livro [10, 352.4104000000001, 352.9368000000009, 270, 7, None, 'Biblioteca']
cedro [4, 189.4736000000006, 400.2631999999992, 270, 7, None, 'Pousada']
OK
V0.62
bruma [4, 548.8527999999999, 400, 480, 3, 0, '']
portal [4, 548.8527999999999, 672.1160000000032, 480, 3, 0, 'Câmara']
entrada [5, 243.32640000000038, 343, 480, 3, 0, '']
faixa [5, 411.4528000000003, 343, 480, 3, 0, '']
esquiva [5, 411.4528000000003, 292.72639999999996, 480, 3, 0, '']
circulo [5, 411.4528000000003, 292.72639999999996, 480, 3, 0, '']
vitoria [5, 685.3056000000003, 343, 398, 7, 0, 'Astrolábio']
lente [5, 685.3056000000003, 343, 398, 7, 0, 'Astrolábio']
biblioteca [10, 352.4104000000003, 352.9472000000003, 398, 7, 1, 'Biblioteca']
guia [10, 352.4104000000003, 352.9472000000003, 398, 7, 1, 'Biblioteca']
livro [10, 352.4104000000003, 352.9472000000003, 398, 7, 1, 'Biblioteca']
entrega [10, 352.4104000000003, 352.9472000000003, 398, 7, 1, 'Biblioteca']
carta [10, 352.4104000000003, 352.9472000000003, 398, 7, 2, 'Biblioteca']
cedro [4, 189.47360000000157, 400.2527999999994, 398, 7, 2, 'Pousada']
OK
~~~
