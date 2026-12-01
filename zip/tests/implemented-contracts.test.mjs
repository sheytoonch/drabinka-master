import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const pre=readFileSync(new URL('../src/js/00-prelude.js',import.meta.url),'utf8');
const part=pre.slice(pre.indexOf('function dmLayoutRect('),pre.indexOf('function dmPlaceContextMenu('));
const calls=[];const {dmScrollDocumentTarget,dmReleaseDownloadUrl,dmEventCountWord,dmLayoutRect,dmScrollAnchorOffset,dmScrollLimit}=new Function('dmCssLength','setTimeout','URL',part+';return {dmScrollDocumentTarget,dmReleaseDownloadUrl,dmEventCountWord,dmLayoutRect,dmScrollAnchorOffset,dmScrollLimit}')(()=>16,(fn,ms)=>calls.push([fn,ms]),{revokeObjectURL:u=>calls.push(u)});
test('W50-01: wspólna kotwica notatek mierzy rzeczywisty kontener i cel',()=>{
 const list={clientHeight:300,scrollTop:100,getBoundingClientRect:()=>({top:40})};const target={getBoundingClientRect:()=>({top:180})};
 dmScrollDocumentTarget(list,target);assert.equal(list.scrollTop,224);
 list.scrollTop=100;dmScrollDocumentTarget(list,target,.2);assert.equal(list.scrollTop,180);
 dmScrollDocumentTarget(null,target);dmScrollDocumentTarget(list,null);assert.equal(list.scrollTop,180);
});
test('W50-02: wspólne zwalnianie URL zachowuje niezależne budżety plików',()=>{
 dmReleaseDownloadUrl('json');dmReleaseDownloadUrl('pdf','pdf');assert.deepEqual(calls.map(x=>x[1]),[2500,30000]);calls[0][0]();calls[1][0]();assert.deepEqual(calls.slice(2),['json','pdf']);
});
test('W50-03: jedna polska odmiana także dla liczb większych od czterech',()=>{
 for(const [n,word] of [[0,'wydarzeń'],[1,'wydarzenie'],[2,'wydarzenia'],[4,'wydarzenia'],[5,'wydarzeń'],[12,'wydarzeń'],[22,'wydarzenia'],[112,'wydarzeń'],[124,'wydarzenia']])assert.equal(dmEventCountWord(n),word);
});

const motion=readFileSync(new URL('../src/js/08-motion-camera.js',import.meta.url),'utf8');
const shared=pre.slice(pre.indexOf('function dmMakeVisualOnly('),pre.indexOf('function dmHorizontalBoardWidth('));
const {dmMakeVisualOnly,dmAnimateRemoval,dmInterpolatePositions}=new Function(shared+';return {dmMakeVisualOnly,dmAnimateRemoval,dmInterpolatePositions}')();
const pathFns=motion.slice(motion.indexOf('function graphHorizontalWireEndpoints('),motion.indexOf('// Stabilna lista ścieżek,'));
const {graphWirePath}=new Function('graphTaperedVertical','graphTaperedCurve',pathFns+';return {graphWirePath}')((x,a,b)=>[x,a,b],(...coords)=>coords);
test('W51-01: interpolacja zachowuje metadane celu, nieruchome nowe elementy i końcowe pozycje',()=>{
 const a=new Map([['a',{x:0,y:10,w:100,h:50,color:'old'}]]),b=new Map([['a',{x:20,y:30,w:120,h:70,color:'new'}],['b',{x:5,y:10,w:15,h:20}]]);
 assert.deepEqual(dmInterpolatePositions(a,b,.5).get('a'),{x:10,y:20,w:110,h:60,color:'new'});assert.deepEqual(dmInterpolatePositions(a,b,0).get('b'),b.get('b'));assert.equal(dmInterpolatePositions(a,b,1),b);assert.equal(a.get('a').x,0);
});
test('W51-02: przewód między strefami zachowuje właściwy segment także w interpolacji',()=>{
 const a=new Map([['a',{x:0,y:20,w:100,h:40}],['b',{x:200,y:300,w:120,h:40}]]),b=new Map([['a',{x:20,y:30,w:100,h:50}],['b',{x:220,y:350,w:120,h:50}]]),g={sourceInset:3,targetInset:8,stubLength:9,controlRatio:.45};
 for(const k of [0,.25,.5,.75,1]){const m=dmInterpolatePositions(a,b,k),x=m.get('a'),y=m.get('b'),spec={kind:'graph-wire-local',fromId:'a',toId:'b'},out=graphWirePath({...spec,segment:'out'},m,g),inside=graphWirePath({...spec,segment:'in'},m,g),full=graphWirePath(spec,m,g);assert.equal(out[2]-out[1],g.stubLength);assert.equal(inside[2]-inside[1],g.stubLength);assert.equal(inside[0],y.x+y.w/2);assert.equal(out[0],x.x+x.w/2);assert.ok(full[2]-full[1]>g.stubLength);}
});
test('W51-03: wizualna kopia nie ma identyfikatorów ani akcji, a oryginał zachowuje się bez zmian',()=>{
 const mock=(attrs,children=[])=>({attributes:Object.keys(attrs).map(name=>({name})),attrs:{...attrs},querySelectorAll:()=>children,removeAttribute(name){delete this.attrs[name]},setAttribute(name,value){this.attrs[name]=value},classList:{remove(){}}});
 const child=mock({'data-event':'a',id:'id',tabindex:'0',draggable:'true',title:'Title',style:'color:currentColor'}),node=mock({'data-graph-event':'a'},[child]);dmMakeVisualOnly(node,{stripTitle:true});assert.equal(node.inert,true);assert.deepEqual(node.attrs,{'aria-hidden':'true'});assert.deepEqual(child.attrs,{style:'color:currentColor'});
});
test('W51-04: animowana kopia znika po zakończeniu i anulowaniu animacji',async()=>{
 for(const rejected of [false,true]){let removed=0;const node={remove(){removed++},animate(frames,options){assert.equal(options.duration,440);assert.equal(frames.length,2);return {finished:rejected?Promise.reject(Error('cancel')):Promise.resolve()}}};dmAnimateRemoval(node,440,'ease');await Promise.resolve();assert.equal(removed,1);}
});

const offset=motion.slice(motion.indexOf('function navigatorScrollOffset('),motion.indexOf('function navigatorScrollTo('));
const navigatorScrollOffset=new Function('dmScrollAnchorOffset',offset+';return navigatorScrollOffset')(dmScrollAnchorOffset);
test('W52-01: centrowanie nawigacji nie zależy od CSS zoom i respektuje granice',()=>{
 for(const scale of [.5,1,1.25,1.5,2])for(const current of [0,100,300])for(const desired of [-10,0,50,250,500,550]){
  const view=40,viewSize=200,targetSize=60*scale,targetStart=view+(desired-current+viewSize/2-30)*scale;
  assert.ok(Math.abs(navigatorScrollOffset(current,500,targetStart,targetSize,view,viewSize,scale)-Math.max(0,Math.min(500,desired)))<1e-9);
 }
});
test('W52-02: renderer minimapy używa jednej geometrii, koduje treść i rozróżnia role',()=>{
 const body=motion.slice(motion.indexOf('const NAVIGATOR_ROLES='),motion.indexOf('function graphNavigatorAdd('));
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const nodes=[{id:'a',role:'primary',x:20,y:30,title:'<A>',trackName:'"X"'},{id:'b',role:'later',x:52,y:50,title:'B',trackName:'Y'}];
 const graph=()=>({nodes,width:80,height:80,lines:'<svg/>'}),grid=()=>({nodes,width:80,height:80});
 for(const graphMode of [true,false]){
  const buttons=nodes.map(({id})=>({dataset:{graphNavGo:id},classList:{toggle(name,value){this[name]=value}},setAttribute(name,value){this[name]=value},removeAttribute(name){delete this[name]}}));
  const imports={'06-core-state':{graphNavigatorViewedId:'b'},'00-core':{esc,root:{querySelectorAll:()=>buttons}}};
  const render=new Function('MINIMAP_LAYOUT','__dmImports','isGraphMode','dmWithCssSnapshot','graphWithReadCache','graphNavigatorLayout','gridNavigatorLayout',body+';return {navigatorDiagramMarkup,navigatorPaintViewed}')({nodeWidthPx:24,nodeHeightPx:12},imports,()=>graphMode,work=>work(),work=>work(),graph,grid);
  const markup=render.navigatorDiagramMarkup('a',{});
  assert.match(markup,/is-primary" data-graph-nav-go="a" style="left:8px;top:24px"/);
  assert.match(markup,/data-graph-nav-go="b" style="left:40px;top:44px"/);
  assert.match(markup,/&lt;A&gt;, &quot;X&quot;/);assert.match(markup,/późniejsze/);
  assert.equal(markup.includes('<svg/>'),graphMode);assert.doesNotMatch(markup,/--mini-accent|<A>/);
  render.navigatorPaintViewed();
  assert.deepEqual(buttons.map(button=>[button.classList['is-viewed'],button['aria-current']]),[[false,undefined],[true,'true']]);
 }
});

test('W61-01: geometry viewport/layout and scroll anchors share the same coordinate conversion',()=>{
 for(const scale of [.5,1,1.25,1.5,2]){
  const origin={left:20,top:40},rect={left:20+30*scale,top:40+80*scale,width:187*scale,height:18*scale};
  assert.deepEqual(dmLayoutRect(rect,origin,scale),{left:30,top:80,width:187,height:18});
  assert.equal(dmScrollAnchorOffset(100,rect.top,origin.top+25*scale,scale),155);
  assert.equal(dmScrollAnchorOffset(100,rect.top,origin.top+100*scale,scale),80);
  const list={currentCSSZoom:scale,clientHeight:300,scrollTop:100,getBoundingClientRect:()=>origin};
  dmScrollDocumentTarget(list,{getBoundingClientRect:()=>rect},.2);assert.equal(list.scrollTop,120);
 }
 assert.equal(dmScrollLimit({scrollHeight:400,clientHeight:100}),300);assert.equal(dmScrollLimit({scrollWidth:90,clientWidth:100},'x'),0);
});
