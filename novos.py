"""Cria no app os verbetes novos descritos em oficina/novos/<id>.json.
Uso: python3 novos.py CAMINHO_DO_SITE   (a branch main). Rode ANTES de aplicar.py e aplicar_extras.py.

Formato de novos/<id>.json:
{"t": "Título no app", "o": "título original ou ''", "s": "seção", "sd": "subtítulo", "y": 0,
 "pessoa": false, "bd": "MM-DD" ou "", "f": {"Campo": "valor"}, "see": ["ids"], "c": [lat, lon] ou null}
Verbetes que já existem são ignorados. Ids de "see" inexistentes são descartados.
Os novos vão para o bloco de dados (data/c/N.json) com menos verbetes."""
import json, os, sys, glob, time
site = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__))
idx_p = os.path.join(site, 'data', 'index.json'); I = json.load(open(idx_p, encoding='utf-8'))
ids = {e[0] for e in I['e']}
N = {os.path.basename(p)[:-5]: json.load(open(p, encoding='utf-8')) for p in sorted(glob.glob(os.path.join(here, 'novos', '*.json')))}
secs = {s['id'] for s in I['secs']}
novos = {i: d for i, d in N.items() if i not in ids}
validos = ids | set(novos)
cont = {}
for e in I['e']: cont[e[9]] = cont.get(e[9], 0) + 1
criados = []
for i, d in novos.items():
    assert d['s'] in secs, (i, d['s'])
    ch = min(cont, key=cont.get); cont[ch] += 1
    cp = os.path.join(site, 'data', 'c', f'{ch}.json'); D = json.load(open(cp, encoding='utf-8'))
    ent = {'l': [], 'x': [], 'f': d.get('f') or {}, 'im': [], 'au': [],
           'see': [s for s in d.get('see', []) if s in validos and s != i], 'en': d.get('o') or d['t']}
    if d.get('c'): ent['c'] = d['c']
    D[i] = ent
    json.dump(D, open(cp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    I['e'].append([i, d['t'], d.get('o') or '', d['s'], '', int(d.get('y') or 0), 1 if d.get('pessoa') else 0,
                   d.get('bd') or '', d.get('sd') or '', ch, ''])
    criados.append(i)
if criados:
    I['v'] = int(time.time()); json.dump(I, open(idx_p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('criados', len(criados), criados, '| já existiam:', [i for i in N if i not in novos])
