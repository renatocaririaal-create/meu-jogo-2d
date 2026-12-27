# O martelo de Ivo · V0.55

[Comparativo móvel com a V0.54](provas.html) · [Referência anterior](../eryndor-v54/) · [Teste de percurso](qa/martelo.py)

## 01 · Direção, programação central e integração

A base foi a pasta eryndor-v54 na main em 6bef03b. Considerei o porto e as estradas (54), masmorras de Aster (53), Serra e Gruta (52), Pinheiros (51), costa (50) e Bruma (49). A mina tinha lobos e uma arena vazia depois da runa. Recuperar essa arena liga a ponte ao bosque e à mina sem mudar colisões ou a ordem da campanha. A mudança de combate compartilhada é o bônus de equipamento. Não houve remoção de região, inimigo anterior ou missão.

Integrei os módulos de oito agentes em grupos sucessivos. Adicionei um encontro por partida, persistência própria, restauração ao carregar na mina, ligação dos eventos de vitória ao diálogo e retorno do inimigo com 1 PV se a gravação falhar. Não há segundo pagamento do golem. A primeira montagem revelou o aviso falso de mina concluída. O agente 08 substituiu o aviso por orientações contextuais. A tentativa seguinte revelou o título do prêmio flutuando no meio do texto. O agente 06 separou nome e efeito e remontamos a versão.

## Trabalho e evidências por função

Cada registro inclui a comparação, revisão crítica, testes, limites e próximo refinamento.

- [02 · Arte, animação e avaliação do áudio](02.md) — autômato de bronze, leitura do visor e impacto.
- [03 · Mundo e colisão](03.md) — pista na entrada e leito ferroviário sem mudar caminhos.
- [04 · Gameplay](04.md) — segundo ataque condicionado ao primeiro e abertura para contra-ataque.
- [05 · NPCs](05.md) — gestos e memória de Ivo, compatibilidade com a lanterna.
- [06 · História](06.md) — sete marcas no cabo e uma consequência do Sino do Regresso.
- [07 · Economia e equipamento](07.md) — combo de referência 165 → 173, sem bônus em magia final.
- [08 · Interface](08.md) — orientação de ida, combate, saída e entrega.
- [09 · Testes](09.md) — bloqueio de duplicação, falha de gravação e persistência.

## Reprodução

Com Python, Playwright, Chromium e Node disponíveis, sirva cada pasta em uma porta separada. Exemplo com V54 em 8054 e V55 em 8055. Rode a partir da V55, trocando o caminho do Chromium se necessário.

```sh
python montar.py
python montar.py --check
python qa/martelo.py http://127.0.0.1:8054/ /tmp/chromium before
python qa/martelo.py http://127.0.0.1:8055/ /tmp/chromium
python qa/martelo_limites.py http://127.0.0.1:8055/ /tmp/chromium
(cd src && node ../qa/rebite.cjs)
```

O percurso usa um save sintético de nível 16 após a runa, sem coordenadas, e controles de movimento, ataque, defesa e interação. Testa preservação da chave anterior e duas recargas offline. O teste de limites usa estados simulados. Não equivale a uma campanha desde o nível 1. Próxima revisão da integração sugerida é repetir a luta com uma arma de longo alcance e um grupo completo em iPhone físico.

## Resultados locais

Montagem 1a2944d2 confirmada por --check. Percurso e teste de limites repetidos após o ajuste de texto. Estado 0 na chegada, 1 após a luta e 2 na entrega, preservados nas recargas pertinentes. A última defesa perfeita manteve 390 PV. Os registros abaixo incluem também a regressão de lobos, áudio e estradas iniciada antes do último ajuste de texto. Nenhuma medição de FPS ou audição em aparelho físico.

```text
before55
portal [1181.3176000000017, 355, 390, None, []]
mina [653.4528000000024, 290, 390, None, [[-18, 0.40670000000000056, 0], [-18, 0.2899999999999997, 0], [-18, 0.40679999999999983, 0]]]
martelo.55
portal [1181.3695999999998, 355, 390, 0, []]
mina [653.4216000000017, 290, 390, 0, [[-18, 0.3734000000000018, 0], [-18, 0.6400000000000003, 0], [-18, 0.3567000000000012, 0], [410, 0, 0]]]
aviso [698.4848000000025, 290, 390, 0, [[-18, 0.3734000000000018, 0], [-18, 0.6400000000000003, 0], [-18, 0.3567000000000012, 0], [410, 0.666700000000001, 0]]]
defesa [698.4848000000025, 290, 390, 0, [[-18, 0.3734000000000018, 0], [-18, 0.6400000000000003, 0], [-18, 0.3567000000000012, 0], [410, 0, 1.4499999999999997]]]
vitoria [698.4848000000025, 290, 390, 1, [[-18, 0.3734000000000018, 0], [-18, 0.6400000000000003, 0], [-18, 0.3567000000000012, 0], [-75, 0, 0.18349999999999544]]]
ponte [568.0623999999998, 350, 390, 1, [[-18, 0.4732999999999997, 0], [-18, 0.6733999999999993, 0], [-18, 0.48989999999999834, 0]]]
ivo [568.0623999999998, 350, 390, 1, [[-18, 0.4732999999999997, 0], [-18, 0.6733999999999993, 0], [-18, 0.48989999999999834, 0]]]
premio [568.0623999999998, 350, 390, 2, [[-18, 0.4732999999999997, 0], [-18, 0.6733999999999993, 0], [-18, 0.48989999999999834, 0]]]
OK migração, defesa, vitória, retorno, entrega e recargas offline
martelo_limites.55
23 pedidos indevidos bloqueados
Falha de gravação reverte entrega
Entrega única
alcateia.55
200 Eryndor V0.55 • O martelo de Ivo
OK V44 → V55, caminhada, bote, +7, dano único, recarga e saída offline
{'x': 1140, 'y': 350, 'hp': 170, 'e': {'x': 1090, 'y': 350, 'id': 0, 'boss': False, 'life': 60, 'hp': 60, 'home': {'x': 242, 'y': 290}, 'cd': -0.016, 'flash': -1.1160000000000003, 'warn': 0.94, 'impact': -0.016, 'walking': False, 'radius': 34, 'windup': 0.94, 'mineWolf': True, 'openFor': 1, 'leap': 0, 'lane': {'x': 1090, 'y': 350, 'dx': 37, 'dy': 0}, 'faceX': 1140, 'contact': False}} []
audio.55
primeiro toque [[6, 0, 0.7999999998137355]]
colisão OK
pisos, ataque múltiplo, magia e intervalo OK
OK • passos desligados, espada ativa e save anterior preservado
rotas.55
mapa54 [0, 320, 355, None, None, 0, 56]
lista54 [0, 320, 355, None, None, 0, 56]
eld54 [0, 320, 355, 'vista', None, 0, 56]
estr54 [7, 550, 308.85279999999983, 'vista', None, 0, 56]
mir54 [7, 830.8000000000013, 445.7791999999994, None, None, 0, 56]
volta54 [7, 830.8000000000013, 445.7791999999994, 'watch', 1, 0, 56]
luz54 [0, 728.5376000000015, 391.4000000000003, None, 1, 1, 56]
casco54 [0, 872.4008000000028, 349.7896000000002, 'apothecary', 2, 1, 56]
mapa54 [0, 321.2320000000017, 316.8631999999996, None, 2, 2, 50]
lista54 [0, 321.2320000000017, 316.8631999999996, None, 2, 2, 50]
OK • rota, sinal, combate, preço, persistência e retorno
```
