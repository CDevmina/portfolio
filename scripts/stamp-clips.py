# Writes window.CLIPV: a short content hash per clip, added to clip URLs so browsers fetch new files after a clip changes.
import hashlib,json,re,glob,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
apps=sorted({os.path.basename(p).rsplit('-',1)[0] for p in glob.glob('seq/*.json')})
v={}
for a in apps:
    h=hashlib.sha1()
    for p in sorted(glob.glob(f'seq/{a}-*.json'))+[f'vid/{a}.webp']:h.update(open(p,'rb').read())
    v[a]=h.hexdigest()[:8]
s=open('apps.js').read()
line='window.CLIPV='+json.dumps(v)+';'
s=re.sub(r'window\.CLIPV=\{[^}]*\};',line,s) if 'window.CLIPV=' in s else s.replace('window.FRAMES=',line+'\nwindow.FRAMES=',1)
s=s.replace('fetch(`seq/${c.id}-${k}.json`)','fetch(`seq/${c.id}-${k}.json?v=${CLIPV[c.id]}`)').replace('p.src=`vid/${id}.webp`','p.src=`vid/${id}.webp?v=${CLIPV[id]}`')
open('apps.js','w').write(s)
h=open('index.html').read().replace('<img src="vid/${a.id}.webp"','<img src="vid/${a.id}.webp?v=${CLIPV[a.id]}"')
open('index.html','w').write(h)
print(line)
