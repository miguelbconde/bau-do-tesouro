import json,os,sys,time,urllib.request,urllib.parse
UA="SabichaoBot/1.1 (enciclopedia em portugues para idosos; uso educacional)"
start,end=int(sys.argv[1]),int(sys.argv[2])
base='/home/user/oficina/revisao/lotes'
wait=3
for n in range(start,end+1):
    d=f'{base}/{n:04d}'; os.makedirs(d+'/base',exist_ok=True)
    for e in json.load(open(d+'/entrada.json')):
        p=f"{d}/base/{e['id']}.txt"
        if os.path.exists(p) or not e.get('en'): continue
        url='https://en.wikipedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','prop':'extracts','explaintext':1,'exlimit':1,'redirects':1,'titles':e['en'],'format':'json','maxlag':5})
        for tent in range(6):
            try:
                r=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':UA}),timeout=30).read()
                j=json.loads(r); pg=list(j['query']['pages'].values())[0]
                open(p,'w').write(pg.get('extract',''))
                wait=max(2,wait*0.9); break
            except Exception as ex:
                wait=min(300,wait*2); print('erro',n,e['id'],str(ex)[:80],'espera',int(wait),flush=True); time.sleep(wait)
        time.sleep(wait)
    print('lote',n,'ok',flush=True)
