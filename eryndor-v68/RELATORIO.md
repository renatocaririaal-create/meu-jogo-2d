# V0.68 • O ninho de Íris

[Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v68/) · [34 imagens e folhas de poses](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v68/provas.html) · [Base V0.67](https://github.com/renatocaririaal-create/meu-jogo-2d/tree/3532f44e24d218d855b018dd603195cefd5debc5/eryndor-v67)

## Escolha da região

O histórico e os fontes mostram Cripta, Templo e Bruma na 67, Elden e Pinheiros na 66, Estradas, Trevo e Aster na 65, Mina, Lúmen e Âmbar na 64, bosque e ponte na 63 e Castelo na 62. A última passagem importante pela Serra na 61 privilegiou a ponte. No sudoeste, as aranhas repetiam a mesma teia e o bilhete da bolsa encerrava a história. Agora o caminho da aldeia à Gruta dá sentido à promessa de Íris. Mantivemos os acessos, a safira, os prismas e a infusão. Uma área adicional exigiria mais transições e deixaria o trecho atual vazio.

## Participação e provas

O agente central coordenou oito especialistas em grupos sucessivos. Os registros abaixo separam resultados por melhoria e indicam testes isolados, ajustes feitos após o protótipo e limitações.

1. [Programação central, integração e persistência](01.md)
2. [Arte, animações e medições de som](02.md)
3. [Mapa, trilha e colisões](03.md)
4. [Táticas, ataques e esquiva](04.md)
5. [Rotina e memória de Íris](05.md)
6. [Missão e consequências](06.md)
7. [Mineração, pesca e recompensa](07.md)
8. [Orientação e avisos de perigo](08.md)
9. [Regressões e percurso da mineração](09.md)

## Reprodução

Monte com `python montar.py` e valide com `python montar.py --check`. Para a suíte, use `for f in qa/*.cjs; do node "$f" || exit 1; done`. Sirva a raiz do repositório com `python -m http.server 9870 --bind 127.0.0.1`. Em outro terminal dentro de eryndor-v68, use Playwright para Python e Chromium em /tmp/chromium.

```sh
base=http://127.0.0.1:9870/eryndor-v
python qa/ninho68.py ${base}67/ 67
python qa/ninho68.py ${base}68/ 68
python qa/ninho68.py ${base}68/ quota
python qa/mina68.py ${base}68/
python qa/origem68.py $base
python qa/arte68.py
```

O ensaio de origem abre a 67 e importa a partida na 68, observa as chaves após a gravação de saída e reabre ambas sem rede. Caches a14b28f9 e 437b1289. A caminhada comparativa usa um perfil de nível 20 sem coordenadas iniciais, teclado para movimento e combate e toque nos diálogos. A rede é desligada após vencer a Guardiã. O ensaio de quota provoca uma falha única na escrita dessa vitória. A mineração é um percurso separado com bônus já ativo. Os inimigos da ponte já estavam vencidos nesse perfil.

A avaliação do restante do mundo foi pelo histórico e pelo código. Não percorremos toda a campanha. Não medimos FPS ou mixagem com chuva em iPhone físico. A mordida de perto foi exercitada em lógica isolada. O próximo foco sugerido é rever as saídas do Castelo e o acesso ao Arsenal.

Na integração, os 72 arquivos Node passaram. A revisão visual comparou as duas espécies, o disparo, a esquiva, o anel e os caminhos. A 68 adiciona um contorno de perigo e uma indicação da saída mais próxima do anel. A nova textura foi conferida no percurso completo. A etapa de quota e o teste de mineração foram executados antes do último ajuste estático da textura.

Com a montagem 437b1289, a partida voltou a Elden após o resgate, um erro de prisma corrigido, coleta da safira, devolução, recarga offline, tentativa bloqueada de repetir a entrega e preparo de uma poção com os dois peixes. Os ovos continuaram visíveis no ninho após a recarga. O cabeçalho da bancada mostra o limite de quatro minérios junto do bônus, com a ordem dos trechos invertida na largura de 393 px. Os textos e botões ficaram inteiros.
