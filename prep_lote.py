"""Prepara o próximo lote do enriquecimento com novas fontes.
Uso: python3 prep_lote.py CAMINHO_DA_MAIN N_POR_AREA [ids extras...]
Escolhe os próximos verbetes de fila-fontes.json ainda sem extras/<id>.json,
grava base/<id>.txt (texto publicado + ficha + imagens) e lote_atual.json."""
import json, os, sys, glob
site, n = sys.argv[1], int(sys.argv[2]); here = os.path.dirname(os.path.abspath(__file__))
fila = json.load(open(os.path.join(here, 'fila-fontes.json')))
I = json.load(open(os.path.join(site, 'data', 'index.json'))); M = {e[0]: e for e in I['e']}
pul = {l.split(' – ')[0].strip() for l in open(os.path.join(here, 'pulados.txt')) if l.strip()}
areas = ['plasticas', 'cinema', 'literatura', 'opera', 'artes']
lote = {a: [] for a in areas}
for i in sys.argv[3:]:
    lote[M[i][3]].append(i)
for i in fila:
    a = M[i][3]
    if os.path.exists(os.path.join(here, 'extras', i + '.json')) or i in pul or i in lote[a]: continue
    if len(lote[a]) < n: lote[a].append(i)
ids = [i for a in areas for i in lote[a]]
want = set(ids)
for cp in glob.glob(os.path.join(site, 'data', 'c', '*.json')):
    D = json.load(open(cp))
    for i in want & set(D):
        e = D[i]; t = '\n\n'.join(e.get('l', []))
        for x in e.get('x', []): t += '\n\n## ' + x['h'] + '\n\n' + '\n\n'.join(x['p'])
        if e.get('go'): t += '\n\n## Fofocas registradas\n\n' + '\n\n'.join(e['go'])
        t += '\n\nFicha: ' + json.dumps(e.get('f', {}), ensure_ascii=False)
        t += '\nImagens já publicadas: ' + json.dumps(e.get('im', [])[:20], ensure_ascii=False)
        t += '\nImagem de capa no índice: ' + str(M[i][4])
        open(os.path.join(here, 'base', i + '.txt'), 'w').write('# ' + M[i][1] + ' (en: ' + e.get('en', '') + ')\n\n' + t)
json.dump(lote, open(os.path.join(here, 'lote_atual.json'), 'w'), ensure_ascii=False, indent=1)
for a in areas: print(a, ' '.join(lote[a]))
