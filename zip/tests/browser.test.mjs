import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {html,fixture} from '../scripts/source.mjs';
import {minimal} from '../fixtures/minimal.mjs';
const {chromium}=await import(process.env.QA_PLAYWRIGHT_MODULE||'playwright-core');
const reports=new URL('../reports/',import.meta.url);let browser,server,url;const browserCoverage=[];
const extended=html.replace(/(<script type="application\/json" id="dm-qa-fixture">)[\s\S]*?(<\/script>)/,(_,a,b)=>a+JSON.stringify({...fixture,tracks:[...fixture.tracks,...Array.from({length:40},(_,i)=>({id:`scroll-test-${i}`,name:`Wątek testowy ${String(i).padStart(2,'0')}`,color:'#aabbcc'}))]}).replaceAll('<','\\u003c')+b);
before(async()=>{
 await mkdir(reports,{recursive:true});
 server=createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(req.url==='/extended'?extended:html)});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 url=`http://127.0.0.1:${server.address().port}`;
 const executablePath=process.env.QA_CHROMIUM_PATH||undefined;
 browser=await chromium.launch({headless:!process.env.QA_HEADED,executablePath,channel:executablePath?undefined:'chromium',args:['--disable-dev-shm-usage']});
});
after(async()=>{
 try{
  if(process.env.QA_BROWSER_COVERAGE){
   await writeFile(new URL('browser-coverage.json',reports),JSON.stringify(browserCoverage));
  }
  await browser?.close();
 }finally{
  if(server)await new Promise(resolve=>{
   server.close(resolve);
   server.closeAllConnections();
  });
 }
});
const wait=async p=>{await p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});await p.waitForTimeout(350)};
const button=(p,action)=>p.locator(`[data-action="${action}"]`).first();
const click=async(p,action)=>{await button(p,action).click();await wait(p)};
const openOtherWorkspace=async p=>{await button(p,'toolbar-menu').click();await click(p,'open-other-project')};
function scenario(name,fn,path='/'){test(name,{skip:!!process.env.QA_MOCK_STORAGE&&/^(B17:|REAL-)/.test(name)},async()=>{const c=await browser.newContext({viewport:{width:1800,height:1000},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(6000);const errors=[];p.on('pageerror',e=>errors.push(String(e)));try{if(process.env.QA_BROWSER_COVERAGE)await p.coverage.startJSCoverage({resetOnNavigation:false,reportAnonymousScripts:true});if(process.env.QA_MOCK_STORAGE){await p.evaluate(()=>{const values=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)}});Object.defineProperty(window,'indexedDB',{value:undefined})});await p.setContent(path==='/extended'?extended:html,{waitUntil:'domcontentloaded'})}else await p.goto(url+path);await p.locator('.graph-node').first().waitFor();if(await p.getByText('Nie teraz',{exact:true}).isVisible())await p.getByText('Nie teraz',{exact:true}).click();await wait(p);await fn(p,c);assert.deepEqual(errors,[],'Nieobsłużone błędy JS')}catch(e){const stem=name.split(':')[0];await p.screenshot({path:fileURLToPath(new URL(stem+'.png',reports))}).catch(()=>{});await writeFile(new URL(stem+'.txt',reports),String(e.stack)+'\n'+errors.join('\n'));throw e}finally{if(process.env.QA_BROWSER_COVERAGE){const entries=await p.coverage.stopJSCoverage().catch(()=>[]);for(const e of entries)if(e.source?.includes('__dmFactory'))browserCoverage.push({case:name,url:e.url,source:e.source,functions:e.functions});}await c.close()}})}
async function geometry(p){return p.evaluate(()=>{const board=document.querySelector('.graph-board');const nodes=[...board.querySelectorAll('.graph-node')].map(n=>({id:n.dataset.graphEvent,x:n.offsetLeft,y:parseFloat(n.style.top),w:n.offsetWidth,h:n.offsetHeight}));const byId=new Map(nodes.map(n=>[n.id,n]));const relations=JSON.parse(document.querySelector('#dm-qa-fixture').textContent).graphRelations;const overlaps=[],sequences=[],equal=[],wires=[];for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j];if(a.x<b.x+b.w-.75&&b.x<a.x+a.w-.75&&a.y<b.y+b.h-.75&&b.y<a.y+a.h-.75)overlaps.push([a.id,b.id])}for(const r of relations){const a=byId.get(r.from),b=byId.get(r.to);if(!a||!b)continue;if(r.type==='sequence'&&(Math.abs(b.y-a.y-a.h)>1||Math.abs(a.x-b.x)>1))sequences.push(r);if(r.type==='equal'&&Math.abs(a.y+a.h/2-b.y-b.h/2)>1)equal.push(r)}for(const path of board.querySelectorAll('.graph-wire-equal')){const len=path.getTotalLength(),a=path.getPointAtLength(0),b=path.getPointAtLength(len),lo=Math.min(a.x,b.x),hi=Math.max(a.x,b.x);const bends=Array.from({length:11},(_,i)=>path.getPointAtLength(len*i/10)).some(q=>Math.abs(q.y-a.y)>0.75);const hits=nodes.filter(n=>n.x<hi-1&&n.x+n.w>lo+1&&n.y<a.y-.75&&n.y+n.h>a.y+.75).map(n=>n.id);const clearance=nodes.filter(n=>n.x<hi-1&&n.x+n.w>lo+1&&Math.max(n.y-a.y,a.y-n.y-n.h)<17).map(n=>n.id);const endpoints=[a,b].every(q=>nodes.some(n=>Math.abs(q.y-(n.y+n.h/2))<=1.5&&Math.min(Math.abs(q.x-n.x),Math.abs(q.x-n.x-n.w))<=1.5));wires.push({key:path.dataset.wireKey,bends,hits,clearance,endpoints})}return {count:nodes.length,overlaps,sequences,equal,wires}})}
function assertGeometry(g,{wires=true}={}){assert.equal(g.count,153);assert.deepEqual(g.overlaps,[],'Nakładanie');assert.deepEqual(g.sequences,[],'Sekwencje');if(wires){assert.deepEqual(g.equal,[],'Równoczesność');assert.equal(g.wires.length,27);assert.deepEqual(g.wires.filter(w=>w.bends||w.hits.length||w.clearance.length||!w.endpoints),[],'Geometria przewodów')}}
async function header(p){return p.evaluate(()=>{const clip=document.querySelector('.head-clip'),h=document.querySelector('.upper-head').getBoundingClientRect(),b=document.querySelector('[data-action="toggle-column-compact"]').getBoundingClientRect();return {mode:document.documentElement.dataset.columnMode,height:clip.getBoundingClientRect().height,global:clip.querySelectorAll('.track-head').length,local:document.querySelectorAll('.graph-local-trackname').length,top:b.top-h.top,bottom:h.bottom-2-b.bottom}})}
for(const mode of [0,1,2])for(const chapters of [true,false])scenario(`B${mode}${chapters?'a':'b'}: geometria grafu, kolumny ${mode}, rozdziały ${chapters}`,async p=>{for(let i=0;i<mode;i++)await click(p,'toggle-column-compact');if(!chapters)await click(p,'graph-chapters');assertGeometry(await geometry(p))});
scenario('B10: cykl kompaktowania i powrót nagłówków',async p=>{const initial=await header(p);assert.equal(initial.global,9);assert.ok(initial.height>=50);await click(p,'toggle-column-compact');assert.equal((await header(p)).global,9);await click(p,'toggle-column-compact');const compact=await header(p);assert.equal(compact.global,0);assert.ok(compact.local>0);assert.equal(compact.height,0);assert.ok(Math.abs(compact.top-compact.bottom)<=1);await click(p,'toggle-column-compact');assert.deepEqual(await header(p),initial)});
scenario('B11: trzy stany grafu',async p=>{assertGeometry(await geometry(p));await click(p,'toggle-compact');assert.equal(await p.locator('html').getAttribute('data-graph-wires-hidden'),'true');const hidden=await geometry(p);assert.equal(hidden.count,153);assert.deepEqual(hidden.overlaps,[]);await click(p,'toggle-compact');assertGeometry(await geometry(p),{wires:false});await click(p,'toggle-compact');assert.equal(await p.locator('html').getAttribute('data-graph-wires-hidden'),'false');assertGeometry(await geometry(p))});
scenario('B12: wybór istniejącego wątku, bez duplikatu',async p=>{await click(p,'toggle-column-compact');await click(p,'toggle-column-compact');await p.locator('.graph-local-add').first().click();const input=p.locator('[data-track-picker-search]');await input.fill('PUSTY');const items=p.locator('[data-picker-use]');assert.equal(await items.count(),1);assert.match(await items.first().innerText(),/^D\s/);await items.first().click();await wait(p);assert.equal(await p.locator('.graph-local-lane[data-local-zone="1"][data-local-track="qa-empty"]').count(),1);assertGeometry(await geometry(p));await click(p,'toggle-column-compact');assert.equal((await header(p)).global,9)});
scenario('B13: nowy wątek globalny i zachowanie trybu',async p=>{await click(p,'toggle-column-compact');await click(p,'toggle-column-compact');await p.locator('.graph-local-add').first().click();await p.locator('[data-track-picker-search]').fill('QA nowy globalny');await p.locator('[data-picker-create]').click();await wait(p);assert.equal((await header(p)).mode,'2');assert.equal(await p.locator('.graph-local-trackname').filter({hasText:'QA nowy globalny'}).count(),1);assertGeometry(await geometry(p));await click(p,'toggle-column-compact');assert.equal((await header(p)).global,10)});
scenario('B14: anulowanie okna bez zmiany projektu',async p=>{await click(p,'toggle-column-compact');await click(p,'toggle-column-compact');const initial=await header(p);await p.locator('.graph-local-add').first().click();await p.locator('[data-track-picker-search]').fill('QA anulowany');await p.locator('[data-track-picker-search]').press('Escape');assert.equal(await p.locator('[data-track-picker-search]').count(),0);assert.deepEqual(await header(p),initial);await click(p,'toggle-column-compact');assert.equal((await header(p)).global,9)});
scenario('B15: przewijanie 43 wątków i filtrowanie',async p=>{await click(p,'toggle-column-compact');await click(p,'toggle-column-compact');await p.locator('.graph-local-add').first().click();const items=p.locator('[data-picker-use]');assert.equal(await items.count(),43);assert.match(await items.last().innerText(),/^AW\s/);for(const height of [900,500]){await p.setViewportSize({width:1800,height});await wait(p);const result=await p.locator('.graph-track-picker-results').evaluate(e=>{e.scrollTop=e.scrollHeight;const b=e.getBoundingClientRect(),last=e.lastElementChild.getBoundingClientRect(),cancel=document.querySelector('.graph-track-picker-cancel').getBoundingClientRect();return e.scrollHeight>e.clientHeight&&e.scrollTop>0&&last.bottom<=b.bottom+1&&cancel.bottom<=innerHeight});assert.ok(result,`height=${height}`)}await p.locator('[data-track-picker-search]').fill('Wątek testowy 39');assert.equal(await items.count(),1)},'/extended');
scenario('B16: szyna nie zmienia szerokości po ukryciu rozdziałów',async p=>{const read=()=>p.locator('.upper-shell').evaluate(e=>{const s=getComputedStyle(e);return [s.getPropertyValue('--left'),s.getPropertyValue('--graph-rail-width'),s.getPropertyValue('--right')]});const initial=await read();await click(p,'graph-chapters');assert.deepEqual(await read(),initial);await click(p,'graph-chapters');assert.deepEqual(await read(),initial)});
scenario('B17: demonstracja nie zapisuje zmian po odświeżeniu',async p=>{await click(p,'toggle-column-compact');await click(p,'toggle-column-compact');await p.locator('.graph-local-add').first().click();await p.locator('[data-track-picker-search]').fill('QA tylko demo');await p.locator('[data-picker-create]').click();await wait(p);await p.reload();await p.locator('.graph-node').first().waitFor();await wait(p);assert.equal(await p.getByText('QA tylko demo',{exact:true}).count(),0);assert.equal(await p.locator('.graph-node').count(),153)});
scenario('UI-01: zero selections blocks applying',async p=>{await click(p,'track-filter-toggle');for(const e of await p.locator('[data-thread-choice]:checked').all())await e.uncheck();assert.equal(await button(p,'track-filter-apply').isDisabled(),true);await p.keyboard.press('Escape');assert.equal(await p.locator('#thread-filter-panel').isVisible(),false);assert.equal(await p.locator('.graph-node').count(),153)});
scenario('UI-02: one selected track, restore all',async p=>{await click(p,'track-filter-toggle');const tid=fixture.tracks.find(t=>(fixture.graphTrackOrders[t.id]||[]).length>0).id;for(const e of await p.locator('[data-thread-choice]').all())await e.setChecked((await e.getAttribute('data-thread-choice'))===tid);await click(p,'track-filter-apply');assert.equal(await p.locator('.graph-node').count(),fixture.graphTrackOrders[tid].length);await click(p,'track-filter-toggle');await click(p,'track-filter-show-all');assertGeometry(await geometry(p))});
scenario('UI-03: accent insensitive track search, empty result',async p=>{await click(p,'track-filter-toggle');const i=p.locator('.thread-filter-input');await i.fill('lacznosc');const expected=fixture.tracks.filter(t=>t.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[łŁ]/g,'l').toLowerCase().includes('lacznosc')).map(t=>t.id).sort();assert.deepEqual(await p.locator('[data-thread-choice]').evaluateAll(es=>es.map(e=>e.dataset.threadChoice).sort()),expected);await i.fill('x-no-such-track-x');assert.equal(await p.locator('[data-thread-choice]').count(),0);await i.fill('');assert.equal(await p.locator('[data-thread-choice]').count(),9)});
scenario('UI-04: search escape preserves graph',async p=>{await click(p,'search-toggle');await p.locator('.search-input').fill('x-no-such-event-x');assert.equal(await p.locator('.tile.search-dimmed').count(),153);await p.keyboard.press('Escape');assert.equal(await p.locator('.search-panel').isVisible(),false);assert.equal(await p.locator('.tile.search-dimmed').count(),0);assertGeometry(await geometry(p))});
scenario('UI-05: label visibility toggles and restores',async p=>{const state=()=>p.locator('.app').evaluate(e=>e.classList.contains('tile-labels-hidden'));const before=await state();await click(p,'toggle-tile-labels');assert.notEqual(await state(),before);await click(p,'toggle-tile-labels');assert.equal(await state(),before);assertGeometry(await geometry(p))});
scenario('UI-06: notes and encyclopedia navigation',async p=>{if(!(await p.locator('.notes-widget').evaluate(e=>e.classList.contains('is-open'))))await click(p,'notes-toggle');assert.ok(await p.locator('.notes-editor').count()>0);await p.locator('[data-action="notes-switch"][data-tab="wiki"]').click();await wait(p);assert.ok(await p.locator('.wiki-category').count()>0);await p.locator('[data-action="notes-switch"][data-tab="notes"]').click();await wait(p);assert.equal(await p.locator('.notes-editor').count(),fixture.noteSections.length)});
scenario('UI-06a: szerokość notatnika zmieniana za lewą krawędź',async p=>{
 const panel=p.locator('.notes-panel'),handle=p.locator('[data-resize-panel="notes"]');
 await click(p,'notes-toggle');
 const original=await panel.boundingBox(),editor=await p.locator('.notes-editor').first().elementHandle();
 const drag=async offset=>{
  const {x,y,width}=await handle.boundingBox();
  const edge=x+width/2;
  assert.equal(await p.evaluate(({edge,y})=>document.elementFromPoint(edge,y)?.dataset.resizePanel,{edge,y:y+100}),'notes');
  await p.mouse.move(edge,y+100);await p.mouse.down();
  await p.mouse.move(edge+offset,y+100,{steps:5});
 };
 await drag(-180);
 const enlarged=await panel.boundingBox();
 assert.equal(enlarged.width,original.width+180);
 assert.equal(enlarged.x+enlarged.width,original.x+original.width);
 assert.ok(await p.locator('.notes-editor').first().evaluate((node,initial)=>node===initial,editor));
 await p.mouse.up();
 await drag(60);
 assert.equal((await panel.boundingBox()).width,enlarged.width-60);
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
 await p.mouse.up();
 assert.equal((await panel.boundingBox()).width,enlarged.width);
 assert.equal(await handle.getAttribute('aria-valuenow'),String(enlarged.width));
 await handle.press('ArrowRight');
 assert.ok((await panel.boundingBox()).width<enlarged.width);
 await handle.press('ArrowLeft');
 assert.equal((await panel.boundingBox()).width,enlarged.width);
 await handle.press('End');
 const widest=await panel.boundingBox();
 assert.ok(widest.x>0);
 assert.equal(widest.width,Number(await handle.getAttribute('aria-valuemax')));
 await handle.press('Home');
 assert.equal((await panel.boundingBox()).width,original.width);
 await drag(-180);await p.mouse.up();
 await p.locator('[data-action="notes-switch"][data-tab="wiki"]').click();
 assert.equal((await panel.boundingBox()).width,enlarged.width);
 await click(p,'notes-expand');
 assert.equal(await handle.isVisible(),false);
 await click(p,'notes-expand');
 await click(p,'notes-close');
 assert.equal(await handle.isVisible(),false);
 await click(p,'notes-toggle');
 await p.setViewportSize({width:320,height:900});
 const compact=await panel.boundingBox();
 assert.ok(compact.x>0&&compact.x+compact.width===320);
 await handle.waitFor({state:'hidden'});
 await p.setViewportSize({width:1800,height:1000});
 assert.equal((await panel.boundingBox()).width,enlarged.width);
 await handle.waitFor({state:'visible'});
});
scenario('UI-07: add notes then undo and redo',async p=>{if(!(await p.locator('.notes-widget').evaluate(e=>e.classList.contains('is-open'))))await click(p,'notes-toggle');const n=await p.locator('.notes-editor').count();await click(p,'notes-add');assert.equal(await p.locator('.notes-editor').count(),n+1);await p.locator('.toolbar').click({position:{x:5,y:5}});await p.keyboard.press('Control+z');await wait(p);assert.equal(await p.locator('.notes-editor').count(),n);await p.keyboard.press('Control+y');await wait(p);assert.equal(await p.locator('.notes-editor').count(),n+1)});
scenario('UI-08: SIATKA three modes preserve tile identities',async p=>{await openOtherWorkspace(p);await p.locator('.chapter .tile').first().waitFor();const ids=()=>p.locator('.chapter .tile').evaluateAll(es=>es.map(e=>e.dataset.event).sort());const before=await ids();assert.ok(before.length>0);for(let i=0;i<3;i++){await click(p,'toggle-column-compact');assert.deepEqual(await ids(),before);assert.equal(await button(p,'toggle-compact').isDisabled(),true)}});
scenario('UI-CHROME-01: wspólne tło nagłówków, szyn i etykiet',async p=>{
 const frame=[27,42,61],light=[217,221,226];
 for(const layout of ['graph','grid']){
  if(layout==='grid')await openOtherWorkspace(p);
  for(const theme of ['dark','light']){
   await p.evaluate(value=>{document.documentElement.dataset.theme=value},theme);
   await p.mouse.move(0,0);
   const points=await p.evaluate(()=>{
    const sample=(node,dx=5,dy=5)=>{
     const {x,y}=node.getBoundingClientRect();return [Math.floor(x+dx),Math.floor(y+dy)];
    };
    const rails=[...document.querySelectorAll('.upper-scroll .dm-chapter-rail')];
    const railPoint=rails.map(node=>{
     const r=node.getBoundingClientRect(),scroll=node.closest('.upper-scroll').getBoundingClientRect();
     if(r.width<=8||getComputedStyle(node).backgroundColor==='rgba(0, 0, 0, 0)')return null;
     const top=Math.max(r.top,scroll.top),bottom=Math.min(r.bottom,scroll.bottom);
     const mark=node.querySelector('.graph-rail-inspector-mark:not([hidden])')?.getBoundingClientRect();
     const ranges=mark?[[top,Math.min(bottom,mark.top)],[Math.max(top,mark.bottom),bottom]]:[[top,bottom]];
     const range=ranges.find(([start,end])=>end-start>48);
     return range?sample(node,r.width/2,range[0]-r.top+24):null;
    }).find(Boolean);
    if(!railPoint)throw Error('Brak widocznego fragmentu tła szyny');
    return {
     toolbar:sample(document.querySelector('.toolbar'),4,4),
     footer:sample(document.querySelector('.app-footer-info'),4,4),
     description:sample(document.querySelector('.upper-head .panel-cap.left')),
     board:sample(document.querySelector('.upper-head .center-head')),
     summary:sample(document.querySelector('.upper-head .panel-cap.right')),
     chapterRail:railPoint,
     scroll:sample(document.querySelector('.h-rail-grid .spare')),
     labelsHeader:sample(document.querySelector('.dock-header')),
     labels:sample(document.querySelector('.dock-scroll')),
    };
   });
   const png=(await p.screenshot({scale:'css'})).toString('base64');
   const colors=await p.evaluate(async({png,points})=>{
    const image=await createImageBitmap(new Blob([Uint8Array.from(atob(png),byte=>byte.charCodeAt(0))],{type:'image/png'}));
    const canvas=new OffscreenCanvas(image.width,image.height),ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0);image.close();
    return Object.fromEntries(Object.entries(points).map(([name,[x,y]])=>[name,[...ctx.getImageData(x,y,1,1).data.slice(0,3)]]));
   },{png,points});
   for(const [name,rgb] of Object.entries(colors)){
    const expected=theme==='dark'||name==='toolbar'||name==='footer'?frame:light;
    assert.ok(rgb.every((value,i)=>Math.abs(value-expected[i])<=1),`${layout} ${theme} ${name}: ${rgb} zamiast ${expected}`);
   }
  }
 }
});
scenario('UI-09: notes sanitizer in browser strips dangerous nodes and attrs',async p=>{const {readFile}=await import('node:fs/promises');const source=await readFile(new URL('../generated/notes.mjs',import.meta.url),'utf8');const clean=await p.evaluate(src=>Function(src.replace(/export \{[^}]+\};/,'')+';return sanitizeNoteHtml')()('<p onclick="alert(1)">ok<strong>bold</strong><script>alert(1)</script><svg><text>bad</text></svg><a href="javascript:alert(1)">link</a><img src="https://invalid.test/a.png"></p>'),source);assert.equal(clean,'<p>ok<strong>bold</strong>link</p>')});
scenario('UI-10: minimap toggle does not lose events',async p=>{await click(p,'graph-nav-toggle');await click(p,'graph-nav-toggle');assertGeometry(await geometry(p))});
scenario('UI-11: settings notification toggle and restore',async p=>{await click(p,'toolbar-menu');await click(p,'toolbar-settings');const b=p.locator('[data-settings-notification]').first();const initial=await b.isChecked();await b.click();assert.notEqual(await b.isChecked(),initial);await b.click();assert.equal(await b.isChecked(),initial);await p.locator('.dm-settings-modal [data-action="toolbar-settings-back"]').click();await wait(p);assertGeometry(await geometry(p))});
// Real storage tests run only on HTTP in a fresh isolated browser profile.
async function own(p){await p.locator('[data-action="return-project"]:visible').last().click();if(await p.locator('[data-mig-commit]').isVisible())await p.locator('[data-mig-commit]').click();await p.waitForFunction(()=>document.documentElement.dataset.testSession!=='true');await wait(p)}
scenario('REAL-NOTES-01: szerokość panelu jest odtwarzana po odświeżeniu',async p=>{
 await own(p);
 const panel=p.locator('.notes-panel'),handle=p.locator('[data-resize-panel="notes"]');
 await click(p,'notes-toggle');
 const {x,y,width}=await handle.boundingBox();
 await p.mouse.move(x+width/2,y+80);await p.mouse.down();
 await p.mouse.move(x+width/2-140,y+80,{steps:5});await p.mouse.up();
 const chosen=(await panel.boundingBox()).width;
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('drabinka-master-2-layout')).notesWidth),chosen);
 await p.reload();
 await p.locator('.project-name').waitFor();
 await click(p,'notes-toggle');
 assert.equal((await panel.boundingBox()).width,chosen);
});
async function dbRecord(p,type='graph'){return p.evaluate(type=>new Promise((resolve,reject)=>{const r=indexedDB.open('drabinka-master-storage-2',1);r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result;const tx=db.transaction('projects','readonly'),q=tx.objectStore('projects').get('workspace:'+type);q.onsuccess=()=>resolve(q.result??null);q.onerror=()=>reject(q.error);tx.oncomplete=()=>db.close()}}),type)}
async function persisted(p,predicate,type='graph'){for(let i=0;i<50;i++){const v=await dbRecord(p,type);if(v&&predicate(v.project))return v;await p.waitForTimeout(200)}throw Error('Snapshot not persisted: '+type)}
async function importProject(p,project,confirm=true){await p.locator('#import-file').setInputFiles({name:'qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(project))});await p.locator('.project-switch-dialog').waitFor();await p.locator(`[data-project-switch="${confirm?'confirm':'cancel'}"]`).click();await wait(p)}
async function readProjectDownload(download){
 const stream=await download.createReadStream(),chunks=[];
 for await(const chunk of stream)chunks.push(chunk);
 return JSON.parse(Buffer.concat(chunks).toString());
}
async function exportProject(p){await click(p,'toolbar-menu');const d=p.waitForEvent('download');await button(p,'export').click();return readProjectDownload(await d)}
const story=()=>{const x=structuredClone(fixture);x.projectName='QA własny projekt';return x};
scenario('REAL-UUID-01: new IDs and storage writers use UUIDv7 alongside existing UUIDv4 IDs',async(p,c)=>{
 await c.addInitScript(()=>{Crypto.prototype.randomUUID=()=>{throw Error('Use UUIDv7')}});
 const started=Date.now();
 await p.reload();
 await p.locator('.graph-node').first().waitFor();
 if(await p.getByText('Nie teraz',{exact:true}).isVisible())await p.getByText('Nie teraz',{exact:true}).click();
 await own(p);
 const project=story(),legacyId='id550e8400-e29b-41d4-a716-446655440000';
 project.noteSections[0].id=legacyId;
 await importProject(p,project);
 await persisted(p,x=>x.projectName===project.projectName);
 if(!(await p.locator('.notes-widget').evaluate(e=>e.classList.contains('is-open'))))await click(p,'notes-toggle');
 await click(p,'notes-add');
 const saved=await persisted(p,x=>x.noteSections.length===project.noteSections.length+1);
 const notes=saved.project.noteSections;
 assert.deepEqual(notes.slice(0,-1).map(n=>n.id),project.noteSections.map(n=>n.id));
 const ids=[saved.project.projectId,saved.writerId,notes.at(-1).id];
 assert.equal(new Set(ids).size,ids.length);
 for(const id of ids){
  assert.match(id,/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  const timestamp=parseInt(id.slice(0,13).replace('-',''),16);
  assert.ok(timestamp>=started&&timestamp<=Date.now());
 }
});
const contents=x=>Object.fromEntries(['projectName','tracks','events','categories','chapters','graphChapters','graphRelations','graphTrackOrders','graphChapterAssignments','noteSections'].map(k=>[k,x[k]]));
scenario('REAL-01: IndexedDB import transaction and reload',async p=>{await own(p);const expected=story();await importProject(p,expected);const saved=await persisted(p,x=>x.projectName===expected.projectName);assert.deepEqual(saved.project.events,expected.events);await p.reload();await p.locator('.graph-node').first().waitFor();assert.equal(await p.locator('.graph-node').count(),153);const reloaded=await dbRecord(p);assert.deepEqual(contents(reloaded.project),contents(saved.project))});
scenario('REAL-02: import cancel preserves snapshot',async p=>{await own(p);const expected=story();await importProject(p,expected);const saved=await persisted(p,x=>x.projectName===expected.projectName);await importProject(p,{...expected,projectName:'Do anulowania'},false);assert.deepEqual(contents((await dbRecord(p)).project),contents(saved.project));assert.equal(await p.locator('.graph-node').count(),153)});
scenario('REAL-03: JSON export-import roundtrip',async p=>{await own(p);await importProject(p,story());await persisted(p,x=>x.projectName==='QA własny projekt');const exported=await exportProject(p);await importProject(p,exported);const next=await exportProject(p);assert.deepEqual(contents(next),contents(exported))});
scenario('REAL-04: demo edits isolated from own project',async p=>{await own(p);await importProject(p,story());const saved=await persisted(p,x=>x.projectName==='QA własny projekt');await click(p,'toolbar-menu');await button(p,'test-project').click();assert.equal(await p.locator('.project-switch-dialog').count(),0);await p.waitForFunction(()=>document.documentElement.dataset.testSession==='true');await click(p,'toggle-column-compact');await click(p,'toggle-column-compact');await p.locator('.graph-local-add').first().click();await p.locator('[data-track-picker-search]').fill('DEMO ONLY');await p.locator('[data-picker-create]').click();await wait(p);assert.deepEqual(contents((await dbRecord(p)).project),contents(saved.project));await p.reload();await p.locator('.graph-node').first().waitFor();assert.notEqual(await p.locator('html').getAttribute('data-test-session'),'true');assert.equal(await p.getByText('DEMO ONLY',{exact:true}).count(),0)});
scenario('REAL-05: fallback when IndexedDB unavailable',async(p,c)=>{await own(p);await importProject(p,story());await persisted(p,x=>x.projectName==='QA własny projekt');await c.addInitScript(()=>{Object.defineProperty(window,'indexedDB',{value:undefined})});await p.reload();await p.locator('.graph-node').first().waitFor();assert.equal(await p.locator('.graph-node').count(),153);assert.notEqual(await p.locator('html').getAttribute('data-test-session'),'true')});
scenario('REAL-06: corrupt input must not replace project',async p=>{await own(p);await importProject(p,story());const saved=await persisted(p,x=>x.projectName==='QA własny projekt');await p.locator('#import-file').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{bad')});await wait(p);assert.equal(await p.locator('.project-switch-dialog').count(),0);assert.deepEqual(contents((await dbRecord(p)).project),contents(saved.project))});
scenario('REAL-07: two workspace projects do not overwrite each other',async p=>{await own(p);await importProject(p,story());const saved=await persisted(p,x=>x.projectName==='QA własny projekt');await openOtherWorkspace(p);await wait(p);if(await p.locator('html').getAttribute('data-test-session')==='true')await own(p);const grid={...story(),boardMode:'grid',projectName:'QA grid only'};for(const k of Object.keys(grid))if(k.startsWith('graph'))delete grid[k];await importProject(p,grid);await persisted(p,x=>x.projectName==='QA grid only','grid');assert.deepEqual(contents((await dbRecord(p,'graph')).project),contents(saved.project))});
scenario('REAL-08: denied localStorage write does not destroy committed IndexedDB project',async(p,c)=>{await own(p);await importProject(p,story());const saved=await persisted(p,x=>x.projectName==='QA własny projekt');await c.addInitScript(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(String(key).includes('checkpoint-v1'))throw new DOMException('QA full storage','QuotaExceededError');return original.call(this,key,value)}});await p.reload();await p.locator('.graph-node').first().waitFor();await importProject(p,{...story(),projectName:'QA next snapshot'});const next=await persisted(p,x=>x.projectName==='QA next snapshot');assert.deepEqual(next.project.events,saved.project.events);await p.reload();await p.locator('.graph-node').first().waitFor();assert.equal((await dbRecord(p)).project.projectName,'QA next snapshot')});
scenario('REAL-09: second tab cannot silently discard committed content',async(p,c)=>{await own(p);await importProject(p,story());const saved=await persisted(p,x=>x.projectName==='QA własny projekt');const q=await c.newPage();try{await q.goto(p.url());await q.locator('.graph-node').first().waitFor();assert.equal(await q.locator('.graph-node').count(),153);await q.bringToFront();await wait(q);assert.deepEqual(contents((await dbRecord(q)).project),contents(saved.project));await p.bringToFront();await wait(p);assert.deepEqual(contents((await dbRecord(p)).project),contents(saved.project))}finally{await q.close()}});
// Covering array checks interacting display modes; read actual DOM, not merely button attributes.
const {matrix}=await import('../scripts/combinations.mjs');
for(const [i,[column,graph,chapters,labels,minimap]] of matrix.entries())scenario(`COMB-${String(i+1).padStart(2,'0')}: C${column} G${graph} chapters=${chapters} labelsHidden=${labels} minimap=${minimap}`,async p=>{for(let j=0;j<column;j++)await click(p,'toggle-column-compact');for(let j=0;j<graph;j++)await click(p,'toggle-compact');if(!chapters)await click(p,'graph-chapters');if(labels)await click(p,'toggle-tile-labels');if(minimap)await click(p,'graph-nav-toggle');await p.waitForTimeout(750);const g=await geometry(p);assert.equal(g.count,153);assert.deepEqual(g.overlaps,[]);assert.deepEqual(g.sequences,[]);if(graph===0)assertGeometry(g);assert.equal(await p.locator('html').getAttribute('data-column-mode'),String(column));assert.equal(await p.locator('.app').evaluate(e=>e.classList.contains('tile-labels-hidden')),labels)});
// Analytic regression – real clicks, no special app hooks.
scenario('AN-B01: all applicable modules visible, removed relationship charts absent',async p=>{await click(p,'analytics');assert.equal(await p.locator('[data-a-card]').count(),8);assert.equal(await p.locator('[data-a-card=links], [data-a-card=convergence], [data-a-card=diagnosis], [data-a-config]').count(),0);assert.ok(await p.locator('[data-a-card=heat] table').count());await p.keyboard.press('Escape');assert.equal(await p.locator('.graph-node').count(),153)});
scenario('AN-B02: visibility and order in settings survive reload and apply to analytics',async p=>{
 await click(p,'toolbar-menu');await click(p,'toolbar-settings');
 await p.locator('[data-a-visible=heat]').uncheck();
 await p.locator('[data-a-move=writing][data-a-dir="-1"]').click();
 assert.deepEqual(await p.locator('[data-a-order]').evaluateAll(rows=>rows.slice(0,3).map(row=>row.dataset.aOrder)),['goals','writing','approval']);
 await p.locator('.dm-settings-close').click();
 await p.reload();await p.locator('.graph-node').first().waitFor();
 if(await p.getByText('Nie teraz',{exact:true}).isVisible())await p.getByText('Nie teraz',{exact:true}).click();
 await click(p,'analytics');
 assert.equal(await p.locator('[data-a-card]').count(),7);
 assert.equal(await p.locator('[data-a-card]').first().getAttribute('data-a-card'),'writing');
 assert.equal(await p.locator('[data-a-card=heat]').count(),0);
});
scenario('AN-B03: goal and actual volume independent of writing status',async p=>{await click(p,'analytics');await p.locator('[data-a-writing]').click();await p.locator('[data-a-goal=chars]').fill('400000');await p.locator('[data-a-goal=chapters]').fill('20');for(const [i,v] of [2000,11000,32000].entries())await p.locator(`[data-a-ch="${i}"][data-a-field=chars]`).fill(String(v));await p.locator('[data-a-ch="0"][data-a-field=status]').selectOption('5');await p.locator('[data-a-home]').click();assert.equal((await p.locator('[data-a-card=goals] strong').first().innerText()).replace(/\s/g,''),'45000/400000');assert.equal((await p.locator('[data-a-card=writing] strong').innerText()).split('/')[0].trim(),'1');await p.locator('[data-a-close]').click();await click(p,'analytics');await p.locator('[data-a-writing]').click();assert.equal(await p.locator('[data-a-goal=chars]').inputValue(),'400000');assert.equal(await p.locator('[data-a-ch="0"][data-a-field=status]').inputValue(),'5')});
scenario('AN-B04: approved tiles counted from existing placement statuses',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=approval]');assert.ok((await card.innerText()).includes('58 / 153'));assert.ok((await card.innerText()).includes('37,9%'));assert.equal(await card.locator('.placement-progress-bar span').count(),4)});
scenario('AN-B05: hide all, reset order and show all through settings',async p=>{
 await click(p,'toolbar-menu');await click(p,'toolbar-settings');
 const orders=()=>p.locator('[data-a-order]').evaluateAll(rows=>rows.map(row=>row.dataset.aOrder));
 const originalOrder=await orders();
 await p.locator('[data-a-order=writing]').dragTo(p.locator('[data-a-order=approval]'));
 assert.deepEqual((await orders()).slice(0,3),['goals','writing','approval']);
 await p.locator('[data-a-hideall]').click();
 await p.locator('[data-a-reset]').click();
 assert.deepEqual(await orders(),originalOrder);
 assert.equal(await p.locator('[data-a-visible]:checked').count(),0);
 await p.locator('.dm-settings-close').click();await click(p,'analytics');
 assert.equal(await p.locator('[data-a-card]').count(),0);
 await p.locator('[data-a-settings]').click();
 await p.locator('[data-a-showall]').click();
 await p.locator('.dm-settings-close').click();await click(p,'analytics');
 assert.equal(await p.locator('[data-a-card]').count(),8);
});
scenario('AN-B06: track totals use labeled bars and exact counts',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=activity]');assert.equal(await card.locator('.dm-a-track-total').count(),9);assert.equal(await card.locator('.dm-a-total-bar i').count(),9);assert.ok((await card.locator('.dm-a-track-total').first().innerText()).includes('Dowództwo ALFA'));assert.equal((await card.locator('.dm-a-total').allTextContents()).reduce((a,b)=>a+Number(b.replace(/\s/g,'')),0),153)});
scenario('REAL-AN-01: actual IndexedDB persistence of writing goals and status',async p=>{await own(p);await importProject(p,story());await persisted(p,x=>x.projectName==='QA własny projekt');await click(p,'analytics');await p.locator('[data-a-writing]').click();await p.locator('[data-a-goal=chars]').fill('400000');await p.locator('[data-a-ch="0"][data-a-field=chars]').fill('2000');await p.locator('[data-a-ch="0"][data-a-field=status]').selectOption('5');await persisted(p,x=>x.writingGoals?.chars===400000&&x.graphChapters[0].writing?.chars===2000&&x.graphChapters[0].writing?.status===5);await p.reload();await p.locator('.graph-node').first().waitFor();await click(p,'analytics');await p.locator('[data-a-writing]').click();assert.equal(await p.locator('[data-a-goal=chars]').inputValue(),'400000');assert.equal(await p.locator('[data-a-ch="0"][data-a-field=chars]').inputValue(),'2000')});

// v2.2.57: the large-modal convention and layout regressions.
for(const [width,height] of [[1800,1000],[1211,858],[1024,650],[390,700]])scenario(`AN-L01-${width}: full-height modal, internal scrolling and viewport fit`,async p=>{await p.setViewportSize({width,height});await click(p,'analytics');const g=await p.locator('#dm-analytics').evaluate(e=>{const r=e.getBoundingClientRect(),body=e.querySelector('.dm-a-body');return {top:r.top,bottom:r.bottom,width:r.width,radius:getComputedStyle(e).borderRadius,scroll:body.scrollHeight>body.clientHeight,fit:body.scrollWidth<=body.clientWidth+1}});assert.ok(Math.abs(g.top)<1&&Math.abs(g.bottom-height)<1&&Math.abs(g.width-Math.min(1220,width-(width<=620?16:32)))<1);assert.equal(g.radius,'0px');assert.ok(g.scroll&&g.fit)});
scenario('AN-L02: common heatmap scale and full-width chapter chart',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=heat]');const one=await card.locator('td').evaluateAll(es=>es.filter(e=>e.textContent==='1').map(e=>e.style.background));assert.ok(one.length>1);assert.equal(new Set(one).size,1);assert.ok(await p.locator('[data-a-card=events]').evaluate(e=>{const s=e.querySelector('svg').getBoundingClientRect();return s.width>=e.clientWidth*.85&&s.height>=218}))});
scenario('AN-L03: absent volume data does not render a card; adding goals activates it',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=volume]');assert.equal(await card.count(),0);assert.equal(await p.locator('[data-a-card=goals]').count(),0);await p.locator('[data-a-writing]').click();await p.locator('[data-a-goal=chars]').fill('400000');await p.locator('[data-a-goal=chapters]').fill('20');await p.locator('[data-a-home]').click();assert.equal(await p.locator('[data-a-card]').count(),10);assert.ok(await card.locator('svg').count()>0);await p.locator('[data-a-unit]').selectOption('words');assert.equal(await card.locator('svg').count(),0)});
scenario('AN-L04: analytics uses the same theme palette as settings',async p=>{await click(p,'toolbar-menu');await click(p,'toolbar-settings');const settings=p.locator('.dm-settings-overlay:not([hidden]) .dm-settings-modal');for(let i=0;i<2;i++){const palette=await settings.evaluate(e=>{const s=getComputedStyle(e);return [s.backgroundColor,s.color,s.borderLeftColor]});await p.locator('.dm-settings-close').click();await click(p,'analytics');assert.deepEqual(await p.locator('#dm-analytics').evaluate(e=>{const s=getComputedStyle(e);return [s.backgroundColor,s.color,s.borderLeftColor]}),palette);await p.locator('[data-a-close]').click();await click(p,'toolbar-menu');await click(p,'toolbar-settings');await p.locator('[data-action=theme-toggle]').click();await wait(p)}await p.locator('.dm-settings-close').click()});
scenario('AN-B07: chapter progress updates live and exceeds 100 percent',async p=>{await click(p,'analytics');await p.locator('[data-a-writing]').click();const plan=p.locator('[data-a-ch="18"][data-a-field=planWords]'),actual=p.locator('[data-a-ch="18"][data-a-field=words]'),pct=p.locator('[data-a-pct=words][data-a-row="18"]');await plan.fill('1000');await actual.fill('2000');assert.equal(await pct.innerText(),'200%');await actual.fill('1900');assert.equal(await pct.innerText(),'190%');await actual.fill('0');assert.equal(await pct.innerText(),'0%');await plan.fill('0');assert.equal(await pct.innerText(),'-');await plan.fill('1000');await actual.fill('1900');assert.equal(await pct.innerText(),'190%')});
scenario('AN-B08: global goal allocation and manual chapter plan agree live',async p=>{await click(p,'analytics');await p.locator('[data-a-writing]').click();await p.locator('[data-a-goal=chars]').fill('480000');await p.locator('[data-a-goal=chapters]').fill('24');await p.locator('[data-a-ch="0"][data-a-field=chars]').fill('10000');assert.equal(await p.locator('[data-a-pct=chars][data-a-row="0"]').innerText(),'50%');await p.locator('[data-a-ch="0"][data-a-field=planChars]').fill('5000');assert.equal(await p.locator('[data-a-pct=chars][data-a-row="0"]').innerText(),'200%');assert.notEqual(await p.locator('[data-a-ch="1"][data-a-field=planChars]').getAttribute('placeholder'),'20000')});
scenario('AN-B09: outside click closes analytics, inside click does not',async p=>{await click(p,'analytics');await p.locator('[data-a-card=approval] h3').click();assert.equal(await p.locator('#dm-analytics').count(),1);await p.mouse.click(3,100);await p.locator('#dm-analytics').waitFor({state:'detached'});assert.equal(await p.locator('.graph-node').count(),153)});
scenario('AN-B10: analytics shortcut opens and focuses the shared settings section',async p=>{
 await p.setViewportSize({width:390,height:700});
 await click(p,'toolbar-menu');await click(p,'toolbar-settings');
 const body=p.locator('.dm-settings-body'),heading=body.locator('#dm-analytics-settings-title');
 assert.equal(await body.locator('[data-a-order]').count(),10);
 assert.equal(await body.locator('[data-a-move] svg').count(),20);
 await body.evaluate(node=>{node.scrollTop=node.scrollHeight});
 await p.locator('.dm-settings-close').click();await click(p,'analytics');
 assert.equal(await p.locator('[data-a-close] svg').count(),1);
 const analytics=p.locator('#dm-analytics');
 assert.equal(await analytics.locator('[data-a-order]').count(),0);
 await analytics.getByRole('button',{name:'Ustawienia analityki'}).press('Enter');
 await analytics.waitFor({state:'detached'});
 assert.equal(await heading.evaluate(node=>node===document.activeElement),true);
 assert.ok(await body.evaluate(node=>node.scrollTop<=32 && node.scrollWidth<=node.clientWidth));
 assert.ok(await body.locator('[data-a-showall]').isVisible());
});
scenario('AN-B11: expanded notes close on backdrop instead of restoring side panel',async p=>{await click(p,'notes-toggle');await click(p,'notes-expand');assert.ok(await p.locator('.notes-widget.is-modal').count());await p.mouse.click(3,100);assert.equal(await p.locator('.notes-widget.is-open').count(),0)});
scenario('AN-B12: fixed columns and focus-only borders at extreme percentages',async p=>{await click(p,'analytics');await p.locator('[data-a-writing]').click();const table=p.locator('.dm-a-goal-table'),geom=()=>table.evaluate(e=>[...e.rows[0].cells].map(c=>[c.offsetLeft,c.offsetWidth])),before=await geom(),plan=p.locator('[data-a-ch="0"][data-a-field=planChars]'),actual=p.locator('[data-a-ch="0"][data-a-field=chars]'),pct=p.locator('[data-a-pct=chars][data-a-row="0"]'),border=()=>actual.evaluate(e=>getComputedStyle(e).borderTopColor);assert.equal(await border(),'rgba(0, 0, 0, 0)');await actual.focus();assert.notEqual(await border(),'rgba(0, 0, 0, 0)');await plan.fill('1');await actual.fill('1000000000');assert.equal((await pct.innerText()).replace(/\s/g,''),'100000000000%');assert.deepEqual(await geom(),before);assert.ok(await pct.evaluate(e=>e.scrollWidth<=e.clientWidth+1));await plan.fill('10000');await actual.fill('209');assert.equal(await pct.innerText(),'2,1%');assert.deepEqual(await geom(),before);await actual.blur();assert.equal(await border(),'rgba(0, 0, 0, 0)');assert.equal(await actual.evaluate(e=>getComputedStyle(e).fontSize),await p.locator('html').evaluate(e=>getComputedStyle(e).getPropertyValue('--dm-font-size-body').trim()))});
scenario('AN-B13: explicit chart axes and matrix dimensions',async p=>{await click(p,'analytics');assert.deepEqual(await p.locator('[data-a-card=heat] thead th').allInnerTexts().then(a=>a.slice(0,2)),['Nr','Wątek / rozdział']);const t=await p.locator('[data-a-card=events] svg text').allTextContents();assert.ok(t.includes('Liczba wydarzeń')&&t.includes('Rozdziały'));assert.equal(await p.locator('[data-a-card=diagnosis]').count(),0);await p.locator('[data-a-settings]').click();await p.locator('.dm-settings-body [data-a-settings-list]').waitFor();assert.equal(await p.locator('[data-a-order=diagnosis]').count(),0)});
scenario('AN-B14: missing chapter target allocates current chapters live and after reopening',async p=>{await click(p,'analytics');await p.locator('[data-a-writing]').click();const goal=p.locator('[data-a-goal=words]'),chap=p.locator('[data-a-goal=chapters]'),plans=p.locator('[data-a-field=planWords]'),actual=p.locator('[data-a-ch="0"][data-a-field=words]'),pct=p.locator('[data-a-pct=words][data-a-row="0"]');assert.equal(await chap.inputValue(),'');await goal.fill('6000');assert.equal(await plans.count(),24);assert.deepEqual(await plans.evaluateAll(es=>es.map(e=>e.placeholder)),Array(24).fill('250'));await actual.fill('500');assert.equal(await pct.innerText(),'200%');await chap.fill('30');assert.equal(await plans.first().getAttribute('placeholder'),'200');assert.equal(await pct.innerText(),'250%');await chap.fill('');await plans.nth(1).fill('480');assert.equal(await plans.first().getAttribute('placeholder'),'240');await plans.nth(1).fill('');assert.equal(await pct.innerText(),'200%');await p.locator('[data-a-home]').click();assert.ok((await p.locator('[data-a-card=goals]').innerText()).includes('250'));await p.locator('[data-a-close]').click();await click(p,'analytics');await p.locator('[data-a-writing]').click();assert.equal(await chap.inputValue(),'');assert.equal(await plans.first().inputValue(),'');assert.equal(await plans.first().getAttribute('placeholder'),'250');assert.equal(await pct.innerText(),'200%')});

scenario('AN-B15: distinct summary and chapter sections, equal summary widths and left alignment',async p=>{await click(p,'analytics');await p.locator('[data-a-writing]').click();assert.equal(await p.locator('.dm-a-writing-block').count(),2);assert.equal(await p.locator('.dm-a-chno').first().innerText(),'1');assert.equal(await p.locator('.dm-a-chtitle').first().innerText(),'Rozdział 01 - INICJACJA');const widths=await p.locator('.dm-a-goals-table thead th').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().width));assert.equal(widths.length,4);assert.ok(Math.max(...widths)-Math.min(...widths)<1);assert.ok(await p.locator('.dm-a-writing table th,.dm-a-writing table td,.dm-a-writing table input,.dm-a-writing table select').evaluateAll(es=>es.every(e=>getComputedStyle(e).textAlign==='left')));await p.locator('[data-a-goal=words]').fill('6000');await p.locator('[data-a-ch="0"][data-a-field=words]').fill('500');assert.equal(await p.locator('[data-a-goal-total-pct=words]').innerText(),'8,3%');assert.equal(await p.locator('[data-a-goal-current=words]').innerText(),'500');assert.ok(!(await p.locator('body').innerText()).includes(String.fromCharCode(183)))});

scenario('AN-B16: autosave, visible editors and selector indicator',async p=>{await click(p,'analytics');await p.locator('[data-a-writing]').click();const goal=p.locator('[data-a-goal=words]'),actual=p.locator('[data-a-ch="0"][data-a-field=words]'),status=p.locator('[data-a-ch="0"][data-a-field=status]');assert.equal(await p.locator('[data-a-writing-save]').count(),0);await goal.fill('6000');await actual.fill('500');assert.ok(await actual.evaluate(e=>document.activeElement===e));assert.equal(await p.locator('[data-a-goal-total-pct=words]').innerText(),'8,3%');assert.ok(await status.evaluate(e=>{const s=getComputedStyle(e);return s.appearance==='auto'||s.backgroundImage.startsWith('url(')}),'native or explicit selector indicator');await status.selectOption('5');await actual.fill('-1');await actual.blur();assert.equal(await actual.inputValue(),'500');await p.locator('[data-a-close]').click();await click(p,'analytics');await p.locator('[data-a-writing]').click();assert.equal(await goal.inputValue(),'6000');assert.equal(await actual.inputValue(),'500');assert.equal(await status.inputValue(),'5');await actual.fill('');await p.locator('[data-a-close]').click();await click(p,'analytics');await p.locator('[data-a-writing]').click();assert.equal(await actual.inputValue(),'')});
scenario('AN-B17: color legend and distinct identifier columns',async p=>{await click(p,'analytics');const a=p.locator('[data-a-card=approval]');assert.equal(await a.locator('.dm-a-statuslegend i').count(),4);assert.ok(await a.evaluate(e=>[...e.querySelectorAll('.dm-a-statuslegend i')].every(i=>getComputedStyle(i).backgroundColor===getComputedStyle(e.querySelector('.placement-progress-bar [data-placement-status='+i.dataset.placementStatus+']')).backgroundColor)));assert.deepEqual((await p.locator('[data-a-card=activity] [role=row]').nth(1).locator('[role=cell]').allInnerTexts()).slice(0,2),['A','Dowództwo ALFA']);for(const k of ['heat','continuity']){const row=p.locator(`[data-a-card=${k}] tbody tr`).first();assert.deepEqual(await row.locator('th').allInnerTexts(),['A','Dowództwo ALFA']);assert.ok(await row.evaluate(e=>Math.abs(e.cells[0].getBoundingClientRect().width-parseFloat(getComputedStyle(e.cells[1]).left))<1))}assert.ok(!/[\u00b7\u2014]/.test(await p.locator('#dm-analytics').innerText()))});

scenario('AN-B18: full-width label statistics and category filter aligned with title',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=labels]'),select=card.locator('[data-a-label-category]');for(const [width,height] of [[1800,1000],[1211,858],[390,700]]){await p.setViewportSize({width,height});await wait(p);for(const theme of ['dark','light']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);assert.ok(await card.evaluate(e=>{const h=e.querySelector('.dm-a-label-header'),t=h.querySelector('h3').getBoundingClientRect(),s=h.querySelector('select').getBoundingClientRect(),r=h.getBoundingClientRect(),c=e.getBoundingClientRect(),grid=e.parentElement.getBoundingClientRect();return Math.abs((t.top+t.bottom)/2-(s.top+s.bottom)/2)<1&&t.right<=s.left&&Math.abs(s.right-r.right)<1&&Math.abs(c.width-grid.width)<1&&e.scrollWidth<=e.clientWidth+1}),`${width} ${theme}`)}}const opts=await select.locator('option').evaluateAll(es=>es.map(e=>e.value)),n=await card.locator('.dm-a-rank>div').count();await select.selectOption(opts[1]);assert.equal(await select.inputValue(),opts[1]);assert.ok(await card.locator('.dm-a-rank>div').count()<n);await select.selectOption('all');assert.equal(await card.locator('.dm-a-rank>div').count(),n)});

scenario('AN-B19: vertical chart title stays clear of tick labels',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=events]');for(const [width,height] of [[1800,1000],[1211,858],[390,700]]){await p.setViewportSize({width,height});await wait(p);for(const theme of ['dark','light']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);assert.ok(await card.evaluate(e=>{const s=e.querySelector('svg'),t=s.querySelector('.dm-a-y-title'),r=t.getBoundingClientRect(),b=s.getBoundingClientRect();return t.textContent==='Liczba wydarzeń'&&r.height>r.width&&r.left>=b.left&&r.top>=b.top&&r.bottom<=b.bottom&&[...s.querySelectorAll('text[text-anchor=end]')].every(x=>r.right+3<x.getBoundingClientRect().left)}))}}});
scenario('AN-B20: labels have a common full-width track and proportional fill',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=labels]'),select=card.locator('[data-a-label-category]');const categories=['all',await select.locator('option').nth(1).getAttribute('value')];for(const [width,height] of [[1800,1000],[1211,858],[390,700]]){await p.setViewportSize({width,height});await wait(p);for(const theme of ['dark','light']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);for(const category of categories){await select.selectOption(category);assert.ok(await card.evaluate(e=>{const rows=[...e.querySelectorAll('.dm-a-rank>div')],bars=rows.map(r=>r.querySelector('.dm-a-rank-track')),rects=bars.map(b=>b.getBoundingClientRect()),v=rows.map(r=>Number(r.querySelector('b').textContent)),max=Math.max(...v);return rows.length>0&&rects.every(r=>Math.abs(r.left-rects[0].left)<.5&&Math.abs(r.width-rects[0].width)<.5)&&bars.every((b,i)=>Math.abs(b.firstElementChild.getBoundingClientRect().width-rects[i].width*v[i]/max)<1&&getComputedStyle(b).backgroundColor!=='rgba(0, 0, 0, 0)')&&rows.every(r=>{const a=r.children[0].getBoundingClientRect(),b=r.children[1].getBoundingClientRect(),c=r.children[2].getBoundingClientRect();return a.right<=b.left&&b.right<=c.left})}))}}}});

scenario('UI-69-01: independent track and label intensity and icon normalization',async p=>{const colors=()=>p.evaluate(()=>['.graph-node .tile','.tag-pill','.track-head'].map(s=>getComputedStyle(document.querySelector(s)).backgroundColor));await click(p,'toolbar-menu');await click(p,'toolbar-settings');for(const theme of ['dark','light']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);const initial=await colors();await p.locator('[data-ui-setting=track-intensity]').fill('0');const tr=await colors();assert.notEqual(tr[0],initial[0]);assert.notEqual(tr[2],initial[2]);assert.equal(tr[1],initial[1]);await p.locator('[data-ui-setting=track-intensity]').fill('50');await p.locator('[data-ui-setting=label-intensity]').fill('0');const la=await colors();assert.equal(la[0],initial[0]);assert.equal(la[2],initial[2]);assert.notEqual(la[1],initial[1]);await p.locator('[data-ui-setting=label-intensity]').fill('50');assert.deepEqual(await colors(),initial);assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.toolbar-actions .btn,.dm-settings-close')].filter(e=>e.getBoundingClientRect().width>0).every(e=>{const r=e.getBoundingClientRect(),s=e.querySelector('svg').getBoundingClientRect();return r.width===(innerWidth<=620?29:34)&&r.height===(innerWidth<=620?29:34)&&s.width===18&&s.height===18})));}});
scenario('IMPORT-69-01: import enabled in demo, cancel preserves demo and confirm creates own project',async p=>{await click(p,'toolbar-menu');assert.ok(await button(p,'import').isEnabled());await importProject(p,story(),false);assert.equal(await p.locator('html').getAttribute('data-test-session'),'true');await importProject(p,story());assert.notEqual(await p.locator('html').getAttribute('data-test-session'),'true');assert.equal(await p.locator('.project-name').innerText(),'QA własny projekt');assert.equal(await p.locator('.graph-node').count(),153)});
scenario('IMPORT-69-02: dirty project offers backup and cancel; downloaded JSON contains old project',async p=>{await importProject(p,story());await p.locator('.project-name').dblclick();await p.locator('input:focus').fill('QA dirty before import');await p.keyboard.press('Enter');await wait(p);await importProject(p,story(),false);assert.equal(await p.locator('.project-name').innerText(),'QA dirty before import');await p.locator('#import-file').setInputFiles({name:'qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(story()))});await p.locator('[data-project-switch=backup]').waitFor();const downloaded=p.waitForEvent('download');await p.locator('[data-project-switch=backup]').click();const d=await downloaded,stream=await d.createReadStream(),chunks=[];for await(const chunk of stream)chunks.push(chunk);assert.equal(JSON.parse(Buffer.concat(chunks)).projectName,'QA dirty before import');assert.equal(await p.locator('.project-name').innerText(),'QA dirty before import');await p.locator('[data-project-switch=confirm]').click();await wait(p);assert.equal(await p.locator('.project-name').innerText(),'QA własny projekt')});
scenario('IMPORT-69-03: import from demo protects actual own project',async p=>{await importProject(p,story());await p.locator('.project-name').dblclick();await p.locator('input:focus').fill('QA own under demo');await p.keyboard.press('Enter');await wait(p);await click(p,'toolbar-menu');await button(p,'test-project').click();assert.equal(await p.locator('.project-switch-dialog').count(),0);await p.waitForFunction(()=>document.documentElement.dataset.testSession==='true');await p.locator('#import-file').setInputFiles({name:'qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(story()))});await p.locator('[data-project-switch=backup]').waitFor();const downloaded=p.waitForEvent('download');await p.locator('[data-project-switch=backup]').click();const d=await downloaded,stream=await d.createReadStream(),chunks=[];for await(const chunk of stream)chunks.push(chunk);assert.equal(JSON.parse(Buffer.concat(chunks)).projectName,'QA own under demo');await p.locator('[data-project-switch=confirm]').click();await wait(p);assert.notEqual(await p.locator('html').getAttribute('data-test-session'),'true');assert.equal(await p.locator('.project-name').innerText(),'QA własny projekt')});
scenario('IMPORT-69-04: imported type selects appropriate workspace',async p=>{await importProject(p,story());const grid={...story(),boardMode:'grid',projectName:'QA grid import'};for(const k of Object.keys(grid))if(k.startsWith('graph'))delete grid[k];await importProject(p,grid);assert.equal(await p.locator('.project-name').innerText(),'QA grid import');assert.equal(await p.locator('.graph-node').count(),0)});

scenario('UI-70-01: no pointer focus ring, keyboard focus preserved',async p=>{await click(p,'toolbar-menu');await click(p,'toolbar-settings');const focus=()=>p.evaluate(()=>{const s=getComputedStyle(document.activeElement);return [s.outlineStyle,s.boxShadow,document.documentElement.dataset.dmInput]});assert.deepEqual(await focus(),['none','none','pointer']);await p.keyboard.press('Tab');assert.equal((await focus())[0],'solid');assert.equal((await focus())[2],'keyboard');await p.locator('.dm-settings-header .dm-settings-close').click();await click(p,'analytics');assert.deepEqual(await focus(),['none','none','pointer']);await p.locator('[data-a-close]').click();await p.locator('#dm-analytics').waitFor({state:'detached'});assert.deepEqual(await focus(),['none','none','pointer'])});

scenario('UI-71-01: category selector matches label search geometry',async p=>{await click(p,'analytics');const styles=await p.evaluate(()=>{const props=['height','padding','fontSize','fontFamily','borderRadius','borderColor','backgroundColor','color'];return ['.dock-search-input','.dm-a-label-header select'].map(q=>{const s=getComputedStyle(document.querySelector(q));return props.map(k=>s[k])})});assert.deepEqual(styles[0],styles[1])});

scenario('UI-72-01: three-state buttons show actual step without changing size',async p=>{for(const action of ['toggle-column-compact','toggle-compact','placement-view-toggle']){const q=p.locator(`[data-action="${action}"]`);const initial=Number(await q.getAttribute('data-mode-step'));const size=await q.evaluate(e=>[e.offsetWidth,e.offsetHeight]);for(let i=0;i<4;i++){const step=(initial-1+i)%3+1;assert.equal(Number(await q.getAttribute('data-mode-step')),step);assert.equal(await q.evaluate(e=>getComputedStyle(e,'::after').content),`"${step}"`);assert.deepEqual(await q.evaluate(e=>[e.offsetWidth,e.offsetHeight]),size);if(i<3){await q.click();await wait(p)}}}});
scenario('UI-MENU-01: project menu and settings share headings, action rows and group dividers',async p=>{
 const sectionStyle=element=>element.evaluate(node=>{
  const {color,fontSize,fontWeight,lineHeight,textTransform}=getComputedStyle(node);
  return {color,fontSize,fontWeight,lineHeight,textTransform};
 });
 const sectionBand=async(element,selector)=>{
  const {color,surface,leftGap,rightGap}=await element.evaluate((node,parent)=>{
   const panel=node.closest(parent),edge=panel.getBoundingClientRect().left+panel.clientLeft;
   const heading=node.getBoundingClientRect();
   return {color:getComputedStyle(node).backgroundColor,surface:getComputedStyle(panel).backgroundColor,leftGap:heading.left-edge,rightGap:edge+panel.clientWidth-heading.right};
  },selector);
  assert.ok(Math.abs(leftGap)<=1&&Math.abs(rightGap)<=1);
  assert.notEqual(color,'rgba(0, 0, 0, 0)');
  assert.notEqual(color,surface);
  return color;
 };
 const rowHover=async row=>{
  await row.hover();
  return row.evaluate(node=>{
   const {backgroundColor,borderTopColor,minHeight,paddingInlineStart}=getComputedStyle(node);
   return {backgroundColor,borderTopColor,minHeight,paddingInlineStart};
  });
 };
 const dividerStyles=list=>list.evaluateAll(elements=>elements.map(node=>{
  const {borderBlockStartStyle,borderBlockStartColor}=getComputedStyle(node);
  const {height,width}=node.getBoundingClientRect();
  const spansGroup=width>node.parentElement.clientWidth/2;
  const betweenGroups=node.previousElementSibling.className===node.nextElementSibling.className;
  return {borderBlockStartStyle,borderBlockStartColor,height,spansGroup,betweenGroups};
 }));
 for(const width of [1200,390]){
  await p.setViewportSize({width,height:720});
  for(const theme of ['dark','light']){
   await p.evaluate(value=>{document.documentElement.dataset.theme=value},theme);
   await button(p,'toolbar-menu').click();
   const menu=p.locator('.toolbar-menu-page');
   const migrationHeading=menu.getByRole('heading',{name:'MIGRACJA'});
   const menuHeading=await sectionStyle(migrationHeading);
   const band=await sectionBand(migrationHeading,'.toolbar-menu');
   const menuRow=menu.locator('[data-action="switch-project-type"]');
   const menuText=await sectionStyle(menuRow);
   const menuHover=await rowHover(menuRow);
   const [menuDivider]=await dividerStyles(menu.getByRole('separator'));
   assert.equal(menuDivider.height,1);
   assert.equal(menuDivider.borderBlockStartStyle,'solid');
   assert.ok(menuDivider.spansGroup);
   await menu.getByRole('button',{name:'Więcej opcji'}).click();
   const body=p.locator('.dm-settings-body');
   assert.deepEqual(await sectionStyle(body.getByRole('heading',{name:'PODSUMOWANIE'})),menuHeading);
   assert.equal(await sectionBand(body.getByRole('heading',{name:'ANALITYKA'}),'.dm-settings-body'),band);
   assert.equal(await body.getByRole('heading',{name:'Komunikaty'}).evaluate(node=>getComputedStyle(node).backgroundColor),'rgba(0, 0, 0, 0)');
   const settingsRow=body.locator('[data-a-showall]');
   assert.deepEqual(await sectionStyle(settingsRow),menuText);
   assert.deepEqual(await sectionStyle(body.locator('.settings-switch').first()),menuText);
   assert.deepEqual(await rowHover(settingsRow),menuHover);
   for(const [selector,count] of [[':scope > .toolbar-menu-separator',6],['.dm-settings-subsection ~ .toolbar-menu-separator',2]]){
    const dividers=await dividerStyles(body.locator(selector));
    assert.equal(dividers.length,count);
    for(const divider of dividers)assert.deepEqual(divider,{...menuDivider,betweenGroups:true});
   }
   assert.equal(menuHeading.textTransform,'uppercase');
   assert.ok(parseFloat(menuHeading.fontSize)>parseFloat(menuText.fontSize));
   assert.ok(Number(menuHeading.fontWeight)>Number(menuText.fontWeight));
   assert.notEqual(menuHeading.color,menuText.color);
   assert.notEqual(menuHover.backgroundColor,'rgba(0, 0, 0, 0)');
   await p.locator('.dm-settings-close').click();
   if(width===1200){
    await p.locator('.graph-node').first().click({button:'right'});
    const context=p.locator('.context-menu');
    const contextHeading=await sectionStyle(context.getByRole('heading',{name:'Dodaj kolor'}));
    assert.deepEqual(contextHeading,menuHeading);
    assert.equal(await sectionBand(context.getByRole('heading',{name:'Dodaj kolor'}),'.context-menu'),band);
    assert.deepEqual(await rowHover(context.locator('[data-menu="edit"]')),menuHover);
    assert.deepEqual(await dividerStyles(context.getByRole('separator')),[menuDivider,menuDivider]);
    await p.keyboard.press('Escape');
    await button(p,'track-filter-toggle').click();
    const filter=p.locator('#thread-filter-panel');
    assert.deepEqual(await sectionStyle(filter.getByRole('heading')),menuHeading);
    assert.deepEqual(await rowHover(filter.locator('.thread-filter-item').first()),menuHover);
    assert.equal(await filter.getByRole('separator').count(),2);
    await p.keyboard.press('Escape');
   }
  }
 }
});
scenario('UI-PREVIEW-01: migration, new project, minimap and tutorial illustrations have no outer frame',async p=>{
 const frameless=async locator=>{
  assert.ok(await locator.count());
  assert.ok(await locator.evaluateAll(elements=>elements.every(element=>{
   const style=getComputedStyle(element);
   return [style.borderTopWidth,style.borderRightWidth,style.borderBottomWidth,style.borderLeftWidth].every(width=>width==='0px');
  })));
 };
 await button(p,'toolbar-menu').click();
 await button(p,'switch-project-type').click();
 const dialog=p.locator('.dm-migration-dialog');
 await dialog.waitFor();
 const figures=dialog.locator('.dm-migration-type-example');
 assert.deepEqual(await figures.evaluateAll(nodes=>nodes.map(node=>node.dataset.migrationPreview)),['graph','grid']);
 await frameless(figures);
 await frameless(figures.locator('svg'));
 assert.equal(await dialog.locator('[data-migration-preview="grid"] .dm-preview-guides path').evaluate(path=>path.getAttribute('d').includes('Z')),false);
 await dialog.locator('[data-mig-cancel]').click();
 await button(p,'toolbar-menu').click();
 await button(p,'reset').click();
 await dialog.locator('.dm-new-types').waitFor();
 await frameless(dialog.locator('.dm-new-types,.dm-new-type-option,.dm-new-type-preview'));
 await dialog.locator('[data-mig-cancel]').click();
 await button(p,'graph-nav-toggle').click();
 await frameless(p.locator('.graph-navigator:not([hidden])'));
 await button(p,'graph-nav-toggle').click();
 const [first,second]=Object.values(fixture.graphTrackOrders).filter(ids=>ids.length).map(ids=>ids[0]);
 const tile=id=>p.locator(`.graph-node[data-graph-event="${id}"]`);
 await tile(first).click();
 await button(p,'graph-connect').click();
 await tile(second).click();
 const relations=p.locator('.graph-link-popover');
 await relations.waitFor();
 assert.equal(await relations.locator('.graph-link-option.dm-menu-row').count(),3);
 await frameless(relations.locator('.graph-link-mini'));
 assert.ok(await relations.getByRole('separator').count());
 await p.keyboard.press('Escape');
 await button(p,'toolbar-menu').click();
 await button(p,'toolbar-settings').click();
 await p.locator('[data-tutorial-action="replay"]').click();
 const tutorial=p.locator('.dm-tutorial');
 await tutorial.locator('[data-tutorial-action="begin"]').click();
 const demoMenu=tutorial.locator('.dm-demo-menu');
 for(let i=0;i<12&&!(await demoMenu.isVisible());i++)await tutorial.locator('[data-tutorial-action="next"]').click();
 await demoMenu.waitFor();
 await frameless(tutorial.locator('.dm-tutorial-demo,.dm-demo-visual svg'));
 assert.equal(await demoMenu.locator('.dm-demo-menu-separator').count(),1);
 await tutorial.locator('[data-tutorial-action="close"]').click();
});
scenario('UI-COLOR-RANGE-01: the three independent sliders share the same sample palette',async p=>{
 await click(p,'toolbar-menu');await click(p,'toolbar-settings');
 const names=['placement','track','label'];
 const swatches=names.map(name=>`[data-color-preview="${name}-intensity"] span`);
 const colors=()=>p.evaluate(selectors=>{
  const canvas=document.createElement('canvas'),context=canvas.getContext('2d',{willReadFrequently:true});
  return selectors.map(selector=>[...document.querySelectorAll(selector)].map(node=>{
   context.clearRect(0,0,1,1);context.fillStyle=getComputedStyle(node).backgroundColor;context.fillRect(0,0,1,1);
   return [...context.getImageData(0,0,1,1).data].slice(0,3);
  }));
 },swatches);
 const chroma=([r,g,b])=>Math.max(r,g,b)-Math.min(r,g,b);
 const ratingPaint=()=>p.evaluate(()=>document.documentElement.style.getPropertyValue('--dm-placement-green'));
 for(const theme of ['dark','light']){
  await p.evaluate(value=>{document.documentElement.dataset.theme=value},theme);
  const baseline=await colors(),baselineRating=await ratingPaint();
  assert.deepEqual(baseline,[baseline[0],baseline[0],baseline[0]]);
  let mutedPalette,vividPalette;
  for(const [index,name] of names.entries()){
   const input=p.locator(`[data-ui-setting="${name}-intensity"]`);
   assert.deepEqual(await input.evaluate(node=>[node.min,node.max,node.step,node.value]),['0','100','10','50']);
   await input.fill('0');
   const muted=(await colors())[index];
   assert.ok(chroma(muted[0])<chroma(baseline[index][0]));
   mutedPalette??=muted;assert.deepEqual(muted,mutedPalette);
   await input.fill('100');
   const vivid=await colors();
   vividPalette??=vivid[index];assert.deepEqual(vivid[index],vividPalette);
   assert.ok(chroma(vivid[index][0])>chroma(baseline[index][0]));
   assert.deepEqual(vivid.filter((_,i)=>i!==index),baseline.filter((_,i)=>i!==index));
   assert.equal((await ratingPaint())===baselineRating,index!==0);
   await input.press('ArrowLeft');
   assert.equal(await input.inputValue(),'90');
   assert.equal(await p.locator(`[data-ui-setting-value="${name}-intensity"]`).textContent(),'90%');
   await input.fill('50');
   assert.deepEqual(await colors(),baseline);
   assert.equal(await ratingPaint(),baselineRating);
  }
 }
});
async function showMigration(p){
 await button(p,'toolbar-menu').click();await button(p,'switch-project-type').click();
 const dialog=p.locator('.dm-migration-dialog[open]');await dialog.waitFor();return dialog;
}
scenario('REAL-MIG-PREVIEW-01: ręczne osadzenie i migracja bez zapisu do pliku',async p=>{
 const project=minimal();project.graphRelations=[{type:'equal',from:'a2',to:'b2'}];
 await own(p);await importProject(p,project);
 const original=(await persisted(p,x=>x.projectName===project.projectName)).project;
 await p.locator('.project-name').dblclick();
 await p.locator('input:focus').fill('QA niezapisana zmiana przed migracją');
 await p.keyboard.press('Enter');
 await p.setViewportSize({width:770,height:500});
 const dialog=await showMigration(p);
 assert.deepEqual(await dialog.locator('[data-migration-preview]').evaluateAll(nodes=>nodes.map(node=>node.dataset.migrationPreview)),['graph','grid']);
 assert.equal(await dialog.locator('[data-migration-preview] svg:visible').count(),2);
 assert.deepEqual(await dialog.locator('footer button').allTextContents(),['Anuluj','Migruj','Zapisz i migruj']);
 assert.equal(await dialog.locator('[data-mig-summary]').textContent(),'Automatycznie przeniesiemy 2 z 4 wydarzeń. Pozostałe trzeba ustawić ręcznie (2).');
 assert.equal(await dialog.getByText('Zalecamy zapisanie projektu do pliku przed migracją.',{exact:true}).count(),1);
 assert.equal(await dialog.getByText('Projekt ma zmiany, których jeszcze nie zapisano do pliku.',{exact:true}).count(),1);
 await dialog.getByRole('button',{name:'Anuluj',exact:true}).click();
 await dialog.waitFor({state:'hidden'});
 assert.equal(await p.locator('.app.graph-mode-active').count(),1);
 await showMigration(p);
 const downloads=[];p.on('download',download=>downloads.push(download));
 await dialog.getByRole('button',{name:'Migruj',exact:true}).click();
 assert.match(await dialog.locator('[data-mig-status]').textContent(),/Zaznacz zgodę/);
 await dialog.locator('[data-mig-consent]').check();
 await dialog.getByRole('button',{name:'Migruj',exact:true}).click();
 await p.locator('.app:not(.graph-mode-active)').waitFor();
 const grid=await persisted(p,x=>x.projectName==='QA niezapisana zmiana przed migracją','grid');
 assert.deepEqual(grid.project.migrationWork.pending.sort(),['a1','b1']);
 const graph=await persisted(p,x=>x.projectName==='QA niezapisana zmiana przed migracją');
 assert.deepEqual(graph.project.events,original.events);
 assert.equal(graph.project.jsonBackupDirty,true);
 assert.equal(graph.project.lastJsonExportAt,original.lastJsonExportAt);
 assert.deepEqual(downloads,[]);
 await openOtherWorkspace(p);
 await p.locator('.graph-node').first().waitFor();
 assert.equal(await p.locator('.project-name').textContent(),'QA niezapisana zmiana przed migracją');
});
scenario('REAL-MIG-SAVE-01: kopia projektu źródłowego i bezkonfliktowa migracja',async p=>{
 const project=minimal();project.graphRelations=[{type:'before',from:'a1',to:'b1'},{type:'before',from:'b1',to:'a2'},{type:'before',from:'a2',to:'b2'}];
 await own(p);await importProject(p,project);
 await persisted(p,x=>x.projectName===project.projectName);
 const dialog=await showMigration(p);
 const summary='Automatycznie przeniesiemy 4 z 4 wydarzeń. Migracja jest bezkonfliktowa.';
 assert.equal(await dialog.locator('[data-mig-summary]').textContent(),summary);
 await dialog.locator('[data-mig-consent]').check();
 const save=dialog.getByRole('button',{name:'Zapisz i migruj',exact:true});
 await p.evaluate(()=>{window.qaCreateObjectURL=URL.createObjectURL;URL.createObjectURL=()=>{throw Error('Awaria zapisu testowego')}});
 try{
  await save.click();
  assert.equal(await dialog.locator('[data-mig-status]').textContent(),'Nie udało się zapisać projektu do pliku.');
  assert.equal(await p.locator('.app.graph-mode-active').count(),1);
 }finally{await p.evaluate(()=>{URL.createObjectURL=window.qaCreateObjectURL;delete window.qaCreateObjectURL})}
 const requested=p.waitForEvent('download');
 await save.click();
 const backup=await readProjectDownload(await requested);
 assert.equal(backup.boardMode,'graph');
 assert.equal(backup.projectName,project.projectName);
 assert.deepEqual(backup.graphRelations,project.graphRelations);
 await p.locator('.app:not(.graph-mode-active)').waitFor();
 const {project:grid}=await persisted(p,x=>x.projectName===project.projectName,'grid');
 assert.deepEqual(grid.events,backup.events);
 assert.equal(grid.migrationWork,undefined);
 assert.equal(grid.lastJsonExportAt,backup.lastJsonExportAt);
 assert.equal(grid.jsonBackupDirty,true);
 const reverse=await showMigration(p);
 assert.equal(await reverse.locator('[data-mig-summary]').textContent(),summary);
 await reverse.getByRole('button',{name:'Anuluj',exact:true}).click();
});
scenario('UI-SETTINGS-HELP-01: every setting has independent help and only pre-existing action icons',async p=>{
 await p.setViewportSize({width:390,height:700});
 await click(p,'toolbar-menu');
 await click(p,'toolbar-settings');
 const body=p.locator('.dm-settings-body');
 const checkRows=async()=>{
  const rows=await body.locator('.dm-setting').evaluateAll(elements=>elements.map(row=>{
   const help=row.querySelector('[data-settings-help]');
   const control=row.querySelector(':scope > button:not([data-settings-help]),input');
   const description=document.getElementById(help.getAttribute('aria-controls'));
   const helpIcon=help.querySelector('svg');
   const actionIcon=control.matches('button')&&!!control.querySelector('.menu-icon');
   return {
    id:description.id,
    key:help.dataset.settingsHelp,
    helpOnLeft:helpIcon.getBoundingClientRect().right<=control.closest('button,label').getBoundingClientRect().left,
    mutedHelp:getComputedStyle(helpIcon).opacity==='0.5',
    actionIcon,
    otherIcons:row.querySelectorAll('svg').length-row.querySelectorAll('[data-a-move] svg').length,
    described:control.getAttribute('aria-describedby')===description.id,
    hasText:description.textContent.trim().length>0
   };
  }));
  assert.ok(rows.length>30);
  assert.equal(new Set(rows.map(({id})=>id)).size,rows.length);
  assert.ok(rows.every(({helpOnLeft,mutedHelp,described,hasText})=>helpOnLeft&&mutedHelp&&described&&hasText));
  assert.ok(rows.every(({otherIcons,actionIcon})=>otherIcons===(actionIcon?2:1)));
  assert.deepEqual(rows.filter(({actionIcon})=>actionIcon).map(({key})=>key),['tutorial-resume','tutorial-replay','tutorial-reset','demo','new-project']);
  assert.equal(await body.locator('input,button:not([data-settings-help],[data-a-move])').count(),rows.length);
 };
 await checkRows();
 const toggle=body.getByRole('switch',{name:'Motyw ciemny',exact:true});
 const themeHelp=body.locator('[data-settings-help="theme"]');
 const sliderHelp=body.locator('[data-settings-help="placement-intensity"]');
 const themeDescription=body.locator('#dm-settings-help-theme');
 const sliderDescription=body.locator('#dm-settings-help-placement-intensity');
 const initialTheme=await toggle.isChecked();
 const slider=body.locator('[data-ui-setting="placement-intensity"]');
 const initialRatingIntensity=await slider.inputValue();
 assert.ok(await body.locator('.placement-intensity-label output').evaluateAll(outputs=>outputs.every(output=>getComputedStyle(output).whiteSpace==='nowrap')));
 await themeHelp.focus();
 const settingPositions=()=>body.locator('.dm-setting').evaluateAll(rows=>rows.map(row=>[row.offsetTop,row.offsetHeight]));
 const beforeHelp=await settingPositions();
 await themeHelp.press('Enter');
 assert.equal(await themeDescription.isVisible(),true);
 assert.equal(await themeDescription.getAttribute('role'),'tooltip');
 assert.equal(await themeDescription.evaluate(node=>getComputedStyle(node).position),'fixed');
 assert.ok(await themeDescription.evaluate(node=>{
  const tip=node.getBoundingClientRect(),anchor=node.parentElement.querySelector('[data-settings-help]').getBoundingClientRect();
  return tip.left>=0&&tip.right<=innerWidth&&(tip.left>=anchor.right||tip.top>=anchor.bottom||tip.bottom<=anchor.top);
 }));
 assert.deepEqual(await settingPositions(),beforeHelp);
 assert.equal(await themeHelp.getAttribute('aria-expanded'),'true');
 assert.equal(await toggle.isChecked(),initialTheme);
 await sliderHelp.click();
 assert.equal(await themeDescription.isVisible(),false);
 assert.match(await sliderDescription.innerText(),/ocen położenia/);
 assert.equal(await slider.inputValue(),initialRatingIntensity);
 await body.locator('[data-action="toggle-qa-identifiers"]').click();
 assert.equal(await sliderDescription.isVisible(),false);
 await sliderHelp.click();
 assert.equal(await sliderDescription.isVisible(),true);
 await p.keyboard.press('Escape');
 assert.equal(await sliderDescription.isVisible(),false);
 assert.equal(await body.isVisible(),true);
 assert.equal(await sliderHelp.evaluate(node=>document.activeElement===node),true);
 await body.locator('[data-settings-help="analytics-hide-all"]').click();
 assert.equal(await body.locator('#dm-settings-help-analytics-hide-all').isVisible(),true);
 assert.equal(await body.locator('[data-a-visible]:checked').count(),10);
 assert.equal(await p.locator('#dm-analytics').count(),0);
 await p.locator('.dm-settings-close').click();
 await p.setViewportSize({width:1200,height:800});
 await openOtherWorkspace(p);
 await click(p,'toolbar-menu');
 await click(p,'toolbar-settings');
 await p.evaluate(()=>{document.documentElement.dataset.theme='light'});
 await checkRows();
 assert.equal(await body.locator('[data-settings-help="graph-borders"]').count(),0);
});
scenario('UI-72-02: settings use flat groups and highlight one hovered row',async p=>{
 await click(p,'toolbar-menu');
 await click(p,'toolbar-settings');
 const body=p.locator('.dm-settings-body');
 const groups=body.locator('.dm-settings-section,.dm-settings-subsection');
 const rows=body.locator('button:not(:disabled),.settings-switch,.placement-intensity-setting');
 const paint=(list)=>list.evaluateAll(elements=>elements.map(element=>{
  const style=getComputedStyle(element);
  return [style.backgroundColor,style.borderTopColor];
 }));
 const transparent='rgba(0, 0, 0, 0)';
 assert.deepEqual(await body.locator('.dm-settings-section>.toolbar-menu-heading').allTextContents(),['ANALITYKA','WYGLĄD','PODSUMOWANIE','LICZNIKI STOPKI','ALERTY','SAMOUCZEK','PROJEKT I TESTY']);
 for(const theme of ['dark','light']){
  await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);
  await p.mouse.move(1,1);
  assert.ok((await paint(groups)).every(([background])=>background===transparent));
  assert.ok((await paint(rows)).every(([background,border])=>background===transparent&&border===transparent));
  for(const selector of ['[data-a-showall]','.placement-intensity-setting','.settings-switch']){
   const row=body.locator(selector).first();
   await row.hover();
   const highlighted=(await paint(rows)).filter(([background])=>background!==transparent);
   assert.equal(highlighted.length,1);
   assert.notEqual(highlighted[0][1],transparent);
   assert.ok((await paint(groups)).every(([background])=>background===transparent));
   await p.mouse.move(1,1);
  }
  assert.ok((await paint(rows)).every(([background,border])=>background===transparent&&border===transparent));
 }
});

scenario('UI-73-01: mode step touches the lower right corner',async p=>{for(const theme of ['dark','light']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);for(const action of ['toggle-column-compact','toggle-compact','placement-view-toggle']){const r=await p.locator(`[data-action="${action}"]`).evaluate(e=>{const c=getComputedStyle(e),a=getComputedStyle(e,'::after');return [parseFloat(a.right)+parseFloat(c.borderRightWidth),parseFloat(a.bottom)+parseFloat(c.borderBottomWidth),a.borderBottomRightRadius,c.borderBottomRightRadius]});assert.deepEqual(r.slice(0,2),[0,0]);assert.equal(r[2],r[3])}}});

scenario('AN-B21: compact right-aligned category selector and wider ranking bars',async p=>{await click(p,'analytics');const card=p.locator('[data-a-card=labels]');for(const [width,height] of [[1800,1000],[1211,858],[390,700]]){await p.setViewportSize({width,height});await wait(p);for(const theme of ['dark','light']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);assert.ok(await card.evaluate(e=>{const h=e.querySelector('.dm-a-label-header'),s=h.querySelector('select').getBoundingClientRect(),r=h.getBoundingClientRect(),row=e.querySelector('.dm-a-rank>div');return s.width<=240.5&&Math.abs(r.right-s.right)<1&&row.children[1].getBoundingClientRect().width>row.children[0].getBoundingClientRect().width&&e.scrollWidth<=e.clientWidth+1}))}}});

scenario('UI-79-01: summary label selection matches label library',async p=>{async function check(){const chip=p.locator('.summary-tag:visible').first();const id=await chip.getAttribute('data-summary-label');const lib=p.locator(`[data-drag-label="${id}"]`);const expected=await p.evaluate(id=>[...document.querySelectorAll('.tile[data-event]')].filter(t=>[...t.querySelectorAll('.attached-tag')].some(a=>a.dataset.attached===id)).map(t=>t.dataset.event).sort(),id);assert.ok(expected.length);const verify=async on=>{assert.deepEqual(await p.locator('.tile.label-match').evaluateAll(es=>es.map(e=>e.dataset.event).sort()),on?expected:[]);assert.ok((await p.locator(`[data-summary-label="${id}"]`).evaluateAll(es=>es.map(e=>e.getAttribute('aria-pressed')))).every(x=>x===String(on)));assert.equal(await lib.evaluate(e=>e.classList.contains('label-focus')),on)};await chip.click();await verify(true);await chip.click();await verify(false);await lib.click();await verify(true);await chip.click();await verify(false);await chip.focus();await chip.press('Space');await verify(true);await lib.click();await verify(false)}await check();await click(p,'graph-chapters');await check();await openOtherWorkspace(p);await p.locator('.chapter .tile').first().waitFor();await check()});

scenario('AN-B22: shared row separators, single percent headings and no repeated project name',async p=>{await click(p,'analytics');assert.equal(await p.locator('.dm-a-top').innerText(),'ANALITYKA');const styles=await p.locator('.dm-a-rank>div,.dm-a-balance-scroll>.dm-a-balance,.dm-a-track-total,.dm-a-track-total-head').evaluateAll(es=>es.map(e=>{const c=getComputedStyle(e);return JSON.stringify([c.borderBottomWidth,c.borderBottomColor,c.paddingTop,c.paddingBottom,c.marginTop,c.marginBottom])}));assert.ok(styles.length>30);assert.equal(new Set(styles).size,1);assert.ok(styles[0].includes('1px'));await p.locator('[data-a-writing]').click();const heads=await p.locator('.dm-a-writing table thead th').allTextContents();assert.equal(heads.filter(x=>x==='%').length,3);assert.ok(heads.every(x=>!x.toLowerCase().includes('% celu')))});

scenario('AN-B85: project summary is a regular statistics section',async p=>{await click(p,'analytics');const card=p.locator('.dm-a-cards > [data-a-overview]');assert.equal(await card.count(),1);assert.deepEqual(await card.locator('b').allTextContents(),['153','9','24']);for(const width of [1440,1024,390]){await p.setViewportSize({width,height:900});for(const theme of ['dark','light']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);assert.ok(await card.evaluate(e=>{const other=e.parentElement.querySelector('[data-a-card]');return getComputedStyle(e).backgroundColor===getComputedStyle(other).backgroundColor&&Math.abs(e.getBoundingClientRect().left-other.getBoundingClientRect().left)<1&&Math.abs(e.querySelector('h3').getBoundingClientRect().left-e.querySelector('.dm-a-overview').getBoundingClientRect().left)<1}))}}await p.locator('[data-a-writing]').click();assert.equal(await card.count(),0)});
scenario('REAL-85: demo enters without confirmation and restores own undo history',async p=>{await own(p);await importProject(p,story());await persisted(p,x=>x.projectName==='QA własny projekt');await p.locator('.project-name').dblclick();await p.locator('input:focus').fill('QA przed demonstracją');await p.keyboard.press('Enter');await click(p,'toolbar-menu');await button(p,'test-project').click();await p.waitForFunction(()=>document.documentElement.dataset.testSession==='true');assert.equal(await p.locator('.project-switch-dialog').count(),0);await persisted(p,x=>x.projectName==='QA przed demonstracją');await p.locator('.dm-demo-banner [data-action=return-project]').click();await p.waitForFunction(()=>document.querySelector('.project-name')?.textContent==='QA przed demonstracją');await p.keyboard.press('Control+z');await p.waitForFunction(()=>document.querySelector('.project-name')?.textContent==='QA własny projekt');});

// v2.2.87: durable storage regressions (actual browser storage, not mock).
const checkpointKey='drabinka-master-2-workspace-graph:checkpoint-v1';
scenario('REAL-FILE-01: standalone HTML reopens a committed project at the same file URL',async p=>{
 const fileUrl=new URL('../app/Drabinka_Master.html',import.meta.url).href;
 await p.goto(fileUrl);
 await p.locator('.graph-node').first().waitFor();
 const later=p.getByText('Nie teraz',{exact:true});
 if(await later.isVisible())await later.click();
 await own(p);await importProject(p,story());
 const saved=await persisted(p,project=>project.projectName==='QA własny projekt');
 await p.reload();
 await p.waitForFunction(()=>document.querySelector('.project-name')?.textContent==='QA własny projekt');
 assert.equal((await dbRecord(p,'graph')).checksum,saved.checksum);
});
scenario('REAL-ST-17: committed record and fallback have integrity checksums',async p=>{await own(p);await importProject(p,story());const r=await persisted(p,x=>x.projectName==='QA własny projekt');assert.match(r.checksum,/^1:\d+:[0-9a-f]{16}$/);const local=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),checkpointKey);assert.match(local.checksum,/^1:\d+:[0-9a-f]{16}$/);assert.equal(local.project.projectName,r.project.projectName);assert.equal(local.updatedAt,r.updatedAt);assert.equal(local.checksum,r.checksum)});
scenario('REAL-ST-18: missing Web Locks still mirrors committed snapshot',async(p,c)=>{await c.addInitScript(()=>Object.defineProperty(navigator,'locks',{value:undefined,configurable:true}));await p.reload();await p.locator('.graph-node').first().waitFor();if(await p.getByText('Nie teraz',{exact:true}).isVisible())await p.getByText('Nie teraz',{exact:true}).click();await own(p);await importProject(p,story());const r=await persisted(p,x=>x.projectName==='QA własny projekt');await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)||'null')?.project?.projectName==='QA własny projekt',checkpointKey);const local=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),checkpointKey);assert.equal(local.checksum,r.checksum);assert.deepEqual(contents(local.project),contents(r.project))});
scenario('REAL-ST-19: read-only elapsed time does not promote fallback revision',async(p,c)=>{await own(p);await importProject(p,story());await persisted(p,x=>x.projectName==='QA własny projekt');await c.addInitScript(()=>Object.defineProperty(window,'indexedDB',{value:undefined}));await p.reload();await p.locator('.graph-node').first().waitFor();const prior=await p.evaluate(k=>localStorage.getItem(k),checkpointKey);assert.ok(prior);await p.waitForTimeout(6500);assert.equal(await p.evaluate(k=>localStorage.getItem(k),checkpointKey),prior);const timer=await p.evaluate(k=>JSON.parse(localStorage.getItem(k.replace(':checkpoint-v1',':timer-v1'))||'null'),checkpointKey);assert.ok(timer?.totalTimeMs>=5000)});

scenario('UI-09b: sanitizer rejects SVG foreignObject and MathML subtrees but keeps HTML text',async p=>{const {readFile}=await import('node:fs/promises');const source=await readFile(new URL('../generated/notes.mjs',import.meta.url),'utf8');const clean=await p.evaluate(src=>Function(src.replace(/export \{[^}]+\};/,'')+';return sanitizeNoteHtml')()('<div>przed<svg><foreignObject><p>ukryte</p></foreignObject></svg><math><mtext>ukryte</mtext></math><span>tekst</span><em>po</em></div>'),source);assert.equal(clean,'<div>przedtekst<em>po</em></div>')});
scenario('UI-05b: graph label visibility round trip preserves solved geometry',async p=>{assertGeometry(await geometry(p));await click(p,'toggle-tile-labels');assertGeometry(await geometry(p));await click(p,'toggle-tile-labels');assertGeometry(await geometry(p))});

// Real shared origin: no storage/notification/focus doubles. A hidden page is read without bringing it forward.
scenario('REAL-MT-01: shared project updates an inactive tab and open analytics',async(p,c)=>{
 await p.bringToFront();await own(p);await importProject(p,story());await persisted(p,x=>x.projectName==='QA własny projekt');
 const q=await c.newPage(),errors=[],sessions=[];q.on('pageerror',e=>errors.push(String(e)));q.setDefaultTimeout(8000);
 try{
  // Playwright enables Chromium focus emulation per page. Restore native tab focus.
  for(const page of [p,q]){
   const session=await c.newCDPSession(page);
   sessions.push(session);
   await session.send('Emulation.setFocusEmulationEnabled',{enabled:false});
  }
  await q.goto(url+'/');await q.bringToFront();await q.waitForFunction(()=>document.querySelector('.project-name')?.textContent==='QA własny projekt');
  await q.waitForFunction(()=>document.hasFocus()&&!document.hidden);await click(q,'analytics');await q.locator('#dm-analytics[open]').waitFor();
  await p.bringToFront();await p.waitForFunction(()=>document.hasFocus()&&!document.hidden);
  await q.waitForFunction(()=>!document.hasFocus()||document.hidden,undefined,{polling:100});
  await p.waitForFunction(()=>!document.getElementById('plot-app').inert);
  await p.locator('.project-name').dblclick();await p.locator('input:focus').fill('QA WSPÓLNA REWIZJA');await p.keyboard.press('Enter');const record=await persisted(p,x=>x.projectName==='QA WSPÓLNA REWIZJA');
  await q.waitForFunction(()=>document.querySelector('.project-name')?.textContent==='QA WSPÓLNA REWIZJA',undefined,{polling:100});
  assert.equal(await q.locator('#dm-analytics[open]').count(),1);assert.ok(await q.evaluate(()=>!document.hasFocus()||document.hidden));
  assert.equal((await dbRecord(p,'graph')).updatedAt,record.updatedAt);assert.deepEqual(errors,[]);
 }finally{
  for(const session of sessions)await session.detach();
  await q.close();
 }
});
