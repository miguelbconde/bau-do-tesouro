"""Monta a fila da revisão (Etapa 1) por prioridade e grava os lotes de 25 em revisao/lotes/NNNN/entrada.json"""
import sys,json,re,os,collections
sys.path.insert(0,'/home/user'); from load import *
I,meta,D=load()
H=json.load(open('/home/user/scan/hits5.json'))
hint=collections.defaultdict(list)
for c,v in H.items():
    for x in v: hint[x[0]].append(c.split('_',1)[1]+': '+x[5][:120])
inc=collections.Counter(s for e in D.values() for s in e.get('see',[]))
def txt(e): return ' '.join(p for _,_,p in paras(e) if isinstance(p,str))
ES=re.compile(r'Espanh|espanhol|Astúri|Oviedo|Gijón|Madri|Lorca|Falla|Andaluz|Granada|Sevilha|Barcelona|Catalu',re.I)
PC=re.compile(r'Poços de Caldas|minera|minério|mina\b|minas de|energia|hidrelétric|usina|petróleo|carvão|nuclear',re.I)
def prio(k):
    m=meta[k]; s=m[3]; t=txt(D[k])
    if s=='cinema' and (m[5] and m[5]<1970 or re.search(r'estrela|diretor|fofoca|ladob',m[10] or '')): return 1
    if s in ('plasticas','antiguidade'): return 1
    if s=='cinema': return 1.5
    if ES.search(t[:3000]) or s in ('opera','literatura'): return 2
    if s=='minerio' or PC.search(t[:2000]): return 3
    return 4
ids=[k for k,e in D.items() if not e.get('ed') and not e.get('rev')]
ids.sort(key=lambda k:(prio(k),-inc[k],k))
lotes=[ids[i:i+25] for i in range(0,len(ids),25)]
for n,L in enumerate(lotes,1):
    d=f'revisao/lotes/{n:04d}'; os.makedirs(d,exist_ok=True)
    out=[]
    for k in L:
        e=D[k]; P={}
        for i,p in enumerate(e.get('l',[])): P[f'l/{i}']=p
        for j,s in enumerate(e.get('x',[])):
            P[f'x/{j}/h']=s.get('h','')
            for i,p in enumerate(s.get('p',[])): P[f'x/{j}/{i}']=p
        for n2,v in (e.get('f') or {}).items(): P['f/'+n2]=str(v)
        for j,s in enumerate(e.get('go',[]) if isinstance(e.get('go'),list) else []):
            if isinstance(s,dict):
                for i,p in enumerate(s.get('p',[])): P[f'go/{j}/{i}']=p
        out.append({'id':k,'titulo':meta[k][1],'secao':meta[k][3],'en':e.get('en',''),'texto':P,'pistas':hint.get(k,[])[:12]})
    json.dump(out,open(d+'/entrada.json','w'),ensure_ascii=False,indent=0)
json.dump({'lotes':len(lotes),'prioridade':[ [n+1,prio(L[0])] for n,L in enumerate(lotes)]},open('revisao/lotes/fila.json','w'))
print(len(ids),'verbetes',len(lotes),'lotes', collections.Counter(prio(k) for k in ids))
