"""Aplica as edições conferidas (revisao/lotes/NNNN/conferido.json) aos dados publicados.
Uso: python3 aplicar_lotes.py CAMINHO_DO_SITE NNNN [NNNN ...]
Marca cada verbete editado com "rev": 1. Edição cujo "antes" não for achado é pulada e listada."""
import json,os,sys,glob,time
site=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
E=[];
for n in sys.argv[2:]:
    p=os.path.join(here,'revisao','lotes',n,'conferido.json')
    if os.path.exists(p): E+= [dict(e,lote=n) for e in json.load(open(p,encoding='utf-8')).get('edicoes',[])]
by={}
for e in E: by.setdefault(e['id'],[]).append(e)
idx_p=os.path.join(site,'data','index.json'); I=json.load(open(idx_p,encoding='utf-8')); pos={x[0]:n for n,x in enumerate(I['e'])}
ok=0;falhou=[];verb=0
def get(ent,onde):
    a=onde.split('/')
    if a[0]=='l': return ent['l'],int(a[1])
    if a[0]=='x':
        s=ent['x'][int(a[1])]
        return (s,'h') if a[2]=='h' else (s['p'],int(a[2]))
    if a[0]=='go': return ent['go'][int(a[1])]['p'],int(a[2])
    if a[0]=='f': return ent['f'],'/'.join(a[1:])
for cp in sorted(glob.glob(os.path.join(site,'data','c','*.json'))):
    D=json.load(open(cp,encoding='utf-8')); mud=False
    for i in list(D):
        if i not in by: continue
        hit=False
        for e in by[i]:
            if e['onde']=='t':
                I['e'][pos[i]][1]=e['depois']; ok+=1; hit=True; continue
            try:
                cont,k=get(D[i],e['onde']); cur=cont[k]
            except Exception: falhou.append((e['lote'],i,e['onde'],'onde inválido')); continue
            if e['antes'] and e['antes'] in cur:
                cont[k]=' '.join(cur.replace(e['antes'],e['depois'],1).split()) if isinstance(cur,str) else cur; ok+=1; hit=True
            else: falhou.append((e['lote'],i,e['onde'],'antes não achado'))
        if hit:
            if isinstance(D[i].get('l'),list): D[i]['l']=[p for p in D[i]['l'] if p.strip()]
            for s in D[i].get('x',[]): s['p']=[p for p in s.get('p',[]) if p.strip()]
            if D[i].get('f'): D[i]['f']={a:b for a,b in D[i]['f'].items() if str(b).strip()}
            D[i]['rev']=1; mud=True; verb+=1
    if mud: json.dump(D,open(cp,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
if verb:
    I['v']=int(time.time()); json.dump(I,open(idx_p,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('edições aplicadas',ok,'| verbetes',verb,'| puladas',len(falhou))
for f in falhou: print('  pulada',*f)
