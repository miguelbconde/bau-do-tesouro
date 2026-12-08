# Mapa de fontes do Sabichão

Este mapa complementa o ESTILO.md. Até agora, o texto de cada verbete vinha de uma única fonte, a Wikipédia em inglês (fontes/<id>.txt). Os verbetes enriquecidos cruzam essa base com fontes de referência de cada área.

## As três categorias de fonte

**A. Livres: delas se pode tirar fatos, trechos e imagens, sempre com crédito.**
Imagens em domínio público (CC0) ou com licença livre, textos em domínio público e dados abertos. Delas o Sabichão pode reproduzir imagens e citar trechos, sempre creditando na linha "Fontes".

**B. De pesquisa: lidas e estudadas, nunca transcritas.**
São obras de referência protegidas por direitos autorais: enciclopédias, dicionários especializados, catálogos, sites de museus, teatros e cinematecas, ensaios críticos, obituários. Decisão editorial de dezembro de 2026: todas podem e devem ser usadas como material de pesquisa, isto é, lidas e consultadas para estudar o assunto e aprimorar o verbete. Delas se aproveita tudo o que for informação: fatos, datas, contexto, interpretações correntes (atribuídas, como "para a crítica…"), relações entre obras, episódios documentados.

O limite é não transcrever. Nenhuma frase copiada, nenhum trecho entre aspas tirado delas, nenhuma paráfrase colada ao original, sem seguir a ordem nem a estrutura do texto delas. Nos dossiês, as notas de pesquisa ficam em português e com palavras próprias, com a URL de origem. O texto final é sempre escrito do zero, no estilo do Sabichão, e a fonte é citada na linha "Fontes".

Aspas continuam permitidas para frases de época ditas ou escritas pelas próprias pessoas do verbete, como cartas, falas célebres, versos e libretos, desde que confirmadas, e para trechos de obras em domínio público.

**C. Para achar o resto: as pontes.**
Bases que ligam um verbete a todas as outras fontes.
- **Wikidata (CC0).** Cada verbete corresponde a um item que reúne os identificadores do mesmo assunto na Britannica, no Met, no Art Institute, no IMSLP, no Gutenberg, na Enciclopédia Itaú Cultural, no IMDb etc. É acessível direto da oficina: https://www.wikidata.org/wiki/Special:EntityData/Q….json
- **Wikipédia em português (CC BY-SA).** Boa para temas brasileiros e para confirmar títulos consagrados no Brasil. Também é acessível direto da oficina.

## Por área

### Artes plásticas
- A: **Metropolitan Museum of Art, Open Access.** Imagens e dados de obras em domínio público, em CC0. API: collectionapi.metmuseum.org. Só usar imagens com `isPublicDomain: true`.
- A: **Art Institute of Chicago.** API e imagens IIIF. Obras em domínio público em CC0; os textos descritivos da API estão em CC BY.
- A: **National Gallery of Art (Washington), Open Access.** Imagens em CC0 e dados abertos.
- A: **Rijksmuseum (Amsterdã).** Imagens em domínio público, com Rijksstudio e API.
- A: **Cleveland Museum of Art e Smithsonian Open Access.** CC0.
- B: **Enciclopédia Itaú Cultural** (arte brasileira), **Encyclopaedia Britannica**, **Oxford Art / Grove Art Online**, páginas oficiais dos museus que guardam a obra.

### Cinema
- A: **Biblioteca do Congresso dos EUA, National Film Registry.** Lista e ficha dos filmes preservados (dados do governo americano). Os ensaios do registro são assinados por convidados e entram como fonte B.
- A: **Imagens do Commons.** Fotos de divulgação dos estúdios americanos anteriores a 1964 que caíram em domínio público.
- B: **AFI Catalog** (American Film Institute), **British Film Institute (BFI)**, **Britannica**, **Cinemateca Brasileira** (filmografia brasileira), **TCM**.

### Literatura
- A: **Projeto Gutenberg** e **Domínio Público** (portal do MEC). Textos integrais de obras em domínio público. Permitem citar com exatidão a primeira frase de um romance, um verso, uma fala. É acessível direto da oficina.
- A: **Biblioteca Nacional Digital (Brasil)**: primeiras edições e ilustrações antigas.
- B: **Britannica**, **Academia Brasileira de Letras** (biografias dos acadêmicos), **Poetry Foundation**, **Enciclopédia Itaú Cultural** (literatura brasileira).

### Música clássica e ópera
- A: **IMSLP.** Partituras e primeiras edições em domínio público. As capas e frontispícios antigos servem de imagem; os dados de estreia e de dedicatória servem de fato.
- A: **Imagens do Commons.** Retratos, cartazes de estreia e fotos de cantores históricos.
- B: **The Penguin Companion to Classical Music** (Paul Griffiths, Penguin, 2004). Lido por inteiro em dezembro de 2026; as notas, em português e com palavras próprias, estão nos dossiês dos verbetes de música e ópera, na seção "The Penguin Companion to Classical Music". O livro não fica no repositório.
- B: **Grove Music Online** (Oxford), **Britannica**, sites dos teatros (Metropolitan Opera, Scala, Theatro Municipal), **Opera Online** e libretos publicados.

## Regras de uso (somam-se às do ESTILO.md)

1. Fato novo só entra se aparecer numa fonte A ou B identificada. O ideal é ter duas fontes. Se uma fonte de conferência contradiz a base, vale a mais autorizada, e o caso é anotado no dossiê.
2. Citação entre aspas só com trecho de fonte A (domínio público) ou com frase célebre dita pela própria pessoa, atribuída de modo idêntico em duas fontes. Nunca citar o texto de uma fonte B.
3. Imagem nova só de acervo com licença livre declarada na página da obra, com legenda em português e crédito: "Metropolitan Museum of Art, Nova York · domínio público".
4. A linha "Fontes" lista, em ordem, a base (Wikipédia) e as fontes efetivamente usadas, pelo nome, sem links.
5. Títulos de obras: o título brasileiro só entra se for confirmado numa fonte brasileira (Wikipédia em português, Cinemateca, Itaú Cultural ou edição brasileira).

## Mecânica

- `textos/<id>.txt`: o texto, como antes (aplicado por aplicar.py).
- `extras/<id>.json`: linha de fontes e imagens novas (aplicado por aplicar_extras.py, depois de aplicar.py).
- `dossies/<id>.md`: o dossiê da pesquisa, com cada fato novo e a URL de onde veio. É o registro de conferência.
