"""Prepare one changed lecture or illustrated note for private review. Never edit a published deck."""
from verify import *
from lectures import slides
import argparse
require_inventory()
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('key',choices=sorted(REF))
p.add_argument('snapshot',type=Path)
p.add_argument('file',type=Path,help='The revised file downloaded from Drive')
p.add_argument('destination',type=Path,help='New private review directory')
p.add_argument('--pdf-pages',type=int,help='Verified page count, required for revised notes')
a=p.parse_args()
k=a.key
check(not a.destination.resolve().is_relative_to(ROOT),'Use a private review directory outside the repository')
old=REF[k];record=next((s for s in json.loads(a.snapshot.read_text()) if s['id']==old['id']),None)
check(record and record['folder']==old['folder'],'Review moved or replaced sources manually')
check(digest(a.file)==record['sha'],'File does not match current Drive bytes')
updated=dict(old,**{key:record[key] for key in ['title','modified_time','sha','size'] if key in record})
hashes=dict(SLIDES)
if k in hashes:
 rows=list(slides(a.file));hashes[k]=[r['hash'] for r in rows]
 updated.update(count=len(rows),hidden=[r['number'] for r in rows if r['hidden']])
else:
 check(a.pdf_pages and a.pdf_pages>0,'Supply the checked PDF page count')
 updated.update(count=a.pdf_pages)
public=dict(PUBLIC);public[k]=dict(public[k],**{x:updated[x] for x in ['count','hidden'] if x in updated})
n=old['n'];cards=read(n);review=[]
for c in cards:
 v=c.get('visual',{})
 if c['source']==k:
  c['revision']=updated['sha']
  if 'slide' in v:v['revision']=updated['sha']
 elif v.get('note')==k:v.update(revision=updated['sha'],page=updated['count'])
 else:continue
 review.append(c['id'])
a.destination.mkdir(parents=True,exist_ok=False)
def write(name,data):
 (a.destination/name).write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
write('drive.json',[updated if s['key']==k else s for s in REF.values()])
write('slides.json',hashes)
write('citations.json',list(public.values()))
write('review.json',dict(celebration=n,flags=review,cards=cards,review='Verify each flagged card and asset against the revision. Obtain professor approval for changes.'))
if k in SLIDES:write('slide-evidence.json',rows)
print('Private proposal created. Review the following IDs, their slides and any visual crops before clearing flags:',', '.join(review))
print('No public or baseline files were overwritten.')
