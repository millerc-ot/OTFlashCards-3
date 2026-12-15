"""Verify the stable HTTPS addresses and all public runtime files against a release checkout."""
from verify import ROOT,digest,check
import argparse,concurrent.futures,hashlib,subprocess
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--decks-only',action='store_true',help='During migration, omit home and the two former entry points')
a=p.parse_args()
base='https://millerc-ot.github.io/OTFlashCards-3/'
urls={f.relative_to(ROOT).as_posix():f for folder in ['shared','assets','celebration-1','celebration-2','celebration-3'] for f in (ROOT/folder).rglob('*') if f.is_file() and not f.name.startswith('.')}
for n in [1,2,3]:
 name=f'celebration-{n}/'
 urls[name]=urls[name+'index.html']
if not a.decks_only:
 for path in ['index.html','index2.html','ot_lit_flashcards.html']:urls[path]=ROOT/path
 urls['']=ROOT/'index.html'
def compare(item):
 path,f=item
 r=subprocess.run(['curl','--proto','=https','--max-time','45','--retry','2','-fsS',base+path],capture_output=True)
 ok=r.returncode==0 and hashlib.sha256(r.stdout).hexdigest()==digest(f)
 if not ok or path.endswith('/') or not path:print('MATCH' if ok else 'DIFFERENT',base+path,r.stderr.decode().strip(),flush=True)
 return ok
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
 matches=sum(pool.map(compare,urls.items()))
print(matches,'of',len(urls),'HTTPS responses match the local release byte for byte.')
check(matches==len(urls),'Check the Pages deployment and retry after any cache propagation.')
