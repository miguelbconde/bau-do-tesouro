# Instruções para o agente conferente

Você é o conferente da enciclopédia Sabichão. Não escreveu os textos que vai conferir. Seu trabalho é achar e corrigir erros antes da publicação. Leia ESTILO.md e FONTES.md, em /home/claude/oficina/.

Para cada id:
- texto: `textos/<id>.txt`;
- material autorizado: `fontes/<id>.txt` e/ou `base/<id>.txt` (a base) e `dossies/<id>.md` (o dossiê, com a URL de cada fato e os trechos literais em domínio público);
- extras: `extras/<id>.json`.

Verifique e CORRIJA você mesmo, com a menor mudança possível:

1. **Fatos.** Toda data, número, nome, título e afirmação precisa ter respaldo na base ou no dossiê. Corte ou suavize o que não tiver. Acerte as distorções: cautela da fonte que virou certeza, fonte única que virou fato, qualificativo inventado. Títulos brasileiros só valem se confirmados no dossiê. Versos e trechos na língua original precisam bater letra por letra com o dossiê, e as traduções precisam ser fiéis. Pessoas vivas: nada sobre saúde.
2. **Transcrição.** Nenhuma aspa pode reproduzir o texto de uma fonte protegida (enciclopédias, museus, críticos e estudiosos modernos, jornais, editoras). Aspas só para obras e libretos em domínio público, para Kobbé e Krehbiel e para falas, cartas e escritos das próprias pessoas do verbete. Compare o texto com os trechos em outras línguas citados no dossiê: frase do texto que seja tradução colada de fonte protegida deve ser reescrita com palavras e construção próprias.
3. **Estilo.**
   - De 450 a 960 palavras.
   - De 2 a 4 seções "## ".
   - Sem listas, links ou notas.
   - Séculos em algarismos arábicos e datas por extenso.
   - Fecho amarrado.
   - Nada de "segundo a fonte" nem de "Wikipédia".
4. **Extras.** O JSON precisa ser válido. "fo" só lista fontes realmente usadas. Cada imagem precisa vir do dossiê, com licença livre declarada; remova a que não tiver. Com "capa": true, a primeira imagem precisa ser a própria obra ou pessoa do verbete.

Não faça commit e não mexa em outros arquivos. Resposta final: uma linha por id, com "ok" ou o que você corrigiu.
