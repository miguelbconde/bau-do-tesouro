# Revisão do Sabichão — andamento

Objetivo (pedido do Miguel, 25/12/2026): corrigir informação e redação dos 24.538 verbetes, sem criar verbetes e sem mudar o visual. Nada vai ao ar sem o ok dele. Quem confere não é quem escreveu. Lotes de até 25.

## Etapa 1 — varredura (25/12/2026, sem publicar)

Varridos os 24.538 verbetes de `data/c/*.json` (abertura, seções e ficha), mais quiz, frases do dia e almanaque. Os scripts estão em `varredura/`; as listas completas, uma por tipo de erro, em `revisao/varredura-2026-12-25/` (id, título, seção, se já foi reescrito, trecho). Cada achado foi lido no contexto por amostragem; a coluna "confirmados" estima quantos são erro de fato.

| Tipo | Verbetes achados | Confirmados (estimativa por amostra) |
|---|---|---|
| Gênero trocado ("foi uma barítono", "um pintor" para mulher) | 58 | cerca de 40 |
| Palavra repetida ("lírica lírica", "bela bela bela bela") | 168 | quase todos |
| Repetição de radical ("reivindicar uma reivindicação", "significado significativo") | 166 | cerca de metade |
| Parênteses vazios ("Liechtenstein (; )") | 412 | todos |
| Restos de código e lixo ("(é, ...)", "é, é, é", "Ár Ár Ár", "File:", "(aged 87)") | 657 | todos |
| Falso cognato "eventualmente" (por "por fim", "acabou") | 659 | quase todos |
| Falso cognato "indiano" por indígena | 46 | cerca de 30 |
| Outros falsos cognatos ("ala" por tutelada, "audiência" por público) | 7 | 6 |
| Inglês esquecido na ficha ("aged", "BC", "for", "Early January") | 1.217 | quase todos |
| Inglês esquecido no texto (muitos são títulos de obras) | 818 | a conferir |
| Grafia de Portugal (Gronelândia, Helsínquia, género) | 27 | todos |
| Título do verbete em inglês (filmes, óperas, quadros) | 969 | conferir um a um em fonte brasileira |
| Assunto errado (desambiguação, ária com o texto da ópera, filme com a base do livro) | 24 | 24 |
| Duplicados (mesma base em dois verbetes) | 100 grupos + 56 pares de filmes | a decidir caso a caso |

Fora dos verbetes:
- Quiz: 97 livros com título em inglês (inclusive obras não inglesas, como *Love in the Time of Cholera*), óperas e 2 quadros idem.
- Almanaque: 29 nomes de rios, ilhas e desertos em inglês ou grafia de Portugal; capitais "Tunis" e "Helsínquia"; frases de inventos com tradução automática ruim. Lista em `revisao/varredura-2026-12-25/quiz-e-almanaque.md`.
- Frases do dia: todas apontam para verbetes existentes; a conferência das atribuições fica para a reescrita.
- Legendas de imagens também têm erros ("mãe do artista" para a mãe de Sofonisba Anguissola). Ainda não foram varridas.

## Lote-piloto 1 (25/12/2026) — aguardando ok

Dez verbetes em tradução automática da prioridade 1: neath-the-arizona-skies, claire-windsor, gayne-whitman, vilma-banky, eugene-forde, suzanne-valadon, sofonisba-anguissola, marisol-escobar, lysimachus, catiline.

- Correção: `correcoes/<id>.json` (texto, ficha) e `correcoes/<id>.md` (cada erro, antes → depois, com as fontes). Antes e depois lado a lado em `revisao/piloto-01.md`.
- Conferência independente feita por outro agente: 8 ajustes em 7 verbetes, registrados na seção "Conferência" de cada `.md`.
- Datas que divergiam entre fontes: Sofonisba Anguissola morreu em 16 de novembro de 1625 (Prado, pt.wikipedia, AWARE; a base dava 1629 com base num único estudo); Claire Windsor, 24 de outubro de 1972; Vilma Bánky nasceu em 9 de janeiro de 1901.
- O que não se confirmou numa segunda fonte foi cortado; por isso alguns verbetes encolheram (Gayne Whitman, Claire Windsor).
- Publicação: `aplicar_correcoes.py` aplica só os ids listados em `correcoes/aprovados.txt` (ainda vazio) e marca o verbete como corrigido ("rev": 1), sem confundi-lo com os reescritos ("ed": 1). Não foi rodado.

## Propostas que dependem do Miguel

- Tirar do ar ou refazer as 16 páginas de desambiguação (ex.: francisco-alves mostra só "pode se referir a: jogador de futsal"; alberto-da-veiga-guignard diz "Guignard é um sobrenome"). Algumas são assuntos importantes (Francisco Alves, Guignard, Correio da Manhã, Baião) e pedem verbete refeito com a base certa, não remoção.
- Duplicados: escolher qual fica (ex.: "12 Angry Men" e "12 Homens e uma Sentença (1957)").

## Próximos passos (depois do ok)

1. Publicar o lote-piloto.
2. Etapa 1 em lotes de 25: corrigir os erros listados, na ordem de prioridade.
3. Etapa 2 (reescrita) e Etapa 3 (reconferir os reescritos sem pesquisa).

## Revisão em massa (a partir de 25/12/2026, com o ok do Miguel para publicar cada lote conferido)

Método: `revisao/INSTRUCOES-REVISAO.md`. Fila de 857 lotes de 25 em `revisao/lotes/` (prioridade 1 primeiro). Cada lote: redator → `edicoes.json`; conferente (outro agente) → `conferido.json`; publicação com `aplicar_lotes.py`. O que o conferente achou e o redator deixou passar fica em "faltou", para uma rodada de limpeza.

Lotes redigidos sem acesso ao original em inglês (cota de consultas esgotada), para segunda passada: 0038, 0042, 0043, 0045, 0046, 0051. Nos conferentes de 0022, 0025, 0028 e 0036 a cota acabou no fim; alguns ajustes foram aprovados pelo contexto.

| Data | Lotes publicados | Verbetes | Edições |
|---|---|---|---|
| 25/12 | piloto | 10 | — |
| 25/12 | 0001–0004 | 100 | 1.806 |
| 25/12 | 0005–0008 | 100 | 1.255 |
| 25/12 | 0009–0020 | 299 | 3.121 |
| 25/12 | 0021–0036 | 400 | 3.039 |
| 25/12 | 0037–0052 | 399 | 2.559 |
| 25/12 | 0053–0068 | 398 | 2.326 |
| 25/12 | 0069–0084 | 400 | 2.383 |
| 25/12 | 0085–0100 | 400 | 2.389 |

## Rodada diária (ritmo moderado, escolhido pelo Miguel em 26/12/2026)

Uma rodada por dia, cerca de 400 verbetes (16 lotes), disparada pela rotina "Sabichão – rodada diária da revisão". Depois de cada rodada, parar até o dia seguinte.

Como fazer a rodada, numa sessão nova:
1. Clonar o repositório em /home/user/bau-do-tesouro (branch main) e a branch oficina em /home/user/oficina (git worktree). Copiar varredura/load.py para /home/user/load.py e varredura/publicar.sh para /home/user/publicar.sh.
2. Ver o andamento: os lotes ficam em revisao/lotes/NNNN/. Lote com edicoes.json e sem conferido.json espera conferência; lote sem edicoes.json ainda não foi redigido. Lotes publicados aparecem na tabela acima.
3. Primeiro conferir os lotes que já têm edicoes.json (até 0196 conferidos e publicados em 1º/1; a próxima rodada começa redigindo 0197–0212). Depois redigir e conferir os seguintes, até somar 16 lotes publicados na rodada.
4. Cada redator é um agente que segue revisao/PROMPT-REDATOR.md; cada conferente é OUTRO agente, que segue revisao/PROMPT-CONFERENTE.md (com NNNN = número do lote). Até 32 agentes ao mesmo tempo.
5. Publicar os lotes conferidos com `/home/user/publicar.sh NNNN NNNN ...`: o script aplica, faz commit e push na main e na oficina e acrescenta a linha na tabela.
6. A Wikipédia em inglês recusava consultas por excesso de pedidos (26/12). Se voltar, varredura/prefetch.py baixa as bases para revisao/lotes/NNNN/base/.
| 27/12 | 0101–0116 | 396 | 2.325 |
| 28/12 | 0117–0132 | 399 | 2.326 |
| 29/12 | 0133–0148 | 399 | 2.422 |
| 30/12 | 0149–0164 | 396 | 2.141 |
| 31/12 | 0165–0180 | 398 | 2.312 |
| 01/01 | 0181–0196 | 396 | 2.222 |
| 02/01 | 0197–0212 | 394 | 2.169 |
