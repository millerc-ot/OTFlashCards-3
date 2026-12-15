"""Verify the original source bytes. Optionally produce a private, searchable teaching review file."""
import argparse, html, json, collections
from verify import require_inventory
require_inventory()
from verify import ROOT,REF,SLIDES,check,digest,read,numbers,Path
from lectures import slides
p=argparse.ArgumentParser(description=__doc__)
g=p.add_mutually_exclusive_group(required=True)
g.add_argument('--files',type=Path,help='Private folder of originals named as in the Drive inventory')
g.add_argument('--paths',type=Path,help='Private JSON object mapping P01, N01 and so on to paths')
p.add_argument('--evidence',type=Path,help='New HTML file outside this repository, for instructor use only')
a=p.parse_args()
paths=json.loads(a.paths.read_text()) if a.paths else {k:a.files/s['title'] for k,s in REF.items()}
rows={}
for k,s in REF.items():
 f=Path(paths[k]);check(digest(f)==s['sha'],'Source bytes differ for '+k)
 if k in SLIDES:
  rows[k]=list(slides(f))
  check([r['hash'] for r in rows[k]]==SLIDES[k],k+' slide fingerprints differ')
  check([r['number'] for r in rows[k] if r['hidden']]==s['hidden'],k+' hidden slide list differs')
esc=html.escape
out=['''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Spring 2027 · Source review</title><style>body{max-width:880px;margin:auto;padding:18px;font:16px/1.52 system-ui;color:#213b33;background:#f5f6f0}h1,h2{font-family:Georgia,serif}nav{position:sticky;top:0;background:#f5f6f0;padding:12px 0}input,button{font:inherit;padding:9px;border:1px solid #bbc9bf;border-radius:7px;background:white}article{margin:18px 0;padding:20px;background:white;border:1px solid #d4ded3;border-radius:12px}summary,button{cursor:pointer;color:#16624b}small{overflow-wrap:anywhere}details p{border-left:3px solid #a1c5b2;padding-left:12px}em{color:#915306}h2{margin:8px 0} @media print{nav{display:none}article{break-inside:avoid}}</style>
<h1>Old Testament Literature · Source review</h1><p>Spring 2027 · Instructor copy · Dr. Chris Miller<br>Search by card, title, question, answer or slide text. Review diagrams and image-only slides in the original PowerPoint. The numbers follow presentation order, including hidden slides.</p>
<nav><input type="search" placeholder="Search the review file" aria-label="Search"><button>Expand all</button> <span></span></nav>''']
cards=sum([read(n) for n in (1,2,3)],[])
for c in cards:
 k=c['source'];v=c.get('visual',{});s=REF[k];seq=numbers(c['slides'])
 evidence=[rows[k][x-1] for x in seq]
 if 'slide' in v:check(v['media'] in rows[k][v['slide']-1]['media'],c['id']+' uncited image')
 context=[]
 if 'note' in v:context.append(REF[v['note']]['title']+' · p. '+str(v['page']))
 if 'map' in v:context.append('ane-geography · '+v['map'])
 if 'file' in v:context.append(v['file'])
 h=[str(r['number']) for r in evidence if r['hidden']]
 out.append('<article><small>'+esc(' · '.join([c['id'],c['book'],c['theme']]))+'</small><h2>'+esc(c['q'])+'</h2><p>'+esc(c['a'])+'</p><b>'+esc(k+' · '+s['title']+' · '+c['slides'])+'</b>')
 if h:out.append('<br><em>Hidden slides '+', '.join(h)+'</em>')
 if context:out.append('<br>'+esc(' · '.join(context)))
 out.append('<details><summary>View cited PowerPoint text</summary>')
 for r in evidence:
  out.append('<p><b>Slide '+str(r['number'])+'</b> · '+esc(r['text'] or 'Inspect the slide image in the original presentation.')+'</p>')
 out.append('<small>Source SHA-256 '+s['sha']+'</small></details></article>')
out.append('''<script>const q=document.querySelector('input'),b=document.querySelector('button'),all=[...document.querySelectorAll('article')];q.oninput=()=>{let n=0;for(const x of all){x.hidden=!x.textContent.toLowerCase().includes(q.value.toLowerCase());if(!x.hidden)n++}document.querySelector('span').textContent=n+' cards'};q.oninput();b.onclick=()=>{const set=b.textContent==='Expand all';for(const x of document.querySelectorAll('details'))x.open=set;b.textContent=set?'Collapse all':'Expand all'}</script></html>''')
if a.evidence:
 check(not a.evidence.resolve().is_relative_to(ROOT),'Place instructor evidence outside the public repository')
 with a.evidence.open('x',encoding='utf8') as f:f.write('\n'.join(out))
print(len(REF),'source digests,',sum(map(len,rows.values())),'slide fingerprints and',len(cards),'citation lookups verified.')
