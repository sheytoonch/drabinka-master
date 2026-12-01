function* __dmFactory7(__dmImports){
// 20-motion-camera.js
yield Object.freeze({get BOARD_INSET(){return BOARD_INSET},
get COMPACT_GRID(){return COMPACT_GRID},
get EMPTY_TRACK_WIDTH(){return EMPTY_TRACK_WIDTH},
get FULL_TRACK_WIDTH(){return FULL_TRACK_WIDTH},
get GRAPH_NODE_GAP(){return graphNodeGap()},
get GRID_COLUMNS(){return GRID_COLUMNS},
get captureBoardViewport(){return captureBoardViewport},
get restoreBoardViewport(){return restoreBoardViewport},
get restoreTrackAnchor(){return restoreTrackAnchor},
get boardCameraAfterWheel(){return boardCameraAfterWheel},
get applyGridCamera(){return applyGridCamera},
get gridElementPoint(){return gridElementPoint},
get gridCurrentAnchor(){return gridCurrentAnchor},
get columnGap(){return columnGap},
get graphAdd(){return graphAdd},set graphAdd(__dmValue){graphAdd=__dmValue},
get graphAnimateEditingReflow(){return graphAnimateEditingReflow},set graphAnimateEditingReflow(__dmValue){graphAnimateEditingReflow=__dmValue},
get graphButtonsMarkup(){return graphButtonsMarkup},set graphButtonsMarkup(__dmValue){graphButtonsMarkup=__dmValue},
get boardCamera(){return boardCamera},
get graphCameraReset(){return graphCameraReset},set graphCameraReset(__dmValue){graphCameraReset=__dmValue},
get graphCancelLinking(){return graphCancelLinking},set graphCancelLinking(__dmValue){graphCancelLinking=__dmValue},
get graphCaptureReflow(){return graphCaptureReflow},set graphCaptureReflow(__dmValue){graphCaptureReflow=__dmValue},
get graphChapterDropZoneAt(){return graphChapterDropZoneAt},set graphChapterDropZoneAt(__dmValue){graphChapterDropZoneAt=__dmValue},
get graphChapterMembership(){return graphChapterMembership},set graphChapterMembership(__dmValue){graphChapterMembership=__dmValue},
get graphChapterMove(){return graphChapterMove},set graphChapterMove(__dmValue){graphChapterMove=__dmValue},
get graphChapterPreviewClear(){return graphChapterPreviewClear},set graphChapterPreviewClear(__dmValue){graphChapterPreviewClear=__dmValue},
get graphChapterPreviewCooldownUntil(){return graphChapterPreviewCooldownUntil},set graphChapterPreviewCooldownUntil(__dmValue){graphChapterPreviewCooldownUntil=__dmValue},
get graphChapterPreviewStart(){return graphChapterPreviewStart},set graphChapterPreviewStart(__dmValue){graphChapterPreviewStart=__dmValue},
get graphChapterPreviewTrigger(){return graphChapterPreviewTrigger},set graphChapterPreviewTrigger(__dmValue){graphChapterPreviewTrigger=__dmValue},
get graphChapterSectionData(){return graphChapterSectionData},set graphChapterSectionData(__dmValue){graphChapterSectionData=__dmValue},
get graphChapterTarget(){return graphChapterTarget},set graphChapterTarget(__dmValue){graphChapterTarget=__dmValue},
get graphChapterZones(){return graphChapterZones},set graphChapterZones(__dmValue){graphChapterZones=__dmValue},
get graphChaptersVisible(){return graphChaptersVisible},set graphChaptersVisible(__dmValue){graphChaptersVisible=__dmValue},
get graphChooseEvent(){return graphChooseEvent},set graphChooseEvent(__dmValue){graphChooseEvent=__dmValue},
get graphCloseLinkChooser(){return graphCloseLinkChooser},set graphCloseLinkChooser(__dmValue){graphCloseLinkChooser=__dmValue},
get graphCompactCameraTopBuffer(){return graphCompactCameraTopBuffer},set graphCompactCameraTopBuffer(__dmValue){graphCompactCameraTopBuffer=__dmValue},
get graphEditInspectorChapterName(){return graphEditInspectorChapterName},set graphEditInspectorChapterName(__dmValue){graphEditInspectorChapterName=__dmValue},
get graphGapSectionData(){return graphGapSectionData},set graphGapSectionData(__dmValue){graphGapSectionData=__dmValue},
get graphInsertBefore(){return graphInsertBefore},set graphInsertBefore(__dmValue){graphInsertBefore=__dmValue},
get graphInsertionSlot(){return graphInsertionSlot},
get graphInsertChapter(){return graphInsertChapter},set graphInsertChapter(__dmValue){graphInsertChapter=__dmValue},
get graphLinkChooser(){return graphLinkChooser},set graphLinkChooser(__dmValue){graphLinkChooser=__dmValue},
get graphLinkPicking(){return graphLinkPicking},set graphLinkPicking(__dmValue){graphLinkPicking=__dmValue},
get graphMotionFrame(){return graphMotionFrame},set graphMotionFrame(__dmValue){graphMotionFrame=__dmValue},
get graphMotionPending(){return graphMotionPending},set graphMotionPending(__dmValue){graphMotionPending=__dmValue},
get graphMove(){return graphMove},set graphMove(__dmValue){graphMove=__dmValue},
get boardMoveAnimations(){return boardMoveAnimations},
get graphMoveSequence(){return graphMoveSequence},set graphMoveSequence(__dmValue){graphMoveSequence=__dmValue},
get graphNavigatorApplyPosition(){return graphNavigatorApplyPosition},set graphNavigatorApplyPosition(__dmValue){graphNavigatorApplyPosition=__dmValue},
get graphNavigatorClose(){return graphNavigatorClose},set graphNavigatorClose(__dmValue){graphNavigatorClose=__dmValue},
get graphNavigatorEdge(){return graphNavigatorEdge},set graphNavigatorEdge(__dmValue){graphNavigatorEdge=__dmValue},
get graphNavigatorEdgeCursor(){return graphNavigatorEdgeCursor},set graphNavigatorEdgeCursor(__dmValue){graphNavigatorEdgeCursor=__dmValue},
get navigatorJump(){return navigatorJump},set navigatorJump(__dmValue){navigatorJump=__dmValue},
get navigatorRevealLocation(){return navigatorRevealLocation},
get navigatorMoveCamera(){return navigatorMoveCamera},
get navigatorSelectRoot(){return navigatorSelectRoot},
get graphNavigatorMarkup(){return graphNavigatorMarkup},set graphNavigatorMarkup(__dmValue){graphNavigatorMarkup=__dmValue},
get graphNavigatorMoveDrag(){return graphNavigatorMoveDrag},set graphNavigatorMoveDrag(__dmValue){graphNavigatorMoveDrag=__dmValue},
get graphNavigatorStartDrag(){return graphNavigatorStartDrag},set graphNavigatorStartDrag(__dmValue){graphNavigatorStartDrag=__dmValue},
get graphNavigatorStopDrag(){return graphNavigatorStopDrag},set graphNavigatorStopDrag(__dmValue){graphNavigatorStopDrag=__dmValue},
get graphNavigatorSync(){return graphNavigatorSync},set graphNavigatorSync(__dmValue){graphNavigatorSync=__dmValue},
get graphNavigatorToggle(){return graphNavigatorToggle},set graphNavigatorToggle(__dmValue){graphNavigatorToggle=__dmValue},
get graphNetwork(){return graphNetwork},set graphNetwork(__dmValue){graphNetwork=__dmValue},
get graphOrder(){return graphOrder},set graphOrder(__dmValue){graphOrder=__dmValue},
get graphPairs(){return graphPairs},set graphPairs(__dmValue){graphPairs=__dmValue},
get graphPendingConflict(){return graphPendingConflict},set graphPendingConflict(__dmValue){graphPendingConflict=__dmValue},
get graphPinEditingTile(){return graphPinEditingTile},set graphPinEditingTile(__dmValue){graphPinEditingTile=__dmValue},
get graphPinViewport(){return graphPinViewport},set graphPinViewport(__dmValue){graphPinViewport=__dmValue},
get graphPlacementCertainty(){return graphPlacementCertainty},set graphPlacementCertainty(__dmValue){graphPlacementCertainty=__dmValue},
get graphQueueMotion(){return graphQueueMotion},set graphQueueMotion(__dmValue){graphQueueMotion=__dmValue},
get graphRailCreateChapter(){return graphRailCreateChapter},set graphRailCreateChapter(__dmValue){graphRailCreateChapter=__dmValue},
get graphRailNetwork(){return graphRailNetwork},set graphRailNetwork(__dmValue){graphRailNetwork=__dmValue},
get graphRailSyncSelection(){return graphRailSyncSelection},set graphRailSyncSelection(__dmValue){graphRailSyncSelection=__dmValue},
get graphRelationList(){return graphRelationList},set graphRelationList(__dmValue){graphRelationList=__dmValue},
get graphReleaseEditPin(){return graphReleaseEditPin},set graphReleaseEditPin(__dmValue){graphReleaseEditPin=__dmValue},
get graphRemoveChapter(){return graphRemoveChapter},set graphRemoveChapter(__dmValue){graphRemoveChapter=__dmValue},
get graphRestoreViewport(){return graphRestoreViewport},set graphRestoreViewport(__dmValue){graphRestoreViewport=__dmValue},
get graphRunMotion(){return graphRunMotion},set graphRunMotion(__dmValue){graphRunMotion=__dmValue},
get graphSelectChapter(){return graphSelectChapter},set graphSelectChapter(__dmValue){graphSelectChapter=__dmValue},
get graphSelectRailAt(){return graphSelectRailAt},set graphSelectRailAt(__dmValue){graphSelectRailAt=__dmValue},
get graphSelectRailZone(){return graphSelectRailZone},set graphSelectRailZone(__dmValue){graphSelectRailZone=__dmValue},
get graphSelectedChapterId(){return graphSelectedChapterId},set graphSelectedChapterId(__dmValue){graphSelectedChapterId=__dmValue},
get graphSelectedGap(){return graphSelectedGap},set graphSelectedGap(__dmValue){graphSelectedGap=__dmValue},
get graphSequenceInsert(){return graphSequenceInsert},set graphSequenceInsert(__dmValue){graphSequenceInsert=__dmValue},
get graphSequenceMembers(){return graphSequenceMembers},set graphSequenceMembers(__dmValue){graphSequenceMembers=__dmValue},
get graphSequenceNext(){return graphSequenceNext},set graphSequenceNext(__dmValue){graphSequenceNext=__dmValue},
get graphSequencePrevious(){return graphSequencePrevious},set graphSequencePrevious(__dmValue){graphSequencePrevious=__dmValue},
get graphSequenceReorder(){return graphSequenceReorder},set graphSequenceReorder(__dmValue){graphSequenceReorder=__dmValue},
get graphStartConnecting(){return graphStartConnecting},set graphStartConnecting(__dmValue){graphStartConnecting=__dmValue},
get graphSyncChapterInspector(){return graphSyncChapterInspector},set graphSyncChapterInspector(__dmValue){graphSyncChapterInspector=__dmValue},
get graphSyncChoice(){return graphSyncChoice},set graphSyncChoice(__dmValue){graphSyncChoice=__dmValue},
get graphSyncWirePaths(){return graphSyncWirePaths},set graphSyncWirePaths(__dmValue){graphSyncWirePaths=__dmValue},
get graphToggleChapters(){return graphToggleChapters},set graphToggleChapters(__dmValue){graphToggleChapters=__dmValue},
get graphTrackAt(){return graphTrackAt},set graphTrackAt(__dmValue){graphTrackAt=__dmValue},
get graphWithReadCache(){return graphWithReadCache},set graphWithReadCache(__dmValue){graphWithReadCache=__dmValue},
get gridNavigatorButtonMarkup(){return gridNavigatorButtonMarkup},set gridNavigatorButtonMarkup(__dmValue){gridNavigatorButtonMarkup=__dmValue},
get horizontalScrollPadding(){return horizontalScrollPadding},
get isGraphMode(){return isGraphMode},
get structureMotionBegin(){return structureMotionBegin},set structureMotionBegin(__dmValue){structureMotionBegin=__dmValue},
get structureMotionFinish(){return structureMotionFinish},set structureMotionFinish(__dmValue){structureMotionFinish=__dmValue}});
const MOTION_MS=__dmImports["00-core"].ANIMATION_TIMING.structureMs;
const MOTION_EASING=__dmImports["00-core"].ANIMATION_TIMING.easing;
let graphMotionPending=null,graphMotionFrame=0;
function graphRelationSignature(r){return r.type+':'+(r.type==='equal'?[r.from,r.to].sort().join('|'):r.from+'|'+r.to)}
// Wydarzenia tego samego wątku mają już strzałkę kolejności.
// Jawne 'before' w tym samym kierunku jest nadmiarowe i nie powinno
// rysować drugiej, przecinającej kafelki linii (starsze projekty).
function graphLocalOrderIndex(){
 const index=new Map();
 for(const track of (0,__dmImports["10-validation-storage"].visibleTracks)())graphOrder(track.id).forEach((id,at)=>index.set(id,{track:track.id,at}));
 return index;
}
function graphRedundantLocalBefore(relation,orderIndex){
 if(relation.type!=='before')return false;
 const a=orderIndex.get(relation.from),b=orderIndex.get(relation.to);
 return !!(a&&b&&a.track===b.track&&a.at<b.at);
}
function graphMotionAllowed(){return isGraphMode()&&structureMotionAllowed()}
/* animacje strukturalne GRAFU i SIATKI. Nigdy nie zmieniają modelu,
   jedynie interpolują położenie elementów między dwiema renderowanymi wersjami.
   Klucz opiera się na stabilnych identyfikatorach, nie na pozycji w DOM. */
let structureMotionLastSignature=null,structureMotionLastType=null,structureMotionLastProject=null;
let structureMotionToken=0,structureTrackOrder=null;
const boardMotionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
function structureMotionAllowed(){
 return !boardMotionPreference.matches;
}
boardMotionPreference.addEventListener?.('change',event=>{
 if(!event.matches)return;
 for(const animation of document.getAnimations())if(animation.id==='dm-board-movement')animation.cancel();
 if(graphMotionFrame){cancelAnimationFrame(graphMotionFrame);graphMotionFrame=0;}
 const board=__dmImports["00-core"].root.querySelector('.graph-board');
 if(board&&isGraphMode())(0,__dmImports["40-graph-layout"].graphLayout)(board);
});
function structureMotionSignature(){
 // Nie animujemy samej zmiany tekstu, zaznaczenia, motywu ani nawigacji.
 const chapters=__dmImports["06-core-state"].state.chapters.map(c=>[c.id,c.rows.map(r=>[r.id,Object.entries(r.cells||{}).map(([t,ids])=>[t,ids])])]);
 const tracks=__dmImports["06-core-state"].state.tracks.map(t=>t.id);
 const events=Object.keys(__dmImports["06-core-state"].state.events||{}).sort();
 const gridVisual=isGraphMode()?null:[[...__dmImports["06-core-state"].collapsedChapters].sort(),events.map(id=>__dmImports["06-core-state"].state.events[id].labels||[]),__dmImports["06-core-state"].panelLayout.tileLabelsHidden];
 return JSON.stringify([chapters,tracks,events,gridVisual,__dmImports["10-validation-storage"].compactView,isGraphMode()?[
  __dmImports["06-core-state"].state.graphChapters?.map(c=>c.id),__dmImports["06-core-state"].state.graphTrackOrders,__dmImports["06-core-state"].state.graphChapterAssignments,
  __dmImports["06-core-state"].state.graphChapterGapPlacement
 ]:null]);
}
function structureMotionItems(includeTracks=false){
 const items=new Map();
 const graph=isGraphMode();
 const selector=graph?'.graph-node[data-graph-event]':'.chapter .tile[data-event]';
 for(const el of __dmImports["00-core"].root.querySelectorAll(selector)){
  const id=graph?el.dataset.graphEvent:el.dataset.event;
  if(id)items.set('e:'+id,el);
 }
 if(graph){
  for(const el of __dmImports["00-core"].root.querySelectorAll('.graph-chapter-banner [data-graph-chapter-header]')){
   if(el.dataset.graphChapterHeader)items.set('c:'+el.dataset.graphChapterHeader,el);
  }
 }else{
  for(const el of __dmImports["00-core"].root.querySelectorAll('.chapter[data-chapter]')){
   if(!el.dataset.chapter)continue;
   const id=el.dataset.chapter;items.set('z:'+id,el);
   const header=[...el.querySelectorAll('.chapter-bar,.grid-empty-gap-plus')].find(n=>n.getBoundingClientRect().height>0);
   if(header)items.set('c:'+id,header);
   const moments=[...el.querySelectorAll('.chapter-middle .board-shift > .moment')];
   for(const btn of el.querySelectorAll('.grid-rail-add:not([hidden])')){const at=Number(btn.dataset.at),row=moments[at?at-1:0]?.querySelector('[data-row]')?.dataset.row;if(row)items.set('r:'+(at?'after:':'before:')+row,btn)}
   for(const [part,selector] of [['d','.chapter-desc'],['s','.chapter-right']]){
    const n=el.querySelector(selector);if(n&&n.getBoundingClientRect().height>0)items.set(part+':'+id,n);
   }
  }
 }
 if(includeTracks){
  for(const el of __dmImports["00-core"].root.querySelectorAll('.track-head[data-track-drag]'))items.set('t:'+el.dataset.trackDrag,el);
  for(const el of __dmImports["00-core"].root.querySelectorAll('.graph-lane[data-graph-track],.empty-lane[data-empty-track],.empty-lane-label-layer')){
   const id=el.dataset.graphTrack||el.dataset.emptyTrack||el.querySelector('[data-track-drag]')?.dataset.trackDrag;
   if(id&&(graph||el.classList.contains('empty-lane-label-layer')))items.set((el.classList.contains('empty-lane-label-layer')?'n:':'l:')+id,el);
  }
  for(const el of __dmImports["00-core"].root.querySelectorAll('.flip-title[data-track-drag]')){const id=el.dataset.trackDrag;const ch=el.closest('[data-chapter]')?.dataset.chapter;if(id&&ch)items.set('t:'+ch+':'+id,el)}
 }
 return items;
}
function structureMotionBegin(skipAnimation=false,force=false){
 const type=isGraphMode()?'graph':'grid',signature=structureMotionSignature(),project=__dmImports["06-core-state"].state.projectId;
 const sameProject=structureMotionLastProject===project;structureMotionLastProject=project;
 const order=JSON.stringify(__dmImports["06-core-state"].state.tracks.map(t=>t.id));
 const trackChanged=structureTrackOrder!==null&&structureTrackOrder!==order&&structureMotionLastType===type&&(type==='grid'||JSON.stringify(JSON.parse(structureTrackOrder).sort())===JSON.stringify(JSON.parse(order).sort()));
 structureTrackOrder=order;
 const changed=sameProject&&structureMotionLastType===type&&(force||structureMotionLastSignature!==null&&structureMotionLastSignature!==signature);
 structureMotionLastSignature=signature;structureMotionLastType=type;
 if(skipAnimation||!changed||!structureMotionAllowed()||!__dmImports["00-core"].root.querySelector('.upper-scroll'))return null;
 const old=new Map(),view=__dmImports["00-core"].root.querySelector('.upper-scroll').getBoundingClientRect();
 const items=structureMotionItems(type==='grid'||trackChanged);
 for(const [key,el] of items){
  const r=boardMotionRect(el);
  if(r.width<=0||r.height<=0)continue;
  const onscreen=dmRectVisible(r,view,__dmImports["00-core"].ANIMATION_TIMING.overscanPx,false,key.startsWith('t:'));
  old.set(key,{rect:r,
   ghost:onscreen&&!key.startsWith('z:')&&old.size<__dmImports["00-core"].ANIMATION_TIMING.maxOldClones?el.cloneNode(true):null});
 }
 if(type==='grid')for(const el of items.values())boardMoveAnimations.get(el)?.cancel();
 // GRAF ma własne animowanie geometrii po przeliczeniu pozycji i krawędzi.
 // Obejmujemy nim także operacje, dla których wcześniej brakowało kolejki.
 if(type==='graph'&&!graphMotionPending)graphQueueMotion('change');
 return {type,old,trackChanged,token:++structureMotionToken,graphDeleteGhost:type==='graph'&&graphMotionPending?.kind==='delete'};
}
function structureMotionGhost(prior,key){
 if(!prior.ghost)return;
 const {left:x,top:y,width:w,height:h}=prior.rect;
 const ghost=prior.ghost;
 dmMakeVisualOnly(ghost);
 ghost.style.cssText+=`;position:fixed!important;left:${x}px!important;top:${y}px!important;`+
  `width:${w}px!important;height:${h}px!important;margin:0!important;`+
  `z-index:var(--dm-layer-structure-ghost)!important;pointer-events:none!important;transform:none;`+
  `min-height:0!important;max-height:none!important;max-width:none!important;`;
 if(key.startsWith('c:'))ghost.style.display='block';
 document.body.appendChild(ghost);
 dmAnimateRemoval(ghost,MOTION_MS,MOTION_EASING,'forwards').id='dm-board-movement';
}
function structureMotionFinish(snapshot,anchorKey=null){
 if(!snapshot||!structureMotionAllowed()||snapshot.token!==structureMotionToken)return;
 if(isGraphMode()&&__dmImports["00-core"].root.querySelector('.graph-node .edit-textarea'))return;
 if((isGraphMode()?'graph':'grid')!==snapshot.type)return;
 const view=__dmImports["00-core"].root.querySelector('.upper-scroll')?.getBoundingClientRect();
 const visible=r=>dmRectVisible(r,view,__dmImports["00-core"].ANIMATION_TIMING.overscanPx);
 const latest=structureMotionItems(snapshot.type==='grid'||snapshot.trackChanged);
 const animate=(el,frames)=>animateBoardMovement(el,frames,MOTION_MS);
 const rects=new Map([...latest].map(([key,el])=>[key,el.getBoundingClientRect()])),parents=new Map();
 const anchorSection=latest.get(anchorKey)?.closest('.chapter');
 let changes=0;
 if(snapshot.type==='grid')for(const [key,el] of latest){
  if(!key.startsWith('z:')||el===anchorSection)continue;
  const old=snapshot.old.get(key),r=rects.get(key);if(!old||!r.height||!r.width)continue;
  const a=old.rect,overlaps=dmRectVisible(a,view,__dmImports["00-core"].ANIMATION_TIMING.overscanPx,true)||visible(r);if(!overlaps)continue;
  const delta=dmLayoutRect(a,r,el.currentCSSZoom||1);
  if(dmMotionChanged(delta.left,delta.top)){
   parents.set(el,{dx:a.left-r.left,dy:a.top-r.top});animate(el,boardTranslationFrames(delta.left,delta.top));changes++;
  }
 }

 for(const [key,el] of [...latest].sort(([a],[b])=>Number(/^[tln]:/.test(b))-Number(/^[tln]:/.test(a)))){
  if(changes>=__dmImports["00-core"].ANIMATION_TIMING.maxNewAnimations)break;
  if(key.startsWith('z:'))continue;
  const r=rects.get(key);
  if(!r.width||!r.height)continue;
  const old=snapshot.old.get(key);
  if(!visible(r)&&!(old?.ghost)&&!(key.startsWith('t:')&&r.right>view.left&&r.left<view.right))continue;
  if(key===anchorKey){
   if(!old)animate(el,[{opacity:0},{opacity:1}]);
   continue;
  }
  if(!old){
   // Nowy kafelek lub nowa granica rozdziału - pojawienie się.
   animate(el,snapshot.type==='grid'?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(var(--dm-motion-transition-distance)) scale(var(--dm-motion-transition-scale))'},
    {opacity:1,transform:'translateY(0px) scale(1)'}]);
   changes++;
  }else if(snapshot.type==='grid'||/^[tln]:/.test(key)){
   // GRAF: nagłówki odległych rozdziałów mają się przesuwać natychmiast
   // wraz z geometrią obszaru, bez animowania zmian w innych strefach.
   // W SIATCE zachowujemy dotychczasową animację nagłówków.
   const parent=parents.get(el.closest('.chapter'));
   const origin=parent?{left:r.left+parent.dx,top:r.top+parent.dy}:r;
   const delta=dmLayoutRect(old.rect,origin,el.currentCSSZoom||1);
   if(dmMotionChanged(delta.left,delta.top)){
    animate(el,boardTranslationFrames(delta.left,delta.top));
    changes++;
   }
  }
 }
 let ghosts=0;
 for(const [key,old] of snapshot.old){
  if(ghosts>=__dmImports["00-core"].ANIMATION_TIMING.maxRemovedGhosts)break;
  if(!latest.has(key)&&old.ghost&&!/^[tln]:/.test(key)&&!key.startsWith('z:')&&!(snapshot.graphDeleteGhost&&key.startsWith('e:'))){structureMotionGhost(old,key);ghosts++}
 }
}
/* Animacja przeliczenia układu: mierzymy obiekty w KOORDYNATACH EKRANU.
   Dzięki temu utrzymanie edytowanego kafelka w miejscu i korekta scrollTop
   nie powodują skoków reszty planszy. */
const boardMoveAnimations=new WeakMap();
function boardTranslationFrames(dx,dy){
 return [{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0px,0px)'}];
}
function animateBoardMovement(el,frames,duration){
 boardMoveAnimations.get(el)?.cancel();
 const animation=el.animate(frames,{duration,easing:MOTION_EASING});
 animation.id='dm-board-movement';
 boardMoveAnimations.set(el,animation);
 const forget=()=>{if(boardMoveAnimations.get(el)===animation)boardMoveAnimations.delete(el)};
 animation.finished.then(forget,forget);
 return animation;
}
function boardMotionRect(el){
 const r=el.getBoundingClientRect();
 return {left:r.left,top:r.top,width:r.width,height:r.height,right:r.right,bottom:r.bottom};
}
// A single set of keyed visual sections for capture and animation.
function graphChromeElements(board){
 const project=board?.closest('.graph-project'),items=[];
 if(!board)return items;
 for(const el of board.querySelectorAll('.graph-chapter-band[data-graph-zone]'))items.push({el,key:'band:'+el.dataset.graphZone,resize:true});
 if(project){
  for(const el of project.querySelectorAll('.graph-chapter-banner')){
   const id=el.querySelector('[data-graph-chapter-header]')?.dataset.graphChapterHeader;
   if(id)items.push({el,key:'chapter:'+id,resize:false});
  }
  for(const el of project.querySelectorAll('.graph-chapter-inspector[data-section-key]'))items.push({el,key:'side:'+(el.classList.contains('graph-chapter-inspector-left')?'left:':'right:')+el.dataset.sectionKey,resize:true});
 }
 return items;
}
function graphCaptureChrome(){
 const board=__dmImports["00-core"].root.querySelector('.graph-board');
 return new Map(graphChromeElements(board).map(({el,key})=>[key,boardMotionRect(el)]));
}
function graphCaptureReflow(board){
 const nodes=new Map();
 for(const node of board.querySelectorAll('.graph-node[data-graph-event]')){
  nodes.set(node.dataset.graphEvent,{...boardMotionRect(node),layoutTop:node.offsetTop,layoutLeft:node.offsetLeft,layoutHeight:node.offsetHeight,color:node.style.getPropertyValue('--tile-accent').trim()});
 }
 return {nodes,chrome:graphCaptureChrome()};
}
function graphAnimateElement(el,old,newRect,duration,resize=false){
 if(!old||!el||!el.isConnected||!graphMotionAllowed())return;
 const scale=el.currentCSSZoom||1,delta=dmLayoutRect(old,newRect,scale);
 const dx=delta.left,dy=delta.top,dh=(old.height-newRect.height)/scale;
 if(!dmMotionChanged(dx,dy,resize?dh:0))return;
 const [first,last]=boardTranslationFrames(dx,dy);
 if(resize){first.height=Math.max(0,delta.height)+'px';last.height=Math.max(0,newRect.height/scale)+'px'}
 animateBoardMovement(el,[first,last],duration);
}
function graphAnimateChrome(chrome,duration,anchor=null){
 if(!chrome?.size||!graphMotionAllowed())return;
 const board=__dmImports["00-core"].root.querySelector('.graph-board');
 if(!board)return;
 const screen=__dmImports["00-core"].root.querySelector('.upper-scroll')?.getBoundingClientRect();
 const visible=r=>dmRectVisible(r,screen,__dmImports["00-core"].ANIMATION_TIMING.overscanPx,true);
 const items=graphChromeElements(board);
 // Snap prior effects to their underlying target before measuring the new target.
 for(const {el} of items)boardMoveAnimations.get(el)?.cancel();
 for(const {el,key,resize} of items){
  if(anchor?.key.startsWith('c:')&&(el===anchor.node||el.dataset.chapterId===anchor.key.slice(2)||key==='chapter:'+anchor.key.slice(2)))continue;
  const old=chrome.get(key),rect=boardMotionRect(el);
  if(old&&(visible(old)||visible(rect)))graphAnimateElement(el,old,rect,duration,resize);
 }
}
/* Szybka interpolacja połączeń przy dużych projektach.
   Układ końcowy jest wyliczany bez zmian. Podczas 500-ms animacji aktualizujemy
   tylko zmienione połączenia w pobliżu ekranu; poza widokiem pozostają w
   ostatecznej pozycji. To usuwa wielokrotne generowanie tysięcy krzywych.
   Mniejsze projekty zachowują dotychczasowy tor animacji bez zmian. */
function graphAnimateWireFrames(svg,duration,paint){
 const started=performance.now(),ease=dmBezierEasing(MOTION_EASING);
 const tick=now=>{
  if(!svg.isConnected){graphMotionFrame=0;return}
  const t=Math.min(1,(now-started)/duration);
  paint(ease(t),t===1);
  graphMotionFrame=t<1?requestAnimationFrame(tick):0;
 };
 graphMotionFrame=requestAnimationFrame(tick);
}
function graphAnimateVisibleWires(board,svg,from,to,boardRect,duration){
 // Static, initial and interpolated paths use the same SVG context.
 const {fromPlan,toPlan,geometry}=dmWithCssSnapshot(()=>({
  fromPlan:new Map(graphWirePlan(from).map(spec=>[spec.key,spec])),
  toPlan:graphWirePlan(to),geometry:graphWireGeometry()
 }),svg);
 const elements=new Map([...svg.querySelectorAll(':scope > path[data-wire-key]')].map(path=>[path.dataset.wireKey,path]));
 const view=__dmImports["00-core"].root.querySelector('.upper-scroll')?.getBoundingClientRect();
 const margin=__dmImports["00-core"].ANIMATION_TIMING.overscanPx;
 const scale=board.currentCSSZoom||1;
 const screen=view?{left:(view.left-boardRect.left)/scale-margin,right:(view.right-boardRect.left)/scale+margin,
   top:(view.top-boardRect.top)/scale-margin,bottom:(view.bottom-boardRect.top)/scale+margin}:null;
 const intersects=(start,end)=>{
  if(!screen)return true;
  const points=[from.get(start),from.get(end),to.get(start),to.get(end)].filter(Boolean);
  if(!points.length)return false;
  const left=Math.min(...points.map(p=>p.x)),right=Math.max(...points.map(p=>p.x+p.w));
  const top=Math.min(...points.map(p=>p.y)),bottom=Math.max(...points.map(p=>p.y+p.h));
  return right>=screen.left&&left<=screen.right&&bottom>=screen.top&&top<=screen.bottom;
 };
 const animated=[];
 for(const spec of toPlan){
  const original=fromPlan.get(spec.key),path=elements.get(spec.key);
  if(!original||!path||original.d===spec.d)continue;
  if(!intersects(spec.fromId,spec.toId))continue;
  const a0=from.get(spec.fromId),b0=from.get(spec.toId);
  const a1=to.get(spec.fromId),b1=to.get(spec.toId);
  if(a0&&b0&&a1&&b1)animated.push({spec,path,original});
 }
 if(!animated.length)return;
 // Przy przerwaniu poprzedniej animacji graphLayout() nadpisuje d na
 // stan docelowy. Animujemy od aktualnej widocznej pozycji kafelków.
 for(const {path,original} of animated)path.setAttribute('d',original.d);
 graphAnimateWireFrames(svg,duration,(k,done)=>{
  const current=dmInterpolatePositions(from,to,k);
  for(const {spec,path} of animated){
   const d=done?spec.d:graphWirePath(spec,current,geometry);
   if(path.getAttribute('d')!==d)path.setAttribute('d',d);
  }
 });
}
// All wire geometry is in board CSS pixels, including captured viewport rectangles.
function graphMotionLocalRect(rect,origin,scale,color){
 const r=dmLayoutRect(rect,origin,scale);
 return {x:r.left,y:r.top,w:r.width,h:r.height,color};
}
function graphAnimateWirePositions(board,fromRects,duration){
 if(!graphMotionAllowed()||!fromRects?.size||!board?.isConnected)return;
 const svg=board.querySelector('.graph-wires:not(.graph-wires-ghost)');if(!svg)return;
 if(graphMotionFrame){cancelAnimationFrame(graphMotionFrame);graphMotionFrame=0}
 const boardRect=board.getBoundingClientRect(),scale=board.currentCSSZoom||1;
 const to=new Map(),from=new Map();
 for(const node of board.querySelectorAll('.graph-node[data-graph-event]')){
  const id=node.dataset.graphEvent;
  const end={x:node.offsetLeft,y:node.offsetTop,w:node.offsetWidth,h:node.offsetHeight,color:node.style.getPropertyValue('--tile-accent').trim()};
  const prev=fromRects.get(id);
  const start=prev?graphMotionLocalRect(prev,boardRect,scale,end.color):end;
  to.set(id,end);from.set(id,start);
 }
 // Jeśli nie ma zmian, nie buduj 60 razy tych samych ścieżek.
 let changed=false;
 for(const [id,end] of to){const a=from.get(id);if(dmMotionChanged(a.x-end.x,a.y-end.y,a.h-end.h)){changed=true;break}}
 if(!changed)return;
 // Pełny graf ma często kilka tysięcy połączeń, ale tylko kilkanaście
 // z nich jest widocznych. Nie przeliczaj 5030 ścieżek 60 razy/sekundę.
 if(to.size>__dmImports["00-core"].ANIMATION_TIMING.maxAnimatedGraphNodes){graphAnimateVisibleWires(board,svg,from,to,boardRect,duration);return}
 graphSyncWirePaths(svg,from);
 graphAnimateWireFrames(svg,duration,k=>graphSyncWirePaths(svg,dmInterpolatePositions(from,to,k)));
}
function graphAnimateEditingReflow(board,previous,editingId){
 if(!previous||!graphMotionAllowed())return;
 const sc=__dmImports["00-core"].root.querySelector('.upper-scroll'),screen=sc?.getBoundingClientRect();
 const visible=r=>dmRectVisible(r,screen,__dmImports["00-core"].ANIMATION_TIMING.overscanPx,true);
 const duration=dmCssTime('--dm-motion-ui-duration');
 for(const node of board.querySelectorAll('.graph-node[data-graph-event]')){
  const id=node.dataset.graphEvent;
  if(id===editingId)continue;
  const old=previous.nodes.get(id),now=boardMotionRect(node);
  if(!old||!(visible(old)||visible(now)))continue;
  graphAnimateElement(node,old,now,duration);
 }
 graphAnimateChrome(previous.chrome,duration);
 graphAnimateWirePositions(board,previous.nodes,duration);
}
function graphQueueMotion(kind='change',removedId=null){
 if(!graphMotionAllowed())return;
 const board=__dmImports["00-core"].root.querySelector('.graph-board');
 if(!board)return;
 const nodes=new Map();
 const zoneTops=new Map([...board.querySelectorAll('.graph-chapter-band[data-graph-zone]')]
  .map(b=>[b.dataset.graphZone,b.offsetTop]));
 board.querySelectorAll('.graph-node[data-graph-event]').forEach(node=>{
  const r=node.getBoundingClientRect(),zone=node.dataset.graphZone||'0';
  nodes.set(node.dataset.graphEvent,{rect:{left:r.left,top:r.top,width:r.width,height:r.height},
   zone,localY:node.offsetTop-(zoneTops.get(zone)||0),
   copy:kind==='delete'&&(Array.isArray(removedId)?removedId.includes(node.dataset.graphEvent):node.dataset.graphEvent===removedId)?node.cloneNode(true):null});
 });
 const b=board.getBoundingClientRect();
 graphMotionPending={kind,nodes,chrome:graphCaptureChrome(),boardRect:{left:b.left,top:b.top},oldWires:kind==='delete'||kind==='unlink'||(kind==='layout'&&!__dmImports["10-validation-storage"].compactView)?board.querySelector('.graph-wires:not(.graph-wires-ghost)')?.cloneNode(true):null,oldRelationKeys:new Set(graphPairs().map(graphRelationSignature))};
 if(graphMotionFrame){cancelAnimationFrame(graphMotionFrame);graphMotionFrame=0}
}
// Kierunkowa krzywa o zmiennej grubości 5→1 px. Oś to kubiczny
// Bézier, a jej dwie krawędzie są interpolowane własnymi odcinkami C.
// W odróżnieniu od polilinii nie ma ostrych załamań przy małym zoomie.
function graphTaperedCurve(x1,y1,cx1,cy1,cx2,cy2,x2,y2,geometry){
 const samples=[],{curveSamples:count,startWidth,endWidth}=geometry;
 const fallbackX=x2-x1,fallbackY=y2-y1;
 for(let i=0;i<=count;i++){
  const t=i/count,u=1-t;
  const x=u*u*u*x1+3*u*u*t*cx1+3*u*t*t*cx2+t*t*t*x2;
  const y=u*u*u*y1+3*u*u*t*cy1+3*u*t*t*cy2+t*t*t*y2;
  let tx=3*u*u*(cx1-x1)+6*u*t*(cx2-cx1)+3*t*t*(x2-cx2);
  let ty=3*u*u*(cy1-y1)+6*u*t*(cy2-cy1)+3*t*t*(y2-cy2);
  let len=Math.hypot(tx,ty);
  if(len<1e-6){tx=fallbackX;ty=fallbackY;len=Math.hypot(tx,ty)||1}
  const half=(startWidth*(1-t)+endWidth*t)/2;
  samples.push({left:{x:x-ty/len*half,y:y+tx/len*half},right:{x:x+ty/len*half,y:y-tx/len*half}});
 }
 const fmt=p=>`${p.x.toFixed(3)} ${p.y.toFixed(3)}`;
 const smooth=points=>{
  // Catmull–Rom → kubiczne Béziery, z lokalnymi stycznymi.
  let out=`M${fmt(points[0])}`;
  for(let i=0;i<points.length-1;i++){
   const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
   const c1={x:b.x+(c.x-a.x)/6,y:b.y+(c.y-a.y)/6};
   const c2={x:c.x-(d.x-b.x)/6,y:c.y-(d.y-b.y)/6};
   out+=` C${fmt(c1)} ${fmt(c2)} ${fmt(c)}`;
  }
  return out;
 };
 const left=samples.map(p=>p.left),right=samples.map(p=>p.right).reverse();
 // Początek drugiej strony musi być bez M, by powstał jeden zamknięty kształt.
 return smooth(left)+` L${fmt(right[0])}`+smooth(right).replace(/^M[^C]+/, '')+` Z`;
}
function graphTaperedVertical(x,y1,y2,geometry){
 const yEnd=Math.max(y1,y2),startHalf=geometry.startWidth/2,endHalf=geometry.endWidth/2;
 return `M${(x-startHalf).toFixed(2)} ${y1.toFixed(2)} L${(x-endHalf).toFixed(2)} ${yEnd.toFixed(2)} L${(x+endHalf).toFixed(2)} ${yEnd.toFixed(2)} L${(x+startHalf).toFixed(2)} ${y1.toFixed(2)} Z`;
}
function graphHorizontalWireEndpoints(a,b){
 const dir=a.x<b.x?1:-1;
 return {x1:a.x+(dir===1?a.w:0),x2:b.x+(dir===1?0:b.w),y1:a.y+a.h/2,y2:b.y+b.h/2};
}
// Równoczesność ma zawsze prosty, poziomy przebieg. Kolizje rozwiązuje układ.
function graphEqualWirePath(position,fromId,toId){
 const a=position.get(fromId),b=position.get(toId);if(!a||!b)return '';
 const {x1,x2,y1,y2}=graphHorizontalWireEndpoints(a,b);
 const y=(y1+y2)/2;
 return `M${x1} ${y} L${x2} ${y}`;
}
// Geometry shared by static and interpolated wire paths. Read once per plan,
// not for every wire or every sampled point of a Bézier curve.
function graphWireGeometry(){return dmWithCssSnapshot(()=>{
 const style=__dmImports["00-core"].GRAPH_CONNECTION_STYLE;
 return {sourceInset:dmCssLength('--dm-wire-source-inset'),targetInset:dmCssLength('--dm-wire-target-inset'),
 stubLength:dmCssLength('--dm-wire-local-stub-length'),controlRatio:dmCssNumber('--dm-wire-control-ratio'),
 startWidth:style.startWidthPx,endWidth:style.endWidthPx,curveSamples:style.curveSamples};
})}
function graphLocalWirePath(a,b,geometry,segment='full'){
 const x=a.x+a.w/2,start=a.y+a.h+geometry.sourceInset,end=b.y-geometry.targetInset;
 if(segment==='out')return graphTaperedVertical(x,start,start+geometry.stubLength,geometry);
 if(segment==='in')return graphTaperedVertical(b.x+b.w/2,end-geometry.stubLength,end,geometry);
 return graphTaperedVertical(x,start,Math.max(start,end),geometry);
}
function graphBeforeWirePath(a,b,geometry){
 const {x1,x2,y1,y2}=graphHorizontalWireEndpoints(a,b),gap=(x2-x1)*geometry.controlRatio;
 return graphTaperedCurve(x1,y1,x1+gap,y1,x2-gap,y2,x2,y2,geometry);
}
function graphWirePath(spec,position,geometry){
 const a=position.get(spec.fromId),b=position.get(spec.toId);if(!a||!b)return '';
 if(spec.kind==='graph-wire-local')return graphLocalWirePath(a,b,geometry,spec.segment);
 if(spec.kind==='graph-wire-equal')return graphEqualWirePath(position,spec.fromId,spec.toId);
 return graphBeforeWirePath(a,b,geometry);
}
// Stabilna lista ścieżek, wspólna dla renderu statycznego i animacji.
function graphWirePlan(position,fade=1,oldRelationKeys=null){
 const geometry=graphWireGeometry(),paths=[],sequenceStarts=new Set(graphRelationList().filter(r=>r.type==='sequence').map(r=>r.from));
 const localColumns=document.documentElement.dataset.columnMode==='2'&&graphChaptersVisible();
 const zones=localColumns?new Map([...__dmImports["00-core"].root.querySelectorAll('.graph-node[data-graph-event]')].map(n=>[n.dataset.graphEvent,n.dataset.graphZone])):null;
 for(const track of (0,__dmImports["10-validation-storage"].visibleTracks)()){
  const seq=graphOrder(track.id);
  for(let i=1;i<seq.length;i++){
   const a=position.get(seq[i-1]),b=position.get(seq[i]);if(!a||!b||(sequenceStarts.has(seq[i-1])&&b.y-a.y-a.h<=1))continue;
   if(zones){
    if(zones.has(seq[i-1])&&zones.has(seq[i])&&zones.get(seq[i-1])!==zones.get(seq[i])){
     paths.push({key:'local-out:'+seq[i-1]+'>'+seq[i],fromId:seq[i-1],toId:seq[i],kind:'graph-wire-local',segment:'out',color:null,opacity:1});
     paths.push({key:'local-in:'+seq[i-1]+'>'+seq[i],fromId:seq[i-1],toId:seq[i],kind:'graph-wire-local',segment:'in',color:null,opacity:1});continue;
    }
   }
   paths.push({key:'local:'+seq[i-1]+'>'+seq[i],fromId:seq[i-1],toId:seq[i],kind:'graph-wire-local',color:null,opacity:1});
  }
 }
 if(!__dmImports["10-validation-storage"].compactView){
  const orderIndex=graphLocalOrderIndex();
  for(const r of graphPairs()){
   if(r.type==='sequence'||graphRedundantLocalBefore(r,orderIndex))continue;
   const a=position.get(r.from),b=position.get(r.to);if(!a||!b)continue;
   const key='relation:'+graphRelationSignature(r);
   const opacity=oldRelationKeys&&!oldRelationKeys.has(graphRelationSignature(r))?fade:1;
   if(r.type==='equal')paths.push({key,fromId:r.from,toId:r.to,kind:'graph-wire-equal',color:null,opacity});
   else{
    const color=/^#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/.test(a.color||'')?a.color:dmCssText('--dm-color-plan');
    paths.push({key,fromId:r.from,toId:r.to,kind:'graph-wire-before',color:(0,__dmImports["09-storage-state"].safeProjectColor)(color),opacity});
   }
  }
 }
 for(const spec of paths)spec.d=graphWirePath(spec,position,geometry);
 return paths;
}
function graphSyncWirePaths(svg,position,fade=1,oldRelationKeys=null){
 if(!svg)return;
 const plan=dmWithCssSnapshot(()=>graphWirePlan(position,fade,oldRelationKeys),svg);
 const existing=new Map([...svg.querySelectorAll(':scope > path[data-wire-key]')].map(node=>[node.dataset.wireKey,node]));
 const oldUnkeyed=[...svg.querySelectorAll(':scope > path:not([data-wire-key])')];
 for(const spec of plan){
  let el=existing.get(spec.key);
  if(!el){el=document.createElementNS('http://www.w3.org/2000/svg','path');el.dataset.wireKey=spec.key;svg.appendChild(el)}
  else existing.delete(spec.key);
  if(el.getAttribute('class')!==spec.kind)el.setAttribute('class',spec.kind);
  if(el.getAttribute('d')!==spec.d)el.setAttribute('d',spec.d);
  if(spec.color){if(el.style.getPropertyValue('--graph-source-color')!==spec.color)el.style.setProperty('--graph-source-color',spec.color)}
  else if(el.style.getPropertyValue('--graph-source-color'))el.style.removeProperty('--graph-source-color');
  if(spec.opacity!==1)el.setAttribute('opacity',String(spec.opacity));
  else el.removeAttribute('opacity');
 }
 for(const el of oldUnkeyed)el.remove();
 for(const el of existing.values())el.remove();
}
function graphRunMotion(board,snapshot,anchor=null){
 if(!snapshot||!graphMotionAllowed())return;
 const boardRect=board.getBoundingClientRect(),scale=board.currentCSSZoom||1;
 const to=new Map(),from=new Map();
 const nodes=[...board.querySelectorAll('.graph-node[data-graph-event]')];
 const zoneTops=new Map([...board.querySelectorAll('.graph-chapter-band[data-graph-zone]')]
  .map(b=>[b.dataset.graphZone,b.offsetTop]));
 const screen=__dmImports["00-core"].root.querySelector('.upper-scroll')?.getBoundingClientRect();
 const visible=r=>dmRectVisible(r,screen,__dmImports["00-core"].ANIMATION_TIMING.overscanPx);
 for(const node of nodes)boardMoveAnimations.get(node)?.cancel();
 for(const node of nodes){
  const id=node.dataset.graphEvent,rect=node.getBoundingClientRect();
  const target={x:node.offsetLeft,y:node.offsetTop,w:node.offsetWidth,h:rect.height/scale,color:node.style.getPropertyValue('--tile-accent').trim()};
  to.set(id,target);
  const prior=snapshot.nodes.get(id);
  if(prior&&node!==anchor?.node){
   const start=graphMotionLocalRect(prior.rect,boardRect,scale,target.color);
   from.set(id,start);
   const dx=(prior.rect.left-rect.left)/scale,dy=(prior.rect.top-rect.top)/scale;
   const zone=node.dataset.graphZone||'0';
   const localY=node.offsetTop-(zoneTops.get(zone)||0);
   // Gdy zmieniła się wyłącznie wysokość wcześniejszego rozdziału,
   // dalszych kafelków nie animujemy: ich pozycja LOKALNA jest identyczna.
   const changedHere=prior.zone!==zone||dmMotionChanged(localY-prior.localY,0)||dmMotionChanged(dx,dy,(rect.height-prior.rect.height)/scale);
   if(node.querySelector('.edit-textarea'))continue;
   if(changedHere&&(visible(rect)||visible({left:prior.rect.left,right:prior.rect.left+prior.rect.width,top:prior.rect.top,bottom:prior.rect.top+prior.rect.height}))&&dmMotionChanged(dx,dy)){
    animateBoardMovement(node,boardTranslationFrames(dx,dy),MOTION_MS);
   }
  }else{
   from.set(id,target);
  }
 }
 if(snapshot.kind==='delete')for(const [id,prior] of snapshot.nodes){
  if(to.has(id)||!prior.copy)continue;
  const ghost=dmMakeVisualOnly(prior.copy);
  ghost.style.cssText=`position:fixed;left:${prior.rect.left}px;top:${prior.rect.top}px;width:${prior.rect.width}px;height:${prior.rect.height}px;z-index:var(--dm-layer-graph-ghost);pointer-events:none;transform:none`;
  document.body.appendChild(ghost);
  dmAnimateRemoval(ghost,MOTION_MS,MOTION_EASING).id='dm-board-movement';
 }
 if(snapshot.oldWires){
  const ghost=snapshot.oldWires;
  if(snapshot.kind==='layout')ghost.querySelectorAll('.graph-wire-local').forEach(path=>path.remove());
  dmMakeVisualOnly(ghost);ghost.classList.add('graph-wires-ghost');
  ghost.style.cssText=`position:absolute;left:${(snapshot.boardRect.left-boardRect.left)/scale}px;top:${(snapshot.boardRect.top-boardRect.top)/scale}px;pointer-events:none;z-index:var(--dm-layer-local-wires)`;
  board.appendChild(ghost);
  const fade=ghost.animate([{opacity:dmCssNumber('--dm-wire-ghost-opacity')},{opacity:0}],{duration:MOTION_MS,easing:MOTION_EASING});
  fade.id='dm-board-movement';
  fade.finished.then(()=>ghost.remove()).catch(()=>ghost.remove());
 }
 const svg=board.querySelector('.graph-wires:not(.graph-wires-ghost)');if(!svg)return;
 // Pozostałe węzły, granice obszarów i połączenia interpolują od
 // ostatnich faktycznie widocznych pozycji; edytowany kafelek stoi w miejscu.
 graphAnimateChrome(snapshot.chrome,MOTION_MS,anchor);
 if(snapshot.kind!=='link'&&snapshot.kind!=='unlink'){
  const oldRects=new Map([...snapshot.nodes.entries()].map(([id,item])=>[id,{...item.rect}]));
  if(anchor?.key.startsWith('e:'))oldRects.set(anchor.key.slice(2),boardMotionRect(anchor.node));
  graphAnimateWirePositions(board,oldRects,MOTION_MS);
  if(snapshot.kind==='layout'&&!__dmImports["10-validation-storage"].compactView)for(const path of svg.querySelectorAll('.graph-wire-equal,.graph-wire-before'))path.animate([{opacity:0},{opacity:1}],{duration:MOTION_MS,easing:MOTION_EASING});
  return;
 }
 if(to.size>__dmImports["00-core"].ANIMATION_TIMING.maxAnimatedGraphNodes)return;
 const linking=snapshot.kind==='link',oldKeys=linking?snapshot.oldRelationKeys:null;
 graphSyncWirePaths(svg,from,linking?0:1,oldKeys);
 graphAnimateWireFrames(svg,MOTION_MS,k=>graphSyncWirePaths(svg,dmInterpolatePositions(from,to,k),linking?k:1,oldKeys));
}
// Jeden właściciel stanu kotwiczenia: nawigacja / tworzenie / edycja.
const boardCamera={anchor:null,editPin:null,topBuffer:0,gridProject:null,gridSideReserve:0};

function boardAnchorOffset(scroller,axis,point,target){
 const current=axis==='x'?scroller.scrollLeft:scroller.scrollTop;
 return dmScrollAnchorOffset(current,point,target,scroller.currentCSSZoom||1);
}
function setBoardScrollOffset(scroller,axis,offset){
 const clamped=Math.max(0,Math.min(dmScrollLimit(scroller,axis),offset));
 if(axis==='x')scroller.scrollLeft=clamped;
 else scroller.scrollTop=clamped;
}
function boardAnchorPoint(rect,fx=.5,fy=.5){
 return {x:rect.left+rect.width*fx,y:rect.top+rect.height*fy,fx,fy};
}
function captureBoardViewport(){
 const {state,hOffset}=__dmImports["06-core-state"],root=__dmImports["00-core"].root;
 const scroll=root.querySelector('.upper-scroll');
 const gridProject=isGraphMode()?null:state.projectId;
 const sameGrid=gridProject!==null&&gridProject===boardCamera.gridProject;
 if(!sameGrid)boardCamera.gridSideReserve=0;
 boardCamera.gridProject=gridProject;
 const gridScroll=sameGrid?root.querySelector('.app:not(.graph-mode-active) .upper-scroll'):null;
 return {x:hOffset,y:scroll?.scrollTop||0,padding:gridScroll?[gridScroll.style.paddingTop,gridScroll.style.paddingBottom]:['','']};
}
function restoreBoardViewport(viewport,scroll,rail){
 if(!isGraphMode())[scroll.style.paddingTop,scroll.style.paddingBottom]=viewport.padding;
 setBoardScrollOffset(scroll,'y',viewport.y);
 setBoardScrollOffset(rail,'x',viewport.x+horizontalScrollPadding());
 (0,__dmImports["50-ui-render"].syncH)();
}
function restoreTrackAnchor(anchor,rail){
 const target=anchor&&__dmImports["00-core"].root.querySelector(anchor.selector);
 if(!target)return;
 const point=boardAnchorPoint(target.getBoundingClientRect());
 setBoardScrollOffset(rail,'x',boardAnchorOffset(rail,'x',point.x,anchor.clientX));
 (0,__dmImports["50-ui-render"].syncH)();
}
function gridAnchorNode(key){
 const root=__dmImports['00-core'].root,id=CSS.escape(key.slice(2));
 if(key.startsWith('e:'))return root.querySelector(`.chapter .tile[data-event="${id}"]`);
 if(key.startsWith('t:'))return root.querySelector(`.track-head[data-track-drag="${id}"]`)||[...root.querySelectorAll('.flip-title[data-track-drag]')].find(n=>key==='t:'+n.closest('.chapter')?.dataset.chapter+':'+n.dataset.trackDrag||key==='t:'+n.dataset.trackDrag);
 const section=root.querySelector(`.chapter[data-chapter="${id}"]`);
 return [...(section?.querySelectorAll('.chapter-bar,.grid-empty-gap-plus')||[])].find(n=>n.getBoundingClientRect().height>0);
}
function gridElementPoint(node,fy=.5,fx=.5){
 const r=node?.getBoundingClientRect(),sc=__dmImports['00-core'].root.querySelector('.upper-scroll')?.getBoundingClientRect();
 if(!r?.width||!r.height||!sc||r.bottom<sc.top||r.top>sc.bottom)return null;
 const clip=node.closest('.chapter-middle')?.getBoundingClientRect();if(clip&&(r.right<clip.left||r.left>clip.right))return null;
 return boardAnchorPoint(r,fx,fy);
}
function gridCurrentAnchor(key,fy=0,fx=.5){
 const point=gridElementPoint(gridAnchorNode(key),fy,fx);
 return isGraphMode()||!point?null:{key,...point};
}
function applyGridCamera(anchor,sc,h){
 if(!anchor||!sc||!h)return;
 const node=gridAnchorNode(anchor.key);if(!node)return;
 const zoom=sc.currentCSSZoom||1,inset=dmCssLength('--dm-camera-reserve-inset');
 let r=node.getBoundingClientRect();if(!r.width||!r.height)return;
 if(anchor.x!=null&&anchor.key[0]!=='c'){
  const syncH=__dmImports['50-ui-render'].syncH;
  let want=boardAnchorOffset(h,'x',boardAnchorPoint(r,anchor.fx,anchor.fy).x,anchor.x);
  const max=dmScrollLimit(h,'x');
  if(want<0||want>max){
   const content=h.querySelector('.h-rail-content'),width=parseFloat(content?.style.width)||__dmImports['40-graph-layout'].boardW+2*horizontalScrollPadding();
   if(content){
    const extra=Math.ceil(Math.max(-want,want-max,0)+Math.max(0,h.clientWidth-width)+2*inset);
    const previous=h.scrollLeft;boardCamera.gridSideReserve+=extra;content.style.width=(width+2*extra)+'px';
    setBoardScrollOffset(h,'x',previous+extra);syncH();want+=extra;
   }
  }
  setBoardScrollOffset(h,'x',want);syncH();
 }
 if(anchor.y==null||anchor.key[0]==='t'&&!anchor.verticalTrack)return;
 // At the beginning/end allow blank camera space, not fake chronological rows.
 // Carry that space through subsequent grid renders to avoid a second jump.
 for(let i=0;i<3;i++){
  r=node.getBoundingClientRect();const want=boardAnchorOffset(sc,'y',boardAnchorPoint(r,anchor.fx,anchor.fy).y,anchor.y);
  const delta=want-sc.scrollTop;
  if(Math.abs(delta)<inset/zoom)break;
  const max=dmScrollLimit(sc);
  if(want<0){sc.style.paddingTop=(parseFloat(sc.style.paddingTop||0)-want+inset)+'px';}
  else if(want>max){sc.style.paddingBottom=(parseFloat(sc.style.paddingBottom||0)+want-max+inset)+'px';}
  r=node.getBoundingClientRect();
  setBoardScrollOffset(sc,'y',boardAnchorOffset(sc,'y',boardAnchorPoint(r,anchor.fx,anchor.fy).y,anchor.y));
 }
}
// Jedna jawna ścieżka zmiany trybu kotwiczenia; edytor ma pierwszeństwo przed nawigacją.
function graphCameraTransition(action,payload=null){
 switch(action){
  case 'navigate':
   // Navigation from a stale click must never displace the active text editor.
   if(boardCamera.editPin)return;
   boardCamera.anchor=payload;break;
  case 'create':
   // A newer creation invalidates the earlier edit session and its rAF callbacks.
   boardCamera.editPin=null;boardCamera.anchor=payload;break;
  case 'edit':
   boardCamera.editPin=payload;
   boardCamera.anchor={id:payload.id,clientY:payload.clientY,passes:1,point:'top',allowTopBuffer:payload.allowTopBuffer};
   break;
  case 'release-edit':
   if(boardCamera.editPin?.id===payload)boardCamera.editPin=null;
   if(boardCamera.anchor?.id===payload)boardCamera.anchor=null;
   break;
  case 'release-anchor':boardCamera.anchor=null;break;
  case 'reset':boardCamera.anchor=null;boardCamera.editPin=null;boardCamera.topBuffer=0;break;
  default:throw new Error('Nieznana operacja kamery');
 }
}
function graphCameraReset(){graphCameraTransition('reset');}

// Kotwiczenie kamery ma dwa tryby: środek dla nawigacji i górna krawędź
// dla edycji. Środek rosnącego kafelka porusza się o połowę przyrostu
// wysokości, dlatego NIE wolno go używać podczas pisania.
function graphFindNode(id){
 // Jedno zapytanie po kluczu; nie twórz tablicy wszystkich 5000 kafelków.
 return __dmImports["00-core"].root.querySelector(`.graph-node[data-graph-event="${CSS.escape(id)}"]`);
}
function graphPinViewport(id,clientY=null,passes=1,point='center'){
 if(!isGraphMode())return;
 const node=graphFindNode(id);
 const rect=node?.getBoundingClientRect();
 const y=Number.isFinite(clientY)?clientY:rect?boardAnchorPoint(rect,.5,point==='top'?0:.5).y:null;
 if(y===null)return;
 graphCameraTransition('navigate',{id,clientY:y,passes,point});
}
function graphPinEditingTile(id){
 if(!isGraphMode())return;
 const node=graphFindNode(id);
 if(!node)return;
 if(boardCamera.editPin?.id!==id){
  // Kotwica tworzona PRZED focus i przed zwiększeniem wysokości edytora.
  boardCamera.editPin={id,clientY:boardCamera.anchor?.id===id&&boardCamera.anchor.point==='top'?boardCamera.anchor.clientY:node.getBoundingClientRect().top,allowTopBuffer:boardCamera.anchor?.id===id?boardCamera.anchor.allowTopBuffer!==false:true};
 }
 graphCameraTransition('edit',boardCamera.editPin);
}
function graphReleaseEditPin(id){
 graphCameraTransition('release-edit',id);
}
// W trakcie edycji, przy scrollTop=0, tymczasowy margines może być
// konieczny do zakotwiczenia górnej krawędzi kafelka. Po zamknięciu
// edytora usuwamy tylko tę część marginesu, którą da się jednocześnie
// odjąć od scrollTop. W ten sposób widoczny obraz NIE przesuwa się nawet
// o piksel; brakującej przestrzeni nie wolno usuwać kosztem skoku kamery.
function graphCompactCameraTopBuffer(){
 if(!isGraphMode()||boardCamera.editPin||boardCamera.anchor||boardCamera.topBuffer<=0)return;
 const scroll=__dmImports["00-core"].root.querySelector('.upper-scroll'),board=__dmImports["00-core"].root.querySelector('.graph-board');
 if(!scroll||!board)return;
 const remove=Math.min(boardCamera.topBuffer,scroll.scrollTop);
 if(remove<=dmCssLength('--dm-unit')*dmCssNumber('--dm-camera-buffer-cleanup-ratio'))return;
 trimGraphCameraTopBuffer(scroll,board,remove);
}
function trimGraphCameraTopBuffer(scroll,board,remove,relayout=false){
 const top=scroll.scrollTop;
 boardCamera.topBuffer=Math.max(0,boardCamera.topBuffer-remove);
 board.style.marginTop=boardCamera.topBuffer+'px';
 if(relayout)(0,__dmImports["40-graph-layout"].graphLayout)(board);
 setBoardScrollOffset(scroll,'y',top-remove);
}
function boardCameraAfterWheel(scroll){
 const pin=boardCamera.editPin;
 if(!isGraphMode()||(!pin&&!boardCamera.topBuffer))return;
 requestAnimationFrame(()=>{
  if(!scroll.isConnected||!isGraphMode())return;
  const buffer=boardCamera.topBuffer,board=scroll.querySelector('.graph-board');
  if(board&&buffer&&scroll.scrollTop>=buffer+dmCssLength('--dm-unit')){
   trimGraphCameraTopBuffer(scroll,board,buffer,true);
  }
  if(pin&&boardCamera.editPin===pin){
   const node=graphFindNode(pin.id);
   if(node)pin.clientY=node.getBoundingClientRect().top;
  }
 });
}

// Nowy kafelek nie istnieje w DOM przed renderem. Rezerwujemy jego kotwicę
// na ekranie pod wskaźnikiem bez przedwczesnego szukania węzła.
function graphPinNewTile(id,clientY=null){
 if(!isGraphMode())return;
 const sc=__dmImports["00-core"].root.querySelector('.upper-scroll'),view=sc?.getBoundingClientRect();
 if(!view)return;
 // Kliknięcie w pustą planszę wskazuje środek tworzonego kafelka;
 // przy tworzeniu z przycisku zachowujemy okolice środka widoku.
 const scale=sc.currentCSSZoom||1;
 const preferred=Number.isFinite(clientY)?clientY-dmCssLength('--dm-camera-create-offset')*scale:view.top+Math.min(dmCssLength('--dm-camera-create-preferred-cap')*scale,view.height*dmCssNumber('--dm-camera-create-viewport-ratio'));
 const clientTop=Math.max(view.top+dmCssLength('--dm-camera-create-top-inset')*scale,Math.min(view.bottom-dmCssLength('--dm-camera-create-bottom-inset')*scale,preferred));
 graphCameraTransition('create',{id,clientY:clientTop,passes:2,point:'top',allowTopBuffer:false});
}
function graphRestoreViewport(){
 const anchor=boardCamera.anchor;if(!anchor||!isGraphMode())return;
 const root=__dmImports["00-core"].root,sc=root.querySelector('.upper-scroll');
 const chapterIndex=anchor.chapterId?__dmImports["06-core-state"].state.graphChapters.findIndex(c=>c.id===anchor.chapterId):-1;
 const node=anchor.chapterId
  ?(chapterIndex>=0?root.querySelector(`.graph-chapter-band[data-graph-zone="${dmZone.chapter(chapterIndex)}"]`):null)
  :graphFindNode(anchor.id);
 if(!node||!sc){graphCameraTransition('release-anchor');return}
 const fraction=typeof anchor.point==='number'?anchor.point:anchor.point==='top'?0:.5;
 const current=boardAnchorPoint(node.getBoundingClientRect(),.5,fraction).y;
 const scale=sc.currentCSSZoom||1,want=boardAnchorOffset(sc,'y',current,anchor.clientY);
 const unit=dmCssLength('--dm-unit');
 if(Math.abs(want-sc.scrollTop)>unit*dmCssNumber('--dm-camera-scroll-epsilon-ratio'))setBoardScrollOffset(sc,'y',want);
 // Na pierwszym pikselu strony nie da się przewinąć w górę o -80 px.
 // Dodajemy wtedy wyłącznie brakujące miejsce przed grafem, bez zmiany
 // geometrii rozdziałów lub położeń względem ich własnych stref.
 const actual=boardAnchorPoint(node.getBoundingClientRect(),.5,fraction).y;
 const shortfall=dmScrollAnchorOffset(0,anchor.clientY,actual,scale);
 if(anchor.id&&shortfall>unit*dmCssNumber('--dm-camera-shortfall-epsilon-ratio')&&sc.scrollTop<unit*dmCssNumber('--dm-camera-zero-scroll-ratio')&&boardCamera.editPin?.id===anchor.id){
  // Tworzenie wydarzenia nie może odsuwać całej planszy od nagłówków.
  // Gdy scroll osiągnął zero, przyjmujemy rzeczywisty top nowego kafelka
  // zamiast tworzyć sztuczny margines i przesuwać istniejące wątki.
  if(anchor.allowTopBuffer===false){
   boardCamera.editPin.clientY=actual;
   anchor.clientY=actual;
  }else{
  const board=node.closest('.graph-board');
  if(board){
   boardCamera.topBuffer=Math.min(dmCssLength('--dm-camera-max-top-buffer'),boardCamera.topBuffer+shortfall);
   board.style.marginTop=boardCamera.topBuffer+'px';
   (0,__dmImports["40-graph-layout"].graphLayout)(board); // synchronizacja bannerów, pasów rozdziałów i ścieżek SVG
  }
  }
 }
 if(--anchor.passes<=0)graphCameraTransition('release-anchor');
 return {key:anchor.chapterId?'c:'+anchor.chapterId:'e:'+anchor.id,node};
}
const isGraphMode=()=>__dmImports["06-core-state"].state.boardMode==='graph';
// Cache wyłącznie w obrębie jednej synchronicznej operacji odczytu.
// Nie utrzymujemy go między edycjami; walidacja drag/drop zawsze czyta świeży model.
let graphReadCache=null;
function graphWithReadCache(work){
 if(graphReadCache)return work();
 graphReadCache={orders:new Map(),relations:null,existing:null};
 try{return work()}finally{graphReadCache=null}
}
function graphOrder(trackId){
 if(graphReadCache?.orders.has(trackId))return graphReadCache.orders.get(trackId);
 const stored=__dmImports["06-core-state"].state.graphTrackOrders?.[trackId]||[];
 let existing;
 if(graphReadCache){
  if(!graphReadCache.existing){
   const index=new Map();
   for(const chapter of __dmImports["06-core-state"].state.chapters)for(const row of chapter.rows)for(const [track,ids] of Object.entries(row.cells)){
    let list=index.get(track);if(!list)index.set(track,list=[]);
    for(const id of ids)if(__dmImports["06-core-state"].state.events[id])list.push(id);
   }
   graphReadCache.existing=index;
  }
  existing=graphReadCache.existing.get(trackId)||[];
 }else existing=__dmImports["06-core-state"].state.chapters.flatMap(c=>c.rows.flatMap(r=>r.cells[trackId]||[])).filter(id=>__dmImports["06-core-state"].state.events[id]);
 const existingSet=new Set(existing);
 const result=[...new Set([...stored,...existing].filter(id=>existingSet.has(id)))];
 if(graphReadCache)graphReadCache.orders.set(trackId,result);
 return result;
}
function graphRelationList(){return Array.isArray(__dmImports["06-core-state"].state.graphRelations)?__dmImports["06-core-state"].state.graphRelations:[]}
function graphPairs(){
 if(graphReadCache?.relations)return graphReadCache.relations;
 const ids=new Set(__dmImports["06-core-state"].state.tracks.flatMap(t=>graphOrder(t.id)));
 const relations=graphRelationList().filter(r=>ids.has(r.from)&&ids.has(r.to)&&(r.type==='before'||r.type==='equal'||r.type==='sequence'));
 if(graphReadCache)graphReadCache.relations=relations;
 return relations;
}
function graphNetwork(relations=graphPairs(),tracks=__dmImports["06-core-state"].state.tracks){
 const items=tracks.flatMap(t=>graphOrder(t.id));
 const ids=new Set(items),parent=new Map(items.map(id=>[id,id]));
 const find=id=>{let p=id;while(p!==parent.get(p))p=parent.get(p);while(id!==p){const next=parent.get(id);parent.set(id,p);id=next}return p};
 for(const r of relations)if(r.type==='equal'&&ids.has(r.from)&&ids.has(r.to))parent.set(find(r.from),find(r.to));
 const groups=[...new Set(items.map(find))],arcs=[],seen=new Set();
 function edge(a,b){if(!ids.has(a)||!ids.has(b))return;const u=find(a),v=find(b);if(u===v)throw Error('Połączenie narusza kolejność wątku');const key=u+'>'+v;if(!seen.has(key)){seen.add(key);arcs.push([u,v,a,b])}}
 for(const t of tracks){const q=graphOrder(t.id);for(let i=1;i<q.length;i++)edge(q[i-1],q[i])}
 for(const r of relations)if(r.type==='before')edge(r.from,r.to);
 const indeg=new Map(groups.map(g=>[g,0])),out=new Map(groups.map(g=>[g,[]]));
 for(const [u,v] of arcs){indeg.set(v,indeg.get(v)+1);out.get(u).push(v)}
 const ready=groups.filter(g=>indeg.get(g)===0),topo=[];
 for(let i=0;i<ready.length;i++){const u=ready[i];topo.push(u);for(const v of out.get(u)){indeg.set(v,indeg.get(v)-1);if(indeg.get(v)===0)ready.push(v)}}
 if(topo.length!==groups.length)throw Error('To połączenie utworzyłoby sprzeczny cykl');
 const sequenceTopology=(0,__dmImports["05-validation"].graphSequenceTopology)(new Map(tracks.map(t=>[t.id,graphOrder(t.id)])),relations);
 return {items,find,groups,arcs,topo,sequenceTopology};
}

/* Jednoznaczność położenia dotyczy wyłącznie własnej strefy.
   Rozdział i każda przerwa między rozdziałami są osobnymi dziedzinami
   porównania. Obrys ma tylko dwa stany: certain (solid)
   i uncertain (dashed). Globalna walidacja relacji pozostaje bez zmian.
*/
function graphPlacementCertainty(){
 const relations=graphPairs(),result=new Map();
 let global;
 try{global=graphNetwork(relations,__dmImports["06-core-state"].state.tracks)}
 catch{return result} // Przy błędnym imporcie nie zgadujemy pewności.
 const zones=graphChaptersVisible()
  ?graphChapterZones(global)
  :new Map(global.items.map(id=>[id,0]));
 const byZone=new Map();
 for(const id of global.items){
  const zone=zones.get(id)??0;
  if(!byZone.has(zone))byZone.set(zone,[]);
  byZone.get(zone).push(id);
 }
 // Indeksuj raz zamiast filtrować wszystkie relacje i wątki w każdej strefie.
 const relationsByZone=new Map(),ordersByZone=new Map();
 for(const r of relations){
  const zone=zones.get(r.from)??0;
  if(zone!==(zones.get(r.to)??0))continue;
  if(!relationsByZone.has(zone))relationsByZone.set(zone,[]);
  relationsByZone.get(zone).push(r);
 }
 for(const track of __dmImports["06-core-state"].state.tracks){
  const perZone=new Map();
  for(const id of graphOrder(track.id)){
   const zone=zones.get(id)??0;
   if(!perZone.has(zone))perZone.set(zone,[]);
   perZone.get(zone).push(id);
  }
  for(const [zone,seq] of perZone){
   if(!ordersByZone.has(zone))ordersByZone.set(zone,[]);
   ordersByZone.get(zone).push(seq);
  }
 }
 const countBits=row=>{
  let count=0;
  for(let v of row){
   v=v-((v>>>1)&0x55555555);
   v=(v&0x33333333)+((v>>>2)&0x33333333);
   count+=(((v+(v>>>4))&0x0f0f0f0f)*0x01010101)>>>24;
  }
  return count;
 };
 for(const [zone,ids] of byZone){
  const parent=new Map(ids.map(id=>[id,id]));
  const find=id=>{
   let p=id;while(p!==parent.get(p))p=parent.get(p);
   while(id!==p){const next=parent.get(id);parent.set(id,p);id=next}
   return p;
  };
  const localRelations=relationsByZone.get(zone)||[];
  for(const r of localRelations)if(r.type==='equal'){
   const a=find(r.from),b=find(r.to);if(a!==b)parent.set(a,b);
  }
  const groups=[...new Set(ids.map(find))],n=groups.length,words=Math.ceil(n/32);
  const index=new Map(groups.map((group,i)=>[group,i]));
  const successors=Array.from({length:n},()=>[]),predecessors=Array.from({length:n},()=>[]);
  const seen=new Set(),indegree=new Int32Array(n);
  const edge=(a,b)=>{
   const u=index.get(find(a)),v=index.get(find(b));
   if(u===v)return false;
   const key=u+'|'+v;
   if(seen.has(key))return true;
   seen.add(key);successors[u].push(v);predecessors[v].push(u);indegree[v]++;
   return true;
  };
  let valid=true;
  for(const here of ordersByZone.get(zone)||[]){
   for(let i=1;i<here.length;i++)if(!edge(here[i-1],here[i]))valid=false;
  }
  for(const r of localRelations)if(r.type==='before'&&!edge(r.from,r.to))valid=false;
  if(!valid)continue;
  const ready=[];for(let i=0;i<n;i++)if(indegree[i]===0)ready.push(i);
  const topo=[];
  for(let k=0;k<ready.length;k++){
   const u=ready[k];topo.push(u);
   for(const v of successors[u])if(--indegree[v]===0)ready.push(v);
  }
  if(topo.length!==n)continue;
  const after=Array.from({length:n},()=>new Uint32Array(words));
  const before=Array.from({length:n},()=>new Uint32Array(words));
  for(let k=n-1;k>=0;k--){
   const u=topo[k],row=after[u];
   for(const v of successors[u]){
    row[v>>>5]|=1<<(v&31);
    const next=after[v];for(let w=0;w<words;w++)row[w]|=next[w];
   }
  }
  for(const u of topo){
   const row=before[u];
   for(const p of predecessors[u]){
    row[p>>>5]|=1<<(p&31);
    const prev=before[p];for(let w=0;w<words;w++)row[w]|=prev[w];
   }
  }
  for(const id of ids){
   const group=index.get(find(id));
   const unknownGroups=n-1-countBits(after[group])-countBits(before[group]);
   const certain=unknownGroups===0;
   result.set(id,{certain,unknownGroups,kind:certain?'certain':'uncertain'});
  }
 }
 return result;
}

// Rozdziały są niezależną warstwą nad dawną tabelą rozdziałów.
// Przynależność jest trwała; sam układ graficzny jej nie wyznacza.
// Zaznaczenie rozdziału jest tylko stanem UI, bez zapisu w pliku projektu.
let graphSelectedChapterId=null,graphChapterSectionData=[],graphSelectedGap=null,graphGapSectionData=[];
function graphMarkRailZone(zone){
 const rail=__dmImports["00-core"].root.querySelector('.graph-chapter-rail'),board=__dmImports["00-core"].root.querySelector('.graph-board');if(!rail||!board)return;
 let mark=rail.querySelector('.graph-rail-inspector-mark');
 if(!mark){mark=document.createElement('div');mark.className='graph-rail-inspector-mark';mark.setAttribute('aria-hidden','true');rail.append(mark)}
 const band=board.querySelector(`[data-graph-zone="${zone}"].graph-chapter-band`);
 mark.hidden=!band;if(band){const r=dmLayoutRect(band.getBoundingClientRect(),rail.getBoundingClientRect(),rail.currentCSSZoom||1);mark.style.top=r.top+'px';mark.style.height=r.height+'px'}
}
function graphSelectRailAt(clientY){
 if(!graphChaptersVisible())return;
 const board=__dmImports["00-core"].root.querySelector('.graph-board');if(!board)return;
 const zone=graphChapterZoneAt(board,clientY);graphSelectRailZone(zone);
}
function graphSelectRailZone(zone){
 if(!graphChaptersVisible())return;
 if(!Number.isInteger(zone)||zone<0||zone>dmZone.last(__dmImports["06-core-state"].state.graphChapters.length))return;
 if(dmZone.isChapter(zone)){graphSelectChapter(__dmImports["06-core-state"].state.graphChapters[dmZone.chapterIndex(zone)]?.id);return}
 const i=dmZone.gapIndex(zone),chapters=__dmImports["06-core-state"].state.graphChapters;
 graphSelectedGap={after:chapters[i-1]?.id||null,before:chapters[i]?.id||null};
 graphSyncChapterInspector(false);
}
function graphGapIndex(){
 if(!graphSelectedGap)return -1;
 const chapters=__dmImports["06-core-state"].state.graphChapters||[];
 return Array.from({length:chapters.length+1},(_,i)=>i).find(i=>(chapters[i-1]?.id||null)===graphSelectedGap.after&&(chapters[i]?.id||null)===graphSelectedGap.before)??-1;
}
function graphHasChapters(){return Array.isArray(__dmImports["06-core-state"].state.graphChapters)}
function graphSelectChapter(id){
 if(!__dmImports["06-core-state"].state.graphChapters?.some(ch=>ch.id===id))return;
 if(graphSelectedChapterId===id&&!graphSelectedGap)return;
 graphSelectedGap=null;graphSelectedChapterId=id;
 graphSyncChapterInspector(false);
}
// Panels are aligned with the actual graph bands. Selection only marks a zone;
// it no longer replaces an entire viewport-height inspector.
function graphSyncChapterInspector(refresh=true){
 if(!isGraphMode()||!graphChaptersVisible())return;
 const root=__dmImports["00-core"].root,chapters=__dmImports["06-core-state"].state.graphChapters||[];
 const project=root.querySelector('.graph-project'),board=project?.querySelector('.graph-board');
 if(!board)return;
 if(refresh){
  const chapterIds=new Map(graphChapterSectionData.map(s=>[s.id,s.ids]));
  const gapIds=new Map(graphGapSectionData.map(s=>[s.z,s.ids]));
  const {tracks,events}=__dmImports["06-core-state"].state,itemsById=new Map();
  graphWithReadCache(()=>{for(const track of tracks)for(const id of graphOrder(track.id))if(events[id])itemsById.set(id,{id,event:events[id],track});});
  // Read the target layout, not the animated visual rectangle: a second layout
  // pass during a reflow must not write transient heights back into the panels.
  const bands=[...board.querySelectorAll('.graph-chapter-band')].map(band=>({zone:Number(band.dataset.graphZone),band}));
  for(const side of ['left','right']){
   const column=project.querySelector(':scope>.chapter-'+side+'.graph-chapter-side');if(!column)continue;
   const origin=column.getBoundingClientRect(),scale=column.currentCSSZoom||1;
   const existing=new Map([...column.children].map(el=>[el.dataset.sectionKey,el]));
   for(const [ordinal,{zone,band}] of bands.entries()){
    const index=dmZone.chapterIndex(zone),chapter=dmZone.isChapter(zone)?chapters[index]:null;
    const key=chapter?'chapter:'+chapter.id:'gap:'+zone;
    const ids=chapter?(chapterIds.get(chapter.id)||[]):(gapIds.get(zone)||[]);
    let panel=existing.get(key);existing.delete(key);
    if(!panel){panel=document.createElement('section');panel.dataset.sectionKey=key;}
    if(column.children[ordinal]!==panel)column.insertBefore(panel,column.children[ordinal]||null);
    panel.className='graph-chapter-inspector graph-chapter-inspector-'+side+' dm-chapter-panel dm-section-surface';
    panel.classList.toggle('dm-section-gap',band.classList.contains('dm-section-gap'));
    panel.dataset.graphSideZone=String(zone);
    if(chapter)panel.dataset.chapterId=chapter.id;else delete panel.dataset.chapterId;
    panel.classList.toggle('is-empty-gap',!chapter&&!ids.length);
    const layerOrigin=band.parentElement.getBoundingClientRect();
    const top=(layerOrigin.top-origin.top)/scale+parseFloat(band.style.top),height=parseFloat(band.style.height);
    panel.style.top=top+'px';panel.style.height=height+'px';
    panel.setAttribute('aria-label',(side==='left'?'Opis':'Podsumowanie')+' '+(chapter?'rozdziału '+(index+1):'przestrzeni międzyrozdziałowej'));
    let markup='';
    if(side==='left'&&chapter){markup=`<div class="graph-chapter-inspector-heading"><div class="graph-chapter-inspector-eyebrow">Rozdział ${index+1}</div><button type="button" class="graph-chapter-delete" data-graph-chapter-delete="${(0,__dmImports["00-core"].esc)(chapter.id)}" aria-label="Usuń rozdział ${index+1}: ${(0,__dmImports["00-core"].esc)(chapter.name||'Bez nazwy')}" title="Usuń rozdział"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></svg></button></div><div class="graph-chapter-inspector-title" data-graph-chapter-inspector-name="${(0,__dmImports["00-core"].esc)(chapter.id)}" tabindex="0" role="button" aria-label="Edytuj nazwę rozdziału ${index+1}">${(0,__dmImports["00-core"].esc)(chapter.name||'Bez nazwy')}</div>${(0,__dmImports["40-graph-layout"].chapterDescriptionMarkup)('graph',chapter.id,chapter.desc,index)}`;}
    if(side==='right')markup=(0,__dmImports["40-graph-layout"].graphChapterStatsForIds)(ids,itemsById,!chapter);
    // Never replace an active text editor when a layout pass is triggered by editing.
    if(panel.dmMarkup!==markup&&!panel.contains(document.activeElement)){panel.innerHTML=markup;panel.dmMarkup=markup;}
   }
   for(const stale of existing.values())stale.remove();
  }
 }
 if(!chapters.length){graphSelectedChapterId=null;graphSelectedGap={after:null,before:null};}
 const gapIndex=graphGapIndex();
 if(gapIndex>=0){
  root.querySelectorAll('[data-graph-chapter-header]').forEach(el=>{el.classList.remove('is-active');el.setAttribute('aria-pressed','false')});
  graphMarkRailZone(dmZone.gap(gapIndex));return;
 }
 graphSelectedGap=null;
 const index=Math.max(0,chapters.findIndex(c=>c.id===graphSelectedChapterId));
 const chapter=chapters[index];if(!chapter)return;
 graphSelectedChapterId=chapter.id;
 graphMarkRailZone(dmZone.chapter(index));
 root.querySelectorAll('[data-graph-chapter-header]').forEach(el=>{
  const chosen=el.dataset.graphChapterHeader===chapter.id;
  el.classList.toggle('is-active',chosen);el.setAttribute('aria-pressed',String(chosen));
 });
}

// Nazwę rozdziału można zmienić także bezpośrednio w panelu OPIS.
// Zwykły napis jest zamieniany na input tylko na czas edycji; bez zmiany układu.
function graphEditInspectorChapterName(title){
 if(!title||title.querySelector('input'))return;
 const chapter=__dmImports["06-core-state"].state.graphChapters?.find(ch=>ch.id===title.dataset.graphChapterInspectorName);
 if(!chapter)return;
 const original=chapter.name||'Bez nazwy';
 const input=document.createElement('input');
 input.type='text';input.className='graph-chapter-inspector-name-input';
 input.maxLength=__dmImports["00-core"].PROJECT_TEXT_LIMITS.graphChapterEdit;input.value=chapter.name||'';input.dataset.jsonDraft=input.value;
 input.setAttribute('aria-label','Nowa nazwa rozdziału');
 title.replaceChildren(input);
 let completed=false;
 const finish=commit=>{
  if(completed)return;completed=true;
  const next=commit?(input.value.trim().slice(0,__dmImports["00-core"].PROJECT_TEXT_LIMITS.graphChapterEdit)||original):original;
  title.textContent=next;
  if(!commit||next===chapter.name)return;
  chapter.name=next;
  __dmImports["00-core"].root.querySelectorAll('[data-graph-chapter-header]').forEach(chip=>{
   if(chip.dataset.graphChapterHeader!==chapter.id)return;
   const name=chip.querySelector('[data-graph-chapter-name]');
   if(name)name.textContent=next;
   chip.setAttribute('aria-label','Rozdział: '+next+'. Kliknij, aby wyświetlić szczegóły; dwuklik lub F2 edytuje nazwę');
  });
  // Aktualizuje nazwę w PODSUMOWANIU, bez przerywania pracy w OPIS.
  graphSyncChapterInspector();
  (0,__dmImports["10-validation-storage"].save)();
 };
 input.addEventListener('keydown',e=>{
  if(e.key==='Enter'){e.preventDefault();e.stopPropagation();input.blur()}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish(false);title.focus()}
 });
 input.addEventListener('blur',()=>finish(true));
 input.focus();input.select();
}

function graphChapterMembership(){return __dmImports["06-core-state"].state.graphChapterAssignments||{}}
function graphInsertChapter(after,side='end',clientY=null){
 if(!graphChaptersVisible())return;
 if(!graphHasChapters()||!Number.isInteger(after)||after< -1||after>=__dmImports["06-core-state"].state.graphChapters.length)return;
 const oldPrev=__dmImports["06-core-state"].state.graphChapters[after]?.id||null;
 const oldNext=__dmImports["06-core-state"].state.graphChapters[after+1]?.id||null;
 const graph=graphNetwork();
 const gaps=graphChapterZones(graph), gapZone=dmZone.gap(after+1);
 const gapEvents=graph.items.filter(id=>gaps.get(id)===gapZone&&!graphChapterMembership()[id]);
 const chapter={id:(0,__dmImports["00-core"].uid)(),name:'Nowy rozdział'};
 __dmImports["06-core-state"].state.graphChapters.splice(after+1,0,chapter);
 const hints=__dmImports["06-core-state"].state.graphChapterGapPlacement||={};
 for(const id of gapEvents){
  hints[id]=side==='start'?{after:chapter.id,before:oldNext}:{after:oldPrev,before:chapter.id};
 }
 graphSelectedGap=null;graphSelectedChapterId=chapter.id;
 if(Number.isFinite(clientY))graphCameraTransition('navigate',{chapterId:chapter.id,clientY,point:'top',passes:1});
 graphQueueMotion('move');(0,__dmImports["50-ui-render"].render)();
}

/* Usuwamy WYŁĄCZNIE rozdział grafu. Wydarzenia, relacje i bazowe
   rozdziały siatki pozostają nietknięte. Usuwane przypisania przechodzą
   w przestrzeń nieprzypisaną; podpowiedzi luk nie mogą mieć martwych ID. */
function graphRemoveChapter(id){
 const chapters=__dmImports["06-core-state"].state.graphChapters||[],index=chapters.findIndex(c=>c.id===id);
 if(index<0)return false;
 const chapter=chapters[index],assignments=__dmImports["06-core-state"].state.graphChapterAssignments||{};
 const assigned=Object.values(assignments).filter(ch=>ch===id).length;
 const question=`Usunąć rozdział „${chapter.name||'Bez nazwy'}”?\n`+
  (assigned?`${assigned} przypisanych wydarzeń pozostanie w grafie jako nieprzypisane.\n`:'')+
  'Wydarzenia i relacje nie zostaną usunięte.';
 if(!(0,__dmImports["00-core"].notificationConfirm)('deleteChapter',question))return false;
 const before=chapters[index-1]?.id||null,next=chapters[index+1]?.id||null;
 const hints=__dmImports["06-core-state"].state.graphChapterGapPlacement||{};
 const nextHints={};
 for(const [eventId,hint] of Object.entries(hints)){
  if(!hint||typeof hint!=='object')continue;
  nextHints[eventId]={...hint,
   after:hint.after===id?before:hint.after,
   before:hint.before===id?next:hint.before};
 }
 const nextAssignments={...assignments};
 for(const [eventId,chapterId] of Object.entries(nextAssignments)){
  if(chapterId!==id)continue;
  delete nextAssignments[eventId];
  // Ustaw na granicy sąsiadów, bez przypisywania do innego rozdziału.
  nextHints[eventId]={after:before,before:next};
 }
 __dmImports["06-core-state"].state.graphChapters=chapters.filter(c=>c.id!==id);
 __dmImports["06-core-state"].state.graphChapterAssignments=nextAssignments;
 __dmImports["06-core-state"].state.graphChapterGapPlacement=nextHints;
 graphSelectedGap=null;graphSelectedChapterId=next||before;
 graphChapterPreviewClear();
 graphQueueMotion('move');(0,__dmImports["50-ui-render"].render)();
 (0,__dmImports["10-validation-storage"].toast)('Usunięto rozdział. Wydarzenia i relacje zachowane.','operations');
 return true;
}

// Podświetlenie szyny używa już wyliczonego grafu; nie uruchamia
// walidacji relacji za każdym zwykłym kliknięciem w kafelek.
let graphRailNetwork=null;
function graphRailGroupIds(graph,choices=__dmImports["10-validation-storage"].boardSelection){
 if(!graph||!choices.length)return [];
 const chosen=[...new Set(choices.flatMap(id=>graphSequenceMembers(id)).filter(id=>graph.items.includes(id)))];
 if(!chosen.length)return [];
 const seeds=new Set(chosen.map(id=>graph.find(id)));
 let groups=new Set(seeds);
 if(seeds.size>1){
  const out=new Map(graph.groups.map(g=>[g,[]])),back=new Map(graph.groups.map(g=>[g,[]]));
  for(const [u,v] of graph.arcs){out.get(u).push(v);back.get(v).push(u)}
  const future=new Set(seeds),past=new Set(seeds);
  for(const u of graph.topo)if(future.has(u))for(const v of out.get(u))future.add(v);
  for(const u of graph.topo.slice().reverse())if(past.has(u))for(const v of back.get(u))past.add(v);
  groups=new Set([...future].filter(g=>past.has(g)));
 }
 return graph.items.filter(id=>groups.has(graph.find(id)));
}
let graphChapterPreviewTimer=null,graphChapterPreviewTrigger=null,graphChapterPreviewCooldownUntil=0;
function graphChapterPreviewClear(){
 if(graphChapterPreviewTimer!==null){clearTimeout(graphChapterPreviewTimer);graphChapterPreviewTimer=null}
 graphChapterPreviewTrigger=null;
 const project=__dmImports["00-core"].root.querySelector('.graph-project');
 dmSetInsertionPreview(project);
 const surface=project?.querySelector('.graph-chapter-preview');
 if(surface){
  surface.hidden=true;surface.removeAttribute('data-preview-active');
  surface.style.top='';surface.style.height='';
  surface.className='graph-chapter-preview';surface.innerHTML='';
 }
 __dmImports["00-core"].root.querySelectorAll('.graph-chapter-preview-member').forEach(n=>n.classList.remove('graph-chapter-preview-member'));
}
function graphChapterPreviewShell(title,number){
 return `<span class="graph-chapter-preview-left">${(0,__dmImports["00-core"].esc)(number)}</span><span class="graph-chapter-preview-rail"></span><span class="graph-chapter-preview-middle">${(0,__dmImports["00-core"].esc)(title)}</span><span class="graph-chapter-preview-right"></span>`;
}
function graphChapterPreviewShow(trigger){
 if(!trigger?.isConnected||graphChapterPreviewTrigger!==trigger||!graphChaptersVisible())return;
 const project=__dmImports["00-core"].root.querySelector('.graph-project');
 if(!project)return;
 const projectRect=project.getBoundingClientRect(),scale=project.currentCSSZoom||1;
 if(trigger.dataset.action==='graph-insert-chapter'){
  const after=Number(trigger.dataset.chapterAfter);
  if(!Number.isInteger(after)||after< -1||after>=__dmImports["06-core-state"].state.graphChapters.length)return;
  const side=trigger.dataset.chapterSide||'end';
  const gap=project.querySelector(`.graph-chapter-band[data-graph-zone="${2*(after+1)}"]`);
  const range=gap?.getBoundingClientRect();
  const previewHeight=graphNodeGap(),screenHeight=previewHeight*scale;
  // Przylep podgląd do KONKRETNEGO rozdziału referencyjnego:
  // start = zaraz POD poprzednim rozdziałem, end = zaraz NAD następnym.
  // Gdy szyna nie zawiera zewnętrznej przerwy, bierzemy granicę
  // bezpośrednio z pasa rozdziału. Podgląd nie odsuwa wydarzeń.
  const previous=after>=0?project.querySelector(`.graph-chapter-band[data-graph-zone="${2*after+1}"]`):null;
  const next=after+1<__dmImports["06-core-state"].state.graphChapters.length?project.querySelector(`.graph-chapter-band[data-graph-zone="${2*after+3}"]`):null;
  const edge=side==='start'
   ?(previous?.getBoundingClientRect().bottom??range?.top)
   :(next?.getBoundingClientRect().top??range?.bottom);
  const triggerRect=trigger.getBoundingClientRect();
  let top=(edge??(triggerRect.top+triggerRect.height/2))-(side==='end'?screenHeight:0);
  // Pas nie może zasłaniać przypisanych do przerwy wydarzeń.
  if(range&&range.height>=screenHeight)top=Math.max(range.top,Math.min(top,range.bottom-screenHeight));
  dmSetInsertionPreview(project,{top:Math.round((top-projectRect.top)/scale),height:previewHeight});
  return;
 }
 if(trigger.dataset.action!=='graph-rail-create')return;
 const surface=project.querySelector('.graph-chapter-preview');
 let plan;
 try{plan=graphPlanChapterFromSelection()}catch(err){
  surface.className='graph-chapter-preview is-empty';
  const rect=dmLayoutRect(trigger.getBoundingClientRect(),projectRect,scale),center=rect.top+rect.height/2;
  const previewHeight=dmCssLength('--dm-graph-invalid-preview-height');
  surface.style.top=Math.round(center-previewHeight/2)+'px';surface.style.height=previewHeight+'px';
  surface.innerHTML=graphChapterPreviewShell('Nie można wydzielić: '+err.message,'!');
  surface.hidden=false;surface.dataset.previewActive='invalid';return;
 }
 const board=project.querySelector('.graph-board');
 const wanted=new Set(plan.members),nodes=[...board.querySelectorAll('.graph-node')].filter(n=>wanted.has(n.dataset.graphEvent));
 if(!nodes.length)return;
 const rects=nodes.map(n=>n.getBoundingClientRect());
 const top=(Math.min(...rects.map(r=>r.top))-projectRect.top)/scale-dmCssLength('--dm-graph-range-preview-top-padding');
 const bottom=(Math.max(...rects.map(r=>r.bottom))-projectRect.top)/scale+dmCssLength('--dm-graph-range-preview-bottom-padding');
 surface.className='graph-chapter-preview is-range';
 surface.style.top=Math.round(top)+'px';surface.style.height=Math.max(dmCssLength('--dm-graph-range-preview-min-height'),Math.ceil(bottom-top))+'px';
 surface.innerHTML=`<div class="graph-chapter-preview-head">${graphChapterPreviewShell('Nowy rozdział ('+plan.members.length+' wydarzeń)','Podgląd')}</div>`;
 nodes.forEach(n=>n.classList.add('graph-chapter-preview-member'));
 surface.hidden=false;surface.dataset.previewActive='selection';
}
function graphChapterPreviewStart(trigger){
 if(!trigger||!isGraphMode()||!graphChaptersVisible()||(trigger.dataset.action==='graph-insert-chapter'&&Date.now()<graphChapterPreviewCooldownUntil))return;
 if(graphChapterPreviewTrigger===trigger)return;
 graphChapterPreviewClear();graphChapterPreviewTrigger=trigger;
 const delay=trigger.dataset.action==='graph-rail-create'?1000:0;
 graphChapterPreviewTimer=setTimeout(()=>{graphChapterPreviewTimer=null;graphChapterPreviewShow(trigger)},delay);
}
function graphRailSyncSelection(){
 const rail=__dmImports["00-core"].root.querySelector('.graph-chapter-rail');
 if(!rail)return;
 let block=rail.querySelector('.graph-rail-selection');
 if(!graphChaptersVisible()||!__dmImports["10-validation-storage"].boardSelection.length||!graphRailNetwork){block?.remove();return}
 const board=__dmImports["00-core"].root.querySelector('.graph-board');if(!board)return;
 const ids=graphRailGroupIds(graphRailNetwork);
 const nodes=ids.map(id=>[...board.querySelectorAll('.graph-node')].find(n=>n.dataset.graphEvent===id)).filter(Boolean);
 if(!nodes.length){block?.remove();return}
 const offset=board.getBoundingClientRect().top-rail.getBoundingClientRect().top;
 const top=offset+Math.min(...nodes.map(n=>n.offsetTop)),bottom=offset+Math.max(...nodes.map(n=>n.offsetTop+n.offsetHeight));
 // Nie usuwaj aktywnego przycisku: aktualizacja geometrii nie jest
 // zmianą akcji. Inaczej fokus i pierwszy click przepadają.
 if(!block){
  block=document.createElement('div');block.className='graph-rail-selection';
  block.innerHTML=(0,__dmImports["00-core"].dmRailActionMarkup)('graph-selection');rail.appendChild(block);
 }
 const padding=dmCssLength('--dm-graph-rail-selection-padding');block.style.top=Math.max(0,top-padding)+'px';block.style.height=Math.max(dmCssLength('--dm-graph-rail-selection-min-height'),bottom-top+2*padding)+'px';
}
// Ta sama, wolna od zmian w stanie kalkulacja służy do podglądu i zatwierdzenia.
function graphPlanChapterFromSelection(){
 if(!graphHasChapters()||!__dmImports["10-validation-storage"].boardSelection.length)throw Error('Zaznacz wydarzenia do nowego rozdziału');
 const graph=graphNetwork(),ids=graphRailGroupIds(graph),zoneById=graphChapterZones(graph);
 if(!ids.length)throw Error('Nie znaleziono wydarzeń do nowego rozdziału');
 const zones=new Set(ids.map(id=>zoneById.get(id)));
 if(zones.size!==1)throw Error('Zaznaczone wydarzenia obejmują różne rozdziały lub przerwy. Przenieś je najpierw do jednego obszaru.');
 const z=[...zones][0],isChapter=dmZone.isChapter(z),chapterIndex=isChapter?dmZone.chapterIndex(z):dmZone.gapIndex(z);
 const newChapter={id:(0,__dmImports["00-core"].uid)(),name:'Nowy rozdział'};
 const planned=__dmImports["06-core-state"].state.graphChapters.slice();planned.splice(isChapter?chapterIndex+1:chapterIndex,0,newChapter);
 const draft={...graphChapterMembership()},move=new Set(ids);
 if(isChapter){
  const oldId=__dmImports["06-core-state"].state.graphChapters[chapterIndex].id;
  const groups=new Set(ids.map(id=>graph.find(id))),out=new Map(graph.groups.map(g=>[g,[]]));
  for(const [u,v] of graph.arcs)out.get(u).push(v);
  const later=new Set(groups);
  for(const u of graph.topo)if(later.has(u))for(const v of out.get(u))later.add(v);
  for(const id of graph.items)if(draft[id]===oldId&&later.has(graph.find(id)))move.add(id);
 }
 for(const id of move)draft[id]=newChapter.id;
 const result=graphChapterReconcile(draft,graph,newChapter.id,planned);
 const members=graph.items.filter(id=>result[id]===newChapter.id);
 const gapPlacement={...(__dmImports["06-core-state"].state.graphChapterGapPlacement||{})};
 if(!isChapter){
  const board=__dmImports["00-core"].root.querySelector('.graph-board');
  const nodeMap=new Map([...board.querySelectorAll('.graph-node')].map(n=>[n.dataset.graphEvent,n]));
  const memberNodes=members.map(id=>nodeMap.get(id)).filter(Boolean);
  if(memberNodes.length){
   const rangeTop=Math.min(...memberNodes.map(n=>n.offsetTop));
   const oldPrev=__dmImports["06-core-state"].state.graphChapters[chapterIndex-1]?.id||null;
   const oldNext=__dmImports["06-core-state"].state.graphChapters[chapterIndex]?.id||null;
   for(const id of graph.items){
    if(zoneById.get(id)!==z||members.includes(id)||result[id])continue;
    const node=nodeMap.get(id);if(!node)continue;
    const follows=node.offsetTop+node.offsetHeight/2>=rangeTop;
    gapPlacement[id]=follows?{after:newChapter.id,before:oldNext}:{after:oldPrev,before:newChapter.id};
   }
  }
 }
 return {newChapter,planned,result,members,gapPlacement,selectedCount:__dmImports["10-validation-storage"].boardSelection.length};
}
function graphRailCreateChapter(){
 if(!graphChaptersVisible())return;
 graphChapterPreviewCooldownUntil=Date.now()+__dmImports["00-core"].UI_INTERACTION.chapterPreviewCooldownMs;
 let plan;
 try{plan=graphPlanChapterFromSelection()}catch(err){graphChapterPreviewClear();(0,__dmImports["10-validation-storage"].toast)('Nie można wydzielić rozdziału: '+err.message);return}
 graphChapterPreviewClear();
 __dmImports["06-core-state"].state.graphChapters=plan.planned;
 __dmImports["06-core-state"].state.graphChapterAssignments=plan.result;
 __dmImports["06-core-state"].state.graphChapterGapPlacement=plan.gapPlacement;
 graphSelectedGap=null;graphSelectedChapterId=plan.newChapter.id;
 graphQueueMotion('move');graphPinViewport(__dmImports["10-validation-storage"].boardSelection[0]);(0,__dmImports["50-ui-render"].render)();
 const extra=plan.members.filter(id=>!__dmImports["10-validation-storage"].boardSelection.includes(id)).length;
 if(extra>0)(0,__dmImports["10-validation-storage"].toast)('Utworzono rozdział. Przeniesiono też '+extra+' chronologicznie zależnych wydarzeń.','operations');
}
function graphChapterInfo(graph=graphNetwork()){
 // Każda grupa równości musi być nierozdzielna między poziomymi pasami czasu.
 const groups=new Map(graph.groups.map(g=>[g,[]]));
 for(const id of graph.items)groups.get(graph.find(id)).push(id);
 const out=new Map(graph.groups.map(g=>[g,[]]));
 const back=new Map(graph.groups.map(g=>[g,[]]));
 for(const [u,v] of graph.arcs){out.get(u).push(v);back.get(v).push(u)}
 return {groups,out,back};
}
function graphChapterReconcile(proposed,graph,preferred=null,chapters=__dmImports["06-core-state"].state.graphChapters){
 if(!graphHasChapters())return {...proposed};
 const ids=new Set(graph.items),assign={};
 const validIds=new Set(chapters.map(c=>c.id));
 for(const [id,cid] of Object.entries(proposed))if(ids.has(id)&&validIds.has(cid))assign[id]=cid;
 graph=graph.sequenceTopology||graph;
 const {groups,out,back}=graphChapterInfo(graph);
 const expand=id=>{
  const seeds=new Set([...groups.keys()].filter(g=>groups.get(g).some(e=>assign[e]===id)));
  if(!seeds.size)return;
  const down=new Set(seeds),up=new Set(seeds);
  for(const g of graph.topo)if(down.has(g))for(const v of out.get(g))down.add(v);
  for(const g of graph.topo.slice().reverse())if(up.has(g))for(const u of back.get(g))up.add(u);
  for(const g of groups.keys()){
   const members=groups.get(g);
   if(!down.has(g)||!up.has(g))continue;
   for(const eventId of members){
    const previous=assign[eventId];
    if(previous&&previous!==id&&id!==preferred)throw Error('Przypisanie tworzyłoby lukę chronologiczną w innym rozdziale');
    assign[eventId]=id;
   }
  }
 };
 // Pierwszeństwo ma właśnie wykonywane przeniesienie. Wymuszone elementy
 // mogą przejść z poprzedniego rozdziału razem z dwoma wybranymi końcami.
 if(preferred)expand(preferred);
 for(const ch of chapters)if(ch.id!==preferred)expand(ch.id);
 // Zabezpieczenie dla równości także przy pojedynczym przypisanym wydarzeniu.
 for(const members of groups.values()){
  const assigned=[...new Set(members.map(id=>assign[id]).filter(Boolean))];
  if(assigned.length>1)throw Error('Wydarzenia równoczesne nie mogą trafić do różnych rozdziałów');
  if(assigned.length)for(const id of members)assign[id]=assigned[0];
 }
 // Związek przyczynowy z rozdziału późniejszego do wcześniejszego jest zakazany.
 const chapterRank=new Map(chapters.map((c,i)=>[c.id,i]));
 const reachableRank=new Map();
 for(const g of graph.topo){
  let rank=reachableRank.get(g)??-1;
  for(const id of groups.get(g))if(assign[id]){
   const current=chapterRank.get(assign[id]);
   if(rank>current)throw Error('Ten ruch narusza chronologiczną kolejność rozdziałów');
   rank=Math.max(rank,current);
  }
  for(const v of out.get(g))reachableRank.set(v,Math.max(reachableRank.get(v)??-1,rank));
 }
 return assign;
}
function graphChapterZones(graph,assignments=graphChapterMembership(),hints=__dmImports["06-core-state"].state.graphChapterGapPlacement||{}){
 const zone=new Map();if(!graphHasChapters())return zone;
 graph=graph.sequenceTopology||graph;
 const {groups,out,back}=graphChapterInfo(graph),fixed=new Map(),min=new Map(),max=new Map();
 const lastZone=dmZone.last(__dmImports["06-core-state"].state.graphChapters.length);
 for(const [g,members] of groups){
  const positions=[...new Set(members.map(id=>assignments[id]).filter(Boolean))];
  const index=positions.length?__dmImports["06-core-state"].state.graphChapters.findIndex(c=>c.id===positions[0]):-1;
  if(index>=0)fixed.set(g,dmZone.chapter(index));
  min.set(g,index>=0?dmZone.chapter(index):0);
  max.set(g,index>=0?dmZone.chapter(index):lastZone);
 }
 for(const g of graph.topo)for(const next of out.get(g)){
  // Nie wypychaj nieprzypisanego wydarzenia poza rozdział tylko dlatego,
  // że jego poprzednik ma stałe przypisanie. Oba mogą należeć do tej samej
  // strefy czasu; rozdzielające przesunięcie jest uzasadnione dopiero wtedy,
  // gdy OBA końce mają różne, jawnie przypisane rozdziały.
  const extra=fixed.has(g)&&fixed.has(next)&&fixed.get(g)!==fixed.get(next)?1:0;
  min.set(next,Math.max(min.get(next),min.get(g)+extra));
 }
 for(const g of graph.topo.slice().reverse())for(const prev of back.get(g)){
  const extra=fixed.has(g)&&fixed.has(prev)&&fixed.get(g)!==fixed.get(prev)?1:0;
  max.set(prev,Math.min(max.get(prev),max.get(g)-extra));
 }
 const positions=new Map(__dmImports["06-core-state"].state.graphChapters.map((ch,i)=>[ch.id,i]));
 for(const [g,members] of groups){
  let preferred=Math.min(2,lastZone);
  for(const id of members){
   const hint=hints[id];if(!hint)continue;
   if(hint.after&&positions.has(hint.after))preferred=dmZone.gap(positions.get(hint.after)+1);
   else if(hint.before&&positions.has(hint.before))preferred=dmZone.gap(positions.get(hint.before));
   else if(hint.after===null)preferred=0;
   break;
  }
  const z=fixed.has(g)?fixed.get(g):Math.max(min.get(g),Math.min(preferred,max.get(g)));
  for(const id of members)zone.set(id,z);
 }
 return zone;
}
/* Próbna transakcja nie dotyka zapisu, historii ani rysowania.
   Użytkownik zatwierdza usunięcie wskazanych relacji dopiero po udanej walidacji. */
let graphPendingConflict=null;
/* Ruch kafelka nie może automatycznie przenosić innych kafelków ani
   zmieniać granic rozdziału. Poza rozdziałem miejsce określa KONKRETNA
   przerwa wybrana podczas upuszczania, a nie domyślna pozycja grafu. */
function graphChapterMovePlan(ids,target,relations,zone=null){
 const network=graphNetwork(relations),current=graphChapterMembership(),draft={...current};
 const selection=new Set(ids.flatMap(id=>graphSequenceMembers(id,relations)).filter(id=>network.items.includes(id)));
 if(!selection.size)throw Error('Nie znaleziono wydarzenia do przeniesienia');
 const grouped=graphChapterInfo(network).groups;
 // Równość chronologiczna nie upoważnia do cichego przesuwania partnerów.
 for(const id of selection)for(const peer of grouped.get(network.find(id))||[]){
  if(!selection.has(peer)&&(current[peer]||null)!==(target||null))
   throw Error('Kafelek jest równoczesny z innym wydarzeniem. Zaznacz i przenieś oba albo usuń relację równoczesności.');
 }
 for(const id of selection){if(target)draft[id]=target;else delete draft[id]}
 const result=graphChapterReconcile(draft,network,target);
 for(const id of selection)if((result[id]||null)!==(target||null))
  throw Error('Nie można przenieść kafelka bez naruszenia chronologii rozdziałów');
 // Kontrolujemy WSZYSTKIE pozostałe kafelki, także dotąd nieprzypisane.
 for(const id of network.items)if(!selection.has(id)&&(result[id]||null)!==(current[id]||null))
  throw Error('Ruch wymagałby przeniesienia innych wydarzeń. Zaznacz je jawnie albo zmień relacje.');
 const hints={...(__dmImports["06-core-state"].state.graphChapterGapPlacement||{})};
 if(Number.isInteger(zone)){
  if(zone<0||zone>dmZone.last(__dmImports["06-core-state"].state.graphChapters.length)||(dmZone.isChapter(zone)?graphChapterTarget(zone)!==target:target!==null))
   throw Error('Niepoprawna docelowa strefa grafu');
  if(zone%2===0){
   const index=zone/2;
   const hint={after:__dmImports["06-core-state"].state.graphChapters[index-1]?.id||null,before:__dmImports["06-core-state"].state.graphChapters[index]?.id||null};
   for(const id of selection)hints[id]={...hint};
  }else for(const id of selection)delete hints[id];
 }
 const zones=graphChapterZones(network,result,hints);
 if(Number.isInteger(zone))for(const id of selection)if(zones.get(id)!==zone)
  throw Error('Chronologia nie pozwala umieścić kafelka w wybranym rozdziale lub przerwie');
 for(const [,,source,dest] of network.arcs){
  if(zones.has(source)&&zones.has(dest)&&zones.get(source)>zones.get(dest))
   throw Error('Relacja chronologiczna przecina granicę rozdziałów wstecz');
 }
 return {assignments:result,gapPlacement:hints};
}
function graphConflictChapterAttempt(ids,target,relations,zone=null){
 return graphChapterMovePlan(ids,target,relations,zone).assignments;
}
// Single insertion-order calculation for the conflict probe, single tile and sequence.
function graphMoveOrders(ids,sourceTrack,targetTrack,beforeId){
 const moving=new Set(ids),from=graphOrder(sourceTrack).filter(id=>!moving.has(id));
 const to=targetTrack===sourceTrack?from:graphOrder(targetTrack).filter(id=>!moving.has(id));
 const at=beforeId?to.indexOf(beforeId):-1;
 to.splice(at<0?to.length:at,0,...ids);
 return {from,to};
}
function graphConflictOrderAttempt(plan,relations){
 const source=(0,__dmImports["50-ui-render"].locateEvent)(plan.id),target=(0,__dmImports["10-validation-storage"].getTrack)(plan.trackId);
 if(!source||!target)throw Error('Nie znaleziono wydarzenia lub wątku');
 const previous=__dmImports["06-core-state"].state.graphTrackOrders;
 const copy=structuredClone(previous||{});
 const {from,to}=graphMoveOrders([plan.id],source.t.id,plan.trackId,plan.beforeId);
 __dmImports["06-core-state"].state.graphTrackOrders=copy;
 copy[plan.trackId]=to;
 if(plan.trackId!==source.t.id)copy[source.t.id]=from;
 let inserted=null;
 try{
  if(plan.trackId!==source.t.id){
   source.r.cells[source.t.id].splice(source.idx,1);
   inserted=(0,__dmImports["00-core"].row)();source.c.rows.push(inserted);(0,__dmImports["10-validation-storage"].cell)(inserted,plan.trackId).push(plan.id);
  }
  const network=graphNetwork(relations);
  if(graphHasChapters()){
   const result=graphChapterReconcile(graphChapterMembership(),network);
   for(const [id,ch] of Object.entries(graphChapterMembership()))if(result[id]!==ch)throw Error('Zmiana kolejności narusza przypisania do rozdziałów');
  }
  return true;
 }finally{
  if(inserted){source.c.rows.splice(source.c.rows.indexOf(inserted),1);source.r.cells[source.t.id].splice(source.idx,0,plan.id)}
  __dmImports["06-core-state"].state.graphTrackOrders=previous;
 }
}
function graphConflictTry(plan,removed=[]){
 try{
  const excluded=new Set(removed),relations=graphRelationList().filter((r,i)=>!excluded.has(i));
  if(plan.kind==='chapter')graphConflictChapterAttempt(plan.ids,plan.target,relations,plan.zone);
  else graphConflictOrderAttempt(plan,relations);
  return {ok:true,error:''};
 }catch(err){return {ok:false,error:err.message||'Występuje sprzeczność chronologiczna'}}
}
function graphConflictCandidates(plan){
 const links=graphRelationList();
 if(!links.length)return [];
 // Jeśli nawet usunięcie wszystkich relacji ręcznych nie umożliwia
 // ruchu, źródłem konfliktu jest stała kolejność wątków/rozdziałów.
 // Nie proponuj wtedy usuwania przypadkowych, niepowiązanych relacji.
 if(!graphConflictTry(plan,links.map((r,i)=>r.type==='sequence'?-1:i).filter(i=>i>=0)).ok)return [];
 const single=[];
 for(let i=0;i<links.length;i++)if(links[i].type!=='sequence'&&graphConflictTry(plan,[i]).ok)single.push(i);
 if(single.length)return single; // Tylko relacje, których usunięcie samo rozwiązuje sprzeczność.
 // Jeżeli konflikt obejmuje kilka relacji, ogranicz propozycje do składowej
 // zawierającej poruszane wydarzenia, a nie do wszystkich połączeń projektu.
 const selected=new Set(plan.ids||[plan.id]);
 const adjacency=new Map();
 function edge(a,b){if(!adjacency.has(a))adjacency.set(a,new Set());adjacency.get(a).add(b)}
 for(const t of __dmImports["06-core-state"].state.tracks){const order=graphOrder(t.id);for(let i=1;i<order.length;i++){edge(order[i-1],order[i]);edge(order[i],order[i-1])}}
 for(const r of links){edge(r.from,r.to);edge(r.to,r.from)}
 const visited=new Set(selected),queue=[...selected];
 for(let i=0;i<queue.length&&i<5000;i++)for(const id of adjacency.get(queue[i])||[])if(!visited.has(id)){visited.add(id);queue.push(id)}
 const eligible=links.map((r,i)=>({r,i})).filter(x=>x.r.type!=='sequence'&&visited.has(x.r.from)&&visited.has(x.r.to));
 eligible.sort((a,b)=>{
  const weight=x=>(selected.has(x.r.from)||selected.has(x.r.to)?0:1);
  return weight(a)-weight(b);
 });
 const indices=eligible.map(x=>x.i);
 // Nie pokazuj kilkunastu niezwiązanych połączeń, jeśli dwa konkretne
 // wystarczą do usunięcia sprzeczności. Szukamy najmniejszej poprawki:
 // najpierw pary, potem trójki. Budżet czasu zapobiega zawieszaniu
 // dużych projektów podczas przeciągania.
 const started=performance.now();
 const budget=75;
 const pairs=indices.slice(0,26);
 for(let a=0;a<pairs.length;a++)for(let b=a+1;b<pairs.length;b++){
  if(performance.now()-started>budget)break;
  if(graphConflictTry(plan,[pairs[a],pairs[b]]).ok)return [pairs[a],pairs[b]];
 }
 const triples=indices.slice(0,15);
 for(let a=0;a<triples.length;a++)for(let b=a+1;b<triples.length;b++)for(let c=b+1;c<triples.length;c++){
  if(performance.now()-started>budget)break;
  if(graphConflictTry(plan,[triples[a],triples[b],triples[c]]).ok)return [triples[a],triples[b],triples[c]];
 }
 return indices.slice(0,18);
}
function graphConflictMark(){
 __dmImports["00-core"].root.querySelectorAll('.graph-conflict-node').forEach(node=>node.classList.remove('graph-conflict-node'));
 if(!graphPendingConflict)return;
 const ids=new Set(graphPendingConflict.ids||[graphPendingConflict.id]);
 for(const i of graphPendingConflict.candidates){const r=graphRelationList()[i];if(r){ids.add(r.from);ids.add(r.to)}}
 for(const node of __dmImports["00-core"].root.querySelectorAll('.graph-node[data-graph-event]'))if(ids.has(node.dataset.graphEvent))node.classList.add('graph-conflict-node');
}
function graphConflictDialogStatus(){
 const pending=graphPendingConflict,dialog=__dmImports["00-core"].root.querySelector('.graph-conflict-dialog');
 if(!pending||!dialog)return;
 const picked=[...dialog.querySelectorAll('.graph-conflict-choice input:checked')].map(x=>Number(x.value));
 const verdict=graphConflictTry(pending,picked);
 const status=dialog.querySelector('.graph-conflict-status'),submit=dialog.querySelector('.graph-conflict-confirm');
 if(status){status.classList.toggle('is-valid',verdict.ok);status.textContent=verdict.ok
  ?`Po usunięciu ${picked.length} ${picked.length===1?'relacji':'relacji'} ruch będzie chronologicznie poprawny.`
  :picked.length?'Nadal sprzeczne: '+verdict.error:'Zaznacz relację do usunięcia albo cofnij ruch.'}
 if(submit)submit.disabled=!picked.length||!verdict.ok;
}
function graphConflictCancel(){
 graphPendingConflict=null;
 __dmImports["00-core"].root.querySelector('.graph-conflict-overlay')?.remove();
 __dmImports["00-core"].root.querySelectorAll('.graph-conflict-node').forEach(node=>node.classList.remove('graph-conflict-node'));
}
function graphConflictStart(plan,error){
 if(graphPendingConflict)return false;
 const candidates=graphConflictCandidates(plan);
 if(!candidates.length){(0,__dmImports["10-validation-storage"].toast)('Nie można wykonać ruchu: '+(error||'sprzeczna chronologia')+'. Sprawdź kolejność wątków i granice rozdziałów.');return false}
 (0,__dmImports["50-ui-render"].interactionSuspendGestures)();
 graphPendingConflict={...plan,candidates};
 const destination=plan.kind==='chapter'?(__dmImports["06-core-state"].state.graphChapters||[]).find(ch=>ch.id===plan.target):null;
 const title=plan.kind==='chapter'?'Przeniesienie do rozdziału „'+(destination?.name||'przestrzeń poza rozdziałami')+'”':'Zmiana kolejności wydarzeń';
 const touched=(plan.ids||[plan.id]).map(id=>__dmImports["06-core-state"].state.events[id]?.text||id).join(', ');
 const rels=graphRelationList();
 const overlay=document.createElement('div');overlay.className='graph-conflict-overlay';
 overlay.innerHTML=`<section class="graph-conflict-dialog" role="alertdialog" aria-modal="true" aria-labelledby="graph-conflict-title" aria-describedby="graph-conflict-description"><h2 id="graph-conflict-title">Sprzeczność chronologiczna</h2><p id="graph-conflict-description">${(0,__dmImports["00-core"].esc)(title)} narusza istniejące połączenia. Ruch nie został jeszcze zapisany.</p><p class="graph-conflict-target">${(0,__dmImports["00-core"].esc)(touched.slice(0,250))}</p><p>Wybierz relacje do usunięcia. Pozostałe połączenia i chronologia muszą nadal być poprawne:</p><div class="graph-conflict-list">${candidates.map(i=>{const r=rels[i];return `<label class="graph-conflict-choice"><input type="checkbox" value="${i}"><span><strong>${(0,__dmImports["00-core"].esc)(r.from)}</strong> ${r.type==='equal'?'= (równocześnie)':'→ (przed)'} <strong>${(0,__dmImports["00-core"].esc)(r.to)}</strong></span></label>`}).join('')}</div><p class="graph-conflict-status" role="status" aria-live="polite"></p><div class="graph-conflict-actions"><button type="button" data-graph-conflict="cancel">Cofnij ruch</button><button type="button" class="graph-conflict-confirm" data-graph-conflict="apply" disabled>Usuń relacje i zatwierdź</button></div></section>`;
 __dmImports["00-core"].root.appendChild(overlay);graphConflictMark();graphConflictDialogStatus();
 overlay.querySelector('[data-graph-conflict="cancel"]')?.focus();
 return true;
}
function graphConflictApply(){
 const pending=graphPendingConflict,dialog=__dmImports["00-core"].root.querySelector('.graph-conflict-dialog');
 if(!pending||!dialog)return;
 const indices=[...dialog.querySelectorAll('.graph-conflict-choice input:checked')].map(x=>Number(x.value));
 if(!indices.length||!graphConflictTry(pending,indices).ok){graphConflictDialogStatus();return}
 const old=__dmImports["06-core-state"].state.graphRelations;
 const excluded=new Set(indices);__dmImports["06-core-state"].state.graphRelations=graphRelationList().filter((r,i)=>!excluded.has(i));
 graphConflictCancel();
 try{
  let applied=false;
  if(pending.kind==='chapter')applied=graphChapterMove(pending.ids,pending.target,pending.clientY,true,pending.zone,pending.anchorId,pending.point);
  else applied=graphMove(pending.id,pending.trackId,pending.beforeId,pending.clientY,true,pending.point);
  if(!applied){__dmImports["06-core-state"].state.graphRelations=old;(0,__dmImports["50-ui-render"].render)();(0,__dmImports["10-validation-storage"].toast)('Ruch nie został zatwierdzony. Zachowano wszystkie relacje.','operations');return}
  // render() wykonany przez ruch zapisuje relacje i przypisania jako jeden stan.
  (0,__dmImports["10-validation-storage"].toast)('Usunięto '+indices.length+' '+(indices.length===1?'relację':'relacji')+' i zatwierdzono ruch.','operations');
 }catch(err){__dmImports["06-core-state"].state.graphRelations=old;(0,__dmImports["50-ui-render"].render)();(0,__dmImports["10-validation-storage"].toast)('Nie udało się zatwierdzić ruchu: '+err.message)}
}
__dmImports["00-core"].root.addEventListener('change',e=>{if(e.target.matches('.graph-conflict-choice input'))graphConflictDialogStatus()});
__dmImports["00-core"].root.addEventListener('click',e=>{
 const action=e.target.closest('[data-graph-conflict]')?.dataset.graphConflict;
 if(!action){if(e.target.classList?.contains('graph-conflict-overlay')){e.preventDefault();e.stopImmediatePropagation();graphConflictCancel()}return;}
 e.preventDefault();e.stopImmediatePropagation();
 if(action==='cancel')graphConflictCancel();
 else if(action==='apply')graphConflictApply();
},true);
document.addEventListener('keydown',e=>{
 if(!graphPendingConflict)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();graphConflictCancel();return}
 if(e.key==='Tab'){
  const buttons=[...__dmImports["00-core"].root.querySelectorAll('.graph-conflict-dialog input,.graph-conflict-dialog button')].filter(el=>!el.disabled);
  const at=buttons.indexOf(document.activeElement);
  if((e.shiftKey&&at===0)||(!e.shiftKey&&at===buttons.length-1)){e.preventDefault();(e.shiftKey?buttons.at(-1):buttons[0])?.focus()}
  return;
 }
 // Nie pozwalamy edytować danych przez skróty, gdy ruch jest nierozstrzygnięty.
 if((e.ctrlKey||e.metaKey)&&!['Tab'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}
},true);
function graphChapterMove(eventIds,target,clientY=null,repairConfirmed=false,zone=null,anchorId=null,point='center'){
 if(!graphHasChapters())return false;
 const graph=graphNetwork(),ids=[...new Set(eventIds.flatMap(id=>graphSequenceMembers(id)))].filter(id=>graph.items.includes(id));
 if(!ids.length)return false;
 const plan={kind:'chapter',ids,target,clientY,zone,anchorId:ids.includes(anchorId)?anchorId:ids[0],point};
 const verdict=graphConflictTry(plan);
 if(!verdict.ok){
  if(!repairConfirmed)graphConflictStart(plan,verdict.error);
  else (0,__dmImports["10-validation-storage"].toast)(verdict.error);
  return false;
 }
 const next=graphChapterMovePlan(ids,target,graphPairs(),zone);
 const assignmentsChanged=JSON.stringify(next.assignments)!==JSON.stringify(graphChapterMembership());
 const hintsChanged=JSON.stringify(next.gapPlacement)!==JSON.stringify(__dmImports["06-core-state"].state.graphChapterGapPlacement||{});
 if(!assignmentsChanged&&!hintsChanged){if(repairConfirmed)(0,__dmImports["50-ui-render"].render)();return true}
 graphQueueMotion('move');graphPinViewport(plan.anchorId,clientY,1,point);
 __dmImports["06-core-state"].state.graphChapterAssignments=next.assignments;
 __dmImports["06-core-state"].state.graphChapterGapPlacement=next.gapPlacement;
 (0,__dmImports["50-ui-render"].render)();
 return true;
}
function graphChapterBandAt(board,clientY){
 const y=dmScrollAnchorOffset(0,clientY,board.getBoundingClientRect().top,board.currentCSSZoom||1);
 for(const band of board.querySelectorAll('.graph-chapter-band')){
  const top=band.offsetTop,bottom=top+band.offsetHeight;
  if(y>=top&&y<bottom)return {zone:Number(band.dataset.graphZone),y,top,bottom};
 }
 return null;
}
function graphChapterZoneAt(board,clientY){
 return graphChapterBandAt(board,clientY)?.zone??null;
}
/* Podczas przeciągania trafienie tuż przy granicy rozdziału zaliczamy
   do sąsiedniej, bardzo wąskiej przerwy. Nie zmienia to geometrii planszy. */
function graphChapterDropZoneAt(board,clientY){
 const hit=graphChapterBandAt(board,clientY);
 if(!hit||!dmZone.isChapter(hit.zone))return hit?.zone??null;
 const {zone,y,top,bottom}=hit,snap=dmCssLength('--dm-graph-drop-zone-snap',board);
 if(snap>0&&y-top<snap)return zone-1;
 if(snap>0&&bottom-y<=snap)return zone+1;
 return zone;
}
function graphChapterTarget(zone){return Number.isInteger(zone)&&dmZone.isChapter(zone)?__dmImports["06-core-state"].state.graphChapters[dmZone.chapterIndex(zone)]?.id||null:null}
function graphToggleChapters(){
 __dmImports["06-core-state"].state.graphChaptersVisible=__dmImports["06-core-state"].state.graphChaptersVisible===false?true:false;
 (0,__dmImports["50-ui-render"].render)();
}
function graphChaptersVisible(){return graphHasChapters()&&__dmImports["06-core-state"].state.graphChaptersVisible!==false}

function graphIsSequenceLink(a,b,rels=graphRelationList()){return rels.some(r=>r.type==='sequence'&&r.from===a&&r.to===b)}
function graphSequencePrevious(id,rels=graphRelationList()){return rels.find(r=>r.type==='sequence'&&r.to===id)?.from||null}
function graphSequenceNext(id,rels=graphRelationList()){return rels.find(r=>r.type==='sequence'&&r.from===id)?.to||null}
function graphSequenceMembers(id,rels=graphRelationList()){
 const next=new Map(),prev=new Map();for(const r of rels)if(r.type==='sequence'){next.set(r.from,r.to);prev.set(r.to,r.from)}
 const seen=new Set([id]);let start=id;while(prev.has(start)&&!seen.has(prev.get(start))){start=prev.get(start);seen.add(start)}
 const members=[],visited=new Set();for(let cur=start;cur&&!visited.has(cur);cur=next.get(cur)){members.push(cur);visited.add(cur)}return members;
}
function graphSequenceLinkError(a,b){
 const first=(0,__dmImports["50-ui-render"].locateEvent)(a),second=(0,__dmImports["50-ui-render"].locateEvent)(b);if(!first||!second||first.t.id!==second.t.id)return 'Sekwencja może obejmować tylko jeden wątek';
 const order=graphOrder(first.t.id);if(Math.abs(order.indexOf(a)-order.indexOf(b))!==1)return 'Zaznacz dwa bezpośrednio sąsiadujące kafelki';
 if(graphHasChapters()){const zones=graphChapterZones(graphNetwork());if(zones.get(a)!==zones.get(b))return 'Sekwencja nie może przecinać granicy rozdziału lub przerwy'}
 return '';
}
function graphSequenceInsert(id,side){
 const loc=(0,__dmImports["50-ui-render"].locateEvent)(id);if(!loc)return false;
 const order=graphOrder(loc.t.id),before=side==='above'?id:order[order.indexOf(id)+1]||null;
 const node=__dmImports["00-core"].root.querySelector(`[data-graph-event="${CSS.escape(id)}"]`),rect=node?.getBoundingClientRect();
 return graphAdd(loc.t.id,before,rect?(side==='above'?rect.top:rect.bottom):null,{id,side});
}
function graphSequenceReorder(id,dir){
 const members=graphSequenceMembers(id),i=members.indexOf(id),j=i+dir,loc=(0,__dmImports["50-ui-render"].locateEvent)(id);if(!loc||j<0||j>=members.length)return false;
 const oldOrders=__dmImports["06-core-state"].state.graphTrackOrders,oldRelations=__dmImports["06-core-state"].state.graphRelations,order=graphOrder(loc.t.id).slice(),first=order.indexOf(members[0]),moved=members.slice();
 [moved[i],moved[j]]=[moved[j],moved[i]];order.splice(first,members.length,...moved);
 __dmImports["06-core-state"].state.graphTrackOrders={...oldOrders,[loc.t.id]:order};const set=new Set(members);__dmImports["06-core-state"].state.graphRelations=graphRelationList().filter(r=>r.type!=='sequence'||!set.has(r.from));
 for(let k=1;k<moved.length;k++)__dmImports["06-core-state"].state.graphRelations.push({from:moved[k-1],to:moved[k],type:'sequence'});
 try{graphNetwork();(0,__dmImports["05-validation"].checkProjectData)((0,__dmImports["09-storage-state"].projectSnapshot)())}catch(err){__dmImports["06-core-state"].state.graphTrackOrders=oldOrders;__dmImports["06-core-state"].state.graphRelations=oldRelations;(0,__dmImports["10-validation-storage"].toast)(err.message);return false}
 graphQueueMotion('move');graphPinViewport(id);(0,__dmImports["50-ui-render"].render)();return true;
}
function graphMoveSequence(id,trackId,beforeId=null,clientY=null,zone=null,point='center'){
 const ids=graphSequenceMembers(id),set=new Set(ids),source=(0,__dmImports["50-ui-render"].locateEvent)(id),target=(0,__dmImports["10-validation-storage"].getTrack)(trackId);if(!source||!target||ids.length<2)return false;
 if(beforeId&&set.has(beforeId))return false;
 if(beforeId&&graphSequencePrevious(beforeId)){(0,__dmImports["10-validation-storage"].toast)('Nie można rozdzielić innej sekwencji przez przeciąganie');return false}
 const oldOrders=__dmImports["06-core-state"].state.graphTrackOrders,oldChapters=__dmImports["06-core-state"].state.chapters,oldAssignments=__dmImports["06-core-state"].state.graphChapterAssignments,oldHints=__dmImports["06-core-state"].state.graphChapterGapPlacement;
 const {from:sourceOrder,to:targetOrder}=graphMoveOrders(ids,source.t.id,trackId,beforeId);
 const draft={...oldOrders,[source.t.id]:sourceOrder,[trackId]:targetOrder};
 const previousZone=graphChapterZones(graphNetwork()).get(id);
 if(trackId===source.t.id&&JSON.stringify(targetOrder)===JSON.stringify(graphOrder(trackId))&&(zone===null||zone===previousZone))return true;
 __dmImports["06-core-state"].state.graphTrackOrders=draft;
 try{
  if(trackId!==source.t.id){__dmImports["06-core-state"].state.chapters=structuredClone(oldChapters);for(const ch of __dmImports["06-core-state"].state.chapters)for(const r of ch.rows)for(const [tid,arr] of Object.entries(r.cells))r.cells[tid]=arr.filter(x=>!set.has(x));const dest=__dmImports["06-core-state"].state.chapters[0],r=(0,__dmImports["00-core"].row)();dest.rows.push(r);(0,__dmImports["10-validation-storage"].cell)(r,trackId).push(...ids);for(const ch of __dmImports["06-core-state"].state.chapters)(0,__dmImports["50-ui-render"].compactEmpty)(ch)}
  const graph=graphNetwork();
  if(graphHasChapters()){
   const chosen=zone===null?previousZone:zone;
   if(Number.isInteger(chosen)){
    const result=graphChapterMovePlan(ids,graphChapterTarget(chosen),graphPairs(),chosen);__dmImports["06-core-state"].state.graphChapterAssignments=result.assignments;__dmImports["06-core-state"].state.graphChapterGapPlacement=result.gapPlacement;
   }else __dmImports["06-core-state"].state.graphChapterAssignments=graphChapterReconcile(graphChapterMembership(),graph);
  }
  (0,__dmImports["05-validation"].checkProjectData)((0,__dmImports["09-storage-state"].projectSnapshot)());
 }catch(err){__dmImports["06-core-state"].state.graphTrackOrders=oldOrders;__dmImports["06-core-state"].state.chapters=oldChapters;__dmImports["06-core-state"].state.graphChapterAssignments=oldAssignments;__dmImports["06-core-state"].state.graphChapterGapPlacement=oldHints;(0,__dmImports["10-validation-storage"].toast)(err.message);return false}
 graphQueueMotion('move');graphPinViewport(id,clientY,1,point);(0,__dmImports["50-ui-render"].render)();return true;
}
function graphRelationSamePair(r,a,b){return (r.from===a&&r.to===b)||(r.from===b&&r.to===a)}
function addGraphRelation(first,second,type){
 if(first===second){(0,__dmImports["10-validation-storage"].toast)('Wskaż dwa różne kafelki','hints');return false}
 const a=(0,__dmImports["50-ui-render"].locateEvent)(first),b=(0,__dmImports["50-ui-render"].locateEvent)(second);
 if(!a||!b){(0,__dmImports["10-validation-storage"].toast)('Nie znaleziono wydarzenia');return false}
 const relations=graphRelationList(),current=relations.filter(r=>graphRelationSamePair(r,first,second));
 if(type==='remove'){
  if(!current.length){(0,__dmImports["10-validation-storage"].toast)('Te kafelki nie mają bezpośredniego połączenia','hints');return false}
  graphQueueMotion('unlink');__dmImports["06-core-state"].state.graphRelations=relations.filter(r=>!graphRelationSamePair(r,first,second));(0,__dmImports["50-ui-render"].render)();return true;
 }
 if(type==='after'){[first,second]=[second,first];type='before'}
 if(!['equal','before','sequence'].includes(type))return false;
 if(type==='sequence'){const error=graphSequenceLinkError(first,second);if(error){(0,__dmImports["10-validation-storage"].toast)(error);return false}if(graphOrder(a.t.id).indexOf(first)>graphOrder(a.t.id).indexOf(second))[first,second]=[second,first]}
 else if(a.t.id===b.t.id){(0,__dmImports["10-validation-storage"].toast)(type==='equal'?'Wydarzeń tego samego wątku nie można wyrównać':'Kolejność wydarzeń w jednym wątku jest już ustalona');return false}
 const same=current.length===1&&current[0].type===type&&(type==='equal'||(current[0].from===first&&current[0].to===second));
 if(same){(0,__dmImports["10-validation-storage"].toast)('Ta relacja już obowiązuje','hints');return false}
 const proposed=[...relations.filter(r=>!graphRelationSamePair(r,first,second)),{from:first,to:second,type}];
 let chapterAssignments=null;try{const net=graphNetwork(proposed);if(graphHasChapters())chapterAssignments=graphChapterReconcile(graphChapterMembership(),net)}catch(err){(0,__dmImports["10-validation-storage"].toast)(err.message);return false}
 graphQueueMotion('link');__dmImports["06-core-state"].state.graphRelations=proposed;if(chapterAssignments)__dmImports["06-core-state"].state.graphChapterAssignments=chapterAssignments;(0,__dmImports["50-ui-render"].render)();return true;
}
let graphLinkPicking=false;
let graphLinkChooser=null;
function graphChoiceCurrent(){
 if(__dmImports["10-validation-storage"].boardSelection.length!==2)return null;
 const [first,second]=__dmImports["10-validation-storage"].boardSelection;
 const r=graphRelationList().find(r=>graphRelationSamePair(r,first,second));
 if(!r)return null;
 return r.type==='sequence'?'sequence':r.type==='equal'?'equal':r.from===first?'earlier':'later';
}
function graphSyncChoice(){
 if(!isGraphMode())return;
 __dmImports["10-validation-storage"].boardSelection=__dmImports["10-validation-storage"].boardSelection.filter(id=>!!__dmImports["06-core-state"].state.events[id]);
 const showNumbers=__dmImports["10-validation-storage"].boardSelection.length===2;
 __dmImports["00-core"].root.querySelectorAll('.graph-node').forEach(node=>{
  const index=__dmImports["10-validation-storage"].boardSelection.indexOf(node.dataset.graphEvent);
  node.classList.toggle('graph-choice-one',index===0);
  node.classList.toggle('graph-choice-two',index===1);
  node.classList.toggle('graph-choice-more',index>1);
  if(showNumbers&&index>=0)node.dataset.graphChoice=String(index+1);else delete node.dataset.graphChoice;
 });
 const tool=__dmImports["00-core"].root.querySelector('[data-action="graph-connect"]');
 if(tool){
  const active=graphLinkPicking||!!graphLinkChooser;
  tool.classList.toggle('graph-tool-active',active);
  tool.setAttribute('aria-pressed',String(active));
  tool.setAttribute('aria-label',active?'Zakończ dodawanie relacji':'Dodaj relacje');
  tool.dataset.tooltip=active?'Zakończ dodawanie relacji':'Dodaj relacje';
 }
 graphRailSyncSelection();
}
function graphCloseLinkChooser(){
 graphLinkChooser?.remove();graphLinkChooser=null;
}
function graphCancelLinking(){
 graphCloseLinkChooser();graphLinkPicking=false;(0,__dmImports["50-ui-render"].pick)(null);
}
function graphChooseEvent(id,ctrl=false,clientX=null,clientY=null){
 if(!__dmImports["06-core-state"].state.events[id])return;
 const view=__dmImports["50-ui-render"],{boardSelection}=__dmImports["10-validation-storage"];
 if(!graphLinkPicking){view.selectBoardEvent(id,ctrl);return;}
 if(!boardSelection.includes(id)&&boardSelection.length<2)boardSelection.push(id);
 if(boardSelection.length===2){
  graphLinkPicking=false;
  if(!graphOpenLinkChooser(clientX,clientY)){
   boardSelection.pop(); // wybór innego wątku bez ponawiania narzędzia
   graphLinkPicking=true;
  }
 }
 const last=boardSelection.at(-1);
 view.pick(last?'event':null,last,true,null);
}
function graphStartConnecting(x,y){
 // Przycisk jest przełącznikiem: ponowne kliknięcie anuluje również niedokończony wybór.
 if(graphLinkPicking||graphLinkChooser){graphCancelLinking();return}
 if(__dmImports["10-validation-storage"].boardSelection.length>2){(0,__dmImports["10-validation-storage"].toast)('Do połączenia wybierz najwyżej dwa kafelki','hints');return}
 if(__dmImports["10-validation-storage"].boardSelection.length===2){graphOpenLinkChooser(x,y);return}
 graphLinkPicking=true;graphSyncChoice();
}
function graphMiniature(kind){
 const w=dmCssLength('--dm-link-mini-width'),h=dmCssLength('--dm-link-mini-height'),nw=dmCssLength('--dm-link-mini-node-width'),nh=dmCssLength('--dm-link-mini-node-height'),inset=dmCssLength('--dm-link-mini-inset');
 const cx=w/2,cy=Math.floor((h-nh)/2),dy=Math.floor((h-nh-2*dmCssLength('--dm-space-standard'))/2);
 if(kind==='sequence'){
  const sw=nw+2*dmCssLength('--dm-border-width-strong'),sh=nh+dmCssLength('--dm-border-width-thin'),sx=cx-sw/2,sy=(h-2*sh)/2,baseline=sh/2+dmCssLength('--dm-space-tight'),r=dmCssLength('--dm-radius-control');
  return `<div class="graph-link-mini" aria-hidden="true"><svg class="dm-link-mini-sequence" viewBox="0 0 ${w} ${h}"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${r}" fill="currentColor" class="dm-link-mini-fill"/><rect x="${sx}" y="${sy+sh}" width="${sw}" height="${sh}" rx="${r}" fill="currentColor" class="dm-link-mini-fill"/><text x="${cx}" y="${sy+baseline}" text-anchor="middle" fill="currentColor">1</text><text x="${cx}" y="${sy+sh+baseline}" text-anchor="middle" fill="currentColor">2</text></svg></div>`;
 }
 const y1=cy+(kind==='earlier'?-dy:kind==='later'?dy:0),y2=cy+(kind==='earlier'?dy:kind==='later'?-dy:0);
 return `<div class="graph-link-mini" aria-hidden="true"><svg class="graph-link-mini-line" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="M${inset+nw} ${y1+nh/2} L${w-inset-nw} ${y2+nh/2}"/></svg><span class="graph-link-mini-node one" style="top:${y1}px;left:${inset/w*100}%;width:${nw/w*100}%">1</span><span class="graph-link-mini-node two" style="top:${y2}px;right:${inset/w*100}%;width:${nw/w*100}%">2</span></div>`;
}
function graphEventTitle(id){return (__dmImports["06-core-state"].state.events[id]?.text||id).trim()||id}

function graphSelectedEventId(){
 return __dmImports["06-core-state"].graphNavigatorRootId&&__dmImports["06-core-state"].state.events[__dmImports["06-core-state"].graphNavigatorRootId]?__dmImports["06-core-state"].graphNavigatorRootId:null;
}
function graphNavigatorEventMeta(id){
 const loc=(0,__dmImports["50-ui-render"].locateEvent)(id);
 const track=loc?.t||__dmImports["06-core-state"].state.tracks.find(t=>graphOrder(t.id).includes(id));
 return {id,title:graphEventTitle(id),trackName:track?.name||'Bez wątku'};
}
const NAVIGATOR_ROLES={earlier:'wcześniejsze',equal:'równorzędne',later:'późniejsze'};
function navigatorMiniTileMarkup(node,w,h){
 const esc=__dmImports["00-core"].esc,primary=node.role==='primary';
 const action=primary?'Wydarzenie główne - kliknij, aby wrócić':NAVIGATOR_ROLES[node.role]?'Przejdź do wydarzenia ('+NAVIGATOR_ROLES[node.role]+')':'Przejdź do wydarzenia';
 return `<button type="button" class="graph-nav-mini-node${primary?' is-primary':''}" data-graph-nav-go="${esc(node.id)}" style="left:${node.x-w/2}px;top:${node.y-h/2}px" aria-label="${action}: ${esc(node.title)}, ${esc(node.trackName)}" title="${esc(node.title)}"></button>`;
}
const NAVIGATOR_EMPTY='<div class="graph-nav-diagram graph-nav-empty-diagram" aria-hidden="true"><div class="graph-nav-placeholder"></div></div>';
function navigatorDiagramMarkup(id,canvas){
 if(!id)return NAVIGATOR_EMPTY;
 return dmWithCssSnapshot(()=>{
  const diagram=isGraphMode()?graphWithReadCache(()=>graphNavigatorLayout(id)):gridNavigatorLayout(id);
  if(!diagram)return NAVIGATOR_EMPTY;
  const {nodes,width,height,lines=''}=diagram,{nodeWidthPx:w,nodeHeightPx:h}=MINIMAP_LAYOUT;
  return `<div class="graph-nav-diagram" style="width:${width}px;min-width:${width}px;height:${height}px">${lines}${nodes.map(node=>navigatorMiniTileMarkup(node,w,h)).join('')}</div>`;
 },canvas);
}
function navigatorPaintViewed(){
 const {root}=__dmImports["00-core"],{graphNavigatorViewedId}=__dmImports["06-core-state"];
 for(const button of root.querySelectorAll('[data-graph-nav-go]')){
  const viewed=button.dataset.graphNavGo===graphNavigatorViewedId;
  button.classList.toggle('is-viewed',viewed);
  if(viewed)button.setAttribute('aria-current','true');
  else button.removeAttribute('aria-current');
 }
}
function graphNavigatorAdd(map,id,badge){
 if(!__dmImports["06-core-state"].state.events[id])return;
 let entry=map.get(id);
 if(!entry){entry={...graphNavigatorEventMeta(id),badges:[]};map.set(id,entry)}
 if(badge&&!entry.badges.includes(badge))entry.badges.push(badge);
}
function graphTrackNeighbors(id){
 const loc=(0,__dmImports["50-ui-render"].locateEvent)(id);if(!loc)return {prev:null,next:null};
 const order=graphOrder(loc.t.id),index=order.indexOf(id);
 return {prev:index>0?order[index-1]:null,next:index>=0&&index<order.length-1?order[index+1]:null};
}
function graphNavigatorGroups(id){
 const earlier=new Map(),equal=new Map(),later=new Map();
 const trackNeighbors=graphTrackNeighbors(id);
 if(trackNeighbors.prev)graphNavigatorAdd(earlier,trackNeighbors.prev,'wątek');
 if(trackNeighbors.next)graphNavigatorAdd(later,trackNeighbors.next,'wątek');
 const orderIndex=graphLocalOrderIndex();
 for(const relation of graphRelationList()){
  if(graphRedundantLocalBefore(relation,orderIndex))continue;
  if(relation.type==='equal'){
   if(relation.from===id)graphNavigatorAdd(equal,relation.to,'równo');
   else if(relation.to===id)graphNavigatorAdd(equal,relation.from,'równo');
  }else if(relation.type==='before'){
   if(relation.from===id)graphNavigatorAdd(later,relation.to,'relacja');
   else if(relation.to===id)graphNavigatorAdd(earlier,relation.from,'relacja');
  }
 }
 return {earlier:[...earlier.values()],equal:[...equal.values()],later:[...later.values()]};
}
// Pozycje w minigrafie muszą zachować kierunki głównej planszy, a jednocześnie
// zapewnić miejsce dla prostokątów o wymiarze z CSS. Normalizacja do jednego prostokąta
// 210 × 94 px bez minimalnych odstępów prowadziła do ich nakładania.
function graphNavigatorAxis(values,rectangleSize,minimumStep,padding,minimumExtent){
 const sorted=[...values].filter(Number.isFinite).sort((a,b)=>a-b);
 const groups=[];
 for(const value of sorted){
  const previous=groups.at(-1);
  if(previous&&Math.abs(value-previous.at(-1))<=MINIMAP_LAYOUT.alignedSourceTolerancePx)previous.push(value);
  else groups.push([value]);
 }
 const centers=groups.map(items=>items.reduce((a,b)=>a+b,0)/items.length);
 const count=centers.length;
 const minimalSpan=minimumStep*Math.max(0,count-1);
 const extent=Math.max(minimumExtent,2*padding+rectangleSize+minimalSpan);
 const slack=Math.max(0,extent-2*padding-rectangleSize-minimalSpan);
 const extraTotal=Math.min(slack,Math.min(MINIMAP_LAYOUT.maxExtraSpacingPx,Math.max(0,count-1)*MINIMAP_LAYOUT.extraSpacingPerGapPx));
 const rawSteps=centers.slice(1).map((value,i)=>Math.max(1,value-centers[i]));
 const rawSum=rawSteps.reduce((a,b)=>a+b,0);
 let cursor=padding+rectangleSize/2+(extent-2*padding-rectangleSize-minimalSpan-extraTotal)/2;
 const coordinates=[cursor];
 for(const gap of rawSteps){
  cursor+=minimumStep+(rawSum?extraTotal*gap/rawSum:0);
  coordinates.push(cursor);
 }
 return {extent,groups:centers.map((value,i)=>({source:value,position:coordinates[i]}))};
}
function graphNavigatorLayout(id){
 const groups=graphNavigatorGroups(id),NW=MINIMAP_LAYOUT.nodeWidthPx,NH=MINIMAP_LAYOUT.nodeHeightPx;
 const rootInfo=graphNavigatorEventMeta(id);
 const source=[{...rootInfo,role:'primary'}];
 for(const [role,items] of [['earlier',groups.earlier],['equal',groups.equal],['later',groups.later]]){
  for(const entry of items)source.push({...entry,role});
 }
 const uniqueNodes=[];
 const seen=new Set();
 for(const item of source)if(item&&!seen.has(item.id)){seen.add(item.id);uniqueNodes.push(item)}
 const board=__dmImports["00-core"].root.querySelector('.graph-project .graph-board');
 const active=new Map();
 for(const node of board?.querySelectorAll('.graph-node[data-graph-event]')||[]){
  active.set(node.dataset.graphEvent,{x:node.offsetLeft+node.offsetWidth/2,y:node.offsetTop+node.offsetHeight/2});
 }
 const rootPoint=active.get(id)||{x:0,y:0};
 const rootTrack=__dmImports["06-core-state"].state.tracks.findIndex(t=>graphOrder(t.id).includes(id));
 const rootOrder=rootTrack>=0?graphOrder(__dmImports["06-core-state"].state.tracks[rootTrack].id).indexOf(id):0;
 const coords=new Map();
 for(const node of uniqueNodes){
  const real=active.get(node.id);
  if(real){coords.set(node.id,real);continue}
  // Ukryte przez filtr wątki także mają osobne, klikalne miniatury.
  // Nie wolno kłaść ich wszystkich w pozycji wydarzenia głównego.
  const trackIndex=__dmImports["06-core-state"].state.tracks.findIndex(t=>graphOrder(t.id).includes(node.id));
  const step=trackIndex>=0&&rootTrack>=0?trackIndex-rootTrack:0;
  const order=trackIndex>=0?graphOrder(__dmImports["06-core-state"].state.tracks[trackIndex].id).indexOf(node.id):0;
  const relative=Object.hasOwn(MINIMAP_RELATIVE_ROLE,node.role)?MINIMAP_RELATIVE_ROLE[node.role]:order-rootOrder;
  coords.set(node.id,{x:rootPoint.x+step*GRAPH_SCROLL_SIDE_PADDING(),y:rootPoint.y+(node.role==='primary'?0:relative*MINIMAP_LAYOUT.graphHiddenRowDistancePx)});
 }
 const xAxis=graphNavigatorAxis([...coords.values()].map(c=>c.x),NW,MINIMAP_LAYOUT.columnStepPx,MINIMAP_LAYOUT.diagramPaddingPx,MINIMAP_LAYOUT.graphMinWidthPx);
 const yAxis=graphNavigatorAxis([...coords.values()].map(c=>c.y),NH,MINIMAP_LAYOUT.rowStepPx,MINIMAP_LAYOUT.diagramPaddingPx,MINIMAP_LAYOUT.graphMinHeightPx);
 const W=xAxis.extent,diagramHeight=yAxis.extent;
 const nearest=(axis,value)=>axis.groups.reduce((best,g)=>Math.abs(g.source-value)<Math.abs(best.source-value)?g:best).position;
 for(const node of uniqueNodes){
  const c=coords.get(node.id);
  node.x=nearest(xAxis,c.x);
  node.y=nearest(yAxis,c.y);
 }
 const byId=new Map(uniqueNodes.map(node=>[node.id,node]));
 const rootNode=byId.get(id);
 const edges=[];
 for(const item of groups.earlier){const point=byId.get(item.id);if(point&&rootNode)edges.push({from:point,to:rootNode,type:item.badges?.includes('wątek')?'local':'before'})}
 for(const item of groups.equal){const point=byId.get(item.id);if(point&&rootNode)edges.push({from:rootNode,to:point,type:'equal'})}
 for(const item of groups.later){const point=byId.get(item.id);if(point&&rootNode)edges.push({from:rootNode,to:point,type:item.badges?.includes('wątek')?'local':'before'})}
 const pointLine=({from,to,type})=>{
  if(type==='equal')return `<path class="graph-nav-line equal" d="M${from.x} ${from.y} L${to.x} ${to.y}"/>`;
  const dx=to.x-from.x,dy=to.y-from.y,dist=Math.max(1,Math.hypot(dx,dy));
  const ux=dx/dist,uy=dy/dist;
  const x1=from.x+ux*NW/2,y1=from.y+uy*NH/2,x2=to.x-ux*NW/2,y2=to.y-uy*NH/2;
  return `<path class="graph-nav-line${type==='local'?' local':''}" d="M${x1} ${y1} L${x2} ${y2}"/>`;
 };
 const svg=`<svg class="graph-nav-lines" viewBox="0 0 ${W} ${diagramHeight}" width="${W}" height="${diagramHeight}" aria-hidden="true">${edges.map(pointLine).join('')}</svg>`;
 return {nodes:uniqueNodes,width:W,height:diagramHeight,lines:svg};
}
/* Lokalna minisiatka z tych samych rozdziałów, wierszy i wątków co projekt SIATKA.
   Brak relacji czy linii: układ poziomy=prawdziwa kolumna, pionowy=prawdziwa kolejność wierszy. */
function gridNavigatorLayout(id){
 const loc=(0,__dmImports["50-ui-render"].locateEvent)(id),NW=MINIMAP_LAYOUT.nodeWidthPx,NH=MINIMAP_LAYOUT.nodeHeightPx;
 if(!loc)return null;
 const allRows=[];
 for(const ch of __dmImports["06-core-state"].state.chapters)for(const r of ch.rows)allRows.push({c:ch,r});
 const selectedRow=allRows.findIndex(p=>p.r===loc.r);
 const visible=new Set(__dmImports["10-validation-storage"].visibleTracks().map(t=>t.id));
 visible.add(loc.t.id);
 const ordered=__dmImports["06-core-state"].state.tracks.filter(t=>visible.has(t.id));
 const selectedVisibleIndex=ordered.findIndex(t=>t.id===loc.t.id);
 const trackWindowSize=Math.min(MINIMAP_LAYOUT.gridVisibleTrackCount,ordered.length);
 const base=selectedVisibleIndex<0?0:Math.max(0,Math.min(selectedVisibleIndex-MINIMAP_LAYOUT.gridAdjacentRowCount,ordered.length-trackWindowSize));
 const tracks=ordered.slice(base,base+trackWindowSize);
 const columns=new Map(tracks.map((t,i)=>[t.id,i]));
 const focusRows=new Set();
 for(let i=Math.max(0,selectedRow-MINIMAP_LAYOUT.gridAdjacentRowCount);i<=Math.min(allRows.length-1,selectedRow+MINIMAP_LAYOUT.gridAdjacentRowCount);i++)focusRows.add(i);
 // Wątek może mieć wiele pustych wierszy: dodaj również 2 poprzednie i 2 kolejne
 // faktyczne wydarzenia w tym samym wątku, nawet jeśli leżą dalej.
 const onTrack=allRows.map((entry,i)=>({i,ids:dmReadCell(entry.r,loc.t.id)})).filter(entry=>entry.ids.length);
 const before=onTrack.filter(entry=>entry.i<selectedRow).slice(-MINIMAP_LAYOUT.gridAdjacentRowCount);
 const after=onTrack.filter(entry=>entry.i>selectedRow).slice(0,MINIMAP_LAYOUT.gridAdjacentRowCount);
 for(const entry of before.concat(after))focusRows.add(entry.i);
 focusRows.add(selectedRow);
 const rows=[...focusRows].sort((a,b)=>a-b);
 const colStep=MINIMAP_LAYOUT.columnStepPx,padX=MINIMAP_LAYOUT.diagramPaddingPx,padY=padX,stackGap=MINIMAP_LAYOUT.gridStackSpacingPx,rowGap=MINIMAP_LAYOUT.nodeGapPx;
 const W=Math.max(MINIMAP_LAYOUT.gridMinWidthPx,padX*2+NW+Math.max(0,tracks.length-1)*colStep);
 const rowData=rows.map(i=>{
  const entries=[];let maxStack=1;
  for(const t of tracks){
   const ids=dmReadCell(allRows[i].r,t.id).filter(eventId=>__dmImports["06-core-state"].state.events[eventId]);
   maxStack=Math.max(maxStack,ids.length);
   ids.forEach((eventId,k)=>entries.push({id:eventId,t,trackIndex:columns.get(t.id),stackIndex:k}));
  }
  return {i,entries,height:maxStack*NH+(maxStack-1)*stackGap+rowGap};
 });
 let y=padY+NH/2;
 const nodes=[];
 for(const row of rowData){
  const atY=y;
  for(const entry of row.entries){
   const title=graphEventTitle(entry.id);
   nodes.push({id:entry.id,title,trackName:entry.t.name,
    x:padX+NW/2+entry.trackIndex*colStep,y:atY+entry.stackIndex*(NH+stackGap),role:entry.id===id?'primary':null});
  }
  y+=row.height;
 }
 const H=Math.max(MINIMAP_LAYOUT.gridMinHeightPx,Math.round(y+padY-NH/2-rowGap));
 return {nodes,width:W,height:H};
}
// Minimapa jest osobnym oknem: jej geometria nie podlega zoomowi przeglądarki.
// Współrzędne i rozmiar zapisujemy w jednostkach skali odniesienia, a nie bieżącego zoomu.
const graphNavigatorReferenceDpr=(()=>{
 const current=window.devicePixelRatio||1;
 try{
  const key='drabinka-master-2-graph-nav-reference-dpr';
  const saved=Number(localStorage.getItem(key));
  if(Number.isFinite(saved)&&saved>0)return saved;
  localStorage.setItem(key,String(current));
 }catch{}
 return current;
})();
function graphNavigatorScreenScale(){return graphNavigatorReferenceDpr/(window.devicePixelRatio||1)}
function graphNavigatorViewport(){
 const scale=graphNavigatorScreenScale();
 return {vw:(document.documentElement.clientWidth||window.innerWidth||0)/scale,vh:(document.documentElement.clientHeight||window.innerHeight||0)/scale};
}
function graphNavigatorApplySize(panel){
 if(!panel)return;
 return dmWithCssSnapshot(()=>{
  panel.style.zoom=String(graphNavigatorScreenScale());
  const {vw,vh}=graphNavigatorViewport(),margin=MINIMAP_LAYOUT.screenMarginPx;
  const size=__dmImports["06-core-state"].graphNavigatorSize;
  const axis=(requested,fallback,minimum,available)=>{
   const max=Math.max(minimum,available-2*margin);
   return {max,value:Math.round(Math.max(minimum,Math.min(Number.isFinite(requested)?requested:fallback,max)))};
  };
  const width=axis(size.w,MINIMAP_LAYOUT.defaultWidthPx,MINIMAP_LAYOUT.minWidthPx,vw);
  const height=axis(size.h,MINIMAP_LAYOUT.defaultHeightPx,MINIMAP_LAYOUT.minHeightPx,vh);
  Object.assign(panel.style,{maxWidth:width.max+'px',maxHeight:height.max+'px',width:width.value+'px',height:height.value+'px'});
 },panel);
}
function graphNavigatorFitDiagram(panel){
 const diagram=panel.querySelector('.graph-nav-diagram');if(!diagram)return;
 const canvas=panel.querySelector('.graph-nav-canvas');if(!canvas||!canvas.clientWidth||!canvas.clientHeight)return;
 const availableW=canvas.clientWidth,availableH=canvas.clientHeight;
 const scale=dmWithCssSnapshot(()=>Math.min(1,Math.max(MINIMAP_LAYOUT.minimumZoom,Math.min(availableW/Math.max(1,diagram.scrollWidth||MINIMAP_LAYOUT.graphMinWidthPx),availableH/Math.max(1,diagram.scrollHeight||MINIMAP_LAYOUT.graphMinHeightPx)))),canvas);
 diagram.style.zoom=String(scale);
}
function graphNavigatorPaintPosition(panel,pos){
 dmSetFloatingPosition(panel,pos);panel.style.right='auto';panel.style.bottom='auto';panel.style.transform='none';
}
function graphNavigatorBounds(panel){return dmWithCssSnapshot(()=>{
 const margin=MINIMAP_LAYOUT.screenMarginPx,pw=panel?.offsetWidth||dmCssLength('--dm-mini-window-unmeasured-width'),ph=panel?.offsetHeight||dmCssLength('--dm-mini-window-unmeasured-height');
 const {vw,vh}=graphNavigatorViewport();
 return {margin,pw,ph,vw,vh};
},panel||document.documentElement)}
function graphNavigatorClampPosition(x,y,panel){
 const bounds=graphNavigatorBounds(panel);
 if(!panel)return {x:x??bounds.margin,y:y??bounds.margin};
 return dmFitRect(Number.isFinite(x)?x:Math.round((bounds.vw-bounds.pw)/2),Number.isFinite(y)?y:Math.round((bounds.vh-bounds.ph)/2),bounds.pw,bounds.ph,bounds.vw,bounds.vh,bounds.margin);
}
function graphNavigatorDefaultPosition(panel){return dmWithCssSnapshot(()=>{
 const bounds=graphNavigatorBounds(panel);
 if(!panel)return {x:bounds.margin,y:bounds.margin};
 // Prawy dolny róg całego interfejsu, z odstępem od stopki i krawędzi.
 return graphNavigatorClampPosition(bounds.vw-(panel.offsetWidth||MINIMAP_LAYOUT.defaultWidthPx)-MINIMAP_LAYOUT.rightMarginPx,bounds.vh-(panel.offsetHeight||MINIMAP_LAYOUT.defaultHeightPx)-MINIMAP_LAYOUT.bottomMarginPx,panel);
},panel||document.documentElement)}
function graphNavigatorApplyPosition(){
 const panel=__dmImports["00-core"].root.querySelector('[data-graph-navigator]');
 if(!panel||panel.hidden)return;
 graphNavigatorApplySize(panel);
 graphNavigatorFitDiagram(panel);
 const hasSaved=__dmImports["06-core-state"].graphNavigatorPositionTouched&&Number.isFinite(__dmImports["06-core-state"].graphNavigatorPosition.x)&&Number.isFinite(__dmImports["06-core-state"].graphNavigatorPosition.y);
 const pos=hasSaved?graphNavigatorClampPosition(__dmImports["06-core-state"].graphNavigatorPosition.x,__dmImports["06-core-state"].graphNavigatorPosition.y,panel):graphNavigatorDefaultPosition(panel);
 // Nie nadpisuj pozycji ręcznej, gdy okno chwilowo zmniejszono.
 if(!hasSaved)__dmImports["06-core-state"].graphNavigatorPosition=pos;
 graphNavigatorPaintPosition(panel,pos);
}
function graphNavigatorEdge(panel,e){
 const rect=panel.getBoundingClientRect(),edge=dmWithCssSnapshot(()=>MINIMAP_LAYOUT.edgeHitWidthPx,panel)*graphNavigatorScreenScale();
 const left=e.clientX-rect.left<=edge,right=rect.right-e.clientX<=edge;
 const top=e.clientY-rect.top<=edge,bottom=rect.bottom-e.clientY<=edge;
 return {x:left?'left':right?'right':null,y:top?'top':bottom?'bottom':null};
}
function graphNavigatorEdgeCursor(edge){
 if(edge.x&&edge.y)return ((edge.x==='left')===(edge.y==='top'))?'nwse-resize':'nesw-resize';
 if(edge.x)return 'ew-resize';
 if(edge.y)return 'ns-resize';
 return 'grab';
}
function graphNavigatorStartDrag(e){
 if(e.button!==0)return;
 const panel=e.target.closest?.('[data-graph-navigator]');
 if(!panel||e.target.closest('[data-graph-nav-go],[data-action="graph-nav-close"]'))return;
 const pos=graphNavigatorClampPosition(__dmImports["06-core-state"].graphNavigatorPosition.x,__dmImports["06-core-state"].graphNavigatorPosition.y,panel);
 const edge=graphNavigatorEdge(panel,e);
 __dmImports["06-core-state"].graphNavigatorPosition=pos;
 __dmImports["06-core-state"].graphNavigatorDrag={
  mode:(edge.x||edge.y)?'resize':'move',edge,
  startX:e.clientX,startY:e.clientY,x:pos.x,y:pos.y,
  w:panel.offsetWidth,h:panel.offsetHeight,pointerId:e.pointerId
 };
 panel.classList.add('is-dragging');
 panel.style.cursor=__dmImports["06-core-state"].graphNavigatorDrag.mode==='resize'?graphNavigatorEdgeCursor(edge):'grabbing';
 try{panel.setPointerCapture?.(e.pointerId)}catch{}
 e.preventDefault();
}
function graphNavigatorMoveDrag(e){
 if(!__dmImports["06-core-state"].graphNavigatorDrag||e.pointerId!==__dmImports["06-core-state"].graphNavigatorDrag.pointerId||(0,__dmImports["50-ui-render"].interactionDialog)())return;
 const panel=__dmImports["00-core"].root.querySelector('[data-graph-navigator]');
 if(!panel)return;
 const scale=graphNavigatorScreenScale();
 const d=__dmImports["06-core-state"].graphNavigatorDrag,dx=(e.clientX-d.startX)/scale,dy=(e.clientY-d.startY)/scale;
 if(d.mode==='move'){
  __dmImports["06-core-state"].graphNavigatorPosition=graphNavigatorClampPosition(d.x+dx,d.y+dy,panel);
 }else{
  const {vw,vh}=graphNavigatorViewport();
  const {margin,minW,minH}=dmWithCssSnapshot(()=>({margin:MINIMAP_LAYOUT.screenMarginPx,minW:MINIMAP_LAYOUT.minWidthPx,minH:MINIMAP_LAYOUT.minHeightPx}),panel);
  let x=d.x,y=d.y,w=d.w,h=d.h;
  if(d.edge.x==='left'){
   x=Math.max(margin,Math.min(d.x+dx,d.x+d.w-minW));w=d.w-(x-d.x);
  }else if(d.edge.x==='right')w=Math.max(minW,Math.min(d.w+dx,vw-d.x-margin));
  if(d.edge.y==='top'){
   y=Math.max(margin,Math.min(d.y+dy,d.y+d.h-minH));h=d.h-(y-d.y);
  }else if(d.edge.y==='bottom')h=Math.max(minH,Math.min(d.h+dy,vh-d.y-margin));
  __dmImports["06-core-state"].graphNavigatorSize={w:Math.round(w),h:Math.round(h)};
  __dmImports["06-core-state"].graphNavigatorPosition={x:Math.round(x),y:Math.round(y)};
  graphNavigatorApplySize(panel);
  graphNavigatorFitDiagram(panel);
 }
 __dmImports["06-core-state"].graphNavigatorPositionTouched=true;
 graphNavigatorPaintPosition(panel,__dmImports["06-core-state"].graphNavigatorPosition);
}
function graphNavigatorStopDrag(){
 if(!__dmImports["06-core-state"].graphNavigatorDrag)return;
 const panel=__dmImports["00-core"].root.querySelector('[data-graph-navigator]');
 if(panel){try{if(panel.hasPointerCapture?.(__dmImports["06-core-state"].graphNavigatorDrag.pointerId))panel.releasePointerCapture(__dmImports["06-core-state"].graphNavigatorDrag.pointerId)}catch{}panel.classList.remove('is-dragging');panel.style.cursor=''}
 __dmImports["06-core-state"].graphNavigatorDrag=null;
 (0,__dmImports["06-core-state"].saveGraphNavigatorState)();
}
function graphNavigatorMarkup(){
 return `<aside class="graph-navigator" data-graph-navigator aria-label="Minimapa wydarzeń" hidden><button type="button" class="graph-nav-close" data-action="graph-nav-close" aria-label="Zamknij minimapę" title="Zamknij">${dmAIcon('close')}</button><div class="graph-nav-canvas" data-graph-nav-canvas></div></aside>`;
}
function graphNavigatorSync(){
 const panel=__dmImports["00-core"].root.querySelector('[data-graph-navigator]');
 if(!panel)return;
 // Wyjęcie z .upper-shell to warunek rzeczywistej nakładki nad CAŁYM UI.
 // Element pozostaje wewnątrz #plot-app, więc istniejąca delegacja kliknięć
 // oraz obsługa myszy działają bez dodatkowych, dublujących się listenerów.
 if(panel.parentElement!==__dmImports["00-core"].root)__dmImports["00-core"].root.appendChild(panel);
 const id=graphSelectedEventId();
 const shouldShow=!__dmImports["06-core-state"].graphNavigatorClosed;
 panel.hidden=!shouldShow;
 const toolbarButton=__dmImports["00-core"].root.querySelector('[data-action="graph-nav-toggle"]');
 if(toolbarButton){toolbarButton.setAttribute('aria-pressed',String(shouldShow));toolbarButton.setAttribute('aria-label',shouldShow?'Ukryj minimapę':'Pokaż minimapę');toolbarButton.classList.toggle('graph-tool-active',shouldShow)}
 if(!shouldShow){navigatorMarkArrival();return;}
 const canvas=panel.querySelector('[data-graph-nav-canvas]');
 if(!canvas)return;
 const {scrollTop,scrollLeft}=canvas,active=document.activeElement;
 const focusedId=canvas.contains(active)?active.dataset.graphNavGo:null;
 canvas.innerHTML=navigatorDiagramMarkup(id,canvas);
 navigatorPaintViewed();
 graphNavigatorApplyPosition();
 canvas.scrollTop=scrollTop;canvas.scrollLeft=scrollLeft;
 if(focusedId)canvas.querySelector('[data-graph-nav-go="'+CSS.escape(focusedId)+'"]')?.focus({preventScroll:true});
 navigatorMarkArrival();
}
function navigatorEventNode(id){
 return __dmImports["00-core"].root.querySelector('.upper-scroll .tile[data-event="'+CSS.escape(id)+'"]');
}
let navigatorArrivalNode=null,navigatorArrivalTimer=0;
function navigatorMarkArrival(animate=false){
 const view=__dmImports["06-core-state"],id=view.graphNavigatorArrivalId;
 const node=!view.graphNavigatorClosed&&id&&view.state.events[id]?navigatorEventNode(id):null;
 if(node===navigatorArrivalNode&&!animate)return;
 navigatorArrivalNode?.classList.remove('is-navigation-target','is-nav-arriving');
 clearTimeout(navigatorArrivalTimer);navigatorArrivalTimer=0;
 navigatorArrivalNode=node;
 if(!node)return;
 node.classList.add('is-navigation-target');
 if(animate&&!boardMotionPreference.matches){
  void node.offsetWidth;node.classList.add('is-nav-arriving');
  navigatorArrivalTimer=setTimeout(()=>{node.classList.remove('is-nav-arriving');navigatorArrivalTimer=0;},__dmImports["00-core"].UI_INTERACTION.navigatorArrivalHighlightMs);
 }
}
// A new primary event invalidates any queued jump and clears its visual arrival.
function navigatorSelectRoot(id){
 const view=__dmImports["06-core-state"];if(!view.state.events[id])return;
 cancelNavigatorJump();view.graphNavigatorRootId=id;view.graphNavigatorViewedId=id;view.graphNavigatorArrivalId=null;navigatorMarkArrival();
}
function graphNavigatorClose(){
 cancelNavigatorJump();
 const view=__dmImports["06-core-state"];
 view.graphNavigatorClosed=true;view.graphNavigatorArrivalId=null;
 graphNavigatorSync();
 view.saveGraphNavigatorState();__dmImports["10-validation-storage"].saveViewPreferences();
}
function graphNavigatorToggle(){
 const view=__dmImports["06-core-state"],filters=__dmImports["10-validation-storage"];
 if(!view.graphNavigatorClosed){graphNavigatorClose();return;}
 view.graphNavigatorClosed=false;
 const graph=isGraphMode(),valid=id=>id&&view.state.events[id]?id:null;
 const prior=valid(view.graphNavigatorRootId),selected=view.selected?.type==='event'?valid(view.selected.id):null;
 const candidate=(graph?(prior||selected):(selected||prior))||(graph
  ?filters.boardSelection.find(valid)||view.state.tracks.flatMap(t=>graphOrder(t.id)).find(valid)
  :view.state.chapters.flatMap(c=>c.rows.flatMap(r=>view.state.tracks.flatMap(t=>dmReadCell(r,t.id)))).find(valid))||null;
 view.graphNavigatorRootId=candidate;
 if(candidate&&!valid(view.graphNavigatorViewedId))view.graphNavigatorViewedId=candidate;
 graphNavigatorSync();view.saveGraphNavigatorState();filters.saveViewPreferences();
}
// Scroll offsets are local CSS pixels; DOMRects are viewport coordinates.
function navigatorScrollOffset(current,maximum,targetStart,targetSize,viewStart,viewSize,scale=1,targetFraction=.5,viewFraction=.5){
 return Math.max(0,Math.min(maximum,dmScrollAnchorOffset(current,targetStart+targetSize*targetFraction,viewStart+viewSize*scale*viewFraction,scale)));
}
function navigatorScrollTo(node,search=false){
 const root=__dmImports["00-core"].root,scroll=root.querySelector('.upper-scroll'),rail=root.querySelector('.h-rail'),middle=node.closest('.chapter-middle');
 const rect=node.getBoundingClientRect(),behavior=search||boardMotionPreference.matches?'instant':'smooth';
 const fraction=search?0:.5;
 if(scroll)navigatorScrollAxis(scroll,'top',navigatorScrollOffset(scroll.scrollTop,dmScrollLimit(scroll),rect.top,rect.height,scroll.getBoundingClientRect().top,scroll.clientHeight,scroll.currentCSSZoom||1,fraction,search ? .34 : .5),behavior);
 if(rail&&middle){
  navigatorScrollAxis(rail,'left',navigatorScrollOffset(rail.scrollLeft,dmScrollLimit(rail,'x'),rect.left,rect.width,middle.getBoundingClientRect().left,middle.clientWidth,rail.currentCSSZoom||1,fraction,search ? .40 : .5),behavior);
  if(behavior==='instant')__dmImports["50-ui-render"].syncH();
 }
}
const navigatorScrolling=new Map();
function navigatorScrollAxis(scroller,axis,offset,behavior){
 const property=axis==='top'?'scrollTop':'scrollLeft';
 if(behavior==='smooth'&&Math.abs(scroller[property]-offset)>=1){
  const done=()=>navigatorScrolling.delete(scroller);
  navigatorScrolling.set(scroller,{axis,property,done});
  scroller.addEventListener('scrollend',done,{once:true});
 }
 scroller.scrollTo({[axis]:offset,behavior});
}
function cancelNavigatorJump(){
 navigatorJumpSequence++;
 for(const [scroller,{axis,property,done}] of navigatorScrolling){
  scroller.removeEventListener('scrollend',done);
  if(scroller.isConnected)scroller.scrollTo({[axis]:scroller[property],behavior:'instant'});
 }
 navigatorScrolling.clear();
}
function navigatorRevealLocation(loc){
 const view=__dmImports["06-core-state"],filters=__dmImports["10-validation-storage"];
 let rebuild=false;
 if(filters.trackFilterActive&&!filters.trackFilterActive.has(loc.t.id)){filters.resetTrackFilter();rebuild=true;}
 if(!isGraphMode()&&view.collapsedChapters.delete(loc.c.id)){view.savePanelLayout();rebuild=true;}
 return rebuild;
}
let navigatorJumpSequence=0;
function navigatorMoveCamera(id,search=false){
 const view=__dmImports["06-core-state"],graph=isGraphMode(),project=view.state,layout=__dmImports["40-graph-layout"];
 cancelNavigatorJump();
 const sequence=navigatorJumpSequence,generation=layout.graphRenderGeneration;
 const finish=()=>{
  if(sequence!==navigatorJumpSequence||generation!==layout.graphRenderGeneration||project!==view.state||graph!==isGraphMode()||!view.state.events[id]||(!search&&view.graphNavigatorClosed))return;
  const node=navigatorEventNode(id);if(!node)return;
  navigatorScrollTo(node,search);
  if(search){
   if(document.activeElement===document.body)node.focus({preventScroll:true});
  }else{
   view.graphNavigatorViewedId=id;view.graphNavigatorArrivalId=id;
   navigatorPaintViewed();navigatorMarkArrival(true);
  }
 };
 // GRAF render schedules layout and restores previous scroll before this callback.
 if(graph)requestAnimationFrame(finish);else finish();
}
function navigatorJump(id,source='minimap'){
 const view=__dmImports["06-core-state"],ui=__dmImports["50-ui-render"];
 if(!view.state.events[id])return;
 const loc=ui.locateEvent(id);if(!loc)return;
 const search=source==='search',revealed=navigatorRevealLocation(loc);
 if(search){
  view.state.selected=loc.c.id;
  ui.selectBoardEvent(id);
  view.searchOpen=false;
 }
 if(search||revealed)ui.render({instantStructure:true});
 navigatorMoveCamera(id,search);
}
function graphLinkChipStyle(id){
 const info=(0,__dmImports["50-ui-render"].locateEvent)(id);
 const color=info?.t?.color||dmCssText('--dm-color-separator-light');
 return `--link-color:${color}`;
}
function graphOpenLinkChooser(clientX,clientY){
 if(__dmImports["10-validation-storage"].boardSelection.length!==2)return false;
 // Kontrola pary odbywa się wyłącznie po uruchomieniu „Połącz”, nigdy przy zwykłym zaznaczaniu.
 const [first,second]=__dmImports["10-validation-storage"].boardSelection;
 const a=(0,__dmImports["50-ui-render"].locateEvent)(first),b=(0,__dmImports["50-ui-render"].locateEvent)(second);
 if(!a||!b){(0,__dmImports["10-validation-storage"].toast)('Nie znaleziono wydarzenia');return false}
 const sameTrack=a.t.id===b.t.id;
 graphCloseLinkChooser();
 graphLinkPicking=false;
 const current=graphChoiceCurrent();
 const popup=document.createElement('div');
 popup.className='graph-link-popover';popup.setAttribute('role','dialog');popup.setAttribute('aria-label','Wybierz relację między wydarzeniami');
 const opts=sameTrack?[['sequence','Sekwencja']]:[['earlier','1 przed 2'],['equal','Na równi'],['later','2 przed 1']];
 popup.innerHTML=`<div class="graph-link-popover-title"><h2 class="toolbar-menu-heading">${current?'Zmień lub usuń relację':'Dodaj relacje'}</h2><button type="button" class="graph-link-close" data-graph-link-close aria-label="Anuluj połączenie">${dmAIcon('close')}</button></div>
 <div class="graph-link-pair"><span class="graph-link-name" style="${graphLinkChipStyle(first)}" title="${(0,__dmImports["00-core"].esc)(graphEventTitle(first))}"><b>1</b>${(0,__dmImports["00-core"].esc)(graphEventTitle(first))}</span><span class="graph-link-name" style="${graphLinkChipStyle(second)}" title="${(0,__dmImports["00-core"].esc)(graphEventTitle(second))}"><b>2</b>${(0,__dmImports["00-core"].esc)(graphEventTitle(second))}</span></div>
 ${DM_MENU_SEPARATOR}<div class="graph-link-options" role="group" aria-label="Wybierz kolejność wydarzeń">${opts.map(([kind,label])=>`<button type="button" class="graph-link-option dm-menu-row ${kind===current?'is-current':''}" data-graph-link-kind="${kind}" aria-label="${label}" ${kind===current?'aria-pressed="true"':''}>${graphMiniature(kind)}<span>${label}</span></button>`).join('')}</div>
 <div class="graph-link-error" role="alert" hidden></div>
 ${current?`${DM_MENU_SEPARATOR}<button type="button" class="graph-link-remove dm-menu-row" data-graph-link-remove title="Usuń bezpośrednią relację między tymi dwoma kafelkami"><svg class="dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 13.5a4.5 4.5 0 0 0 6.4 0l2.1-2.1a4.5 4.5 0 0 0-6.4-6.4L10.5 6"/><path d="M14.5 10.5a4.5 4.5 0 0 0-6.4 0L6 12.6A4.5 4.5 0 0 0 12.4 19l1.1-1.1"/><path d="M4 4l16 16"/></svg><span>${current==='sequence'?'Usuń wiązanie':'Usuń połączenie'}<small>Kafelki pozostaną na planszy</small></span></button>`:''}`;
 popup.addEventListener('click',event=>{
  if(event.target.closest('[data-graph-link-close]')){graphCancelLinking();return}
  const option=event.target.closest('[data-graph-link-kind]');
  if(option){graphConfirmLink(option.dataset.graphLinkKind);return}
  if(event.target.closest('[data-graph-link-remove]'))graphConfirmLink('remove');
 });
 document.body.appendChild(popup);graphLinkChooser=popup;
 // Okienko sąsiaduje z ostatnim kliknięciem; nigdy nie wychodzi poza okno przeglądarki.
 const bounds=popup.getBoundingClientRect();
 const x=Number.isFinite(clientX)?clientX:innerWidth/2,y=Number.isFinite(clientY)?clientY:innerHeight/2;
 dmSetFloatingPosition(popup,dmPointerPosition(x,y,bounds.width,bounds.height));
 graphSyncChoice();
 return true;
}
function graphShowLinkError(message){
 const node=graphLinkChooser?.querySelector('.graph-link-error');
 if(node){node.textContent=message;node.hidden=false}
}
function graphCheckLink(first,second,kind){
 if(first===second)return 'Wskaż dwa różne kafelki';
 const a=(0,__dmImports["50-ui-render"].locateEvent)(first),b=(0,__dmImports["50-ui-render"].locateEvent)(second);
 if(!a||!b)return 'Nie znaleziono wydarzenia';
 const direct=graphRelationList().filter(r=>graphRelationSamePair(r,first,second));
 if(kind==='remove')return direct.length?'':'Te kafelki nie mają bezpośredniego połączenia';
 if(kind==='sequence'){const error=graphSequenceLinkError(first,second);if(error)return error;const order=graphOrder(a.t.id);const [from,to]=order.indexOf(first)<order.indexOf(second)?[first,second]:[second,first];try{graphNetwork([...graphRelationList().filter(r=>!graphRelationSamePair(r,first,second)),{from,to,type:'sequence'}]);return ''}catch(err){return err.message}}
 if(a.t.id===b.t.id)return kind==='equal'?'Wydarzeń tego samego wątku nie można wyrównać':'Kolejność wydarzeń w jednym wątku jest już ustalona';
 let from=first,to=second,type=kind==='equal'?'equal':'before';
 if(kind==='later'){from=second;to=first}
 if(kind!=='earlier'&&kind!=='equal'&&kind!=='later')return 'Nieznana relacja';
 if(direct.length===1&&direct[0].type===type&&(type==='equal'||(direct[0].from===from&&direct[0].to===to)))return '';
 const proposed=[...graphRelationList().filter(r=>!graphRelationSamePair(r,first,second)),{from,to,type}];
 try{const network=graphNetwork(proposed);if(graphHasChapters())graphChapterReconcile(graphChapterMembership(),network);return ''}catch(err){return err.message||'Sprzeczna kolejność wydarzeń'}
}
function graphConfirmLink(kind){
 if(!graphLinkChooser||__dmImports["10-validation-storage"].boardSelection.length!==2)return;
 const [first,second]=__dmImports["10-validation-storage"].boardSelection;
 const error=graphCheckLink(first,second,kind);
 if(error){graphShowLinkError(error);return}
 if(kind===graphChoiceCurrent()){
  graphCancelLinking();return;
 }
 const anchor=[second,first].find(id=>{
  const node=[...__dmImports["00-core"].root.querySelectorAll('.graph-node')].find(n=>n.dataset.graphEvent===id);
  const r=node?.getBoundingClientRect(),view=__dmImports["00-core"].root.querySelector('.upper-scroll')?.getBoundingClientRect();
  return r&&view&&r.bottom>view.top&&r.top<view.bottom;
 });
 if(anchor)graphPinViewport(anchor);
 const mapped=kind==='earlier'?'before':kind==='later'?'after':kind;
 if(addGraphRelation(first,second,mapped))graphCancelLinking();
 else boardCamera.anchor=null;
}
function navigatorButtonMarkup(label,tooltip){
 return `<button type="button" class="panel-toggle graph-tool graph-minimap-tool${!__dmImports["06-core-state"].graphNavigatorClosed?' graph-tool-active':''}" data-action="graph-nav-toggle" aria-label="${__dmImports["06-core-state"].graphNavigatorClosed?'Pokaż minimapę ${label}':'Ukryj minimapę ${label}'}" aria-pressed="${!__dmImports["06-core-state"].graphNavigatorClosed}" data-tooltip="${tooltip}">${dmToolIcon('<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6zM9 3v15M15 6v15"/>')}</button>`;
}
function gridNavigatorButtonMarkup(){return navigatorButtonMarkup('siatki','Minimapa siatki')}
function graphButtonsMarkup(){
 return `${navigatorButtonMarkup('powiązań','minimapa powiązań')}<button type="button" class="panel-toggle graph-tool ${graphLinkPicking?'graph-tool-active':''}" data-action="graph-connect" aria-label="Dodaj relacje" aria-pressed="${graphLinkPicking}" data-tooltip="Dodaj relacje">${dmToolIcon('<path d="M10 13.5a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 10.5a5 5 0 0 0-7.1 0l-2 2a5 5 0 1 0 7.1 7.1l1.1-1.1"/>')}</button><span class="board-controls-divider" aria-hidden="true"></span><button type="button" class="panel-toggle graph-tool graph-chapters-tool ${graphChaptersVisible()?'graph-tool-active':''}" data-action="graph-chapters" aria-pressed="${graphChaptersVisible()}" aria-label="Widoczność rozdziałów" data-tooltip="Widoczność rozdziałów">${dmToolIcon('<path d="M12 5.5C9 3 5.5 3 2.5 4v15c3-1 6.5-1 9.5 1.5C15 18 18.5 18 21.5 19V4c-3-1-6.5-1-9.5 1.5zM12 5.5v15"/><path d="M5.5 8h3.5m-3.5 4h3.5M15 8h3.5M15 12h3.5"/>')}</button>`;
}
function graphMove(id,trackId,beforeId=null,clientY=null,repairConfirmed=false,point='center'){
 if(graphSequenceMembers(id).length>1)return graphMoveSequence(id,trackId,beforeId,clientY,null,point);
 if(beforeId&&graphSequencePrevious(beforeId)){(0,__dmImports["10-validation-storage"].toast)('Nie można wstawić wydarzenia wewnątrz sekwencji. Usuń wiązanie lub użyj Dodaj nad/pod.');return false}
 const source=(0,__dmImports["50-ui-render"].locateEvent)(id),target=(0,__dmImports["10-validation-storage"].getTrack)(trackId);
 if(!source||!target||id===beforeId)return;
 const oldOrders=structuredClone(__dmImports["06-core-state"].state.graphTrackOrders||{});
 const {from,to}=graphMoveOrders([id],source.t.id,trackId,beforeId);
 __dmImports["06-core-state"].state.graphTrackOrders ||= {};
 __dmImports["06-core-state"].state.graphTrackOrders[trackId]=to;
 if(trackId!==source.t.id)__dmImports["06-core-state"].state.graphTrackOrders[source.t.id]=from;
 let inserted=null;
 if(trackId!==source.t.id){
  source.r.cells[source.t.id].splice(source.idx,1);
  inserted=(0,__dmImports["00-core"].row)();source.c.rows.push(inserted);(0,__dmImports["10-validation-storage"].cell)(inserted,trackId).push(id);
 }
 let newChapterAssignments=null;try{const net=graphNetwork();if(graphHasChapters()){newChapterAssignments=graphChapterReconcile(graphChapterMembership(),net);for(const [eid,ch] of Object.entries(graphChapterMembership()))if(newChapterAssignments[eid]!==ch)throw Error('Ruch wymusiłby zmianę innych przypisań do rozdziałów')}}
 catch(err){
  __dmImports["06-core-state"].state.graphTrackOrders=oldOrders;
  if(inserted){source.c.rows.splice(source.c.rows.indexOf(inserted),1);source.r.cells[source.t.id].splice(source.idx,0,id)}
  if(!repairConfirmed)graphConflictStart({kind:'order',id,trackId,beforeId,clientY,ids:[id],point},err.message);
  else (0,__dmImports["10-validation-storage"].toast)(err.message);
  return false;
 }
 if(inserted)(0,__dmImports["50-ui-render"].compactEmpty)(source.c);
 if(newChapterAssignments)__dmImports["06-core-state"].state.graphChapterAssignments=newChapterAssignments;
 graphQueueMotion('move');
 graphPinViewport(id,clientY,1,point);
 (0,__dmImports["50-ui-render"].render)();
 return true;
}
function graphAdd(trackId,beforeId=null,clientY=null,sequenceInsert=null,{event=null,zone:requestedZone,edit=true}={}){
 const c=__dmImports["06-core-state"].state.chapters[0],t=(0,__dmImports["10-validation-storage"].getTrack)(trackId),view=__dmImports["50-ui-render"];
 if(!c||!t||!view.boardCanInsertEvent(c))return;
 // Wyznaczamy strefę ZANIM dodamy wydarzenie i przebudujemy pozycje grafu.
 // Strefa parzysta jest przestrzenią MIĘDZY rozdziałami, a nie rozdziałem.
 const board=graphChaptersVisible()?__dmImports["00-core"].root.querySelector('.graph-board'):null;
 const zone=sequenceInsert?graphChapterZones(graphNetwork()).get(sequenceInsert.id)??0:requestedZone!==undefined?requestedZone:board&&Number.isFinite(clientY)?graphChapterZoneAt(board,clientY):null;
 if(!sequenceInsert&&beforeId&&graphSequencePrevious(beforeId)){(0,__dmImports["10-validation-storage"].toast)('Nie można wstawić wydarzenia wewnątrz sekwencji. Usuń wiązanie lub użyj Dodaj nad/pod.');return false}
 const target=graphChapterTarget(zone);
 const prior=graphOrder(trackId),r=(0,__dmImports["00-core"].row)(),id=(0,__dmImports["00-core"].uid)();
 const hadOrder=Object.prototype.hasOwnProperty.call(__dmImports["06-core-state"].state.graphTrackOrders||{},trackId);
 const priorAssignments=__dmImports["06-core-state"].state.graphChapterAssignments;
 const priorHints=__dmImports["06-core-state"].state.graphChapterGapPlacement,priorRelations=__dmImports["06-core-state"].state.graphRelations;
 c.rows.push(r);(0,__dmImports["10-validation-storage"].cell)(r,trackId).push(id);__dmImports["06-core-state"].state.events[id]=event||{text:'Nowe wydarzenie',labels:[]};
 const order=prior.slice(),at=beforeId?order.indexOf(beforeId):-1;
 order.splice(at<0?order.length:at,0,id);
 __dmImports["06-core-state"].state.graphTrackOrders ||= {};__dmImports["06-core-state"].state.graphTrackOrders[trackId]=order;
 if(sequenceInsert){const a=order[order.indexOf(id)-1],b=order[order.indexOf(id)+1];const old=graphRelationList();const joined=a&&b&&graphIsSequenceLink(a,b);__dmImports["06-core-state"].state.graphRelations=old.filter(r=>!(joined&&r.type==='sequence'&&r.from===a&&r.to===b));if(sequenceInsert.side==='above'||joined)__dmImports["06-core-state"].state.graphRelations.push({from:id,to:b,type:'sequence'});if(sequenceInsert.side==='below'||joined)__dmImports["06-core-state"].state.graphRelations.push({from:a,to:id,type:'sequence'})}
 if(graphChaptersVisible()||sequenceInsert){
  const draft={...graphChapterMembership()};
  if(target)draft[id]=target;
  if(Number.isInteger(zone)&&zone%2===0){
   // Zachowujemy wybraną PRZERWĘ, nawet jeśli wątek ma tam tylko puste miejsce.
   // Bez tej wskazówki graphChapterZones() używa domyślnie strefy 2,
   // przez co wydarzenie trafia nad rozdział 2 zamiast przed rozdział 3.
   const index=zone/2;
   __dmImports["06-core-state"].state.graphChapterGapPlacement={...(priorHints||{}),[id]:{
    after:__dmImports["06-core-state"].state.graphChapters[index-1]?.id||null,
    before:__dmImports["06-core-state"].state.graphChapters[index]?.id||null
   }};
  }
  try{
   const graph=graphNetwork();
   const reconciled=graphChapterReconcile(draft,graph,target);
   // Jeśli chronologia zabrania wskazanego miejsca, nie twórz po cichu
   // kafelka w innym rozdziale. Pozostaw projekt bez zmian.
   if(Number.isInteger(zone)&&graphChapterZones(graph,reconciled).get(id)!==zone){
    throw Error('Chronologia nie pozwala dodać wydarzenia w tej przerwie');
   }
   __dmImports["06-core-state"].state.graphChapterAssignments=reconciled;
  }catch(err){
   c.rows.splice(c.rows.indexOf(r),1);
   delete __dmImports["06-core-state"].state.events[id];
   if(hadOrder)__dmImports["06-core-state"].state.graphTrackOrders[trackId]=prior;
   else delete __dmImports["06-core-state"].state.graphTrackOrders[trackId];
   __dmImports["06-core-state"].state.graphChapterAssignments=priorAssignments;
   __dmImports["06-core-state"].state.graphChapterGapPlacement=priorHints;__dmImports["06-core-state"].state.graphRelations=priorRelations;
   (0,__dmImports["10-validation-storage"].toast)(err.message||'Nie można dodać wydarzenia w tym miejscu');
   return;
  }
 }
 graphCancelLinking();
 graphQueueMotion('add');
 if(edit)graphPinNewTile(id,clientY);
 return view.finishEventInsertion(id,{edit});
}
function graphTrackAt(board,clientX,clientY){
 const local=board.classList.contains('graph-local-columns')&&Number.isFinite(clientY);
 const selector=local?'.graph-local-lane':':scope > .graph-lane, :scope > .empty-lane';
 for(const lane of board.querySelectorAll(selector)){
  const rect=lane.getBoundingClientRect();
  if(clientX>=rect.left&&clientX<rect.right&&(!local||clientY>=rect.top&&clientY<rect.bottom)){
   return local?lane.dataset.localTrack:lane.dataset.graphTrack||lane.dataset.emptyTrack;
  }
 }
 return null;
}
// Use the same ordered, stationary candidates for insertion and its guide.
function graphInsertionSlot(board,trackId,clientY,excludedIds=[],zone=null){
 const y=(clientY-board.getBoundingClientRect().top)/(board.currentCSSZoom||1);
 const excluded=new Set(excludedIds);
 const nodes=[...board.querySelectorAll('.graph-node')].filter(n=>n.dataset.graphTrack===trackId&&!excluded.has(n.dataset.graphEvent));
 nodes.sort((a,b)=>a.offsetTop-b.offsetTop);
 const beforeNode=nodes.find(n=>y<n.offsetTop+n.offsetHeight/2)||null;
 const last=nodes.filter(n=>zone===null||Number(n.dataset.graphZone)===zone).at(-1)||null;
 return {before:beforeNode?.dataset.graphEvent||null,beforeNode,last};
}
function graphInsertBefore(board,trackId,clientY){return graphInsertionSlot(board,trackId,clientY).before;}
const graphNodeGap=()=>dmCssLength('--graph-node-gap');
const FULL_TRACK_WIDTH=()=>dmCssLength('--dm-track-width');
const EMPTY_TRACK_WIDTH=()=>dmCssLength('--dm-empty-track-width');
const GRAPH_TRACK_GAP=()=>dmCssLength('--dm-track-gap'); // Wspólny odstęp pełnej SIATKI i GRAFU.
const BOARD_INSET=()=>dmCssLength('--dm-board-inset');
// Specjalne kolumny SIATKI. W trybie kompaktowym wymiary są odrębne celowo.
const GRID_COLUMNS=Object.freeze({get leadingPx(){return dmCssLength('--dm-grid-leading-width')},get trailingPx(){return dmCssLength('--dm-grid-trailing-width')},get outerAllowancePx(){return dmCssLength('--dm-grid-outer-allowance')}});
const COMPACT_GRID=Object.freeze({get leadingPx(){return GRID_COLUMNS.leadingPx},get trackStridePx(){return dmCssLength('--dm-grid-compact-stride')},get trailingAllowancePx(){return dmCssLength('--dm-grid-compact-trailing')}});
// Rozmiar mini-kafelka pochodzi z CSS: jeden punkt konfiguracji dla stylów i JS.
const MINIMAP_LAYOUT=Object.freeze({
 get nodeWidthPx(){return dmCssLength('--dm-mini-node-width')},
 get nodeHeightPx(){return dmCssLength('--dm-mini-node-height')},
 get graphMinWidthPx(){return dmCssLength('--dm-mini-graph-min-width')},
 get graphMinHeightPx(){return dmCssLength('--dm-mini-graph-min-height')},
 get columnStepPx(){return dmCssLength('--dm-mini-column-step')},get rowStepPx(){return dmCssLength('--dm-mini-row-step')},get nodeGapPx(){return dmCssLength('--dm-mini-node-gap')},get diagramPaddingPx(){return dmCssLength('--dm-mini-diagram-padding')},
 get graphHiddenRowDistancePx(){return dmCssLength('--dm-mini-graph-hidden-row-distance')},get alignedSourceTolerancePx(){return dmCssLength('--dm-mini-aligned-source-tolerance')},
 get maxExtraSpacingPx(){return dmCssLength('--dm-mini-max-extra-spacing')},get extraSpacingPerGapPx(){return dmCssLength('--dm-mini-extra-spacing-per-gap')},
 gridAdjacentRowCount:2,get gridVisibleTrackCount(){return 2*this.gridAdjacentRowCount+1},
 get gridMinWidthPx(){return dmCssLength('--dm-mini-grid-min-width')},get gridMinHeightPx(){return dmCssLength('--dm-mini-grid-min-height')},get gridStackSpacingPx(){return dmCssLength('--dm-mini-grid-stack-spacing')},
 get defaultWidthPx(){return dmCssLength('--dm-mini-window-width')},get defaultHeightPx(){return dmCssLength('--dm-mini-window-height')},
 get minWidthPx(){return dmCssLength('--dm-mini-window-min-width')},get minHeightPx(){return dmCssLength('--dm-mini-window-min-height')},
 get edgeHitWidthPx(){return dmCssLength('--dm-mini-edge-hit-width')},get screenMarginPx(){return dmCssLength('--dm-mini-window-screen-margin')},get rightMarginPx(){return dmCssLength('--dm-mini-right-margin')},get bottomMarginPx(){return dmCssLength('--dm-mini-bottom-margin')},
 minimumZoom:.35
});
// Pusty zapas do przewijania po bokach nie jest fikcyjną kolumną.
const GRAPH_SCROLL_SIDE_PADDING=()=>dmCssLength('--dm-track-pitch');
// Rola miniatury określa jej położenie względem wydarzenia głównego.
const MINIMAP_RELATIVE_ROLE=Object.freeze({earlier:-1,equal:0,later:1});
const horizontalScrollPadding=()=>isGraphMode()?GRAPH_SCROLL_SIDE_PADDING():((!__dmImports["10-validation-storage"].compactView&&__dmImports["06-core-state"].state.orientation==='vertical')?GRAPH_SCROLL_SIDE_PADDING():0)+boardCamera.gridSideReserve;
function columnGap(){
 const {columnMode,graphColumnsCompact}=document.documentElement.dataset;
 const full=isGraphMode()?graphColumnsCompact!=='true':columnMode!=='1'&&!__dmImports["10-validation-storage"].compactView&&__dmImports["06-core-state"].state.orientation==='vertical';
 return full?GRAPH_TRACK_GAP():dmCssLength('--dm-board-compact-track-gap');
}
/* Najciaśniejszy poprawny układ w obrębie JEDNEJ strefy.
   Najpierw obliczamy minimalny span wynikający z relacji i wysokości
   kafelków. Następnie krótsze, niezależne łańcuchy umieszczamy pośrodku
   dostępnego spanu, zamiast rozciągać je sprężynami. Średnia dwóch
   poprawnych harmonogramów (najwcześniejszego i najpóźniejszego)
   nadal spełnia wszystkie nierówności "przed". */

}
