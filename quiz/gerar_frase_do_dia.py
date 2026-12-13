# Gera data/frases.json da main (frase do dia na página inicial).
# Uso: python3 quiz/gerar_frase_do_dia.py <pasta da main>
# Fontes: quiz/citacoes.json (livros de citações) + quiz/frases.json (frases conferidas nas Leituras).
import json,sys,os,re,random
here=os.path.dirname(os.path.abspath(__file__));root=sys.argv[1]
CIT=json.load(open(os.path.join(here,'citacoes.json')));F=json.load(open(os.path.join(here,'frases.json')))
out=[];seen=set()
def add(fr,au,l2,id):
  k=re.sub(r'\W','',fr.lower())[:40]
  if k in seen:return
  seen.add(k);out.append([fr,au,l2,id])
for c in CIT:
  l2=c.get('contexto') or c.get('obra') or ''
  if c.get('peca'):
    l2=c.get('obra') or c['peca']
    if c.get('personagem') and c['personagem']!=c['peca']:l2=f"{l2} · fala de {c['personagem']}"
  add(c['frase'],c['autor'],l2,c.get('id',''))
for f in F:
  t=f[1];ctx='';m=re.match(r'\[(.*?)\]\s*(.*)',t)
  if m:ctx,t=m.group(1),m.group(2)
  add(t,f[0],ctx,f[3] if len(f)>3 else '')
random.Random(20261213).shuffle(out)
json.dump({'inicio':'2026-01-01','f':out},open(os.path.join(root,'data','frases.json'),'w'),ensure_ascii=False,separators=(',',':'))
print('frases do dia:',len(out))
