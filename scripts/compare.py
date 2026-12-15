"""Read-only source audit. Exit 2 indicates pending review. No source or deck is rewritten."""
import argparse,os,sys,json,urllib.request,urllib.parse,collections
from verify import require_inventory
require_inventory()
from verify import REF,SLIDES,read,numbers,Path,digest
from lectures import slides
def drive():
 token=os.environ.get('DRIVE_READ_TOKEN')
 if not token:sys.exit('Set DRIVE_READ_TOKEN to a short-lived Google Drive read-only OAuth access token, or pass --snapshot instead.')
 files=[]
 for folder in sorted(set(o['folder'] for o in REF.values())):
  nxt=None
  while True:
   params=dict(q=f"'{folder}' in parents and trashed=false",fields='nextPageToken,files(id,name,modifiedTime,sha256Checksum,size)',pageSize=1000,supportsAllDrives='true',includeItemsFromAllDrives='true')
   if nxt:params['pageToken']=nxt
   req=urllib.request.Request('https://www.googleapis.com/drive/v3/files?'+urllib.parse.urlencode(params),headers={'Authorization':'Bearer '+token})
   with urllib.request.urlopen(req,timeout=60) as r:res=json.load(r)
   files.extend(dict(id=f['id'],title=f['name'],modified_time=f.get('modifiedTime'),sha=f.get('sha256Checksum'),folder=folder) for f in res['files'] if f['name'].lower().endswith(('.pptx','.pdf')))
   nxt=res.get('nextPageToken')
   if not nxt:break
 return files
def audit(live,folder=None):
 curr={x['id']:x for x in live};old={s['id']:s for s in REF.values()}
 cards=sum((read(n) for n in [1,2,3]),[]);changed=[]
 for fid,s in old.items():
  k=s['key'];f=curr.get(fid);diff=None
  if f and all(s.get(a)==f.get(a) for a in ('title','sha','folder')):continue
  status='absent or replaced' if not f else 'content changed' if s['sha']!=f.get('sha') else 'renamed or moved'
  if f and folder and k in SLIDES and f.get('sha'):
   path=folder/Path(f['title']).name
   if path.is_file() and digest(path)==f['sha']:
    latest=[row['hash'] for row in slides(path)];baseline=SLIDES[k]
    diff=[i+1 for i in range(max(len(latest),len(baseline))) if latest[i:i+1]!=baseline[i:i+1]]
  related=[c for c in cards if c['source']==k or c.get('visual',{}).get('note')==k]
  changed.append(dict(key=k,status=status,title=s['title'],revision=f.get('sha') if f else None,changed_slides=diff,review_first=[c['id'] for c in related if diff is None or set(diff)&set(numbers(c['slides']))],all_linked_cards=[c['id'] for c in related]))
 for fid in curr.keys()-old.keys():changed.append(dict(status='new',source=curr[fid]))
 return changed
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument('--snapshot',type=Path,help='Current normalized Drive metadata array, same format as drive.json')
 p.add_argument('--files',type=Path,help='Optional private directory containing revised PPTX files by Drive name')
 p.add_argument('--save-snapshot',type=Path,help='Write current metadata to a new file outside the repository')
 a=p.parse_args();live=json.loads(a.snapshot.read_text()) if a.snapshot else drive()
 if a.save_snapshot:
  with a.save_snapshot.open('x') as fp:json.dump(live,fp,indent=2,ensure_ascii=False)
 changes=audit(live,a.files);print(json.dumps(dict(review_required=bool(changes),changes=changes),indent=2,ensure_ascii=False));sys.exit(2 if changes else 0)
