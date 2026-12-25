import sys,re,json,collections,unicodedata
sys.path.insert(0,'/home/user'); from load import *
I,meta,D=load()
H=json.load(open('hits3.json'))
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
STOP={'the','of','and','film','filme','opera','novel','play','musical','song','aria','with','from','for','that','this'}
A=[];DU=[]
def add(L,k,c): L.append([k,meta[k][1],meta[k][3],int(bool(D[k].get('ed'))),'l',c])
for k,e in D.items():
    lead=' '.join(e.get('l',[])); full=lead+' '+' '.join(p for s in e.get('x',[]) for p in s.get('p',[]))
    en=e.get('en','') or ''; tags=meta[k][10] or ''; sec=meta[k][3]
    if re.search(r'pode (se )?referir(-se)? a|pode significar|refere-se a (vários|diversos)|é um sobrenome|Pessoas notáveis com o (sobre)?nome',lead) and len(lead)<450:
        add(A,k,'desambiguação: '+lead[:140]); continue
    if 'aria' in tags and not re.search(r'ária|aria|dueto|canção|coro|romança|cavatina|cabaletta|recitativo|monólogo|cena',norm(lead[:400])):
        add(A,k,'ária com o texto da ópera inteira: '+lead[:120]); continue
    if sec=='cinema' and 'filme' in tags and (re.search(r'\((novel|play|musical|book|short story|opera|song|comics)\)',en) or re.match(r'.{0,160}\b(é|foi) (um romance|uma peça|um musical|um livro|um conto|uma ópera|uma canção)\b',lead)):
        add(A,k,f'era para ser filme, mas a base é "{en}": '+lead[:120]); continue
    toksT=[t for t in re.findall(r'[a-z0-9]{4,}',norm(re.sub(r'\(.*?\)','',meta[k][1]))) if t not in STOP]
    toksE=[t for t in re.findall(r'[a-z0-9]{4,}',norm(re.sub(r'\(.*?\)','',en))) if t not in STOP]
    nf=norm(full[:4000])
    if toksT and toksE and not any(t in nf for t in toksT) and not any(t in nf for t in toksE):
        add(A,k,'nem o título nem o original aparecem no texto: '+lead[:120])
by=collections.defaultdict(list)
for k,e in D.items(): by[(e.get('en') or '').strip().lower()].append(k)
for en,ks in by.items():
    if en and len(ks)>1:
        for k in ks: add(DU,k,'mesma base que '+', '.join(x for x in ks if x!=k)+f' ({en})')
for k,m in meta.items():
    if m[2] and m[3]=='cinema':
        for o,mo in meta.items():
            pass
byt=collections.defaultdict(list)
for k,m in meta.items(): byt[m[1].strip().lower()].append(k)
seen={x[0] for x in DU}
for k,m in meta.items():
    if m[2] and m[3]=='cinema':
        for o in byt.get(m[2].strip().lower(),[]):
            if o!=k and o not in seen and D[o].get('en','').split(' (')[0].lower()==D[k].get('en','').split(' (')[0].lower() and D[o].get('en')==D[k].get('en'):
                add(DU,o,f'mesmo filme que {k}')
H['8_assunto_errado']=A; H['9_duplicado']=DU
H.pop('9_duplicado_ou_homonimo',None)
json.dump(H,open('hits4.json','w'),ensure_ascii=False)
for c in sorted(H):
    ks=set(x[0] for x in H[c]); print(f'{c:28s} {len(H[c]):6d} ocorr. {len(ks):6d} verb.  reescritos:{sum(1 for x in ks if D[x].get("ed"))}')
import random; random.seed(3)
for x in random.sample(A,40): print(x[0],'|',x[2],'|',x[5][:150])
