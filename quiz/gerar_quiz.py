import json,glob,re,collections,sys,unicodedata
root,ofi,out=sys.argv[1],sys.argv[2],sys.argv[3]
idx=json.load(open(root+'/data/index.json'))['e']
M={e[0]:dict(id=e[0],t=e[1],o=e[2],s=e[3],img=e[4],y=e[5],fl=e[6],k=e[10]) for e in idx}
C={}
for f in glob.glob(root+'/data/c/*.json'):C.update(json.load(open(f)))
fila={x['id'] for x in json.load(open(ofi+'/fila.json'))}
def nz(s):return unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
DISP={'Heraclitus':'Heráclito','Leonidas I':'Leônidas I','Ovid':'Ovídio','Hesiod':'Hesíodo','Homer':'Homero','Virgil':'Virgílio','Raphael':'Rafael','Joaquim Maria Machado de Assis':'Machado de Assis','Sophocles':'Sófocles','Euripides':'Eurípides','Aeschylus':'Ésquilo','Dante Alighieri':'Dante Alighieri','Plato':'Platão','Aristotle':'Aristóteles','Titian':'Ticiano','Socrates':'Sócrates'}
pers={}
for m in M.values():
  if m['fl']&1:
    for key in (m['t'],m['o']):
      if key:pers.setdefault(key,m)
def person(name):
  name=name.strip();m=pers.get(name)
  return m
def disp(name):
  m=person(name);t=m['t'] if m else name
  return DISP.get(t,DISP.get(name,t))
def clean(t):return re.sub(r'\s*\(.*?\)\s*$','',t).strip()
raw=collections.defaultdict(list)
BADC={'Luigi Illica','Arrigo Boito','Lorenzo Da Ponte','Felice Romani','Francesco Maria Piave'}
BADID={'o-alienista'}
IMGOK={'A Criação de Adão','A Dança','A Leiteira','A Noite Estrelada','A Ronda Noturna','A Tempestade','A Última Ceia','Apollo e Daphne','Bal du moulin de la Galette','Café Terraço à Noite','Campo de trigo com corvos','Cavaleiro, Morte e o Diabo','Davi','David','De onde viemos, o que estamos indo?','Ecstasy de Santa Teresa','Estátua equestre de Gattamelata','Haystacks','Impressão, Sunrise','Ivan the Terrible and His Son Ivan','Judite e Holofernes','Latas de Sopa Campbell','Madonna de Bruges','Melencolia I','Moisés','Mona Lisa','Mont Sainte-Victoire','O Casal Arnolfini','O Juízo Final','O Massacre em Chios','O Pensador','O Temerário Combatente','O enterro do conde de Orgaz','Olympia','Os Burghers de Calais','Os Caçadores na Neve','Os Comedores de Batata','Os Portões do Inferno','Os jogadores de cartas','Quarto em Arles','Retrato de Adele Bloch-Bauer I','Sistine Madonna','Um bar no Folies-Bergère','Um enterro em Ornans','Vista de Toledo','Vênus de Urbino'}
TITLE={'Impressão, Sunrise':'Impressão, Nascer do Sol'}
DISP.update({'Pieter Bruegel the Elder':'Pieter Bruegel, o Velho','George Frideric Handel':'Georg Friedrich Händel','Nicolaus Copernicus':'Nicolau Copérnico','Thucydides':'Tucídides','Euclid':'Euclides'})
for id,v in C.items():
  m=M.get(id);f=v.get('f') or {}
  if not m:continue
  def ok(a):return a and len(a)<40 and not re.search(r'[(),;/]| and | e |&',a)
  if m['s']=='literatura' and ok(f.get('Autor')) and not (m['fl']&1):raw['livros'].append([id,clean(m['t']),f['Autor'].strip(),''])
  if m['s']=='plasticas' and ok(f.get('Artista')) and not (m['fl']&1):
    a=f['Artista'].strip();img=m['img'] or ''
    fn=nz(img.split('|')[-1]) if img else ''
    words=[w for w in re.split(r'\W+',nz(a)) if len(w)>=4 and w not in ('elder','younger','pieter','jan','vincent')]
    if clean(m['t']) not in IMGOK:img=''
    raw['quadros'].append([id,clean(m['t']),a,img])
  if m['s']=='cinema' and ok(f.get('Direção')) and len(f['Direção'].split())<=3 and m['y'] and 'filme' in m['k']:raw['filmes'].append([id,clean(m['t']),f['Direção'].strip(),m['y']])
  if 'operaobra' in m['k']:
    see=v.get('see') or [];lead=(v.get('l') or [''])[0]
    for s in see[:4]:
      c=M.get(s)
      if c and 'compositor' in c['k']:
        sur=c['t'].split()[-1];L4=lead[:500]
        pos=L4.find(sur);lib=L4.lower().find('libret')
        if pos>=0 and (lib<0 or pos<lib) and c['t'] not in BADC:raw['operas'].append([id,clean(m['t']),c['t'],''])
        break
Q={}
for k,L in raw.items():
  cnt=collections.Counter(x[2] for x in L)
  # titulo ambiguo: mesmo titulo com autores diferentes
  ta=collections.defaultdict(set)
  for x in L:ta[nz(x[1])].add(x[2])
  good=[]
  for x in L:
    if len(ta[nz(x[1])])>1 or x[0] in BADID:continue
    if any(len(w)>=4 and w in nz(x[1]) for w in re.split(r'\W+',nz(x[2]))):continue
    if re.search(r'Disciples|Folio|sonnets|Lu Xixing',x[1]+x[2]):continue
    if x[0]=='dance' or x[1]=='Dance':continue
    x=[x[0],TITLE.get(x[1],x[1])]+x[2:]
    p=person(x[2])
    famous=x[0] in fila or (p and p['id'] in fila and cnt[x[2]]>=2)
    if not famous:continue
    if len(x[1])>60:continue
    good.append([x[0],x[1],disp(x[2]),x[3]])
  # autores com pelo menos 1 obra; pool de distratores = autores distintos
  Q[k]=sorted(good,key=lambda x:x[1])
  print(k,len(good),len({x[2] for x in good}),'img' if k=='quadros' else '',sum(1 for x in good if x[3]) if k=='quadros' else '')
# frases
F=json.load(open(sys.argv[4]));I=json.load(open(sys.argv[5]))
# citações dos livros de citações (quiz/citacoes.json): entram no "Quem disse?" e no "Em que peça?"
import os as _os
_cp=_os.path.join(_os.path.dirname(_os.path.abspath(sys.argv[4])),'citacoes.json')
if _os.path.exists(_cp):
  CIT=json.load(open(_cp))
  for c in CIT:
    if c.get('id') and c['id'] in M and M[c['id']]['t']!=c['autor']:DISP.setdefault(M[c['id']]['t'],c['autor'])
  have={re.sub(r'\W','',f[1].lower())[:40] for f in F}
  for c in CIT:
    if c.get('quiz') and re.sub(r'\W','',c['frase'].lower())[:40] not in have:
      F.append([c['autor'],(f"[{c['contexto']}] " if c.get('contexto') else '')+c['frase'],c['grupo'],c.get('id','')])
  PECAS=['Hamlet','Macbeth','Rei Lear','Otelo','Romeu e Julieta','Júlio César','O Mercador de Veneza','Como Gostais','A Tempestade','Noite de Reis','Sonho de uma Noite de Verão','Muito Barulho por Nada','Henrique V','Ricardo III','Antônio e Cleópatra']
  for c in CIT:
    if c.get('peca') in PECAS and len(c['frase'])<=160:
      I.append([f"Em que peça de Shakespeare está a fala “{c['frase']}”?",c['peca'],'letras','william-shakespeare',PECAS])
fr=[];miss=[]
for f in F:
  name=f[0];p=person(name);link=f[3] if len(f)>3 else (p['id'] if p else '')
  if link not in M:miss.append((name,link))
  ctx='';txt=f[1];mm=re.match(r'\[(.*?)\]\s*(.*)',txt)
  if mm:ctx,txt=mm.group(1),mm.group(2)
  fr.append([disp(name),txt,ctx,f[2],link])
inv=[[x[0],x[1] if len(x)>4 else disp(x[1]),x[2],x[3]]+([x[4]] if len(x)>4 else []) for x in I]
for x in inv:
  if x[3] not in M:miss.append(x)
print('frases',len(fr),'inv',len(inv),'miss',miss)
# distratores extra por grupo: pessoas famosas (fila) por secao
G={'cinema':['cinema'],'letras':['literatura'],'musica':['opera','artes'],'artes':['plasticas'],'brasil':[],'historia':['antiguidade','ideias','historia']}
extra={}
for g,secs in G.items():
  extra[g]=sorted({DISP.get(m['t'],m['t']) for m in M.values() if (m['fl']&1) and m['id'] in fila and m['s'] in secs and len(m['t'])<28 and '(' not in m['t']})
names_br=['Chacrinha','Gilberto Gil','Tom Jobim','Oscar Niemeyer','Oswald de Andrade','Tomie Ohtake','Machado de Assis','Silvio Santos','Adoniran Barbosa','Carmen Miranda','Vinicius de Moraes','Carlos Drummond de Andrade','Candido Portinari','Tarsila do Amaral','Heitor Villa-Lobos','Chico Buarque','Jorge Amado','Clarice Lispector','Pixinguinha','Noel Rosa','Dorival Caymmi','Elis Regina','Ary Barroso','Hebe Camargo']
extra['brasil']=[n for n in names_br if any(m['t']==n for m in M.values())]
extra['cinema']=[n for n in extra['cinema'] if n!='Irmãos Marx']  # evita opção ambígua com Groucho Marx
print({g:len(v) for g,v in extra.items()},extra['brasil'])
exec(open('/tmp/claude-0/q/paises.py').read()) if False else None
import importlib.util,os
spec=importlib.util.spec_from_file_location('pz',os.path.join(os.path.dirname(os.path.abspath(sys.argv[4])),'paises.py'));pz=importlib.util.module_from_spec(spec);spec.loader.exec_module(pz)
filaL=[x['id'] for x in json.load(open(ofi+'/fila.json'))]
nasc=[[i,DISP.get(M[i]['t'],M[i]['t']),M[i]['y']] for i in filaL if i in M and M[i]['fl']&1 and M[i]['y'] and 1000<M[i]['y']<2005]
print('paises',len(pz.P),'nasc',len(nasc))
json.dump({'paises':pz.P,'nasc':nasc,'livros':Q['livros'],'quadros':Q['quadros'],'operas':Q['operas'],'filmes':Q['filmes'],'frases':fr,'inv':inv,'extra':extra},open(out,'w'),ensure_ascii=False,separators=(',',':'))
