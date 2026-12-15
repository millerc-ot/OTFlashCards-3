/* Run with Node and Playwright. URL may be the local preview or the Pages root. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=process.argv[2]||'file://'+path.resolve(__dirname,'..')+'/',errors=[];
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const n of [1,2,3]){
  const p=await b.newPage({viewport:{width:1380,height:920},acceptDownloads:true});
  p.setDefaultTimeout(base.startsWith('https:')?45000:6500);
  p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>{if(!r.failure()?.errorText.includes('ABORTED'))errors.push('Network '+r.url())});
  const go=async id=>p.locator('#'+id).click(),str=async id=>p.locator('#'+id).innerText(),has=async id=>p.locator('#'+id).isVisible();
  await p.goto(base+'celebration-'+n+'/'+(base.startsWith('file:')?'index.html':''),{waitUntil:'load'});
  const cards=await p.evaluate(()=>CARDS);
  assert.equal(await str('position'),'1 / '+cards.length);
  const q=()=>p.locator('#panel h2').innerText();
  assert.equal(await q(),cards[0].q);
  const sweep=await p.evaluate(()=>{
   const el=id=>document.getElementById(id),bad=[];
   for(const [i,c] of CARDS.entries()){
    if(el('panel').querySelector('h2').textContent!==c.q||el('panel').textContent.includes(c.a))bad.push(c.id+' front');
    if(!!el('enlarge')!==!!c.visual)bad.push(c.id+' visual');
    if(c.visual?.map&&el('enlarge').querySelector('text'))bad.push('map leak');
    if(c.visual?.mask&&!el('enlarge').querySelector('rect'))bad.push('missing mask');
    el('reveal').click();
    if(!el('panel').textContent.includes(c.a)||!el('panel').textContent.includes(SOURCES[c.source].title))bad.push(c.id+' evidence');
    if(c.visual?.map&&!el('enlarge').querySelector('text'))bad.push('map reveal');
    if(c.visual?.mask&&el('enlarge').querySelector('rect'))bad.push('mask reveal');
    if(i<CARDS.length-1)el('next').click()
   }return bad;
  });assert.deepEqual(sweep,[]);
  await go('prev');assert.equal(await q(),cards.at(-2).q);await p.keyboard.press('ArrowRight');assert.equal(await q(),cards.at(-1).q);
  await p.keyboard.press('ArrowLeft');await p.locator('h1').click();await p.keyboard.press('Space');assert(await has('ok'));await p.keyboard.press('1');await p.keyboard.press('Space');await p.keyboard.press('2');
  assert((await str('missed')).includes('1'));assert((await str('counters')).includes('1 of'));
  await p.reload();assert((await str('missed')).includes('1'));await go('missed');assert.equal(await q(),cards.at(-2).q);await go('reveal');await go('ok');assert(await has('again'));await go('again');
  await go('save');await go('saved');assert.equal(await str('position'),'1 / 1');await go('save');assert(await has('all'));await go('all');
  await p.keyboard.press('s');assert.equal(await p.locator('#save').getAttribute('aria-pressed'),'true');
  await p.keyboard.press('/');assert.equal(await p.evaluate(()=>document.activeElement.id),'search');await p.fill('#search','no-such-search-x12');assert(await has('all'));await go('all');
  await p.fill('#search',cards[4].a.slice(0,34));assert.equal(await q(),cards[4].q);await go('clear');
  for(const book of new Set(cards.map(c=>c.book))){
   await p.locator('#books button').filter({hasText:book}).first().click();
   assert.equal(await str('position'),'1 / '+cards.filter(c=>c.book===book).length);
  }
  await go('clear');
  for(const theme of new Set(cards.map(c=>c.theme))){
   await p.selectOption('#theme',theme);assert.equal(await str('position'),'1 / '+cards.filter(c=>c.theme===theme).length)
  }
  await go('clear');await go('shuffle');assert.equal(await p.locator('#shuffle').getAttribute('aria-pressed'),'true');await go('shuffle');
  await go('visuals');assert.equal(await str('position'),'1 / '+cards.filter(c=>c.visual).length);
  await go('enlarge');await go('plus');assert.equal(await str('scale'),'150%');await go('minus');await go('plus');await go('fit');await go('close');
  await go('reveal');await go('enlarge');await p.keyboard.press('Escape');await go('study');assert(await has('reveal'));await go('clear');
  await go('prof');await go('flag');await go('flagged');assert.equal(await str('position'),'1 / 1');await go('flag');await go('clear');
  await go('edit');await p.fill('[name=q]','Test edit');await p.fill('[name=slides]','9999');await p.click('#editor button');assert((await str('validation')).includes('valid'));await p.fill('[name=slides]','1');await p.click('#editor button');assert.equal(await q(),'Test edit');
  await go('add');await p.fill('[name=book]','Temporary');await p.fill('[name=q]','Test question');await p.fill('[name=a]','Test answer');await p.fill('[name=slides]','1');await p.click('#editor button');assert.equal(await q(),'Test question');await p.reload();assert.equal(await q(),'Test question');await go('prof');
  const down=p.waitForEvent('download');await go('export');const download=await down;assert.equal(JSON.parse(fs.readFileSync(await download.path())).cards.length,cards.length+1);
  await go('delete');await go('cancel');assert.equal(await q(),'Test question');await go('delete');await go('confirm');assert.equal(await str('position'),'1 / '+cards.length);await go('restore');await go('confirm');assert.equal(await q(),cards[0].q);await go('prof');
  await p.evaluate(()=>{window.print=()=>{window.printed=true}});
  for(const id of ['worksheet','answerkey']){
   await go('print');await go(id);await p.waitForFunction(()=>window.printed);await p.emulateMedia({media:'print'});assert.equal(await p.locator('#sheet section').count(),cards.length);
   assert.equal((await str('sheet')).includes(cards[0].a),id==='answerkey');
   if(process.env.PRINT_QA&&n===1)await p.pdf({path:process.env.PRINT_QA+'/'+id+'.pdf',format:'Letter',margin:{top:'0.45in',left:'0.45in',right:'0.45in',bottom:'0.45in'}});
   await p.emulateMedia({media:'screen'});await p.evaluate(()=>window.printed=false)
  }
  await go('reset');await go('confirm');assert.equal(await str('pct'),'0%');
  async function start(count){await go('exam');await p.fill('[name=count]',String(count));await p.fill('[name=minutes]','1');await p.uncheck('[name=mix]');await p.click('#setup button')}
  await start(2);await go('reveal');await go('ok');await p.reload();assert.equal(await q(),cards[1].q);await go('reveal');await go('miss');assert((await str('panel')).includes('50%'));await go('retry');assert.equal(await q(),cards[1].q);await go('reveal');await go('ok');await go('again');
  await start(3);await go('finish');await go('cancel');await go('finish');await go('confirm');assert((await str('panel')).includes('3 unanswered'));await go('again');
  await start(2);await p.evaluate(()=>{const t=Date.now()+65000;Date.now=()=>t});await p.waitForSelector('.summary');assert((await str('panel')).includes('2 unanswered'));await go('again');await p.reload();await go('help');await go('recent');assert((await str('inside')).includes('2 unanswered'));await go('close');
  for(const width of [320,390,768,820,1024,1440]){
   await p.setViewportSize({width,height:850});
   const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+n+' '+width);
   await check();await go('visuals');await go('reveal');await check();await go('enlarge');await go('plus');await check();await go('close');await go('clear');
   if(process.env.PRINT_QA&&width===390){await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:process.env.PRINT_QA+'/phone'+n+'.png',fullPage:true})}
  }
  await go('help');await go('resetHelp');await go('confirm');await p.close();
  console.log('Celebration',n,cards.length,'front/back pairs, all books and themes, assessment, professor, print and six viewport sizes passed');
 }
 assert.deepEqual(errors,[]);console.log('PASS',base);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
