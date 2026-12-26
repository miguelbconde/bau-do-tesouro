#!/bin/bash
# uso: publicar.sh 0005 0006 ...   (aplica, publica na main e registra no REVISAO.md)
set -e
cd /home/user/bau-do-tesouro && git checkout -q main && git pull -q
if [ -z "$SKIPAPPLY" ]; then python3 /home/user/oficina/aplicar_lotes.py /home/user/bau-do-tesouro "$@" > /tmp/apl.txt; fi
head -8 /tmp/apl.txt
git add -A data
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "Revisão: lotes $1 a ${@: -1}

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin main
python3 - "$1" "${@: -1}" <<'PY'
import re,sys,time
l=open('/tmp/apl.txt').readline(); m=re.search(r'aplicadas (\d+) \| verbetes (\d+)',l)
row=f"| {time.strftime('%d/%m')} | {sys.argv[1]}–{sys.argv[2]} | {int(m.group(2)):,} | {int(m.group(1)):,} |".replace(',','.')
open('/home/user/oficina/REVISAO.md','a').write(row+'\n')
PY
cd /home/user/oficina && git add -A && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "Revisão: lotes $1 a ${@: -1} conferidos e publicados

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git push -q origin oficina
echo publicado
