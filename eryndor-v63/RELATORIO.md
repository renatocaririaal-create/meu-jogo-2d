# V0.63 • Nós da correnteza

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v63/) · [Comparar 28 capturas e folhas de poses](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v63/provas.html)

A base foi a pasta V0.62 do commit bfce048, montagem 418e87f2. A integração 82c688f7 reúne o trabalho iniciado e retomado na mesma pasta de desenvolvimento.

## Por que voltar a Elden

Bruma e o Castelo receberam a 62, a Serra recebeu a 61 e os templos de Gelo e Solar a 60. Pinheiros, Âmbar e Aster tiveram entregas nas versões 59 a 57. A primeira travessia ainda sobrepunha Ivo, o Eco e os viajantes. É o trecho onde o jogador aprende a lutar e encontra a fita. Escolhemos corrigir essa sequência e as consequências do juramento em Âmbar. A ponte conserva a passagem antiga e a missão continua possível sem escolher nó. A alternativa de redesenhar as Estradas exigiria revalidar todas as saídas.

## Registros por função

- [01 • Direção e integração, salvamento e progresso](01.md)
- [02 • Silhuetas e animação, medições de som em separado](02.md)
- [03 • Travessia, rio, orientação e colisão](03.md)
- [04 • Esquiva e ataques em dupla](04.md)
- [05 • A rotina e a memória de Ivo, circulação de aventureiros](05.md)
- [06 • Nós de Luna, pistas e fita 999](06.md)
- [07 • Cura, proteção, broche e recarga](07.md)
- [08 • Objetivos, legibilidade e prioridade de desenho](08.md)
- [09 • Migração, falha de escrita, mochila e retomada](09.md)

## Repetição dos testes

Playwright Python, Chromium em /tmp/chromium e Node. Use as pastas 62 e 63 lado a lado. A caminhada inicial começa sem progresso, usa teclado para movimentação e ataques e toque para diálogos. Nenhum percurso reposiciona o herói. Os cenários de lógica isolam estados e não contam como caminhadas.

~~~sh
python montar.py
python montar.py --check
for f in qa/*6[23].cjs; do node "$f" || exit 1; done
python qa/arte63.py
python qa/mundo63.py
python qa/hud63.py
python qa/legado63.py
python -m http.server 9363 --bind 127.0.0.1
# Em outro terminal, na mesma pasta
url=http://127.0.0.1:9363/
python qa/ponte63.py "$url" 63
python qa/lanterna63.py "$url" /tmp/chromium ivo
python qa/lanterna63.py "$url" /tmp/chromium yara
python qa/porto63.py "$url" /tmp/chromium 63
~~~

Para repetir as referências de ponte e porto, use o endereço da pasta 62 e troque o último argumento para 62. No Porto o perfil já traz a pérola. No teste da fita com Mira já houve juramento. Nas lanternas há um avanço de dia isolado após o percurso. O modo offline depende de uma primeira visita conectada.

Não houve teste em iPhone físico, medição de FPS real, audição em alto-falantes ou travessia do restante do mundo. A sobreposição transitória de corpos em contato ainda é possível. A prioridade de desenho mantém herói e alvos em primeiro plano. As comparações de movimento não são quadros sincronizados.

## Resultados locais

Na ponte, cada linha mostra x, y, missão, vida, contador e moedas. Os testes com Luna ou Mira não compartilham armazenamento.
~~~text
base63
Missão iniciada e Luna recrutada
rio [621.5895999999997, 346.33679999999987, 1, 100, 0, 0]
mata [709.9791999999997, 346.33679999999987, 1, 100, 0, 0]
salto [709.9791999999997, 346.33679999999987, 1, 100, 0, 0]
pulso [709.9791999999997, 346.33679999999987, 1, 100, 1, 7]
Ponte atravessada e primeiro slime derrotado
Guardião derrotado, início do retorno a pé
volta [628.3806802025997, 345.4494514960586, 3, 120, 3, 96]
mira [323.33828020259887, 326.3862514960587, 4, 135, 3, 196]
OK
nova63
Missão iniciada e Luna recrutada
rio [621.5791999999993, 346.32639999999975, 1, 100, 0, 0]
mata [708.242399999999, 346.32639999999975, 1, 100, 0, 0]
salto [708.242399999999, 346.32639999999975, 1, 100, 0, 0]
pulso [708.242399999999, 346.32639999999975, 1, 100, 1, 7]
Ponte atravessada e primeiro slime derrotado
Guardião derrotado, início do retorno a pé
volta [629.1078285782733, 343.2564644348636, 3, 120, 3, 96]
escolha [629.1078285782733, 343.2564644348636, 3, 120, 3, 96]
no [629.1078285782733, 343.2564644348636, 3, 120, 3, 96]
mira [322.30782857827336, 325.9196644348636, 4, 135, 3, 196]
fita [620.434228578272, 346.7196644348635, 4, 135, 3, 196]
OK
legadoF63
['eryndor-v63-82c688f7']
praça [320, 355, 0, 0, 0, 14, 196]
fita [619.8423999999995, 342.8735999999999, 1, 0, 0, 14, 196]
reversão [619.8423999999995, 342.8735999999999, 1, 0, 0, 14, 196]
offline [619.8423999999995, 342.8735999999999, 1, 2, 2, 18, 196]
troca [619.8423999999995, 342.8735999999999, 1, 2, 0, 18, 196]
offline [619.8423999999995, 342.8735999999999, 1, 2, 2, 18, 196]
volta [318.2528000000002, 342.8735999999999, 1, 2, 2, 18, 196]
OK
ivo.final
200 Eryndor V0.63 • Nós da correnteza
OK percurso, escolha, efeito, reconciliação, memória offline ivo
{'x': 472.5159999999987, 'y': 403.53680000000014, 'hp': 130, 'lamp': {'heard': 3, 'choice': 'ivo', 'day': 0, 'care': 0, 'used': True, 'thanks': True}, 'use': 'Falar • Yara'} []
yara.final
200 Eryndor V0.63 • Nós da correnteza
OK percurso, escolha, efeito, reconciliação, memória offline yara
{'x': 566.1159999999982, 'y': 344.58960000000064, 'hp': 106, 'lamp': {'heard': 3, 'choice': 'yara', 'day': 0, 'care': -1, 'used': True, 'thanks': True}, 'use': 'Falar • Ivo'} []
porto62
Broche de Âmbar • Pulso a cada 2 s
OK Inês, recarga, prêmio único e retorno
portoF63
Broche de Âmbar • Pulso a cada 1,6 s
OK Inês, recarga, prêmio único e retorno
*63.cjs.log
20 {
  first: 1.0000000000000002,
  min: 47.2373089815384,
  windX: 0,
  cues: []
} {
  first: 1.2000000000000004,
  min: 55.7871197030037,
  windX: 9.947374187131345,
  cues: [ 0, 1, 0, 1, 0 ]
}
60 {
  first: 0.9333333333333346,
  min: 45.106998451063355,
  windX: 0,
  cues: []
} {
  first: 1.1333333333333342,
  min: 54.02467814061655,
  windX: 9.965325769181277,
  cues: [ 0, 1, 0, 1, 0 ]
}
144 {
  first: 0.9027777777777756,
  min: 44.0143249650714,
  windX: 0,
  cues: []
} {
  first: 1.1319444444444415,
  min: 54.274767063657514,
  windX: 9.997727207058233,
  cues: [ 0, 1, 0, 1, 0, 1 ]
}
20 66.64999999999934 80.81427249645598
60 65.9333333333298 81.39288768936375
144 65.39583333332767 81.76520296620224
135 flancos, leitura do salto, retorno à mira e flor sozinha OK
12 ciclos irregulares de alternância e 36 impactos OK
OK 6 perfis de migração, temporizadores, guardião, interior e legado
OK • dois nós, confirmação após gravação simulada, quatro desfechos de Nilo e pistas nas cinco etapas
OK profundidade e rótulos de passantes
20 800 460 35.0380551077201
60 800 460 34.74206074116555
120 800 460 34.70929654922477
1440 minutos, 3 trajetórias duplas, 5 travessias, 4 afazeres e 3 reações OK
8 combinações de ganho, recarga compartilhada, retomada, 18 recusas e 4 tempos do Pulso OK
Porto • dois juramentos, entrega única, aviso e mochila OK
~~~
