(()=>{'use strict';
const DM_MENU_SEPARATOR='<hr class="toolbar-menu-separator">';
// DM_DESIGN_TOKEN_LENGTH_BEGIN
// Absolute px tokens only. Computed custom properties can still contain calc().
const dmLengthExpressionCache=new Map();
let dmCssSnapshot=null;
// A snapshot is synchronous and belongs to one element. Nested calls in that
// context share reads; a different context must never reuse its values.
function dmCssContext(){return dmCssSnapshot?.context||document.documentElement}
function dmWithCssSnapshot(run,context=dmCssContext()){
 const previous=dmCssSnapshot;
 if(previous?.context===context)return run();
 dmCssSnapshot={context,style:getComputedStyle(context),values:new Map()};
 try{return run()}finally{dmCssSnapshot=previous}
}
function dmCssText(name,context=dmCssContext()){
 const snapshot=dmCssSnapshot;
 if(snapshot?.context!==context)return getComputedStyle(context).getPropertyValue(name).trim();
 if(!snapshot.values.has(name))snapshot.values.set(name,snapshot.style.getPropertyValue(name).trim());
 return snapshot.values.get(name);
}
function dmCssNumber(name,context){const raw=dmCssText(name,context);if(!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(Number(raw)))throw new Error('Invalid CSS number: '+name+' = '+raw);return Number(raw)}
function dmCssTime(name,context){const raw=dmCssText(name,context);if(!/^\d+(?:\.\d+)?ms$/.test(raw))throw new Error('Invalid CSS time: '+name+' = '+raw);return Number(raw.slice(0,-2))}
function dmCssLength(name,context){
 const root=document.documentElement,raw=dmCssText(name,context);
 if(/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)px$/i.test(raw)){const value=Number(raw.slice(0,-2));if(!Number.isFinite(value))throw new Error('Invalid CSS length: '+name);return value;}
 if(raw==='0')return 0;
 if(dmLengthExpressionCache.has(raw))return dmLengthExpressionCache.get(raw);
 const grammar=raw.replace(/(?:calc|min|max|clamp)\(/g,'(').replace(/(?:\d+(?:\.\d*)?|\.\d+)px/gi,'0');
 if(!raw||!/^[\d.\s+*/(),-]+$/.test(grammar)||!CSS.supports('width',raw))throw new Error('Invalid absolute CSS length: '+name+' = '+raw);
 const probe=document.createElement('div');
 probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;contain:strict;box-sizing:content-box;min-width:0;max-width:none;height:0;padding:0;border:0;margin:0;';
 const originRaw=dmCssText('--dm-length-probe-origin',root),origin=Number(originRaw.slice(0,-2));
 if(!/^\d+px$/.test(originRaw)||!Number.isFinite(origin)||origin<=0)throw new Error('Invalid CSS probe origin');
 probe.style.width='calc('+origin+'px + ('+raw+'))';
 if(!probe.style.width)throw new Error('Invalid CSS expression: '+name);
 root.appendChild(probe);
 let result;try{result=Number.parseFloat(getComputedStyle(probe).width)-origin}finally{probe.remove()}
 if(!Number.isFinite(result)||Math.abs(result)>=origin)throw new Error('Invalid CSS result: '+name);
 if(dmLengthExpressionCache.size>=128)dmLengthExpressionCache.clear();
 dmLengthExpressionCache.set(raw,result);return result;
}
// DM_DESIGN_TOKEN_LENGTH_END
// DM_APPEARANCE_BEGIN
// Numeric preference contracts, not the discrete palette intensity scale.
const DM_PERCENT_FULL=100;
const DM_COLOR_INTENSITY_VERSION=3;
const DM_INTENSITY_PREF=Object.freeze({min:0,max:DM_PERCENT_FULL,step:10,default:DM_PERCENT_FULL/2});
const DM_APPEARANCE_PREFS=Object.freeze({
 textScale:Object.freeze({min:80,max:160,default:DM_PERCENT_FULL}),
 trackWidthScale:Object.freeze({min:75,max:150,default:DM_PERCENT_FULL}),
 placementIntensity:DM_INTENSITY_PREF,
 trackIntensity:DM_INTENSITY_PREF,labelIntensity:DM_INTENSITY_PREF
});
function dmBoundAppearance(key,n){
 const {min,max,step=1}=DM_APPEARANCE_PREFS[key];
 return Math.max(min,Math.min(max,min+Math.round((n-min)/step)*step));
}
function dmScaleInput(key,value){return dmBoundAppearance(key,Number(value)||DM_APPEARANCE_PREFS[key].default)}
function dmNormalizeAppearance(key,value){return key==='textScale'||key==='trackWidthScale'?dmScaleInput(key,value):dmBoundAppearance(key,Number.isFinite(value)?value:DM_APPEARANCE_PREFS[key].default)}
function dmRestoreAppearance(target,saved){
 const resetColors=!Number.isFinite(saved.colorIntensityVersion)||saved.colorIntensityVersion<DM_COLOR_INTENSITY_VERSION;
 const update=resetColors?{colorIntensityVersion:DM_COLOR_INTENSITY_VERSION}:null;
 for(const [key,pref] of Object.entries(DM_APPEARANCE_PREFS)){
  if(resetColors&&pref===DM_INTENSITY_PREF){
   target[key]=pref.default;
   update[key]=pref.default;
  }else if(Number.isFinite(saved[key])){
   target[key]=dmBoundAppearance(key,saved[key]);
  }
 }
 return update;
}
function dmAppearanceDefaults(){return Object.fromEntries(Object.entries(DM_APPEARANCE_PREFS).map(([key,d])=>[key,d.default]))}
function dmIntensityRangeAttrs(key){const d=DM_APPEARANCE_PREFS[key];return `min="${d.min}" max="${d.max}" step="${d.step}"`}
function dmRatingInterpolation(intensity){const {min,max,default:anchor}=DM_APPEARANCE_PREFS.placementIntensity,low=intensity<=anchor;return {from:low?'low':'mid',to:low?'mid':'high',t:low?(intensity-min)/(anchor-min):(intensity-anchor)/(max-anchor)}}
// DM_APPEARANCE_END
// Shared viewport contract. Coordinates and extent must be in the same space;
// minimap passes its own zoom-adjusted viewport. Anchoring remains caller-specific.
// Evaluate CSS cubic-bezier for JS-painted wires, using the same curve as WAAPI.
function dmBezierEasing(css){
 const m=css.match(/^cubic-bezier\(\s*([-+\d.]+)\s*,\s*([-+\d.]+)\s*,\s*([-+\d.]+)\s*,\s*([-+\d.]+)\s*\)$/);
 if(!m)throw Error('Invalid cubic-bezier: '+css);
 const [x1,y1,x2,y2]=m.slice(1).map(Number);
 const cubic=(u,a,b)=>3*a*(1-u)*(1-u)*u+3*b*(1-u)*u*u+u*u*u;
 return t=>{if(t<=0)return 0;if(t>=1)return 1;let low=0,high=1,u=.5;for(let i=0;i<12;i++){u=(low+high)/2;if(cubic(u,x1,x2)<t)low=u;else high=u}return cubic(u,y1,y2)};
}
// One motion significance threshold, in board CSS pixels. This is a visual
// reflow filter, not a solver tolerance or a gesture threshold.
// Visual copies must never take part in model lookup or delegated actions.
function dmMakeVisualOnly(node,{stripTitle=false,clearClasses=[]}={}){
 for(const el of [node,...node.querySelectorAll('*')]){
  for(const attr of [...el.attributes])if(attr.name.startsWith('data-')||['id','tabindex','draggable','contenteditable'].includes(attr.name)||(stripTitle&&attr.name==='title'))el.removeAttribute(attr.name);
  if(clearClasses.length)el.classList.remove(...clearClasses);
 }
 node.setAttribute('aria-hidden','true');node.inert=true;
 return node;
}
function dmAnimateRemoval(node,duration,easing,fill='none'){
 const animation=node.animate([{opacity:1,transform:'translateY(0px) scale(1)'},{opacity:0,transform:'translateY(calc(-1 * var(--dm-motion-transition-distance))) scale(var(--dm-motion-transition-scale))'}],{duration,easing,fill});
 animation.finished.then(()=>node.remove(),()=>node.remove());
 return animation;
}
// Interpolation preserves destination metadata. Start/end coordinates are CSS pixels.
function dmInterpolateRect(a,b,k){
 const lerp=(x,y)=>x+(y-x)*k;
 return {...b,x:lerp(a.x,b.x),y:lerp(a.y,b.y),w:lerp(a.w,b.w),h:lerp(a.h,b.h)};
}
function dmInterpolatePositions(from,to,k){
 if(k===1)return to;
 return new Map([...to].map(([id,end])=>[id,dmInterpolateRect(from.get(id)||end,end,k)]));
}
function dmHorizontalBoardWidth(rows){
 const gap=dmCssLength('--dm-space-tight'),insert=dmCssLength('--dm-grid-flip-gap-width');
 return dmCssLength('--dm-grid-flip-title-width')+gap+rows*dmCssLength('--dm-grid-flip-cell-width')+(rows+1)*insert+2*rows*gap+2*dmCssLength('--dm-board-inset');
}
function dmMotionThreshold(){return dmCssLength('--dm-unit')*dmCssNumber('--dm-motion-structure-threshold-ratio')}
function dmMotionChanged(dx,dy,dh=0){const epsilon=dmMotionThreshold();return Math.abs(dx)>epsilon||Math.abs(dy)>epsilon||Math.abs(dh)>epsilon}
// Interleaved chapter/gap indices, not a physical size or an independent UI scale.
const dmZone=Object.freeze({chapter:i=>2*i+1,gap:i=>2*i,isChapter:z=>z%2===1,chapterIndex:z=>(z-1)/2,gapIndex:z=>z/2,last:n=>2*n,count:n=>2*n+1});
function dmFitAxis(preferred,extent,available,margin){
 return Math.max(margin,Math.min(preferred,available-extent-margin));
}
function dmFitRect(x,y,w,h,vw=innerWidth,vh=innerHeight,margin=dmCssLength('--dm-floating-screen-margin')){
 return {x:dmFitAxis(x,w,vw,margin),y:dmFitAxis(y,h,vh,margin)};
}
// Choose a side before clamping; the fit test uses exactly the same clearance as placement.
// One viewport-intersection predicate for motion sampling. Header strips can ignore
// the upper edge and edit reflow intentionally uses vertical visibility only.
function dmRectVisible(rect,view,margin,verticalOnly=false,ignoreUpper=false){
 if(!view)return true;
 const top=rect.top??rect.y,bottom=rect.bottom??(rect.y+rect.h);
 if(!(ignoreUpper||bottom>view.top-margin)||top>=view.bottom+margin)return false;
 return verticalOnly||((rect.right??(rect.x+rect.w))>view.left-margin&&(rect.left??rect.x)<view.right+margin);
}
function dmPointerPosition(x,y,w,h,vw=innerWidth,vh=innerHeight,gap=dmCssLength('--dm-pointer-clearance'),margin=dmCssLength('--dm-floating-screen-margin')){
 const axis=(p,extent,available)=>p+gap+extent<=available-margin?p+gap:p-gap-extent;
 return dmFitRect(axis(x,w,vw),axis(y,h,vh),w,h,vw,vh,margin);
}
function dmSetFloatingPosition(node,pos){node.style.left=pos.x+'px';node.style.top=pos.y+'px';}
// DOMRects use viewport pixels; scroll offsets and absolute positioning use
// layout CSS pixels. Keep the origin and zoom explicit (no solver conversion).
function dmLayoutRect(rect,origin,scale=1){
 return {left:(rect.left-origin.left)/scale,top:(rect.top-origin.top)/scale,width:rect.width/scale,height:rect.height/scale};
}
const DM_INSERTION_PREVIEW_MARKUP='<div class="dm-insertion-preview" hidden aria-hidden="true"></div>';
// Each layout supplies the position and height in its own CSS pixels.
function dmSetInsertionPreview(owner,placement){
 const surface=owner?.querySelector(':scope > .dm-insertion-preview');
 if(!surface)return;
 surface.style.top=placement?placement.top+'px':'';
 surface.style.height=placement?placement.height+'px':'';
 surface.hidden=!placement;
}
function dmScrollAnchorOffset(current,targetPoint,viewportPoint,scale=1){return current+(targetPoint-viewportPoint)/scale}
function dmScrollLimit(node,axis='y'){return Math.max(0,axis==='x'?node.scrollWidth-node.clientWidth:node.scrollHeight-node.clientHeight)}
// Document navigation uses the actual scroll container and target.
function dmScrollDocumentTarget(list,target,relative=0){
 if(!list||!target)return;
 const inset=Math.max(dmCssLength('--dm-notes-outline-scroll-inset'),list.clientHeight*relative);
 const scale=list.currentCSSZoom||1;
 list.scrollTop=dmScrollAnchorOffset(list.scrollTop,target.getBoundingClientRect().top,list.getBoundingClientRect().top+inset*scale,scale);
}
// Resource lifetime is not animation timing. PDF downloads have a larger budget.
function dmReleaseDownloadUrl(url,kind='json'){setTimeout(()=>URL.revokeObjectURL(url),kind==='pdf'?30000:2500)}
const dmEventPlural=new Intl.PluralRules('pl-PL');
function dmEventCountWord(n){const form=dmEventPlural.select(n);return form==='one'?'wydarzenie':form==='few'?'wydarzenia':'wydarzeń'}
function dmPlaceContextMenu(menu,x,y){dmSetFloatingPosition(menu,dmFitRect(x,y,menu.offsetWidth,menu.offsetHeight));}
function dmPlaceToast(){
 const root=document.getElementById('plot-app'),node=root?.querySelector('.toast');if(!node)return;
 const margin=dmCssLength('--dm-floating-screen-margin'),dock=root.querySelector('.dock'),footer=root.querySelector('.app-footer');
 const anchor=dock?.getBoundingClientRect().top??footer?.getBoundingClientRect().top??innerHeight;
 const pos=dmFitRect((innerWidth-node.offsetWidth)/2,anchor-node.offsetHeight-margin,node.offsetWidth,node.offsetHeight);
 dmSetFloatingPosition(node,pos);node.style.bottom='auto';node.style.transform='none';
}
function dmPlaceSearch(){
 const root=document.getElementById('plot-app'),pane=root?.querySelector('.search-panel'),button=root?.querySelector('[data-action="search-toggle"]');
 if(!pane||pane.hidden||!button)return;
 const margin=dmCssLength('--dm-floating-screen-margin'),anchor=button.getBoundingClientRect(),toolbar=button.closest('.toolbar')?.getBoundingClientRect();
 const top=(toolbar?.bottom??anchor.bottom)+dmCssLength('--dm-space-tight');
 pane.style.maxHeight=`min(var(--dm-analytics-scroll-height),${Math.max(0,innerHeight-top-margin)}px)`;
 dmSetFloatingPosition(pane,dmFitRect(anchor.right-pane.offsetWidth,top,pane.offsetWidth,pane.offsetHeight));pane.style.right='auto';
}
// Input modality is tracked before app handlers, including programmatic focus restoration.
document.documentElement.dataset.dmInput='pointer';
document.addEventListener('pointerdown',()=>{document.documentElement.dataset.dmInput='pointer'},true);
document.addEventListener('keydown',e=>{if(e.key==='Tab'||(!e.target.matches?.('input,textarea,[contenteditable="true"]')&&['Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)))document.documentElement.dataset.dmInput='keyboard'},true);

const dmCompactPins=new WeakMap();
let graphTrackPicker=null;
function dmPins(project,chapterId){let map=dmCompactPins.get(project);if(!map){map=new Map();dmCompactPins.set(project,map)}if(!map.has(chapterId))map.set(chapterId,new Set());return map.get(chapterId)}

// Generated from module manifest. Each factory owns its lexical state.
// Session-only QA sandbox. Never persisted, not even on pagehide.
let dmTestSession=false,dmTestEntering=false,dmTutorialEnterDemo=null,dmDemoHasOwnProject=true,dmCreateOwnProject=null,dmRestoreOwnProject=null,dmDemoNeedsSync=false,dmResumeOwnStorage=null;
const DM_DEMO_RETURN_KEY='drabinka-master-demo-return';
function dmReturnToProject(){if(dmTestSession){if(dmDemoHasOwnProject){if(dmRestoreOwnProject)dmRestoreOwnProject();else location.reload();}else dmCreateOwnProject?.();}}
function dmDemoExitLabel(){return dmDemoHasOwnProject?'Powrót do projektu':'Stwórz nowy projekt';}
function dmDemoRefreshText(){return dmDemoHasOwnProject?'Odśwież stronę, aby wrócić do swojego projektu.':'Odświeżenie przywróci początkowy projekt demonstracyjny.';}
// DM_ANALYTICS_BEGIN
const DM_ANALYTICS_STATUS=['Nie rozpoczęto','Planowanie','Pisanie','Napisano','Redakcja','Ukończono'];
const DM_WRITING_MAX=1000000000;
const dmAInt=v=>Number.isSafeInteger(v)&&v>=0&&v<=DM_WRITING_MAX?v:null;
const dmASum=a=>a.reduce((s,n)=>s+n,0);
// A missing chapter target uses the existing chapter count; manual allocations stay reserved.
function dmAChapterPlan(goal,goalCh,explicit){
 const count=Math.max(goalCh||0,explicit.length);if(!goal||!count)return explicit.slice();
 const slots=count-explicit.filter(v=>v!==null).length,left=Math.max(0,goal-dmASum(explicit.filter(v=>v!==null))),base=slots?Math.floor(left/slots):0,extra=slots?left%slots:0;let i=0;
 return explicit.map(v=>v===null?base+(i++<extra?1:0):v);
}
function dmAnalytics(project){
 const graph=project.boardMode==='graph',tracks=project.tracks||[],chapters=graph?(project.graphChapters||[]):(project.chapters||[]).filter(c=>!c.migrationGap),events=project.events||{},ids=Object.keys(events),ti=new Map(tracks.map((t,i)=>[t.id,i])),ci=new Map(chapters.map((c,i)=>[c.id,i])),eventIds=new Set(ids);
 const et=new Map(),ec=new Map();
 for(const c of project.chapters||[])for(const r of c.rows||[])for(const [t,arr] of Object.entries(r.cells||{})){
  if(!ti.has(t))continue;
  for(const id of arr||[]){if(!eventIds.has(id)||et.has(id))continue;et.set(id,ti.get(t));if(!graph&&ci.has(c.id))ec.set(id,ci.get(c.id));}
 }
 if(graph)for(const [id,c] of Object.entries(project.graphChapterAssignments||{}))if(eventIds.has(id)&&ci.has(c))ec.set(id,ci.get(c));
 const mat=Array.from({length:chapters.length},()=>Array(tracks.length).fill(0)),tot=Array(tracks.length).fill(0),perChapter=Array(chapters.length).fill(0);
 for(const id of ids){const t=et.get(id),c=ec.get(id);if(t!==undefined){tot[t]++;if(c!==undefined)mat[c][t]++;}if(c!==undefined)perChapter[c]++;}
 const tn=i=>`${dmALetter(i)} ${tracks[i]?.name||'Wątek'}`,cn=i=>`${i+1} ${chapters[i]?.name||'Rozdział'}`;
 const status=DM_ANALYTICS_STATUS.map((_,i)=>chapters.filter(c=>(c.writing?.status??0)===i).length),goals=project.writingGoals||{},actual=k=>chapters.map(c=>dmAInt(c.writing?.[k])),chars=actual('chars'),words=actual('words'),done=status.at(-1),goalCh=dmAInt(goals.chapters),goalChars=dmAInt(goals.chars),goalWords=dmAInt(goals.words),sumChars=dmASum(chars.filter(v=>v!==null)),sumWords=dmASum(words.filter(v=>v!==null)),budgetCh=Math.max(goalCh||0,chapters.length),remainingCh=budgetCh?Math.max(0,budgetCh-done):null;
 const plan=(goal,key)=>dmAChapterPlan(goal,goalCh,chapters.map(c=>dmAInt(c.writing?.[key])));
 const pc=plan(goalChars,'planChars'),pw=plan(goalWords,'planWords'),required=(goal,sum)=>goal&&remainingCh?Math.max(0,goal-sum)/remainingCh:null;
 return {tracks,chapters,mat,tot,perChapter,tn,cn,pc,pw,chars,words,goals,status,done,
  actualChars:chars.some(v=>v!==null)?sumChars:null,actualWords:words.some(v=>v!==null)?sumWords:null,
  requiredChars:required(goalChars,sumChars),requiredWords:required(goalWords,sumWords)};
}
function dmALetter(i){let s='';for(i++;i>0;i=Math.floor((i-1)/26))s=String.fromCharCode(65+(i-1)%26)+s;return s}
// The board and PDF consume the same counts for an explicitly selected set of items.
function dmChapterSummaryData(items){
 const ids=[],counts=new Map(),tags=new Map();
 for(const {id,event,track} of items){
  ids.push(id);counts.set(track.id,(counts.get(track.id)||0)+1);
  for(const label of event.labels||[])tags.set(label,(tags.get(label)||0)+1);
 }
 return {ids,counts,tags};
}
// Count once, preserving caller-specific scope and labels. Unknown status is gray.
function dmPlacementCounts(events){
 const counts={green:0,orange:0,red:0,gray:0};let total=0;
 for(const event of events){if(!event)continue;const status=event.placementStatus;counts[Object.hasOwn(counts,status)?status:'gray']++;total++}
 return {counts,total};
}
function dmPlacementBar(counts,kinds,describe){
 return `<div class="placement-progress-bar" role="img" aria-label="${kinds.map(([k,l])=>describe(k,l)).join(', ')}">${kinds.filter(([k])=>counts[k]).map(([k,l])=>`<span data-placement-status="${k}" style="flex:${counts[k]} 1 0" title="${describe(k,l)}"></span>`).join('')}</div>`;
}
// Chart coordinates: actual label widths, a shared gap and line box; local SVG units
// coincide with CSS pixels because the rendered width/height equal the viewBox.
function dmChartLayout({available,count,seriesCount,bar,max,percent,tickCount,gap,line,plotHeight,barMax,measure,fmt,axisTitle}){
 const ceiling=percent?100:Math.ceil(Math.max(1,max)/tickCount)*tickCount;
 const ticks=Array.from({length:tickCount+1},(_,i)=>ceiling*i/tickCount);
 const tickWidth=Math.max(...ticks.map(v=>measure(fmt(v,percent?'%':''))));
 const left=gap+line+gap+tickWidth+gap,right=gap,top=gap+line/2;
 const height=Math.max(plotHeight,measure(axisTitle)+2*gap),base=top+height;
 const slot=Math.max(measure(String(count))+2*gap,bar?seriesCount*(line+gap)+gap:0);
 const w=Math.ceil(Math.max(available,left+right+Math.max(count*slot,measure('Rozdziały')+2*gap))),h=Math.ceil(base+2*(gap+line)+gap);
 const step=(w-left-right)/count,x=i=>left+(i+.5)*step,y=v=>base-v/ceiling*height;
 const barPitch=Math.min(barMax,(step-gap)/seriesCount),barWidth=barPitch-gap/2;
 return {w,h,left,right,top,base,height,step,x,y,ticks,ceiling,axisX:gap+line/2,axisY:(base+top)/2,tickX:left-gap,indexY:base+gap+line/2,titleY:base+2*gap+line*1.5,barPitch,barWidth};
}
// DM_ANALYTICS_END

// DM_ACTION_ICONS_BEGIN
const DM_ACTION_PATHS=Object.freeze({plus:'M12 5v14M5 12h14',minus:'M5 12h14',close:'M6 6l12 12M18 6 6 18'});
const dmOutlineIcon=(cls,paths,focusable=false)=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${focusable?' focusable="false"':''}>${paths}</svg>`;
const dmActionIcon=kind=>dmOutlineIcon('dm-action-icon',`<path d="${DM_ACTION_PATHS[kind]}"/>`,true);
const dmAIcon=kind=>kind==='close'?dmActionIcon('close'):dmOutlineIcon('dm-analysis-icon',kind==='up'?'<path d="m6 15 6-6 6 6"/>':'<path d="m6 9 6 6 6-6"/>');
// DM_ACTION_ICONS_END
function dmDialogBackdrop(dialog){let outside=false;const hit=e=>{const r=dialog.getBoundingClientRect();return e.target===dialog&&(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom)};dialog.addEventListener('pointerdown',e=>outside=hit(e));dialog.addEventListener('click',e=>{if(outside&&hit(e)){e.preventDefault();dialog.close()}outside=false})}
const DM_ANALYTICS_PREFS_KEY='drabinka-master-2-analytics-modules';
const DM_ANALYTICS_MODULES=new Map([
 ['goals',['Cele projektu','Zestawia cele całego projektu z bieżącą liczbą znaków, słów i rozdziałów.']],
 ['approval',['Zatwierdzenie kafelków','Pokazuje liczbę i udział kafelków, które mają dobrą ocenę położenia.']],
 ['writing',['Stan pisarski','Pokazuje, ile rozdziałów znajduje się na poszczególnych etapach pisania.']],
 ['volume',['Objętość rozdziałów','Porównuje planowaną i aktualną liczbę znaków lub słów w poszczególnych rozdziałach.']],
 ['events',['Liczba wydarzeń w rozdziałach','Pokazuje, ile wydarzeń zawiera każdy rozdział.']],
 ['activity',['Liczba wydarzeń w wątkach','Pokazuje łączną liczbę wydarzeń przypisanych do każdego wątku.']],
 ['heat',['Wydarzenia według wątków i rozdziałów','Pokazuje w tabeli liczbę wydarzeń dla każdej pary wątku i rozdziału.']],
 ['balance',['Udział wątków w rozdziałach','Pokazuje, jak rozkładają się wydarzenia między wątkami w każdym rozdziale.']],
 ['continuity',['Ciągłość wątków','Pokazuje, w których rozdziałach każdy wątek jest obecny, oraz gdzie ma przerwy.']],
 ['labels',['Występowanie etykiet','Podsumowuje, ile razy poszczególne etykiety pojawiają się w projekcie.']]
]);
const DM_ANALYTICS_DEFAULT_ORDER=[...DM_ANALYTICS_MODULES.keys()];
let dmAnalyticsUnsavedPrefs=null;
function dmReadAnalyticsPrefs(){
 let prefs=dmAnalyticsUnsavedPrefs;
 if(!prefs)try{prefs=JSON.parse(localStorage.getItem(DM_ANALYTICS_PREFS_KEY));}catch{}
 const validIds=ids=>Array.isArray(ids)?ids.filter(id=>DM_ANALYTICS_MODULES.has(id)):[];
 return {order:[...new Set([...validIds(prefs?.order),...DM_ANALYTICS_DEFAULT_ORDER])],hidden:new Set(validIds(prefs?.hidden))};
}
function dmWriteAnalyticsPrefs({order,hidden}){
 const prefs={order,hidden:[...hidden]};
 try{localStorage.setItem(DM_ANALYTICS_PREFS_KEY,JSON.stringify(prefs));dmAnalyticsUnsavedPrefs=null;}
 catch{dmAnalyticsUnsavedPrefs=prefs;}
}
function dmOpenAnalytics(project,save,esc,safeColor,openSettings){
 if(document.getElementById('dm-analytics'))return;
 const dialog=document.createElement('dialog');dialog.id='dm-analytics';dialog.className='dm-analytics dm-settings-modal';dialog.setAttribute('aria-labelledby','dm-a-title');document.body.append(dialog);
 const {order,hidden}=dmReadAnalyticsPrefs();
 let model=dmAnalytics(project),writing=false,volumeUnit=[...model.pc,...model.chars].some(v=>v!==null)?'chars':[...model.pw,...model.words].some(v=>v!==null)?'words':'chars',labelCategory='all';
 const fmt=(v,u='')=>v===null||v===undefined?'-':typeof v==='number'?new Intl.NumberFormat('pl-PL',{maximumFractionDigits:1}).format(v)+(u==='%'?'%':u?' '+u:''):esc(v);
 const input=(v,attr,placeholder='')=>`<input type="number" min="0" max="${DM_WRITING_MAX}" step="1" ${attr} value="${v??''}" placeholder="${esc(placeholder)}">`;
 let chartJobs=[];
 function fitBalanceLabels(bar){
  for(const segment of bar.children){const label=segment.firstElementChild;if(label)label.style.visibility=label.getBoundingClientRect().width<=segment.getBoundingClientRect().width?'visible':'hidden'}
 }
 const chartObserver=new ResizeObserver(entries=>{for(const {target} of entries){if(!target.isConnected)continue;if(target.hasAttribute('data-a-balance-bar')){fitBalanceLabels(target);continue}const job=chartJobs[Number(target.dataset.chartJob)];if(job&&target.clientWidth!==job.width)paintChart(target,job)}});
 function svgSeries(series,labels,mode='line',percent=false){
  if(!labels.length||!series.length||!series.some(s=>s.v.some(v=>typeof v==='number'&&Number.isFinite(v))))return '<div class="dm-a-empty">Brak danych</div>';
  const index=chartJobs.push({series,labels,mode,percent})-1;
  return `<div class="dm-a-chartscroll" data-chart-job="${index}"></div>`;
 }
 function paintChart(target,job){
  const {series,labels,mode,percent}=job;job.width=target.clientWidth;
  const axisTitle=series.length===1&&series[0].name==='Wydarzenia'?'Liczba wydarzeń':volumeUnit==='chars'?'Znaki ze spacjami':'Słowa';
  let max=1;for(const s of series)for(const v of s.v)if(Number.isFinite(v))max=Math.max(max,v);
  const context=document.createElement('canvas').getContext('2d'),style=getComputedStyle(target),font=dmCssLength('--dm-chart-label-size'),line=font*dmCssNumber('--dm-line-body');
  context.font=`${style.fontWeight} ${font}px ${style.fontFamily}`;
  const measure=text=>context.measureText(text).width;
  const gap=dmCssLength('--dm-space-standard');
  const g=dmChartLayout({available:job.width,count:labels.length,seriesCount:series.length,bar:mode==='bar',max,percent,tickCount:dmCssNumber('--dm-chart-tick-intervals'),gap,line,plotHeight:dmCssLength('--dm-chart-plot-height'),barMax:dmCssLength('--dm-chart-bar-max'),measure,fmt,axisTitle});
  const {w,h,left,right,top,base,step,x,y,ticks}=g,colors=series.map(s=>s.role?dmCssText(s.role):s.color?safeColor(s.color):dmCssText('--dm-chart-plan-color'));
  target.innerHTML=`<svg role="img" aria-label="${esc(series.map(s=>s.name).join(', '))}" viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px;min-width:${w}px"><text class="dm-a-y-title" x="0" y="0" transform="translate(${g.axisX} ${g.axisY}) rotate(-90)" text-anchor="middle" dominant-baseline="central" fill="currentColor">${esc(axisTitle)}</text>${ticks.map(v=>`<path d="M${left} ${y(v)}H${w-right}" stroke="currentColor" class="dm-a-gridline"/><text class="dm-a-y-tick" x="${g.tickX}" y="${y(v)}" text-anchor="end" dominant-baseline="central" fill="currentColor">${fmt(v,percent?'%':'')}</text>`).join('')}${labels.map((l,i)=>`<text class="dm-a-x-tick" x="${x(i)}" y="${g.indexY}" text-anchor="middle" dominant-baseline="central" fill="currentColor"><title>${esc(l)}</title>${i+1}</text>`).join('')}<text x="${(left+w-right)/2}" y="${g.titleY}" text-anchor="middle" dominant-baseline="central" fill="currentColor">Rozdziały</text>${series.map((s,k)=>{const color=esc(colors[k]);if(mode==='bar'){return s.v.map((v,i)=>v===null?'':`<rect class="dm-a-bar" x="${x(i)+(k-(series.length-1)/2)*g.barPitch-g.barWidth/2}" y="${y(v)}" width="${g.barWidth}" height="${Math.max(0,base-y(v))}" fill="${color}"><title>${esc(labels[i])} - ${esc(s.name)}: ${fmt(v)}</title></rect>`).join('')}let prev=null;return s.v.map((v,i)=>{if(v===null){prev=null;return ''}const line=prev===null?'':`<path d="M${x(prev)} ${y(s.v[prev])}${mode==='step'?`H${x(i)}V${y(v)}`:`L${x(i)} ${y(v)}`}" fill="none" stroke="${color}" class="dm-a-series-line"/>`;prev=i;return line+((s.v[i-1]==null&&s.v[i+1]==null)?`<circle cx="${x(i)}" cy="${y(v)}" class="dm-a-series-point" fill="${color}"/>`:'')}).join('')}).join('')}${mode==='bar'?'':labels.map((l,i)=>`<rect x="${x(i)-step/2}" y="${top}" width="${step}" height="${g.height}" fill="transparent"><title>${esc(l)}${series.map(s=>'&#10;'+esc(s.name)+': '+fmt(s.v[i],percent?'%':'')).join('')}</title></rect>`).join('')}</svg>`;
 }

 const labels=()=>model.chapters.map((_,i)=>model.cn(i)),legend=items=>`<div class="dm-a-trackchoices">${items.map(([n,c])=>`<span><i style="background:${esc(dmCssText(c))}"></i>${esc(n)}</span>`).join('')}</div>`,selectControl=(key,opts,v)=>`<select aria-label="${key==='a-unit'?'Jednostka':'Kategoria etykiet'}" data-${key}>${opts.map(([k,l])=>`<option value="${esc(k)}" ${v===k?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
 const palette=["var(--dm-color-plan)", "var(--dm-color-status-draft)", "var(--dm-color-actual)", "var(--dm-color-status-review)", "var(--dm-color-orange)", "var(--dm-color-status-progress)", "var(--dm-color-error-light)", "var(--dm-color-status-unset)", "var(--dm-color-green-bright)", "var(--dm-color-purple-dark)", "var(--dm-color-separator-light)", "var(--dm-color-amber-dark)"];
 const trackColor=i=>palette[i%palette.length];
 function activity(){const max=Math.max(1,...model.tot);return `<div class="dm-a-track-totals" role="table" aria-label="Liczba wydarzeń w wątkach"><div class="dm-a-track-total-head" role="row"><span role="columnheader">Nr</span><span role="columnheader">Nazwa wątku</span><span role="columnheader">Liczba wydarzeń</span><span></span></div>${model.tracks.map((t,i)=>`<div class="dm-a-track-total" role="row"><span role="cell">${dmALetter(i)}</span><span role="cell">${esc(t.name||'Bez nazwy')}</span><span class="dm-a-total-bar" role="cell"><i style="width:${100*model.tot[i]/max}%"></i></span><b role="cell" class="dm-a-total">${fmt(model.tot[i])}</b></div>`).join('')}</div>`}
 function approval(){const {counts,total}=dmPlacementCounts(Object.values(project.events||{})),kinds=[['green','Zatwierdzone'],['orange','Niepewne'],['red','Złe'],['gray','Nieokreślone']];return `<div class="dm-a-approval-head"><strong class="dm-a-mainnum">${fmt(total?100*counts.green/total:0,'%')}</strong><span>${counts.green} / ${total}</span></div>${dmPlacementBar(counts,kinds,(k,l)=>`${l}: ${counts[k]}`)}<div class="dm-a-statuslegend">${kinds.map(([k,l])=>`<span><i data-placement-status="${k}" aria-hidden="true"></i>${l}<b>${counts[k]}</b></span>`).join('')}</div>`}
 function heat(binary=false){if(!model.chapters.length||!model.tracks.length)return '<div class="dm-a-empty">Brak danych</div>';let max=1;for(const r of model.mat)for(const v of r)max=Math.max(max,v);return `<div class="dm-a-tablewrap dm-a-heat"><table class="dm-a-matrix" style="--dm-a-heat-chapters:${model.chapters.length}"><colgroup><col class="dm-a-heat-number-col"><col class="dm-a-heat-name-col">${model.chapters.map(()=>'<col>').join('')}</colgroup><thead><tr><th scope="col" class="dm-a-heat-no">Nr</th><th scope="col" class="dm-a-heat-name">Wątek / rozdział</th>${model.chapters.map((_,i)=>`<th scope="col" title="${esc(model.cn(i))}" aria-label="Rozdział ${i+1}: ${esc(model.cn(i))}">${i+1}</th>`).join('')}</tr></thead><tbody>${model.tracks.map((t,i)=>`<tr><th class="dm-a-heat-no" scope="row">${dmALetter(i)}</th><th class="dm-a-heat-name" title="${esc(t.name||'Bez nazwy')}">${esc(t.name||'Bez nazwy')}</th>${model.mat.map((r,j)=>`<td style="background:rgb(from var(--dm-chart-heat-color) r g b / ${r[i]?binary?'var(--dm-chart-heat-opacity-max)':`calc(var(--dm-chart-heat-opacity-base) + var(--dm-chart-heat-opacity-range) * ${r[i]/max})`:'0'})" title="${esc(model.tn(i)+' - '+model.cn(j))}: ${r[i]}">${binary?(r[i]?'●':''):(r[i]||'0')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${binary?'':`<div class="dm-a-scale">0 <span style="--dm-heat-first-stop:${100/max}%;--dm-heat-first-alpha:calc(var(--dm-chart-heat-opacity-base) + var(--dm-chart-heat-opacity-range) / ${max})"></span> ${max}</div>`}`}
 function goals(){const items=[['Znaki',model.goals.chars,model.actualChars,model.chars],['Słowa',model.goals.words,model.actualWords,model.words],['Rozdziały',model.goals.chapters,model.chapters.length,null]].filter(([name,g,a])=>g>0||(name!=='Rozdziały'&&a!==null));return `<div class="dm-a-goalgrid">${items.map(([name,g,a,arr])=>{const pct=a===null||!g?null:100*a/g,req=name==='Znaki'?model.requiredChars:model.requiredWords;return `<div class="dm-a-progress"><div><span>${name}</span><strong>${fmt(a)}${g>0?` / ${fmt(g)}`:''}</strong></div>${pct===null?'':`<progress class="dm-a-progressbar" max="100" value="${Math.min(100,Math.max(0,pct))}" aria-label="${esc(name)}: ${esc(fmt(pct,'%'))}"></progress><div><span>${fmt(pct,'%')}</span><span>${a>g?'Ponad cel: '+fmt(a-g):'Pozostało: '+fmt(g-a)}</span></div>`}${arr&&g>0&&Math.max(model.goals.chapters||0,model.chapters.length)?`<div><span>Plan / rozdział</span><b>${fmt(g/Math.max(model.goals.chapters||0,model.chapters.length))}</b></div>${req!=null&&a!==null?`<div><span>Do napisania / rozdział</span><b>${fmt(req)}</b></div>`:''}`:''}${arr&&arr.some(x=>x===null)?`<div><span>Wpisane rozdziały</span><span>${arr.filter(x=>x!==null).length} / ${arr.length}</span></div>`:''}</div>`}).join('')}</div>`}

 function status(){const cs=['unset','planned','draft','progress','review','done'].map(k=>dmCssText('--dm-chart-status-'+k)),n=model.chapters.length;return `<strong class="dm-a-mainnum">${model.done} / ${n} <span style="font-size:var(--dm-font-size-body);font-weight:var(--dm-font-weight-regular)">ukończonych</span></strong><div class="dm-a-progressbar dm-a-statusbar">${DM_ANALYTICS_STATUS.map((s,i)=>`<i style="width:${n?100*model.status[i]/n:0}%;background:${cs[i]}" title="${s}: ${model.status[i]}"></i>`).join('')}</div><div class="dm-a-statuslegend">${DM_ANALYTICS_STATUS.map((s,i)=>`<span><i style="background:${cs[i]}"></i>${s}<b>${model.status[i]}</b></span>`).join('')}</div>`}

 function chart(m){switch(m.id){case 'goals':return goals();case 'writing':return status();case 'volume':{const plan=volumeUnit==='chars'?model.pc:model.pw,actual=volumeUnit==='chars'?model.chars:model.words;return selectControl('a-unit',[['chars','Znaki'],['words','Słowa']],volumeUnit)+svgSeries([{name:'Cel',role:'--dm-chart-plan-color',v:plan},{name:'Aktualnie',role:'--dm-chart-actual-color',v:actual}],labels(),'bar')+([...plan,...actual].some(v=>typeof v==='number')?legend([['Cel','--dm-chart-plan-color'],['Aktualnie','--dm-chart-actual-color']]):'');}case 'activity':return activity();case 'approval':return approval();case 'heat':return heat();case 'continuity':return heat(true);case 'balance':return `<div class="dm-a-balance-scroll"><div class="dm-a-balance dm-a-balance-head"><span>Nr</span><span>Nazwa rozdziału</span><span>Udział wydarzeń [%]</span></div>${model.mat.map((r,i)=>`<div class="dm-a-balance"><span class="dm-a-balance-no">${i+1}&nbsp;</span><span class="dm-a-balance-name">${esc(model.chapters[i].name||'Bez nazwy')}</span><div data-a-balance-bar>${r.map((v,t)=>v?`<span style="width:${100*v/model.perChapter[i]}%;background:${trackColor(t)}" title="${esc(model.tn(t))}: ${fmt(100*v/model.perChapter[i],'%')}"><span class="dm-a-balance-label" aria-hidden="true">${dmALetter(t)}</span></span>`:'').join('')}</div></div>`).join('')}</div>`+`<div class="dm-a-trackchoices dm-a-numbered-legend">${model.tracks.map((t,i)=>`<span><i style="background:${trackColor(i)}"></i><b>${dmALetter(i)}</b><span>${esc(t.name||'Bez nazwy')}</span></span>`).join('')}</div>`;case 'events':return svgSeries([{name:'Wydarzenia',v:model.perChapter}],labels(),'bar');case 'labels':{let cats=project.categories||[],allowed=labelCategory==='all'?null:new Set((cats.find(c=>c.id===labelCategory)?.labels||[]).map(l=>l.id)),map=new Map();for(const e of Object.values(project.events||{}))for(const l of new Set(e.labels||[]))if(!allowed||allowed.has(l))map.set(l,(map.get(l)||0)+1);let names=new Map(cats.flatMap(c=>(c.labels||[]).map(l=>[l.id,l.name]))),r=[...map].sort((a,b)=>b[1]-a[1]),max=r[0]?.[1]||1;return `<div class="dm-a-label-header"><h3>${esc(m.title)}</h3>${selectControl('a-label-category',[['all','Wszystkie kategorie'],...cats.map(c=>[c.id,c.name])],labelCategory)}</div><div class="dm-a-rank">${r.map(([id,v])=>`<div><span>${esc(names.get(id)||id)}</span><span class="dm-a-rank-track" role="img" aria-label="${v} / ${max}"><i style="width:${100*v/max}%"></i></span><b>${v}</b></div>`).join('')}</div>`;}default:return ''}}
 function writeForm(){const totals={chars:model.actualChars??0,words:model.actualWords??0,chapters:model.chapters.length};return `<section class="dm-a-writing"><section class="dm-a-writing-block"><h3>Podsumowanie</h3><div class="dm-a-goals dm-a-tablewrap"><table class="dm-a-goals-table"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col">Wartość</th><th scope="col">Cel</th><th scope="col">Aktualnie</th><th scope="col">%</th></tr></thead><tbody>${[['chars','Znaki ze spacjami'],['words','Słowa'],['chapters','Liczba rozdziałów']].map(([k,l])=>{const goal=model.goals[k],current=totals[k],pct=goal>0?100*current/goal:null;return `<tr><th scope="row">${l}</th><td>${input(goal,`data-a-goal="${k}"`,'Nie określono')}</td><td class="dm-a-goals-current" data-a-goal-current="${k}">${fmt(current)}</td><td class="dm-a-goals-pct" data-a-goal-total-pct="${k}">${fmt(pct,'%')}</td></tr>`}).join('')}</tbody></table></div></section><section class="dm-a-writing-block"><h3>Rozdziały</h3><div class="dm-a-tablewrap"><table class="dm-a-goal-table"><colgroup><col class="dm-a-col-chapter-no"><col class="dm-a-col-chapter-title"><col class="dm-a-col-num"><col class="dm-a-col-num"><col class="dm-a-col-pct"><col class="dm-a-col-num"><col class="dm-a-col-num"><col class="dm-a-col-pct"><col class="dm-a-col-status"></colgroup><thead><tr><th scope="col">Nr</th><th scope="col">Nazwa rozdziału</th><th scope="col">Cel znaków</th><th scope="col">Aktualnie</th><th scope="col" aria-label="Procent celu znaków">%</th><th scope="col">Cel słów</th><th scope="col">Aktualnie</th><th scope="col" aria-label="Procent celu słów">%</th><th scope="col">Stan pisarski</th></tr></thead><tbody>${model.chapters.map((c,i)=>`<tr><td class="dm-a-chno">${i+1}</td><th scope="row" class="dm-a-chtitle">${esc(c.name||'Bez nazwy')}</th>${[['planChars','chars',model.pc[i]],['planWords','words',model.pw[i]]].map(([p,k,v])=>`<td>${input(c.writing?.[p],`data-a-ch="${i}" data-a-field="${p}"`,v??'-')}</td><td>${input(c.writing?.[k],`data-a-ch="${i}" data-a-field="${k}"`,'-')}</td><td class="dm-a-pct" data-a-pct="${k}" data-a-row="${i}">${fmt(v>0&&c.writing?.[k]!=null?100*c.writing[k]/v:null,'%')}</td>`).join('')}<td><select data-a-ch="${i}" data-a-field="status">${DM_ANALYTICS_STATUS.map((s,j)=>`<option value="${j}" ${(c.writing?.status??0)===j?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div></section></section>`}
 function updateDraftPct(){const read=e=>e&&e.validity.valid&&e.value!==''?dmAInt(Number(e.value)):null,goal=k=>read(dialog.querySelector(`[data-a-goal="${k}"]`)),n=model.chapters.length,goalCh=goal('chapters');for(const [key,pkey] of [['chars','planChars'],['words','planWords']]){const ps=[...dialog.querySelectorAll(`[data-a-field="${pkey}"]`)],as=[...dialog.querySelectorAll(`[data-a-field="${key}"]`)],plans=dmAChapterPlan(goal(key),goalCh,ps.map(read));let total=0,hasActual=false;for(let i=0;i<n;i++){const plan=plans[i],actual=read(as[i]);ps[i].placeholder=plan??'-';const cell=dialog.querySelector(`[data-a-pct="${key}"][data-a-row="${i}"]`);cell.textContent=fmt(plan>0&&actual!==null?100*actual/plan:null,'%');if(actual!==null){total+=actual;hasActual=true}}dialog.querySelector(`[data-a-goal-current="${key}"]`)?.replaceChildren(document.createTextNode(fmt(hasActual?total:0)));dialog.querySelector(`[data-a-goal-total-pct="${key}"]`)?.replaceChildren(document.createTextNode(fmt(goal(key)>0?(100*(hasActual?total:0)/goal(key)):null,'%')))}dialog.querySelector('[data-a-goal-current="chapters"]')?.replaceChildren(document.createTextNode(fmt(n)));dialog.querySelector('[data-a-goal-total-pct="chapters"]')?.replaceChildren(document.createTextNode(fmt(goalCh>0?100*n/goalCh:null,'%')))}
 function applicable(id){switch(id){case 'goals':return ['chars','words','chapters'].some(k=>model.goals[k]>0)||model.chars.some(v=>v!==null)||model.words.some(v=>v!==null);case 'volume':return [...model.pc,...model.pw,...model.chars,...model.words].some(v=>typeof v==='number');case 'writing':return model.chapters.length>0;case 'labels':return Object.values(project.events||{}).some(e=>e.labels?.length);case 'heat':case 'activity':case 'continuity':case 'balance':return model.chapters.length>0&&model.tracks.length>0;case 'events':return model.chapters.length>0;default:return true}}
 function renderBody(){
  const el=dialog.querySelector('.dm-a-body'),scroll=el.scrollTop;
  const visible=order.filter(id=>!hidden.has(id)&&applicable(id)).map(id=>({id,title:DM_ANALYTICS_MODULES.get(id)[0]}));
  const cards=()=>`<div class="dm-a-cards"><article class="dm-a-card dm-a-wide" data-a-overview><h3>Podsumowanie</h3><div class="dm-a-overview" aria-label="Podsumowanie projektu"><span><b>${fmt(Object.keys(project.events||{}).length)}</b> wydarzeń</span><span><b>${fmt(model.tracks.length)}</b> wątków</span><span><b>${fmt(model.chapters.length)}</b> rozdziałów</span></div></article>${visible.map(m=>`<article class="dm-a-card ${['approval','writing'].includes(m.id)?'':'dm-a-wide'}" data-a-card="${m.id}">${m.id==='labels'?'':`<h3>${esc(m.title)}</h3>`}${chart(m)}</article>`).join('')}</div>${visible.length?'':'<div class="dm-a-empty">Brak widocznych modułów</div>'}`;
  chartObserver.disconnect();chartJobs=[];el.innerHTML=writing?writeForm():cards();
  for(const target of el.querySelectorAll('[data-chart-job]')){paintChart(target,chartJobs[Number(target.dataset.chartJob)]);chartObserver.observe(target)}for(const bar of el.querySelectorAll('[data-a-balance-bar]')){fitBalanceLabels(bar);chartObserver.observe(bar)}el.scrollTop=scroll;
  for(const [k,on] of [['a-home',!writing],['a-writing',writing]])dialog.querySelector(`[data-${k}]`).setAttribute('aria-pressed',String(on));if(writing)updateDraftPct();

 }
 dialog.innerHTML=`<header class="dm-a-top dm-settings-header"><h2 id="dm-a-title">ANALITYKA</h2><button class="dm-settings-close" data-a-close aria-label="Zamknij">${dmAIcon('close')}</button></header><div class="dm-a-tools notes-formatbar"><button data-a-home>Statystyki</button><button data-a-writing>Cele i postęp</button><button type="button" data-a-settings>Ustawienia analityki</button></div><div class="dm-a-body"></div>`;
 dialog.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('aClose'in d){dialog.close();return}if('aSettings'in d){dialog.close('settings');return}if('aHome'in d){model=dmAnalytics(project);if(![...model.pc,...model.chars].some(v=>v!==null)&&[...model.pw,...model.words].some(v=>v!==null))volumeUnit='words';writing=false;renderBody();dialog.querySelector('.dm-a-body').scrollTop=0}else if('aWriting'in d){writing=true;renderBody();dialog.querySelector('.dm-a-body').scrollTop=0}});
 dialog.addEventListener('change',e=>{const d=e.target.dataset;if('aUnit'in d){volumeUnit=e.target.value;renderBody()}else if('aLabelCategory'in d){labelCategory=e.target.value;renderBody()}});
 function commitWritingField(f){if(!f.validity.valid)return;const v=f.value===''?null:dmAInt(Number(f.value));if(f.value!==''&&v===null)return;const goal=f.dataset.aGoal,field=f.dataset.aField,owner=goal?project:model.chapters[Number(f.dataset.aCh)],key=goal?'writingGoals':'writing',prop=goal||field;if(!owner||!prop)return;const value=goal&&v===0||field==='status'&&v===0?null:v,old=owner[key]?.[prop]??null;if(old===value)return;const next={...owner[key]};if(value===null)delete next[prop];else next[prop]=value;if(Object.keys(next).length)owner[key]=next;else delete owner[key];save();}
 dialog.addEventListener('input',e=>{if(writing&&e.target.matches('[data-a-goal],[data-a-field]')){updateDraftPct();commitWritingField(e.target)}});
 dialog.addEventListener('change',e=>{if(writing&&e.target.matches('[data-a-goal],[data-a-field]')){if(!e.target.validity.valid){const f=e.target,owner=f.dataset.aGoal?project:model.chapters[Number(f.dataset.aCh)];f.value=(f.dataset.aGoal?owner?.writingGoals?.[f.dataset.aGoal]:owner?.writing?.[f.dataset.aField])??'';updateDraftPct();return}commitWritingField(e.target);updateDraftPct()}});
 // Po synchronizacji używaj nowego modelu, nie obiektu sprzed przejęcia zapisu.
 dialog.dmCanRefreshProject=()=>!writing;
 dialog.dmRefreshProject=next=>{project=next;model=dmAnalytics(project);if(labelCategory!=='all'&&!project.categories?.some(c=>c.id===labelCategory))labelCategory='all';renderBody()};
 dialog.addEventListener('close',()=>{
  chartObserver.disconnect();dialog.remove();
  if(dialog.returnValue==='settings')openSettings();
  else document.getElementById('plot-app')?.querySelector('[data-action="analytics"]')?.focus({preventScroll:true});
 },{once:true});dmDialogBackdrop(dialog);dialog.showModal();renderBody();
}

// Wspólne szablony ikon. Wyłącznie zaufane, statyczne ścieżki kodu aplikacji.
// Zachować dokładne atrybuty i różne geometrie; nie przekazywać danych projektu.
const dmMenuIcon=paths=>dmOutlineIcon('menu-icon',paths);
const dmToolIcon=paths=>dmOutlineIcon('dm-tool-icon',paths);
const DM_RAIL_PLUS_SVG=dmActionIcon('plus');
// Read-only navigation must not materialize empty cells in the project.
const dmReadCell=(row,trackId)=>row.cells?.[trackId]||[];
// Ordered selection: the last remaining member is the active event.
function dmToggleSelectedId(ids,id){return ids.includes(id)?ids.filter(value=>value!==id):[...ids,id]}
// Preserve node identity during geometry updates. Unmanaged overlays remain intact.
function dmPatchKeyedChildren(container,markup,keyOf,patch,managed=()=>true){
 if(!container)return;
 const tpl=document.createElement('template');tpl.innerHTML=markup;
 const existing=new Map([...container.children].filter(managed).map((el,i)=>[keyOf(el,i),el]));
 for(const [i,fresh] of [...tpl.content.children].entries()){
  const key=keyOf(fresh,i);let el=existing.get(key);
  if(el){existing.delete(key);patch(el,fresh)}else el=fresh;
  if(container.children[i]!==el)container.insertBefore(el,container.children[i]||null);
 }
 for(const stale of existing.values())stale.remove();
}

const DM_TRACK_PLUS_SVG=dmActionIcon('plus');
const DM_TAG_PLUS_SVG=dmActionIcon('plus');
const DM_EXPORT_ICON_PATHS='<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>';

