# Rotina de enriquecimento com novas fontes

Este é o passo a passo de cada rodada. O lote 1, com 25 verbetes, foi feito assim em dezembro de 2026.

1. **Fila.** `fila-fontes.json` traz os 10.508 verbetes das áreas de artes plásticas, cinema, literatura, ópera e música, por ordem de prioridade: primeiro os que estão na fila da oficina, depois os demais. Um verbete conta como feito quando existe `extras/<id>.json`. Pegue os próximos N, distribuídos entre as áreas.
2. **Pesquisa.** Para cada verbete, monte um dossiê em `dossies/<id>.md` seguindo o FONTES.md:
   - fatos novos, cada um com a URL e o trecho que o sustenta;
   - correções ao texto atual;
   - títulos brasileiros confirmados;
   - trechos literais de obras em domínio público (Gutenberg, libretos de época);
   - imagens com licença livre conferida.

   Varra todas as fontes de referência da área listadas no FONTES.md (Britannica, Grove, Itaú Cultural, AFI/BFI/TCM, Cinemateca, sites de museus e teatros, imprensa de referência, artigos acadêmicos) como material de pesquisa: as notas ficam em palavras próprias, e nada é transcrito. Inclua o que houver sobre o Brasil. A pesquisa roda em paralelo, com um agente por área, cada um com uns 6 verbetes.
3. **Redação.** Reescreva `textos/<id>.txt` a partir da base (`fontes/<id>.txt` ou `base/<id>.txt`), do texto atual e do dossiê, sem nada de memória. Escreva `extras/<id>.json` com a linha `fo` (fontes) e as imagens em `im`. Para imagens do Commons, use `commons:Nome_do_arquivo.jpg`.
4. **Conferência independente.** Um agente que não escreveu o texto confronta cada data, nome, número e citação com a base e o dossiê, e corrige ou corta. Ele também procura frases coladas ao original das fontes protegidas e aspas tiradas delas, e reescreve o que achar.
5. **Imagens.** Confira com o curl que cada imagem nova responde 200 (o Commons limita a velocidade: espere entre os pedidos). Veja também se a capa do verbete é a própria obra ou pessoa.
6. **Publicação.** Na main, rode `python3 aplicar.py <main>` e depois `python3 aplicar_extras.py <main>`. Faça commit e push na main e na oficina.

Observações:
- O acesso direto da oficina alcança wikidata.org, pt.wikipedia.org (com limite de velocidade) e gutenberg.org. Museus, Britannica e o resto só pela ferramenta de leitura da web.
- Textos enriquecidos podem ir até cerca de 950 palavras.
- Capas erradas herdadas da primeira versão do app: a Independência ou Morte ainda mostra uma foto do museu. O arquivo do quadro no Commons não foi achado (as buscas por nome deram 404).
