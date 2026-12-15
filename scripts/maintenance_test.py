"""Offline regression tests for revision detection and approval. Only modify a temporary copy."""
import subprocess,sys,shutil,json,tempfile
from verify import require_inventory
require_inventory()
from verify import *
from compare import audit
from copy import deepcopy
live=list(REF.values())
check(not audit(live),'matched inventory')
changed=deepcopy(live)
changed[0]['sha']='f'*64
result=audit(changed)
check(len(result)==1 and result[0]['review_first']==[c['id'] for c in read(1) if c['source']==changed[0]['key']],'changed PowerPoint')
check(audit(live[1:])[0]['status']=='absent or replaced','removed')
check(audit(live+[dict(id='example')])[0]['status']=='new','added')
changed=deepcopy(live)
changed[1]['sha']='b'*64
check('1-011' in audit(changed)[0]['review_first'],'changed notes')
with tempfile.TemporaryDirectory() as tmp:
 root=Path(tmp)/'copy'
 for d in ['scripts','sources','celebration-1','assets']:
  shutil.copytree(ROOT/d,root/d)
 deck=root/'celebration-1/cards.js'
 before=digest(deck);cards=read(1);cards[0]['q']+=' (review test)'
 export=Path(tmp)/'test.json'
 def run(*args):
  return subprocess.run([sys.executable,str(root/'scripts/review.py'),str(export),*args],capture_output=True)
 def write(flags):export.write_text(json.dumps(dict(celebration=1,flags=flags,cards=cards)))
 def apply():return run('--apply-reviewed-sha256',digest(export),'--approval-record','test fixture only')
 write([cards[0]['id']])
 check(run().returncode==0 and digest(deck)==before,'dry run')
 check(apply().returncode!=0 and digest(deck)==before,'flags prevent apply')
 write([])
 check(run('--apply-reviewed-sha256',digest(export)).returncode!=0 and digest(deck)==before,'missing approval')
 check(run('--apply-reviewed-sha256','x','--approval-record','fixture').returncode!=0 and digest(deck)==before,'wrong digest')
 check(apply().returncode==0 and digest(deck)!=before,'reviewed change')
print('PASS metadata changes, new and removed files, linked cards, dry run, flags, approval and checksum gate.')
