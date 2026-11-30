"""Aplica os textos de oficina/textos/*.txt aos dados publicados.
Uso: python3 aplicar.py CAMINHO_DO_SITE   (pasta com data/index.json, ou seja, a branch main)
Formato do texto: parágrafos separados por linha em branco; '## ' inicia seção; *itálico*."""
import json,os,sys,glob,time
site=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
idx_p=os.path.join(site,'data','index.json'); I=json.load(open(idx_p,encoding='utf-8'))
pos={e[0]:n for n,e in enumerate(I['e'])}
textos={os.path.basename(p)[:-4]:open(p,encoding='utf-8').read() for p in glob.glob(os.path.join(here,'textos','*.txt'))}
def parse(s):
    L=[];X=[];cur=None
    for bl in [x.strip() for x in s.replace('\r','').split('\n\n') if x.strip()]:
        if bl.startswith('## '): cur={'h':bl[3:].strip(),'lvl':2,'p':[]}; X.append(cur)
        elif cur: cur['p'].append(' '.join(bl.split('\n')))
        else: L.append(' '.join(bl.split('\n')))
    return L,X
feitos=0;falta=[]
for cp in sorted(glob.glob(os.path.join(site,'data','c','*.json'))):
    D=json.load(open(cp,encoding='utf-8')); mud=False
    for i in list(D):
        if i in textos:
            L,X=parse(textos[i])
            if D[i].get('ed') and D[i].get('l')==L and D[i].get('x')==X: textos.pop(i); continue
            D[i]['l']=L; D[i]['x']=X; D[i]['ed']=1; mud=True; feitos+=1
            I['e'][pos[i]][6]|=16; textos.pop(i)
    if mud: json.dump(D,open(cp,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
falta=list(textos)
if feitos:
    I['v']=int(time.time()); json.dump(I,open(idx_p,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('aplicados',feitos,'| sem verbete correspondente:',falta)
