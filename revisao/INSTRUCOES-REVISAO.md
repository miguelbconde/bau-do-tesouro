# Revisão em massa (Etapa 1) — instruções para redatores e conferentes

O Sabichão é uma enciclopédia em português do Brasil para leitores de 80+ anos. Estes verbetes são tradução automática da Wikipédia em inglês e estão cheios de absurdos. O objetivo é que cada frase fique correta, com sentido e fiel à base, sem criar assuntos novos e sem mudar o visual.

## O que procurar (leia CADA frase do verbete, inclusive títulos de seção e ficha)
- Frases sem sentido, cortadas no meio, termos deslocados ou absurdos de tradução literal. Exemplos reais: "correntes de pelúcia" (eddy currents = correntes parasitas), "meninos de pelúcia" (Teddy Boys), "couro de criança" (kid leather = pelica), "um ataque de petróleo" (oil strike = descoberta de petróleo), "reivindicação de petróleo" (oil claim = concessão), "chapéu de topo" (top hat = cartola), "Sentado Bull" (Touro Sentado), "o dia pediu o divórcio" (Laraine Day = Day).
- Gênero trocado ("foi um pintor" para mulher; "uma barítono").
- Falsos cognatos: "eventualmente" por "por fim/acabou", "indiano" por indígena (contexto americano), "ala" por tutelado(a), "audiência" por público, "realizar" por perceber, "pretender" por fingir, "livraria" por biblioteca, "físico" por médico, "parentes" por pais, "costume" por figurino, "ultimamente" por "por fim".
- Palavras repetidas ("lírica lírica"), repetição de radical ("significado significativo").
- Parênteses vazios "( ; )", lixo "(é, ...)", "é, é, é", "Ár Ár", "File:", "[[", "(aged 87)", datas grudadas "(18981986)".
- Inglês esquecido no texto e na ficha ("BC" → "a.C.", "aged", "for", "and", "Early January"). Títulos de obras podem ficar no original entre *asteriscos* se não houver título brasileiro confirmado; nunca invente tradução literal de título apresentada como se fosse o título.
- Nomes com forma portuguesa usual (Filipe II, Isabel de Valois, Crasso, Salústio, Sula, Touro Sentado), grafia do Brasil (Groenlândia, Helsinque), séculos em algarismos arábicos ("século 19").
- Frases que dizem uma coisa absurda (um prato "é um tipo de pelúcia"): descubra o que a base diz e corrija.

## Limite de consultas
Se existir a pasta revisao/lotes/NNNN/base/, cada <id>.txt nela é o texto da Wikipédia em inglês do verbete: use-o como base, sem gastar WebFetch.
A cota de leituras da web (WebFetch) é dividida entre dezenas de agentes e acaba rápido. Use no máximo 4 leituras por lote, só para frases realmente incompreensíveis ou fatos que precise mudar. Se a cota acabar ou a Wikipédia estiver bloqueada: corrija a tradução pelo próprio contexto quando o sentido for claro; não corte fato que o texto já diz com clareza; corte só o que não tem sentido nem conserto; não mude nenhum fato. Nesse caso, ponha "sem_base": true no JSON de saída.

## Regras de fidelidade
- A base é o artigo da Wikipédia em inglês (campo "en"). Quando uma frase estiver sem sentido e você não tiver certeza do que o original diz, leia a base com WebFetch (https://en.wikipedia.org/wiki/<en com _>). Nada de memória para fatos.
- Corrigir a tradução para dizer o que a base diz não exige segunda fonte. Mas, se a correção mudar um FATO (data, número, nome, título, lugar) em relação ao texto atual, ou se você desconfiar que a base está errada, confirme em pelo menos uma outra fonte confiável (pt.wikipedia, Britannica, museus, AFI etc.). Na dúvida, corte a frase ou o trecho.
- Título brasileiro de obra só se confirmado em fonte brasileira (pt.wikipedia com [bra], Cinemateca, Itaú Cultural, edição brasileira).
- Não transcreva fontes protegidas. Não crie seções nem acrescente assuntos.
- Corte o que não tiver conserto: frase truncada sem sentido, lista despejada, lixo.
- Verbete inteiro sobre o assunto errado, página de desambiguação ou verbete muito ruim e pouco importante: não reescreva; registre em "propostas".

## Formato da saída do REDATOR: revisao/lotes/NNNN/edicoes.json
{"edicoes": [{"id": "...", "onde": "l/0", "antes": "trecho exato", "depois": "trecho corrigido", "motivo": "curto"}],
 "propostas": [{"id": "...", "tipo": "assunto errado | desambiguação | tirar do ar | duplicado", "motivo": "..."}],
 "lidos": ["todos os ids lidos"]}
- Título do verbete no app errado (tradução literal, nome em inglês quando há forma portuguesa usual, grafia antiga): use "onde": "t", "antes": título atual, "depois": título novo.
- "onde" é a chave do trecho em entrada.json ("l/0", "x/2/1", "x/0/h", "f/Morte", "go/1/0").
- "antes" tem de ser um pedaço EXATO do texto atual daquela chave (copie com cuidado), curto mas único. Para cortar, "depois": "". Para trocar o parágrafo inteiro, "antes" = parágrafo inteiro.
- Agrupe correções vizinhas numa edição só.

## Formato da saída do CONFERENTE: revisao/lotes/NNNN/conferido.json
Mesmo formato de "edicoes", só com as edições aprovadas (mantidas, ajustadas ou acrescidas de pequenos acertos nelas), mais "rejeitadas": [{"id","onde","antes","motivo"}] e "faltou": [{"id","onde","problema"}] para erros que o redator deixou passar (o conferente não os corrige; vão para a próxima rodada). O conferente lê o texto final de cada edição no contexto e confere cada fato alterado.
