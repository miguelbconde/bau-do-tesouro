import json,glob
def load():
    I=json.load(open('/home/user/bau-do-tesouro/data/index.json'))
    meta={e[0]:e for e in I['e']}
    D={}
    for p in glob.glob('/home/user/bau-do-tesouro/data/c/*.json'):
        d=json.load(open(p)); 
        for k,v in d.items(): v['_file']=p.split('/')[-1]; D[k]=v
    return I,meta,D
def paras(e):
    out=[('l',i,p) for i,p in enumerate(e.get('l',[]))]
    for j,s in enumerate(e.get('x',[])):
        out.append(('h',j,s.get('h','')))
        for i,p in enumerate(s.get('p',[])): out.append(('x%d'%j,i,p))
    return out
