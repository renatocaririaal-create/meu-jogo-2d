# V0.64 • As três vigias

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v64/) · [Galeria de 38 imagens com spoilers](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v64/provas.html)

Base V0.63 do commit 2743a1d, montagem 82c688f7. Revisão final 7c12f1ff. O trabalho começou na rodada anterior e foi retomado na mesma pasta. As nove funções participaram da integração.

## Escopo

Após Elden e o bosque na 63, Bruma e a Coroa na 62, Serra na 61, Gelo e Solar na 60 e Pinheiros na 59, retomamos Mina e Costa, com reflexos em Elden e Âmbar. A mina tinha dois ataques quase iguais. O farol terminava em três luzes sem resposta. Um enigma opcional e uma luta com dois padrões conectam esses locais sem alterar a progressão obrigatória. Evitamos redesenhar as Estradas nesta entrega para preservar os acessos entre regiões.

| Função | Comparativos, testes e pendências |
|---|---|
| 01 | [Integração e salvamento](01.md) |
| 02 | [Golem, poses e áudio separado](02.md) |
| 03 | [Mina, mar, enquadramento e colisões](03.md) |
| 04 | [Ondas, esquivas e golpe de resposta](04.md) |
| 05 | [Dina e Inês](05.md) |
| 06 | [Enigma e consequências dos juramentos](06.md) |
| 07 | [Runa, recompensa e inventário](07.md) |
| 08 | [Painel de combate e direção do farol](08.md) |
| 09 | [Retomada, falha de escrita e repetição](09.md) |

## Como conferir

Com Python, Playwright, Chromium em /tmp/chromium, Node e pastas 63 e 64 lado a lado, execute na 64.

~~~sh
python montar.py
python montar.py --check
for f in qa/*6[234].cjs; do node "$f" || exit 1; done
python qa/arte64.py
python qa/mundo64.py
python qa/npc64.py
python qa/retorno64.py
python -m http.server 9664 --bind 127.0.0.1
# Em outro terminal na mesma pasta
python qa/luzes64.py http://127.0.0.1:9664/ 64
~~~

Para repetir a referência, sirva a 63 e use sua URL com o último argumento 63. O roteiro de Mira começa na praça com a missão aceita, nível 8 e Luna no grupo. O retorno pela opção Voltar a Elden é a transição da missão. Nenhuma posição foi injetada. O teste de Luna começa com o farol já aceso e testa duas recargas sem rede. O trajeto de barca usa canal aberto. As medições com tempo fixo e a simulação de limites são testes isolados.

Os percursos usaram teclado e toque. Não foram avaliados o iPhone físico, audição em alto-falantes, FPS em Safari, falta de espaço real ou todas as regiões do jogo. Ataques dos lobos ainda podem coincidir com a onda. Estar no centro protege do anel do golem, não de outros inimigos.

## Registros

Mira registra posição, vida, etapa da mina, moedas, sinais e vida do chefe. Luna registra posição, sinais, vida máxima, vida, moedas e juramento. Os resultados de combate variam com os críticos e o tempo de entrada.

~~~text
base64.log
entrada [130, 290, 240, 1, 83, None, 285]
cristais [630.9056000000002, 290, 240, 1, 97, None, 285]
golpe [726.2320000000014, 290, 240, 1, 97, None, 285]
fora [630.9056, 290, 240, 1, 97, None, 285]
anel [693.2952000000012, 290, 240, 1, 97, None, 110]
centro [693.2952000000012, 290, 203, 1, 97, None, 110]
vitoria [693.2952000000012, 290, 211, 2, 196, None, -17]
mira [320, 330, 211, 2, 196, None, -17]
luz [203.74719999999448, 345, 240, 3, 316, None, -17]
OK
test64.log
entrada [130, 290, 240, 1, 83, 0, 285]
cristais [634.3584000000004, 290, 240, 1, 97, 0, 285]
golpe [729.6848000000016, 290, 240, 1, 97, 0, 285]
fora [632.6320000000007, 290, 221, 1, 97, 0, 285]
anel [667.2952000000016, 290, 221, 1, 97, 0, 79]
centro [667.2952000000016, 290, 221, 1, 97, 0, 79]
falha [667.2952000000016, 290, 221, 1, 111, 0, 1]
vitoria [667.2952000000016, 290, 221, 2, 196, 0, None]
mira [320, 330, 221, 2, 196, 0, None]
luz [203.76799999999733, 345, 240, 3, 316, 0, None]
pista [203.76799999999733, 345, 240, 3, 316, 0, None]
engano [203.76799999999733, 345, 240, 3, 316, 1, None]
resposta [203.76799999999733, 345, 246, 3, 316, 3, None]
cais [482.8311999999964, 345, 246, 3, 316, 3, None]
retorno [317.46319999999935, 345, 246, 3, 316, 3, None]
OK
qa64.log
['eryndor-v64-7c12f1ff']
praça [320, 355, 0, 175, 106, 196, 'luna']
duas luzes [202.0311999999974, 345, 2, 175, 106, 196, 'luna']
falha [202.0311999999974, 345, 2, 175, 106, 196, 'luna']
recarga offline [202.0311999999974, 345, 2, 175, 106, 196, 'luna']
bônus [202.0311999999974, 345, 3, 181, 112, 196, 'luna']
recarga offline [202.0311999999974, 345, 3, 181, 112, 196, 'luna']
releitura [202.0311999999974, 345, 3, 181, 112, 196, 'luna']
volta [322.6527999999995, 345, 3, 181, 112, 196, 'luna']
OK
npc64.log
Eryndor • equipe 7c12f1ff
63 OK barca e Inês
64 OK barca e Inês
20 Hz • 8 limites, transição, anel/círculo/anel, esquiva, ataque e expiração OK
60 Hz • 8 limites, transição, anel/círculo/anel, esquiva, ataque e expiração OK
144 Hz • 8 limites, transição, anel/círculo/anel, esquiva, ataque e expiração OK
12 esquivas simuladas com intervalos irregulares, 6 expirações OK
8 finalizações por arma e magia, uma animação e um prêmio por vitória OK
2 reversões com efeito anterior preservado e nova tentativa OK
OK 6 migrações, quota na subida de nível, repetição, núcleo único
OK retorno após vitória sem novos alvos na entrega
OK sequência e releitura
OK • 18 erros com pistas, 9 retomadas, 3 leituras finais, repetição e 4 recusas
OK • 14 cenários da Mina e 8 de Lúmen
OK 3 tarefas, 4 memórias, 16 rotas de Lúmen, 4 retornos e reações de Inês
OK Mira, 6 recusas de entrega, 10 recusas de sinal, cura parcial e cheia, mochila e retomada
~~~
