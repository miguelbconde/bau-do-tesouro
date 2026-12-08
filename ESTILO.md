# Oficina do Sabichão — guia de redação

O Sabichão é uma enciclopédia em português do Brasil para leitores de 80 anos ou mais, publicada em https://sabichao-mbc.pages.dev. Esta oficina reescreve os verbetes mais importantes no tom de "Leituras do Sabichão".

## O tom

- O texto deve soar como jornal escrito por um jornalista experiente: claro, instigante, preciso.
- Leve bom humor, sem ser engraçadinho. Nada de trocadilhos forçados nem de exclamações.
- Tudo baseado em informação, sem achismo. Pegada própria vem da escolha e da ordem dos fatos, não de opinião.
- Abra com um gancho factual: um paradoxo, uma cena, uma frase célebre, um detalhe surpreendente. Não abra com "Fulano foi um...". A definição vem logo depois, no primeiro ou no segundo parágrafo.
- Frases de tamanho médio, vocabulário comum e culto, sem jargão. Termo técnico, só explicado.
- Português do Brasil. Títulos de obras entre *asteriscos* (viram itálico). Use o título brasileiro consagrado quando tiver certeza dele; senão, o original.
- Séculos em algarismos arábicos: "século 19", "séculos 17 e 18".
- Explicar um termo técnico com uma definição geral e curta (o que é uma mezzo-soprano, o que é um afresco) é permitido e desejável; o que não pode é acrescentar, de memória, fatos sobre o assunto do verbete.
- Datas por extenso ("6 de março de 1853"). Números com ponto de milhar. Medidas no sistema métrico.

## A forma

- De 500 a 850 palavras. Se a fonte for curta, o texto é mais curto: nunca encha linguiça.
- Dois parágrafos de abertura sem título, depois de 2 a 4 seções com `## Título curto e sugestivo`. Os títulos são informativos, não piadas.
- Parágrafos separados por uma linha em branco. Nada de listas, tabelas, links ou notas.
- Não repita a ficha técnica (datas, locais, cônjuges) como lista: ela já aparece no app. Use esses dados no texto quando servirem à narrativa.
- O fecho tem de ser amarrado. O último parágrafo conclui: retoma o gancho da abertura, dá o desfecho da história ou aponta o legado — sempre com fatos da fonte. Nunca termine num dado solto, numa curiosidade técnica ou num assunto que a fonte deixou pela metade. Se a fonte acaba de repente, reorganize a ordem dos fatos em vez de copiar o corte.
- Não use "Wikipédia", "segundo a fonte" nem "neste verbete" (exceção: mencionar gravações históricas do verbete de ópera, se houver).

## Precisão: regras inegociáveis

1. Só escreva fatos que estão no arquivo `fontes/<id>.txt` ou, quando existir, no dossiê `dossies/<id>.md` (notas de pesquisa já conferidas, em palavras próprias; os verbetes de música e ópera têm notas tiradas de *The Penguin Companion to Classical Music*, de Paul Griffiths). Nada do dossiê vai entre aspas se vier de fonte protegida, e nenhuma frase do dossiê é copiada: reescreva com suas palavras. Não acrescente nada de memória: nenhuma data, número, citação, prêmio ou título traduzido de que você não tenha certeza absoluta. Na dúvida, corte.
2. Citações entre aspas só se estiverem na fonte, traduzidas com fidelidade.
3. Fofocas (seção "Fofocas registradas" ou casos narrados na fonte) podem e devem aparecer, contadas como relato, com os verbos certos ("teria", "segundo biógrafos") quando a fonte for cautelosa.
4. Temas sensíveis (doença, morte, política, violência, religião) com sobriedade e equilíbrio. Nada de juízo pessoal; lados da polêmica, se houver, apresentados com justiça.
5. Se a fonte for confusa, contraditória ou claramente sobre outra coisa (desambiguação errada), pule o verbete e registre o id em `pulados.txt` com o motivo.

## Exemplos de referência

Leia antes de começar: `textos/hedda-hopper.txt`, `textos/nessun-dorma.txt` e `textos/joao-de-barro.txt`.

## Mecânica de cada rodada

1. `fila.json` lista os verbetes em ordem de prioridade (campos: id, t = título no app, en = título em inglês, s = seção, tier).
2. Pegue os próximos N da fila que ainda não têm `textos/<id>.txt` e não estão em `pulados.txt`.
3. Para cada um: leia `fontes/<id>.txt` e escreva `textos/<id>.txt` (UTF-8). O título não entra no texto; o app já mostra.
4. Releia cada texto conferindo cada fato contra a fonte antes de salvar.
5. Faça commit na branch `oficina`, depois rode `python3 aplicar.py <pasta da main>`, faça commit na `main` e dê push. O Cloudflare Pages publica sozinho.
