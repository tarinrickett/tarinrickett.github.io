# Generates public/max/<company>/index.html (copies of the app shell) so every company URL works on static hosting.
# Run after changing public/max/index.html or public/max/data.js: python3 scripts/build-max.py
import json,re,os,shutil
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','max')
src=open(d+'/data.js').read(); data=json.loads(src[src.index('=')+1:].rstrip().rstrip(';'))
shell=open(d+'/index.html').read()
for e in os.listdir(d):
    p=os.path.join(d,e)
    if os.path.isdir(p): shutil.rmtree(p)
slugs=set()
for c in data:
    s=re.sub(r'[^a-z0-9]+','-',c['company'].lower().replace('&','and')).strip('-')
    assert s not in slugs,s; slugs.add(s)
    os.makedirs(d+'/'+s); open(d+'/'+s+'/index.html','w').write(shell)
print(len(slugs),'pages')
