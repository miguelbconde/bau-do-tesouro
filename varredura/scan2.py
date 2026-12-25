import sys,re,json,collections,unicodedata
sys.path.insert(0,'/home/user'); from load import *
I,meta,D=load()
hits=collections.defaultdict(list)
def add(cat,k,where,c): hits[cat].append((k,where,c))
def cx(p,m,w=70): return p[max(0,m.start()-w):m.end()+w]
P_M='ator|barítono|tenor|contratenor|escritor|compositor|pintor|cantor|diretor|produtor|maestro|bailarino|imperador|príncipe|duque|conde|irmão|marido|homem|garoto|menino|jogador|escultor|arquiteto|fotógrafo|monge|herói|rei|filho|pai'
P_F='atriz|cantora|escritora|compositora|pintora|diretora|produtora|poetisa|bailarina|imperatriz|rainha|princesa|duquesa|condessa|irmã|esposa|mulher|garota|menina|jogadora|autora|escultora|arquiteta|fotógrafa|monja|heroína|filha|mãe|viúva|freira|deusa'
N_M='filme|livro|romance|álbum|quadro|poema|papel|prêmio|teatro|museu|país|ano|século|estilo|gênero|tema|sistema|problema|programa|drama|dia|mapa|clima|planeta|idioma|cinema|conto|episódio|personagem_|roteiro|disco|instrumento|templo|palácio|castelo|rio|mar|lago|monte|vulcão|império|reino|exército|partido|jornal|estúdio|elenco'
N_F='obra|ópera|peça|cidade|canção|música|pintura|série|carreira|década|guerra|igreja|ilha|imagem|viagem|lei|foto|tribo|árvore|espécie|família|novela|história|batalha|estátua|escultura|revista|empresa|banda|orquestra|sinfonia|ária|cena|língua|cultura|religião|dinastia|região|província|montanha|praia|estrada|rua|ponte|torre|catedral|basílica|universidade|escola'
DF=r'uma|esta|essa|aquela|da|na|pela|dessa|desta|nessa|nesta|numa|àquela'
DM=r'um|este|esse|aquele|do|no|pelo|desse|deste|nesse|neste|num|ao'
NAC_M='americano|britânico|inglês|francês|italiano|alemão|espanhol|russo|português|brasileiro|mexicano|argentino|austríaco|holandês|sueco|norueguês|dinamarquês|polonês|húngaro|tcheco|grego|japonês|chinês|irlandês|escocês|australiano|cubano|chileno|venezuelano|peruano|colombiano|uruguaio|egípcio|israelense_|romeno|búlgaro|finlandês|islandês|turco|indiano|nascido|famoso|conhecido|lírico|dramático'
NAC_F='americana|britânica|inglesa|francesa|italiana|alemã|espanhola|russa|portuguesa|brasileira|mexicana|argentina|austríaca|holandesa|sueca|norueguesa|dinamarquesa|polonesa|húngara|tcheca|grega|japonesa|chinesa|irlandesa|escocesa|australiana|cubana|chilena|venezuelana|peruana|colombiana|uruguaia|egípcia|romena|búlgara|finlandesa|islandesa|turca|nascida|famosa|conhecida|lírica|dramática'
R={
 'genero_pessoa': re.compile(r'\b(%s)\s+(%s)\b(?![-])'%(DF,P_M)),
 'genero_pessoa2': re.compile(r'\b(%s)\s+(%s)\b(?![-])'%(DM,P_F)),
 'genero_ela_foi_um': re.compile(r'\b[Ee]la\s+(?:foi|é|era|tornou-se|se tornou)\s+(?:um|o)\s+(?:\w+\s+)?(%s)\b'%P_M),
 'genero_uma_baritono': re.compile(r'\b(uma|a)\s+(barítono|tenor|baixo-barítono|contratenor)\b'),
 'genero_adj': re.compile(r'\b(%s)\s+(%s)\b|\b(%s)\s+(%s)\b'%(P_F.replace('|mãe','').replace('|filha',''),NAC_M,P_M.replace('|rei','').replace('|pai','').replace('|filho',''),NAC_F)),
 'genero_adj_uma': re.compile(r'\buma\s+(soprano|mezzo-soprano|contralto|pianista|violinista|harpista|violoncelista|artista|cantora|atriz|poeta|modelo|dançarina|estrela|jornalista|cineasta|socialite|agente)\s+(?:\w+\s+)?(%s)\b'%NAC_M),
 'genero_coisa': re.compile(r'\b(%s)\s+(%s)\b(?![-])|\b(%s)\s+(%s)\b(?![-])'%(DF,N_M,DM,N_F)),
 'repeticao_radical': re.compile(r'\b([a-zà-ú]{6})([a-zà-ú]+)\s+(?:(?:um|uma|o|a|de|do|da|seu|sua|os|as)\s+)?\1[a-zà-ú]{2,}\b'),
 'cognato_eventualmente': re.compile(r'\b[Ee]ventualmente\b'),
 'cognato_realizar_que': re.compile(r'\breali(?:zou|za|zar|zando|zaram|zava|zam)\s+que\b'),
 'cognato_fisico_medico': re.compile(r'\bfísico (?:pessoal|da corte|real|do rei|da rainha|do imperador|particular|da família)\b|\bseu físico\b'),
 'cognato_pretender': re.compile(r'\bpretend(?:endo|eu|ia|e|em|ido) (?:ser|estar)\b'),
 'cognato_audiencia': re.compile(r'\baudiência[s]?\s+(?:\w+\s+)?(?:aplaud|vai|riu|ri\b|gritou|assist|lotou|ovacion)'),
 'cognato_livraria': re.compile(r'\b[Ll]ivraria (?:do Congresso|pública|Nacional|Britânica|municipal|da universidade|Bodleian|Vaticana)\b'),
 'cognato_costume': re.compile(r'\b(?:design|designer|desenho|desenhista) de (?:costume|traje)s?\b|melhor costume'),
 'cognato_ultimamente': re.compile(r'\b[Uu]ltimamente\b'),
 'cognato_suportar': re.compile(r'\bsuport(?:ou|ava|aram|ar|a)\s+(?:a|o)\s+(?:candidat|campanh|causa|partido|governo|movimento|presidente|guerra|revolução)'),
 'cognato_atualmente_passado': re.compile(r'\b[Aa]tualmente\s+(?:\w+\s+)?(?:foi|era|tinha|estava|havia|fora)\b'),
 'cognato_ala_tutela': re.compile(r'\bé ala\b|\buma ala do\b|\bsua ala\b'),
 'cognato_colegio_univ': re.compile(r'\bcolégio comunitário\b|\bcolégio (?:de artes liberais)\b'),
 'cognato_injuria': re.compile(r'\binjúria[s]? (?:no|na|nas|nos) (?:joelho|cabeça|perna|braço|costas|ombro)|\bsofreu (?:uma )?injúria'),
 'cognato_recordar': re.compile(r'\brecord(?:ou|aram|ar) (?:o|um|seu|sua|a|uma) (?:álbum|disco|canção|música|single|faixa|versão|ópera|ária)'),
 'cognato_parentes_pais': re.compile(r'\bseus parentes (?:se divorciaram|se separaram|se casaram|morreram)\b'),
 'cognato_sensivel': re.compile(r'\b(?:homem|mulher|decisão|escolha|pessoa) sensível\b'),
 'ingles_solto': re.compile(r'(?<![A-Z][a-z])\b(?:the|and|with|was|were|from|which|this|that|by|for)\b(?! [A-Z])'),
 'lixo_e': re.compile(r'(?:\(|:|;|,)\s*é\s*(?:,|\)|;)|\bé \(plural é|\bÁr Ár\b|(?:\b(\w{1,3})\b\s+){0}\b(\w+)(?:\s+\2){3,}'),
 'pt_pt': re.compile(r'\b(?:Gronelândia|equipa|ecrã|telemóvel|comboio|autocarro|facto|contacto|Moscovo|Irão|Quénia|Vietname|Helsínquia|Estalinegrado|registo|Polónia|Roménia|Arménia|Eslovénia|Bósnia e Herzegovina_|António|género|ténis|Antárctica|académic|económic|fenómeno|cómic|ónibus_)\b'),
}
R['desamb_curto']=None
NATIVE=re.compile(r'\b(tribo|reserva|nativ|apache|sioux|cherokee|comanche|navajo|cheyenne|iroquês|iroqu|mohawk|pawnee|faroeste|western|coloniz|colonos|xerife|caubói|cowboy|forte |fronteira|bisonte|búfalo|seminole|crow|blackfoot|shoshone|lakota|ute\b|hopi|kiowa|arapaho|creek|pueblo|algonqu|huron|ojibw|mohican|moicano|americanos nativos|nativos americanos|índios?\b)',re.I)
INDIA=re.compile(r'Índia|Bollywood|hindi|Mumbai|Bombaim|Calcutá|Bengala|Délhi|Deli\b|Madras|Chennai|Punjab|Rajastão|Raj\b|sânscrit|hindu|tâmil|Tamil|Kerala|Goa\b|Mahatma|Gandhi|Nehru|Paquistão|marajá|subcontinente',re.I)
for k,e in D.items():
    P=paras(e)+[('f',n,str(v)) for n,v in (e.get('f') or {}).items()]
    full=' '.join(p for _,_,p in P if isinstance(p,str))
    for (w,i,p) in P:
        if not isinstance(p,str): continue
        for cat,rx in R.items():
            if rx is None: continue
            for m in rx.finditer(p):
                if cat=='ingles_solto':
                    # ignore inside italics or quotes
                    pre=p[:m.start()]
                    if pre.count('*')%2==1 or pre.count('"')%2==1 or pre.count('“')>pre.count('”'): continue
                if cat=='repeticao_radical':
                    a=m.group(0).split()
                    if a[0]==a[-1]: continue
                add(cat,k,w,cx(p,m))
        for m in re.finditer(r'\bindian[oa]s?\b',p):
            win=p[max(0,m.start()-250):m.end()+250]
            if NATIVE.search(win) or (not INDIA.search(full) and meta[k][3] in ('cinema','bau','literatura','historia','vidas')):
                add('cognato_indiano',k,w,cx(p,m))
    lead=' '.join(e.get('l',[]))
    if re.search(r'pode (se )?referir(-se)? a|pode significar|refere-se a (vários|diversos|um dos)|pode ser um dos',lead) and (len(lead)<400 or lead.rstrip().endswith(':')):
        add('desamb_curto',k,'l',lead[:200])
    if len(full)<250: add('verbete_curto',k,'*',full[:200])
for c,v in sorted(hits.items()):
    ks=set(x[0] for x in v)
    print(f'{c:28s} {len(v):6d} ocorr. {len(ks):6d} verb.  ed:{sum(1 for x in ks if D[x].get("ed"))}')
json.dump(hits,open('hits2.json','w'),ensure_ascii=False)
