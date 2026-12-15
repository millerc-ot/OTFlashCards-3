"""Offline integrity checks for the checked-in decks. Python 3.10+, standard library."""
from pathlib import Path
import hashlib,json,re,sys,os
ROOT=Path(__file__).resolve().parents[1]
PRIVATE=Path(os.getenv('OT_INVENTORY',ROOT.parent/'private-inventory')).resolve()
PUBLIC={s['key']:s for s in json.loads((ROOT/'sources/citations.json').read_text())}
HAS_PRIVATE=(PRIVATE/'drive.json').is_file() and (PRIVATE/'slides.json').is_file()
REF={s['key']:s for s in json.loads((PRIVATE/'drive.json').read_text())} if HAS_PRIVATE else PUBLIC
SLIDES=json.loads((PRIVATE/'slides.json').read_text()) if HAS_PRIVATE else {k:range(s['count']) for k,s in PUBLIC.items() if k.startswith('P')}
def require_inventory():
 if not HAS_PRIVATE:sys.exit('This check needs the instructor inventory. Set OT_INVENTORY to the private directory containing drive.json and slides.json.')
GEO='bed2db66afa05cece3f2e6f0e209a7d63f4efb77'
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def filename(n):return ROOT/f'celebration-{n}/cards.js'
def read(n):return json.loads(filename(n).read_text().split('=',1)[1].strip().removesuffix(';'))
def numbers(ref):
 if not re.fullmatch(r'[1-9]\d*(?:-[1-9]\d*)?(?:,[1-9]\d*(?:-[1-9]\d*)?)*',ref):raise ValueError('Bad slide reference '+ref)
 out=[]
 for part in ref.split(','):
  a=list(map(int,part.split('-')))
  if not a[0]<=a[-1]<=10000:raise ValueError('Invalid slide range '+ref)
  out.extend(range(a[0],a[-1]+1))
 return out
def check(ok,msg):
 if not ok:raise ValueError(msg)
def validate(n,cards):
 revisions={}
 for orig in read(n):
  revisions[orig['source']]=orig['revision']
  if 'note' in orig.get('visual',{}):revisions[orig['visual']['note']]=orig['visual']['revision']
 ids=set();qs=set();used=set();visual=maps=hidden=0
 for c in cards:
  k=c['id'];fail=lambda b,m:check(b,k+' '+m)
  fail(re.fullmatch(str(n)+r'-[a-zA-Z0-9-]+',k) and k not in ids,'duplicate/invalid ID');ids.add(k)
  for key in ('book','theme','q','a'):fail(isinstance(c[key],str) and c[key].strip() and not re.search(r'\b(TODO|TBD|placeholder)\b',c[key],re.I),'missing '+key)
  q=re.sub(r'\W','',c['q'].casefold());fail(q not in qs,'duplicate question');qs.add(q)
  src=REF[c['source']];used.add(c['source']);fail(src['key'] in SLIDES and src['n']==n,'wrong lecture')
  fail(re.fullmatch('[a-f0-9]{64}',c['revision']) and c['revision']==src.get('sha',revisions.get(c['source'])),'stale source revision');pages=numbers(c['slides'])
  fail(all(1<=x<=len(SLIDES[src['key']]) for x in pages),'out of bounds')
  hidden+=int(bool(set(pages)&set(src['hidden'])))
  v=c.get('visual')
  if not v:continue
  visual+=1
  if 'map' in v:
   maps+=1;fail(v['revision']==GEO and ('"id": "'+v['map']+'"') in (ROOT/'sources/content.js').read_text(),'unknown map feature')
  else:
   fail(re.fullmatch(r'[PN][\w.-]+\.(jpg|webp|png)',v['file']) and (ROOT/'assets/figures'/v['file']).is_file(),'missing asset')
   fail(v['w']>0 and v['h']>0 and bool(v['alt']),'image size or alt')
   if 'note' in v:
    note=REF[v['note']];fail(note['key'].startswith('N') and note['n']==n and note.get('sha',revisions.get(v['note']))==v['revision'] and note['count']==v['page'],'stale note')
    for a,b,w,h in [v['crop'],*v['mask']]:fail(min(a,b)>=0 and min(w,h)>0 and a+w<=100 and b+h<=100,'invalid visual bounds')
   else:fail(v['slide'] in pages and v['revision']==c['revision'],'illustration not in cited slides')
 print(f'Celebration {n}: {len(cards)} cards, {len(used)} presentations, {visual} visuals ({maps} maps), {hidden} cards citing at least one hidden slide')
 return used
if __name__=='__main__':
 check(len(REF)==69 and len(SLIDES)==34,'Review changed source inventory')
 print('Private baseline loaded.' if HAS_PRIVATE else 'Public consistency checks only. Set OT_INVENTORY to verify against the private baseline.')
 check(set(REF)==set(PUBLIC),'Inventory keys differ')
 for k,row in PUBLIC.items():
  check(set(row)<={'n','title','key','count','hidden'},'Unexpected field '+k)
  check(all(row.get(a)==REF[k].get(a) for a in ('n','count','hidden')),'Stale course catalog '+k)
  if k in SLIDES:check(len(SLIDES[k])==row['count'],'Stale slide count '+k)
 if HAS_PRIVATE:
  ids={v[a] for v in REF.values() for a in ('id','folder')}
  for folder in ['sources','shared','celebration-1','celebration-2','celebration-3','scripts']:
   for path in (ROOT/folder).iterdir():
    if path.is_file() and not path.name.startswith('.'):
     text=path.read_text()
     check(not any(fid in text for fid in ids),'Unexpected Drive identifier in '+str(path))
 used=set()
 for n in (1,2,3):
  deck=read(n);check(110<=len(deck)<=130,'Review deck size');used|=validate(n,deck)
 check(used==set(SLIDES),'Unused presentations')
 for f,d in json.loads((ROOT/'sources/assets.json').read_text()).items():check(digest(ROOT/f)==d,'Changed asset '+f)
 print('Source keys, slide ranges, revision hashes, coverage, questions and asset checks passed.')
