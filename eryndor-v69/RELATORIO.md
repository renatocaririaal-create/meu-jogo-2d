# A guarda da Coroa • V0.69

[Comparar as capturas](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v69/provas.html) · [Jogar](https://renatocaririaal-create.github.io/meu-jogo-2d/eryndor-v69/)

Base testada em eryndor-v68, main 43a1966. A revisão do histórico e dos mapas encontrou trabalho recente na Serra e Gruta (68), Cripta, Templo e Bruma (67), Pinheiros e Elden (66), Estradas e Vale (65), Âmbar, Lúmen e Mina (64) e bosque (63). A passagem pelo Castelo na 62 priorizou Cora e Vésper. O Arsenal já tinha armas, mas faltava um lugar para experimentar os golpes. Uma prova opcional permite aprender sem perder vida e testar a sequência inteira, com risco menor para as partidas antigas que mudar todos os chefes. A sinalização em Bruma completa a chegada. A próxima revisão deve considerar a praia leste e a navegação em Lúmen.

## Nove participantes

Cada página registra mudanças, testes específicos, ajustes e limites. As observações de integração abaixo complementam os testes individuais.

1. [Direção e programação central](01.md)
2. [Arte, animação e medição separada do som](02.md)
3. [Mundo e colisões](03.md)
4. [Combate e esquiva](04.md)
5. [Cora, gestos e memória](05.md)
6. [Fita de Nina e cartas](06.md)
7. [Prêmios e atributos](07.md)
8. [Interface e controles](08.md)
9. [Testes e regressões](09.md)

## Como conferir

Monte com Python e rode os testes a partir desta pasta. Os testes de navegador usam Playwright para Python e Chromium em /tmp/chromium. Sirva a pasta pai com as duas versões lado a lado por localhost, por exemplo na porta 8080.

```sh
python montar.py
python montar.py --check
for f in qa/*.cjs; do node "$f" || exit 1; done
python qa/arte69.py
python qa/origem69.py http://127.0.0.1:8080/eryndor-v
python qa/castelo69.py http://127.0.0.1:8080/eryndor-v68/ 68
python qa/castelo69.py http://127.0.0.1:8080/eryndor-v69/ 69
python qa/regressao69.py http://127.0.0.1:8080/eryndor-v69/ final69
```

O teste de mesma origem caminhou na V0.68, abriu a nova versão e recarregou ambas offline com nível 13 e 78 moedas. Os caches 437b1289 e 29d0fda0 coexistiram. A galeria foi registrada localmente. O percurso usa perfil sintético nível 20, deslocamento por teclado, ataque com espaço e toques nos menus. Não houve alteração de coordenadas. As duas versões chegam ao mesmo Arsenal. Só a nova tem a prova. O teste erra a faixa, repete, escapa dos dois ataques, vence, cancela e confirma Égide, sai do Castelo, volta por Bruma e Estradas e recarrega em Elden sem rede. Vida máxima de 488 para 498. Gume foi verificado em teste de lógica. A rota independente de QA cobre Vale, Cripta, Templo e Ravi.

Revisão visual no Chromium móvel, com capturas do acesso, salão, combate e Biblioteca. As marcas de dano são avaliadas pelos pés. A apresentação da fita muda com o ciclo de Cora. Não medimos FPS de iPhone, mixagem em alto-falante real, campanha desde nível 1 nem todas as regiões a pé. Não há alteração de geometria nas demais regiões. Os bônus de personagem valem fora do Castelo.
