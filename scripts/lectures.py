"""Extract PowerPoint slides in presentation order. Never sort by XML file name."""
import hashlib, zipfile, posixpath, re
from xml.etree import ElementTree as ET
def slides(file):
 with zipfile.ZipFile(file) as z:
  def xml(p):return ET.fromstring(z.read(p))
  def rels(p):
   d,n=posixpath.split(p)
   rp=d+'/_rels/'+n+'.rels'
   if rp not in z.namelist(): return {}
   return {r.get('Id'):posixpath.normpath(posixpath.join(d,r.get('Target'))).lstrip('/') for r in xml(rp) if r.get('TargetMode')!='External'}
  p='ppt/presentation.xml'; ref=rels(p)
  for i,s in enumerate(xml(p).findall('./{*}sldIdLst/{*}sldId'),1):
   f=ref[s.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')]
   tree=xml(f); rr=rels(f)
   def read(t):
    return ' | '.join(re.sub(r'\s+',' ',x).strip() for x in (''.join(t.text or '' for t in p.findall('.//{*}t')) for p in t.findall('.//{*}p')) if x.strip())
   notes=next((read(xml(x)) for x in rr.values() if x.startswith('ppt/notesSlides/')), '')
   media=[x for x in rr.values() if x.startswith('ppt/media/image')]
   h=hashlib.sha256(z.read(f))
   for x in sorted(rr.values()):
    if x.startswith(('ppt/media/','ppt/notesSlides/','ppt/diagrams/')) and x in z.namelist():h.update(z.read(x))
   yield dict(number=i,text=read(tree),notes=notes,media=media,hash=h.hexdigest(),hidden=tree.get('show')=='0')
