"""Targeted runtime regression: floating panels, SVG demo, row/column geometry.
Storage double + explicit hook for corner tests and fixture modes. No persistence claim.
Optional baseline argument is the standalone HTML from the previous release.
Use --frame-only for the rail, summary and migration regression suite.
"""
from pathlib import Path
from datetime import datetime,timezone
from playwright.sync_api import sync_playwright
import hashlib,json,sys,math,os,shutil
root=Path(__file__).resolve().parents[1];out=root/'reports/current';out.mkdir(parents=True,exist_ok=True)
mock=(root/'fixtures/storage-mock.js').read_text(encoding='utf-8')
html_bytes=(root/'app/Drabinka_Master.html').read_bytes()
html=html_bytes.decode('utf-8')
frame_only="--frame-only" in sys.argv[1:]
base=Path(sys.argv[1]).read_text() if len(sys.argv)>1 and not frame_only and not sys.argv[1].startswith("--") else None
rows=[];errors=[]
def launch(pw):
 return pw.chromium.launch(executable_path=os.environ.get("QA_CHROMIUM_PATH") or shutil.which("chromium"),args=["--no-sandbox","--disable-dev-shm-usage"])
def log(name,data=None):
 rows.append(dict(name=name,data=data));print('PASS',name,data if data is not None else '',flush=True)
def stage0_evidence(name,h,storage='mock'):
 result={'date':datetime.now(timezone.utc).isoformat(),'command':['python','scripts/browser-contracts.py',*sys.argv[1:]],
         'htmlSha256':hashlib.sha256(h.encode('utf-8')).hexdigest(),'browser':browser_version,
         'storage':storage,'checks':rows,'pageerrors':errors}
 (out/(name+'.json')).write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
def instrument(h,new):
 h=h.replace('function openMigrationDialog(kind=', '''window.qaState=()=>structuredClone(__dmImports['06-core-state'].state);window.qaMode=(orientation,column,compact)=>{const p=__dmImports['06-core-state'].state;p.orientation=orientation;const prefs=__dmImports['10-validation-storage'],h=document.documentElement;h.dataset.columnMode=String(column);h.dataset.graphColumnsCompact=String(column!==0);prefs.compactView=compact;render({instantStructure:true});};window.qaHideTarget=(id,collapseOnly=false)=>{const loc=locateEvent(id),v=__dmImports['06-core-state'],f=__dmImports['10-validation-storage'];if(!collapseOnly)f.trackFilterActive=new Set([v.state.tracks.find(t=>t.id!==loc.t.id).id]);if(v.state.boardMode==='grid')v.collapsedChapters.add(loc.c.id);render({instantStructure:true});};window.qaPlainGrid=()=>{const p=__dmImports['06-core-state'].state;delete p.migrationWork;p.schemaVersion=3;render({instantStructure:true})};window.qaMenu=(x,y)=>{const id=Object.keys(__dmImports['06-core-state'].state.events)[0];openMenu({clientX:x,clientY:y},'event',id);};window.qaClearMenu=clearMenu;function openMigrationDialog(kind=''',1)
 h=h.replace('function graphSyncChapterInspector(', "window.qaGraphSummaryScope=z=>{const section=(z%2?graphChapterSectionData:graphGapSectionData).find(s=>z%2?s.id===__dmImports['06-core-state'].state.graphChapters[(z-1)/2]?.id:s.z===z);return section?.ids||[]};function graphSyncChapterInspector(",1)
 h=h.replace('function pdfChapterTagGroups(ch){', "window.qaPdfGroups=()=>__dmImports['06-core-state'].state.chapters.map(ch=>pdfChapterTagGroups(ch).map(g=>({id:g.cat.id,labels:g.labels.map(l=>l.id)})));window.qaPdfExport=exportDocumentPdf;function pdfChapterTagGroups(ch){",1)
 if new:
  h=h.replace('function openMigrationDialog(kind=', "window.qaAppearance=(w,f,compact)=>{const u=__dmImports['06-core-state'];u.panelLayout.trackWidthScale=w;u.panelLayout.textScale=f;u.applyAppearanceSettings();qaMode(qaState().orientation,0,compact)};window.qaPdfText={layout:pdfTextLayout,paint:pdfPaintText,notes:buildPdfNotesScene};function openMigrationDialog(kind=",1)
  h=h.replace('// DM_DESIGN_TOKEN_LENGTH_END','window.qaTokens={length:dmCssLength,number:dmCssNumber,time:dmCssTime,text:dmCssText,snapshot:dmWithCssSnapshot};\n// DM_DESIGN_TOKEN_LENGTH_END',1)
  h=h.replace('function graphNavigatorSync(){','window.qaNavSync=graphNavigatorSync;function graphNavigatorSync(){',1)
  h=h.replace('function graphRestoreViewport(){','window.qaCamera={pin:graphPinViewport,restore:graphRestoreViewport};function graphRestoreViewport(){',1)
  h=h.replace('function syncGridRailPositions(){','window.qaRailSync=syncGridRailPositions;function syncGridRailPositions(){',1)
  h=h.replace('function navigatorScrollOffset(', "window.qaNavState=()=>{const v=__dmImports['06-core-state'];return {root:v.graphNavigatorRootId,viewed:v.graphNavigatorViewedId,arrival:v.graphNavigatorArrivalId,selected:v.selected,graphSelection:[...__dmImports['10-validation-storage'].boardSelection]}};function navigatorScrollOffset(",1)
  h=h.replace('function tutorialDemoSvg(scene){','window.qaDemo=tutorialDemoSvg;function tutorialDemoSvg(scene){',1)
  h=h.replace('function graphOpenLinkChooser(clientX,clientY){', '''window.qaLink=(x,y,longTitle)=>{const p=__dmImports['06-core-state'].state;const ids=p.tracks.map(t=>p.graphTrackOrders[t.id]?.[0]).filter(Boolean);if(longTitle)p.events[ids[0]].title=longTitle;__dmImports['10-validation-storage'].boardSelection.splice(0,Infinity,...ids.slice(0,2));return graphOpenLinkChooser(x,y)};window.qaLinkClose=graphCancelLinking;function graphOpenLinkChooser(clientX,clientY){''',1)
  h=h.replace("function toast(s,kind='warnings'){", "window.qaToast=toast;function toast(s,kind='warnings'){",1)
  h=h.replace('// Input modality is tracked', 'window.qaFit=dmFitRect;\n// Input modality is tracked',1)
  h=h.replace('function graphWirePlan(position,fade=1,oldRelationKeys=null){', 'window.qaWire={graphWirePath,graphWireGeometry,graphAnimateVisibleWires,graphWirePlan,dmInterpolatePositions,dmMakeVisualOnly,dmAnimateRemoval};function graphWirePlan(position,fade=1,oldRelationKeys=null){',1)
 return h
def setup(b,h,new=True):
 p=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');p.set_default_timeout(6000);p.on('pageerror',lambda e:errors.append(str(e)))
 p.evaluate('()=>Object.defineProperty(document,"hasFocus",{value:()=>true})');p.evaluate(mock,['lock',[],[]]);p.set_content(instrument(h,new),wait_until='domcontentloaded');p.locator('.project-name').wait_for();p.wait_for_timeout(220)
 if p.get_by_text('Nie teraz',exact=True).is_visible():p.get_by_text('Nie teraz',exact=True).click()
 return p
def click(p,a):p.locator(f'[data-action="{a}"]').first.click()
def box(p,sel):return p.locator(sel).first.evaluate('n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}}')
def fit(p,sel,margin=8):
 r=box(p,sel);v=p.viewport_size
 assert r['x']>=margin-1 and r['y']>=margin-1 and r['right']<=v['width']-margin+1 and r['bottom']<=v['height']-margin+1,(sel,v,r)
 return r
def migration(p):
 p.evaluate('qaMode("vertical",0,false)');click(p,'toolbar-menu');click(p,'switch-project-type');d=p.locator('.dm-migration-dialog[open]');d.wait_for()
 if d.locator('[data-mig-consent]').count():d.locator('[data-mig-consent]').check()
 d.locator('[data-mig-commit]').click();p.wait_for_function('()=>qaState().boardMode==="grid"');p.wait_for_timeout(180)
def board(p):
 return p.evaluate('''()=>{const nodes=[...document.querySelectorAll('.tile[data-event]')];const ts=nodes.map(n=>{const r=n.getBoundingClientRect();return {id:n.dataset.event,x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}}).sort((a,b)=>a.id.localeCompare(b.id));let overlap=0;for(let i=0;i<ts.length;i++)for(let j=0;j<i;j++)if(Math.min(ts[i].right,ts[j].right)-Math.max(ts[i].x,ts[j].x)>1&&Math.min(ts[i].bottom,ts[j].bottom)-Math.max(ts[i].y,ts[j].y)>1)overlap++;const cols=[...document.querySelectorAll('.flip-cells')].filter(n=>n.getBoundingClientRect().width>0&&n.getBoundingClientRect().height>0).flatMap(n=>{const widths=getComputedStyle(n).gridTemplateColumns.split(' ').map(parseFloat);return [...n.children].map((c,i)=>({actual:c.getBoundingClientRect().width,expected:widths[i]}));});return {ts,overlap,cols,model:Object.keys(qaState().events).sort()}}''')
def frame(p,rail_expected):
 return p.evaluate('''railExpected=>{
 const shell=document.querySelector('.upper-shell'),head=shell.querySelector('.panel-cap.right'),foot=shell.querySelector('.h-rail-grid>.spare:last-child'),sc=shell.querySelector('.upper-scroll');
 const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
 const css=e=>{const s=getComputedStyle(e),paint=e.matches(".dm-chapter-rail")?getComputedStyle(e,"::after"):s;return {border:s.borderLeftWidth,color:s.borderLeftColor,shadow:paint.boxShadow,display:s.display}};
 const h=rect(head),f=rect(foot),summary=[...sc.querySelectorAll(':scope > .chapter > .chapter-right')].map(e=>({r:rect(e),row:rect(e.parentNode),style:css(e),middle:rect(e.parentNode.querySelector('.chapter-middle'))}));
 const rails=[...shell.querySelectorAll('.dm-chapter-rail')].map(e=>({r:rect(e),row:rect(e.parentNode),style:css(e),part:['head','body','footer'].find(part=>e.classList.contains('dm-chapter-rail-'+part))}));
 const hc=css(head),fc=css(foot),pseudo=getComputedStyle(shell,'::before');
 return {h,f,hc,fc,summary,rails,overlay:pseudo.content,railExpected,controls:rect(shell.querySelector('.board-controls')),clip:rect(shell.querySelector('.head-clip'))};
 }''',rail_expected)

def check_frame(p,rail_expected,tag):
 r=frame(p,rail_expected);h=r['h'];tol=1.1
 assert r['overlay'] in ('none','normal'),(tag,r['overlay'])
 assert r['hc']['border']=='2px' and r['fc']['border']=='2px',(tag,r['hc'],r['fc'])
 assert abs(h['left']-r['f']['left'])<=tol,(tag,h,r['f'])
 assert r['clip']['right']<=h['left']+tol,(tag,r['clip'],h)
 assert r['controls']['right']<=h['left']+tol,(tag,r['controls'],h)
 for e in r['summary']:
  assert e['r']['width']>0 and e['r']['height']>0,(tag,e)
  assert e['style']['border']=='2px' and e['style']['color']==r['hc']['color'],(tag,e,r['hc'])
  assert abs(e['r']['left']-h['left'])<=tol,(tag,e,h)
  assert abs(e['r']['top']-e['row']['top'])<=tol and abs(e['r']['bottom']-e['row']['bottom'])<=tol,(tag,e)
  if e['middle']['width']>0:assert abs(e['middle']['right']-e['r']['left'])<=tol,(tag,e)
 if rail_expected:
  assert len(r['rails'])>=3,(tag,r['rails'])
  assert [e['part'] for e in r['rails']]==['head']+['body']*(len(r['rails'])-2)+['footer'],(tag,r['rails'])
  base=r['rails'][0]['r']
  for e in r['rails']:
   assert e['r']['height']>0 and e['r']['width']>0,(tag,e)
   assert abs(e['r']['left']-base['left'])<=tol and abs(e['r']['right']-base['right'])<=tol,(tag,e,base)
   assert e['style']['shadow'].count('inset')==2 and e['style']['shadow'].count(r['hc']['color'])==2,(tag,e,r['hc'])
 else:assert not r['rails'],(tag,r['rails'])
 log('frame '+tag,{'sections':len(r['summary']),'rails':len(r['rails']),'x':h['left']})
 return r

def check_gold(p,tag):
 p.locator('.dm-mig-range').first.wait_for(state='attached')
 ghost=p.locator('.tile.dm-mig-ghost').first;ghost.scroll_into_view_if_needed();ghost.click();p.wait_for_timeout(100)
 result=p.evaluate('''()=>{
 const r=document.querySelector('.dm-mig-range'),active=document.querySelector('.dm-mig-range-active'),allowed=document.querySelector('[data-mig-allowed]'),picked=document.querySelector('.dm-mig-picked');
 const get=(e,pseudo)=>getComputedStyle(e,pseudo);const probe=document.createElement('i');probe.style.color='var(--dm-ui-warning-edge)';probe.style.background='var(--dm-ui-warning-fill)';document.querySelector('.app').append(probe);const expected=get(probe).color,fill=get(probe).backgroundColor;probe.remove();
 return {expected,fill,range:get(r,'::after').borderTopColor,background:get(r).backgroundColor,active:active&&get(active,'::after').borderTopColor,allowed:allowed&&get(allowed).outlineColor,picked:picked&&get(picked).outlineColor,pickedStyle:picked&&get(picked).outlineStyle,allowedCount:document.querySelectorAll('[data-mig-allowed]').length};}''')
 assert all(result[k]==result['expected'] for k in ['range','active','allowed','picked']) and result['background']==result['fill'] and result['allowedCount']>0 and result['pickedStyle']=='solid',(tag,result)
 log('gold '+tag,result)

def graph_rail_pixels(b,h):
 # Check the *painted* edges under the chapter/gap selection, not just the rail CSSOM.
 from PIL import Image
 from io import BytesIO
 p=setup(b,h)
 for theme in ('dark','light'):
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
  for z in (1,2,1):
   band=p.locator(f'.graph-chapter-band[data-graph-zone="{z}"]');band.scroll_into_view_if_needed()
   if z%2==0:
    p.locator(f'[data-action="graph-insert-chapter"][data-chapter-after="{z//2-1}"]').first.click(button='right')
   else:
    r=band.bounding_box();rail=p.locator('.graph-chapter-rail').bounding_box();v=p.locator('.upper-scroll').bounding_box()
    p.mouse.click(rail['x']+rail['width']/2,(max(r['y'],v['y'])+min(r['y']+r['height'],v['y']+v['height']))/2)
   p.mouse.move(600,60);p.wait_for_timeout(100)
   info=p.evaluate("""()=>{const rail=document.querySelector('.graph-chapter-rail'),mark=rail.querySelector('.graph-rail-inspector-mark'),clip=document.querySelector('.upper-scroll'),style=getComputedStyle(rail),probe=document.createElement('i');probe.style.color='var(--dm-board-frame-color)';rail.append(probe);const color=getComputedStyle(probe).color;probe.remove();const panel=[...document.querySelectorAll('.graph-chapter-inspector-right')].find(e=>Math.abs(e.getBoundingClientRect().top-mark.getBoundingClientRect().top)<1);return {rail:rail.getBoundingClientRect().toJSON(),mark:mark.getBoundingClientRect().toJSON(),clip:clip.getBoundingClientRect().toJSON(),color,width:parseFloat(style.getPropertyValue('--dm-border-width-thin'))*2,hidden:mark.hidden,context:panel&&(panel.dataset.summaryZone??(panel.classList.contains('dm-section-gap')?'gap':'chapter'))}}""")
   assert not info['hidden'] and info['context']==('chapter' if z%2 else 'gap'),info
   import re
   color=tuple(round(float(x)*255) for x in info['color'].removeprefix('color(srgb ').removesuffix(')').split()[:3]) if info['color'].startswith('color(srgb ') else tuple(map(int,re.findall(r'\d+',info['color'])[:3]));rail,mark,clip=(info[k] for k in ('rail','mark','clip'))
   img=Image.open(BytesIO(p.screenshot(animations='disabled'))).convert('RGB')
   top=math.ceil(max(mark['top'],clip['top'])+2);bottom=math.floor(min(mark['bottom'],clip['bottom'])-2)
   assert bottom>top,(theme,z,info)
   xs=[math.floor(rail['left']+info['width']/2),math.floor(rail['right']-info['width']/2)]
   bad=[(x,y,img.getpixel((x,y))) for x in xs for y in range(top,bottom) if max(abs(a-b) for a,b in zip(img.getpixel((x,y)),color))>3]
   assert not bad,(theme,z,len(bad),bad[:8],color,info)
   log('graph rail painted edges '+theme+' zone '+str(z),{'pixels':2*(bottom-top)})
 p.close();assert not errors,errors

def run_frame_regression(b):
 p=setup(b,html)
 for theme in ['dark','light']:
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme);p.wait_for_timeout(100);check_frame(p,True,'graph '+theme)
 migration(p)
 for theme in ['dark','light']:
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme);p.wait_for_timeout(100);check_frame(p,True,'migration '+theme);check_gold(p,theme)
 # Real header collapse and resize using the right panel handle.
 p.evaluate("document.documentElement.dataset.theme='dark'");p.locator('[data-panel-header=right]').click();p.wait_for_timeout(100);check_frame(p,True,'right collapsed');p.locator('[data-panel-header=right]').click();p.wait_for_timeout(100)
 r=box(p,'.panel-resizer-right');p.mouse.move(r['x']+r['w']/2,r['y']+100);p.mouse.down();p.mouse.move(r['x']-65,r['y']+100,steps=8);p.mouse.up();p.wait_for_timeout(150);check_frame(p,True,'right resized')
 p.locator('.grid-chapter-zone:not(.migration-gap) [data-collapse]').first.click();p.wait_for_timeout(150);check_frame(p,True,'chapter collapsed');p.locator('.grid-chapter-zone:not(.migration-gap) [data-collapse]').first.click();p.wait_for_timeout(150)
 for width in [900,640,1440]:
  p.set_viewport_size({'width':width,'height':900});p.wait_for_timeout(150);check_frame(p,True,f'migration width {width}')
 # Hover both boundary actions on the actual grid; collapsed gaps keep their one action.
 for selector in ['.grid-chapter-zone:not(.migration-gap) .grid-rail-add','.grid-chapter-zone.migration-gap-empty:not(.dm-gap-expanded) .grid-empty-gap-plus']:
  plus=p.locator(selector).first;plus.scroll_into_view_if_needed();plus.hover();p.wait_for_timeout(80)
  sec=plus.locator('xpath=ancestor::section[1]');preview=sec.locator(':scope > .dm-insertion-preview:not([hidden])');preview.wait_for();pr=preview.bounding_box();cr=sec.bounding_box();assert abs(pr['x']-cr['x'])<=1 and abs(pr['width']-cr['width'])<=1,(selector,pr,cr)
  log('full-width insertion hover '+selector);p.mouse.move(500,100)
  if 'grid-empty-gap-plus' in selector:
   plus.click();p.locator('.context-menu').wait_for();log('collapsed gap menu');p.evaluate('qaClearMenu()')
 p.evaluate('qaMode("horizontal",0,false)');p.wait_for_timeout(150);check_frame(p,False,'horizontal migration')
 p.evaluate('qaMode("vertical",0,true)');p.wait_for_timeout(150);check_frame(p,False,'compact migration')
 p.evaluate('qaMode("vertical",0,false)');p.evaluate('qaPlainGrid()');p.wait_for_timeout(150);check_frame(p,True,'plain grid');assert not p.locator('.dm-mig-range').count()
 p.close()
 assert not errors,errors

def migration_visibility(b,h):
 # Real pixels, not just CSSOM or bounding boxes. Hiding only decorative
 # ranges must not alter pixels inside an opaque unplaced tile.
 from io import BytesIO
 from PIL import Image,ImageChops,ImageFilter
 p=setup(b,h);migration(p);p.mouse.move(5,5)
 def rects():
  return p.evaluate('''()=>{const sc=document.querySelector('.upper-scroll').getBoundingClientRect();return [...document.querySelectorAll('.tile.dm-mig-ghost[data-event]')].map(n=>{const r=n.getBoundingClientRect(),m=n.closest('.chapter-middle').getBoundingClientRect();return {id:n.dataset.event,box:[r.left,r.top,r.right,r.bottom],clip:[Math.max(m.left,sc.left),Math.max(m.top,sc.top),Math.min(m.right,sc.right),Math.min(m.bottom,sc.bottom)]}})}''')
 def capture():return Image.open(BytesIO(p.screenshot(animations='disabled'))).convert('RGB')
 def sample(remaining):
  cards=rects();visible=[]
  for t in cards:
   if t['id'] not in remaining:continue
   x,y,r,b=t['box'];l,u,rr,bb=t['clip'];area=(math.ceil(max(x+5,l+3,0)),math.ceil(max(y+5,u+3,0)),math.floor(min(r-5,rr-3,p.viewport_size['width'])),math.floor(min(b-5,bb-3,p.viewport_size['height'])))
   if area[2]-area[0]>=24 and area[3]-area[1]>=16:visible.append((t['id'],area))
  assert visible,'No visible unplaced tiles in current sample'
  normal=capture();p.evaluate("document.querySelectorAll('.dm-mig-range').forEach(n=>n.style.visibility='hidden')");without=capture();p.evaluate("document.querySelectorAll('.dm-mig-range').forEach(n=>n.style.removeProperty('visibility'))")
  diff=ImageChops.difference(normal,without)
  # Test solid tile pixels, excluding glyph antialiasing: rasterization of
  # text can vary between composited frames even when the tile is unchanged.
  significant=diff.point(lambda v: 255 if v>12 else 0)
  p.evaluate("document.querySelectorAll('.dm-mig-range').forEach(n=>n.style.pointerEvents='auto')")
  try:
   for id,area in visible:
    ref=without.crop(area);dominant=max(ref.getcolors(ref.width*ref.height))[1]
    flat=ImageChops.difference(ref,Image.new('RGB',ref.size,dominant)).convert('L').point(lambda v:255 if v==0 else 0).filter(ImageFilter.MinFilter(5))
    solid=flat.histogram()[255];assert solid>=max(10,ref.width*ref.height//20),('no solid tile pixels',id,solid)
    delta=diff.crop(area);r,g,b=delta.split();m=ImageChops.lighter(ImageChops.lighter(r,g),b)
    changed=ImageChops.multiply(m.point(lambda v:255 if v>2 else 0),flat).histogram()[255]
    assert changed==0,('gold layer covers solid tile pixels',id,changed,solid)
    # A small number of glyph-edge changes are acceptable, but never a tint
    # over a substantial part of the text or surface.
    changed_all=m.point(lambda v:255 if v>12 else 0).histogram()[255]
    assert changed_all<=max(10,ref.width*ref.height//100),('tile appearance changed',id,changed_all,ref.width*ref.height)
    hit=p.evaluate('''a=>document.elementFromPoint((a[0]+a[2])/2,(a[1]+a[3])/2)?.closest('.tile[data-event]')?.dataset.event''',area)
    assert hit==id,('tile is covered',id,hit,area)
    remaining.remove(id)
  finally:p.evaluate("document.querySelectorAll('.dm-mig-range').forEach(n=>n.style.removeProperty('pointer-events'))")
  sc=p.locator('.upper-scroll').bounding_box();return significant.crop((0,math.ceil(sc['y']),p.viewport_size['width'],math.floor(sc['y']+sc['height']))).getbbox() is not None,len(visible)
 for orientation,column,compact in [('vertical',0,False),('vertical',2,True),('horizontal',0,False)]:
  for theme in ['dark','light']:
   p.evaluate('a=>qaMode(...a)',[orientation,column,compact]);p.evaluate('t=>document.documentElement.dataset.theme=t',theme);p.wait_for_timeout(150)
   p.evaluate("()=>{const s=document.querySelector('.upper-scroll'),r=document.querySelector('.h-rail');s.scrollTop=0;r.scrollLeft=0}");p.wait_for_timeout(100)
   pending=set(p.evaluate('qaState().migrationWork.pending'));assert {t['id'] for t in rects()}==pending
   # Tiles use state colors only; do not remove user-authored words from their text.
   cards=p.evaluate("""()=>{const events=qaState().events;return [...document.querySelectorAll('.tile.dm-mig-ghost[data-event]')].map(n=>({id:n.dataset.event,note:!!n.querySelector('.dm-mig-tile-note'),text:n.innerText,content:n.querySelector('.tile-text')?.innerText||'',extra:[...n.children].filter(c=>c.matches('small')).map(c=>c.innerText)}))}""")
   assert all(not c['note'] and not any(t.strip().lower() in ('nieosadzone','nieosadzone · równoległe','równoległe') for t in c['extra']) for c in cards),('redundant migration status',cards[:3])
   remaining=pending.copy();samples=0;gold_visible=False
   while remaining:
    target=next(t for t in rects() if t['id'] in remaining);p.evaluate('''id=>{const t=[...document.querySelectorAll('.tile.dm-mig-ghost')].find(n=>n.dataset.event===id),m=t.closest('.chapter-middle'),r=t.getBoundingClientRect(),q=m.getBoundingClientRect(),s=document.querySelector('.upper-scroll'),h=document.querySelector('.h-rail'),v=s.getBoundingClientRect();h.scrollLeft+=(r.left+r.width/2-q.left-q.width/2)/(t.currentCSSZoom||1);s.scrollTop+=(r.top+r.height/2-v.top-v.height/2)/(s.currentCSSZoom||1)}''',target['id']);p.wait_for_timeout(90)
    gold,count=sample(remaining);gold_visible|=gold;samples+=1
    assert samples<=len(pending),(orientation,theme,len(remaining))
   assert gold_visible,'Gold ranges were not visible'
   log('migration painted tiles',[orientation,column,compact,theme,len(pending),samples])
 # Real selection and placement, not an injected state mutation.
 p.evaluate('qaMode("vertical",0,false)');p.evaluate("()=>{document.querySelector('.upper-scroll').scrollTop=0;document.querySelector('.h-rail').scrollLeft=0}");p.wait_for_timeout(100)
 ghost=p.locator('.tile.dm-mig-ghost').first;ghost.click();p.wait_for_timeout(80);assert p.locator('.dm-mig-picked').count()>0
 pending=p.evaluate('qaState().migrationWork.pending.length');sample(set(p.locator('.dm-mig-picked').evaluate_all('ns=>ns.map(n=>n.dataset.event)')))
 target=p.locator('[data-mig-allowed]:not(:has(.tile))').first;target.click();p.wait_for_timeout(150)
 assert p.evaluate('qaState().migrationWork.pending.length')<pending
 log('migration actual selection and placement',[pending,p.evaluate('qaState().migrationWork.pending.length')]);p.close();assert not errors,errors

def summary_surface(b,h):
 # Read the actual painted surface; do not rely on presence in the DOM alone.
 from PIL import Image
 from io import BytesIO
 def rgb(s):
  import re
  v=[float(x) for x in re.findall(r'\d+(?:\.\d+)?',s)]
  return tuple(v[:3] if s.startswith('rgb') else [x*255 for x in v[:3]])
 def contrast(a,b):
  def lum(c):return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for w,x in zip((.2126,.7152,.0722),c) for v in [x/255])
  l1,l2=sorted((lum(rgb(a)),lum(rgb(b))))
  return (l2+.05)/(l1+.05)
 def painted(p,entries):
  img=Image.open(BytesIO(p.screenshot(animations='disabled'))).convert('RGB')
  visible=0
  for item in entries:
   r=item['rect'];sc=item['clip'];x0=math.ceil(r['left']+4);x1=math.floor(r['right']-16);y0=math.ceil(max(r['top']+2,sc['top']+2));y1=math.floor(min(r['bottom']-2,sc['bottom']-2))
   if x1<=x0 or y1<=y0:continue
   area=img.crop((x0,y0,x1,y1));expected=rgb(item['bg']);matching=sum(n for n,c in area.getcolors(area.width*area.height) if all(abs(a-b)<=1 for a,b in zip(c,expected)))
   assert matching>=max(1,area.width*area.height*.25),('wrong painted summary background',item,matching,area.size)
   visible+=1
  assert visible>0
  return visible
 def counts(p,z=None):
  results=p.evaluate('''z=>{
   const state=qaState(),trackByEvent=new Map(),labels=new Map(state.categories.flatMap(c=>c.labels.map(l=>[l.id,l.name])));
   for(const c of state.chapters)for(const r of c.rows)for(const [t,ids] of Object.entries(r.cells))for(const id of ids)trackByEvent.set(id,t);
   const targets=z===null?[...document.querySelectorAll('.grid-chapter-zone')].map(n=>({panel:n.querySelector('.chapter-right'),ids:state.chapters.find(c=>c.id===n.dataset.chapter).rows.flatMap(r=>Object.values(r.cells).flat()).filter(id=>state.events[id]),gap:n.classList.contains('migration-gap')})):[{panel:document.querySelector(`.graph-chapter-inspector-right[data-graph-side-zone="${z}"]`),ids:qaGraphSummaryScope(z),gap:z%2===0}];
   return targets.map(({panel,ids,gap})=>{
    const unique=[...new Set(ids)],cnt=new Map(),tags=new Map();let green=0;
    for(const id of unique){const ev=state.events[id],t=trackByEvent.get(id);cnt.set(t,(cnt.get(t)||0)+1);if(ev.placementStatus==='green')green++;for(const label of ev.labels||[])tags.set(label,(tags.get(label)||0)+1)}
    const progress=panel.querySelector('[data-placement-summary-ids]');
    const actual={ids:progress?JSON.parse(progress.dataset.placementSummaryIds).sort():[],tracks:[...panel.querySelectorAll('.stat')].map(n=>[n.querySelector('span').textContent,Number(n.querySelector('strong').textContent)]),tags:[...panel.querySelectorAll('.summary-tag')].map(n=>[n.dataset.summaryLabel,n.textContent]).sort((a,b)=>a[0].localeCompare(b[0])),rating:progress?.querySelector('.placement-progress-heading strong')?.textContent||null};
    actual.count=panel.querySelector('.chapter-summary-count')?.textContent??null;
    actual.empty=panel.querySelector('.empty-summary')?.textContent??null;
    const n=unique.length,word=n===1?'wydarzenie':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?'wydarzenia':'wydarzeń';
    const expected={ids:[...unique].sort(),tracks:state.tracks.filter(t=>cnt.has(t.id)).map(t=>[t.name,cnt.get(t.id)]),tags:[...tags].filter(([id])=>labels.has(id)).map(([id,n])=>[id,`${labels.get(id)} (${n})`]).sort((a,b)=>a[0].localeCompare(b[0])),rating:n?`${Math.round(100*green/n)}%`:(gap?null:'0%'),count:n?`${n} ${word}`:null,empty:!n&&!gap?'Brak wydarzeń w rozdziale.':null};
    return {actual,expected};
   });
  }''',z)
  assert results and all(x['actual']==x['expected'] for x in results),results
  return len(results)
 def grid_entries(p):
  return p.evaluate('''()=>{const sc=document.querySelector('.upper-scroll').getBoundingClientRect().toJSON();const css=n=>getComputedStyle(n);return [...document.querySelectorAll('.grid-chapter-zone')].map(n=>{const r=n.querySelector(':scope>.chapter-right');const m=n.querySelector(':scope>.chapter-middle');return {gap:n.classList.contains('migration-gap'),bg:css(r).backgroundColor,row:css(n).backgroundColor,middle:css(m).backgroundColor,border:css(r).borderLeftWidth,rect:r.getBoundingClientRect().toJSON(),clip:sc,text:[css(r).color,...[...r.querySelectorAll('.stat strong,.empty-summary')].map(e=>css(e).color)]}})}''')
 def graph_entry(p,z):
  return p.evaluate('''z=>{const r=document.querySelector(`.graph-chapter-inspector-right[data-graph-side-zone="${z}"]`),n=document.querySelector(`.graph-chapter-band[data-graph-zone="${z}"]`),s=getComputedStyle(r);return {gap:z%2===0,bg:s.backgroundColor,row:getComputedStyle(n).backgroundColor,border:getComputedStyle(r.parentElement).borderLeftWidth,rect:r.getBoundingClientRect().toJSON(),clip:document.querySelector('.upper-scroll').getBoundingClientRect().toJSON(),text:[s.color,...[...r.querySelectorAll('.stat strong,.empty-summary')].map(e=>getComputedStyle(e).color)],context:r.dataset.summaryZone??(r.classList.contains('dm-section-gap')?'gap':'chapter')}}''',z)
 def check(entries):
  for e in entries:
   assert e['bg']==e['row'] and e['border']=='2px',e
   assert min(contrast(t,e['bg']) for t in e['text'])>=4.5,e
 p=setup(b,h)
 for theme in ('dark','light'):
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
  for z in (1,2,1):
   # Select a chapter on the rail; right-click the boundary plus to select a gap.
   band=p.locator(f'.graph-chapter-band[data-graph-zone="{z}"]').bounding_box();rail=p.locator('.graph-chapter-rail').bounding_box()
   if z%2==0:p.locator(f'[data-action="graph-insert-chapter"][data-chapter-after="{z//2-1}"]').click(button='right')
   else:p.mouse.click(rail['x']+rail['width']/2,band['y']+band['height']/2)
   # The full-width insertion preview intentionally paints over the gap while hovering its plus.
   # Verify the resting section surface after leaving that control.
   p.mouse.move(600,60);p.wait_for_timeout(100)
   e=graph_entry(p,z);assert e['context']==('gap' if z%2==0 else 'chapter'),e;check([e]);log('summary graph '+theme+' zone '+str(z),{'painted':painted(p,[e]),'background':e['bg'],'counts':counts(p,z)})
 migration(p)
 for orientation,column,compact in [('vertical',0,False),('vertical',2,True),('horizontal',0,False)]:
  for theme in ('dark','light'):
   p.evaluate('a=>qaMode(...a)',[orientation,column,compact]);p.evaluate('t=>document.documentElement.dataset.theme=t',theme);p.wait_for_timeout(100)
   e=grid_entries(p);check(e);assert all(q['bg']==q['middle'] for q in e),e;assert len({q['bg'] for q in e})==2
   log('summary migration '+str((orientation,compact,theme)),{'sections':len(e),'painted':painted(p,e),'counts':counts(p)})
 # Plain grid and collapse via actual controls.
 p.evaluate('qaMode("vertical",0,false)');p.evaluate('qaPlainGrid()');p.wait_for_timeout(150)
 for theme in ('dark','light'):
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme);e=grid_entries(p);check(e);log('summary plain grid '+theme,{'sections':len(e),'painted':painted(p,e),'counts':counts(p)})
 p.locator('.grid-chapter-zone:not(.migration-gap) [data-collapse]').first.click();p.wait_for_timeout(100);e=grid_entries(p);check(e);log('summary collapsed chapter',{'sections':len(e),'painted':painted(p,e),'counts':counts(p)})
 p.close();assert not errors,errors

def shared_components(b,h,reference=None):
 def hooks(src):
  return src.replace('function openMigrationDialog(kind=', '''window.qaComponentFixture=(hide,chapters)=>{const s=__dmImports['06-core-state'],p=s.state;p.tracks[0].name='QA <&" wątek';s.panelLayout.qaIdentifiersHidden=hide;if(p.boardMode==='graph'){p.graphChaptersVisible=chapters;p.graphDescription='QA <&" projekt';if(p.graphChapters[0])p.graphChapters[0].desc='QA <&" opis';}else if(p.chapters[0])p.chapters[0].desc='QA <&" opis';};function openMigrationDialog(kind=''',1)
 pages=[setup(b,hooks(h))]+([setup(b,hooks(reference))] if reference else [])
 inspect='''()=>{const p=qaState(),tracks=new Map(p.tracks.map(t=>[t.id,t])),headers=[...document.querySelectorAll('.track-head,.flip-title,.compact-trackname')],fields=[...document.querySelectorAll('textarea.chapter-desc')];
 const norm=n=>({tag:n.tagName,attrs:[...n.attributes].map(a=>[a.name,a.value]).sort((a,b)=>a[0].localeCompare(b[0])),children:[...n.childNodes].map(x=>x.nodeType===1?norm(x):x.textContent)});
 const describe=n=>{const r=n.getBoundingClientRect();return {tree:norm(n),w:r.width,h:r.height,color:getComputedStyle(n).backgroundColor,text:n.textContent}};
 const issues=[];for(const n of headers){const id=n.dataset.trackDrag,edit=n.querySelector('[data-edit=track]'),t=tracks.get(id),empty=n.classList.contains('is-empty');if(id){if(!t||n.dataset.select!=='track'||n.dataset.selectId!==id)issues.push('selection '+id);if(!empty&&(!edit||edit.dataset.id!==id||!edit.textContent.endsWith(t.name)))issues.push('edit '+id);if(empty&&edit)issues.push('empty edit '+id);}else if(!n.classList.contains('compact-trackname')||!p.tracks.some(t=>n.textContent.endsWith(t.name)))issues.push('compact '+n.textContent);if(n.style.getPropertyValue('--track-color')==='')issues.push('color');}
 for(const n of fields){const d=n.dataset;let expect;if(d.graphDesc)expect=p.graphDescription;else if(d.graphChapterDesc)expect=p.graphChapters.find(c=>c.id===d.graphChapterDesc)?.desc;else if(d.desc)expect=p.chapters.find(c=>c.id===d.desc)?.desc;else issues.push('binding');if(n.value!==(expect||''))issues.push('description '+JSON.stringify(d));if(n.childElementCount)issues.push('unescaped markup');}
 return {issues,headers:headers.map(describe),fields:fields.map(n=>({...describe(n),value:n.value})),modes:[...new Set(headers.map(n=>n.classList.contains('graph-local-trackname')?'local':n.classList.contains('compact-trackname')?'compact':n.classList.contains('flip-title')?'horizontal':'full'))]};}'''
 for mode in ('graph','grid'):
  if mode=='grid':
   for p in pages:migration(p);p.evaluate('qaPlainGrid()')
  configs=[('vertical',0,False,False,True,'full'),('vertical',2,False,False,True,'local'),('vertical',0,False,True,False,'full')] if mode=='graph' else [('vertical',0,False,False,True,'full'),('vertical',0,True,False,True,'compact'),('horizontal',0,False,False,True,'horizontal'),('horizontal',0,False,True,True,'horizontal')]
  for orientation,column,compact,hide,chapters,expected in configs:
   data=[]
   for p in pages:
    p.evaluate('a=>qaComponentFixture(...a)',[hide,chapters]);p.evaluate('a=>qaMode(...a)',[orientation,column,compact]);p.wait_for_timeout(120)
    r=p.evaluate(inspect);assert not r['issues'] and expected in r['modes'] and r['fields'],(mode,expected,r['issues'],r['modes'],len(r['fields']),errors);assert any('QA <&"' in x['text'] for x in r['headers']),(mode,expected,'escaped track');assert any('QA <&"' in x['value'] for x in r['fields']),(mode,expected,'escaped description');data.append(r)
   check=pages[0].evaluate('''hide=>{
    const state=qaState(),graph=state.boardMode==='graph',track='qa-atlas';
    const existing=state.chapters.flatMap(c=>c.rows.flatMap(r=>r.cells[track]||[])).filter(id=>state.events[id]);
    const order=graph?[...new Set([...(state.graphTrackOrders[track]||[]),...existing])].filter(id=>existing.includes(id)):existing;
    const tiles=[...document.querySelectorAll('.tile[data-event]')];
    const issues=[];
    for(const tile of tiles){
     const badge=tile.querySelector(':scope>.tile-index'),index=order.indexOf(tile.dataset.event);
     if(hide?badge:!badge||badge.getAttribute('aria-hidden')!=='true'||(index>=0&&badge.textContent!=='C'+(index+1)))issues.push(tile.dataset.event);
    }
    const root=document.documentElement;
    const saved=root.getAttribute('data-placement-view');
    let ratingsMatch=true;
    if(!hide){
     root.dataset.placementView='on';
     ratingsMatch=tiles.every(tile=>getComputedStyle(tile).backgroundColor===getComputedStyle(tile.querySelector('.tile-index')).backgroundColor);
     if(saved===null)root.removeAttribute('data-placement-view');else root.dataset.placementView=saved;
    }
    return {tiles:tiles.length,issues,ratingsMatch};
   }''',hide)
   assert check['tiles'] and not check['issues'] and check['ratingsMatch'],(mode,expected,check)
   if reference:
    a,c=data
    # Migration creates fresh gap IDs. Each binding was validated against its own model above.
    if mode=='grid':
     for result in data:
      for ordinal,field in enumerate(result['fields']):
       for attr in field['tree']['attrs']:
        if attr[0]=='data-desc':attr[1]=str(ordinal)
    assert a==c,(mode,expected,[(k,len(a[k]),len(c[k]),next(((x,y) for x,y in zip(a[k],c[k]) if x!=y),None)) for k in a if a[k]!=c[k]])
   log('shared components '+mode+' '+expected+(' hidden codes' if hide else ''),{'headers':len(data[0]['headers']),'descriptions':len(data[0]['fields']),'baseline':bool(reference)})
 for p in pages:p.close()
 assert not errors,errors

def graph_side_geometry(b,h):
 p=setup(b,h)
 def validate(tag):
  result=p.evaluate("""()=>{const bands=[...document.querySelectorAll('.graph-chapter-band')],left=[...document.querySelectorAll('.graph-chapter-inspector-left')],right=[...document.querySelectorAll('.graph-chapter-inspector-right')];return {count:bands.length,left:left.length,right:right.length,sections:bands.map(b=>{const z=b.dataset.graphZone,r=b.getBoundingClientRect(),a=left.find(e=>e.dataset.graphSideZone===z),s=right.find(e=>e.dataset.graphSideZone===z);if(!a||!s)return {z,missing:true};const ar=a.getBoundingClientRect(),sr=s.getBoundingClientRect(),desc=a.querySelector('textarea');return {z,chapter:Number(z)%2===1,dy:Math.max(Math.abs(r.top-ar.top),Math.abs(r.top-sr.top),Math.abs(r.bottom-ar.bottom),Math.abs(r.bottom-sr.bottom)),color:[b,a,s].map(e=>getComputedStyle(e).backgroundColor),desc:desc?{h:desc.getBoundingClientRect().height,within:desc.getBoundingClientRect().bottom<=ar.bottom+1.1,id:desc.dataset.graphChapterDesc}:null,empty:a.classList.contains('is-empty-gap')};})}}""")
  assert result['count']>1 and result['count']==result['left']==result['right'],(tag,result)
  for s in result['sections']:
   assert not s.get('missing') and s['dy']<=1.1 and len(set(s['color']))==1,(tag,s)
   if s['chapter']:assert s['desc'] and s['desc']['h']>0,(tag,s)
  log('graph chapter panels '+tag,{'sections':result['count'],'max_delta':max(s['dy'] for s in result['sections'])})
  return result
 for theme in ('dark','light'):
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
  for column in (0,2):
   p.evaluate('c=>qaMode("vertical",c,false)',column);p.wait_for_timeout(120)
   validate(theme+' '+str(column))
 p.evaluate('qaMode("vertical",0,false)');p.wait_for_timeout(100)
 fields=p.locator('.graph-chapter-inspector-left textarea');assert fields.count()>1
 field=fields.nth(1);field.scroll_into_view_if_needed();ident=field.get_attribute('data-graph-chapter-desc');before=p.evaluate('qaState().graphChapters');value='QA opis drugiego rozdziału';field.fill(value);field.blur();p.wait_for_timeout(120)
 after=p.evaluate('qaState().graphChapters');assert len(before)==len(after) and all(a['id']==b['id'] and a['name']==b['name'] and a.get('desc','')==(value if a['id']==ident else b.get('desc','')) for a,b in zip(after,before)),(ident,before,after)
 p.evaluate('qaMode("vertical",2,false)');p.wait_for_timeout(120)
 assert p.locator(f'[data-graph-chapter-desc="{ident}"]').input_value()==value
 validate('description edit and reflow')
 # Real event editing must animate the band and both side panels together.
 p.evaluate('qaMode("vertical",0,false)');p.wait_for_timeout(120)
 p.emulate_media(reduced_motion='no-preference')
 tile=p.locator('.graph-node[data-graph-zone="1"] .tile-text').first
 tile.scroll_into_view_if_needed();tile.dblclick();editor=p.locator('.graph-node .edit-textarea');editor.wait_for()
 editor.fill('QA długi tekst '+('dodatkowy akapit testowy do pomiaru wysokości rozdziału. '*28));p.wait_for_timeout(60)
 result=p.evaluate('''async()=>{document.querySelector('.graph-node .edit-textarea').blur();let frames=0,worst=0,moving=0,relayout=false;const start=performance.now();while(performance.now()-start<550){await new Promise(requestAnimationFrame);const band=document.querySelector('.graph-chapter-band[data-graph-zone="1"]'),a=document.querySelector('.graph-chapter-inspector-left[data-graph-side-zone="1"]'),b=document.querySelector('.graph-chapter-inspector-right[data-graph-side-zone="1"]');const r=band.getBoundingClientRect();for(const n of [a,b]){const q=n.getBoundingClientRect();worst=Math.max(worst,Math.abs(r.top-q.top),Math.abs(r.bottom-q.bottom));}if(band.getAnimations().length||a.getAnimations().length||b.getAnimations().length){moving++;if(moving===2){window.dispatchEvent(new Event("resize"));relayout=true;}}frames++;}return {frames,worst,moving,relayout}}''')
 assert result['moving']>0 and result['relayout'] and result['worst']<=1.1,result
 log('graph side panels animate with their band',result)
 p.close();assert not errors,errors

def section_divider_pixels(b,h):
 # Check one painted pixel per divider, and the chapter/gap palette in each column.
 from PIL import Image
 from io import BytesIO
 p=setup(b,h);p.mouse.move(5,5)
 def toggle(mode):
  if mode=='graph':
   for side in ('left','right'):p.locator(f'[data-panel-header="{side}"]').click()
  else:p.locator('.grid-chapter-zone:not(.migration-gap) [data-collapse]').first.click()
 def sample(mode,theme,collapsed):
  p.mouse.move(5,5);p.wait_for_timeout(120)
  result=p.evaluate("""mode=>{
   const sc=document.querySelector('.upper-scroll').getBoundingClientRect();
   const rect=n=>n.getBoundingClientRect();
   const nodes=[...document.querySelectorAll(mode==='graph'?'.graph-chapter-band':'.grid-chapter-zone')];
   const columns=['.panel-cap.left','.center-head','.panel-cap.right'].map(sel=>rect(document.querySelector(sel)).left);
   const sections=nodes.map(n=>{
    const r=rect(n),s=getComputedStyle(n);
    return {y:r.top,bottom:r.bottom,width:s.borderTopWidth,end:s.borderBottomWidth,
     shared:n.classList.contains('dm-section-surface'),gap:n.classList.contains('dm-section-gap'),
     collapsed:n.classList.contains('is-collapsed')};
   }).filter(n=>n.y>sc.top+3&&n.y<sc.bottom-8);
   return {edges:columns.map(x=>Math.round(x+10)),
    fills:columns.map((x,i)=>Math.round(x+[3,10,4][i])),sections};
  }""",mode)
  img=Image.open(BytesIO(p.screenshot(animations='disabled'))).convert('RGB')
  edge=(66,86,110) if theme=='dark' else (142,154,168)
  chapter,gap=((33,51,73),(18,29,44)) if theme=='dark' else ((180,181,182),(194,194,194))
  def matches(actual,expected):return max(abs(a-b) for a,b in zip(actual,expected))<=2
  assert len(result['sections'])>=2,(mode,theme,collapsed,result)
  if collapsed:
   if mode=='graph':
    assert p.locator('.graph-chapter-side[inert]').count()==2
    assert not p.locator('.graph-chapter-side .chapter-desc:visible').count()
   else:assert any(s['collapsed'] for s in result['sections']),result
  for section in result['sections']:
   y=round(section['y'])
   for x in result['edges']:
    actual=[img.getpixel((x,i)) for i in (y-1,y,y+1)]
    assert [matches(pixel,edge) for pixel in actual]==[False,True,False],(mode,theme,collapsed,x,y,actual,edge)
   assert section['shared'] and section['width']=='1px' and section['end']=='0px',(mode,theme,section)
   fill=gap if section['gap'] else chapter
   for x in result['fills']:
    pixels=[img.getpixel((x,y+offset)) for offset in (3,5,7) if y+offset<section['bottom']]
    assert any(matches(pixel,fill) for pixel in pixels),(mode,theme,collapsed,x,y,pixels,fill)
  log('section divider pixels '+mode+' '+theme+(' collapsed' if collapsed else ''),
      {'boundaries':len(result['sections']),'samples':18*len(result['sections']),'collapsed':collapsed})
 for mode in ('graph','grid'):
  if mode=='grid':migration(p);p.mouse.move(5,5)
  for theme in ('dark','light'):
   p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   sample(mode,theme,False)
   toggle(mode);sample(mode,theme,True);toggle(mode)
 p.close();assert not errors,errors

def pdf_summary(b,h):
 import re
 p=setup(b,h)
 def verify_groups():
  result=p.evaluate("""()=>{const model=qaState();const actual=qaPdfGroups();const expected=model.chapters.map(ch=>{const ids=new Set(ch.rows.flatMap(r=>Object.values(r.cells).flat()).flatMap(id=>model.events[id]?.labels||[]));return model.categories.map(c=>({id:c.id,labels:c.labels.filter(l=>ids.has(l.id)).map(l=>l.id).sort()})).filter(g=>g.labels.length)});return {actual:actual.map(groups=>groups.map(g=>({id:g.id,labels:[...g.labels].sort()}))),expected}}""")
  assert result['actual']==result['expected'],result
  return len(result['actual'])
 log('PDF summary groups original project',verify_groups())
 migration(p)
 log('PDF summary groups migration',verify_groups())
 p.close();p=setup(b,h)
 with p.expect_download(timeout=60000) as pending:
  p.evaluate("qaPdfExport({labels:true,board:true,notes:false,dark:false,mode:'compact',oneChapterPerPage:false})")
 download=pending.value;data=download.path().read_bytes()
 assert data.startswith(b'%PDF-') and data.rstrip().endswith(b'%%EOF'),download.suggested_filename
 pages=len(re.findall(rb'/Type\s*/Page\b',data));assert pages>0
 log('PDF actual compact export',{'pages':pages,'bytes':len(data)})
 p.close();assert not errors,errors

if '--button-colors' in sys.argv:
 from PIL import Image
 from io import BytesIO
 import re
 # Independent visual oracle for the restrained v3.0.0-inspired palette.
 def rgb(s):
  return tuple(round(float(v)*(255 if s.startswith('color(srgb ') else 1)) for v in re.findall(r'[-+]?\d*\.?\d+',s)[:3])
 def near(a,b):return max(abs(x-y) for x,y in zip(a,b))<=2
 def inspect(p,n,fill,border):
  n.scroll_into_view_if_needed();p.wait_for_timeout(70)
  info=n.evaluate('n=>{const c=getComputedStyle(n),r=n.getBoundingClientRect();return {fill:c.backgroundColor,border:c.borderTopColor,edge:c.borderTopWidth,text:c.color,x:r.x,y:r.y,w:r.width,h:r.height}}')
  assert near(rgb(info['fill']),fill) and near(rgb(info['border']),border),info
  assert float(info['edge'].removesuffix('px'))>0,info
  shot=Image.open(BytesIO(n.screenshot(animations='disabled'))).convert('RGB')
  inner=shot.crop((2,2,max(3,shot.width-2),max(3,shot.height-2)))
  pixels=inner.getcolors(inner.width*inner.height) or []
  matching=sum(count for count,pixel in pixels if near(pixel,fill))
  assert matching>=inner.width*inner.height*.20,(info,matching,fill)
  return info
 alt=Path(sys.argv[sys.argv.index('--button-html')+1]) if '--button-html' in sys.argv else None
 with sync_playwright() as pw:
  # Expose only dialog launchers in the QA copy. Demo forbids opening PDF;
  # the test removes that guard only in memory, never in the shipped HTML.
  test_html=alt.read_text() if alt else html
  test_html=test_html.replace('function openPdfExportDialog(){\n if(dmTestSession)return;', 'window.qaOpenPdf=openPdfExportDialog;function openPdfExportDialog(){',1).replace('function openNotificationSettings(){','window.qaOpenNotifications=openNotificationSettings;function openNotificationSettings(){',1).replace('function tutorialStart(replay=false,welcome=false){','window.qaOpenTutorial=()=>tutorialStart(true,true);function tutorialStart(replay=false,welcome=false){',1)
  b=launch(pw);p=setup(b,test_html)
  for theme in ('dark','light'):
   p.evaluate('t=>document.documentElement.dataset.theme=t',theme);p.mouse.move(400,30);p.wait_for_timeout(120)
   for n in p.locator('.toolbar-actions .btn').all():
    log('toolbar button '+theme+' '+str(n.get_attribute('data-action')),inspect(p,n,(46,65,88),(92,108,127)))
   n=p.locator('[data-action=analytics]');n.hover();p.wait_for_timeout(200)
   log('toolbar hover '+theme,inspect(p,n,(53,72,95),(92,108,127)))
   click(p,'analytics');p.mouse.move(400,30);p.wait_for_timeout(150)
   normal=p.locator('.dm-a-tools button[aria-pressed=false]').first
   active=p.locator('.dm-a-tools button[aria-pressed=true]').first
   fill,border=((46,65,88),(92,108,127)) if theme=='dark' else ((243,243,243),(66,86,110))
   log('analytics normal '+theme,inspect(p,normal,fill,border))
   assert not near(rgb(active.evaluate('n=>getComputedStyle(n).backgroundColor')),fill)
   log('analytics active distinct '+theme);p.keyboard.press('Escape');p.wait_for_timeout(100)
   def group(label,selector,min_count=1):
    p.mouse.move(5,5);p.wait_for_timeout(100)
    ns=[n for n in p.locator(selector).all() if n.is_visible() and n.is_enabled()]
    assert len(ns)>=min_count,(label,theme,len(ns))
    for i,n in enumerate(ns):log(label+' '+theme+' '+str(i),inspect(p,n,fill,border))
   click(p,'toolbar-menu');click(p,'toolbar-settings')
   group('settings','.dm-settings-body button:not(:disabled)')
   group('settings close','.dm-settings-close')
   p.locator('.dm-settings-modal .dm-settings-close:visible').click()
   click(p,'notes-toggle');p.wait_for_timeout(350)
   group('notes header','.notes-actions button')
   group('notes search','.notes-search-nav:not(:disabled)')
   click(p,'notes-close');p.wait_for_timeout(320)
   click(p,'search-toggle');p.wait_for_timeout(100)
   group('search mode','.search-mode[aria-pressed=false]')
   selected=p.locator('.search-mode[aria-pressed=true]').first
   assert not near(rgb(selected.evaluate('n=>getComputedStyle(n).backgroundColor')),fill)
   log('search active distinct '+theme)
   click(p,'search-close')
   p.locator('.tile[data-event]').first.click();nav=p.locator('[data-graph-navigator]')
   if not nav.is_visible():click(p,'graph-nav-toggle')
   nav.wait_for();group('minimap close','.graph-nav-close');click(p,'graph-nav-close')
   click(p,'toolbar-menu');click(p,'switch-project-type');p.locator('.dm-migration-dialog[open]').wait_for()
   group('migration dialog','.dm-migration-dialog[open] button:not(:disabled)',2)
   p.locator('.dm-migration-dialog[open]').get_by_text('Anuluj',exact=True).click()
   p.evaluate('qaOpenPdf()');p.locator('.pdf-footer').wait_for();group('PDF dialog','.pdf-footer button:not(:disabled)',2);p.locator('[data-pdf-cancel]').click()
   p.evaluate('qaOpenNotifications()');p.locator('.dm-notification-settings[open]').wait_for();group('notification dialog','.dm-notification-actions button',2);p.locator('[data-notification-close]').click()
   p.evaluate('qaOpenTutorial()');p.locator('.dm-tutorial').wait_for();group('tutorial neutral','.dm-tutorial-buttons button:not(.dm-tutorial-primary)')
   primary=p.locator('.dm-tutorial-primary').first;assert near(rgb(primary.evaluate('n=>getComputedStyle(n).backgroundColor')),(53,111,174));assert near(rgb(primary.evaluate('n=>getComputedStyle(n).color')),(255,255,255));log('tutorial primary distinct '+theme)
   p.locator('.dm-tutorial-head [data-tutorial-action=close]').click()
   # Rail pluses remain intentionally flat; no frame or fill is introduced.
   rail=p.locator('.graph-rail-boundary-add').first
   if rail.count():
    state=rail.evaluate('n=>{const c=getComputedStyle(n);return [c.backgroundColor,c.borderTopColor,c.borderTopWidth]}');assert state[0]=='rgba(0, 0, 0, 0)' and (state[1]=='rgba(0, 0, 0, 0)' or state[2]=='0px'),state;log('rail flat '+theme)
  assert not errors,errors;b.close()
 if not alt:(out/'button-colors.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--footer-states' in sys.argv:
 # Independent regression oracle: these are the approved rendered RGB values,
 # not values read back from the production CSS tokens being tested.
 from PIL import Image
 from io import BytesIO
 from itertools import product
 import os,shutil,re
 expected={'pending':(227,136,102),'dirty':(227,136,102),'error':(250,84,104),'clean':(76,175,112)}
 def rgb(s):
  return tuple(round(float(v)*(255 if s.startswith('color(srgb ') else 1)) for v in re.findall(r'[-+]?\d*\.?\d+',s)[:3])
 def lum(c):
  return sum(k*(v/255/12.92 if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for k,v in zip((.2126,.7152,.0722),c))
 def contrast(a,b):
  a,b=sorted([lum(a),lum(b)]);return (b+.05)/(a+.05)
 def near(a,b):return max(abs(x-y) for x,y in zip(a,b))<=2
 def inspect(p,selector,states):
  fields=p.locator(selector).evaluate_all('''ns=>ns.map(n=>{const c=getComputedStyle(n),r=n.getBoundingClientRect();return {state:n.dataset.saveState,bg:c.backgroundColor,fg:c.color,rect:{x:r.x,y:r.y,w:r.width,h:r.height},text:n.innerText}})''')
  assert len(fields)==2,(selector,fields)
  shot=Image.open(BytesIO(p.screenshot(animations='disabled'))).convert('RGB')
  for index,(field,state) in enumerate(zip(fields,states)):
   target=expected[state];r=field['rect'];label=(selector,index,state,field)
   assert field['state']==state,label
   assert r['w']>12 and r['h']>4 and r['x']>=0 and r['y']>=0 and r['x']+r['w']<=shot.width+1 and r['y']+r['h']<=shot.height+1,label
   assert near(rgb(field['bg']),target),('computed background',label,target)
   assert contrast(rgb(field['bg']),rgb(field['fg']))>=4.5,('text contrast',label)
   # Sample both edges, away from the centered label; a rectangle of
   # uniform pixels catches overlays even if computed style is correct.
   for x in (int(r['x'])+3,int(r['x']+r['w'])-5):
    for y in range(int(r['y'])+3,int(r['y']+r['h'])-3):
     actual=shot.getpixel((x,y))
     assert near(actual,target),('painted pixel',label,(x,y),actual,target)
  return [{'state':f['state'],'text':f['text'],'background':f['bg'],'contrast':round(contrast(rgb(f['bg']),rgb(f['fg'])),2)} for f in fields]
 alternate=None
 if '--footer-html' in sys.argv:
  alternate=Path(sys.argv[sys.argv.index('--footer-html')+1]);html=alternate.read_text()
 with sync_playwright() as pw:
  b=launch(pw);p=setup(b,html)
  for theme in ('dark','light'):
   p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   actual=inspect(p,'.app-footer:not([data-qa-footer]) .app-footer-save',('pending','pending'))
   assert [q['text'] for q in actual]==['PROJEKT TESTOWY','ZAPIS WYŁĄCZONY'],actual
   log('actual demo footer '+theme,actual)
   # Clone beside the original (same ancestors and cascade). The original
   # stays first, so the production timer continues to update only it.
   p.evaluate("""()=>{const foot=document.querySelector('.app-footer');const stage=foot.cloneNode(true);stage.dataset.qaFooter='';stage.setAttribute('aria-hidden','true');stage.style.cssText='position:fixed;left:0;bottom:0;width:100%;z-index:10000';stage.querySelector('.app-footer-info').replaceChildren();foot.after(stage)}""")
   for states in product(expected,repeat=2):
    p.locator('[data-qa-footer] .app-footer-save').evaluate_all('(ns,states)=>ns.forEach((n,i)=>n.dataset.saveState=states[i])',list(states))
    log('footer paint '+theme+' '+ '/'.join(states),inspect(p,'[data-qa-footer] .app-footer-save',states))
   p.locator('[data-qa-footer]').evaluate('n=>n.remove()')
  assert not errors,errors;b.close()
 if alternate is None:
  (out/'footer-states.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock; actual demo and independently controlled status fields in same DOM context'},ensure_ascii=False,indent=2))
 sys.exit(0)

def zoom_geometry(b,h):
 p=setup(b,h)
 for scale in [.8,1.25,1.5]:
  result=p.evaluate("""scale=>{document.querySelector('.app').style.zoom=String(scale);const s=document.querySelector('.upper-scroll');s.scrollTop=(s.scrollHeight-s.clientHeight)/2;const node=[...document.querySelectorAll('.graph-node[data-graph-event]')].find(n=>{const r=n.getBoundingClientRect(),v=s.getBoundingClientRect();return r.top>v.top+60&&r.top<v.bottom-60});if(!node)throw Error('No visible graph tile');const y=node.getBoundingClientRect().top,target=y+40;qaCamera.pin(node.dataset.graphEvent,target,1,'top');qaCamera.restore();return {scale:s.currentCSSZoom,error:Math.abs(node.getBoundingClientRect().top-target)}}""",scale)
  assert abs(result['scale']-scale)<.001 and result['error']<=1.5,result;log('zoom graph camera',result)
 p.evaluate("document.querySelector('.app').style.removeProperty('zoom')");migration(p)
 for scale in [.8,1.25,1.5]:
  result=p.evaluate("""scale=>{document.querySelector('.app').style.zoom=String(scale);qaRailSync();const pairs=[...document.querySelectorAll('.grid-chapter-rail .grid-rail-add:not([hidden])')].map(b=>{const gaps=b.closest('.chapter').querySelectorAll('.chapter-middle .board-shift > .gaprow'),g=gaps[Number(b.dataset.at)];if(!g)return null;const r=b.getBoundingClientRect(),q=g.getBoundingClientRect();return Math.max(Math.abs(r.top-q.top),Math.abs(r.height-q.height))}).filter(n=>n!==null);return {scale:document.querySelector('.app').currentCSSZoom,count:pairs.length,error:Math.max(...pairs)}}""",scale)
  assert result['count']>0 and result['error']<=2,result;log('zoom grid rail',result)
 p.close();assert not errors,errors

def dnd_contract(b,h,part="all"):
 # Real pointer drags on the shipped FENIKS fixture; the only mock is storage.
 def center(p,selector):
  r=p.locator(selector).first.bounding_box();assert r,selector
  return (r['x']+r['width']/2,r['y']+r['height']/2)
 def start(p,s,t):
  p.mouse.move(*s);p.mouse.down();p.mouse.move(s[0]+15,s[1]+15,steps=5);p.mouse.move(*t,steps=12);p.mouse.move(*t);p.wait_for_timeout(90)
 def content(p):
  s=p.evaluate('qaState()');return {k:s.get(k) for k in ('events','chapters','tracks','graphTrackOrders','graphRelations','graphChapterAssignments','graphChapterGapPlacement','migrationWork')}
 def clean(p):
  assert p.locator('.drop,.is-drop-target,.dragging,.dm-grid-drag-ghost,.sequence-drop-guide,.lane-drop-preview,.dm-chapter-drop-guide,.dm-track-drop-guide,.chapter-reorder-before,.chapter-reorder-after,.track-reorder-before,.track-reorder-after').count()==0
 def grid(p):
  migration(p);p.evaluate('qaPlainGrid()');p.wait_for_timeout(100)
 def place(p,eid):
  return p.locator(f'.tile[data-event="{eid}"]').evaluate("n=>({...n.closest('[data-slot]').dataset})")
 if part in ("all","head"):
  p=setup(b,h);grid(p);eid='qa-event-alpha-01';sel=f'.tile[data-event="{eid}"]';s=center(p,sel);gap='[data-gap][data-ch="qa-chapter-01"][data-at="1"][data-track="qa-atlas"]';t=center(p,gap);before=content(p)
  start(p,s,t);assert p.locator(gap+'.drop').count()==1;assert content(p)==before
  # Moving away must clear the old highlighted target immediately, not only after releasing the mouse.
  invalid=center(p,'.toolbar .brand');p.mouse.move(*invalid,steps=12);p.wait_for_timeout(80);assert p.locator('.drop,.is-drop-target,.lane-drop-preview,.sequence-drop-guide').count()==0,'stale target on leaving valid gap'
  p.mouse.up();p.wait_for_timeout(100);clean(p);assert content(p)==before;log('GRID invalid target clears preview and cancels')
  start(p,s,t);assert p.locator('.dm-grid-drag-ghost').count()==1;p.keyboard.press('Escape');p.mouse.up();clean(p);assert content(p)==before;log('GRID Escape preserves complete model')
  start(p,s,t);assert p.locator(gap+'.drop').count()==1;p.mouse.up();p.wait_for_timeout(180);clean(p);after=content(p);d=place(p,eid);assert d['track']=='qa-atlas' and d['ch']=='qa-chapter-01',d
  assert after['events']==before['events'] and after['tracks']==before['tracks'];assert sum(eid in ids for ch in after['chapters'] for r in ch['rows'] for ids in r['cells'].values())==1
  log('GRID real pointer drop uses indicated track and chapter',d['track']);p.close()
  # Pointer drag at three CSS zoom levels: source and destination are measured on screen.
  for scale in [1,.8,1.25]:
   p=setup(b,h);p.evaluate('scale=>document.querySelector(".app").style.zoom=String(scale)',scale);p.wait_for_timeout(150)
   eid='qa-event-atlas-01';sel=f'.tile[data-event="{eid}"]';s=center(p,sel);t=p.evaluate('''()=>{const v=document.querySelector('.center-head').getBoundingClientRect(),scroll=document.querySelector('.upper-scroll').getBoundingClientRect(),lane=document.querySelector('.graph-board .empty-lane[data-empty-track="qa-empty"]'),r=lane.getBoundingClientRect(),band=document.querySelector('.graph-chapter-band[data-graph-zone="1"]').getBoundingClientRect();return [Math.max(v.left+15,Math.min(v.right-15,r.left+r.width/2)),Math.max(scroll.top+75,Math.min(scroll.bottom-75,band.top+band.height/2))]}''')
   # At high zoom, pan horizontally until the source and empty lane are both visible.
   if not p.evaluate('xy=>!!document.elementFromPoint(...xy)?.closest(".graph-board .empty-lane[data-empty-track=qa-empty]")',t):
    p.evaluate('''()=>{const rail=document.querySelector('.h-rail'),v=document.querySelector('.center-head').getBoundingClientRect(),r=document.querySelector('.graph-board .empty-lane[data-empty-track="qa-empty"]').getBoundingClientRect();rail.scrollLeft+=(r.left-(v.left+v.width*.7))/(rail.currentCSSZoom||1)}''');p.wait_for_timeout(100);s=center(p,sel);r=p.locator('.graph-board .empty-lane[data-empty-track="qa-empty"]').first.bounding_box();t=(r['x']+r['width']/2,t[1])
   assert p.evaluate('xy=>!!document.elementFromPoint(...xy)?.closest(".graph-board .empty-lane[data-empty-track=qa-empty]")',t),(scale,s,t)
   before=content(p);start(p,s,t);assert p.locator('.graph-chapter-band[data-graph-zone="1"].is-drop-target').count()==1,(scale,s,t);assert content(p)==before
   p.mouse.up();p.wait_for_timeout(350);clean(p);after=content(p);assert after['graphTrackOrders']['qa-empty']==[eid],(scale,after['graphTrackOrders']['qa-empty']);assert after['events']==before['events'] and after['graphRelations']==before['graphRelations'] and after['graphChapterAssignments']==before['graphChapterAssignments'];log('GRAF pointer drag at CSS zoom',scale);p.close()
  # Real edge scrolling updates the same hit target while the pointer stays still.
  for mode in ['grid','graph']:
   p=setup(b,h)
   if mode=='grid':grid(p)
   eid='qa-event-atlas-01';sel=f'.tile[data-event="{eid}"]';s=center(p,sel);before=content(p)
   viewport=box(p,'.upper-scroll');t=(s[0],viewport['bottom']-16);initial=p.locator('.upper-scroll').evaluate('n=>n.scrollTop')
   start(p,s,t);p.wait_for_timeout(350);scrolled=p.locator('.upper-scroll').evaluate('n=>n.scrollTop');assert scrolled>initial+8,(mode,initial,scrolled)
   # Leave the board for a deliberately invalid target; release must not move any event.
   invalid=center(p,'.toolbar .brand');p.mouse.move(*invalid,steps=10);p.mouse.move(*invalid);p.wait_for_timeout(100)
   assert p.locator('.drop,.is-drop-target,.lane-drop-preview,.sequence-drop-guide').count()==0,mode
   p.mouse.up();p.wait_for_timeout(400);clean(p);assert content(p)==before,mode
   log(mode+' edge scroll and rejected drop',round(scrolled-initial));p.close()
  # Both layouts use the same threshold and preserve the point held inside the tile.
  for mode in ['grid','graph']:
   for scale in [.8,1,1.25]:
    p=setup(b,h)
    if mode=='grid':grid(p)
    p.evaluate('scale=>document.querySelector(".app").style.zoom=String(scale)',scale);p.wait_for_timeout(120)
    eid='qa-event-atlas-01';sel=f'.tile[data-event="{eid}"]';r=p.locator(sel).bounding_box()
    s=(r['x']+r['width']*.31,r['y']+r['height']*.28);before=content(p)
    p.mouse.move(*s);p.mouse.down();p.mouse.move(s[0]+3*scale,s[1]);assert p.locator('.dm-board-drag-ghost').count()==0,(mode,scale,'threshold')
    t=(s[0]+21*scale,s[1]+14*scale);p.mouse.move(*t,steps=4)
    ghost=p.locator('.dm-board-drag-ghost');g=ghost.bounding_box()
    assert g and abs(g['width']-r['width'])<=1 and abs(g['height']-r['height'])<=1,(mode,scale,r,g)
    assert abs(g['x']+r['width']*.31-t[0])<=1 and abs(g['y']+r['height']*.28-t[1])<=1,(mode,scale,r,g,t)
    assert ghost.evaluate("n=>n.inert&&n.getAttribute('aria-hidden')==='true'&&!n.matches('[data-event], [id]')&&!n.querySelector('[data-action],[data-event],[id]')")
    assert content(p)==before
    p.keyboard.press('Escape');p.mouse.up();clean(p);assert content(p)==before
    log(mode+' pointer threshold and grab position',scale);p.close()
 if part in ("all","tail"):
  # Real label drags on both boards, with duplicate rejection.
  for mode in ['graph','grid']:
   p=setup(b,h)
   if mode=='grid':grid(p)
   eid='qa-event-atlas-01';label='qa-label-cmd';s=center(p,f'[data-drag-label="{label}"]');t=center(p,f'.tile[data-event="{eid}"]');before=content(p)
   assert label not in before['events'][eid]['labels']
   start(p,s,t);assert p.locator(f'.tile[data-event="{eid}"].drop').count()==1;assert content(p)==before
   p.mouse.up();p.wait_for_timeout(200);clean(p);after=content(p);before['events'][eid]['labels'].append(label);assert after==before,(mode,'label attachment')
   s=center(p,f'[data-drag-label="{label}"]');t=center(p,f'.tile[data-event="{eid}"]');start(p,s,t);p.mouse.up();p.wait_for_timeout(180);clean(p);assert content(p)==after
   log(mode+' label attachment and duplicate rejection');p.close()
  # Track reordering shares the pointer transport in graph and both grid orientations.
  for mode in ['graph','grid','horizontal']:
   p=setup(b,h)
   if mode!='graph':grid(p)
   if mode=='horizontal':p.evaluate('qaMode("horizontal",0,false)');p.wait_for_timeout(130)
   prefix='.chapter[data-chapter="qa-chapter-01"] .flip-title' if mode=='horizontal' else '.track-head'
   s=center(p,prefix+'[data-track-drag="qa-alpha"]');t=center(p,prefix+'[data-track-drag="qa-beta"]');before=content(p)
   start(p,s,t);assert p.locator('.dm-track-drop-guide').count()==1;assert content(p)==before
   assert p.locator('.dm-track-drag-ghost').evaluate("n=>n.inert&&n.getAttribute('aria-hidden')==='true'&&!n.querySelector('[data-action],[data-event],[id]')")
   source_box=box(p,prefix+'[data-track-drag="qa-alpha"]');ghost_box=box(p,'.dm-track-drag-ghost');assert abs(source_box['w']-ghost_box['w'])<=1 and abs(source_box['h']-ghost_box['h'])<=1,(mode,source_box,ghost_box)
   p.keyboard.press('Escape');p.mouse.up();clean(p);assert content(p)==before
   start(p,s,t);p.mouse.up();p.wait_for_timeout(250);clean(p);after=content(p);before['tracks'][0],before['tracks'][1]=before['tracks'][1],before['tracks'][0];assert after==before,(mode,'track order')
   log(mode+' track reorder and Escape');p.close()
  # Chapter handles: entire chapter contents must be preserved.
  p=setup(b,h);grid(p);s=center(p,'.handle[data-ch-drag="qa-chapter-02"]');r=box(p,'.chapter[data-chapter="qa-chapter-01"]');t=(r['x']+80,r['y']+100);before=content(p)
  start(p,s,t);assert p.locator('.chapter[data-chapter="qa-chapter-01"].chapter-reorder-before').count()==1;assert content(p)==before
  p.keyboard.press('Escape');p.mouse.up();clean(p);assert content(p)==before
  start(p,s,t);p.mouse.up();p.wait_for_timeout(250);clean(p);after=content(p)
  assert [c['id'] for c in after['chapters'] if not c.get('migrationGap')][:2]==['qa-chapter-02','qa-chapter-01']
  assert after['events']==before['events'] and after['tracks']==before['tracks']
  assert {c['id']:c for c in before['chapters'] if not c.get('migrationGap')}=={c['id']:c for c in after['chapters'] if not c.get('migrationGap')}
  log('GRID chapter reorder and Escape');p.close()
 assert not errors,errors

def graph_dnd_groups(b,h):
 # Inspect the real resolver with the frozen gesture state, not a second implementation.
 h=h.replace('function resolveDropTarget(', '''window.qaDragTarget=(x,y)=>{const d=__dmImports['06-core-state'].drag;const target=resolveDropTarget({target:document.elementFromPoint(x,y),clientX:x,clientY:y});return {ids:d?.ids,sequence:d?.sequence,before:target?.before,zone:target?.zone,track:target?.track}};function resolveDropTarget(''',1)
 def center(p,sel):
  r=box(p,sel);return (r['x']+r['w']/2,r['y']+r['h']/2)
 def start(p,s,t):
  p.mouse.move(*s);p.mouse.down();p.mouse.move(s[0]+15,s[1]+15,steps=5);p.mouse.move(*t,steps=12);p.mouse.move(*t);p.wait_for_timeout(90)
 def model(p):
  m=p.evaluate('qaState()');return {k:m[k] for k in ('events','chapters','tracks','graphTrackOrders','graphRelations','graphChapterAssignments','graphChapterGapPlacement')}
 def clean(p):
  assert p.locator('.dragging,.drop,.is-drop-target,.dm-board-drag-group,.dm-grid-drag-ghost,.sequence-drop-guide').count()==0
 p=setup(b,h)
 ids=['qa-event-alpha-01','qa-event-alpha-02'];a=f'.tile[data-event="{ids[0]}"]';c=f'.tile[data-event="{ids[1]}"]'
 p.locator(a).click();p.locator(c).click(modifiers=['Control']);assert set(p.evaluate('qaNavState().graphSelection'))==set(ids)
 before=model(p);s=center(p,a);r=box(p,c);t=(r['x']+r['w']/2,r['y']+r['h']/4);start(p,s,t)
 hit=p.evaluate('xy=>qaDragTarget(...xy)',t);assert hit['ids']==ids and hit['before']=='qa-event-alpha-03',(hit,t)
 p.keyboard.press('Escape');p.mouse.up();p.wait_for_timeout(350);clean(p);assert model(p)==before
 log('GRAF selection excludes every moving event from insertion; Escape preserves model',hit);p.close()
 # Real multi-selection move to the first gap: camera must follow the grabbed tile,
 # not whichever tile was selected first. Equal relation remains intact.
 h=h.replace("function graphPinViewport(id,clientY=null,passes=1,point='center'){", "function graphPinViewport(id,clientY=null,passes=1,point='center'){window.qaLastPin={id,clientY,point};",1)
 p=setup(b,h);ids=['qa-event-alpha-01','qa-event-beta-01'];a=f'.tile[data-event="{ids[0]}"]';c=f'.tile[data-event="{ids[1]}"]'
 p.locator(a).click();p.locator(c).click(modifiers=['Control']);assert set(p.evaluate('qaNavState().graphSelection'))==set(ids)
 before=model(p);s=center(p,c);r=box(p,'.graph-chapter-band[data-graph-zone="0"]');t=(s[0],r['y']+r['h']/2)
 start(p,s,t);hit=p.evaluate('xy=>qaDragTarget(...xy)',t);assert hit['ids']==ids and hit['zone']==0,(hit,s,t)
 assert model(p)==before;p.mouse.up();p.wait_for_timeout(450);clean(p);after=model(p)
 assert after['graphChapterAssignments']=={k:v for k,v in before['graphChapterAssignments'].items() if k not in ids},(hit,after['graphChapterAssignments'])
 assert all(after['graphChapterGapPlacement'][id]=={'after':None,'before':'qa-chapter-01'} for id in ids)
 assert all(after[k]==before[k] for k in ('events','chapters','tracks','graphTrackOrders','graphRelations'))
 pin=p.evaluate('window.qaLastPin');assert pin['id']==ids[1],('grabbed tile camera anchor',pin,ids[1])
 log('GRAF equal group: committed gap placement and grabbed tile camera anchor',{'ids':ids,'pin':pin});p.close()
 # The same gesture, but a peer of the group remains in its old chapter.
 # Conflict confirmation must retain the grabbed ID; cancellation must be atomic.
 p=setup(b,h);ids=['qa-event-alpha-01','qa-event-atlas-01'];a=f'.tile[data-event="{ids[0]}"]';c=f'.tile[data-event="{ids[1]}"]'
 p.locator(a).click();p.locator(c).click(modifiers=['Control']);assert set(p.evaluate('qaNavState().graphSelection'))==set(ids)
 before=model(p);s=center(p,c);r=box(p,'.graph-chapter-band[data-graph-zone="0"]');t=(s[0],r['y']+r['h']/2)
 start(p,s,t);p.mouse.up();dialog=p.locator('.graph-conflict-dialog');dialog.wait_for();assert model(p)==before
 dialog.locator('[data-graph-conflict="cancel"]').click();clean(p);assert model(p)==before
 start(p,s,t);p.mouse.up();dialog.wait_for();assert model(p)==before
 dialog.locator('.graph-conflict-choice input[value="0"]').check();dialog.locator('[data-graph-conflict="apply"]').click();p.wait_for_timeout(450);clean(p);assert dialog.count()==0
 after=model(p);assert after['graphChapterAssignments']=={k:v for k,v in before['graphChapterAssignments'].items() if k not in ids}
 assert after['graphRelations']==before['graphRelations'][1:] and all(after[k]==before[k] for k in ('events','chapters','tracks','graphTrackOrders'))
 assert all(after['graphChapterGapPlacement'][id]=={'after':None,'before':'qa-chapter-01'} for id in ids)
 pin=p.evaluate('window.qaLastPin');assert pin['id']==ids[1],('conflict-confirmed camera anchor',pin,ids[1])
 log('GRAF group conflict: cancel, explicit repair, grabbed tile camera anchor',{'ids':ids,'pin':pin});p.close()
 # Existing FENIKS four-event sequence, with no external relations. Drag to the empty thread.
 for scale in [1,.8,1.25]:
  p=setup(b,h);p.evaluate('s=>document.querySelector(".app").style.zoom=String(s)',scale);p.wait_for_timeout(120)
  ids=['qa-seq-11-a'+str(i) for i in range(1,5)];sel=f'.tile[data-event="{ids[1]}"]';p.locator(sel).scroll_into_view_if_needed();p.wait_for_timeout(150)
  s=center(p,sel);r=box(p,'.graph-board .empty-lane[data-empty-track="qa-empty"]');t=(r['x']+r['w']/2,s[1]);assert p.evaluate('xy=>!!document.elementFromPoint(...xy)?.closest(".graph-board .empty-lane[data-empty-track=qa-empty]")',t),(scale,s,t)
  before=model(p);start(p,s,t);hit=p.evaluate('xy=>qaDragTarget(...xy)',t);assert hit['ids']==ids and hit['track']=='qa-empty' and hit['before'] is None,(scale,hit)
  assert p.locator('.sequence-drop-guide').count()==1 and p.locator('.tile.dragging').count()==len(ids),scale
  ghost=p.locator('.dm-board-drag-group')
  assert ghost.locator('.dm-board-drag-ghost').count()==len(ids) and ghost.evaluate("n=>n.inert&&!n.querySelector('[id],[data-event],[data-action]')"),scale
  grabbed=ghost.locator('.dm-board-drag-ghost').nth(1).bounding_box()
  assert abs(grabbed['x']+grabbed['width']/2-t[0])<=1 and abs(grabbed['y']+grabbed['height']/2-t[1])<=1,(scale,grabbed,t)
  assert model(p)==before;p.keyboard.press('Escape');p.mouse.up();p.wait_for_timeout(350);clean(p);assert model(p)==before
  start(p,s,t);p.mouse.up();p.wait_for_timeout(450);clean(p);after=model(p)
  assert after['graphTrackOrders']['qa-empty']==ids,(scale,after['graphTrackOrders']['qa-empty'])
  assert after['graphTrackOrders']['qa-alpha']==[x for x in before['graphTrackOrders']['qa-alpha'] if x not in ids]
  assert after['events']==before['events'] and after['graphRelations']==before['graphRelations'] and after['graphChapterAssignments']==before['graphChapterAssignments'],scale
  geometry=p.evaluate('''ids=>{const ns=ids.map(id=>document.querySelector(`[data-graph-event="${id}"]`).getBoundingClientRect());return Math.max(...ns.slice(1).map((r,i)=>Math.abs(r.top-ns[i].bottom)+Math.abs(r.left-ns[i].left)))}''',ids);assert geometry<=1,(scale,geometry)
  log('GRAF sequence: preview, Escape, move, contiguous geometry',{'zoom':scale,'ids':ids,'gap':geometry});p.close()
 assert not errors,errors

def graph_mixed_groups(b,h):
 h=h.replace('function resolveDropTarget(', "window.qaDragTarget=(x,y)=>{const d=__dmImports['06-core-state'].drag;const target=resolveDropTarget({target:document.elementFromPoint(x,y),clientX:x,clientY:y});return {ids:d?.ids,sequence:d?.sequence,before:target?.before,zone:target?.zone,track:target?.track}};function resolveDropTarget(",1)
 p=setup(b,h)
 def model():
  m=p.evaluate('qaState()');return {k:m[k] for k in ('events','chapters','tracks','graphTrackOrders','graphRelations','graphChapterAssignments','graphChapterGapPlacement')}
 def center(sel):
  r=box(p,sel);return (r['x']+r['w']/2,r['y']+r['h']/2)
 def start(s,t):
  p.mouse.move(*s);p.mouse.down();p.mouse.move(s[0]+15,s[1]+15,steps=5);p.mouse.move(*t,steps=12);p.mouse.move(*t);p.wait_for_timeout(90)
 def clean():
  assert p.locator('.dragging,.drop,.is-drop-target,.dm-board-drag-group,.dm-grid-drag-ghost,.sequence-drop-guide').count()==0
 chain=['qa-seq-11-a'+str(i) for i in range(1,5)];other='qa-seq-11-b1';pre='qa-seq-11-pre';ids=chain+[other,pre]
 a=f'.tile[data-event="{chain[1]}"]';c=f'.tile[data-event="{other}"]'
 p.locator(c).click();p.locator(f'.tile[data-event="{pre}"]').click(modifiers=['Control']);p.locator(a).click(modifiers=['Control']);p.wait_for_timeout(180)
 before=model();s=center(a);r=box(p,a);t=(s[0],r['y']+r['h']/4);start(s,t)
 hit=p.evaluate('xy=>qaDragTarget(...xy)',t);assert set(hit['ids'])==set(ids),hit
 assert p.locator('.sequence-drop-guide').count()==0,('mixed group must not show lane insertion',hit)
 assert set(p.locator('.tile.dragging').evaluate_all('ns=>ns.map(n=>n.dataset.event)'))==set(ids),hit
 assert model()==before;p.keyboard.press('Escape');p.mouse.up();p.wait_for_timeout(300);clean();assert model()==before
 log('GRAF mixed group: entire selection marked, no sequence insertion, Escape atomic',hit)
 # Drop into the same chapter is rejected, not a partial sequence move.
 start(s,t);p.mouse.up();p.wait_for_timeout(350);clean();assert model()==before
 log('GRAF mixed group: same zone leaves all events unchanged')
 # Move the chain and the independent event as a single chapter assignment.
 zone=hit['zone'];band=f'.graph-chapter-band[data-graph-zone="{zone-1}"]'
 r=box(p,band);t=(s[0],r['y']+r['h']/2);assert 80<t[1]<800,(s,t,r)
 start(s,t);hit=p.evaluate('xy=>qaDragTarget(...xy)',t);assert set(hit['ids'])==set(ids) and hit['zone']==zone-1,hit
 assert p.locator('.sequence-drop-guide').count()==0 and model()==before
 p.mouse.up();p.wait_for_timeout(450);clean();after=model()
 assert after['graphChapterAssignments']=={k:v for k,v in before['graphChapterAssignments'].items() if k not in ids},(hit,after['graphChapterAssignments'])
 assert all(after['graphChapterGapPlacement'][id]=={'after':'qa-reg-chapter-10','before':'qa-reg-chapter-11'} for id in ids)
 assert all(after[k]==before[k] for k in ('events','chapters','tracks','graphTrackOrders','graphRelations'))
 log('GRAF mixed group: atomic gap move, unchanged sequences and other events',{'ids':ids,'zone':zone-1});p.close()
 # A zone-only move must not be blocked by the position inside another sequence.
 p=setup(b,h);p.set_viewport_size({'width':1440,'height':1150})
 p.evaluate('()=>document.querySelector(".app").style.zoom="0.8"');p.wait_for_timeout(120)
 post='qa-seq-11-post';ids=chain+[other,post];a=f'.tile[data-event="{chain[-1]}"]'
 p.locator(c).click();p.locator(f'.tile[data-event="{post}"]').click(modifiers=['Control']);p.locator(a).click(modifiers=['Control'])
 dest='.tile[data-event="qa-seq-12-a2"]'
 # Center both endpoints inside the actual scrollport. Staying outside the
 # edge-scroll zones makes the sequence insertion hit stable during the drag.
 p.evaluate('''([src,dst])=>{
  const scroll=document.querySelector('.upper-scroll'),v=scroll.getBoundingClientRect();
  const a=document.querySelector(src).getBoundingClientRect(),b=document.querySelector(dst).getBoundingClientRect();
  const y=(a.top+a.height/2+b.top+b.height/4)/2;
  scroll.scrollTo({top:scroll.scrollTop+(y-v.top-v.height/2)/(scroll.currentCSSZoom||1),behavior:'instant'});
 }''',[a,dest])
 p.wait_for_timeout(100)
 s=center(a);r=box(p,dest);t=(r['x']+r['w']/2,r['y']+r['h']/4)
 v=box(p,'.upper-scroll');edge=p.evaluate("qaTokens.length('--dm-drag-edge-zone')")
 assert v['y']+edge<s[1]<v['bottom']-edge-16 and v['y']+edge<t[1]<v['bottom']-edge,(s,t,v,edge)
 before=model();start(s,t);hit=p.evaluate('xy=>qaDragTarget(...xy)',t);assert set(hit['ids'])==set(ids) and hit['before']=='qa-seq-12-a2',hit
 assert p.locator('.sequence-drop-guide').count()==0 and model()==before
 p.mouse.up();p.wait_for_timeout(450);clean();after=model();expected={**before['graphChapterAssignments'],**dict.fromkeys(ids,'qa-reg-chapter-12')}
 assert after['graphChapterAssignments']==expected,(hit,[k for k in ids if after['graphChapterAssignments'].get(k)!=expected[k]])
 assert all(after[k]==before[k] for k in ('events','chapters','tracks','graphTrackOrders','graphRelations','graphChapterGapPlacement'))
 log('GRAF mixed group: chapter move over interior of unrelated sequence',hit);p.close();assert not errors,errors

def board_interactions(b,h):
 def model(p):
  s=p.evaluate('qaState()')
  return {key:s.get(key) for key in ('events','chapters','graphTrackOrders','graphRelations','graphChapterAssignments','graphChapterGapPlacement')}
 def tile(p,id):
  return p.locator('.tile[data-event="'+id+'"]')
 def enabled_focus(n):
  assert n.evaluate('n=>document.activeElement===n')
 for mode in ('graph','grid'):
  p=setup(b,h)
  if mode=='grid':
   migration(p);p.evaluate('qaPlainGrid()')
  first,second='qa-event-atlas-01','qa-event-alpha-01'
  a,c=tile(p,first),tile(p,second)
  a.click();c.click(modifiers=['Control']);assert p.evaluate('qaNavState().graphSelection')==[first,second]
  c.focus();p.keyboard.press('Shift+F10');menu=p.locator('.context-menu')
  menu.wait_for();enabled_focus(menu.locator('[data-menu="edit"]'))
  assert '(2)' in menu.locator('[data-menu="delete"]').inner_text()
  p.keyboard.press('Escape');assert menu.count()==0;enabled_focus(c)
  assert p.evaluate('qaNavState().graphSelection')==[first,second]
  p.keyboard.press('F2');editor=c.locator('textarea');enabled_focus(editor)
  before=model(p);editor.fill('Tekst anulowany');p.keyboard.press('Escape')
  assert c.locator('textarea').count()==0 and model(p)==before
  enabled_focus(c)
  p.keyboard.press('Escape');a.click();c.click(modifiers=['Control']);p.keyboard.press('Delete')
  assert all(id not in model(p)['events'] for id in (first,second))
  p.keyboard.press('Control+z')
  assert model(p)==before
  log(mode+' keyboard menu, focus, edit cancel and batch delete undo');p.close()
  p=setup(b,h)
  if mode=='grid':
   migration(p);p.evaluate('qaPlainGrid()')
  event_id='qa-seq-11-a2' if mode=='graph' else first
  a=tile(p,event_id);a.scroll_into_view_if_needed();a.click()
  before=model(p);p.keyboard.press('Control+c');p.keyboard.press('Control+v')
  p.wait_for_function('count=>Object.keys(qaState().events).length===count',arg=len(before['events'])+1)
  after=model(p);new_id=next(iter(set(after['events'])-set(before['events'])))
  assert after['events'][new_id]==before['events'][event_id]
  assert all(after['events'][id]==value for id,value in before['events'].items())
  assert p.evaluate('qaNavState().selected')=={'type':'event','id':new_id}
  if mode=='graph':
   order=after['graphTrackOrders']['qa-alpha']
   assert order[order.index('qa-seq-11-a4')+1]==new_id,order[order.index('qa-seq-11-a4')-3:]
   assert before['graphRelations']==after['graphRelations']
   assert before['graphChapterAssignments'][event_id]==after['graphChapterAssignments'][new_id]
  else:
   places=[(ch['id'],i,track) for ch in after['chapters'] for i,row in enumerate(ch['rows']) for track,ids in row['cells'].items() if new_id in ids]
   assert len(places)==1 and places[0][2]=='qa-atlas',places
  p.keyboard.press('Control+x')
  assert new_id not in model(p)['events']
  p.keyboard.press('Control+v')
  p.wait_for_function('count=>Object.keys(qaState().events).length===count',arg=len(before['events'])+1)
  pasted=model(p);replacement=next(iter(set(pasted['events'])-set(before['events'])))
  assert replacement!=new_id and pasted['events'][replacement]==before['events'][event_id]
  log(mode+' clipboard copy, cut and paste retain event data and placement');p.close()
  p=setup(b,h)
  if mode=='grid':
   migration(p);p.evaluate('qaPlainGrid()')
  action=p.locator('[data-action="toggle-column-compact"]')
  action.focus();p.keyboard.press('Enter');enabled_focus(action)
  p.set_viewport_size({'width':1280,'height':820});p.wait_for_timeout(120);enabled_focus(action)
  log(mode+' focus retained after layout change and resize');p.close()
  p=setup(b,h)
  if mode=='grid':
   migration(p);p.evaluate('qaPlainGrid()')
  a=tile(p,first);a.scroll_into_view_if_needed();p.wait_for_timeout(90)
  r=a.bounding_box();x,y=r['x']+r['width']/2,r['y']+r['height']/2
  assert p.evaluate("([x,y,id])=>document.elementFromPoint(x,y)?.closest('.tile')?.dataset.event===id",[x,y,first]),(mode,x,y)
  top,left,limit=p.evaluate('''()=>{const scroll=document.querySelector('.upper-scroll'),rail=document.querySelector('.h-rail');return [scroll.scrollTop,rail.scrollLeft,rail.scrollWidth-rail.clientWidth]}''')
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+18,y+14,steps=6)
  ghost=p.locator('.dm-board-drag-ghost');ghost.wait_for()
  before=model(p)
  p.mouse.wheel(0,125)
  p.wait_for_function('top=>document.querySelector(".upper-scroll").scrollTop>top+60',arg=top)
  p.keyboard.down('Shift');p.mouse.wheel(0,125 if left<limit/2 else -125);p.keyboard.up('Shift')
  p.wait_for_function('left=>Math.abs(document.querySelector(".h-rail").scrollLeft-left)>60',arg=left)
  assert ghost.count()==1 and model(p)==before
  p.keyboard.press('Escape');p.mouse.up()
  assert ghost.count()==0 and not p.locator('.dm-drop-target,.dm-drop-guide,.dragging').count() and model(p)==before
  log(mode+' wheel and Shift-wheel update active drag, Escape cancels');p.close()
 p=setup(b,h);migration(p);p.evaluate('qaPlainGrid()')
 before=model(p)
 source='qa-event-atlas-01'
 chapter=next(ch for ch in before['chapters'] if any(source in ids for row in ch['rows'] for ids in row['cells'].values()))
 index=next(i for i,row in enumerate(chapter['rows']) if any(source in ids for ids in row['cells'].values()))+2
 boundary=chapter['rows'][index-1]['id']
 gap=p.locator('[data-gap][data-ch="'+chapter['id']+'"][data-at="'+str(index)+'"][data-track="qa-alpha"]').first
 r=tile(p,source).bounding_box();g=gap.bounding_box()
 assert r and g and g['y']+g['height']<p.viewport_size['height'],(r,g)
 x,y=r['x']+r['width']/2,r['y']+r['height']/2
 p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+18,y+14,steps=6)
 p.mouse.move(g['x']+g['width']/2,g['y']+g['height']/2,steps=10)
 assert 'dm-drop-target' in gap.get_attribute('class')
 p.mouse.up()
 rows=next(ch['rows'] for ch in model(p)['chapters'] if ch['id']==chapter['id'])
 at=next(i for i,row in enumerate(rows) if source in row['cells'].get('qa-alpha',[]))
 assert at>0 and rows[at-1]['id']==boundary,(index,at,rows[at-1]['id'],boundary)
 log('grid drop retains the indicated row boundary');p.close()
 assert not errors,errors

if '--board-interactions' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);browser_version=b.version;board_interactions(b,html);b.close()
 stage0_evidence('board-interactions',html);sys.exit(0)

if '--graph-mixed-groups' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);graph_mixed_groups(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'graph-mixed-groups.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

def shared_rail_actions(b,h,reference=None):
 def hooks(src):
  return src.replace('function graphLayoutAll(previousScroll=null){','window.qaRailRelayout=()=>graphLayoutAll();function graphLayoutAll(previousScroll=null){',1)
 pages=[setup(b,hooks(h))]+([setup(b,hooks(reference))] if reference else [])
 def check(selector,kind,theme):
  vals=[]
  for i,p in enumerate(pages):
   n=p.locator(selector).first;n.scroll_into_view_if_needed();p.mouse.move(600,60)
   r=n.evaluate('''n=>{const s=getComputedStyle(n),i=n.querySelector('svg'),v=getComputedStyle(i),r=n.getBoundingClientRect();return {common:n.classList.contains('dm-rail-action'),type:n.type,label:n.getAttribute('aria-label'),role:n.dataset.action||'',at:n.dataset.at||'',side:n.dataset.chapterSide||'',popup:n.getAttribute('aria-haspopup'),expanded:n.getAttribute('aria-expanded'),icon:i.outerHTML,w:r.width,h:r.height,fill:s.backgroundColor,color:s.color,border:s.borderTopWidth,iconW:v.width,iconH:v.height}}''')
   assert r['type']=='button' and r['label'] and r['w']>0 and r['h']>0 and r['iconW']==r['iconH'],(kind,r)
   if i==0:assert r['common'],(kind,r)
   del r['common'];vals.append(r)
  if reference:assert vals[0]==vals[1],(theme,kind,vals)
  log('shared rail '+kind+' '+theme,{'baseline':bool(reference)})
  return vals[0]
 for theme in ('dark','light'):
  for p in pages:p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
  assert check('.graph-rail-boundary-add','graph boundary',theme)['role']=='graph-insert-chapter'
  for p in pages:
   t=p.locator('.graph-node[data-graph-zone="1"] .tile').first;t.scroll_into_view_if_needed();t.click();p.wait_for_timeout(100)
  assert check('.graph-rail-selection button','graph selection',theme)['role']=='graph-rail-create'
 p=pages[0]
 result=p.evaluate('''()=>{const r=document.querySelector('.graph-chapter-rail'),btn=r.querySelector('.graph-rail-boundary-add'),mark=r.querySelector('.graph-rail-inspector-mark'),selection=r.querySelector('.graph-rail-selection');btn.focus({preventScroll:true});qaRailRelayout();return {button:btn===r.querySelector('.graph-rail-boundary-add'),mark:!!mark&&mark===r.querySelector('.graph-rail-inspector-mark'),selection:!!selection&&selection===r.querySelector('.graph-rail-selection'),focus:document.activeElement===btn}}''')
 assert all(result.values()),result;log('rail keyed reconciliation preserves focus and overlays',result)
 before=p.evaluate('qaState()');p.keyboard.press('Enter');p.wait_for_function('n=>qaState().graphChapters.length===n',arg=len(before['graphChapters'])+1);assert p.evaluate('qaState().events')==before['events'];log('graph boundary keyboard insertion')
 for q in pages:q.close()
 pages=[setup(b,hooks(h))]+([setup(b,hooks(reference))] if reference else [])
 for q in pages:migration(q)
 for theme in ('dark','light'):
  for q in pages:q.evaluate('t=>document.documentElement.dataset.theme=t',theme)
  assert check('.grid-chapter-zone:not(.migration-gap) .grid-rail-add','grid boundary',theme)['at']=='0'
  r=check('.migration-gap-empty:not(.dm-gap-expanded) .grid-empty-gap-plus','grid gap',theme);assert r['popup']=='true' and r['expanded']=='false'
 p=pages[0];plus=p.locator('.grid-chapter-zone:not(.migration-gap) .grid-rail-add').first;plus.scroll_into_view_if_needed();plus.hover();p.locator('.dm-insertion-preview:not([hidden])').wait_for();before=p.evaluate('qaState()');plus.click();p.wait_for_function('n=>qaState().chapters.length===n',arg=len(before['chapters'])+2);assert p.evaluate('qaState().events')==before['events'];log('grid boundary click splits chapter')
 for q in pages:q.close()
 assert not errors,errors

def insertion_preview(b,h):
 from PIL import Image
 from io import BytesIO
 p=setup(b,h)
 def model():
  state=p.evaluate('qaState()');return {k:v for k,v in state.items() if k not in ('activeTimeMs','totalTimeMs')}
 for mode in ('graph','grid'):
  if mode=='grid':
   t=p.locator('.graph-node[data-graph-zone="1"] .tile').first;t.scroll_into_view_if_needed();t.click();p.wait_for_timeout(120)
   plus=p.locator('.graph-rail-selection button');plus.scroll_into_view_if_needed();plus.hover()
   group=p.locator('.graph-chapter-preview[data-preview-active=selection]:not([hidden])');group.wait_for(timeout=3000)
   assert p.locator('.graph-node.graph-chapter-preview-member').count()>0 and not p.locator('.dm-insertion-preview:not([hidden])').count()
   p.mouse.move(600,60);assert not group.count() and not p.locator('.graph-node.graph-chapter-preview-member').count()
   log('graph selection preview remains independent')
   migration(p)
  for theme in ('dark','light'):
   p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   selectors=['.graph-rail-boundary-add'] if mode=='graph' else ['.grid-chapter-zone:not(.migration-gap) .grid-rail-add','.migration-gap-empty:not(.dm-gap-expanded) .grid-empty-gap-plus']
   for selector in selectors:
    plus=p.locator(selector).first;plus.scroll_into_view_if_needed();p.mouse.move(600,60);before=model()
    owner=plus.locator('xpath=ancestor::section[1]')
    band=owner.locator(':scope > .dm-insertion-preview')
    preview=owner.locator(':scope > .dm-insertion-preview:not([hidden])')
    assert band.count()==1 and band.get_attribute('aria-hidden')=='true' and band.is_hidden(),(mode,theme,selector)
    original=band.element_handle()
    plus.hover();preview.wait_for(timeout=2000);p.wait_for_timeout(120)
    info=preview.evaluate('''n=>{const r=n.getBoundingClientRect(),owner=n.parentElement,rail=owner.querySelector('.graph-chapter-rail,.grid-chapter-rail'),s=getComputedStyle(n);return {r:r.toJSON(),rail:rail.getBoundingClientRect().toJSON(),owner:owner.getBoundingClientRect().toJSON(),border:s.borderTopStyle,bottom:s.borderBottomStyle,topWidth:s.borderTopWidth,bottomWidth:s.borderBottomWidth,text:n.textContent,children:n.childElementCount,pointer:s.pointerEvents}}''')
    r=info['r'];rail=info['rail'];owner=info['owner'];assert abs(r['left']-owner['left'])<=1 and abs(r['width']-owner['width'])<=1 and abs(r['height']-18)<=1,info
    assert plus.evaluate('b=>{const r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}'),(mode,theme,selector,'action obscured')
    if mode=='grid':assert abs(r['top']-box(p,selector)['y'])<=1,info
    fill=(25,45,70) if theme=='dark' else (166,177,190);edge=(174,197,223) if theme=='dark' else (53,111,174)
    img=Image.open(BytesIO(p.screenshot(animations='disabled'))).convert('RGB');y=math.floor(r['top']+r['height']/2)
    xs=[math.floor(r['left']+15),math.floor(rail['left']+3),math.floor(rail['right']-3),math.floor(rail['right']+10),math.floor(r['right']-15)]
    def close(a,b):return max(abs(x-y) for x,y in zip(a,b))<=3
    assert all(close(img.getpixel((x,y)),fill) for x in xs),(mode,theme,selector,[(x,img.getpixel((x,y))) for x in xs],fill)
    glyph=plus.locator('svg').evaluate('''n=>{
     const r=n.getBoundingClientRect(),ctx=document.createElement('canvas').getContext('2d');
     ctx.fillStyle=getComputedStyle(n).stroke;ctx.fillRect(0,0,1,1);
     return {x:r.x+r.width/2,y:r.y+r.height/2,ink:[...ctx.getImageData(0,0,1,1).data].slice(0,3)};
    }''')
    x=math.floor(glyph['x']);center=math.floor(glyph['y'])
    colors=[img.getpixel((u,v)) for u in range(x-1,x+2) for v in range(center-1,center+2)]
    # A thin SVG stroke can straddle pixel boundaries. It must still move the
    # sampled color from the band toward the glyph by a visible amount.
    ink=glyph['ink'];distance=max(abs(a-b) for a,b in zip(fill,ink))
    assert distance>0 and any(max(abs(a-b) for a,b in zip(pixel,ink))<=.55*distance for pixel in colors),(mode,theme,selector,'plus paint',glyph,colors)
    assert info['border']==info['bottom']=='dashed' and info['topWidth']==info['bottomWidth']=='1px' and not info['text'] and not info['children'] and info['pointer']=='none',info
    # Dashed edge on both sides of the rail, in actual painted pixels.
    for yy in (round(r['top']),round(r['bottom'])-1):
     for start in (round(r['left'])+10,round(rail['right'])+10,round(r['right'])-60):
      line=[img.getpixel((x,yy)) for x in range(start,start+40)]
      assert any(close(c,edge) for c in line) and any(close(c,fill) for c in line),(mode,theme,selector,yy,start,line)
    assert model()==before
    p.mouse.move(600,60);assert not preview.count(),(mode,theme,'pointerout')
    plus.focus();preview.wait_for(timeout=2000);p.keyboard.press('Escape');assert not preview.count(),(mode,theme,'Escape')
    plus.evaluate('n=>n.blur()')
    # Focus again, then blur the actual action.
    plus.focus();preview.wait_for(timeout=2000);plus.evaluate('n=>n.blur()');assert not preview.count(),(mode,theme,'focusout')
    assert band.evaluate('(n,original)=>n===original && n.hidden && !n.style.top && !n.style.height',original),(mode,theme,selector)
    original.dispose()
    after=model();assert after==before,{k:(before.get(k),after.get(k)) for k in before.keys()|after.keys() if before.get(k)!=after.get(k)}
    log('insertion preview '+mode+' '+theme+' '+selector,{'fill':fill,'edge':edge,'pixelSamples':254,'plusVisible':True,'pointerAndKeyboard':True})
 p.close();assert not errors,errors

def navigation_contract(b,h,smooth=False):
 p=setup(b,h)
 def geometry(id,search,mode):
  # Residual distance to the independently specified anchor, respecting actual scroll limits.
  result=p.evaluate("""({id,search,mode})=>{const s=document.querySelector('.upper-scroll'),rail=document.querySelector('.h-rail'),tile=document.querySelector('.tile[data-event="'+CSS.escape(id)+'"]'),n=!search&&mode==='graph'?tile.closest('.graph-node'):tile,m=n.closest('.chapter-middle'),r=n.getBoundingClientRect(),v=s.getBoundingClientRect(),mr=m.getBoundingClientRect();const error=(cur,max,d,scale)=>Math.abs(cur-Math.min(max,Math.max(0,cur+d/scale)));const sy=s.currentCSSZoom||1,sx=rail.currentCSSZoom||1;return {y:error(s.scrollTop,s.scrollHeight-s.clientHeight,r.top+(search?0:r.height/2)-v.top-s.clientHeight*sy*(search?.34:.5),sy),x:error(rail.scrollLeft,rail.scrollWidth-rail.clientWidth,r.left+(search?0:r.width/2)-mr.left-m.clientWidth*sx*(search?.40:.5),sx),sy,sx,visible:r.bottom>v.top&&r.top<v.bottom&&r.right>mr.left&&r.left<mr.right}}""",{'id':id,'search':search,'mode':mode})
  assert result['x']<=2 and result['y']<=2 and result['visible'],(mode,id,search,result)
  return result
 for mode in ('graph','grid-vertical','grid-horizontal'):
  if mode=='grid-vertical':migration(p);p.evaluate('qaPlainGrid()')
  p.evaluate('mode=>qaMode(mode,0,false)','horizontal' if mode=='grid-horizontal' else 'vertical');p.wait_for_timeout(120)
  for scale in (1,1.25):
   p.evaluate('scale=>{document.getElementById("qa-nav-zoom")?.remove();const style=document.createElement("style");style.id="qa-nav-zoom";style.textContent=".app{zoom:"+scale+"}";document.head.append(style)}',scale)
   id='qa-seq-13-a5';p.evaluate('qaHideTarget',id);p.wait_for_timeout(100)
   assert p.locator(f'.tile[data-event="{id}"]').count()==0,(mode,'not hidden')
   nav=p.locator('[data-graph-navigator]')
   if not nav.is_visible():click(p,'graph-nav-toggle')
   before=p.evaluate('qaState()');p.keyboard.press('Control+f');p.locator('.search-input').fill(before['events'][id]['text']);p.locator(f'[data-search-result="{id}"]').click();p.wait_for_timeout(250)
   assert p.evaluate('qaNavState()')['selected']=={'type':'event','id':id},(mode,p.evaluate('qaNavState()'),errors)
   r=geometry(id,True,mode);assert abs(r['sy']-scale)<.001 and abs(r['sx']-scale)<.001,r
   log('search reveals and anchors '+mode,{'scale':scale,**r})
   nav=p.locator('[data-graph-navigator]')
   if not nav.is_visible():click(p,'graph-nav-toggle')
   target=nav.locator('.graph-nav-mini-node:not(.is-primary)').first;target_id=target.get_attribute('data-graph-nav-go');assert target_id and target_id!=id
   p.evaluate('([id,grid])=>qaHideTarget(id,grid)',[target_id,mode!='graph']);p.wait_for_timeout(120)
   assert not p.locator(f'.tile[data-event="{target_id}"]').is_visible(),(mode,'minimap target not hidden')
   if smooth:
    p.emulate_media(reduced_motion='no-preference')
    p.evaluate('''()=>{window.qaNavScrolls=[];let old=null;window.qaNavProbe=setInterval(()=>{const s=document.querySelector('.upper-scroll'),r=document.querySelector('.h-rail');if(old!==s){qaNavScrolls=[];old=s}qaNavScrolls.push([s.scrollTop,r.scrollLeft])},16)}''')
   nav.locator(f'[data-graph-nav-go="{target_id}"]').click();p.wait_for_function('id=>qaNavState().arrival===id',arg=target_id)
   if smooth:
    p.wait_for_timeout(1450);samples=p.evaluate('()=>{clearInterval(qaNavProbe);return qaNavScrolls}')
    assert max(abs(samples[-1][i]-samples[0][i]) for i in (0,1))>20 and len(set(map(tuple,samples)))>=3 and len(set(map(tuple,samples[-5:])))==1,(mode,scale,samples)
    log('smooth minimap scroll samples '+mode,{'scale':scale,'distinct':len(set(map(tuple,samples))),'start':samples[0],'end':samples[-1]})
   else:p.wait_for_timeout(120)
   r=geometry(target_id,False,mode);assert p.evaluate('qaNavState()')['selected']=={'type':'event','id':id},(mode,p.evaluate('qaNavState()'),errors)
   log('minimap centers without changing selection '+mode,{'scale':scale,**r})
   if smooth:p.emulate_media(reduced_motion='reduce')
   after=p.evaluate('qaState()');assert all(before.get(k)==after.get(k) for k in ('events','chapters','tracks','graphRelations','graphTrackOrders','graphChapters')),(mode,'content changed')
  p.evaluate('document.getElementById("qa-nav-zoom")?.remove()')
 p.close();assert not errors,errors

def navigator_stage6(b,h):
 def tile(p,id):
  return p.locator('.tile[data-event="'+id+'"]')
 def nav_button(p,id):
  return p.locator('[data-graph-nav-go="'+id+'"]')
 def open_nav(p):
  nav=p.locator('[data-graph-navigator]')
  if not nav.is_visible():click(p,'graph-nav-toggle')
  return nav
 def state(p):
  story=p.evaluate('qaState()')
  return {k:story.get(k) for k in ('events','chapters','tracks','graphRelations','graphTrackOrders','graphChapters')}
 for mode in ('graph','grid-vertical','grid-horizontal'):
  p=setup(b,h)
  if mode!='graph':
   migration(p);p.evaluate('qaPlainGrid()')
   p.evaluate('mode=>qaMode(mode,0,false)','horizontal' if mode=='grid-horizontal' else 'vertical')
  root_id='qa-event-atlas-01'
  n=tile(p,root_id);n.scroll_into_view_if_needed();n.click()
  nav=open_nav(p)
  snapshot=state(p)
  p.evaluate('qaHideTarget',root_id)
  p.wait_for_timeout(140)
  assert tile(p,root_id).count()==0,(mode,'root visible under filter')
  primary=nav_button(p,root_id)
  assert primary.count()==1 and 'is-primary' in primary.get_attribute('class'),(mode,'hidden root absent')
  primary.focus();p.keyboard.press('Enter')
  p.wait_for_function('id=>qaNavState().arrival===id',arg=root_id)
  assert tile(p,root_id).is_visible() and primary.get_attribute('aria-current')=='true'
  assert primary.evaluate('n=>document.activeElement===n'),(mode,'focus after reveal')
  assert p.evaluate('qaNavState()')['selected']=={'type':'event','id':root_id}
  log(mode+' minimap keeps filtered primary, reveals it and restores keyboard focus')
  target=nav.locator('.graph-nav-mini-node:not(.is-primary)').first
  target_id=target.get_attribute('data-graph-nav-go')
  marker=target.element_handle()
  target.focus();p.keyboard.press('Enter')
  p.wait_for_function('id=>qaNavState().arrival===id',arg=target_id)
  assert marker.evaluate("n=>n.isConnected&&n===document.activeElement&&n.getAttribute('aria-current')==='true'"),mode
  assert nav.locator('[aria-current=true]').count()==1
  assert tile(p,target_id).evaluate("n=>n.classList.contains('is-navigation-target')")
  log(mode+' minimap changes current marker without replacing the button')
  p.keyboard.press('Control+f');search=p.locator('.search-input')
  search.fill(snapshot['events'][root_id]['text'])
  search.press('Enter')
  p.wait_for_function('id=>document.activeElement?.dataset.event===id',arg=root_id)
  assert p.evaluate('qaNavState()')['arrival'] is None and state(p)==snapshot,mode
  assert nav_button(p,root_id).get_attribute('aria-current')=='true'
  log(mode+' search enters the same navigation path and focuses the result');p.close()
  p=setup(b,h)
  if mode!='graph':
   migration(p);p.evaluate('qaPlainGrid()')
   p.evaluate('mode=>qaMode(mode,0,false)','horizontal' if mode=='grid-horizontal' else 'vertical')
  far='qa-seq-13-a5'
  target=tile(p,far);target.scroll_into_view_if_needed();target.click();open_nav(p)
  p.evaluate('()=>{const s=document.querySelector(".upper-scroll");s.scrollTo({top:0,behavior:"instant"})}')
  p.emulate_media(reduced_motion='no-preference')
  nav_button(p,far).click()
  p.wait_for_function('id=>qaNavState().arrival===id&&document.querySelector(".upper-scroll").scrollTop>8',arg=far)
  at=p.evaluate("""id=>{
   document.querySelector('.tile[data-event="'+id+'"]').click();
   return document.querySelector('.upper-scroll').scrollTop;
  }""",root_id)
  p.wait_for_timeout(800)
  settled=p.locator('.upper-scroll').evaluate('n=>n.scrollTop')
  assert abs(at-settled)<=2 and p.evaluate('qaNavState()')['arrival'] is None,(mode,at,settled)
  assert p.evaluate('qaNavState()')['selected']=={'type':'event','id':root_id}
  log(mode+' newer selection interrupts a smooth navigation scroll');p.close()
 assert not errors,errors

if '--navigator-stage6' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);browser_version=b.version;navigator_stage6(b,html);b.close()
 stage0_evidence('navigator-stage6',html);sys.exit(0)

if '--navigation-contract' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);navigation_contract(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 and not sys.argv[2].startswith('--') else html,'--smooth' in sys.argv);b.close()
 (out/('navigation-smooth.json' if '--smooth' in sys.argv else 'navigation-contract.json')).write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

def selection_contract(b,h):
 p=setup(b,h)
 for mode in ('graph','grid-vertical','grid-horizontal'):
  if mode=='grid-vertical':migration(p);p.evaluate('qaPlainGrid()')
  p.evaluate('mode=>qaMode(mode,0,false)','horizontal' if mode=='grid-horizontal' else 'vertical');p.wait_for_timeout(120)
  nav=p.locator('[data-graph-navigator]')
  if not nav.is_visible():click(p,'graph-nav-toggle')
  a,c=p.locator('.tile[data-event]').evaluate_all('ns=>[...new Set(ns.map(n=>n.dataset.event))].slice(0,2)')
  def choose(id,modifiers=[]):
   t=p.locator(f'.tile[data-event="{id}"]').first;t.scroll_into_view_if_needed();t.click(modifiers=modifiers)
  def check(active,members,root):
   state=p.evaluate('qaNavState()');assert state['selected']==({'type':'event','id':active} if active else None),(mode,state,active)
   assert state['root']==root and state['viewed']==root and state['arrival'] is None,(mode,state,root)
   assert nav.locator('.is-primary').get_attribute('data-graph-nav-go')==root,(mode,'mini primary',root)
   if mode=='graph':
    assert state['graphSelection']==members,(mode,state,members)
    actual=p.locator('.graph-node.graph-choice-one,.graph-node.graph-choice-two,.graph-node.graph-choice-more').evaluate_all('ns=>ns.map(n=>n.dataset.graphEvent)')
    assert set(actual)==set(members),(mode,actual,members)
    if len(members)==2:
     for i,id in enumerate(members,1):assert p.locator(f'.graph-node[data-graph-event="{id}"]').get_attribute('data-graph-choice')==str(i)
   else:
    actual=p.locator('.tile.grid-placement-choice').evaluate_all('ns=>ns.map(n=>n.dataset.event)')
    assert set(actual)==(set(members) if len(members)>1 else set()),(mode,actual,members)
   assert p.locator('.tile.selected').evaluate_all('ns=>ns.map(n=>n.dataset.event)')==([active] if active else []),(mode,'tile selected',active)
   assert not p.locator('.tile.is-navigation-target').count(),(mode,'arrival not cleared')
  before=p.evaluate('qaState()')
  choose(a);check(a,[a],a)
  choose(c,['Control']);check(c,[a,c],c)
  choose(c,['Control']);check(a,[a],a)
  choose(c,['Meta']);check(c,[a,c],c)
  choose(a,['Meta']);check(c,[c],c)
  choose(c,['Control']);check(None,[],c)
  log('ordered selection and primary minimap '+mode)
  choose(a);target=nav.locator('.graph-nav-mini-node:not(.is-primary)').first
  if target.count():
   target_id=target.get_attribute('data-graph-nav-go');target.click();p.wait_for_function('id=>qaNavState().arrival===id',arg=target_id)
   assert p.evaluate('qaNavState()')['selected']=={'type':'event','id':a},(mode,'navigation changed selection')
   choose(c);check(c,[c],c);log('arrival cleared on new selection '+mode)
  choose(a);choose(c,['Control']);p.keyboard.press('Escape');check(None,[],c)
  log('Escape clears ordered selection '+mode)
  choose(c);p.keyboard.press('Control+f');search=p.locator('.search-input');search.fill(before['events'][a]['text'].strip()[:30]);p.locator(f'[data-search-result="{a}"]').click();p.wait_for_timeout(160);check(a,[a],a)
  log('search activates the same selection '+mode)
  if mode=='graph':
   # Relation picking has its own two-event policy and does not change the minimap root.
   by_track={}
   for ch in before['chapters']:
    for row in ch['rows']:
     for tid,events in row['cells'].items():by_track.setdefault(tid,[]).extend(events)
   populated=[ids for ids in by_track.values() if ids]
   same=next(ids for ids in populated if len(ids)>1)
   for first,second,expected in [(same[0],same[1],['sequence']),(populated[0][0],populated[1][0],['earlier','equal','later'])]:
    choose(first);click(p,'graph-connect');choose(second)
    menu=p.locator('.graph-link-popover');menu.wait_for()
    assert menu.locator('[data-graph-link-kind]').evaluate_all('ns=>ns.map(n=>n.dataset.graphLinkKind)')==expected
    state=p.evaluate('qaNavState()');assert state['graphSelection']==[first,second] and state['root']==first,(state,expected)
    p.keyboard.press('Escape');assert not menu.count();check(None,[],first)
    log('graph relation picking preserves distinct policy',expected)
  after=p.evaluate('qaState()')
  assert after['events']==before['events'] and after['chapters']==before['chapters'],(mode,'content changed')
  for key in ('graphRelations','graphTrackOrders','graphChapters'):assert after.get(key)==before.get(key),(mode,key)
 p.close();assert not errors,errors

if '--selection-contract' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);selection_contract(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'selection-contract.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

def panel_menu_contract(b,h):
 p=setup(b,h)
 for mode in ('graph','grid'):
  if mode=='grid':migration(p);p.evaluate('qaPlainGrid()')
  p.evaluate('qaMode("vertical",0,false)')
  for part in ('left','right','dock'):
   header=p.locator(f'[data-panel-header={part}]');handle=p.locator(f'[data-resize-panel={part}]')
   def state():
    return p.evaluate('''part=>{const h=document.querySelector('[data-panel-header="'+part+'"]'),owner=document.querySelector(part==='dock'?'.dock':'.upper-shell');return {expanded:h.getAttribute('aria-expanded'),collapsed:owner.classList.contains(part==='dock'?'is-collapsed':part+'-collapsed'),size:parseFloat(owner.style.getPropertyValue(part==='dock'?'--dock-height':'--'+part))}}''',part)
   start=state();assert start['expanded']=='true' and not start['collapsed'],(mode,part,start)
   header.focus();p.keyboard.press('Enter');closed=state();assert closed['expanded']=='false' and closed['collapsed'] and closed['size']<start['size'],(mode,part,closed)
   assert header.evaluate('n=>document.activeElement===n'),(mode,part,'focus')
   p.keyboard.press('Enter');assert state()==start,(mode,part,state(),start)
   r=handle.bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2
   p.mouse.move(x,y);p.mouse.down();assert handle.evaluate("n=>n.classList.contains('is-dragging')"),(mode,part,'resize start')
   delta=start['size']-closed['size'];dx=-delta if part=='left' else delta if part=='right' else 0;dy=delta if part=='dock' else 0
   p.mouse.move(x+dx,y+dy,steps=4);during=state()
   assert during['collapsed'] and during['expanded']=='false' and abs(during['size']-closed['size'])<=1,(mode,part,'live resize',during,closed)
   p.mouse.up();assert state()['collapsed'] and not p.locator('body.dm-resizing').count()
   header.click();assert state()==start,(mode,part,'restore',state(),start)
   log('panel '+mode+' '+part,{'expanded':start['size'],'collapsed':closed['size'],'liveAria':True,'keyboardFocus':True})
  tile=p.locator('.tile[data-event]').first;tile.scroll_into_view_if_needed();tile.click(button='right');fit(p,'.context-menu');assert p.locator('.context-menu').count()==1
  selected=p.evaluate('qaNavState()');p.keyboard.press('Escape');assert not p.locator('.context-menu').count(),(mode,'event menu Escape')
  assert p.evaluate('qaNavState()')['selected']==selected['selected'],(mode,'selection lost')
  tile.click(button='right');p.locator('.toolbar .brand-fixed').click();assert not p.locator('.context-menu').count(),(mode,'outside click')
  log('event menu '+mode,{'escape':True,'selectionPreserved':True,'outsideClick':True})
  if mode=='grid':
   trigger=p.locator('[data-grid-chapter-menu]').first;trigger.scroll_into_view_if_needed();trigger.focus();p.keyboard.press('Enter');assert trigger.get_attribute('aria-expanded')=='true';assert p.locator('.context-menu button').first.evaluate('n=>document.activeElement===n')
   p.keyboard.press('Escape');assert not p.locator('.context-menu').count() and trigger.get_attribute('aria-expanded')=='false' and trigger.evaluate('n=>document.activeElement===n')
   log('grid chapter menu keyboard focus')
  click(p,'notes-toggle');note=p.locator('.notes-section-top').first;note.click(button='right');fit(p,'.context-menu');assert p.locator('.context-menu [data-menu=edit]').count()==1
  p.keyboard.press('Escape');assert not p.locator('.context-menu').count() and p.locator('.notes-panel').is_visible(),(mode,'note menu Escape closed parent')
  click(p,'notes-close');log('note menu '+mode)
 p.close();assert not errors,errors

if '--panel-menu-contract' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);panel_menu_contract(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'panel-menu-contract.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--insertion-preview' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);insertion_preview(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'insertion-preview.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--shared-rail-actions' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);shared_rail_actions(b,html,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else None);b.close()
 (out/'shared-rail-actions.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--shared-components' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);shared_components(b,html,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else None);b.close()
 (out/'shared-components.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--graph-dnd-groups' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);graph_dnd_groups(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'graph-dnd-groups.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if any(flag in sys.argv for flag in ('--dnd-contract','--dnd-contract-head','--dnd-contract-tail')):
 part='head' if '--dnd-contract-head' in sys.argv else 'tail' if '--dnd-contract-tail' in sys.argv else 'all'
 with sync_playwright() as pw:
  b=launch(pw);dnd_contract(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html,part);b.close()
 name='dnd-contract'+('' if part=='all' else '-'+part)
 (out/(name+'.json')).write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock','part':part},ensure_ascii=False,indent=2));sys.exit(0)

if '--graph-rail-pixels' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);graph_rail_pixels(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'graph-rail-pixels.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--zoom-geometry' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);zoom_geometry(b,html);b.close()
 (out/'zoom-geometry.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

def shared_headers(b,h,reference=None,themes=('dark','light')):
 from PIL import Image,ImageChops
 from io import BytesIO
 import re
 old_css=re.search(r'<style>(.*?)</style>',reference,re.S).group(1) if reference else None
 p=setup(b,h)
 current_css=p.locator('style').first.text_content()
 # Compare in the same live DOM: no differences from version text, clock, fixture or random IDs.
 def inspect(selector,kind,theme,width):
  header=p.locator(selector).first;header.wait_for();p.mouse.move(1,1);p.wait_for_timeout(70)
  size=29 if width<=620 else 34; inset=5 if width<=620 else 12; block=7 if width<=620 else 10; gap=4 if width<=620 else 7
  def snapshot():
   return header.evaluate('''n=>{const props=['display','boxSizing','flexGrow','flexShrink','alignItems','justifyContent','justifyItems','gap','paddingTop','paddingRight','paddingBottom','paddingLeft','minHeight','width','height','backgroundColor','borderTopWidth','borderTopColor','borderBottomColor','borderRadius','color','fontSize','fontWeight','lineHeight','boxShadow','visibility','aspectRatio'];const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};return [n,...n.querySelectorAll('button,svg,.notes-actions,.notes-tabs,h2')].map(e=>{const c=getComputedStyle(e);return {tag:e.tagName,cls:e.getAttribute('class'),rect:rect(e),style:Object.fromEntries(props.map(k=>[k,c[k]]))}})}''')
  snap=snapshot();style=snap[0]['style']
  assert style['display']=='flex' and style['boxSizing']=='border-box' and style['alignItems']=='center' and style['flexShrink']=='0',(kind,style)
  assert [style[x] for x in ('paddingTop','paddingRight','paddingBottom','paddingLeft','gap')]==[f'{block}px',f'{inset}px',f'{block}px',f'{inset}px',f'{gap}px'],(kind,width,style)
  buttons=header.locator('.notes-actions button,.dm-settings-close')
  assert buttons.count()>0,kind
  for n in buttons.all():
   r=n.bounding_box();assert r and abs(r['width']-size)<.1 and abs(r['height']-size)<.1,(kind,width,r)
   for svg in n.locator('svg:visible').all():
    r=svg.bounding_box();assert r and abs(r['width']-18)<.1 and abs(r['height']-18)<.1,(kind,width,r)
  if kind.startswith(('notes','wiki')):
   assert header.locator('.notes-expand-icon').is_visible()==('modal' not in kind),kind
   assert header.locator('.notes-restore-icon').is_visible()==('modal' in kind),kind
   covered=header.evaluate('''header=>{
    const bounds=header.getBoundingClientRect();
    const controls=[...header.querySelectorAll('button')];
    return controls.flatMap((button,index)=>{
     const rect=button.getBoundingClientRect();
     const inside=rect.left>=bounds.left&&rect.right<=bounds.right&&rect.top>=bounds.top&&rect.bottom<=bounds.bottom;
     const reachable=button.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2));
     const overlaps=controls.slice(index+1).some(other=>{
      const box=other.getBoundingClientRect();
      return rect.left<box.right&&rect.right>box.left&&rect.top<box.bottom&&rect.bottom>box.top;
     });
     return inside&&reachable&&!overlaps?[]:[button.dataset.tab||button.dataset.action];
    });
   }''')
   assert not covered,(kind,theme,width,'overlapping or clipped controls',covered)
  if old_css:
   shot=Image.open(BytesIO(header.screenshot(animations='disabled'))).convert('RGB')
   try:
    p.locator('style').first.evaluate('(n,s)=>n.textContent=s',old_css)
    old=snapshot();ref=Image.open(BytesIO(header.screenshot(animations='disabled'))).convert('RGB')
    # Hidden icons have no painted area; compare their display and visible elements' geometry/styles.
    assert len(snap)==len(old),(kind,len(snap),len(old))
    for a,z in zip(snap,old):
     assert a==z,(kind,theme,width,a,z)
    assert shot.size==ref.size and ImageChops.difference(shot,ref).getbbox() is None,(kind,theme,width,'pixels')
   finally:p.locator('style').first.evaluate('(n,s)=>n.textContent=s',current_css)
  log('shared header '+kind+' '+theme+' '+str(width),{'buttons':buttons.count(),'reference':bool(old_css),'geometry':snap[0]['rect']})
 for theme in themes:
  for width in (1440,1024,390,320):
   p.set_viewport_size({'width':width,'height':900});p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   if width!=320:
    click(p,'toolbar-menu');click(p,'toolbar-settings');inspect('.dm-settings-header','settings',theme,width);p.locator('.dm-settings-modal .dm-settings-close:visible').click()
    click(p,'analytics');inspect('.dm-a-top','analytics',theme,width);p.locator('.dm-analytics .dm-settings-close').click()
   click(p,'notes-toggle');p.locator('[data-action=notes-switch][data-tab=notes]').click();inspect('.notes-top','notes side',theme,width)
   click(p,'notes-expand');inspect('.notes-top','notes modal',theme,width)
   p.locator('[data-action=notes-switch][data-tab=wiki]').click();inspect('.notes-top','wiki modal',theme,width)
   click(p,'notes-expand');inspect('.notes-top','wiki side',theme,width);click(p,'notes-close')
 assert not errors,errors;p.close()

if '--shared-headers' in sys.argv:
 with sync_playwright() as pw:
  theme=sys.argv[sys.argv.index('--header-theme')+1] if '--header-theme' in sys.argv else None
  candidate=Path(sys.argv[sys.argv.index('--header-html')+1]).read_text() if '--header-html' in sys.argv else html
  b=launch(pw);shared_headers(b,candidate,Path(sys.argv[2]).read_text() if len(sys.argv)>2 and not sys.argv[2].startswith('--') else None,(theme,) if theme else ('dark','light'));b.close()
 (out/('shared-headers'+('-'+theme if theme else '')+'.json')).write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

def shared_surfaces(b,h,reference=None,themes=('dark','light')):
 from PIL import Image,ImageChops
 from io import BytesIO
 import re
 old_css=re.search(r'<style>(.*?)</style>',reference,re.S).group(1) if reference else None
 p=setup(b,h);sheet=p.locator('style').first;current_css=sheet.text_content()
 outer='.dm-settings-section,.dm-a-card,.dm-a-writing-block,.notes-section,.wiki-category'
 inner='.dm-settings-subsection,.wiki-entry'
 def inspect(selector,kind,theme,width,section_selector):
  body=p.locator(selector).first;body.wait_for();p.wait_for_timeout(120)
  sections=body.locator(section_selector);assert sections.count()>0,(kind,theme,width)
  def rgb(s):return tuple(round(float(v)*(255 if s.startswith('color(srgb ') else 1)) for v in re.findall(r'[-+]?\d*\.?\d+',s)[:3])
  expected=(18,29,44) if theme=='dark' else (218,218,218)
  sub=(46,65,88) if theme=='dark' else (231,231,231)
  edge=(66,86,110) if theme=='dark' else (142,154,168)
  def near(a,b):return max(abs(x-y) for x,y in zip(a,b))<=1
  for n in sections.all():
   info=n.evaluate('n=>{const c=getComputedStyle(n);return [c.backgroundColor,c.borderTopWidth,c.borderRadius,c.paddingLeft,c.borderTopColor]}')
   assert near(rgb(info[0]),expected) and near(rgb(info[4]),edge) and info[1:3]==['1px','6px'],(kind,theme,width,info)
   assert info[3]==('16px' if kind.startswith(('notes','wiki')) else '10px' if width<=620 else '19px'),(kind,width,info)
  for n in body.locator(inner).all():
   info=n.evaluate('n=>{const c=getComputedStyle(n);return [c.backgroundColor,c.borderRadius]}')
   assert near(rgb(info[0]),sub) and info[1]=='6px',(kind,theme,info)
  def snapshot():
   return body.evaluate('''(n,sel)=>{const props=['display','boxSizing','flexGrow','flexShrink','alignItems','justifyContent','gap','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginBottom','minHeight','minWidth','width','height','backgroundColor','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderRadius','color','fontSize','fontWeight','lineHeight','boxShadow','outlineWidth','outlineStyle','outlineColor','cursor','opacity','scrollbarGutter'];return [n,...n.querySelectorAll(sel)].map(e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return {cls:e.getAttribute('class'),tag:e.tagName,rect:[r.x,r.y,r.width,r.height],style:Object.fromEntries(props.map(k=>[k,c[k]])),edge:[c.borderTopWidth!=='0px'?c.borderTopColor:null,c.borderRightWidth!=='0px'?c.borderRightColor:null,c.borderBottomWidth!=='0px'?c.borderBottomColor:null,c.borderLeftWidth!=='0px'?c.borderLeftColor:null]}})}''','*' if kind.startswith('writing') else outer+','+inner+',.dm-a-writing,.dm-a-cards,.dm-a-tools,button,input,select,.settings-switch,.placement-intensity-setting')
  snap=snapshot()
  shot=Image.open(BytesIO(body.screenshot(animations='disabled',caret='hide'))).convert('RGB')
  # Sample the painted section interior, not only CSSOM.
  br=body.bounding_box();samples=[];edges=[]
  for n in sections.all():
   r=n.bounding_box()
   if r:
    x=round(r['x']-br['x']+3);y=round(max(r['y']+12,br['y']+4)-br['y'])
    if 0<=x<shot.width and 0<=y<shot.height and br['y']+y<r['y']+r['height']-12:
     samples.append(shot.getpixel((x,y)))
     if x>=3:edges.append(shot.getpixel((x-3,y)))
  assert any(near(pixel,expected) for pixel in samples),(kind,theme,width,'paint',samples,expected)
  assert any(near(pixel,edge) for pixel in edges),(kind,theme,width,'edge paint',edges,edge)
  if old_css:
   try:
    sheet.evaluate('(n,s)=>n.textContent=s',old_css);p.wait_for_timeout(120)
    old=snapshot();ref=Image.open(BytesIO(body.screenshot(animations='disabled',caret='hide'))).convert('RGB')
    assert len(snap)==len(old),(kind,len(snap),len(old))
    for a,z in zip(snap,old):assert a==z,(kind,theme,width,a,z)
    
    assert shot.size==ref.size,(kind,theme,width,'image dimensions',shot.size,ref.size)
    diff=ImageChops.difference(shot,ref);max_error=max(v[1] for v in diff.getextrema())
    # Exact geometry and computed colors above; a bounded pixel allowance for
    # subpixel corner/text/native-control antialiasing on stylesheet reload.
    channels=diff.split();mask=ImageChops.lighter(ImageChops.lighter(channels[0],channels[1]),channels[2]);different=shot.width*shot.height-mask.histogram()[0]
    assert max_error<=8 and different<=shot.width*shot.height*.002,(kind,theme,width,'pixels',max_error,different,diff.getbbox())
   finally:sheet.evaluate('(n,s)=>n.textContent=s',current_css)
  log('shared surface '+kind+' '+theme+' '+str(width),{'sections':sections.count(),'controls':len(snap),'reference':bool(old_css),'max_rgb_error':max_error if old_css else None,'different_pixels':different if old_css else None,'pixels':shot.width*shot.height})
 for theme in themes:
  for width in (1440,390):
   p.set_viewport_size({'width':width,'height':900});p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   click(p,'toolbar-menu');click(p,'toolbar-settings');p.mouse.move(1,1);inspect('.dm-settings-body','settings',theme,width,'.dm-settings-section');p.locator('.dm-settings-modal .dm-settings-close:visible').click()
   click(p,'analytics');p.mouse.move(1,1);inspect('.dm-a-body','analytics',theme,width,'.dm-a-card')
   p.locator('[data-a-writing]').click();p.mouse.move(1,1);inspect('.dm-a-body','writing',theme,width,'.dm-a-writing-block')
   target=p.locator('.dm-a-writing input[type=number]').first;target.focus();p.mouse.move(1,1);inspect('.dm-a-body','writing focus',theme,width,'.dm-a-writing-block');target.blur()
   p.locator('[data-a-settings]').click()
   settings=p.locator('.dm-settings-body');settings.wait_for()
   assert settings.locator('[data-a-visible]').count()==10 and settings.locator('#dm-analytics-settings-title').evaluate('n=>n===document.activeElement')
   p.locator('.dm-settings-overlay .dm-settings-close').click()
   click(p,'notes-toggle');p.locator('[data-action=notes-switch][data-tab=notes]').click()
   for _ in range(max(0,2-p.locator('.notes-section').count())):click(p,'notes-add')
   p.mouse.move(1,1);inspect('.notes-list','notes side',theme,width,'.notes-section')
   click(p,'notes-expand');p.mouse.move(1,1);inspect('.notes-list','notes modal',theme,width,'.notes-section')
   p.locator('[data-action=notes-switch][data-tab=wiki]').click();p.mouse.move(1,1);inspect('.notes-list','wiki modal',theme,width,'.wiki-category')
   click(p,'notes-expand');p.mouse.move(1,1);inspect('.notes-list','wiki side',theme,width,'.wiki-category');click(p,'notes-close')
 assert not errors,errors;p.close()

if '--shared-surfaces' in sys.argv:
 with sync_playwright() as pw:
  theme=sys.argv[sys.argv.index('--surface-theme')+1] if '--surface-theme' in sys.argv else None
  candidate=Path(sys.argv[sys.argv.index('--surface-html')+1]).read_text() if '--surface-html' in sys.argv else html
  b=launch(pw);shared_surfaces(b,candidate,Path(sys.argv[2]).read_text() if len(sys.argv)>2 and not sys.argv[2].startswith('--') else None,(theme,) if theme else ('dark','light'));b.close()
 (out/('shared-surfaces'+('-'+theme if theme else '')+'.json')).write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

def token_propagation(b,h):
 p=setup(b,h)
 # The probe exercises the actual bridge, not a duplicate implementation in QA.
 result=p.evaluate("""()=>{const r=document.documentElement,s=r.style,t=qaTokens;
 const name='--qa-length',base='--qa-base';const set=(key,value)=>s.setProperty(key,value);
 const rejects=(method,value)=>{set(name,value);try{t[method](name);return false}catch{return true}};
 const result={};try{
 set(base,'17px');set(name,'calc(var(--qa-base) * 2 + 3px)');result.first=t.length(name);
 result.snapshot=t.snapshot(()=>{const first=t.length(name);set(base,'23px');return [first,t.snapshot(()=>t.length(name))]});
 result.changed=t.length(name);set(base,'17px');result.restored=t.length(name);
 set(name,'calc(-1 * var(--qa-base) / 2)');result.negative=t.length(name);set(name,'0');result.zero=t.length(name);
 result.rejects=[...['3rem','25%','12','auto','calc(2px + 3%)','var(--qa-missing)'].map(v=>rejects('length',v)),rejects('number','12px'),rejects('time','1s')];
 set(name,'0.4');result.number=t.number(name);set(name,'260ms');result.time=t.time(name);
 try{t.snapshot(()=>{t.length(base);throw Error('QA abort')})}catch{}set(base,'29px');result.afterAbort=t.length(base);
 }finally{s.removeProperty(name);s.removeProperty(base)}return result;}""")
 assert result=={'first':37,'snapshot':[37,37],'changed':49,'restored':37,'negative':-8.5,'zero':0,'rejects':[True]*8,'number':.4,'time':260,'afterAbort':29},result
 log('CSS bridge derived values, snapshot, units and recovery',result)
 def read_mini():
  return p.evaluate("""()=>{const d=document.querySelector('.graph-nav-diagram'),nodes=[...d.querySelectorAll('.graph-nav-mini-node')];const rectangles=nodes.map(n=>({x:parseFloat(n.style.left),y:parseFloat(n.style.top),w:n.offsetWidth,h:n.offsetHeight}));const W=d.offsetWidth,H=d.offsetHeight;let overlaps=0,outside=0;for(let i=0;i<rectangles.length;i++){const a=rectangles[i];if(a.x<0||a.y<0||a.x+a.w>W+.1||a.y+a.h>H+.1)outside++;for(const b of rectangles.slice(0,i))if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>.1&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>.1)overlaps++}return {rectangles,W,H,overlaps,outside,step:qaTokens.length('--dm-mini-column-step'),min:qaTokens.length('--dm-mini-diagram-min-width')};}""")
 def refresh():
  nav=p.locator('[data-graph-navigator]');
  if nav.is_visible():click(p,'graph-nav-toggle')
  click(p,'graph-nav-toggle');nav.locator('.graph-nav-mini-node.is-primary').wait_for()
 for mode in ('graph','grid-vertical','grid-horizontal'):
  if mode=='grid-vertical':migration(p);p.evaluate('qaPlainGrid()')
  p.evaluate('mode=>qaMode(mode,0,false)','horizontal' if mode=='grid-horizontal' else 'vertical');p.wait_for_timeout(120)
  p.locator('.tile[data-event="qa-event-atlas-01"]').first.click();refresh()
  before=p.evaluate('qaState()')
  for theme in ('dark','light'):
   p.evaluate('theme=>document.documentElement.dataset.theme=theme',theme)
   for width,height,gap in ((24,12,8),(32,16,12),(24,12,8)):
    p.evaluate("""([w,h,g])=>{const s=document.documentElement.style;s.setProperty('--dm-mini-node-width',w+'px');s.setProperty('--dm-mini-node-height',h+'px');s.setProperty('--dm-mini-node-gap',g+'px')}""",[width,height,gap]);refresh()
    r=read_mini();assert len(r['rectangles'])>1 and not r['overlaps'] and not r['outside'],(mode,theme,r)
    assert all(n['w']==width and n['h']==height for n in r['rectangles']),(mode,theme,r)
    assert r['step']==width+gap and r['min']==16+3*width+2*gap and r['W']>=r['min'],(mode,theme,r)
    xs=sorted(set(n['x'] for n in r['rectangles']));ys=sorted(set(n['y'] for n in r['rectangles']))
    assert all(b-a>=width+gap-.01 for a,b in zip(xs,xs[1:])),(mode,theme,'horizontal mini spacing',xs,width,gap)
    if mode=='graph':assert all(b-a>=height+gap-.01 for a,b in zip(ys,ys[1:])),(mode,theme,'vertical mini spacing',ys,height,gap)
    after=p.evaluate('qaState()');changed=[k for k in before.keys()|after.keys() if k not in ('activeTimeMs','totalTimeMs') and before.get(k)!=after.get(k)];assert not changed,(mode,theme,'navigation changed model',changed)
    log('CSS to mini layout '+mode+' '+theme,{'width':width,'height':height,'gap':gap,'nodes':len(r['rectangles']),'diagramWidth':r['W'],'step':r['step']})
  p.evaluate("""()=>{const s=document.documentElement.style;for(const n of ['--dm-mini-node-width','--dm-mini-node-height','--dm-mini-node-gap'])s.removeProperty(n)}""");refresh()
 p.close();assert not errors,errors

def contextual_board(b,h):
 h=h.replace('function graphChapterDropZoneAt(', 'window.qaBoardZone=graphChapterDropZoneAt;window.qaBoardTrack=graphTrackAt;function graphChapterDropZoneAt(',1)
 h=h.replace('function graphLayoutAll(', 'window.qaLayoutBoard=graphLayoutAll;function graphLayoutAll(',1)
 p=setup(b,h)
 def aligned_columns(mode):
  p.evaluate('qaMode("vertical",1,false)')
  if mode=='graph':p.locator('.graph-node[data-graph-zone]').first.wait_for(state='attached')
  differences=p.evaluate('''mode=>[...document.querySelectorAll('.track-strip [data-track-drag]')].map(header=>{
   const id=CSS.escape(header.dataset.trackDrag);
   const selector=mode==='graph'?`.graph-lane[data-graph-track="${id}"],.empty-lane[data-empty-track="${id}"]`:`.moment .cell[data-track="${id}"]`;
   const lane=[...document.querySelectorAll(selector)].find(lane=>lane.getBoundingClientRect().width>0);
   return lane?Math.abs(header.getBoundingClientRect().left-lane.getBoundingClientRect().left):null;
  }).filter(value=>value!==null)''',mode)
  assert len(differences)>=6 and max(differences)<=.5,(mode,'compact header and lane alignment',differences)
  log('compact columns '+mode,{'tracks':len(differences),'maxDelta':max(differences)})
 for theme in ('dark','light'):
  p.evaluate('t=>{document.documentElement.dataset.theme=t;qaMode("vertical",2,false)}',theme)
  p.locator('.graph-local-lane').first.wait_for(state='attached')
  for zoom in (1,1.25):
   result=p.evaluate('''zoom=>{
    const board=document.querySelector('.graph-board'), root=document.documentElement;
    const roles={'--dm-track-width':'143px','--dm-graph-local-column-gap':'9px','--dm-graph-local-node-inset':'7px','--dm-graph-drop-zone-snap':'24px'};
    const snapshot=()=>{
     const scale=board.currentCSSZoom,origin=board.getBoundingClientRect();
     const band=board.querySelector('.graph-chapter-band[data-graph-zone="1"]');
     const lanes=[...board.querySelectorAll('.graph-local-lane')];
     const usable=lanes.find(l=>l.getBoundingClientRect().height>40*scale);
     const target=usable.getBoundingClientRect();
     const tiles=[...board.querySelectorAll('.graph-node')].map(node=>{
      const lane=lanes.find(l=>l.dataset.localZone===node.dataset.graphZone&&l.dataset.localTrack===node.dataset.graphTrack);
      if(!lane)return null;
      const a=lane.getBoundingClientRect(),r=node.getBoundingClientRect();
      const section=board.querySelector('.graph-chapter-band[data-graph-zone="'+node.dataset.graphZone+'"]').getBoundingClientRect();
      return [(r.left-a.left)/scale,r.width/scale,a.width/scale,(a.right-r.right)/scale,
       r.top>=section.top-.5&&r.bottom<=section.bottom+.5];
     });
     return {scale,tiles,hit:qaBoardTrack(board,target.left+target.width/2,target.top+target.height/2),
      track:usable.dataset.localTrack,
      zone:qaBoardZone(board,origin.top+(band.offsetTop+16)*scale)};
    };
    board.style.zoom=zoom;
    const model=JSON.stringify(qaState().events),rootWidth=qaTokens.length('--dm-track-width',root);
    const before=snapshot();
    for(const [name,value] of Object.entries(roles))board.style.setProperty(name,value);
    qaLayoutBoard();const local=snapshot();
    for(const name of Object.keys(roles))board.style.removeProperty(name);
    qaLayoutBoard();const restored=snapshot();board.style.removeProperty('zoom');
    return {before,local,restored,rootWidth,rootUnchanged:rootWidth===qaTokens.length('--dm-track-width',root),eventsUnchanged:model===JSON.stringify(qaState().events)};
   }''',zoom)
   assert result['rootUnchanged'] and result['eventsUnchanged'],(theme,zoom)
   for stage in ('before','local','restored'):
    r=result[stage];width=143 if stage=='local' else result['rootWidth'];inset=7 if stage=='local' else 2
    assert abs(r['scale']-zoom)<.001 and r['hit']==r['track'],(theme,zoom,stage,r['hit'],r['track'])
    assert r['tiles'] and all(tile and all(abs(a-b)<.1 for a,b in zip(tile[:4],(inset,width-2*inset,width,inset))) and tile[4] for tile in r['tiles']),(theme,zoom,stage,'local lane and tile geometry',r['tiles'][:4])
    assert r['zone']==(0 if stage=='local' else 1),(theme,zoom,stage,'local chapter-edge hit',r['zone'])
   log('contextual board '+theme+' at zoom '+str(zoom),{'tiles':len(result['local']['tiles']),'width':143,'tileWidth':129,'chapterEdgeZone':0})
 aligned_columns('graph')
 migration(p);p.evaluate('qaPlainGrid()');aligned_columns('grid')
 source=p.locator('.track-strip .track-head:not(.is-empty):visible').first
 source.evaluate('node=>node.style.setProperty("--dm-drag-start-threshold","30px")')
 before=p.evaluate('qaState().tracks.map(track=>track.id)')
 rect=source.bounding_box();x=rect['x']+rect['width']/2;y=rect['y']+rect['height']/2
 ghost=p.locator('.dm-grid-drag-ghost')
 p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+12,y)
 assert ghost.count()==0,('local track threshold triggered too early',12)
 p.mouse.move(x+36,y);ghost.wait_for()
 p.keyboard.press('Escape');p.mouse.up();ghost.wait_for(state='detached')
 assert p.evaluate('qaState().tracks.map(track=>track.id)')==before
 log('local pointer start threshold and Escape',{'threshold':30,'below':12,'above':36})
 p.close()

def stage0_runtime(b,h):
 h=h.replace('function graphLayoutAll(', '''
 window.qaLayoutBoard=graphLayoutAll;
 window.qaGrowGraph=count=>{
  const state=__dmImports['06-core-state'].state;
  for(let i=0;i<count;i++){
   const index=i%state.chapters.length,chapter=state.chapters[index];
   const track=state.tracks[Math.floor(i/state.chapters.length)%state.tracks.length];
   const id='qa-perf-'+i, row=chapter.rows[0];
   (row.cells[track.id]??=[]).push(id);
   (state.graphTrackOrders[track.id]??=[]).push(id);
   state.events[id]={text:'Wydarzenie pomiarowe '+i+' z opisem układu planszy'};
   state.graphChapterAssignments[id]=state.graphChapters[index].id;
  }
 };
 function graphLayoutAll(''',1)
 p=setup(b,h)
 for mode in ('graph','grid'):
  if mode=='grid':migration(p);p.evaluate('qaPlainGrid()')
  for theme in ('dark','light'):
   p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   p.locator('.tile[data-event]:visible').first.click()
   if not p.locator('[data-graph-navigator]').is_visible():click(p,'graph-nav-toggle')
   click(p,'analytics')
   dialog=p.locator('#dm-analytics:modal');dialog.wait_for()
   hit=p.evaluate('''()=>{
    const dialog=document.querySelector('#dm-analytics'),close=dialog.querySelector('[data-a-close]');
    const r=close.getBoundingClientRect(),panel=document.querySelector('[data-graph-navigator]');
    const button=panel.querySelector('[data-action="graph-nav-close"]'),br=button.getBoundingClientRect(),pr=panel.getBoundingClientRect();
    const x=r.left+r.width/2,y=r.top+r.height/2;
    panel.style.left=(pr.left+x-br.left-br.width/2)+'px';
    panel.style.top=(pr.top+y-br.top-br.height/2)+'px';
    const q=button.getBoundingClientRect();
    return {x,y,overlap:q.left<x&&q.right>x&&q.top<y&&q.bottom>y,
     hit:close.contains(document.elementFromPoint(x,y)),focused:dialog.contains(document.activeElement)};
   }''')
   assert hit['overlap'] and hit['hit'] and hit['focused'],(mode,theme,hit)
   p.mouse.click(hit['x'],hit['y']);dialog.wait_for(state='detached')
   assert p.locator('[data-graph-navigator]').is_visible(),(mode,theme,'click reached underlying panel')
   assert p.locator('[data-action="analytics"]').evaluate('e=>document.activeElement===e')
   p.locator('[data-action="graph-nav-close"]').click()
   log('native dialog top layer '+mode+' '+theme,hit)
 p.close()
 p=setup(b,h)
 p.evaluate('qaGrowGraph(400)')
 for column in (0,2):
  p.evaluate('c=>qaMode("vertical",c,false)',column)
  p.wait_for_function('()=>document.querySelectorAll(".graph-node[data-graph-zone]").length===553')
  timings=p.evaluate('''async()=>{
    await document.fonts.ready;
    const samples=[];
    for(let i=0;i<3;i++){
     await new Promise(requestAnimationFrame);
     const start=performance.now();qaLayoutBoard();
     document.querySelector('.graph-board').getBoundingClientRect();
     samples.push(Math.round((performance.now()-start)*10)/10);
    }
    const tiles=[...document.querySelectorAll('.graph-node')];
    return {samplesMs:samples,nodes:tiles.length,withSize:tiles.every(n=>n.offsetHeight>0&&n.offsetWidth>0)};
   }''')
  assert timings['nodes']==553 and timings['withSize'] and max(timings['samplesMs'])<10000,(column,timings)
  log('large graph reflow column mode '+str(column),timings)
 p.close()

def contextual_tokens(b,h):
 p=setup(b,h)
 # CSS aliases inherited from :root retain their computed root value.
 # Declare the derived roles in the same scope as their local dependencies.
 for mode in ('graph','grid-vertical','grid-horizontal'):
  if mode=='grid-vertical':migration(p);p.evaluate('qaPlainGrid()')
  p.evaluate('mode=>qaMode(mode,0,false)','horizontal' if mode=='grid-horizontal' else 'vertical');p.wait_for_timeout(120)
  p.locator('.tile[data-event="qa-event-atlas-01"]').first.click()
  nav=p.locator('[data-graph-navigator]')
  if not nav.is_visible():click(p,'graph-nav-toggle')
  nav.locator('.graph-nav-mini-node.is-primary').wait_for()
  before=p.evaluate('qaState()')
  for theme in ('dark','light'):
   p.evaluate('theme=>document.documentElement.dataset.theme=theme',theme)
   for local in (True,False):
    r=p.evaluate("""local=>{const panel=document.querySelector('[data-graph-navigator]'),canvas=panel.querySelector('[data-graph-nav-canvas]');
      const roles={'--dm-mini-node-width':'48px','--dm-mini-node-height':'26px','--dm-mini-node-gap':'12px','--dm-mini-column-step':'calc(var(--dm-mini-node-width) + var(--dm-mini-node-gap))','--dm-mini-row-step':'calc(var(--dm-mini-node-height) + var(--dm-mini-node-gap))','--dm-mini-diagram-min-width':'calc(16px + 3 * var(--dm-mini-node-width) + 2 * var(--dm-mini-node-gap))','--dm-mini-diagram-min-height':'calc(16px + 3 * var(--dm-mini-node-height) + 2 * var(--dm-mini-node-gap))','--dm-mini-graph-min-width':'var(--dm-mini-diagram-min-width)','--dm-mini-graph-min-height':'var(--dm-mini-diagram-min-height)','--dm-mini-grid-min-width':'var(--dm-mini-diagram-min-width)','--dm-mini-grid-min-height':'var(--dm-mini-diagram-min-height)'};
      const panelRoles={'--dm-mini-window-width':'250px','--dm-mini-window-height':'146px','--dm-mini-window-screen-margin':'18px','--dm-mini-edge-hit-width':'20px'};
      for(const [el,vars] of [[canvas,roles],[panel,panelRoles]])for(const [k,v] of Object.entries(vars)){if(local)el.style.setProperty(k,v);else el.style.removeProperty(k)}
      qaNavSync();const diagram=canvas.querySelector('.graph-nav-diagram'),nodes=[...diagram.querySelectorAll('.graph-nav-mini-node')],rects=nodes.map(n=>({x:parseFloat(n.style.left),y:parseFloat(n.style.top),w:n.offsetWidth,h:n.offsetHeight}));
      let overlaps=0,outside=0;for(let i=0;i<rects.length;i++){const a=rects[i];if(a.x<-.01||a.y<-.01||a.x+a.w>diagram.offsetWidth+.01||a.y+a.h>diagram.offsetHeight+.01)outside++;for(const b of rects.slice(0,i))if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>.01&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>.01)overlaps++}
      const x=[...new Set(rects.map(n=>n.x))].sort((a,b)=>a-b),y=[...new Set(rects.map(n=>n.y))].sort((a,b)=>a-b);
      return {rects,overlaps,outside,x,y,W:diagram.offsetWidth,H:diagram.offsetHeight,panelW:panel.offsetWidth,panelH:panel.offsetHeight,maxW:parseFloat(panel.style.maxWidth),vw:document.documentElement.clientWidth,rootWidth:qaTokens.length('--dm-mini-node-width'),rootHeight:qaTokens.length('--dm-mini-node-height')};}""",local)
    width,height,gap=(48,26,12) if local else (24,12,8)
    assert len(r['rects'])>1 and not r['overlaps'] and not r['outside'],(mode,theme,local,'contextual mini layout',r)
    assert all(n['w']==width and n['h']==height for n in r['rects']),r
    assert r['W']>=16+3*width+2*gap and r['H']>=16+3*height+2*gap,(mode,theme,local,r)
    assert all(b-a>=width+gap-.01 for a,b in zip(r['x'],r['x'][1:])),r
    if mode=='graph':assert all(b-a>=height+gap-.01 for a,b in zip(r['y'],r['y'][1:])),r
    assert (r['panelW'],r['panelH'])==((250,146) if local else (190,108)),r
    assert r['maxW']==r['vw']-2*(18 if local else 8),r
    assert (r['rootWidth'],r['rootHeight'])==(24,12),r
    after=p.evaluate('qaState()');assert all(before.get(k)==after.get(k) for k in before.keys()|after.keys() if k not in ('activeTimeMs','totalTimeMs')),(mode,theme,'model changed')
    log('contextual minimap '+mode+' '+theme,{'local':local,'nodes':len(r['rects']),'width':width,'height':height,'panel':[r['panelW'],r['panelH']],'diagram':[r['W'],r['H']]})
 # Real pointer gesture with a local (not root) hit zone and minimum size.
 p.evaluate("""()=>{const panel=document.querySelector('[data-graph-navigator]');for(const [k,v] of Object.entries({'--dm-mini-window-width':'250px','--dm-mini-window-height':'146px','--dm-mini-window-min-width':'210px','--dm-mini-edge-hit-width':'20px'}))panel.style.setProperty(k,v);qaNavSync()}""")
 nav=p.locator('[data-graph-navigator]');r=nav.bounding_box();point=nav.evaluate("""n=>{const r=n.getBoundingClientRect();for(let y=r.top+25;y<r.bottom-20;y+=4){const x=r.left+15,e=document.elementFromPoint(x,y);if(e?.closest('[data-graph-navigator]')===n&&!e.closest('[data-graph-nav-go],[data-action="graph-nav-close"]'))return {x,y}}return null}""");assert point, r
 p.mouse.move(point['x'],point['y']);assert nav.evaluate("n=>n.style.cursor")=='ew-resize',point
 p.mouse.down();p.mouse.move(point['x']+95,point['y'],steps=8);p.mouse.up();q=nav.bounding_box()
 assert abs(q['width']-210)<1 and abs(q['x']+q['width']-r['x']-r['width'])<1 and not nav.evaluate("n=>n.classList.contains('is-dragging')"),(r,q)
 log('contextual minimap real edge hit and resize',{'before':r['width'],'after':q['width'],'edgeDistance':15,'rightEdgeError':abs(q['x']+q['width']-r['x']-r['width'])})
 r=p.evaluate("""()=>{const t=qaTokens,root=document.documentElement,a=document.createElement('div'),b=document.createElement('div');root.append(a,b);const prop='--qa-context-length',base='--qa-context-base';
 const assign=(el,n)=>{el.style.setProperty(base,n+'px');el.style.setProperty(prop,'calc(var(--qa-context-base) * 2 + 1px)');};
 try{assign(root,5);assign(a,13);assign(b,19);a.style.zoom='.8';b.style.zoom='1.25';a.style.setProperty('--qa-context-number','.6');b.style.setProperty('--qa-context-time','440ms');a.style.setProperty('--qa-context-text','abc');
 const direct=[t.length(prop),t.length(prop,a),t.length(prop,b),t.number('--qa-context-number',a),t.time('--qa-context-time',b),t.text('--qa-context-text',a)];
 const nested=t.snapshot(()=>{const first=t.length(prop);assign(a,21);const same=t.snapshot(()=>t.length(prop));const other=t.snapshot(()=>{const x=t.length(prop);assign(b,23);return [x,t.snapshot(()=>t.length(prop)),t.length(prop,root)]},b);const resumed=t.length(prop);let recovered=false;try{t.snapshot(()=>{throw Error('scope abort')},b)}catch{recovered=t.length(prop)===first};return [first,same,other,resumed,recovered]},a);
 const fresh=[t.length(prop),t.length(prop,a),t.length(prop,b)];let rejected=false;a.style.setProperty(prop,'calc(1px + 2%)');try{t.length(prop,a)}catch{rejected=true};return {direct,nested,fresh,rejected};
 }finally{a.remove();b.remove();root.style.removeProperty(prop);root.style.removeProperty(base)}}""")
 assert r=={'direct':[11,27,39,.6,440,'abc'],'nested':[27,27,[39,39,11],27,True],'fresh':[11,43,47],'rejected':True},r
 log('contextual token snapshot nesting, exception, explicit context and absolute units',r)
 p.close();assert not errors,errors

def board_design_tokens(b,h):
 p=setup(b,h)
 p.mouse.move(0,0)
 reference={}
 for mode in ('graph','grid'):
  if mode=='grid':migration(p);p.evaluate('qaPlainGrid()')
  p.evaluate('qaMode("vertical",0,false)')
  for theme in ('dark','light'):
   p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   result=p.evaluate('''mode=>{
    const graph=mode==='graph',shell=document.querySelector('.upper-shell');
    const guide=shell.querySelector('.chapter-middle .dm-track-guide');
    const desc=shell.querySelector(graph?'[data-graph-chapter-desc]':'.grid-chapter-zone:not(.migration-gap) [data-desc]');
    const rail=shell.querySelector(graph?'.graph-chapter-rail':'.grid-chapter-rail');
    const sample=()=>{
     const stroke=getComputedStyle(guide),field=getComputedStyle(desc);
     return {width:stroke.width,pattern:stroke.backgroundImage,rail:getComputedStyle(rail).zIndex,
      fill:field.backgroundColor,padding:field.paddingTop,radius:field.borderTopLeftRadius,
      border:field.borderTopWidth,minHeight:field.minHeight};
    };
    const before=sample(),values={'--dm-guide-color':'#123456','--dm-board-guide-width':'3px',
     '--dm-board-guide-pitch':'23px','--dm-board-description-fill':'#345678',
     '--dm-board-description-hover-fill':'#456789','--dm-board-description-padding':'12px',
     '--dm-board-description-radius':'10px','--dm-chapter-description-min-height':'41px',
     '--dm-layer-board-rail':'8'};
    for(const [name,value] of Object.entries(values))shell.style.setProperty(name,value);
    desc.blur();
    const changed=sample();
    desc.focus({preventScroll:true});
    const focused=getComputedStyle(desc).backgroundColor;
    desc.blur();
    for(const name of Object.keys(values))shell.style.removeProperty(name);
    return {before,changed,focused,after:sample()};
   }''',mode)
   before,changed,focused,after=(result[k] for k in ('before','changed','focused','after'))
   assert before==after and before['width']=='1px' and before['rail']=='5',(mode,theme,result)
   assert changed['pattern'].startswith('repeating-linear-gradient(') and all(t in changed['pattern'] for t in ('rgb(18, 52, 86)',' 3px',' 23px')),(mode,theme,changed)
   assert [changed[k] for k in ('width','rail','fill','padding','radius','border','minHeight')]==['3px','8','rgb(52, 86, 120)','12px','10px','1px','41px'],(mode,theme,changed)
   assert focused=='rgb(69, 103, 137)',(mode,theme,focused)
   if mode=='graph':reference[theme]=before
   else:assert before==reference[theme],(mode,theme,before,reference[theme])
   log('board design tokens '+mode+' '+theme,result)
 p.close();assert not errors,errors

def board_token_geometry(b,h):
 # Exercise existing preference application and real rendered CSS/SVG. Horizontal
 # time cells deliberately use a different width role from vertical tracks.
 p=setup(b,h)
 def model():
  return p.evaluate('()=>{const s=qaState();delete s.activeTimeMs;delete s.totalTimeMs;return s}')
 def geometry():
  return p.evaluate('''()=>{const t=document.querySelector('.tile[data-event="qa-event-atlas-01"]'),g=t.closest('.graph-node'),c=t.closest('[data-slot]'),r=t.getBoundingClientRect();const lanes=[...document.querySelectorAll('.graph-lane')].map(e=>({x:e.offsetLeft,w:e.offsetWidth}));return {font:parseFloat(getComputedStyle(t.querySelector('.tile-text')).fontSize),tile:r.width,cell:c?.getBoundingClientRect().width??null,node:g?.getBoundingClientRect().width??null,lanes,track:qaTokens.length('--dm-track-width'),empty:qaTokens.length('--dm-empty-track-width'),border:parseFloat(getComputedStyle(t).borderTopWidth)};}''')
 for mode in ('graph','grid','compact','horizontal'):
  if mode=='grid':migration(p);p.evaluate('qaPlainGrid()')
  p.evaluate('([o,c])=>qaMode(o,0,c)',['horizontal' if mode=='horizontal' else 'vertical',mode=='compact']);p.wait_for_timeout(200)
  before=model()
  for theme in ('dark','light'):
   p.evaluate('theme=>document.documentElement.dataset.theme=theme',theme)
   for width_scale,font_scale,flip_width in ((100,100,177),(125,130,209),(100,100,177)):
    p.evaluate('''([w,f,flip,compact])=>{document.documentElement.style.setProperty('--dm-grid-flip-cell-width',flip+'px');qaAppearance(w,f,compact)}''',[width_scale,font_scale,flip_width,mode=='compact']);p.wait_for_timeout(140)
    g=geometry();width=math.floor(187*width_scale/100+.5);empty=math.floor(46*width_scale/100+.5)
    assert g['track']==width and g['empty']==empty and abs(g['font']-12*font_scale/100)<.02,(mode,theme,g)
    expected=flip_width if mode=='horizontal' else width
    assert abs(g['tile']-(expected-4))<.1 and g['border']==1,(mode,theme,g,expected)
    if mode=='graph':
     assert len(g['lanes'])>1 and all(n['w']==width for n in g['lanes']) and g['node']==width-4,(mode,theme,g)
     assert min(b['x']-a['x']-a['w'] for a,b in zip(g['lanes'],g['lanes'][1:]))==24,(mode,theme,g)
    else:assert abs(g['cell']-expected)<.1,(mode,theme,g)
    assert model()==before,(mode,theme,'appearance changed project')
    log('track and font propagation '+mode+' '+theme,{'track':width,'font':g['font'],'cell':expected,'tile':g['tile']})
  p.evaluate("document.documentElement.style.removeProperty('--dm-grid-flip-cell-width')")
 p.close()
 # Independent width expectations from the contract, measured on shipped SVG paths.
 p=setup(b,h);before=model()
 for theme in ('dark','light'):
  p.evaluate('theme=>document.documentElement.dataset.theme=theme',theme)
  for unit,start,end in ((1,4,1),(2,8,2),(1,4,1)):
   p.evaluate('''u=>{document.documentElement.style.setProperty('--dm-unit',u+'px');qaMode('vertical',0,false)}''',unit);p.wait_for_timeout(160)
   r=p.evaluate('''()=>{const local=[...document.querySelectorAll('.graph-wires .graph-wire-local')].filter(n=>n.getAttribute('d').includes(' Z'));const widths=local.map(n=>{const a=n.getAttribute('d').match(/-?\\d+(?:\\.\\d+)?/g).map(Number);return [Math.abs(a[6]-a[0]),Math.abs(a[4]-a[2]),n.getBBox().width]});const curves=[...document.querySelectorAll('.graph-wires .graph-wire-before')].map(n=>{const [a,b]=n.getAttribute('d').split(' L');const nums=t=>t.match(/-?\\d+(?:\\.\\d+)?/g).map(Number);const x=nums(a),y=nums(b);return [Math.hypot(x[0]-y.at(-2),x[1]-y.at(-1)),Math.hypot(x.at(-2)-y[0],x.at(-1)-y[1])]});const equal=[...document.querySelectorAll('.graph-wires .graph-wire-equal')].map(n=>parseFloat(getComputedStyle(n).strokeWidth));const tile=document.querySelector('.graph-node.graph-uncertain .graph-tile-outline rect');return {widths,curves,equal,outline:tile?parseFloat(getComputedStyle(tile).strokeWidth):null,frame:parseFloat(getComputedStyle(document.querySelector('.panel-cap.right')).borderLeftWidth)};}''')
   assert r['widths'] and all(abs(a-start)<.01 and abs(b-end)<.01 and abs(c-start)<.01 for a,b,c in r['widths']),(theme,unit,r)
   assert r['curves'] and all(abs(a-start)<.003 and abs(b-end)<.003 for a,b in r['curves']),(theme,unit,r)
   assert r['equal'] and all(x==2*unit for x in r['equal']) and r['outline']==unit and r['frame']==2*unit,(theme,unit,r)
   assert model()==before,(theme,unit,'wire token changed model')
   log('SVG and board stroke propagation '+theme,{'unit':unit,'localPaths':len(r['widths']),'equalPaths':len(r['equal']),'curvedPaths':len(r['curves']),'widths':[start,end],'frame':r['frame']})
 p.close()
 # Canvas text layout and paint use the same role as real note editor CSS.
 p=setup(b,h);click(p,'notes-toggle');p.locator('[data-action=notes-switch][data-tab=notes]').click();p.locator('.notes-editor[contenteditable]').first.wait_for()
 for theme in ('dark','light'):
  p.evaluate('theme=>document.documentElement.dataset.theme=theme',theme)
  for size in (14,18,14):
   r=p.evaluate('''size=>{const s=document.documentElement.style;s.setProperty('--dm-doc-body',size+'px');const e=document.querySelector('.notes-editor[contenteditable]'),c=document.createElement('canvas').getContext('2d');const l=qaPdfText.layout(c,'Atlas Beta Gamma Delta',90,'--dm-doc-body','regular',Math.ceil(size*1.6));const measured=c.font;const calls=[];const paint=c.fillText.bind(c);c.fillText=(text,x,y)=>{calls.push({font:c.font,text,y});paint(text,x,y)};const height=qaPdfText.paint(c,l,5,7,'#000');const sampleCalls=calls.splice(0);const scene=qaPdfText.notes();const bodies=scene.layout.sections.flatMap(sec=>sec.blocks).filter(b=>b.text.font.startsWith('400 '+size+'px '));const allBlocks=scene.layout.sections.flatMap(sec=>sec.blocks);scene.draw(c);const actualBodies=bodies.flatMap(b=>b.text.lines.map((text,i)=>({text,y:b.y+i*b.text.lineHeight})));const scenePaintMatches=actualBodies.every(b=>calls.some(a=>a.text===b.text&&a.y===b.y&&a.font.includes(size+'px')));return {sceneBodies:bodies.length,expectedBodies:allBlocks.filter(b=>b.text.font.startsWith('400 ')).length,sceneLineHeights:bodies.map(b=>b.text.lineHeight),scenePaintMatches,css:parseFloat(getComputedStyle(e).fontSize),line:parseFloat(getComputedStyle(e).lineHeight),measured,layout:l.font,paint:sampleCalls,height,lines:l.lines};}''',size)
   assert r['css']==size and abs(r['line']-size*1.6)<.02 and f'{size}px' in r['measured'] and f'{size}px' in r['layout'],(theme,size,r)
   assert len(r['paint'])==len(r['lines']) and r['height']==len(r['lines'])*math.ceil(size*1.6) and all(c['font']==r['measured'] and c['text']==r['lines'][i] and c['y']==7+i*math.ceil(size*1.6) for i,c in enumerate(r['paint'])),(theme,size,r)
   assert r['sceneBodies']>0 and r['sceneBodies']==r['expectedBodies'] and r['scenePaintMatches'] and all(x==math.ceil(size*1.6) for x in r['sceneLineHeights']),(theme,size,r)
   log('document CSS and canvas text '+theme,{'size':size,'lines':len(r['lines']),'height':r['height'],'sceneBodies':r['sceneBodies']})
 p.close();assert not errors,errors

def layer_motion_icons(b,h):
 p=setup(b,h)
 for theme in ('dark','light'):
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
  click(p,'notes-toggle');p.locator('[data-action=notes-switch][data-tab=notes]').click()
  for modal in (False,True):
   if modal:click(p,'notes-expand')
   note=p.locator('.notes-section-top').first;note.click(button='right')
   menu=p.locator('.context-menu');menu.wait_for();button=menu.locator('[data-menu=edit]')
   hit=button.evaluate("n=>{const r=n.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {hit:n.contains(t),target:t?.className,layer:getComputedStyle(n.parentElement).zIndex}}")
   assert hit['hit'],('note menu blocked',theme,modal,hit)
   assert hit['layer']==('4' if modal else '30'),(theme,modal,hit)
   p.keyboard.press('Escape');assert not menu.count() and p.locator('.notes-panel').is_visible()
   note.click(button='right');button.click();assert not menu.count(),(theme,modal,'actual click')
   assert p.evaluate("()=>document.activeElement.matches('input,textarea,[contenteditable=true]')"),(theme,modal,'edit focus')
   p.keyboard.press('Escape')
   log('note menu actual hit and edit '+theme+' '+str(modal),hit)
  # The modal backdrop must receive clicks outside the panel, not the board.
  if not p.locator(".notes-widget.is-modal").count():click(p,"notes-expand")
  outside=p.evaluate("""()=>{const r=document.querySelector('.notes-panel').getBoundingClientRect();for(let y=5;y<innerHeight;y+=15)for(let x=5;x<innerWidth;x+=15)if(x<r.left||x>r.right||y<r.top||y>r.bottom){const n=document.elementFromPoint(x,y);if(n?.matches('.notes-modal-backdrop'))return [x,y]}return null}""")
  assert outside,(theme,'modal backdrop not hit',p.locator('.notes-widget').get_attribute('class'),box(p,'.notes-panel'),p.evaluate('()=>document.elementFromPoint(5,5)?.outerHTML.slice(0,200)'));p.mouse.click(*outside);assert not p.locator('.notes-widget.is-open').count();log('modal backdrop hit '+theme,outside)
  # CSS transition timing, actual WAAPI animation, reduced-motion bypass.
  p.emulate_media(reduced_motion='no-preference');click(p,'notes-toggle')
  panel=p.locator('.notes-panel');p.wait_for_function("()=>document.querySelector('.notes-panel').getAnimations().some(a=>a.transitionProperty==='transform')")
  timing=panel.evaluate("""n=>{const a=n.getAnimations().find(a=>a.transitionProperty==='transform');a.pause();const t=a.effect.getTiming();a.currentTime=0;const start=getComputedStyle(n).transform;a.currentTime=t.duration/2;const mid=getComputedStyle(n).transform;a.finish();return {duration:t.duration,easing:getComputedStyle(n).transitionTimingFunction,start,mid}}""")
  assert timing['duration']==260 and timing['easing']=='ease-out' and timing['start']!=timing['mid'],(theme,timing)
  click(p,'notes-close');p.emulate_media(reduced_motion='reduce');click(p,'notes-toggle');assert panel.evaluate('n=>n.getAnimations().length')==0;log('notes motion '+theme,timing)
  # Shared icon geometry and stroke; modal/side control dimensions remain separate.
  icons=p.locator('.notes-actions svg:visible');assert icons.count()>0
  measures=icons.evaluate_all("ns=>ns.map(n=>{const r=n.getBoundingClientRect();return [r.width,r.height,getComputedStyle(n).strokeWidth,n.getAttribute('viewBox')]})")
  assert all(m[:2]==[18,18] and m[2] in ('2','2px') and m[3]=='0 0 24 24' for m in measures),(theme,measures)
  log('notes icons '+theme,measures)
  shadows=p.evaluate("""()=>Object.fromEntries(['.notes-actions .notes-close','.notes-panel'].map(k=>[k,getComputedStyle(document.querySelector(k)).boxShadow]))""")
  # The two elevation recipes are distinct from focus/arrival rings.
  import re
  for selector,geometry,alpha in [('.notes-actions .notes-close',[0,1,4,0],.2),('.notes-panel',[0,8,24,0],.4)]:
   value=shadows[selector];lengths=[float(v) for v in re.findall(r'(-?\d+(?:\.\d+)?)px',value)]
   assert lengths==geometry and 'inset' not in value,(theme,selector,value)
   # Chromium serializes color-mix as color(srgb ... / alpha).
   match=re.search(r'/\s*([\d.]+)\)',value)
   assert match and abs(float(match[1])-alpha)<.001,(theme,selector,value)
  log('two elevation shadows '+theme,shadows);click(p,'notes-close')
 p.close();assert not errors,errors

def board_camera_contract(b,h):
 for zoom in (.8,1,1.25):
  p=setup(b,h);p.emulate_media(reduced_motion='no-preference')
  p.evaluate("z=>document.querySelector('.app').style.zoom=z",zoom)
  plus=p.locator('.graph-rail-boundary-add[data-chapter-after="3"]').first
  plus.scroll_into_view_if_needed();target=plus.bounding_box()['y']
  count=p.evaluate('qaState().graphChapters.length')
  plus.click();p.wait_for_function('n=>qaState().graphChapters.length===n',arg=count+1)
  observed=p.evaluate("""async target=>{
   const band=document.querySelector('.graph-chapter-band[data-graph-zone="9"]');
   const samples=[];
   for(let i=0;i<8;i++){await new Promise(requestAnimationFrame);samples.push(band.getBoundingClientRect().top)}
   return {error:Math.max(...samples.map(y=>Math.abs(y-target))),movement:band.getAnimations().some(a=>a.effect.getKeyframes().some(f=>f.transform))};
  }""",target)
  assert observed['error']<=1.5 and not observed['movement'],(zoom,'graph chapter anchor',observed,target)
  log('graph chapter camera anchor '+str(zoom),observed)
  p.close()

  p=setup(b,h);migration(p);p.evaluate('qaPlainGrid()')
  for reduced in (False,True):
   p.emulate_media(reduced_motion='reduce' if reduced else 'no-preference')
   p.evaluate("z=>{qaMode('vertical',0,false);document.querySelector('.app').style.zoom=z}",zoom)
   tile=p.locator('.tile[data-event="qa-event-atlas-01"]')
   text=tile.locator('.tile-text');text.scroll_into_view_if_needed()
   before=tile.bounding_box()['y'];text.dblclick();editor=tile.locator('textarea.edit-textarea')
   editor.wait_for();p.wait_for_timeout(70)
   result=editor.evaluate("""async (input,openingTop)=>{
    const tile=input.closest('.tile'),neighbors=[...document.querySelectorAll('.tile[data-event]')].filter(n=>n!==tile);
    const app=tile.closest('.app'),raf=()=>new Promise(requestAnimationFrame);
    const measure=()=>tile.getBoundingClientRect().top;
    const previous=input.value,start=measure(),height=tile.getBoundingClientRect().height;
    const edit=value=>{input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));};
    const motions=()=>document.getAnimations().filter(a=>a.id==='dm-board-movement');
    const positions=new Map(neighbors.map(n=>[n,n.getBoundingClientRect().top]));
    const sample=()=>Math.max(...neighbors.map(n=>Math.abs(n.getBoundingClientRect().top-positions.get(n))));
    edit('Dodatkowy tekst do testu edycji. '.repeat(22));
    const prior=motions();await raf();const grown=tile.getBoundingClientRect().height,first=measure();
    const peersAtFirst=sample();
    edit(previous);
    await raf();const second=measure(),superseded=prior.filter(a=>a.playState==='idle').length;
    await raf();await raf();const peerMotion=sample();
    return {opening:Math.abs(start-openingTop),drift:Math.max(Math.abs(first-start),Math.abs(second-start)),
     gain:grown-height,motions:prior.length,superseded,peersAtFirst,peerMotion,
     anchorTranslations:tile.getAnimations().filter(a=>a.effect.getKeyframes().some(f=>f.transform&&f.transform!=='none')).length,
     zoom:app.currentCSSZoom};
   }""",before)
   assert result['opening']<=1.5 and result['drift']<=1.5 and result['gain']>12 and abs(result['zoom']-zoom)<.001,(zoom,reduced,result)
   assert (not result['motions'] if reduced else result['motions']>0 and result['superseded']>0),(zoom,reduced,result)
   assert not result['anchorTranslations'],(zoom,reduced,result)
   log('grid editing camera anchor '+str(zoom)+(' reduced' if reduced else ''),result)
   editor.press('Escape')
  p.close()
 assert not errors,errors

def structural_motion_zoom(b,h):
 h=h.replace("function graphQueueMotion(kind='change',removedId=null){", "window.qaStructural={capture:kind=>{graphQueueMotion(kind);const s=graphMotionPending;graphMotionPending=null;return s},run:graphRunMotion,wire:graphAnimateWirePositions,element:graphAnimateElement,reflowCapture:graphCaptureReflow,reflow:graphAnimateEditingReflow,sync:graphSyncWirePaths};function graphQueueMotion(kind='change',removedId=null){",1)
 p=setup(b,h);p.emulate_media(reduced_motion='no-preference')
 for scale in (.8,1,1.25):
  for theme in ('dark','light'):
   p.evaluate('''([scale,theme])=>{document.documentElement.dataset.theme=theme;qaMode('vertical',0,false);document.querySelector('.app').style.zoom=String(scale)}''',[scale,theme]);p.wait_for_timeout(120)
   result=p.evaluate('''async()=>{
    const b=document.querySelector('.graph-board'),svg=b.querySelector('.graph-wires'),s=b.currentCSSZoom||1,view=document.querySelector('.upper-scroll').getBoundingClientRect();
    const nodes=[...b.querySelectorAll('.graph-node[data-graph-event]')],n=nodes.find(n=>{const r=n.getBoundingClientRect();return r.top>view.top+10&&r.bottom<view.bottom-10&&r.left>view.left&&r.right<view.right});
    if(!n)throw Error('No visible node');
    const before=n.getBoundingClientRect(),oldTop=n.style.top,oldLeft=n.style.left;
    const snapshot=qaStructural.capture('unlink');
    const band=[...b.querySelectorAll('.graph-chapter-band')].find(x=>{const r=x.getBoundingClientRect();return r.top<view.bottom&&r.bottom>view.top});
    const bandOld=band.getBoundingClientRect(),bandTop=band.style.top,bandHeight=band.style.height;
    n.style.top=(n.offsetTop+40)+'px';n.style.left=(n.offsetLeft+20)+'px';band.style.top=(band.offsetTop+24)+'px';band.style.height=(band.offsetHeight+32)+'px';
    const end=n.getBoundingClientRect(),bandEnd=band.getBoundingClientRect(),origin=b.getBoundingClientRect();
    const expected=new Map(nodes.map(el=>{const r=snapshot.nodes.get(el.dataset.graphEvent).rect;return [el.dataset.graphEvent,{x:(r.left-origin.left)/s,y:(r.top-origin.top)/s,w:r.width/s,h:r.height/s,color:el.style.getPropertyValue('--tile-accent').trim()}]}));
    const expectedPaths=new Map(qaWire.graphWirePlan(expected).map(x=>[x.key,x.d]));
    const target=new Map(nodes.map(el=>[el.dataset.graphEvent,{x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.getBoundingClientRect().height/s,color:el.style.getPropertyValue('--tile-accent').trim()}]));
    const expectedEnd=new Map(qaWire.graphWirePlan(target).map(x=>[x.key,x.d]));
    qaStructural.run(b,snapshot);
    const anim=n.getAnimations().find(a=>a.effect.getKeyframes().some(k=>k.transform?.startsWith('translate('))),chrome=band.getAnimations().find(a=>a.effect.getKeyframes().some(k=>k.height));
    if(!anim||!chrome)throw Error('Missing structural animation');
    anim.pause();anim.currentTime=0;chrome.pause();chrome.currentTime=0;
    const err=(a,z)=>Math.max(Math.abs(a.left-z.left),Math.abs(a.top-z.top),Math.abs(a.width-z.width),Math.abs(a.height-z.height));
    const nodeError=err(n.getBoundingClientRect(),before),chromeError=err(band.getBoundingClientRect(),bandOld);
    const paths=[...svg.querySelectorAll('path[data-wire-key]')];
    const numbers=x=>[...(x||'').matchAll(/-?\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?/gi)].map(m=>Number(m[0]));
    const pathDiff=plan=>Math.max(...paths.map(p=>{const a=numbers(p.getAttribute('d')),z=numbers(plan.get(p.dataset.wireKey));return a.length===z.length?Math.max(0,...a.map((v,i)=>Math.abs(v-z[i]))):1e9}));
    const pathError=pathDiff(expectedPaths);
    const ghosts=[...b.querySelectorAll('.graph-wires')].filter(x=>x!==svg),ghost=ghosts[0];
    const ghostKeys=ghosts.reduce((sum,g)=>sum+g.querySelectorAll('[data-wire-key],[id],[data-action]').length,0),ghostHidden=ghost?.getAttribute('aria-hidden')==='true';
    const fades=ghosts.flatMap(g=>g.getAnimations());
    if(fades.length!==ghosts.length)throw Error('Missing wire fade animation');
    anim.finish();chrome.finish();
    // Await the actual WAAPI completion, not a wall-clock sleep that can expire
    // before a delayed first paint under concurrent Chromium regression.
    await Promise.race([Promise.all(fades.map(a=>a.finished)),new Promise((_,reject)=>setTimeout(()=>reject(Error('Wire fade did not finish within 2s')),2000))]);
    await Promise.resolve();
    await new Promise(r=>requestAnimationFrame(r));
    const endError=err(n.getBoundingClientRect(),end),chromeEndError=err(band.getBoundingClientRect(),bandEnd),removed=ghosts.every(g=>!g.isConnected),endPathError=pathDiff(expectedEnd);
    n.style.top=oldTop;n.style.left=oldLeft;band.style.top=bandTop;band.style.height=bandHeight;
    return {scale:s,nodeError,chromeError,pathError,endPathError,endError,chromeEndError,ghostCount:ghosts.length,ghostKeys,ghostHidden,removed,paths:paths.length};
   }''')
   assert abs(result['scale']-scale)<.001 and result['nodeError']<=.6 and result['chromeError']<=.6,(scale,theme,'initial viewport alignment',result)
   assert result['pathError']<=.05 and result['paths']>0,(scale,theme,'wire start in CSS px',result)
   assert result['endError']<=.6 and result['chromeEndError']<=.6 and result['endPathError']<=.05 and result['ghostCount']==1 and result['ghostKeys']==0 and result['ghostHidden'] and result['removed'],(scale,theme,'end and isolation',result)
   log('structural motion zoom '+str(scale)+' '+theme,result)
   result=p.evaluate('''async()=>{
    const b=document.querySelector('.graph-board'),svg=b.querySelector('.graph-wires'),s=b.currentCSSZoom||1,view=document.querySelector('.upper-scroll').getBoundingClientRect();
    const nodes=[...b.querySelectorAll('.graph-node[data-graph-event]')],n=nodes.find(n=>{const r=n.getBoundingClientRect();return r.top>view.top+10&&r.bottom<view.bottom-10&&r.left>view.left&&r.right<view.right});
    const before=n.getBoundingClientRect(),oldTop=n.style.top,oldLeft=n.style.left,previous=qaStructural.reflowCapture(b);
    n.style.top=(n.offsetTop+30)+'px';n.style.left=(n.offsetLeft+10)+'px';
    const end=n.getBoundingClientRect(),origin=b.getBoundingClientRect();
    const from=new Map(nodes.map(el=>{const r=previous.nodes.get(el.dataset.graphEvent);return [el.dataset.graphEvent,{x:(r.left-origin.left)/s,y:(r.top-origin.top)/s,w:r.width/s,h:r.height/s,color:el.style.getPropertyValue('--tile-accent').trim()}]}));
    const to=new Map(nodes.map(el=>[el.dataset.graphEvent,{x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight,color:el.style.getPropertyValue('--tile-accent').trim()}]));
    const plans=[from,to].map(m=>new Map(qaWire.graphWirePlan(m).map(x=>[x.key,x.d])));
    const exact=plan=>[...svg.querySelectorAll('path[data-wire-key]')].every(path=>path.getAttribute('d')===plan.get(path.dataset.wireKey));
    qaStructural.reflow(b,previous,'not-edited-in-this-fixture');
    const animation=n.getAnimations().find(a=>a.effect.getKeyframes().some(k=>k.transform?.startsWith('translate(')));
    if(!animation)throw Error('Missing reflow animation');animation.pause();animation.currentTime=0;
    const r=n.getBoundingClientRect(),startError=Math.max(Math.abs(r.left-before.left),Math.abs(r.top-before.top)),startPaths=exact(plans[0]);
    animation.finish();await new Promise(r=>setTimeout(r,420));
    const z=n.getBoundingClientRect(),endError=Math.max(Math.abs(z.left-end.left),Math.abs(z.top-end.top)),endPaths=exact(plans[1]);
    n.style.top=oldTop;n.style.left=oldLeft;
    return {startError,endError,startPaths,endPaths,layoutHeight:previous.nodes.get(n.dataset.graphEvent).layoutHeight===n.offsetHeight};
   }''')
   assert result['startError']<=.6 and result['endError']<=.6 and result['startPaths'] and result['endPaths'] and result['layoutHeight'],(scale,theme,'editing reflow',result)
   log('editing reflow zoom '+str(scale)+' '+theme,result)
   if theme=='dark':
    result=p.evaluate('''async()=>{
     const b=document.querySelector('.graph-board'),svg=b.querySelector('.graph-wires'),s=b.currentCSSZoom||1,sc=document.querySelector('.upper-scroll');
     sc.scrollTop=Math.min(1000,sc.scrollHeight-sc.clientHeight);
     const v=sc.getBoundingClientRect(),origin=b.getBoundingClientRect(),margin=qaTokens.length('--dm-motion-overscan')*s;
     const to=new Map([...b.querySelectorAll('.graph-node[data-graph-event]')].map(n=>[n.dataset.graphEvent,{x:n.offsetLeft,y:n.offsetTop,w:n.offsetWidth,h:n.offsetHeight,color:n.style.getPropertyValue('--tile-accent').trim()}]));
     const from=new Map([...to].map(([id,r])=>[id,{...r,y:r.y+24}]));
     const old=new Map(qaWire.graphWirePlan(from).map(x=>[x.key,x.d])),plan=qaWire.graphWirePlan(to),target=new Map(plan.map(x=>[x.key,x.d]));
     qaStructural.sync(svg,to);const paths=new Map([...svg.querySelectorAll('path[data-wire-key]')].map(p=>[p.dataset.wireKey,p]));
     const shouldMove=new Set(plan.filter(spec=>{
      const boxes=[from.get(spec.fromId),from.get(spec.toId),to.get(spec.fromId),to.get(spec.toId)].filter(Boolean);
      const edges=boxes.map(r=>({left:origin.left+r.x*s,right:origin.left+(r.x+r.w)*s,top:origin.top+r.y*s,bottom:origin.top+(r.y+r.h)*s}));
      return Math.max(...edges.map(r=>r.right))>=v.left-margin&&Math.min(...edges.map(r=>r.left))<=v.right+margin&&Math.max(...edges.map(r=>r.bottom))>=v.top-margin&&Math.min(...edges.map(r=>r.top))<=v.bottom+margin&&old.get(spec.key)!==spec.d;
     }).map(spec=>spec.key));
     qaWire.graphAnimateVisibleWires(b,svg,from,to,origin,260);
     const mismatches=plan.filter(spec=>paths.get(spec.key)?.getAttribute('d')!==(shouldMove.has(spec.key)?old.get(spec.key):spec.d)).length;
     await new Promise(r=>setTimeout(r,420));
     const finalMismatches=plan.filter(spec=>paths.get(spec.key)?.getAttribute('d')!==target.get(spec.key)).length;
     sc.scrollTop=0;return {animated:shouldMove.size,stationary:plan.length-shouldMove.size,mismatches,finalMismatches};
    }''')
    assert result['animated']>0 and result['stationary']>0 and result['mismatches']==0 and result['finalMismatches']==0,(scale,'visible-only wire animation',result)
    log('visible-only wire animation zoom '+str(scale),result)
 # Cancel the actual SVG fade, then verify reduced-motion never captures a motion snapshot.
 result=p.evaluate('''async()=>{const b=document.querySelector('.graph-board'),svg=b.querySelector('.graph-wires'),snapshot=qaStructural.capture('unlink');qaStructural.run(b,snapshot);const ghost=[...b.querySelectorAll('.graph-wires')].find(x=>x!==svg),fade=ghost?.getAnimations()[0];if(!fade)throw Error('Missing wire fade');fade.cancel();await Promise.resolve();await Promise.resolve();await new Promise(r=>setTimeout(r,10));return {removed:!ghost.isConnected,live:svg.isConnected}}''')
 assert result=={'removed':True,'live':True},result;log('wire ghost cancellation',result)
 p.emulate_media(reduced_motion='reduce')
 result=p.evaluate("()=>qaStructural.capture('unlink')===null")
 assert result is True;log('structural motion reduced-motion guard')
 p.close();assert not errors,errors

def contextual_wires(b,h):
 h=h.replace('function graphLayout(board){','window.qaWireRelayout=()=>graphLayout(document.querySelector(".graph-board"));function graphLayout(board){',1)
 h=h.replace('function graphSyncWirePaths(svg,position,fade=1,oldRelationKeys=null){','window.qaWireSync=graphSyncWirePaths;function graphSyncWirePaths(svg,position,fade=1,oldRelationKeys=null){',1)
 h=h.replace("function graphAnimateWirePositions(board,fromRects,duration){","window.qaWirePositions=graphAnimateWirePositions;function graphAnimateWirePositions(board,fromRects,duration){",1)
 p=setup(b,h)
 before=p.evaluate("()=>{const s=qaState();delete s.activeTimeMs;delete s.totalTimeMs;return s}")
 for theme in ('dark','light'):
  p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
  for scope,start,end,inset in (('board',6,2,5),('svg',8,3,7),('reset',4,1,3)):
   result=p.evaluate(r'''([scope,start,end,inset])=>{
    const b=document.querySelector('.graph-board'),svg=b.querySelector('.graph-wires'),roles=['--dm-graph-wire-start-width','--dm-graph-wire-end-width','--dm-wire-source-inset'];
    const rootBefore=roles.map(n=>qaTokens.length(n));for(const e of [b,svg])for(const n of roles)e.style.removeProperty(n);
    if(scope!=='reset'){const e=scope==='board'?b:svg;roles.forEach((n,i)=>e.style.setProperty(n,[start,end,inset][i]+'px'))}
    qaWireRelayout();const nums=d=>d.match(/-?\d+(?:\.\d+)?/g).map(Number);
    const nodes=new Map([...b.querySelectorAll('.graph-node[data-graph-event]')].map(n=>[n.dataset.graphEvent,n]));
    const locals=[...svg.querySelectorAll('.graph-wire-local')].filter(n=>n.dataset.wireKey.startsWith('local:')).map(n=>{
     const node=nodes.get(n.dataset.wireKey.slice(6).split('>')[0]),a=nums(n.getAttribute('d'));
     return [Math.abs(a[6]-a[0]),Math.abs(a[4]-a[2]),a[1]-parseFloat(node.style.top)-node.offsetHeight];});
    const curves=[...svg.querySelectorAll('.graph-wire-before')].map(n=>{const [a,z]=n.getAttribute('d').split(' L'),x=nums(a),y=nums(z);return [Math.hypot(x[0]-y.at(-2),x[1]-y.at(-1)),Math.hypot(x.at(-2)-y[0],x.at(-1)-y[1])]});
    return {locals,curves,rootBefore,rootAfter:roles.map(n=>qaTokens.length(n)),local:roles.map(n=>qaTokens.length(n,svg))};
   }''',[scope,start,end,inset])
   assert result['locals'] and result['curves'] and result['local']==[start,end,inset],(theme,scope,result)
   assert all(abs(a-start)<.02 and abs(z-end)<.02 and abs(i-inset)<.6 for a,z,i in result['locals']),(theme,scope,'local path geometry',result['locals'][:5])
   assert all(abs(a-start)<.003 and abs(z-end)<.003 for a,z in result['curves']),(theme,scope,'curve geometry',result['curves'][:5])
   assert result['rootBefore']==result['rootAfter']==[4,1,3],(theme,scope,result)
   log('contextual static wires '+theme+' '+scope,{'local':len(result['locals']),'curves':len(result['curves']),'widths':[start,end],'inset':inset})
  p.emulate_media(reduced_motion='no-preference')
  for animation in ('visible','full'):
   result=p.evaluate(r'''async(animation)=>{
   const b=document.querySelector('.graph-board'),svg=b.querySelector('.graph-wires');
   svg.style.setProperty('--dm-graph-wire-start-width','8px');svg.style.setProperty('--dm-graph-wire-end-width','3px');svg.style.setProperty('--dm-wire-source-inset','7px');
   const to=new Map([...b.querySelectorAll('.graph-node[data-graph-event]')].map(n=>[n.dataset.graphEvent,{x:n.offsetLeft,y:n.offsetTop,w:n.offsetWidth,h:n.offsetHeight,color:n.style.getPropertyValue('--tile-accent').trim()}]));
   const from=new Map([...to].map(([id,r])=>[id,{...r,y:r.y+24}]));qaWireSync(svg,to);
   const paths=[...svg.querySelectorAll('.graph-wire-local')].filter(n=>n.dataset.wireKey.startsWith('local:'));
   const scale=b.currentCSSZoom||1,origin=b.getBoundingClientRect(),initialOffsets=new Map([...b.querySelectorAll('.graph-node[data-graph-event]')].map(n=>{const r=n.getBoundingClientRect(),target=to.get(n.dataset.graphEvent);return [n.dataset.graphEvent,24+(r.bottom-origin.top)/scale-target.y-target.h]}));
   const measure=()=>paths.map(n=>{const id=n.dataset.wireKey.slice(6).split('>')[0],a=n.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number),r=to.get(id);return {start:Math.abs(a[6]-a[0]),end:Math.abs(a[4]-a[2]),offset:a[1]-r.y-r.h-7,expected:animation==='full'?initialOffsets.get(id):24}});
   if(animation==='visible')qaWire.graphAnimateVisibleWires(b,svg,from,to,b.getBoundingClientRect(),800);
   else{const scale=b.currentCSSZoom||1,rects=new Map([...b.querySelectorAll('.graph-node[data-graph-event]')].map(n=>{const r=n.getBoundingClientRect();return [n.dataset.graphEvent,{left:r.left,top:r.top+24*scale,width:r.width,height:r.height}]}));qaWirePositions(b,rects,800)}
   const initial=measure();
   const deadline=performance.now()+3000;let middle=measure();while(!middle.some(x=>.05<x.offset&&x.offset<x.expected-.1)&&performance.now()<deadline){await new Promise(r=>requestAnimationFrame(r));middle=measure()}
   let final=measure();while(final.some(x=>Math.abs(x.offset)>.03)&&performance.now()<deadline){await new Promise(r=>requestAnimationFrame(r));final=measure()}
   for(const n of ['--dm-graph-wire-start-width','--dm-graph-wire-end-width','--dm-wire-source-inset'])svg.style.removeProperty(n);qaWireRelayout();
   return {initial,middle,final};
  }''',animation)
   assert all(abs(x['start']-8)<.02 and abs(x['end']-3)<.02 for k in ('initial','middle','final') for x in result[k]),(theme,'animation width')
   animated=sum(abs(x['offset']-x['expected'])<.03 for x in result['initial'])
   assert animated>0 and (animation!='full' or animated==len(result['initial'])) and all(abs(x['offset'])<.03 for x in result['final']),(theme,animation,'animation endpoints',animated)
   assert any(.05<x['offset']<x['expected']-.1 for x in result['middle']),(theme,animation,'no intermediate sample')
   log('contextual animated wires '+theme+' '+animation,{'paths':len(result['final']),'animated':animated})
  p.emulate_media(reduced_motion='reduce')
  assert p.evaluate("()=>{const s=qaState();delete s.activeTimeMs;delete s.totalTimeMs;return s}")==before,(theme,'wire render changed model')
 p.close();assert not errors,errors

def floating_layer_hits(b,h):
 # Force overlap of existing floating panels without changing their ranks.
 p=setup(b,h)
 for mode in ('graph','grid'):
  if mode=='grid':migration(p);p.evaluate('qaPlainGrid()')
  for theme in ('dark','light'):
   p.evaluate('t=>document.documentElement.dataset.theme=t',theme)
   p.locator('.tile[data-event]:visible').first.click();nav=p.locator('[data-graph-navigator]')
   if not nav.is_visible():click(p,'graph-nav-toggle')
   nav.wait_for()
   def overlap(selector):
    return p.evaluate('''s=>{const a=document.querySelector(s),panel=document.querySelector('[data-graph-navigator]'),n=panel.querySelector('[data-action=graph-nav-close]'),r=a.getBoundingClientRect(),q=n.getBoundingClientRect(),v=panel.getBoundingClientRect();panel.style.left=(v.left+r.left+r.width/2-q.left-q.width/2)+'px';panel.style.top=(v.top+r.top+r.height/2-q.top-q.height/2)+'px';const u=n.getBoundingClientRect(),x=u.left+u.width/2,y=u.top+u.height/2,t=document.elementFromPoint(x,y);return {x,y,overlap:x>r.left&&x<r.right&&y>r.top&&y<r.bottom,hit:n.contains(t),menu:!!t?.closest('.context-menu button'),top:t?.className}}''',selector)
   p.evaluate('qaMenu(550,350)');menu=p.locator('.context-menu');menu.wait_for()
   r=overlap('.context-menu button:first-child')
   assert r['overlap'] and not r['hit'] and r['menu'],(mode,theme,'menu blocked',r)
   p.keyboard.press('Escape');assert not menu.count() and nav.is_visible();log('menu above minimap '+mode+' '+theme,r)
   p.locator('[data-action=search-toggle]').hover();tip=p.locator('.dm-tooltip');tip.wait_for()
   r=overlap('.dm-tooltip')
   assert r['overlap'] and r['hit'],(mode,theme,'tooltip blocks minimap',r)
   log('tooltip pass-through '+mode+' '+theme,r);p.mouse.move(500,400);tip.wait_for(state='detached')
   p.evaluate("qaToast('Powiadomienie kontrolne','critical')");notice=p.locator('.toast');notice.wait_for()
   assert notice.get_attribute('role')=='alert'
   r=overlap('.toast')
   assert r['overlap'] and r['hit'],(mode,theme,'notice blocks minimap',r)
   p.mouse.click(r['x'],r['y']);assert not nav.is_visible(),(mode,theme,'close click failed')
   assert notice.is_visible(),(mode,theme,'notice disappeared on unrelated click')
   log('notice pass-through actual close '+mode+' '+theme,r)
   notice.wait_for(state='detached',timeout=4000)
 p.close();assert not errors,errors

if '--stage0-runtime' in sys.argv:
 alternate=Path(sys.argv[2]).read_text(encoding='utf-8') if len(sys.argv)>2 else None
 with sync_playwright() as pw:
  b=launch(pw);browser_version=b.version;stage0_runtime(b,alternate if alternate is not None else html);b.close()
 assert not errors,errors
 if alternate is None:stage0_evidence('stage0-runtime',html)
 sys.exit(0)

if '--contextual-board' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--contextual-board-html')+1]).read_text(encoding='utf-8') if '--contextual-board-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);browser_version=b.version;contextual_board(b,alternate if alternate is not None else html);b.close()
 assert not errors,errors
 if alternate is None:stage0_evidence('contextual-board',html)
 sys.exit(0)

if '--floating-layer-hits' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--floating-layer-hits-html')+1]).read_text() if '--floating-layer-hits-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);floating_layer_hits(b,alternate if alternate is not None else html);b.close()
 if alternate is None:(out/'floating-layer-hits.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--contextual-wires' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--contextual-wires-html')+1]).read_text() if '--contextual-wires-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);contextual_wires(b,alternate if alternate is not None else html);b.close()
 if alternate is None:(out/'contextual-wires.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--board-camera' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);browser_version=b.version;board_camera_contract(b,html);b.close()
 stage0_evidence('board-camera',html);sys.exit(0)

if '--structural-motion-zoom' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--structural-motion-zoom-html')+1]).read_text() if '--structural-motion-zoom-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);structural_motion_zoom(b,alternate if alternate is not None else html);b.close()
 if alternate is None:(out/'structural-motion-zoom.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--layer-motion-icons' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--layer-motion-icons-html')+1]).read_text() if '--layer-motion-icons-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);layer_motion_icons(b,alternate if alternate is not None else html);b.close()
 if alternate is None:(out/'layer-motion-icons.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--contextual-tokens' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--contextual-tokens-html')+1]).read_text() if '--contextual-tokens-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);contextual_tokens(b,alternate if alternate is not None else html);b.close()
 if alternate is None:(out/'contextual-tokens.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--board-token-geometry' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--board-token-geometry-html')+1]).read_text() if '--board-token-geometry-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);board_token_geometry(b,alternate if alternate is not None else html);b.close()
 if alternate is None:(out/'board-token-geometry.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--token-propagation' in sys.argv:
 alternate=Path(sys.argv[sys.argv.index('--token-propagation-html')+1]).read_text() if '--token-propagation-html' in sys.argv else None
 with sync_playwright() as pw:
  b=launch(pw);token_propagation(b,alternate if alternate is not None else html);b.close()
 if alternate is None:(out/'token-propagation.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 sys.exit(0)

if '--board-regression' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);browser_version=b.version
  contextual_board(b,html);assert not errors,errors
  stage0_evidence('contextual-board',html)
  rows.clear();stage0_runtime(b,html);assert not errors,errors
  stage0_evidence('stage0-runtime',html)
  for name,run in [('floating-layer-hits',lambda:floating_layer_hits(b,html)),('contextual-wires',lambda:contextual_wires(b,html)),('contextual-tokens',lambda:contextual_tokens(b,html)),('board-camera',lambda:board_camera_contract(b,html)),('structural-motion-zoom',lambda:structural_motion_zoom(b,html)),('layer-motion-icons',lambda:layer_motion_icons(b,html)),('board-design-tokens',lambda:board_design_tokens(b,html)),('board-token-geometry',lambda:board_token_geometry(b,html)),('token-propagation',lambda:token_propagation(b,html)),('shared-surfaces',lambda:shared_surfaces(b,html)),('shared-headers',lambda:shared_headers(b,html)),('navigation-contract',lambda:navigation_contract(b,html)),('navigation-smooth',lambda:navigation_contract(b,html,True)),('navigator-stage6',lambda:navigator_stage6(b,html)),('selection-contract',lambda:selection_contract(b,html)),('panel-menu-contract',lambda:panel_menu_contract(b,html)),('board-interactions',lambda:board_interactions(b,html)),('insertion-preview',lambda:insertion_preview(b,html)),('shared-rail-actions',lambda:shared_rail_actions(b,html)),('shared-components',lambda:shared_components(b,html)),('dnd-contract',lambda:dnd_contract(b,html)),('graph-dnd-groups',lambda:graph_dnd_groups(b,html)),('graph-mixed-groups',lambda:graph_mixed_groups(b,html)),('board-frame',lambda:run_frame_regression(b)),('graph-rail-pixels',lambda:graph_rail_pixels(b,html)),('zoom-geometry',lambda:zoom_geometry(b,html)),('summary-surface',lambda:summary_surface(b,html)),('graph-side-geometry',lambda:graph_side_geometry(b,html)),('section-divider-pixels',lambda:section_divider_pixels(b,html)),('migration-visibility',lambda:migration_visibility(b,html)),('pdf-summary',lambda:pdf_summary(b,html))]:
   rows.clear();run();assert not errors,errors
   stage0_evidence(name,html)
  b.close()
 sys.exit(0)

if '--pdf-summary' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);pdf_summary(b,html);b.close()
 (out/'pdf-summary.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--board-design-tokens' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);browser_version=b.version;board_design_tokens(b,html);b.close()
 stage0_evidence('board-design-tokens',html);sys.exit(0)

if '--section-divider-pixels' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);section_divider_pixels(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'section-divider-pixels.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--graph-side-geometry' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);graph_side_geometry(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'graph-side-geometry.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--summary-surface' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);summary_surface(b,html);b.close()
 (out/'summary-surface.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if '--migration-visibility' in sys.argv:
 with sync_playwright() as pw:
  b=launch(pw);migration_visibility(b,Path(sys.argv[2]).read_text() if len(sys.argv)>2 else html);b.close()
 (out/'migration-visibility.json').write_text(json.dumps({'checks':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2));sys.exit(0)

if frame_only:
 with sync_playwright() as pw:
  b=launch(pw);run_frame_regression(b);b.close()
 (out/'board-frame.json').write_text(json.dumps({'scenarios':rows,'pageerrors':errors,'storage':'mock'},ensure_ascii=False,indent=2))
 print('TOTAL',len(rows),flush=True);sys.exit(0)

with sync_playwright() as pw:
 b=launch(pw);p=setup(b,html)
 p.set_viewport_size({'width':1440,'height':900});p.evaluate("document.documentElement.dataset.theme='dark'");p.wait_for_timeout(150)
 # Actual user actions for ordinary and note context menu, tooltip and minimap.
 p.locator('.tile[data-event]').first.click(button='right');fit(p,'.context-menu');p.keyboard.press('Escape');p.evaluate('qaClearMenu()');log('real event right-click')
 click(p,'notes-toggle');p.locator('.notes-section-top').first.click(button='right');fit(p,'.context-menu');p.evaluate('qaClearMenu()');click(p,'notes-close');log('real note right-click')
 p.locator('[data-action=search-toggle]').hover();p.locator('.dm-tooltip').wait_for();fit(p,'.dm-tooltip');p.mouse.move(500,400);log('real tooltip hover')
 # User opens minimap after selecting a tile, then drags and resizes it to a viewport edge.
 p.locator('.tile[data-event]').first.click();nav=p.locator('[data-graph-navigator]');
 if not nav.is_visible():click(p,'graph-nav-toggle')
 nav.wait_for();r=fit(p,'[data-graph-navigator]');log('real minimap open',r)
 grab=p.evaluate('''()=>{const n=document.querySelector('[data-graph-navigator]'),r=n.getBoundingClientRect();for(let y=r.top+12;y<r.bottom-12;y+=4)for(let x=r.left+12;x<r.right-12;x+=4){const e=document.elementFromPoint(x,y);if(n.contains(e)&&!e.closest('[data-graph-nav-go],[data-action=graph-nav-close]'))return [x,y]}return null}''');assert grab; p.mouse.move(*grab);p.mouse.down();p.mouse.move(30,30,steps=12);p.mouse.up();p.wait_for_timeout(100);m=fit(p,'[data-graph-navigator]');assert abs(m['w']-r['w'])<=1 and abs(m['h']-r['h'])<=1 and m['x']<r['x']-20,(r,m);log('minimap drag',m)
 r=box(p,'[data-graph-navigator]');p.mouse.move(r['right']-6,r['bottom']-6);p.mouse.down();p.mouse.move(r['right']+80,r['bottom']+40,steps=12);p.mouse.up();p.wait_for_timeout(100);r2=fit(p,'[data-graph-navigator]');assert r2['w']>r['w']+20 and r2['h']>r['h']+10,(r,r2);log('minimap resize',r2)
 p.set_viewport_size({'width':600,'height':400});p.wait_for_timeout(100);fit(p,'[data-graph-navigator]');log('minimap after viewport shrink');p.set_viewport_size({'width':1440,'height':900});click(p,'graph-nav-toggle')
 # Real layout: within diagram bounds, no overlapping miniature rectangles, clickable geometry.
 def mini_check(page,mode):
  page.locator('.tile[data-event]').first.click();nav=page.locator('[data-graph-navigator]')
  if not nav.is_visible():click(page,'graph-nav-toggle')
  nav.wait_for();page.wait_for_timeout(80)
  result=page.evaluate('''()=>{const d=document.querySelector('.graph-nav-diagram'),r=d.getBoundingClientRect(),ns=[...d.querySelectorAll('.graph-nav-mini-node')].map(n=>n.getBoundingClientRect());let overlap=0,out=0;for(let i=0;i<ns.length;i++){const a=ns[i];if(a.left<r.left-1||a.right>r.right+1||a.top<r.top-1||a.bottom>r.bottom+1)out++;for(let j=0;j<i;j++){const b=ns[j];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)overlap++}}return {count:ns.length,overlap,out,zoom:getComputedStyle(d).zoom}}''');assert result['count']>0 and result['overlap']==0 and result['out']==0,(mode,result);log('minimap actual geometry '+mode,result)
  # Same real navigation contract in both modes, with and without animation.
  before=page.evaluate('qaNavState()');model=page.evaluate('qaState()')
  target=nav.locator('.graph-nav-mini-node:not(.is-primary)').first
  assert target.count(),(mode,'no neighbour')
  target_id=target.get_attribute('data-graph-nav-go')
  page.emulate_media(reduced_motion='no-preference');target.click()
  arrival=page.locator('.tile.is-navigation-target')
  arrival.wait_for(state='attached');page.wait_for_function('id=>qaNavState().arrival===id',arg=target_id)
  after=page.evaluate('qaNavState()');assert after['root']==before['root'] and after['selected']==before['selected'] and after['graphSelection']==before['graphSelection'],(mode,before,after)
  assert arrival.count()==1
  pulse=arrival.evaluate("""n=>{const a=n.getAnimations().find(a=>a.animationName==='dmNavigatorArrive');if(!a)return {error:'no pulse',computed:getComputedStyle(n).animationName};a.pause();a.currentTime=0;const start=getComputedStyle(n).boxShadow;a.currentTime=a.effect.getTiming().duration*.45;const middle=getComputedStyle(n).boxShadow;a.finish();return {start,middle}}""")
  assert pulse.get('start') and pulse['start']!=pulse['middle'],(mode,pulse)
  page.emulate_media(reduced_motion='reduce');nav.locator('.graph-nav-mini-node.is-primary').click();page.wait_for_function('()=>qaNavState().arrival===qaNavState().root')
  assert arrival.count()==1 and not arrival.evaluate("n=>n.getAnimations().some(a=>a.animationName==='dmNavigatorArrive')"),(mode,'reduced motion')
  final=page.evaluate('qaState()');assert final['events']==model['events'] and final['chapters']==model['chapters'],mode
  click(page,'graph-nav-toggle');assert arrival.count()==0 and page.evaluate('qaNavState().arrival') is None
  log('real minimap jump, pulse, reduced motion and close '+mode,{'target':target_id,'pulse':True})
 for t in ['dark','light']:
  p.evaluate('t=>document.documentElement.dataset.theme=t',t);mini_check(p,'graph-'+t)
 # SVG test on actual browser animation object. Local geometry is invariant with scaling.
 for width in [175,350,525]:
  p.emulate_media(reduced_motion='no-preference')
  for scene,expect in [('moving',[178,64]),('label-drag',[-63,-106])]:
   info=p.evaluate('''a=>{let host=document.createElement('div');host.className='dm-demo-visual';host.style.cssText=`position:fixed;top:0;left:0;width:${a[0]}px;z-index:10000`;host.innerHTML=qaDemo(a[1]);document.body.append(host);const g=host.querySelector('.demo-drag');const anim=g.getAnimations()[0];anim.pause();anim.currentTime=anim.effect.getTiming().duration;const m=new DOMMatrix(getComputedStyle(g).transform);const result=[m.e,m.f];host.remove();return result}''',[width,scene]);assert all(abs(a-b)<.1 for a,b in zip(info,expect)),(width,scene,info);log('SVG endpoint',[width,scene,info])
  p.emulate_media(reduced_motion='reduce')
  assert p.evaluate('''()=>{const h=document.createElement('div');h.innerHTML=qaDemo('moving');document.body.append(h);let n=h.querySelector('.demo-drag').getAnimations().length;h.remove();return n}''')==0;log('reduced motion SVG',width)
 # Actual rendered board configurations, including prior exact HTML for comparative geometry.
 old=setup(b,base,False) if base else None
 for mode in ['graph','migration','plain']:
  if mode=='migration':
   migration(p)
   if old:migration(old)
   for t in ['dark','light']:
    p.evaluate('t=>document.documentElement.dataset.theme=t',t);mini_check(p,'grid-'+t)
  if mode=='plain':
   p.evaluate('qaPlainGrid()')
   if old:old.evaluate('qaPlainGrid()')
   p.evaluate('qaMode("vertical",0,false)');p.wait_for_timeout(120)
   for t in ['dark','light']:
    p.evaluate('t=>document.documentElement.dataset.theme=t',t);mini_check(p,'plain-grid-'+t)
  for cfg in [('vertical',0,False),('vertical',2,True),('horizontal',0,False)]:
   p.evaluate('a=>qaMode(...a)',cfg);p.wait_for_timeout(100);r=board(p);assert len(r['ts'])==153 and len(r['model'])==153 and not r['overlap'],(mode,cfg,r['overlap'],len(r['ts']))
   assert all(abs(c['actual']-c['expected'])<=1 for c in r['cols']),(mode,cfg,[c for c in r['cols'] if abs(c['actual']-c['expected'])>1][:5]);delta=None
   if old:
    old.evaluate('a=>qaMode(...a)',cfg);old.wait_for_timeout(100);q=board(old);assert [t['id'] for t in r['ts']]==[t['id'] for t in q['ts']];delta=max(abs(t[k]-s[k]) for t,s in zip(r['ts'],q['ts']) for k in ['w','h'])
   log('board geometry',[mode,cfg,len(r['ts']),len(r['cols']),delta]);
   if mode=='migration' and cfg[1]==0:
    dots=p.evaluate('''()=>[...document.querySelectorAll('.dm-mig-wires circle')].map(n=>({r:Number(n.getAttribute('r')),stroke:parseFloat(getComputedStyle(n.parentNode.querySelector('line')).strokeWidth)}))''');assert all(abs(d['r']-d['stroke']*1.5)<.01 for d in dots),dots;log('migration endpoint radius '+cfg[0],len(dots))

 # Actual GRID pointer drag and cancellation on a visible event; never mutate the fixture.
 p.evaluate('qaMode("vertical",0,false)');p.wait_for_timeout(120);tile=p.locator('.chapter .tile[data-event]').first;tile.scroll_into_view_if_needed();id=tile.get_attribute('data-event');r=tile.bounding_box();before=p.evaluate('qaState()')
 p.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);p.mouse.down();p.mouse.move(r['x']+r['width']/2+24,r['y']+r['height']/2+18,steps=8);ghost=p.locator('.dm-grid-drag-ghost');ghost.wait_for();assert ghost.evaluate("n=>n.inert&&n.getAttribute('aria-hidden')==='true'&&!n.hasAttribute('data-event')&&!n.querySelector('[data-action],[data-event],[id]')");p.keyboard.press('Escape');p.mouse.up();assert ghost.count()==0 and p.locator(f'.chapter .tile[data-event="{id}"]').count()==1;after=p.evaluate('qaState()');assert before['events']==after['events'] and before['chapters']==after['chapters'];log('GRID pointer ghost and Escape cancellation')
 # Open analytics at both wide and narrow sizes; verify actual measured text fit.
 p.close();p=setup(b,html)
 for width in [1440,800,600]:
  p.set_viewport_size({'width':width,'height':900});p.wait_for_timeout(120)
  if width==1440:click(p,'analytics')
  p.wait_for_timeout(200)
  result=p.evaluate('''()=>[...document.querySelectorAll('[data-a-balance-bar] .dm-a-balance-label')].map(n=>({visible:getComputedStyle(n).visibility!=='hidden',fits:n.getBoundingClientRect().width<=n.parentElement.getBoundingClientRect().width+.01}))''')
  assert result and all(x['visible']==x['fits'] for x in result),(width,result);log('measured balance labels',[width,len(result)])
 p.close();p=setup(b,html)
 p.evaluate('qaLink(600,400)');p.locator('.graph-link-name').first.wait_for()
 names=p.locator('.graph-link-name').evaluate_all("ns=>ns.map(n=>({text:n.textContent.slice(1),title:n.title}))")
 assert len(names)==2 and all(n['text']==n['title'] for n in names),names;log('full relation names',names)
 p.close();p=setup(b,html);p.emulate_media(reduced_motion='no-preference')
 # Run the optimized branch on real SVG paths in the local-column layout.
 p.evaluate('qaMode("vertical",2,false)');p.wait_for_timeout(500)
 result=p.evaluate('''async()=>{const board=document.querySelector('.graph-board'),svg=board.querySelector('.graph-wires'),w=qaWire;
 const to=new Map([...board.querySelectorAll('.graph-node[data-graph-event]')].map(n=>[n.dataset.graphEvent,{x:n.offsetLeft,y:n.offsetTop,w:n.offsetWidth,h:n.offsetHeight,color:n.style.getPropertyValue('--tile-accent').trim()}]));
 const from=new Map([...to].map(([id,r])=>[id,{...r,y:r.y-12}]));const g=w.graphWireGeometry(),plan=w.graphWirePlan(to),stubs=plan.filter(s=>s.segment),elements=new Map([...svg.querySelectorAll('path[data-wire-key]')].map(n=>[n.dataset.wireKey,n]));
 const chosen=stubs.find(s=>elements.has(s.key));if(!chosen)throw Error('No split wire');const a=to.get(chosen.fromId),v=document.querySelector('.upper-scroll').getBoundingClientRect(),br={left:v.left-a.x+20,top:v.top-a.y+20};
 const duration=440;w.graphAnimateVisibleWires(board,svg,from,to,br,duration);let checked=0;await new Promise((resolve,reject)=>{const start=performance.now();function sample(now){const r=elements.get(chosen.key).getBBox();if(Math.abs(r.height-g.stubLength)>.05){reject(Error('Wrong stub height '+r.height));return}checked++;if(now-start<duration+50)requestAnimationFrame(sample);else resolve()}requestAnimationFrame(sample)});
 return {stubs:stubs.length,checked,exact:elements.get(chosen.key).getAttribute('d')===chosen.d}}''');assert result['checked']>0 and result['exact'],result;log('animated split wire stubs',result)
 result=p.evaluate('''async()=>{const source=document.querySelector('.graph-node[data-graph-event]'),id=source.dataset.graphEvent,clone=qaWire.dmMakeVisualOnly(source.cloneNode(true));document.body.append(clone);const live=document.querySelectorAll(`[data-graph-event="${CSS.escape(id)}"]`).length,actions=clone.querySelectorAll('[data-event],[data-action],[id],[tabindex]').length,inert=clone.inert&&clone.getAttribute('aria-hidden')==='true';const a=qaWire.dmAnimateRemoval(clone,150,'ease');await a.finished;await Promise.resolve();return {live,actions,inert,removed:!clone.isConnected}}''');assert result=={'live':1,'actions':0,'inert':True,'removed':True},result;log('real DOM ghost isolation and removal',result)
 assert not errors,errors;b.close()
(out/'browser-targeted.json').write_text(json.dumps({'checks':rows,'pageerrors':errors},indent=2));print('TOTAL',len(rows),flush=True)
