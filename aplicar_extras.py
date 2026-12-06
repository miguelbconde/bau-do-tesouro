"""Aplica os enriquecimentos de oficina/extras/<id>.json aos dados publicados.
Uso: python3 aplicar_extras.py CAMINHO_DO_SITE   (a branch main)

Formato de extras/<id>.json:
{
  "fo":  ["Metropolitan Museum of Art (ficha da obra)", "Encyclopaedia Britannica (conferência de fatos)"],
  "im":  [["https://...jpg  ou  commons:Nome_do_arquivo.jpg", "Legenda em português", "Crédito: museu, licença", "https://página-da-obra"]],
  "capa": true          # opcional: a primeira imagem nova vira a capa do verbete
}
Imagens novas entram sem duplicar as existentes. Rode DEPOIS de aplicar.py."""
import json, os, sys, glob, time, hashlib
site = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__))
idx_p = os.path.join(site, 'data', 'index.json'); I = json.load(open(idx_p, encoding='utf-8'))
pos = {e[0]: n for n, e in enumerate(I['e'])}
X = {os.path.basename(p)[:-5]: json.load(open(p, encoding='utf-8')) for p in glob.glob(os.path.join(here, 'extras', '*.json'))}
feitos = 0
for cp in sorted(glob.glob(os.path.join(site, 'data', 'c', '*.json'))):
    D = json.load(open(cp, encoding='utf-8')); mud = False
    for i in list(D):
        if i not in X: continue
        x = X.pop(i); e = D[i]; antes = json.dumps(e, sort_keys=True)
        if x.get('fo'): e['fo'] = x['fo']
        def conv(g):
            g = list(g)
            if g[0].startswith('commons:'):
                n = g[0][8:].replace(' ', '_'); g[0] = hashlib.md5(n.encode()).hexdigest()[:2] + '|' + n
            return g
        if not e.get('im') and I['e'][pos[i]][4]:
            e['im'] = [[I['e'][pos[i]][4], '']]
        novas = [g for g in map(conv, x.get('im', [])) if g and g[0] not in {h[0] for h in e.get('im', [])}]
        if novas:
            im = e.get('im', [])
            e['im'] = (novas + im) if x.get('capa') else (im + novas)
            if x.get('capa') or not I['e'][pos[i]][4]:
                I['e'][pos[i]][4] = e['im'][0][0]
        if json.dumps(e, sort_keys=True) != antes: mud = True; feitos += 1
    if mud: json.dump(D, open(cp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
if feitos:
    I['v'] = int(time.time()); json.dump(I, open(idx_p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('enriquecidos', feitos, '| sem verbete correspondente:', list(X))
