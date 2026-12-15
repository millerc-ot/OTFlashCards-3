'use strict';
(()=>{
const $=s=>document.getElementById(s),unit=Number(document.body.dataset.unit),key='otlit:s27:'+unit,
 E=x=>String(x??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t])),
 btn=(id,t,cls='',extra='')=>'<button id="'+id+'" class="'+cls+'" '+extra+'>'+t+'</button>',
 unique=a=>[...new Set(a)],themes=unique(CARDS.map(c=>c.theme)).sort(),byId=id=>deck.find(c=>c.id===id);
const paths={search:'M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',pen:'M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4',book:'M2 5q6-2 10 2 4-4 10-2v14q-6-2-10 1-4-3-10-1zM12 7v13',time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',image:'M3 3h18v18H3zM3 16l5-5 5 5 3-3 5 5M15 8a1 1 0 1 0 2 0 1 1 0 1 0-2 0',shuffle:'M3 5h3c5 0 6 14 11 14h4M18 16l3 3-3 3M3 19h3c2 0 3-2 4-4M14 8c1-2 2-3 4-3h3M18 2l3 3-3 3',save:'M5 3h14v18l-7-5-7 5z',flag:'M5 22V4q3-3 7-1t8 0v11q-4 2-8 0t-7 1',review:'M3 4v6h6M4 10a9 9 0 1 1 1 8',print:'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v8H6zM17 11h1',expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',eye:'M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',check:'M4 12l5 5L20 6'};
const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
for(const [id,k] of Object.entries({prof:'pen',study:'book',exam:'time',visuals:'image',shuffle:'shuffle',print:'print'}))$(id).insertAdjacentHTML('afterbegin',icon(k));
$('magnifier').innerHTML=icon('search');
const dialog=$('dialog'),inside=$('inside');
function modal(title,html,large=false){
 $('dialogTitle').textContent=title;inside.innerHTML=html;dialog.classList.toggle('large',large);
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
$('close').onclick=()=>dialog.close();
dialog.onclose=()=>{inside.innerHTML=''};
const empty=()=>({grades:{},saved:[],flags:[],changes:{},removed:[],last:null,exam:null});
let state=empty(),memory=false;
function warn(){memory=true;$('alert').hidden=false;$('alert').textContent='Browser storage is unavailable. Changes last only in this tab. Export any edits before closing.'}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{warn()}
function persist(){if(!memory)try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}}
let deck,queue=[],at=0,shown=false,prof=false,book='',subset='',visual=false,random=false,result=null;
const exam=()=>state.exam,cur=()=>byId(queue[at]),pressed=(id,b)=>$(id).setAttribute('aria-pressed',String(b));
const options=(arr,v)=>arr.map(t=>'<option value="'+E(t)+'"'+(t===v?' selected':'')+'>'+E(t)+'</option>').join('');
function refresh(){
 const base=CARDS.map(c=>state.changes[c.id]||c);
 deck=base.concat(Object.values(state.changes).filter(c=>!CARDS.some(x=>x.id===c.id))).filter(c=>!state.removed.includes(c.id));
 if(!deck.some(c=>c.book===book))book='';
 const theme=$('theme').value;
 $('theme').innerHTML='<option value="">All themes</option>'+options(themes,theme);
}
function matches(c){
 const find=$('search').value.trim().toLowerCase();
 return (!book||book===c.book)&&(!$('theme').value||c.theme===$('theme').value)&&(!visual||c.visual)&&
 (!subset||(subset==='missed'?state.grades[c.id]==='miss':state[subset].includes(c.id)))&&
 (!find||[c.book,c.theme,c.a,c.q,c.id].join(' ').toLowerCase().includes(find));
}
function rebuild(start){
 result=null;queue=deck.filter(matches).map(c=>c.id);if(random)queue=ATLAS.shuffle(queue);
 at=Math.max(0,queue.indexOf(start));shown=false;render();
}
function clear(){subset=book='';visual=random=false;$('theme').value=$('search').value=''}
function filter(name){subset=subset===name?'':name;rebuild()}
function keep(id){if(!exam()&&!result&&state.last!==id){state.last=id;persist()}}
function stats(){
 const mastered=deck.filter(c=>state.grades[c.id]==='ok').length,miss=deck.filter(c=>state.grades[c.id]==='miss').length;
 const pct=Math.round(100*mastered/(deck.length||1));
 $('ring').style.setProperty('--fill',pct+'%');$('pct').textContent=pct+'%';$('counters').textContent=mastered+' of '+deck.length+' known';
 $('missed').innerHTML=icon('review')+'Missed '+miss;$('saved').innerHTML=icon('save')+'Saved '+deck.filter(c=>state.saved.includes(c.id)).length;
 pressed('missed',subset==='missed');pressed('saved',subset==='saved');pressed('prof',prof);pressed('shuffle',random);pressed('visuals',visual);
 const bx=$('books'),left=bx.scrollLeft;
 bx.innerHTML=['',...unique(deck.map(c=>c.book))].map(b=>'<button data-book="'+E(b)+'" aria-pressed="'+(b===book)+'">'+E(b||'All cards')+'<span>'+deck.filter(c=>!b||b===c.book).length+'</span></button>').join('');
 bx.scrollLeft=left;
 $('clear').hidden=!(book||subset||visual||random||$('theme').value||$('search').value);
 $('admin').hidden=!prof||!!exam();$('examBar').hidden=!exam();document.body.classList.toggle('examActive',!!exam());
 $('exam').disabled=!queue.length||!!result;$('print').disabled=!queue.length||!!result;
 if(prof){
  $('admin').innerHTML='<b>Professor mode</b><small>Local drafts only. Export to submit changes for approval.</small><div class="editrow">'+
    btn('edit','Edit card','',cur()&&!result?'':'disabled')+btn('add','Add card')+btn('delete','Delete','warn',cur()&&!result?'':'disabled')+
    btn('flagged','Flagged '+deck.filter(c=>state.flags.includes(c.id)).length,'','aria-pressed="'+(subset==='flags')+'"')+btn('export','Export deck')+btn('restore','Undo edits')+'</div>';
 }
}
function item(c){return ATLAS.items.find(i=>i.id===c.visual?.map)}
function svg(content,box,desc,w,h){
 return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+E(desc)+'" class="frame" viewBox="'+box.join(' ')+'" style="aspect-ratio:'+w+'/'+h+'">'+content+'</svg>';
}
function media(c,answer,full=false){
 const v=c.visual;if(!v)return '';
 if(v.map){
  const place=item(c),pos=pair=>{const [x,y]=ATLAS.projectNorm(...pair);return [x*1600,y*900]},[x,y]=pos(place.anchor||place.point),
   path=(pts,closed)=>'<path d="M'+pts.map(z=>pos(z).map(n=>n.toFixed(2)).join(',')).join(' L')+(closed?' Z':'')+'" fill="'+(closed?'#ffcb50':'none')+'" fill-opacity=".51" stroke="#802d0f" stroke-width="'+(closed?4:10)+'" stroke-linejoin="round" stroke-linecap="round"/>';
  let body='<image href="../assets/basemap/base-'+(full||innerWidth>=1200?'4k':'1080')+'.jpg" width="1600" height="900"/>';
  body+=(place.polygons||[]).map(p=>path(p,true)).join('')+(place.lines||[]).map(p=>path(p,false)).join('');
  body+='<circle cx="'+x+'" cy="'+y+'" r="23" fill="#97391b" stroke="white" stroke-width="6"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="white"/>';
  if(answer){
   const label=place.name,ww=label.length*17+46,xx=Math.max(8,Math.min(1590-ww,x-ww/2)),yy=y<95?y+35:y-93;
   body+='<rect x="'+xx+'" y="'+yy+'" width="'+ww+'" height="56" rx="12" fill="#123e32"/><text x="'+(xx+ww/2)+'" y="'+(yy+39)+'" fill="white" text-anchor="middle" font-family="Arial" font-size="30" font-weight="bold">'+E(label)+'</text>';
  }
  return svg(body,[0,0,1600,900],answer?place.name:'Map of the ancient Near East with one location highlighted',1600,900);
 }
 const {w,h}=v,pixels=([x,y,a,b])=>[x*w/100,y*h/100,a*w/100,b*h/100];
 const box=pixels(full&&answer?[0,0,100,100]:v.crop||[0,0,100,100]);
 let body='<image href="../assets/figures/'+E(v.file)+'" width="'+w+'" height="'+h+'"/>';
 if(!answer)for(const m of v.mask||[]){
  const [x,y,dx,dy]=pixels(m);
  body+='<rect x="'+x+'" y="'+y+'" width="'+dx+'" height="'+dy+'" fill="#e4eee9" stroke="#669484" stroke-width="3" rx="10"/><text x="'+(x+dx/2)+'" y="'+(y+dy/2)+'" text-anchor="middle" dominant-baseline="central" font-family="Georgia" font-size="'+Math.min(85,dy*.6,dx*.5)+'" fill="#185442">?</text>';
 }
 const clip='<svg x="'+box[0]+'" y="'+box[1]+'" width="'+box[2]+'" height="'+box[3]+'" viewBox="'+box.join(' ')+'" overflow="hidden">'+body+'</svg>';
 return svg(clip,box,v.alt,box[2],box[3]);
}
function zoom(){
 const c=cur(),v=c.visual;
 modal(v.map?'Geography':v.note?'Full Notes':'Lecture image','<div class="zoom" id="viewport">'+media(c,shown,true)+'</div><div class="zoomTools">'+btn('minus','−','','aria-label="Zoom out"')+btn('fit','Fit')+btn('plus','+','','aria-label="Zoom in"')+'<span id="scale"></span></div>',true);
 const view=$('viewport'),frame=view.firstElementChild;let factor=1;
 function resize(){
  const fitWidth=Math.min(view.clientWidth,innerHeight*.64*frame.viewBox.baseVal.width/frame.viewBox.baseVal.height);
  frame.style.width=fitWidth*factor+'px';$('scale').textContent=Math.round(factor*100)+'%';
  $('minus').disabled=factor<=1;$('plus').disabled=factor>=5;
 }
 $('minus').onclick=()=>{factor=Math.max(1,factor-.5);resize()};$('plus').onclick=()=>{factor=Math.min(5,factor+.5);resize()};$('fit').onclick=()=>{factor=1;resize()};resize();
}
function cite(c){
 const s=SOURCES[c.source],v=c.visual;let t=E(s.title)+' · '+(c.slides.includes('-')||c.slides.includes(',')?'Slides ':'Slide ')+E(c.slides.replaceAll('-','–'));
 if(v?.note)t+='<br>'+E(SOURCES[v.note].title)+' · p. '+v.page;
 if(v?.map)t+='<br>OT Geography · '+E(item(c).name)+' · '+E(item(c).blurb);
 if(prof){
  const hidden=s.hidden.filter(n=>c.slides.split(',').some(r=>{let b=r.split('-').map(Number);return n>=b[0]&&n<=b.at(-1)}));
  t+='<br>'+E(c.id)+' · '+E(c.source)+' · SHA-256 '+E(c.revision.slice(0,12))+(hidden.length?' · Hidden slides '+hidden.join(', '):'');
 }
 return t;
}
function render(){
 stats();const p=$('panel'),c=cur(),ex=exam();$('nav').hidden=!c||!!ex||!!result;
 if(result?.finished){
  p.innerHTML='<section class="summary"><div class="eyebrow">Missed review complete</div><h2>All cards in this review are now marked known.</h2><p>Return to the full deck to keep studying.</p><div class="actions">'+btn('again','Back to study','primary')+'</div></section>';return;
 }
 if(result){
  const {total,ok,miss,unanswered,label,ids}=result;
  p.innerHTML='<section class="summary"><div class="eyebrow">'+label+'</div><div class="score">'+Math.round(100*ok/total)+'%</div><h2>'+ok+' of '+total+' known</h2><p>'+miss+' missed · '+unanswered+' unanswered</p><div class="actions">'+(ids.length?btn('retry','Review missed ('+ids.length+')','primary'):'')+btn('again','Back to study')+'</div></section>';return;
 }
 if(!c){
  const message=subset==='missed'?'Mark a card “Missed” after revealing it to practice it here.':subset==='saved'?'Use the bookmark on a card to save it here.':subset==='flags'?'Flag a card in Professor mode to review it here.':'Try a different book, theme or search term.';
  p.innerHTML='<section class="empty"><h2>No matching cards</h2><p>'+message+'</p><div class="actions">'+btn('all','Show all cards','primary')+'</div></section>';return;
 }
 keep(c.id);const saved=state.saved.includes(c.id),flag=state.flags.includes(c.id);
 const controls=(prof&&!ex?btn('flag',icon('flag'),flag?'lit':'','aria-label="Flag for professor review" aria-pressed="'+flag+'"'):'')+
 btn('save',icon('save'),saved?'lit':'','aria-label="Save card" aria-pressed="'+saved+'"');
 p.innerHTML='<article class="'+(shown?'back':'front')+'"><div class="track"><div style="width:'+((at+1)/queue.length*100)+'%"></div></div>'+
 '<div class="cardtop"><div class="tagrow"><b>'+E(c.book)+'</b>'+E(c.theme)+'</div><div class="flags">'+controls+'</div></div>'+
 '<div class="face"><div class="step">'+(ex?'Exam · '+(at+1)+' / '+queue.length:subset==='missed'?'Missed review':subset==='saved'?'Saved cards':subset==='flags'?'Flagged cards':'Question')+'</div><h2>'+E(c.q)+'</h2>'+
 (c.visual?btn('enlarge',media(c,shown)+'<i>'+icon('expand')+'</i>','media','aria-label="Enlarge illustration"'):'')+
 (shown?'<div class="answer"><div class="eyebrow">Answer</div>'+E(c.a)+'</div><div class="evidence">'+cite(c)+'</div>':'')+'</div>'+
 '<div class="actions">'+(shown?btn('miss',icon('review')+'Missed','warn')+btn('ok',icon('check')+'Got it','primary'):btn('reveal',icon('eye')+'Show answer <kbd>Space</kbd>','primary'))+'</div></article>';
 $('position').textContent=(at+1)+' / '+queue.length;$('prev').disabled=at===0;$('next').disabled=at===queue.length-1;
}
function go(n){if(exam()||result||n<0||n>=queue.length)return;at=n;shown=false;render();if($('panel').getBoundingClientRect().top<0)$('panel').scrollIntoView({block:'start'})}
function toggle(list){
 const id=cur().id,arr=state[list];if(arr.includes(id))arr.splice(arr.indexOf(id),1);else arr.push(id);persist();
 if(subset===list&&!arr.includes(id)){queue.splice(at,1);at=Math.max(0,Math.min(at,queue.length-1));shown=false}render();
}
function reveal(){if(!cur()||shown||result)return;shown=true;render();if(innerWidth<781&&$('ok').getBoundingClientRect().bottom>innerHeight)$('ok').scrollIntoView({block:'nearest'})}
function grade(g){
 if(!shown||!cur()||result)return;
 if(exam()&&Date.now()>=exam().end){endExam('Time is up');return}
 const id=cur().id;state.grades[id]=g;shown=false;
 if(exam()){
  exam().scores[id]=g;at++;if(at===queue.length)return endExam('Exam complete');
 }else{
  if(subset==='missed'&&g==='ok'){queue.splice(at,1);if(!queue.length){clear();result={finished:true};persist();render();return}}
  else at++;
  if(at>=queue.length)at=0;
 }
 persist();render();if($('panel').getBoundingClientRect().top<0)$('panel').scrollIntoView({block:'start'});
}
function setup(){
 modal('Timed exam','<p>Draw from the '+queue.length+' matching cards. Answer from memory, reveal, then mark each response honestly. Unanswered cards count against the score and join missed review.</p><form id="setup"><label>Questions<input type="number" name="count" min="1" max="'+queue.length+'" value="'+Math.min(20,queue.length)+'" required></label><label>Minutes<input name="minutes" type="number" min="1" max="180" value="15" required></label><label class="inline"><input type="checkbox" name="mix" checked> Shuffle questions</label><button class="primary">Start exam</button></form>');
 $('setup').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);queue=(f.has('mix')?ATLAS.shuffle(queue):queue.slice()).slice(0,+f.get('count'));state.exam={end:Date.now()+60000*Number(f.get('minutes')),ids:queue,scores:{}};dialog.close();shown=false;at=0;prof=false;clear();persist();render();tick()};
}
function tick(){
 if(!exam())return;let t=Math.ceil((exam().end-Date.now())/1000);
 if(t<=0)return endExam('Time is up');
 $('clock').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
}
function endExam(label){
 const ex=exam();if(!ex)return;
 dialog.close();let ids=ex.ids.filter(id=>ex.scores[id]!=='ok'),miss=ids.filter(id=>ex.scores[id]==='miss').length;
 ids.forEach(id=>state.grades[id]='miss');
 result={label,total:ex.ids.length,ok:ex.ids.length-ids.length,unanswered:ids.length-miss,miss,ids};state.exam=null;state.latest=result;persist();shown=false;render();
}
function confirmAction(title,msg,confirm,action){
 modal(title,'<p>'+msg+'</p><div class="actions">'+btn('cancel','Cancel')+btn('confirm',confirm,'primary')+'</div>');$('cancel').onclick=()=>dialog.close();$('confirm').onclick=()=>{dialog.close();action()};
}
function reviewPrint(){
 modal('Print review sheet','<p>Print the '+queue.length+' selected cards in their current order. Choose a worksheet or include answers and sources.</p><div class="actions">'+btn('worksheet','Questions only')+btn('answerkey','With answers','primary')+'</div>');
 const run=async answers=>{
  const cards=queue.map(byId);
  $('sheet').innerHTML='<h1>Old Testament Literature · Celebration #'+unit+'</h1><p>Dr. Chris Miller · Spring 2027 · '+(answers?'Answer key':'Review worksheet')+'</p>'+cards.map((c,i)=>'<section><small>'+E(c.book)+' · '+E(c.theme)+'</small><b>'+(i+1)+'. '+E(c.q)+'</b>'+media(c,answers)+(answers?'<p>'+E(c.a)+'</p><small>'+cite(c)+'</small>':'<div class="space"></div>')+'</section>').join('');
  await Promise.all(unique([...$('sheet').querySelectorAll('image')].map(i=>i.getAttribute('href'))).map(async s=>{const i=new Image();i.src=s;await i.decode().catch(()=>{})}));dialog.close();window.print()
 };
 $('worksheet').onclick=()=>run(false);$('answerkey').onclick=()=>run(true);
}
function edit(add){
 const c=add?{book:book||'',source:cur()?.source||CARDS[0].source,theme:$('theme').value||themes[0]}:cur();
 const sources=Object.values(SOURCES).filter(s=>s.n===unit&&s.key.startsWith('P'));
 modal(add?'Add a card':'Edit '+c.id,'<form id="editor"><label>Book or subject<input name="book" required maxlength="70" value="'+E(c.book)+'"></label><label>Theme<select name="theme">'+options(themes,c.theme)+'</select></label>'+
 '<label>Question<textarea name="q" required maxlength="700">'+E(c.q)+'</textarea></label><label>Answer<textarea name="a" required maxlength="1500">'+E(c.a)+'</textarea></label>'+
 '<label>Presentation<select name="source">'+sources.map(s=>'<option value="'+s.key+'" '+(s.key===c.source?'selected':'')+'>'+E(s.title)+'</option>').join('')+'</select></label><label>Slides<input name="slides" placeholder="e.g. 7-9,12" required value="'+E(c.slides)+'"></label>'+
 (c.visual?'<label class="inline"><input type="checkbox" name="keep" checked> Retain existing visual</label>':'')+
 '<div class="note" id="validation" role="alert">All drafts require review before publication.</div><button class="primary">Save draft</button></form>');
 $('editor').onsubmit=e=>{
  e.preventDefault();const f=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]));const s=SOURCES[f.source];
  f.slides=f.slides.replace(/\s/g,'').replace(/[–—]/g,'-');
  const nums=f.slides.split(',').map(p=>p.split('-').map(Number));
  if(!f.q||!f.a||!f.book||!/^\d+(-\d+)?(,\d+(-\d+)?)*$/.test(f.slides)||nums.some(a=>a[0]<1||a.at(-1)>s.count||a.at(-1)<a[0])){$('validation').textContent='Enter text and valid slides from 1 to '+s.count+'.';return}
  if(f.keep&&c.visual?.slide&&(c.source!==s.key||!nums.some(a=>a[0]<=c.visual.slide&&a.at(-1)>=c.visual.slide))){$('validation').textContent='Keep the original illustration slide in the citation or remove the visual.';return}
  const id=c.id||unit+'-draft-'+Date.now(),obj={...c,...f,id,revision:CARDS.find(x=>x.source===s.key).revision};
  if(!f.keep)delete obj.visual;delete obj.keep;state.changes[id]=obj;delete state.grades[id];persist();dialog.close();refresh();clear();rebuild(id);
 };
}
function exportDeck(){
 const file={celebration:unit,review:'Requires professor approval before publication',cards:deck,flags:state.flags,removed:state.removed,changed:Object.keys(state.changes),sources:Object.values(SOURCES).filter(s=>s.n===unit)};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));a.download='celebration-'+unit+'-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
const actions={
 reveal,miss:()=>grade('miss'),ok:()=>grade('ok'),prev:()=>go(at-1),next:()=>go(at+1),enlarge:zoom,save:()=>toggle('saved'),flag:()=>toggle('flags'),
 saved:()=>filter('saved'),missed:()=>filter('missed'),flagged:()=>filter('flags'),all:()=>{clear();rebuild()},clear:()=>actions.all(),
 visuals:()=>{visual=!visual;rebuild()},shuffle:()=>{random=!random;rebuild()},study:()=>{if(result)actions.again();else if(shown){shown=false;render()}else $('panel').scrollIntoView({block:'nearest'})},
 exam:setup,finish:()=>confirmAction('End this exam?','Unanswered cards will count as missed.','End and score',()=>endExam('Exam ended')),
 retry:()=>{queue=result.ids.slice();clear();subset='missed';result=null;at=0;shown=false;render()},again:()=>{clear();rebuild(state.last)},
 reset:()=>confirmAction('Reset progress?','Clear scores for Celebration #'+unit+' on this browser. Saved cards, flags and local edits will stay.','Reset progress',()=>{state.grades={};delete state.latest;persist();clear();rebuild()}),
 prof:()=>{prof=!prof;if(!prof&&subset==='flags'){subset='';rebuild()}else render()},
 edit:()=>edit(false),add:()=>edit(true),delete:()=>confirmAction('Delete this card?','This removes '+E(cur().id)+' from this browser’s draft. Undo edits restores the published deck.','Delete locally',()=>{const id=cur().id;state.removed.push(id);state.flags=state.flags.filter(x=>x!==id);persist();refresh();rebuild()}),
 restore:()=>confirmAction('Undo all local edits?','This discards additions, changes and deletions for this celebration. Export first to keep a copy.','Restore published deck',()=>{state.changes={};state.removed=[];persist();refresh();clear();rebuild()}),
 export:exportDeck,print:reviewPrint,help:()=>modal('Studying the deck','<p>Answer aloud before you reveal the card. Choose <b>Got it</b> or <b>Missed</b> to record your own assessment. Your most recent rating sets your progress on this device.</p><p>Tap the bookmark to save a card. Tap an illustration to enlarge it. Revealing the answer uncovers its labels.</p><ul><li><kbd>Space</kbd> Show answer</li><li><kbd>1</kbd> Missed &nbsp; <kbd>2</kbd> Got it</li><li><kbd>←</kbd> Previous &nbsp; <kbd>→</kbd> Next</li><li><kbd>S</kbd> Save &nbsp; <kbd>/</kbd> Search</li><li><kbd>Esc</kbd> Close dialog</li></ul><p>Timed exams run through the selected cards once. The timer continues if you leave. Professor mode edits only this browser’s copy.</p><div class="actions">'+(!exam()?btn('resetHelp','Reset progress')+(state.latest?btn('recent','Last exam'):''):'')+'</div>'),
 resetHelp:()=>actions.reset(),recent:()=>{const s=state.latest;modal('Last exam','<p>'+s.ok+' of '+s.total+' known · '+s.miss+' missed · '+s.unanswered+' unanswered</p>')}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.hasAttribute('data-book')){book=b.dataset.book;rebuild();return}
 if(Object.hasOwn(actions,b.id))actions[b.id]();
});
$('search').oninput=$('theme').onchange=()=>rebuild();
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.altKey||e.metaKey||e.repeat||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key===' '&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
 const k=e.key.toLowerCase();
 if(k==='/'&&!exam()){e.preventDefault();$('search').focus();return}
 if(!cur()||result)return;
 const fn={' ':reveal,'1':actions.miss,'2':actions.ok,arrowleft:actions.prev,arrowright:actions.next,s:actions.save}[k];
 if(fn){e.preventDefault();fn()}
});
refresh();
if(exam()&&exam().ids.every(byId)){queue=exam().ids;at=Object.keys(exam().scores).length;render();tick()}
else{state.exam=null;rebuild(state.last)}
setInterval(tick,500);document.addEventListener('visibilitychange',tick)
})();
