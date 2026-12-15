"""Preview a Professor Mode export. Applying requires the reviewed file hash and a recorded approval."""
from verify import *
import argparse,difflib
p=argparse.ArgumentParser(description=__doc__);p.add_argument('export',type=Path);p.add_argument('--apply-reviewed-sha256');p.add_argument('--approval-record',help='Dated professor approval or review URL, kept out of the public site');a=p.parse_args()
d=json.loads(a.export.read_text());n=d['celebration'];check(n in (1,2,3),'Invalid deck');cards=d['cards'];validate(n,cards)
check(110<=len(cards)<=130,'Review changed deck size')
old=filename(n).read_text();new='window.CARDS = '+json.dumps(cards,ensure_ascii=False,indent=2)+';\n'
print(''.join(difflib.unified_diff(old.splitlines(True),new.splitlines(True),fromfile='published',tofile='proposed')))
print('Review flags',d.get('flags',[]),'\nExport SHA-256',digest(a.export))
if a.apply_reviewed_sha256:
 check(a.approval_record and a.approval_record.strip() and a.apply_reviewed_sha256==digest(a.export),'A matching reviewed digest and approval record are required')
 check(not d.get('flags'),'Resolve outstanding flags and have the new export reviewed')
 filename(n).write_text(new);print('Updated local deck. Run verify.py and browser.cjs before releasing.')
else: print('Dry run. No files changed.')
