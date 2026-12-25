import sys,re,json,collections,unicodedata
sys.path.insert(0,'/home/user'); from load import *
exec(open('scan2.py').read().split("for k,e in D.items():")[0].split("I,meta,D=load()")[1])  # reuse regexes
I,meta,D=load()
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
H=collections.defaultdict(list)
def add(cat,k,w,c): H[cat].append([k,meta[k][1],meta[k][3],int(bool(D[k].get('ed'))),w,c.replace('\n',' ')])
DUPL=re.compile(r'(?<![\w-])([a-zà-ú]{2,})\s+\1(?![\w-])')
DUP_OK={'ha','há','la','lá','tse','tsé','dum','pom','bye','chá','tam','coco','tico','lero','mau','ti','tim','zum','na','é'}
FICHA=re.compile(r'\(aged \d+\)|\(\d{8}\)|\b(?:aged|born|died|years active|Spouse|Occupation)\b')
ING_F=re.compile(r'\b(?:for|and|the|of|with|by|from|in|at|on|was|aged|present|unknown|retired|until|since|between)\b')
ING_B=re.compile(r'(?<=[a-zà-ú,] )(?:the|and|with|was|were|from|which|this|that|of)(?= [a-zà-ú])')
PTPT=re.compile(r'\b(?:Gronelândia|equipa|equipas|ecrã|telemóvel|autocarro|facto|factos|contacto|Moscovo|Quénia|Vietname|Helsínquia|registo|Polónia|Roménia|Arménia|Eslovénia|género|ténis|Antárctica|académico|académica|económico|económica|fenómeno|Irão)\b')
SUBJ_F=re.compile(r'\b(?:foi|é|era)\s+um\s+(?:\w+\s+)?(cantor|ator|escritor|compositor|pintor|diretor|produtor|bailarino|escultor|fotógrafo|poeta|maestro|barítono|tenor)\b')
SUBJ_M=re.compile(r'\b(?:foi|é|era)\s+uma\s+(?:\w+\s+)?(barítono|tenor|atriz|cantora|escritora|compositora|pintora|diretora|produtora|bailarina)\b')
INDIA_W=re.compile(r'Índia|indianos? (?:britânic|hindu)|Bollywood|hindi|Mumbai|Bombaim|Calcutá|Bengala|Délhi|Madras|Punjab|sânscrit|hindu|tâmil|Tamil|Mahatma|Gandhi|Nehru|Paquistão|marajá|subcontinente|Raj\b|Ásia|budis|Buda|Mughal|mogol|Ganges|Himalaia|Ceilão|Sri Lanka|Bangladesh|oceano Índico',re.I)
STOP={'the','of','and','a','o','de','da','do','das','dos','e','em','la','le','el','di','von','van','der','des','du','film','filme','opera','ópera','seriado'}
for k,e in D.items():
    P=paras(e); F=[(n,str(v)) for n,v in (e.get('f') or {}).items()]
    full=' '.join(p for _,_,p in P if isinstance(p,str)); lead=' '.join(e.get('l',[]))
    for (w,i,p) in P:
        if not isinstance(p,str): continue
        for cat in ('genero_pessoa','genero_pessoa2','genero_uma_baritono','genero_adj','genero_adj_uma','genero_coisa'):
            for m in R[cat].finditer(p):
                if w=='h': continue
                add('1_genero',k,w,cx(p,m))
        for m in DUPL.finditer(p):
            if m.group(1) in DUP_OK: continue
            add('2_repeticao_exata',k,w,cx(p,m))
        for m in R['repeticao_radical'].finditer(p):
            a=m.group(0).split()
            if a[0]!=a[-1]: add('2b_repeticao_radical',k,w,cx(p,m))
        for m in R['parenteses_vazios'].finditer(p) if 'parenteses_vazios' in R else []: pass
        for m in re.finditer(r'\(\s*[,;:.\-–—/]*\s*\)|\(\s*[,;]|[,;]\s*\)',p): add('3_parenteses_vazios',k,w,cx(p,m))
        for m in R['lixo_e'].finditer(p): add('4_restos_codigo_lixo',k,w,cx(p,m))
        for m in re.finditer(r'\{\{|\}\}|\[\[|\]\]|<\/?[a-z]+[^>]*>|&[a-z]+;|\\displaystyle|thumb\||https?://|\bFile:|\bArquivo:|\bImage:',p): add('4_restos_codigo_lixo',k,w,cx(p,m))
        for m in FICHA.finditer(p): add('4_restos_codigo_lixo',k,w,cx(p,m))
        for m in R['cognato_eventualmente'].finditer(p): add('5a_eventualmente',k,w,cx(p,m))
        for m in re.finditer(r'\bindian[oa]s?\b',p):
            win=p[max(0,m.start()-300):m.end()+300]
            if NATIVE.search(win) and not INDIA_W.search(win): add('5b_indiano_por_indigena',k,w,cx(p,m))
        for m in re.finditer(r'\bé ala\b|\bsua ala (?:indiana|,)|\buma ala do (?:estado|governo)|\bala (?:do|da) (?:tribunal|corte)\b',p): add('5c_outros_cognatos',k,w,cx(p,m))
        for m in re.finditer(r'\baudiência\s+(?:\w+\s+)?(?:aplaud|vai|riu|gritou|lotou|ovacion)|\bpretendendo ser\b|,\s*ultimamente,|\bdesign(?:er)? de (?:costume|traje)s?\b|\breali(?:zou|zam|zaram) que\b|\bsofreu (?:uma )?injúria',p): add('5c_outros_cognatos',k,w,cx(p,m))
        for m in ING_B.finditer(p):
            pre=p[:m.start()]
            if pre.count('*')%2 or pre.count('"')%2: continue
            add('6_ingles_solto',k,w,cx(p,m))
        for m in PTPT.finditer(p): add('7_grafia_de_portugal',k,w,cx(p,m))
    for n,v in F:
        for m in ING_F.finditer(v): add('6_ingles_solto',k,'f:'+n,v[:150]); break
        for m in PTPT.finditer(v): add('7_grafia_de_portugal',k,'f:'+n,v[:150])
        if re.search(r'\(\s*[,;]?\s*\)',v): add('3_parenteses_vazios',k,'f:'+n,v[:150])
    # sujeito
    ela=len(re.findall(r'\bEla\b',full)); ele=len(re.findall(r'\bEle\b',full))
    if ela>=2 and ela>2*ele:
        for m in SUBJ_F.finditer(lead): add('1_genero',k,'l',cx(lead,m))
    if ele>=2 and ele>2*ela:
        for m in SUBJ_M.finditer(lead): add('1_genero',k,'l',cx(lead,m))
    # assunto errado
    why=None
    if re.search(r'pode (se )?referir(-se)? a|pode significar|refere-se a (vários|diversos)|é um sobrenome|Pessoas notáveis com o (sobre)?nome',lead) and len(lead)<450: why='página de desambiguação'
    elif meta[k][10] and 'aria' in meta[k][10]:
        tt=norm(meta[k][1]); 
        if norm(lead[:300]).find(tt[:12])<0: why='ária: o texto é o da ópera inteira'
    else:
        toks=[t for t in re.findall(r'[a-z0-9]{4,}',norm(re.sub(r'\(.*?\)','',meta[k][1]))) if t not in STOP]
        if toks and not any(t in norm(lead) for t in toks) and not any(t in norm(full[:3000]) for t in toks):
            why='o título não aparece no texto'
    if why: add('8_assunto_errado',k,'l',why+' :: '+lead[:160])
# duplicados por titulo ingles (o verbete em ingles costuma trazer outro assunto: romance, peça, gênero)
byt=collections.defaultdict(list)
for k,m in meta.items(): byt[m[1].strip().lower()].append(k)
for k,m in meta.items():
    if m[2]:
        for o in byt.get(m[2].strip().lower(),[]):
            if o!=k: add('9_duplicado_ou_homonimo',o,'l',f'mesmo título de "{m[1]}" ({k}); base em inglês: {D[o].get("en")} :: '+' '.join(D[o].get('l',[]))[:120])
# titulos em ingles
for k,m in meta.items():
    if m[3] in ('cinema','literatura','opera','plasticas') and m[10] and re.search(r'filme|obra|operaobra',m[10]) and not m[2] and re.search(r"\b(The|A|An|of|and|in|to|the|Of|for|on|with)\b|'s\b",m[1]):
        add('10_titulo_em_ingles',k,'t',m[1])
json.dump(H,open('hits3.json','w'),ensure_ascii=False)
for c in sorted(H):
    ks=set(x[0] for x in H[c]); print(f'{c:28s} {len(H[c]):6d} ocorr. {len(ks):6d} verb.  já reescritos:{sum(1 for x in ks if D[x].get("ed"))}')
