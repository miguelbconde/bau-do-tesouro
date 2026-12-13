# Pacote arquitetura do Ocidente (pedido de Miguel, 13/12/2026)

Os marcos da arquitetura ocidental, da Grécia ao Renascimento: os estilos, as colunas e suas variações, os templos, as igrejas e os arquitetos. A arquitetura moderna fica de fora. Público: leitores de 80 anos ou mais, curiosos e cultos, sem formação técnica. Os termos técnicos (entablamento, capitel, frontão, abóbada de nervuras, arcobotante, cúpula, tambor, lanterna) devem ser explicados com uma definição curta e concreta na primeira vez em que aparecem. O leitor precisa sair sabendo RECONHECER o que vê: como distinguir uma coluna dórica de uma jônica, uma igreja românica de uma gótica.

Lista por grupo em `lote_arquitetura.json`. Um item está FEITO quando existem `dossies/<id>.md`, `textos/<id>.txt` e `extras/<id>.json`.

Ids novos (não existem no app): `catedral-de-chartres`, `donato-bramante`, `villa-rotonda`. Para eles, além dos três arquivos, crie `novos/<id>.json` no formato descrito em `novos.py` (seção "artes"; ficha "f" com 3 a 6 campos curtos, todos confirmados no dossiê; "see" com ids de verbetes existentes que tenham a ver, conferidos em /home/claude/bau-do-tesouro/data/index.json; "c" = [lat, lon] para edifícios; "pessoa": true e "y" = ano de nascimento só se for certo).

## Fontes recomendadas (somam-se ao FONTES.md)

- A (livres, podem ser citadas entre aspas, com tradução fiel): Vitrúvio, *De architectura* (tradução de Morris Hicky Morgan, 1914, no Gutenberg); Vasari, *Vidas* (tradução de Gaston de Vere, 1912-1915, no Gutenberg) para Brunelleschi, Alberti, Bramante; Plutarco, *Vida de Péricles* (Gutenberg) para o Partenon; Pausânias; Procópio, *Dos edifícios*, para Santa Sofia; Palladio, *Os quatro livros da arquitetura* (edições antigas em domínio público). Wikidata e Wikipédia em português.
- B (pesquisa, nunca transcrever): Encyclopaedia Britannica; Heilbrunn Timeline of Art History do Metropolitan Museum; Smarthistory; Khan Academy; UNESCO World Heritage Centre (whc.unesco.org: descrição e datas dos bens tombados); sites oficiais dos monumentos (Parco archeologico del Colosseo, Opera di Santa Maria del Fiore, Fabbrica di San Pietro, Opera della Primaziale Pisana, Cathédrale de Chartres, Notre-Dame de Paris e o canal da reconstrução, Ministério da Cultura da Grécia); Getty Art & Architecture Thesaurus para definições de termos.
- Notre-Dame: incluir o incêndio de 15 de abril de 2019 e a reabertura em dezembro de 2024, com datas conferidas em fonte de referência.

## Imagens

São o ponto alto do pacote: o pedido é ter "imagens bacanas". Até 3 imagens novas por verbete, só do Wikimedia Commons, com licença livre CONFERIDA pela API (`https://commons.wikimedia.org/w/api.php?action=query&titles=File:NOME&prop=imageinfo&iiprop=url|extmetadata&format=json`, User-Agent "SabichaoBot/1.0", com pausa entre os pedidos). Anote no dossiê a licença e o autor que a API devolver. Prefira:
- fotografias nítidas e bonitas do edifício inteiro, de dia;
- um detalhe que ensine (o capitel, a fachada, os arcobotantes, a rosácea, o interior da cúpula);
- para as ordens e termos, um desenho ou gravura comparativo (gravuras antigas em domínio público são ótimas).
Use `"capa": true` quando a capa atual (ver `base/<id>.txt`) não mostrar o próprio assunto ou for fraca; a primeira imagem vira a capa. Nos ids novos, a primeira imagem é sempre a capa.

## Títulos

Se o título atual no app estiver em inglês ou errado (ex.: Parthenon, Erechtheion, Hagia Sophia, Vitruvius, "Vidro manchado" para stained glass), proponha o título em português consagrado, confirmado na Wikipédia em português ou outra fonte brasileira, numa linha "TÍTULO PROPOSTO:" no início do dossiê. Não altere o índice; quem coordena aplica.
