"""Aplica as correções da Etapa 1 (oficina/correcoes/<id>.json) aos dados publicados.
Uso: python3 aplicar_correcoes.py CAMINHO_DO_SITE   (a branch main)
Formato: {"l": [...], "x": [...], "f": {...}, "go": [...] (opcional), "titulo_sugerido": "" (opcional)}
Diferente de aplicar.py, NÃO marca o verbete como reescrito ("ed"): marca "rev": 1 (corrigido).
Só aplica os ids listados em correcoes/aprovados.txt (um por linha), para que nada vá ao ar sem o ok do Miguel."""
import json,os,sys,glob,time
site=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
ok_p=os.path.join(here,'correcoes','aprovados.txt')
ok={l.strip() for l in open(ok_p,encoding='utf-8')} if os.path.exists(ok_p) else set()
C={os.path.basename(p)[:-5]:json.load(open(p,encoding='utf-8')) for p in glob.glob(os.path.join(here,'correcoes','*.json'))}
C={k:v for k,v in C.items() if k in ok}
idx_p=os.path.join(site,'data','index.json'); I=json.load(open(idx_p,encoding='utf-8')); pos={e[0]:n for n,e in enumerate(I['e'])}
feitos=0
for cp in sorted(glob.glob(os.path.join(site,'data','c','*.json'))):
    D=json.load(open(cp,encoding='utf-8')); mud=False
    for i in list(D):
        if i not in C: continue
        c=C.pop(i); e=D[i]
        for k in ('l','x','f','go'):
            if k in c: e[k]=c[k]
        if c.get('titulo_sugerido'): I['e'][pos[i]][1]=c['titulo_sugerido']
        e['rev']=1; mud=True; feitos+=1
    if mud: json.dump(D,open(cp,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
if feitos:
    I['v']=int(time.time()); json.dump(I,open(idx_p,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('corrigidos',feitos,'| aprovados sem verbete:',list(C))
