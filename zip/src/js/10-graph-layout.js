function* __dmFactory9(__dmImports){
// 40-graph-layout.js
yield Object.freeze({get autoGrowDescriptions(){return autoGrowDescriptions},set autoGrowDescriptions(__dmValue){autoGrowDescriptions=__dmValue},
get boardW(){return boardW},set boardW(__dmValue){boardW=__dmValue},
get calcSizing(){return calcSizing},set calcSizing(__dmValue){calcSizing=__dmValue},
get categoryMarkup(){return categoryMarkup},set categoryMarkup(__dmValue){categoryMarkup=__dmValue},
get chapterActiveTracks(){return chapterActiveTracks},set chapterActiveTracks(__dmValue){chapterActiveTracks=__dmValue},
get chapterDescriptionMarkup(){return chapterDescriptionMarkup},
get chapterMarkup(){return chapterMarkup},set chapterMarkup(__dmValue){chapterMarkup=__dmValue},
get closePdfExportDialog(){return closePdfExportDialog},set closePdfExportDialog(__dmValue){closePdfExportDialog=__dmValue},
get refreshPlacementSummaries(){return refreshPlacementSummaries},
get graphChapterStatsForIds(){return graphChapterStatsForIds},set graphChapterStatsForIds(__dmValue){graphChapterStatsForIds=__dmValue},
get graphLayout(){return graphLayout},set graphLayout(__dmValue){graphLayout=__dmValue},
get graphLayoutAll(){return graphLayoutAll},set graphLayoutAll(__dmValue){graphLayoutAll=__dmValue},
get graphLocalZoneMemo(){return graphLocalZoneMemo},
get trackCode(){return trackCode},
get graphProjectMarkup(){return graphProjectMarkup},set graphProjectMarkup(__dmValue){graphProjectMarkup=__dmValue},
get graphRenderGeneration(){return graphRenderGeneration},set graphRenderGeneration(__dmValue){graphRenderGeneration=__dmValue},
get gridCols(){return gridCols},set gridCols(__dmValue){gridCols=__dmValue},
get gridEventCodes(){return gridEventCodes},
get gridRailHover(){return gridRailHover},set gridRailHover(__dmValue){gridRailHover=__dmValue},
get headerMarkup(){return headerMarkup},set headerMarkup(__dmValue){headerMarkup=__dmValue},
get navigateNotesOutline(){return navigateNotesOutline},set navigateNotesOutline(__dmValue){navigateNotesOutline=__dmValue},
get notesMarkup(){return notesMarkup},set notesMarkup(__dmValue){notesMarkup=__dmValue},
get openPdfExportDialog(){return openPdfExportDialog},set openPdfExportDialog(__dmValue){openPdfExportDialog=__dmValue},
get pdfDialogOpen(){return pdfDialogOpen},set pdfDialogOpen(__dmValue){pdfDialogOpen=__dmValue},
get pdfModalMarkup(){return pdfModalMarkup},set pdfModalMarkup(__dmValue){pdfModalMarkup=__dmValue},
get rebuildGridEventCodes(){return rebuildGridEventCodes},set rebuildGridEventCodes(__dmValue){rebuildGridEventCodes=__dmValue},
get renderNotesOutline(){return renderNotesOutline},set renderNotesOutline(__dmValue){renderNotesOutline=__dmValue},
get syncGridRailPositions(){return syncGridRailPositions},
get scheduleGridRailPositions(){return scheduleGridRailPositions},set scheduleGridRailPositions(__dmValue){scheduleGridRailPositions=__dmValue},
get scheduleNotesOutline(){return scheduleNotesOutline},set scheduleNotesOutline(__dmValue){scheduleNotesOutline=__dmValue},
get setToolbarMenu(){return setToolbarMenu},set setToolbarMenu(__dmValue){setToolbarMenu=__dmValue},
get watchGridRailHeights(){return watchGridRailHeights},set watchGridRailHeights(__dmValue){watchGridRailHeights=__dmValue}});
/* Niezależne lokalne układy rozdziałów i przerw.
   Relacje globalne wyznaczają strefę i kontrolują sprzeczności, ale nie
   wchodzą do geometrii innej strefy. Dla każdej strefy budujemy od zera
   grupy równoczesne, krawędzie i najwcześniejsze pozycje wątków.
   Kolejność wątku zachowujemy także wtedy, gdy tylko dwa z jego wielu
   wydarzeń należą do danej strefy. */
// Przy edycji pojedynczej strefy nie rozwiązujemy ponownie innych rozdziałów.
// Klucz obejmuje wysokości, kolumny, kolejność i relacje TYLKO danej strefy.
// Geometria sekwencji: wspólny punkt odniesienia bloku + dokładne przesunięcia
// środków poszczególnych kafelków. Nie jest to grupa równoczesności.
// Ostateczny solver kolizji: orientacja wszystkich nowych ograniczeń zgodnie
// z jednym porządkiem topologicznym gwarantuje brak cykli. Nie ma arbitralnego
// limitu prób; każde przejście dodaje co najmniej jedno nowe ograniczenie.
// Relacje i zwarte sekwencje pozostają niezmienione.
function graphFinishWireClearance(groups,baseEdges,extra,position,solve,scan){
 const indeg=new Map(groups.map(g=>[g,0])),out=new Map(groups.map(g=>[g,[]]));
 for(const e of [...baseEdges,...extra]){out.get(e.u).push(e.v);indeg.set(e.v,indeg.get(e.v)+1)}
 const ready=groups.filter(g=>!indeg.get(g)),order=[];
 while(ready.length){ready.sort((a,b)=>position.get(a)-position.get(b));const g=ready.shift();order.push(g);for(const v of out.get(g)){indeg.set(v,indeg.get(v)-1);if(!indeg.get(v))ready.push(v)}}
 if(order.length!==groups.length)return position;
 const rank=new Map(order.map((g,i)=>[g,i])),added=new Set();
 while(true){
  const batch=[];
  scan(position,(key,above,below)=>{
   if(above.u===above.v||added.has(key))return;
   const e=rank.get(above.u)<rank.get(above.v)?above:below;
   batch.push(e);added.add(key);
  });
  if(!batch.length)return position;
  extra.push(...batch);const next=solve();
  if(!next){extra.splice(extra.length-batch.length,batch.length);return position;}
  position=next;
 }
}
// Wspólna kontrola korytarzy: odstęp od rzeczywistej wysokości KAŻDEGO
// kafelka oraz od innych poziomych przewodów o wspólnym zakresie X.
// Współliniowe relacje tej samej grupy równoczesności są jednym korytarzem.
function graphScanWireCorridors(items,relations,boxes,h,find,center,requirement,emit){
 const policy=__dmImports["00-core"].GRAPH_LAYOUT_POLICY;
 const wires=[];
 for(const r of relations){
  if(r.type!=='equal')continue;
  const a=boxes.get(r.from),b=boxes.get(r.to);if(!a||!b)continue;
  const left=a.x<b.x?a:b,right=a.x<b.x?b:a;
  const lo=left.x+left.w,hi=right.x;
  if(hi<=lo+3)continue;
  wires.push({id:r.from,lo,hi,y:center(r.from)});
 }
 for(const w of wires){
  for(const id of items){
   if(find(id)===find(w.id))continue;
   const box=boxes.get(id);if(!box||box.x+box.w<=w.lo+2||box.x>=w.hi-2)continue;
   const gap=h(id)/2+policy.wireCollisionInsetPx;
   if(Math.abs(center(id)-w.y)+.001>=gap)continue;
   emit(JSON.stringify(['tile',w.id,id]),requirement(w.id,id,gap),requirement(id,w.id,gap));
  }
 }
 for(let i=0;i<wires.length;i++)for(let j=i+1;j<wires.length;j++){
  const a=wires[i],b=wires[j];
  if(find(a.id)===find(b.id)||Math.min(a.hi,b.hi)-Math.max(a.lo,b.lo)<=2)continue;
  const gap=policy.wireLineGapPx;
  if(Math.abs(a.y-b.y)+.001>=gap)continue;
  emit(JSON.stringify(['wire',a.id,b.id]),requirement(a.id,b.id,gap),requirement(b.id,a.id,gap));
 }
}
// Jeśli zwarty blok blokuje korytarz, równość pozostaje twarda, lecz
// odstęp sekwencji staje się minimum (0), a nie sztywnym przesunięciem.
function graphStretchSequenceCenters(orders,relations,h,boxes,initial,find){
 const items=[...orders.values()].flat(),groups=[...new Set(items.map(find))];
 const members=new Map(groups.map(g=>[g,[]]));for(const id of items)members.get(find(id)).push(id);
 const nodeGap=__dmImports["20-motion-camera"].GRAPH_NODE_GAP;
 const seq=new Set(relations.filter(r=>r.type==='sequence').map(r=>JSON.stringify([r.from,r.to])));
 const edgeMap=new Map(),extra=[];
 const requirement=(a,b,gap)=>({u:find(a),v:find(b),gap});
 const add=(a,b,gap)=>{const e=requirement(a,b,gap),key=JSON.stringify([e.u,e.v]);const old=edgeMap.get(key);if(!old||old.gap<gap)edgeMap.set(key,e)};
 for(const order of orders.values())for(let i=1;i<order.length;i++){
  const a=order[i-1],b=order[i];add(a,b,(h(a)+h(b))/2+(seq.has(JSON.stringify([a,b]))?0:nodeGap));
 }
 for(const r of relations)if(r.type==='before')add(r.from,r.to,(h(r.from)+h(r.to))/2+nodeGap);
 const edges=[...edgeMap.values()];
 const solve=()=>{
  const indeg=new Map(groups.map(g=>[g,0])),out=new Map(groups.map(g=>[g,[]]));
  const y=new Map(groups.map(g=>[g,Math.max(...members.get(g).map(id=>h(id)/2))]));
  for(const e of [...edges,...extra]){if(e.u===e.v)return null;out.get(e.u).push(e);indeg.set(e.v,indeg.get(e.v)+1)}
  const ready=groups.filter(g=>!indeg.get(g));for(let i=0;i<ready.length;i++){const g=ready[i];for(const e of out.get(g)){y.set(e.v,Math.max(y.get(e.v),y.get(g)+e.gap));indeg.set(e.v,indeg.get(e.v)-1);if(!indeg.get(e.v))ready.push(e.v)}}
  return ready.length===groups.length?y:null;
 };
 // Porządek topologiczny według dotychczasowego układu: gwarantuje, że
 // nowe ograniczenia odstępu nie stworzą cyklu w chronologii.
 let y=new Map(groups.map(g=>[g,initial.get(members.get(g)[0])]));
 y=graphFinishWireClearance(groups,edges,extra,y,solve,(positions,emit)=>{
  graphScanWireCorridors(items,relations,boxes,h,find,id=>positions.get(find(id)),requirement,emit);
 });
 return new Map(items.map(id=>[id,y.get(find(id))]));
}
function graphSequenceCenters(orders,relations,h,boxes,stretchPass=0){
 const topology=(0,__dmImports["05-validation"].graphSequenceTopology)(orders,relations),{items,find,groups,links}=topology;
 const adjacency=new Map(items.map(id=>[id,[]]));
 for(const r of relations){if(!adjacency.has(r.from)||!adjacency.has(r.to)||r.type==='before')continue;
  const delta=r.type==='sequence'?(h(r.from)+h(r.to))/2:0;
  adjacency.get(r.from).push([r.to,delta]);adjacency.get(r.to).push([r.from,-delta]);
 }
 const offsets=new Map(),members=new Map(groups.map(g=>[g,[]]));
 for(const id of items)members.get(find(id)).push(id);
 for(const list of members.values()){const first=list[0],queue=[first];offsets.set(first,0);for(let i=0;i<queue.length;i++)for(const [next,delta] of adjacency.get(queue[i]))if(!offsets.has(next)){offsets.set(next,offsets.get(queue[i])+delta);queue.push(next)}}
 const minimum=new Map(groups.map(g=>[g,Math.max(...members.get(g).map(id=>h(id)/2-offsets.get(id)))]));
 const edges=new Map();
 const requirement=(a,b,gap)=>({u:find(a),v:find(b),gap:offsets.get(a)-offsets.get(b)+gap});
 const add=(a,b)=>{const e=requirement(a,b,(h(a)+h(b))/2+__dmImports["20-motion-camera"].GRAPH_NODE_GAP),key=e.u+'>'+e.v;const prior=edges.get(key);if(!prior||prior.gap<e.gap)edges.set(key,e)};
 for(const order of orders.values())for(let i=1;i<order.length;i++)if(!links.has(order[i-1]))add(order[i-1],order[i]);
 for(const r of relations)if(r.type==='before')add(r.from,r.to);
 const extra=[];
 const solve=()=>{
  const indeg=new Map(groups.map(g=>[g,0])),out=new Map(groups.map(g=>[g,[]])),position=new Map(minimum);
  for(const e of [...edges.values(),...extra]){if(e.u===e.v)return null;out.get(e.u).push(e);indeg.set(e.v,indeg.get(e.v)+1)}
  const ready=groups.filter(g=>!indeg.get(g));for(let i=0;i<ready.length;i++){const u=ready[i];for(const e of out.get(u)){position.set(e.v,Math.max(position.get(e.v),position.get(u)+e.gap));indeg.set(e.v,indeg.get(e.v)-1);if(!indeg.get(e.v))ready.push(e.v)}}
  return ready.length===groups.length?position:null;
 };
 let y=solve();if(!y)throw Error('Nierozwiązywalna geometria sekwencji');
 const center=(id,positions=y)=>positions.get(find(id))+offsets.get(id);
 const cost=positions=>Math.max(...items.map(id=>center(id,positions)+h(id)/2));
 // Zachowaj istniejącą zasadę omijania poziomych przewodów, ale przesuwaj
 // całe sztywne bloki. Jeżeli obie strony są niedopuszczalne, nie rozrywaj sekwencji.
 const handled=new Set();
 for(let pass=0;pass<Math.min(80,items.length*2);pass++){
  let changed=false;
  for(const r of relations){if(r.type!=='equal')continue;const a=boxes.get(r.from),b=boxes.get(r.to);if(!a||!b)continue;const left=a.x<b.x?a:b,right=a.x<b.x?b:a;if(right.x<=left.x+left.w+3)continue;
   for(const id of items){if(find(id)===find(r.from))continue;const box=boxes.get(id);if(!box||box.x+box.w<=left.x+left.w+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCandidateInsetPx||box.x>=right.x-__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCandidateInsetPx||Math.abs(center(id)-center(r.from))>=h(id)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx)continue;
    const key=r.from+'|'+r.to+'|'+id;if(handled.has(key))continue;handled.add(key);
    const choices=[];for(const e of [requirement(r.from,id,h(id)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx),requirement(id,r.from,h(id)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx)]){extra.push(e);const trial=solve();extra.pop();if(trial)choices.push({e,trial,score:cost(trial)})}
    if(!choices.length)continue;choices.sort((a,b)=>a.score-b.score);extra.push(choices[0].e);y=choices[0].trial;changed=true;break;
   }
   if(changed)break;
  }
  if(!changed)break;
 }
 // Nie wyginaj przewodu, jeżeli przeszkodę można odsunąć jako niezależny blok.
 y=graphFinishWireClearance(groups,[...edges.values()],extra,y,solve,(positions,emit)=>{
  graphScanWireCorridors(items,relations,boxes,h,find,id=>center(id,positions),requirement,emit);
 });
 const initial=new Map(items.map(id=>[id,center(id)]));
 // Weryfikacja również wewnątrz bloku sztywnego: poprzedni skaner
 // pomijał takie kolizje, ponieważ całe sekwencje miały jeden identyfikator.
 let blocked=false;
 graphScanWireCorridors(items,relations,boxes,h,topology.equalityFind,id=>initial.get(id),(a,b,gap)=>({u:topology.equalityFind(a),v:topology.equalityFind(b),gap}),()=>{blocked=true});
 if(!blocked||stretchPass>=24)return initial;
 const relaxed=graphStretchSequenceCenters(orders,relations,h,boxes,initial,topology.equalityFind);
 const equalEndpoints=new Set(relations.filter(r=>r.type==='equal').flatMap(r=>[r.from,r.to]));
 let stretched=false;
 for(const r of relations){
  if(r.type!=='sequence')continue;
  const gap=relaxed.get(r.to)-relaxed.get(r.from)-(h(r.from)+h(r.to))/2;
  if(!(gap>.01))continue;
  // Prefer an unanchored interior tile: it extends the block without moving
  // either horizontal connection away from the actual tile centre.
  const id=!equalEndpoints.has(r.from)?r.from:!equalEndpoints.has(r.to)?r.to:r.from;
  const box=boxes.get(id);if(!box)continue;
  const increase=Math.ceil(gap*(equalEndpoints.has(id)?2:1));
  box.h+=increase;stretched=true;
 }
 if(stretched&&stretchPass<24)return graphSequenceCenters(orders,relations,h,boxes,stretchPass+1);
 // Preserve rigid offsets even if a geometric constraint cannot be fulfilled.
 return initial;
}
const graphLocalZoneMemo=new Map();
function graphChapterLocalCenters(graph,boxes,relations,zones,h){
 const centers=new Map(),idsByZone=new Map();
 for(const id of graph.items){
  const zone=zones.get(id)??0;
  if(!idsByZone.has(zone))idsByZone.set(zone,[]);
  idsByZone.get(zone).push(id);
 }
 // Usuń nieistniejące strefy, także po cofnięciu lub usunięciu rozdziału.
 for(const zone of graphLocalZoneMemo.keys())if(!idsByZone.has(zone))graphLocalZoneMemo.delete(zone);
 const localOrderByZone=new Map(),localRelationsByZone=new Map();
 const tracks=(0,__dmImports["10-validation-storage"].visibleTracks)();
 for(const track of tracks){
  for(const id of (0,__dmImports["20-motion-camera"].graphOrder)(track.id)){
   const zone=zones.get(id)??0;
   let order=localOrderByZone.get(zone);
   if(!order){order=new Map();localOrderByZone.set(zone,order)}
   if(!order.has(track.id))order.set(track.id,[]);
   order.get(track.id).push(id);
  }
 }
 for(const relation of relations){
  const zone=zones.get(relation.from);
  if(zone===undefined||zone!==zones.get(relation.to))continue;
  if(!localRelationsByZone.has(zone))localRelationsByZone.set(zone,[]);
  localRelationsByZone.get(zone).push(relation);
 }
 for(const [zone,ids] of idsByZone){
  if(!ids.length)continue;
  const orderByTrack=localOrderByZone.get(zone)||new Map();
  const localTracks=tracks.map(t=>[t.id,orderByTrack.get(t.id)||[]]);
  const localRelations=localRelationsByZone.get(zone)||[];
  const signature=JSON.stringify([__dmImports["10-validation-storage"].compactView,__dmImports["20-motion-camera"].GRAPH_NODE_GAP,
   ids.map(id=>[id,h(id),boxes.get(id)?.x,boxes.get(id)?.w]),
   localTracks,localRelations.map(r=>[r.from,r.to,r.type])]);
  const stored=graphLocalZoneMemo.get(zone);
  if(stored?.signature===signature&&!localRelations.some(r=>r.type==='sequence')){
   for(const id of ids)centers.set(id,stored.centers.get(id));
   continue;
  }
  const remember=()=>graphLocalZoneMemo.set(zone,{signature,centers:new Map(ids.map(id=>[id,centers.get(id)]))});
  // Jeden cache-entry na strefę; nie przechowujemy starych projektów.
  if(graphLocalZoneMemo.size>Math.max(50,idsByZone.size*2))graphLocalZoneMemo.clear();
  if(localRelations.some(r=>r.type==='sequence')){
   if(__dmImports["10-validation-storage"].compactView){const joined=new Set(localRelations.filter(r=>r.type==='sequence').map(r=>r.from));for(const order of orderByTrack.values()){let cursor=0;for(const id of order){centers.set(id,cursor+h(id)/2);cursor+=h(id)+(joined.has(id)?0:__dmImports["20-motion-camera"].GRAPH_NODE_GAP)}}}
   else for(const [id,y] of graphSequenceCenters(orderByTrack,localRelations,h,boxes))centers.set(id,y);
   remember();continue;
  }
  const parent=new Map(ids.map(id=>[id,id]));
  const find=id=>{let p=id;while(p!==parent.get(p))p=parent.get(p);
   while(id!==p){const next=parent.get(id);parent.set(id,p);id=next}return p};
  for(const r of localRelations){
   if(r.type==='equal'){
    const a=find(r.from),b=find(r.to);if(a!==b)parent.set(a,b);
   }
  }
  const keys=[...new Set(ids.map(find))],members=new Map(keys.map(g=>[g,[]]));
  for(const id of ids)members.get(find(id)).push(id);
  const localEdges=[],localDesired=new Map();
  for(const track of tracks){
   const seq=orderByTrack.get(track.id)||[];
   // Własny początek wątku w tej strefie, bez centrowania.
   let cursor=0;
   for(let i=0;i<seq.length;i++){
    const id=seq[i];localDesired.set(id,cursor+h(id)/2);cursor+=h(id)+__dmImports["20-motion-camera"].GRAPH_NODE_GAP;
    if(i>0)localEdges.push([seq[i-1],id]);
   }
  }
  // Stosy są osobnym sposobem prezentacji: zachowują lokalne odstępy
  // w wątku, lecz nie próbują wyrównywać relacji między kolumnami.
  if(__dmImports["10-validation-storage"].compactView){
   for(const id of ids)centers.set(id,localDesired.get(id)??0);
   remember();continue;
  }
  const edges=[],edgeByPair=new Map();
  const addEdge=(a,b)=>{
   const u=find(a),v=find(b);
   if(u===v)return;
   const gap=(h(a)+h(b))/2+__dmImports["20-motion-camera"].GRAPH_NODE_GAP,key=u+'|'+v;
   const previous=edgeByPair.get(key);
   if(previous){previous.gap=Math.max(previous.gap,gap);return}
   const edge={u,v,gap};edges.push(edge);edgeByPair.set(key,edge);
  };
  for(const [a,b] of localEdges)addEdge(a,b);
  for(const r of localRelations){
   if(r.type==='before')addEdge(r.from,r.to);
  }
  const extra=[];
  const solve=()=>{
   const arcs=[...edges,...extra],out=new Map(keys.map(g=>[g,[]])),indeg=new Map(keys.map(g=>[g,0]));
   for(const e of arcs){out.get(e.u).push(e.v);indeg.set(e.v,indeg.get(e.v)+1)}
   const ready=keys.filter(g=>indeg.get(g)===0),topo=[];
   for(let i=0;i<ready.length;i++){
    const g=ready[i];topo.push(g);
    for(const v of out.get(g)){indeg.set(v,indeg.get(v)-1);if(indeg.get(v)===0)ready.push(v)}
   }
   if(topo.length!==keys.length)return null;
   return (0,__dmImports["30-graph-solver"].graphSolveVertical)(members,{groups:keys,arcs,topo},h,'top');
  };
  let y=solve();
  // Globalny walidator powinien już odrzucić cykle. Awaryjnie nie
  // wychodzimy poza granice własnego obszaru, gdy import jest uszkodzony.
  if(!y){for(const id of ids)centers.set(id,localDesired.get(id)??0);remember();continue}
  // Lokalna kompakcja: kafelki nie mogą rozpychać sąsiednich stref.
  // Przy poziomej relacji równoczesności szukamy wspólnej strony dla
  // WSZYSTKICH bliskich, niezależnych kafelków na odcinku połączenia.
  // Poprzedni algorytm rozstrzygał kolizje kolejno; przy tym samym łączu
  // B8 lądowało poniżej, a C8 w połowie wysokości bez żadnej relacji.
  const equals=localRelations.filter(r=>r.type==='equal');
  const groupHeights=new Map(keys.map(g=>[g,Math.max(...members.get(g).map(h))]));
  const groupHeight=g=>groupHeights.get(g);
  const groupX=g=>{
   const list=members.get(g).map(id=>boxes.get(id)).filter(Boolean);
   return list.reduce((sum,box)=>sum+box.x+box.w/2,0)/Math.max(1,list.length);
  };
  const xByGroup=new Map(keys.map(g=>[g,groupX(g)]));
  const trackSlack=trial=>localEdges.reduce((sum,[a,b])=>{
   const required=(h(a)+h(b))/2+__dmImports["20-motion-camera"].GRAPH_NODE_GAP;
   return sum+Math.max(0,trial.get(find(b))-trial.get(find(a))-required);
  },0);
  const spanOf=trial=>{
   const lo=Math.min(...ids.map(id=>trial.get(find(id))-h(id)/2));
   const hi=Math.max(...ids.map(id=>trial.get(find(id))+h(id)/2));
   return hi-lo;
  };
  // Bliskie wizualnie kafelki w różnych kolumnach otrzymują miękką
  // preferencję wspólnej wysokości. NIE tworzy to relacji chronologicznej.
  // Pary do miękkiego wyrównania liczymy raz, nie przy każdej próbie.
  const alignmentPairs=[], nearestByX=new Map();
  for(const g of keys){
   const x=xByGroup.get(g);
   if(nearestByX.has(x)){const best=nearestByX.get(x);if(best!==null)alignmentPairs.push([g,best]);continue}
   let best=null,dist=Infinity;
   for(const other of keys){
    if(other===g)continue;
    const dx=Math.abs(xByGroup.get(g)-xByGroup.get(other));
    if(dx<__dmImports["00-core"].GRAPH_LAYOUT_POLICY.nearestColumnMinPx||dx>=dist)continue;
    best=other;dist=dx;
   }
   nearestByX.set(x,best);
   if(best!==null)alignmentPairs.push([g,best]);
  }
  const nearbyAlignment=trial=>alignmentPairs.reduce((sum,[a,b])=>
   sum+Math.min(__dmImports["00-core"].GRAPH_LAYOUT_POLICY.alignmentMaxDifferencePx,Math.abs(trial.get(a)-trial.get(b))),0)/2;
  const score=(trial,reference)=>{
   const displacement=keys.reduce((sum,g)=>sum+Math.abs(trial.get(g)-reference.get(g)),0)/keys.length;
   return spanOf(trial)+trackSlack(trial)*__dmImports["00-core"].GRAPH_LAYOUT_POLICY.slackWeight+nearbyAlignment(trial)*__dmImports["00-core"].GRAPH_LAYOUT_POLICY.alignmentWeight+displacement*__dmImports["00-core"].GRAPH_LAYOUT_POLICY.displacementWeight;
  };
  // Reachability is queried for many candidate pairs during alignment.
  // Build outgoing adjacency once per committed set of additional constraints;
  // memoize all destinations from each source rather than scanning every edge
  // for every question. Temporary trial edges are removed before reach() runs.
  let reachVersion=-1,reachAdjacency=null;
  const reachBySource=new Map();
  const reach=(from,to)=>{
   if(from===to)return true;
   if(reachVersion!==extra.length){
    reachVersion=extra.length;
    reachAdjacency=new Map(keys.map(g=>[g,[]]));
    for(const e of edges)reachAdjacency.get(e.u).push(e.v);
    for(const e of extra)reachAdjacency.get(e.u).push(e.v);
    reachBySource.clear();
   }
   let reachable=reachBySource.get(from);
   if(!reachable){
    reachable=new Set();const stack=[from];
    while(stack.length){
     for(const destination of reachAdjacency.get(stack.pop())||[]){
      if(!reachable.has(destination)){
       reachable.add(destination);
       stack.push(destination);
      }
     }
    }
    reachBySource.set(from,reachable);
   }
   return reachable.has(to);
  };
  // Linia „równo” przebiega przez środek kafelków końcowych, nie przez
  // ich dolną/górną krawędź. Odległość przeszkody od linii zależy więc
  // tylko od połowy JEJ wysokości + wspólnego GRAPH_NODE_GAP.
  // Wysoki drugi koniec relacji (np. F6) nie może zwiększać tego odstępu.
  const added=new Set();
  for(let pass=0;pass<Math.min(__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireAvoidanceMaxPasses,ids.length+4);pass++){
   let changed=false;
   for(const r of equals){
    const a=boxes.get(r.from),b=boxes.get(r.to);if(!a||!b)continue;
    const left=a.x<b.x?a:b,right=a.x<b.x?b:a;
    const xStart=left.x+left.w,xEnd=right.x;
    if(xEnd<=xStart+3)continue;
    const wire=find(r.from),wireCenter=y.get(wire);
    // Grupujemy kolidujące i bliskie przeszkody wzdłuż TEGO SAMEGO
    // połączenia; dzięki temu wyrównanie nie wymaga osobnych relacji.
    const candidates=[];
    for(const g of keys){
     if(g===wire||added.has(wire+'|'+g))continue;
     const overlapping=members.get(g).some(id=>{
      const box=boxes.get(id);
      return box&&box.x+box.w>xStart+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCandidateInsetPx&&box.x<xEnd-__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCandidateInsetPx;
     });
     if(!overlapping)continue;
     const limit=groupHeight(g)/2+__dmImports["20-motion-camera"].GRAPH_NODE_GAP*__dmImports["00-core"].GRAPH_LAYOUT_POLICY.nearWireGapFactor;
     if(Math.abs(y.get(g)-wireCenter)<=limit)candidates.push(g);
    }
    const colliding=candidates.filter(g=>
     Math.abs(y.get(g)-wireCenter)<groupHeight(g)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx
    );
    if(!colliding.length)continue;
    const cohorts=[];
    const addTrial=(chosen)=>{
     if(!chosen.length)return;
     extra.push(...chosen);
     const trial=solve();
     extra.splice(extra.length-chosen.length,chosen.length);
     if(trial)cohorts.push({chosen,trial,cost:score(trial,y)});
    };
    // Jeden wybór strony dla całego bliskiego zespołu.
    for(const below of [true,false]){
     const chosen=[];
     let valid=true;
     for(const g of candidates){
      const upper=below?wire:g,lower=below?g:wire;
      if(reach(lower,upper)){valid=false;break}
      chosen.push({u:upper,v:lower,gap:groupHeight(g)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx,wire,obstacle:g});
     }
     if(valid)addTrial(chosen);
    }
    // Jeżeli poprzednik chronologiczny blokuje wariant "wszyscy poniżej",
    // pozostaw go powyżej, a niezależne przeszkody przenieś pod linię.
    if(candidates.some(g=>reach(g,wire))){
     const chosen=candidates.map(g=>reach(g,wire)?{u:g,v:wire,gap:groupHeight(g)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx,wire,obstacle:g}:{u:wire,v:g,gap:groupHeight(g)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx,wire,obstacle:g});
     const count=cohorts.length;addTrial(chosen);
     // Preferuj wcześniej położone wiązanie, jeśli da się je zachować.
     if(cohorts.length>count&&cohorts[count].trial.get(wire)<y.get(wire)+0.001){
      cohorts[count].cost=-Infinity;
     }
    }
    // Jeżeli wspólny wariant jest niemożliwy przez istniejącą
    // chronologię, pozostaje bezpieczny fallback dla jednej kolizji.
    if(!cohorts.length){
     const g=colliding[0];
     for(const below of [true,false]){
      const upper=below?wire:g,lower=below?g:wire;
      if(!reach(lower,upper))addTrial([{u:upper,v:lower,gap:groupHeight(g)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx,wire,obstacle:g}]);
     }
    }
    if(!cohorts.length)continue;
    cohorts.sort((a,b)=>a.cost-b.cost);
    const best=cohorts[0];
    extra.push(...best.chosen);
    for(const edge of best.chosen)added.add(wire+'|'+(edge.u===wire?edge.v:edge.u));
    y=best.trial;changed=true;break;
   }
   if(!changed)break;
  }
  // Solver top zwraca najwcześniejsze pozycje dopuszczalne przez łuki.
  // Nie przesuwamy ich do mediany ani środka strefy.
  // Końcowy warunek bezpieczeństwa: miękkie wyrównanie nie może
  // przesunąć kafelka na odcinek równoczesności. Sprawdzamy wynik PO
  // kompakcji, a ewentualne korekty zapisujemy jako twarde ograniczenia.
  // Dzięki temu nie powraca błąd z przecinaniem C6 przez linię A6–H3.
  for(let safeguard=0;safeguard<Math.min(__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireSafetyMaxPasses,ids.length*3);safeguard++){
   let resolved=false;
   for(const relation of equals){
    const a=boxes.get(relation.from),b=boxes.get(relation.to);
    if(!a||!b)continue;
    const left=a.x<b.x?a:b,right=a.x<b.x?b:a;
    const xStart=left.x+left.w,xEnd=right.x;
    if(xEnd<=xStart+3)continue;
    const wire=find(relation.from);
    for(const g of keys){
     if(g===wire)continue;
     if(!members.get(g).some(id=>{
      const box=boxes.get(id);
      return box&&box.x+box.w>xStart+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCandidateInsetPx&&box.x<xEnd-__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCandidateInsetPx;
     }))continue;
     if(Math.abs(y.get(g)-y.get(wire))>=groupHeight(g)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx)continue;
     const choices=[];
     const preferBelow=y.get(g)>=y.get(wire);
     for(const below of [preferBelow,!preferBelow]){
      const upper=below?wire:g,lower=below?g:wire;
      if(reach(lower,upper))continue;
      const edge={u:upper,v:lower,gap:groupHeight(g)/2+__dmImports["00-core"].GRAPH_LAYOUT_POLICY.wireCollisionInsetPx,wire,obstacle:g};
      extra.push(edge);const result=solve();extra.pop();
      if(result)choices.push({edge,result,cost:score(result,y)});
     }
     if(!choices.length)continue;
     choices.sort((a,b)=>a.cost-b.cost);
     extra.push(choices[0].edge);
     y=choices[0].result;
     resolved=true;break;
    }
    if(resolved)break;
   }
   if(!resolved)break;
  }
  // Gdy limit heurystyki został osiągnięty, dopełnij twarde ograniczenia
  // rozdzielające przewody i niezależne kafelki, zamiast zaginać przewód.
  y=graphFinishWireClearance(keys,edges,extra,y,solve,(positions,emit)=>{
   graphScanWireCorridors(ids,equals,boxes,h,find,id=>positions.get(find(id)),(a,b,gap)=>({u:find(a),v:find(b),gap}),emit);
  });
  // Każda strefa zaczyna się u góry, niezależnie od pozostałych.
  for(const id of ids)centers.set(id,y.get(find(id)));
  remember();
 }
 return centers;
}
/* Aktualizuj istniejące tła i granice rozdziałów po ID, bez niszczenia
   ich węzłów przy każdym znaku. W przeciwnym razie animacje są urywane. */
function graphPatchAbsoluteChildren(container,markup,keyOf){
 dmPatchKeyedChildren(container,markup,keyOf,(el,fresh)=>{
  el.style.cssText=fresh.style.cssText;
  if(el.className!==fresh.className)el.className=fresh.className;
  if(el.innerHTML!==fresh.innerHTML&&!el.querySelector('[contenteditable="true"]'))el.innerHTML=fresh.innerHTML;
 });
}
function graphLayout(board){return dmWithCssSnapshot(()=>graphLayoutImpl(board),board);}
function graphLayoutImpl(board){
 const allNodes=[...board.querySelectorAll('.graph-node')];
 let graph;
 try{graph=(0,__dmImports["20-motion-camera"].graphNetwork)((0,__dmImports["20-motion-camera"].graphPairs)(),(0,__dmImports["10-validation-storage"].visibleTracks)())}catch{return}
 __dmImports["20-motion-camera"].graphRailNetwork=graph;
 const visibleIds=new Set(graph.items);
 const relations=(0,__dmImports["20-motion-camera"].graphPairs)().filter(r=>visibleIds.has(r.from)&&visibleIds.has(r.to));
 // Globalny graf służy tylko do uzgodnienia stref i walidacji.
 // Geometria każdej strefy jest liczona wyłącznie z jej własnych kafelków.
 const zones=(0,__dmImports["20-motion-camera"].graphChaptersVisible)()?(0,__dmImports["20-motion-camera"].graphChapterZones)(graph):new Map(graph.items.map(id=>[id,0]));
 const localColumns=document.documentElement.dataset.columnMode==='2'&&(0,__dmImports["20-motion-camera"].graphChaptersVisible)();
 const columnPlans=new Map(),tracks=(0,__dmImports["10-validation-storage"].visibleTracks)();
 const motion=__dmImports["20-motion-camera"];
 const trackWidth=motion.FULL_TRACK_WIDTH();
 const columnGap=localColumns?dmCssLength('--dm-graph-local-column-gap'):motion.columnGap(),leadingInset=motion.BOARD_INSET()+columnGap;
 board.classList.toggle('graph-local-columns',localColumns);
 if(localColumns){
  const usedByZone=new Map();for(const node of allNodes){const z=zones.get(node.dataset.graphEvent)??0;if(!usedByZone.has(z))usedByZone.set(z,new Set());usedByZone.get(z).add(node.dataset.graphTrack);}
  const project=__dmImports["06-core-state"].state;
  for(let i=0;i<(project.graphChapters?.length||0);i++){const ch=project.graphChapters[i];const pinned=dmPins(project,ch.id);if(!usedByZone.has(dmZone.chapter(i)))usedByZone.set(dmZone.chapter(i),new Set());for(const trackId of pinned)usedByZone.get(dmZone.chapter(i)).add(trackId);}
  for(const [z,used] of usedByZone){let x=leadingInset;const plan=new Map();for(const t of tracks){if(!used.has(t.id))continue;plan.set(t.id,{track:t,x,w:trackWidth});x+=trackWidth+columnGap;}columnPlans.set(z,plan);}
  const nodeInset=dmCssLength('--dm-graph-local-node-inset');
  for(const node of allNodes){
   const col=columnPlans.get(zones.get(node.dataset.graphEvent)??0)?.get(node.dataset.graphTrack);
   if(!col)continue;
   node.style.left=(col.x+nodeInset)+'px';
   node.style.width=Math.max(0,col.w-2*nodeInset)+'px';
  }
 }
 // Measure wrapping after putting every tile at its final column width.
 for(const node of allNodes)node.querySelector('.tile')?.style.removeProperty('min-height');
 const minNodeHeight=dmCssLength('--dm-graph-node-min-height'),unmeasuredHeight=dmCssLength('--dm-graph-node-unmeasured-height');
 const boxes=new Map(allNodes.map(node=>[node.dataset.graphEvent,{node,h:Math.max(minNodeHeight,node.offsetHeight||node.getBoundingClientRect().height/(node.currentCSSZoom||1)||unmeasuredHeight),w:node.offsetWidth,x:node.offsetLeft}]));
 const missingHeight=dmCssLength('--dm-graph-node-missing-height'),h=id=>boxes.get(id)?.h||missingHeight;
 const localCenters=graphChapterLocalCenters(graph,boxes,relations,zones,h);
 for(const {node,h:height} of boxes.values()){const tile=node.querySelector('.tile');if(tile&&height>node.offsetHeight+.01)tile.style.minHeight=height+'px';}
 const centerOf=id=>localCenters.get(id)??0;
 const ids=[...boxes.keys()];
 const sc=__dmImports["00-core"].root.querySelector('.upper-scroll');
 let height=0,sections=[];
 const layer=board.querySelector('.graph-chapter-layers');
 if((0,__dmImports["20-motion-camera"].graphChaptersVisible)()&&layer){
  const lastZone=dmZone.last(__dmImports["06-core-state"].state.graphChapters.length);
  const zoneMemberIds=Array.from({length:lastZone+1},()=>[]);
  for(const id of ids){const zone=zones.get(id)??0;if(zoneMemberIds[zone])zoneMemberIds[zone].push(id)}
  const groups=zoneMemberIds.map((memberIds,z)=>({z,ids:memberIds}));
  let cursor=0; // Obie skrajne przerwy są rzeczywistymi strefami drop (0 i ostatnia).
  for(const section of groups){
   const {z,ids:members}=section;
   // Nie pomijamy pustych przerw na początku i końcu: można tam upuścić pojedyncze wydarzenie.
   const topY=members.length?Math.min(...members.map(id=>centerOf(id)-h(id)/2)):0;
   const bottomY=members.length?Math.max(...members.map(id=>centerOf(id)+h(id)/2)):0;
   const span=members.length?bottomY-topY:0;
   const isChapter=dmZone.isChapter(z);
   const isInnerGap=!isChapter&&z>0&&z<lastZone;
   // Między pasami pozostaje minimum miejsca na wstawienie rozdziału.
   // Większy odstęp występuje tylko, gdy są w nim faktycznie kafelki.
   // W przerwie z wydarzeniami zostawiamy miejsce na dwa okrągłe
   // przyciski przy krawędziach. W pustej przerwie mieści się tylko jeden.
   // Zachowujemy marginesy stref; najwcześniejszy kafelek zaczyna się
   // przy górnej krawędzi dostępnej przestrzeni.
   const basePadding=isChapter?dmCssLength('--dm-graph-chapter-padding'):__dmImports["20-motion-camera"].GRAPH_NODE_GAP;
   const topPadding=basePadding+(localColumns&&members.length?dmCssLength('--dm-graph-local-header-reserve'):0);
   const bottomPadding=basePadding;
   const minimum=isChapter?(localColumns?dmCssLength('--dm-graph-local-chapter-min-height'):dmCssLength('--dm-graph-chapter-min-height')):isInnerGap?(members.length?2*__dmImports["20-motion-camera"].GRAPH_NODE_GAP:__dmImports["20-motion-camera"].GRAPH_NODE_GAP):__dmImports["20-motion-camera"].GRAPH_NODE_GAP;
   const sectionHeight=Math.ceil(Math.max(minimum,span+(members.length?topPadding+bottomPadding:0)));
   section.top=cursor;section.height=sectionHeight;
   for(const id of members){
    const info=boxes.get(id);
    info.node.dataset.graphZone=String(z);
    info.node.style.top=(cursor+topPadding+centerOf(id)-h(id)/2-topY)+'px';
   }
   cursor+=sectionHeight;sections.push(section);
  }
  height=Math.max(cursor,(sc?.clientHeight||dmCssLength('--dm-graph-board-min-height'))-dmCssLength('--dm-graph-board-bottom-inset'),dmCssLength('--dm-graph-board-min-height')); // Ostatnia strefa zawiera miejsce na +.
  // Zapas przewijania nie przesuwa wydarzeń ani granic rozdziałów.
  // Na końcu zostawiamy co najmniej szerokość rozwiniętego wątku.
  if(ids.length){
   const lastBottom=ids.reduce((bottom,id)=>Math.max(bottom,parseFloat(boxes.get(id).node.style.top)+h(id)),0);
   const extra=Math.max(0,Math.ceil(lastBottom+trackWidth)-height);
   if(extra){
    const tail=sections[sections.length-1];tail.baseHeight=tail.height;
    tail.height+=extra;height+=extra;
   }
  }
  if(lastZone===0)sections[0].height=height;
  graphPatchAbsoluteChildren(layer,sections.map(s=>{
   const ch=dmZone.isChapter(s.z)?__dmImports["06-core-state"].state.graphChapters[dmZone.chapterIndex(s.z)]:null;
   return `<div class="graph-chapter-band dm-section-surface${ch?'':' dm-section-gap'}" data-graph-zone="${s.z}" style="top:${s.top}px;height:${s.height}px"></div>`;
  }).join(''),el=>'zone:'+el.dataset.graphZone);
  const overlay=board.closest('.graph-project')?.querySelector('.graph-chapter-overlays');
  if(overlay){
   const project=board.closest('.graph-project');
   const offset=board.getBoundingClientRect().top-project.getBoundingClientRect().top;
   graphPatchAbsoluteChildren(overlay,sections.map(section=>{
    if(dmZone.isChapter(section.z)){
     const i=dmZone.chapterIndex(section.z),ch=__dmImports["06-core-state"].state.graphChapters[i];
     return `<div class="graph-chapter-banner" style="top:${offset+section.top}px"><div class="graph-chapter-banner-chip" data-graph-chapter-header="${(0,__dmImports["00-core"].esc)(ch.id)}" tabindex="0" role="button" aria-pressed="false" aria-label="Rozdział ${i+1}: ${(0,__dmImports["00-core"].esc)(ch.name||'Bez nazwy')}. Kliknij, aby wyświetlić szczegóły; dwuklik lub F2 edytuje nazwę" title="Kliknij: opis i podsumowanie; Dwuklik: zmiana nazwy"><span class="graph-chapter-banner-index">${i+1}</span><span class="graph-chapter-banner-name" contenteditable="false" data-graph-chapter-name="${(0,__dmImports["00-core"].esc)(ch.id)}" data-placeholder="Nazwa rozdziału" spellcheck="false">${(0,__dmImports["00-core"].esc)(ch.name||'Bez nazwy')}</span></div></div>`;
    }
    return '';
   }).join(''),(el,i)=>el.querySelector('[data-graph-chapter-header]')?.dataset.graphChapterHeader||String(i));
  }
  let statsSections=sections;
  if(__dmImports["10-validation-storage"].trackFilterActive){
   try{const full=(0,__dmImports["20-motion-camera"].graphNetwork)();const allZones=(0,__dmImports["20-motion-camera"].graphChapterZones)(full);statsSections=Array.from({length:lastZone+1},(_,z)=>({z,ids:[]}));for(const id of full.items)statsSections[allZones.get(id)??0]?.ids.push(id)}catch{}
  }
  __dmImports["20-motion-camera"].graphChapterSectionData=statsSections.filter(section=>dmZone.isChapter(section.z)).map(section=>({id:__dmImports["06-core-state"].state.graphChapters[dmZone.chapterIndex(section.z)].id,ids:section.ids}));
  __dmImports["20-motion-camera"].graphGapSectionData=statsSections.filter(section=>section.z%2===0);
  (0,__dmImports["20-motion-camera"].graphSyncChapterInspector)();
  const rail=board.closest('.graph-project')?.querySelector('.graph-chapter-rail');
  if(rail){
   const project=board.closest('.graph-project');
   const offset=board.getBoundingClientRect().top-project.getBoundingClientRect().top;
   rail.style.top='0px';rail.style.height='100%';
   // Nagłówek rozdziału jest rysowany jako JEDEN wspólny pasek w overlay,
   // obejmujący 01 + szynę + 02 + 03. Szyna nie odtwarza już własnych
   // fragmentów nagłówka ani poziomych linii - zawiera wyłącznie przyciski.
   const railSize=__dmImports["20-motion-camera"].GRAPH_NODE_GAP;
   // Jeden przycisk dla pustej przerwy, dwa przy jej krańcach tylko gdy
   // zawiera nieprzypisane wydarzenia. Krawędź okręgu dotyka granicy
   // rozdziału; jego średnica jest równa szerokości szyny.
   const sectionByZone=new Map(sections.map(section=>[section.z,section]));
   const buttons=[];
   const addButton=(after,center,description,side='end')=>{
    const top=Math.round(center-railSize/2);
    buttons.push((0,__dmImports["00-core"].dmRailActionMarkup)('graph-boundary',{after,side,top,label:description}));
   };
   for(let i=0;i<=__dmImports["06-core-state"].state.graphChapters.length;i++){
    const gap=sectionByZone.get(dmZone.gap(i));
    const previous=sectionByZone.get(dmZone.chapter(i-1));
    const next=sectionByZone.get(dmZone.chapter(i));
    const description=i===0?'Wstaw pusty rozdział na początku':i===__dmImports["06-core-state"].state.graphChapters.length?'Wstaw pusty rozdział na końcu':`Wstaw pusty rozdział między rozdziałami ${i} i ${i+1}`;
    if(gap){
     const gapTop=offset+gap.top;
     const gapBottom=gapTop+gap.height;
     if(__dmImports["06-core-state"].state.graphChapters.length===0){
      addButton(-1,gapTop+railSize/2,'Dodaj pierwszy rozdział','start');
     }else if(!gap.ids.length){
      // Pusta przerwa: jeden przycisk pośrodku, styczny do obu granic.
      addButton(i-1,gapTop+(gap.baseHeight??gap.height)/2,description,'start');
     }else if(i===0){
      addButton(-1,gapBottom-railSize/2,description,'end');
     }else if(i===__dmImports["06-core-state"].state.graphChapters.length){
      addButton(i-1,gapTop+railSize/2,description,'start');
     }else{
      addButton(i-1,gapTop+railSize/2,description,'start');
      addButton(i-1,gapBottom-railSize/2,description,'end');
     }
    }else if(i===0&&next){
     // Pomijany pusty obszar przed pierwszym rozdziałem.
     addButton(-1,offset+next.top-railSize/2,description,'end');
    }else if(i===__dmImports["06-core-state"].state.graphChapters.length&&previous){
     // Pomijany pusty obszar za ostatnim rozdziałem.
     addButton(i-1,offset+previous.top+previous.height+railSize/2,description,'start');
    }
   }
   // Nie usuwaj przycisków + na każdym przeliczeniu geometrii.
   // Inaczej focus/kliknięcie/klawisz Enter zostają utracone po
   // zmianie tekstu kafelka, nawet gdy struktura rozdziałów się nie zmienia.
   dmPatchKeyedChildren(rail,buttons.join(''),el=>el.dataset.chapterAfter+'|'+el.dataset.chapterSide,(current,next)=>{
    current.style.top=next.style.top;
    current.setAttribute('aria-label',next.getAttribute('aria-label'));
   },el=>el.matches('[data-action="graph-insert-chapter"]'));
   (0,__dmImports["20-motion-camera"].graphRailSyncSelection)();
  }
 }else{
  __dmImports["20-motion-camera"].graphChapterSectionData=[];__dmImports["20-motion-camera"].graphGapSectionData=[];
  if(layer)layer.innerHTML='';
  const overlay=board.closest('.graph-project')?.querySelector('.graph-chapter-overlays');
  if(overlay)overlay.innerHTML='';
  const rail=board.closest('.graph-project')?.querySelector('.graph-chapter-rail');if(rail){rail.innerHTML='';rail.style.top='0px';rail.style.height='100%'}
  const low=ids.length?Math.min(...ids.map(id=>centerOf(id)-h(id)/2)):0;
  const high=ids.length?Math.max(...ids.map(id=>centerOf(id)+h(id)/2)):0;
  const minHeight=Math.max(dmCssLength('--dm-graph-board-min-height'),(sc?.clientHeight||dmCssLength('--dm-graph-board-min-height'))-dmCssLength('--dm-graph-board-bottom-inset')),contentHeight=high-low;
  const freePadding=dmCssLength('--dm-graph-free-padding');
  height=Math.ceil(Math.max(minHeight,contentHeight+2*freePadding,ids.length?contentHeight+freePadding+trackWidth:0));
  const shift=freePadding-low;
  for(const [id,info] of boxes){info.node.dataset.graphZone='0';info.node.style.top=(centerOf(id)+shift-info.h/2)+'px'}
 }
 const localLayer=board.querySelector('.graph-local-column-layer');
 if(localLayer){
  const esc=__dmImports["00-core"].esc;
  localLayer.innerHTML=localColumns?sections.flatMap(section=>{const top=section.top+dmCssLength(dmZone.isChapter(section.z)?'--dm-graph-local-lane-chapter-start':'--dm-graph-local-lane-start');const plan=[...(columnPlans.get(section.z)?.values()||[])];const items=plan.map(({track,x,w})=>`<div class="graph-local-lane" data-local-zone="${section.z}" data-local-track="${esc(track.id)}" style="left:${x}px;top:${top}px;width:${w}px;height:${Math.max(dmCssLength('--dm-graph-local-lane-min-height'),section.top+section.height-top)}px">${trackHeadingMarkup(track,'local')}</div>`);if(dmZone.isChapter(section.z)){const right=plan.length?Math.max(...plan.map(({x,w})=>x+w)):leadingInset;const chapter=__dmImports["06-core-state"].state.graphChapters[dmZone.chapterIndex(section.z)];items.push(`<button type="button" class="track-new graph-local-add" data-action="graph-track-picker-open" data-chapter-id="${esc(chapter.id)}" style="left:${right+columnGap}px;top:${top}px" title="dodaj lub pokaż wątek" aria-label="dodaj lub pokaż wątek">${DM_TRACK_PLUS_SVG}</button>`);}return items;}).join(''):'';
 }
 if(localColumns){
  const endReserve=dmCssLength('--dm-graph-local-end-reserve');boardW=Math.max(trackWidth+endReserve,...[...columnPlans.values()].map(plan=>plan.size*(trackWidth+columnGap)+endReserve));
  board.style.width=boardW+'px';const railContent=__dmImports["00-core"].root.querySelector('.h-rail-content');if(railContent)railContent.style.width=(boardW+2*(0,__dmImports["20-motion-camera"].horizontalScrollPadding)())+'px';
 }
 board.style.height=height+'px';
 // Nazwy pustych wątków są przyklejone do widocznego obszaru przez CSS sticky.
 const svg=board.querySelector('.graph-wires:not(.graph-wires-ghost)');svg.setAttribute('width',boardW);svg.setAttribute('height',height);svg.setAttribute('viewBox',`0 0 ${boardW} ${height}`);
 const pos=id=>{const b=boxes.get(id);return b?{x:b.node.offsetLeft,y:parseFloat(b.node.style.top),w:b.w,h:b.h,color:b.node.style.getPropertyValue('--tile-accent').trim()}:null};
 const positions=new Map([...boxes.keys()].map(id=>[id,pos(id)]));
 (0,__dmImports["20-motion-camera"].graphSyncWirePaths)(svg,positions);
}
function graphLayoutAll(previousScroll=null){
 if(!(0,__dmImports["20-motion-camera"].isGraphMode)())return;
 const board=__dmImports["00-core"].root.querySelector('.graph-board');
 const editor=board?.querySelector('.graph-node .edit-textarea');
 const editingId=editor?.closest('.graph-node')?.dataset.graphEvent;
 const snapshot=__dmImports["20-motion-camera"].graphMotionPending;
 // Zapisujemy to, co użytkownik WIDZI w bieżącej klatce, a nie
 // docelowe współrzędne poprzedniej animacji. Szybkie pisanie nie szarpie.
 const reflow=editingId&&!snapshot&&board?(0,__dmImports["20-motion-camera"].graphCaptureReflow)(board):null;
 (0,__dmImports["20-motion-camera"].graphWithReadCache)(()=>__dmImports["00-core"].root.querySelectorAll('.graph-board').forEach(graphLayout));
 const sc=__dmImports["00-core"].root.querySelector('.upper-scroll');
 if(sc&&previousScroll!==null)sc.scrollTop=previousScroll;
 const anchor=(0,__dmImports["20-motion-camera"].graphRestoreViewport)();
 __dmImports["20-motion-camera"].graphMotionPending=null;
 if(snapshot&&board)(0,__dmImports["20-motion-camera"].graphRunMotion)(board,snapshot,anchor);
 else if(reflow&&board){
  // Jeżeli kolejne mierzenie nie zmieniło żadnej pozycji ani wysokości,
  // trwającej animacji NIE WOLNO anulować. To był powód przeskoku tuż po dodaniu.
  const actuallyChanged=[...board.querySelectorAll('.graph-node[data-graph-event]')].some(node=>{
   const old=reflow.nodes.get(node.dataset.graphEvent);
   return old&&(dmMotionChanged(node.offsetLeft-old.layoutLeft,node.offsetTop-old.layoutTop,node.offsetHeight-old.layoutHeight));
  });
  if(actuallyChanged){
   for(const node of board.querySelectorAll('.graph-node')){
    const movement=__dmImports["20-motion-camera"].boardMoveAnimations.get(node);if(movement)movement.cancel();
   }
   if(__dmImports["20-motion-camera"].graphMotionFrame){cancelAnimationFrame(__dmImports["20-motion-camera"].graphMotionFrame);__dmImports["20-motion-camera"].graphMotionFrame=0}
   (0,__dmImports["20-motion-camera"].graphAnimateEditingReflow)(board,reflow,editingId);
  }
 }
 if(!__dmImports["06-core-state"].graphNavigatorClosed)(0,__dmImports["20-motion-camera"].graphNavigatorSync)();
 return anchor;
}
// Identyfikatory A1, B2 itd. są wspólną preferencją widoku; FENIKS zachowuje historyczne litery.
// Litery FENIKSA pozostają stałe; w zwykłym projekcie wynikają z kolejności kolumn. Numery
// odzwierciedlają rzeczywistą kolejność wydarzeń w każdym wątku.
const QA_GRAPH_TRACK_CODES=new Map([
 ['qa-alpha','A'],['qa-beta','B'],['qa-atlas','C'],
 ['qa-empty','D'],['qa-sabotage','E'],['qa-public','F'],
 ['qa-logistic','G'],['qa-audit','H'],['qa-unknown','I']
]);
function trackCode(trackId){
 if(__dmImports["06-core-state"].panelLayout.qaIdentifiersHidden)return '';
 const isQa=__dmImports["06-core-state"].state.tracks.some(t=>QA_GRAPH_TRACK_CODES.has(t.id));
 if(isQa&&QA_GRAPH_TRACK_CODES.has(trackId))return QA_GRAPH_TRACK_CODES.get(trackId);
 const other=isQa?__dmImports["06-core-state"].state.tracks.filter(t=>!QA_GRAPH_TRACK_CODES.has(t.id)):__dmImports["06-core-state"].state.tracks;
 const offset=isQa?QA_GRAPH_TRACK_CODES.size:0;
 let index=offset+other.findIndex(t=>t.id===trackId);
 if(index<offset)return '';
 return dmALetter(index);
}
// Shared track heading; the layout chooses only the interaction/presentation variant.
function trackHeadingMarkup(track,variant,empty=false){
 const esc=__dmImports["00-core"].esc,id=esc(track.id),name=esc(track.name),code=trackCode(track.id),prefix=code?esc(code)+' ':'';
 const style=`--track-color:${(0,__dmImports["09-storage-state"].safeProjectColor)(track.color)}`;
 const selection=`data-track-drag="${id}" data-select="track" data-select-id="${id}"`;
 const edit=(cls,content)=>`<span${cls?' class="'+cls+'"':''} data-edit="track" data-id="${id}">${content}</span>`;
 const badge=code?`<span class="qa-track-prefix" aria-hidden="true">${prefix}</span>`:'';
 if(variant==='compact')return `<div class="compact-trackname" style="${style}" title="${name}">${prefix}${name}</div>`;
 if(variant==='local')return `<div class="compact-trackname graph-local-trackname" ${selection} style="${style}" title="${name}">${edit('editable',prefix+name)}</div>`;
 if(variant==='horizontal')return `<div class="flip-title" style="${style}" ${selection}>${badge}${edit('',name)}</div>`;
 const content=empty?`<span class="track-options${code?' qa-track-empty-code':''}" aria-hidden="true">${code||'⋮'}</span>`:`<span class="qa-track-label">${badge}${edit('editable',name)}</span>`;
 return `<div class="track-head ${empty?'is-empty':''}" style="${style}" ${selection} title="wątek">${content}</div>`;
}
// Binding names remain distinct because descriptions belong to different models.
function chapterDescriptionMarkup(kind,id,value,index){
 const esc=__dmImports["00-core"].esc;
 const binding=kind==='project'?'data-graph-desc="1" placeholder="Opis projektu…"':kind==='graph'?`data-graph-chapter-desc="${esc(id)}" aria-label="Opis rozdziału ${index+1}"`:`data-desc="${esc(id)}" placeholder=" " aria-label="Opis sekcji"`;
 return `<textarea class="chapter-desc" ${binding}>${esc(value||'')}</textarea>`;
}
function graphChapter(){
 const certainty=(0,__dmImports["20-motion-camera"].graphPlacementCertainty)();
 const sequencePrev=new Set((0,__dmImports["20-motion-camera"].graphRelationList)().filter(r=>r.type==='sequence').map(r=>r.to)),sequenceNext=new Set((0,__dmImports["20-motion-camera"].graphRelationList)().filter(r=>r.type==='sequence').map(r=>r.from));
 const gap=(0,__dmImports["20-motion-camera"].columnGap)(),tracks=(0,__dmImports["10-validation-storage"].visibleTracks)();let x=(0,__dmImports["20-motion-camera"].BOARD_INSET)()+widths[0]+gap;
  const lanes=tracks.map((t,i)=>{
   const left=x,wide=widths[i+1];x+=wide+gap;
   return wide===(0,__dmImports["20-motion-camera"].EMPTY_TRACK_WIDTH)()?'':`<div class="graph-lane" data-graph-track="${(0,__dmImports["00-core"].esc)(t.id)}" style="left:${left}px;width:${wide}px;--track-color:${(0,__dmImports["09-storage-state"].safeProjectColor)(t.color)}" title="${(0,__dmImports["00-core"].esc)(t.name)}"></div>`;
  }).join('');
 x=(0,__dmImports["20-motion-camera"].BOARD_INSET)()+widths[0]+gap;
 const nodes=tracks.map((t,i)=>{
  const left=x;x+=widths[i+1]+gap;const laneWidth=widths[i+1];
  const prefix=trackCode(t.id);
  return (0,__dmImports["20-motion-camera"].graphOrder)(t.id).map((id,index)=>{
   const status=certainty.get(id);
   // Nie przypisuj pewności bez dowodu (np. uszkodzony import).
   const kind=status?.kind||'uncertain';
   const statusClass=kind==='certain'?'graph-certain':'graph-uncertain';
   return `<div class="graph-node ${statusClass}${sequencePrev.has(id)?' sequence-joined-top':''}${sequenceNext.has(id)?' sequence-joined-bottom':''}" data-graph-certainty="${kind}" data-graph-event="${(0,__dmImports["00-core"].esc)(id)}" data-graph-track="${(0,__dmImports["00-core"].esc)(t.id)}" style="left:calc(${left}px + var(--dm-graph-empty-preview-inset));width:calc(${laneWidth}px - 2 * var(--dm-graph-empty-preview-inset));top:var(--dm-graph-empty-preview-top);--tile-accent:${(0,__dmImports["09-storage-state"].safeProjectColor)(t.color)}">${tileMarkup(id,t,{graph:true,code:eventCode(prefix,index)})}</div>`;
  }).join('');
 }).join('');
 return `<div class="board-shift graph-board" data-shift="board" style="width:${boardW}px;margin-top:${__dmImports["20-motion-camera"].boardCamera.topBuffer}px"><svg class="graph-wires" aria-hidden="true" width="${boardW}"></svg><div class="graph-chapter-layers" aria-label="Rozdziały grafu"></div><div class="graph-local-column-layer"></div>${trackGuidesMarkup(widths.slice(1,-1),'graph')}${lanes}${emptyLanesMarkup(true)}${nodes}</div>`;
}
const placementProgressStatuses=[['green','Dobry'],['orange','Niepewny'],['red','Zły'],['gray','Nieokreślony']];
function placementProgressContent(ids){
 const events=__dmImports["06-core-state"].state.events,{counts,total}=dmPlacementCounts([...new Set(ids)].map(id=>events[id]));
 const percentage=n=>total?Math.round(100*n/total):0;
 const describe=(status,label)=>`${label}: ${counts[status]} (${percentage(counts[status])}%)`;
 return `<div class="placement-progress-heading"><span>Ocena położenia</span><strong title="Dobry: ${counts.green} / ${total}">${percentage(counts.green)}%</strong></div>${dmPlacementBar(counts,placementProgressStatuses,describe)}`;
}
function placementProgressMarkup(ids){
 return `<div class="placement-progress" data-placement-summary-ids="${(0,__dmImports["00-core"].esc)(JSON.stringify([...new Set(ids)]))}">${placementProgressContent(ids)}</div>`;
}
function refreshPlacementSummaries(){
 for(const el of __dmImports["00-core"].root.querySelectorAll('[data-placement-summary-ids]')){
  try{el.innerHTML=placementProgressContent(JSON.parse(el.dataset.placementSummaryIds));}catch{}
 }
}
function summaryTagMarkup(id,n){
 const label=(0,__dmImports["10-validation-storage"].getTag)(id);if(!label)return '';
 const sel=__dmImports["06-core-state"].selected,esc=__dmImports["00-core"].esc;
 return `<button type="button" class="summary-tag" data-summary-label="${esc(id)}" aria-pressed="${sel?.type==='label'&&sel.id===id}">${esc(label.name)} (${n})</button>`;
}
function chapterSummaryMarkup(items,{emptyMessage='Brak wydarzeń w rozdziale.',hideEmpty=false,progressIds=null}={}){
 const {ids,counts,tags}=dmChapterSummaryData(items);
 if(!ids.length&&hideEmpty)return '';
 const progress=placementProgressMarkup(progressIds??ids);
 if(!ids.length)return progress+`<p class="empty-summary">${(0,__dmImports["00-core"].esc)(emptyMessage)}</p>`;
 return `<div class="chapter-summary-count">${ids.length} ${dmEventCountWord(ids.length)}</div>${progress}${__dmImports["06-core-state"].state.tracks.filter(t=>counts.has(t.id)).map(t=>`<div class="stat"><span><i class="dot" style="--dot:${(0,__dmImports["09-storage-state"].safeProjectColor)(t.color)}"></i>${(0,__dmImports["00-core"].esc)(t.name)}</span><strong>${counts.get(t.id)}</strong></div>`).join('')}<div class="summary-tags">${Array.from(tags.entries()).sort((a,b)=>__dmImports["10-validation-storage"].labelSorter.compare((0,__dmImports["10-validation-storage"].getTag)(a[0])?.name||'',(0,__dmImports["10-validation-storage"].getTag)(b[0])?.name||'')).map(([id,n])=>summaryTagMarkup(id,n)).join('')}</div>`;
}
function graphChapterStatsForIds(ids,itemsById,betweenChapters){
 return chapterSummaryMarkup(ids.map(id=>itemsById.get(id)).filter(Boolean),{progressIds:ids,hideEmpty:betweenChapters});
}
function graphStatsMarkup(){
 const combined={rows:__dmImports["06-core-state"].state.chapters.flatMap(c=>c.rows)};
 return chapterSummaryMarkup((0,__dmImports["10-validation-storage"].chapterItems)(combined),{emptyMessage:'Brak wydarzeń w projekcie.'});
}
function chapterPanelMarkup(side,content,{segmented=false,inactive=false}={}){
 return `<aside class="chapter-${side} dm-chapter-panel${segmented?' graph-chapter-side':''}"${inactive?' inert':''}>${content}</aside>`;
}
function graphProjectMarkup(){
 const chapters=(0,__dmImports["20-motion-camera"].graphChaptersVisible)();
 if(chapters)for(const [i,ch] of __dmImports["06-core-state"].state.graphChapters.entries()){
  if(typeof ch.desc!=='string')ch.desc=i===0?(__dmImports["06-core-state"].state.graphDescription||''):'';
 }
 const left=chapters?'':chapterDescriptionMarkup('project',null,__dmImports["06-core-state"].state.graphDescription);
 const right=chapters?'':graphStatsMarkup();
 const {leftHidden,rightHidden}=__dmImports["06-core-state"].panelLayout;
 return `<section class="chapter graph-project">${chapterPanelMarkup('left',left,{segmented:chapters,inactive:chapters&&leftHidden})}${(0,__dmImports["06-core-state"].graphRailExtraWidth)()?`${(0,__dmImports["00-core"].dmChapterRailMarkup)('body',{layout:'graph',label:chapters?'Szyna tworzenia rozdziałów':'Szyna rozdziałów - nieaktywna',inactive:!chapters})}`:''}<main class="chapter-middle" data-board-clip="1" aria-label="Graf wydarzeń: dwuklik w pustym miejscu dodaje wydarzenie">${graphChapter()}</main>${chapterPanelMarkup('right',right,{segmented:chapters,inactive:chapters&&rightHidden})}<div class="graph-chapter-overlays" aria-label="Rozdziały, opisy i podsumowania"></div><div class="graph-chapter-preview" hidden aria-hidden="true"></div>${DM_INSERTION_PREVIEW_MARKUP}</section>`;
}
let pdfDialogOpen=false;
function openPdfExportDialog(){
 if(dmTestSession)return;
 (0,__dmImports["50-ui-render"].interactionSuspendGestures)();
 pdfDialogOpen=true;(0,__dmImports["50-ui-render"].render)();
 __dmImports["00-core"].root.querySelector('[data-pdf-cancel]')?.focus({preventScroll:true});
}
function closePdfExportDialog(){
 if(!pdfDialogOpen)return;
 pdfDialogOpen=false;(0,__dmImports["50-ui-render"].render)();
 // Przycisk eksportu znajdował się w menu, które mogło zostać przebudowane.
 __dmImports["00-core"].root.querySelector('[data-action="toolbar-menu"]')?.focus({preventScroll:true});
}
function chapterActiveTracks(ch){return __dmImports["10-validation-storage"].trackFilterActive?(0,__dmImports["10-validation-storage"].visibleTracks)():__dmImports["06-core-state"].state.tracks.filter(t=>ch.rows.some(r=>(r.cells[t.id]||[]).length>0))}
function usedTracks(){const seen=new Set();for(const ch of __dmImports["06-core-state"].state.chapters)for(const r of ch.rows)for(const [t,ids] of Object.entries(r.cells))if(ids.length)seen.add(t);return seen}
let widths=[],boardW=0,gridCols='';
function calcSizing(){
 const motion=__dmImports["20-motion-camera"],prefs=__dmImports["10-validation-storage"];
 const fullTrackWidth=motion.FULL_TRACK_WIDTH(),emptyTrackWidth=motion.EMPTY_TRACK_WIDTH(),used=usedTracks();
 widths=prefs.visibleTracks().map(t=>prefs.trackFilterActive||used.has(t.id)?fullTrackWidth:emptyTrackWidth);
 widths.unshift(motion.isGraphMode()||__dmImports["06-core-state"].gridRailActive()?0:motion.GRID_COLUMNS.leadingPx);
 widths.push(motion.GRID_COLUMNS.trailingPx);
 gridCols=widths.map(w=>w+'px').join(' ');
 boardW=widths.reduce((a,b)=>a+b,0)+widths.length*motion.columnGap()+motion.GRID_COLUMNS.outerAllowancePx;
 if(prefs.compactView&&!motion.isGraphMode()){
  const maxActive=Math.max(1,...__dmImports["06-core-state"].state.chapters.map(c=>chapterActiveTracks(c).length));
  const grid=motion.COMPACT_GRID;
  boardW=grid.leadingPx+maxActive*grid.trackStridePx+grid.trailingAllowancePx;
 }
}
function tagMarkup(id){const l=(0,__dmImports["10-validation-storage"].getTag)(id);return l?`<span class="attached-tag" data-attached="${(0,__dmImports["00-core"].esc)(id)}" data-tooltip="" >${(0,__dmImports["00-core"].esc)(l.name)}</span>`:''}
const gridEventCodes=new Map();
function eventCode(prefix,index){return prefix?prefix+(index+1):'';}
function rebuildGridEventCodes(){
 gridEventCodes.clear();
 const {state,panelLayout}=__dmImports["06-core-state"];
 if((0,__dmImports["20-motion-camera"].isGraphMode)()||panelLayout.qaIdentifiersHidden)return;
 const positions=new Map(state.tracks.map(track=>[track.id,{prefix:trackCode(track.id),index:0}]));
 for(const chapter of state.chapters)for(const row of chapter.rows)for(const [trackId,ids] of Object.entries(row.cells)){
  const position=positions.get(trackId);
  if(!position)continue;
  for(const id of ids)gridEventCodes.set(id,eventCode(position.prefix,position.index++));
 }
}
function tileMarkup(id,track,{graph=false,code=gridEventCodes.get(id)}={}){
 const event=__dmImports["06-core-state"].state.events[id];
 if(!event)return '';
 const esc=__dmImports["00-core"].esc,eventId=esc(id);
 const accent=(0,__dmImports["09-storage-state"].safeProjectColor)(track.color);
 const status=['green','orange','red'].includes(event.placementStatus)?event.placementStatus:'gray';
 const outline=graph?'<svg class="graph-tile-outline" aria-hidden="true" focusable="false"><rect/></svg>':'';
 const index=code?`<span class="tile-index" aria-hidden="true">${esc(code)}</span>`:'';
 const {getTag,labelSorter}=__dmImports["10-validation-storage"];
 const tags=(event.labels||[]).length
  ?`<div class="tile-tags">${[...event.labels].sort((a,b)=>labelSorter.compare(getTag(a)?.name||'',getTag(b)?.name||'')).map(tagMarkup).join('')}</div>`:'';
 return `<article class="tile" tabindex="0" data-placement-status="${status}" data-event="${eventId}" data-select="event" data-select-id="${eventId}" style="--tile-accent:${accent}">${outline}${index}<div class="tile-text" data-edit="event" data-id="${eventId}">${esc(event.text)}</div>${tags}</article>`;
}
function slotMarkup(c,r,t){
 const events=(0,__dmImports["10-validation-storage"].cell)(r,t.id);
 return `<div class="cell${events.length?' is-occupied':''}" data-slot="1" data-ch="${(0,__dmImports["00-core"].esc)(c.id)}" data-row="${(0,__dmImports["00-core"].esc)(r.id)}" data-track="${(0,__dmImports["00-core"].esc)(t.id)}">${events.map(id=>tileMarkup(id,t)).join('')}</div>`;
}
function gapMarkup(c,i,t){return `<div class="gap-place" data-gap="1" data-ch="${(0,__dmImports["00-core"].esc)(c.id)}" data-at="${i}" data-track="${(0,__dmImports["00-core"].esc)(t.id)}"></div>`}
function emptyLanesMarkup(graph=false,bridge=false){
 const gap=(0,__dmImports["20-motion-camera"].columnGap)(),emptyTrackWidth=(0,__dmImports["20-motion-camera"].EMPTY_TRACK_WIDTH)();let left=(0,__dmImports["20-motion-camera"].BOARD_INSET)()+widths[0]+gap;
 return (0,__dmImports["10-validation-storage"].visibleTracks)().map((t,i)=>{
  const x=left;left+=widths[i+1]+gap;if(widths[i+1]!==emptyTrackWidth)return '';
  const style=`left:${x}px;width:${widths[i+1]}px;--track-color:${(0,__dmImports["09-storage-state"].safeProjectColor)(t.color)}`;
  const name=`<span class="empty-lane-name" role="button" tabindex="0" aria-label="Edytuj nazwę pustego wątku: ${(0,__dmImports["00-core"].esc)(t.name)}" data-track-drag="${(0,__dmImports["00-core"].esc)(t.id)}" data-select="track" data-select-id="${(0,__dmImports["00-core"].esc)(t.id)}" data-edit="track" data-id="${(0,__dmImports["00-core"].esc)(t.id)}" >${(0,__dmImports["00-core"].esc)(t.name)}</span>`;
  const lane=`<div class="empty-lane" data-empty-track="${(0,__dmImports["00-core"].esc)(t.id)}" style="${style}" aria-label="Pusty wątek: ${(0,__dmImports["00-core"].esc)(t.name)}">${graph||bridge?'':name}</div>`;
  // Full lane stays below wires. Only the sticky title is lifted above them.
  return bridge?lane.replace('data-empty-track=','data-empty-bridge='):graph?lane+`<div class="empty-lane-label-layer" style="${style}">${name}</div>`:lane;
 }).join('');
}
// Cienkie linie po całej wysokości wątku, także między kafelkami i w pustych chwilach.
function trackGuidesMarkup(trackWidths,layout='grid'){
 const motion=__dmImports["20-motion-camera"];
 const gap=motion.columnGap(),emptyWidth=motion.EMPTY_TRACK_WIDTH();
 const centered=layout==='graph'||(0,__dmImports["06-core-state"].gridRailActive)();
 const offset=centered?Math.round(gap/2):gap-dmCssLength('--dm-space-micro');
 let x=motion.BOARD_INSET()+(widths[0]??motion.GRID_COLUMNS.leadingPx)+gap,lines='';
 for(let i=0;i<trackWidths.length-1;i++){
  const end=x+trackWidths[i];
  if(!centered||(trackWidths[i]!==emptyWidth&&trackWidths[i+1]!==emptyWidth)){
   lines+=`<span class="dm-track-guide" style="left:${end+offset}px"></span>`;
  }
  x=end+gap;
 }
 return lines?`<div class="dm-track-guides${centered?'':' is-compact'}" aria-hidden="true">${lines}</div>`:'';
}
function compactChapter(c){
 const tracks=chapterActiveTracks(c);
 if(!tracks.length)return '<div class="compact-empty">Brak wydarzeń w tym rozdziale. Przełącz na widok pełny, aby dodawać.</div>';
 const fullTrackWidth=(0,__dmImports["20-motion-camera"].FULL_TRACK_WIDTH)();
 const leading=dmCssLength('--dm-grid-leading-width'),trailing=dmCssLength('--dm-grid-compact-end-width'),stride=dmCssLength('--dm-grid-compact-stride');
 const cols=[leading,...tracks.map(()=>fullTrackWidth),trailing].map(value=>value+'px').join(' ');
 const width=leading+tracks.length*stride+trailing;
 return `<div class="board-shift compact-board" style="width:${width}px" data-shift="board">${trackGuidesMarkup(tracks.map(()=>fullTrackWidth))}<div class="compact-trackheads" style="grid-template-columns:${cols}"><span></span>${tracks.map(t=>trackHeadingMarkup(t,'compact')).join('')}<span></span></div>${__dmImports['06-core-state'].state.migrationWork?`<div class="gaprow" style="grid-template-columns:${cols}"><span></span>${tracks.map(t=>gapMarkup(c,0,t)).join('')}<span></span></div>`:''}${c.rows.map((r,i)=>`<div class="moment" style="grid-template-columns:${cols}"><div class="timeline-gutter"></div>${tracks.map(t=>slotMarkup(c,r,t)).join('')}<span></span></div><div class="gaprow" style="grid-template-columns:${cols}"><span></span>${tracks.map(t=>gapMarkup(c,i+1,t)).join('')}<span></span></div>`).join('')}</div>`;
}
function gridChapterRailMarkup(c){
 if(!(0,__dmImports["06-core-state"].gridRailActive)())return '';
 const content=Array.from({length:c.rows.length+1},(_,at)=>(0,__dmImports["00-core"].dmRailActionMarkup)('grid-boundary',{id:c.id,at})).join('');
 return (0,__dmImports["00-core"].dmChapterRailMarkup)('body',{layout:'grid',label:'Dodaj rozdział w wybranej przerwie',content})+DM_INSERTION_PREVIEW_MARKUP;
}
let gridRailSyncFrame=0;
const gridRailResizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(()=>scheduleGridRailPositions()):null;
function watchGridRailHeights(){
 gridRailResizeObserver?.disconnect();
 if((0,__dmImports["06-core-state"].gridRailActive)())__dmImports["00-core"].root.querySelectorAll('.chapter-middle .board-shift').forEach(node=>gridRailResizeObserver?.observe(node));
}
function syncGridRailPositions(){
 if(!(0,__dmImports["06-core-state"].gridRailActive)())return;
 for(const chapter of __dmImports["00-core"].root.querySelectorAll('.upper-shell.grid-rail-integrated .chapter')){
  const rail=chapter.querySelector('.grid-chapter-rail');
  if(!rail)continue;
  if(chapter.classList.contains('is-collapsed')||chapter.matches('.migration-gap-empty:not(.dm-gap-expanded)')){
   const active=chapter.querySelector('.grid-empty-gap-plus.is-hovered');
   if(active)positionGridRailPreview(chapter,active);
   continue;
  }
  const gaps=chapter.querySelectorAll('.chapter-middle .board-shift > .gaprow');
  const origin=rail.getBoundingClientRect(),scale=rail.currentCSSZoom||1;
  for(const button of rail.querySelectorAll('.grid-rail-add')){
   const at=Number(button.dataset.at);
   const gap=gaps[at];
   if(!gap){button.hidden=true;continue}
   button.hidden=false;
   const rect=dmLayoutRect(gap.getBoundingClientRect(),origin,scale);
   const height=Math.round(rect.height);
   const y=Math.round(rect.top);
   button.style.top=y+'px';
   button.style.height=height+'px';
  }
  const active=rail.querySelector('.grid-rail-add.is-hovered:not([hidden])');
  if(active)positionGridRailPreview(chapter,active);
 }
}
function scheduleGridRailPositions(){
 if(!(0,__dmImports["06-core-state"].gridRailActive)())return;
 if(gridRailSyncFrame)cancelAnimationFrame(gridRailSyncFrame);
 gridRailSyncFrame=requestAnimationFrame(()=>{gridRailSyncFrame=0;syncGridRailPositions()});
}
function positionGridRailPreview(chapter,button){
 const rect=dmLayoutRect(button.getBoundingClientRect(),chapter.getBoundingClientRect(),chapter.currentCSSZoom||1);
 dmSetInsertionPreview(chapter,{top:rect.top-chapter.clientTop,height:rect.height});
}
function gridRailHover(button,on){
 if(!button||!(0,__dmImports["06-core-state"].gridRailActive)())return;
 const chapter=button.closest('.chapter');
 if(!chapter)return;
 if(on){
  const current=chapter.querySelector('.is-hovered:is(.grid-rail-add,.grid-empty-gap-plus)');
  if(current&&current!==button)current.classList.remove('is-hovered');
  button.classList.add('is-hovered');
  positionGridRailPreview(chapter,button);
 }else{
  if(!button.classList.contains('is-hovered'))return;
  button.classList.remove('is-hovered');
  dmSetInsertionPreview(chapter);
 }
}
function verticalChapter(c){return `<div class="board-shift" style="width:${boardW}px" data-shift="board">${emptyLanesMarkup(true)}${trackGuidesMarkup(widths.slice(1,-1))}<div class="gaprow" style="grid-template-columns:${gridCols}"><span class="grid-rail-placeholder" aria-hidden="true"></span>${(0,__dmImports["10-validation-storage"].visibleTracks)().map(t=>gapMarkup(c,0,t)).join('')}<div></div></div>${c.rows.map((r,i)=>`<div class="moment" style="grid-template-columns:${gridCols}"><span class="grid-rail-placeholder" aria-hidden="true"></span>${(0,__dmImports["10-validation-storage"].visibleTracks)().map(t=>slotMarkup(c,r,t)).join('')}<div></div></div><div class="gaprow" style="grid-template-columns:${gridCols}"><span class="grid-rail-placeholder" aria-hidden="true"></span>${(0,__dmImports["10-validation-storage"].visibleTracks)().map(t=>gapMarkup(c,i+1,t)).join('')}<div></div></div>`).join('')}</div>`}
function horizontalChapter(c){const rows=Math.max(c.rows.length,1);return `<div class="board-shift" style="width:${boardW}px" data-shift="board">${(0,__dmImports["10-validation-storage"].visibleTracks)().map(t=>`<div class="flip-track">${trackHeadingMarkup(t,'horizontal')}<div class="flip-cells" style="grid-template-columns:${Array.from({length:rows*2+1},(_,i)=>(i%2===0?'var(--dm-grid-flip-gap-width)':'var(--dm-grid-flip-cell-width)')).join(' ')}">${Array.from({length:rows+1},(_,i)=>`${gapMarkup(c,i,t).replace('gap-place','gap-place flip-gap')}${i<rows?slotMarkup(c,c.rows[i],t).replace('class="cell"','class="cell flip-cell"'):''}`).join('')}</div></div>`).join('')}</div>`}
function statsMarkup(c){return chapterSummaryMarkup((0,__dmImports["10-validation-storage"].chapterItems)(c),{hideEmpty:!!c.migrationGap})}
function chapterMarkup(c){const emptyGap=!!c.migrationGap&&!c.desc?.trim()&&!c.rows.some(r=>Object.values(r.cells).some(ids=>ids.length));const index=(0,__dmImports["10-validation-storage"].chapterIndex)(c),title=(c.name||'').trim();return `<section class="chapter grid-chapter-zone dm-section-surface ${c.migrationGap?'dm-section-gap migration-gap'+(emptyGap?' migration-gap-empty':''):''} ${__dmImports["06-core-state"].collapsedChapters.has(c.id)?'is-collapsed':''}" data-chapter="${(0,__dmImports["00-core"].esc)(c.id)}">${emptyGap?(0,__dmImports["00-core"].dmRailActionMarkup)('grid-gap',{id:c.id}):''}${chapterPanelMarkup('left',`<header class="chapter-bar ${__dmImports["06-core-state"].state.selected===c.id?'active':''}" data-ch-drag="${(0,__dmImports["00-core"].esc)(c.id)}" data-ch-target="${(0,__dmImports["00-core"].esc)(c.id)}" data-select="chapter" data-select-id="${(0,__dmImports["00-core"].esc)(c.id)}"><div class="chapter-seg left"><span class="handle" data-ch-drag="${(0,__dmImports["00-core"].esc)(c.id)}" >⠿</span><input type="checkbox" data-check="${(0,__dmImports["00-core"].esc)(c.id)}" ${__dmImports["06-core-state"].state.checks.includes(c.id)?'checked':''} aria-label="Wybierz do scalania"><button type="button" class="chapter-collapse" data-collapse="${(0,__dmImports["00-core"].esc)(c.id)}" aria-label="${__dmImports["06-core-state"].collapsedChapters.has(c.id)?'Rozwiń':'Zwiń'} ${(0,__dmImports["00-core"].esc)(index+' '+title)}" aria-expanded="${!__dmImports["06-core-state"].collapsedChapters.has(c.id)}"><span class="collapse-arrow" aria-hidden="true">▸</span></button><span class="chapter-index">${(0,__dmImports["00-core"].esc)(index)}</span><button type="button" class="grid-chapter-menu" data-grid-chapter-menu="${(0,__dmImports["00-core"].esc)(c.id)}" aria-label="Opcje sekcji" aria-haspopup="true" aria-expanded="false" title="Opcje sekcji">⋮</button></div><div class="chapter-seg middle"><span class="chapter-title ${title?'':'is-empty'}" data-edit="chapter" data-id="${(0,__dmImports["00-core"].esc)(c.id)}" title="zmień nazwę">${(0,__dmImports["00-core"].esc)(title||'')}</span></div></header>${chapterDescriptionMarkup('grid',c.id,c.desc)}`)}${gridChapterRailMarkup(c)}${(0,__dmImports["06-core-state"].gridRailActive)()?`<div class="grid-empty-lane-bridge" aria-hidden="true"><div class="grid-empty-lane-bridge-shift" data-shift="board">${emptyLanesMarkup(false,true)}</div></div>`:''}<main class="chapter-middle" data-board-clip="1" aria-label="Siatka wydarzeń: kliknij w wolną przestrzeń, aby dodać wydarzenie" ${__dmImports["06-core-state"].state.orientation==='vertical'&&widths.includes(dmCssLength('--dm-empty-track-width'))&&!(0,__dmImports["06-core-state"].gridRailActive)()?'style="min-height:var(--dm-grid-empty-min-height)"':''}>${(0,__dmImports["20-motion-camera"].isGraphMode)()?graphChapter(c):__dmImports["06-core-state"].state.orientation==='vertical'?(__dmImports["10-validation-storage"].compactView?compactChapter(c):verticalChapter(c)):horizontalChapter(c)}</main>${chapterPanelMarkup('right',statsMarkup(c))}</section>`}
function headerMarkup(){if((0,__dmImports["20-motion-camera"].isGraphMode)()&&document.documentElement.dataset.columnMode==='2'&&(0,__dmImports["20-motion-camera"].graphChaptersVisible)())return `<div class="graph-local-header-spacer" aria-hidden="true"></div>`;if(__dmImports["10-validation-storage"].compactView&&!(0,__dmImports["20-motion-camera"].isGraphMode)())return `<div class="compact-header-caption">${__dmImports["10-validation-storage"].trackFilterActive?`Wybrane wątki (${(0,__dmImports["10-validation-storage"].visibleTracks)().length} z ${__dmImports["06-core-state"].state.tracks.length})`:''}</div>`;if(__dmImports["06-core-state"].state.orientation==='horizontal'&&!(0,__dmImports["20-motion-camera"].isGraphMode)())return `<div class="header-horizontal">WĄTKI ↓ &nbsp;&nbsp; KOLEJNOŚĆ WYDARZEŃ →</div>`;return `<div class="head-shift" style="width:${boardW}px" data-shift="header"><div class="track-strip" style="grid-template-columns:${gridCols}"><span class="timeline-axis" aria-hidden="true"></span>${(0,__dmImports["10-validation-storage"].visibleTracks)().map((t,i)=>trackHeadingMarkup(t,'full',widths[i+1]===(0,__dmImports["20-motion-camera"].EMPTY_TRACK_WIDTH)())).join('')}<button type="button" class="track-new" ${(0,__dmImports["10-validation-storage"].attr)('add-track')} title="dodaj wątek" aria-label="dodaj wątek">${DM_TRACK_PLUS_SVG}</button></div></div>`}
function categoryMarkup(c){return `<section class="category" data-category="${(0,__dmImports["00-core"].esc)(c.id)}"><div class="tag-zone" data-tag-zone="${(0,__dmImports["00-core"].esc)(c.id)}" title="Dodaj etykietę"><div class="category-pill ${c.name?'':'is-draft'}" style="--tag-color:${(0,__dmImports["09-storage-state"].safeProjectColor)(c.color)}"><span class="category-title" data-select="cat" data-select-id="${(0,__dmImports["00-core"].esc)(c.id)}" data-edit="cat" data-id="${(0,__dmImports["00-core"].esc)(c.id)}" tabindex="0" title="edytuj">${(0,__dmImports["00-core"].esc)(c.name)}</span><button class="cat-add" ${(0,__dmImports["10-validation-storage"].attr)('add-label',c.id)} title="dodaj etykietę" aria-label="Dodaj etykietę do ${(0,__dmImports["00-core"].esc)(c.name)}">${DM_TAG_PLUS_SVG}</button></div>${(0,__dmImports["10-validation-storage"].sortedLabels)(c.labels).map(l=>`<div class="tag-pill ${l.name?'':'is-draft'}" style="--tag-color:${(0,__dmImports["09-storage-state"].safeProjectColor)(c.color)}" data-drag-label="${(0,__dmImports["00-core"].esc)(l.id)}" data-select="label" data-select-id="${(0,__dmImports["00-core"].esc)(l.id)}" tabindex="0" title="edytuj"><span class="editable" data-edit="label" data-id="${(0,__dmImports["00-core"].esc)(l.id)}">${(0,__dmImports["00-core"].esc)(l.name)}</span></div>`).join('')}</div></section>`}
function autoGrowDescriptions(){}
function setToolbarMenu(open,page="main"){
 const panel=__dmImports["00-core"].root.querySelector('.toolbar-menu'),trigger=__dmImports["00-core"].root.querySelector('[data-action="toolbar-menu"]');
 if(!panel||!trigger)return;
 const settings=__dmImports["00-core"].root.querySelector('.dm-settings-overlay');
 if(settings){
  const show=open&&page==='settings',wasOpen=!settings.hidden;settings.hidden=!show;
  if(show){panel.hidden=true;trigger.setAttribute('aria-expanded','false');(0,__dmImports["00-core"].clearTooltip)();if(!wasOpen)settings.querySelector('.dm-settings-close')?.focus({preventScroll:true});return;}
 }
 panel.hidden=!open;trigger.setAttribute('aria-expanded',String(open));
 if(open){
  for(const section of panel.querySelectorAll('[data-menu-page]'))section.hidden=section.dataset.menuPage!==page;
  panel.scrollTop=0;(0,__dmImports["00-core"].clearTooltip)();
 }
}
const NOTE_COPY_SVG='<svg class="dm-note-copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
function wikiMarkup(){
 return __dmImports["06-core-state"].state.categories.filter(cat=>cat.name?.trim()).map(cat=>`<section class="wiki-category" data-wiki-category="${(0,__dmImports["00-core"].esc)(cat.id)}" style="--wiki-category-color:${(0,__dmImports["09-storage-state"].safeProjectColor)(cat.color)}"><div class="wiki-heading-row"><h1>${(0,__dmImports["00-core"].esc)(cat.name)}</h1><button type="button" class="notes-heading-copy" data-action="notes-copy-category" data-copy-category="${(0,__dmImports["00-core"].esc)(cat.id)}" aria-label="Kopiuj kategorię: ${(0,__dmImports["00-core"].esc)(cat.name)}">${NOTE_COPY_SVG}</button></div>${(0,__dmImports["10-validation-storage"].sortedLabels)(cat.labels).filter(label=>label.name?.trim()).map(label=>`<article class="wiki-entry" data-wiki-label="${(0,__dmImports["00-core"].esc)(label.id)}"><div class="wiki-entry-heading"><h2><button type="button" class="wiki-label-select" data-action="notes-select-wiki" data-wiki-select="${(0,__dmImports["00-core"].esc)(label.id)}" aria-pressed="false" title="Podświetl wydarzenia z tą etykietą">${(0,__dmImports["00-core"].esc)(label.name)}</button></h2><button type="button" class="notes-heading-copy" data-action="notes-copy-wiki" data-copy-wiki="${(0,__dmImports["00-core"].esc)(label.id)}" aria-label="Kopiuj wpis: ${(0,__dmImports["00-core"].esc)(label.name)}">${NOTE_COPY_SVG}</button></div><div class="wiki-editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Encyklopedia: ${(0,__dmImports["00-core"].esc)(label.name)}" data-wiki-text="${(0,__dmImports["00-core"].esc)(label.id)}" data-wiki-empty="${(0,__dmImports["06-core-state"].noteHtmlToPlain)(label.wikiHtml||'')?'false':'true'}" spellcheck="true">${(0,__dmImports["06-core-state"].sanitizeNoteHtml)(label.wikiHtml||'')}</div></article>`).join('')}</section>`).join('')||'<p class="notes-empty">Dodaj kategorie i etykiety, aby utworzyć encyklopedię.</p>';
}
// Modalowy spis treści czyta istniejący DOM i nie modyfikuje HTML zapisanych notatek.
let notesOutlineFrame=0;
function renderNotesOutline(){
 const nav=__dmImports["00-core"].root.querySelector('.notes-outline'),items=nav?.querySelector('.notes-outline-items'),list=__dmImports["00-core"].root.querySelector('.notes-list');
 if(!nav||!items||!list)return;
 const prevScroll=nav.scrollTop,prevSelected=items.querySelector('[aria-current="location"]')?.textContent;
 const fragment=document.createDocumentFragment();let index=0;
 const add=(target,label,level)=>{
  const text=(label||'').replace(/\s+/g,' ').trim();if(!target||!text)return;
  const id='dm-notes-anchor-'+index++;
  target.id=id;
  const button=document.createElement('button');button.type='button';button.className='notes-outline-item';
  button.dataset.action='notes-nav';button.dataset.navTarget=id;
  button.style.setProperty('--outline-level',level);
  if(level===0){
   const category=target.closest('.wiki-category');
   button.dataset.outlineSection=category?'wiki':'notes';
   if(category)button.style.setProperty('--wiki-category-color',category.style.getPropertyValue('--wiki-category-color'));
  }
  button.textContent=text;
  if(prevSelected&&prevSelected===text)button.setAttribute('aria-current','location');
  fragment.appendChild(button);
 };
 const addHeadings=(editor,level)=>{
  if(!editor)return;
  editor.querySelectorAll('h1,h2,h3').forEach(h=>add(h,h.textContent,level+Number(h.tagName.slice(1))-1));
 };
 if(__dmImports["06-core-state"].notesTab==='notes'){
  list.querySelectorAll('.notes-section').forEach(section=>{
   add(section.querySelector('.notes-section-top'),section.querySelector('.notes-section-name')?.textContent||'Bez nazwy',0);
   addHeadings(section.querySelector('.notes-editor'),1);
  });
 }else{
  list.querySelectorAll('.wiki-category').forEach(cat=>{
   add(cat.querySelector('.wiki-heading-row'),cat.querySelector('.wiki-heading-row h1')?.textContent,0);
   cat.querySelectorAll('.wiki-entry').forEach(entry=>{
    add(entry.querySelector('.wiki-entry-heading'),entry.querySelector('.wiki-entry-heading h2')?.textContent,1);
    addHeadings(entry.querySelector('.wiki-editor'),2);
   });
  });
 }
 if(!fragment.childNodes.length){const empty=document.createElement('span');empty.className='notes-outline-empty';empty.textContent='Brak nagłówków';fragment.appendChild(empty)}
 items.replaceChildren(fragment);nav.scrollTop=prevScroll;
}
function scheduleNotesOutline(){
 if(notesOutlineFrame)return;
 notesOutlineFrame=requestAnimationFrame(()=>{notesOutlineFrame=0;renderNotesOutline()});
}
function navigateNotesOutline(id){
 const list=__dmImports["00-core"].root.querySelector('.notes-list'),target=Array.from(list?.querySelectorAll('[id]')||[]).find(el=>el.id===id);
 if(!list||!target)return;
 dmScrollDocumentTarget(list,target);
 __dmImports["00-core"].root.querySelectorAll('.notes-outline-item[aria-current]').forEach(btn=>btn.removeAttribute('aria-current'));
 __dmImports["00-core"].root.querySelector('.notes-outline-item[data-nav-target="'+id+'"]')?.setAttribute('aria-current','location');
}
function notesMarkup(){
 const notesMode=__dmImports["06-core-state"].notesTab==='notes';
 const actions=notesMode?`<button type="button" class="notes-copy notes-icon-copy" data-action="notes-copy" aria-label="Kopiuj notatki">${NOTE_COPY_SVG}</button><button type="button" class="notes-copy notes-add" data-action="notes-add" aria-label="dodaj sekcję" title="dodaj sekcję">${dmActionIcon('plus')}</button>`:`<button type="button" class="notes-copy notes-icon-copy" data-action="notes-copy-all-wiki" aria-label="Kopiuj całą encyklopedię" title="Kopiuj wszystko (encyklopedia)">${NOTE_COPY_SVG}</button>`;
 return `<div class="notes-widget ${__dmImports["06-core-state"].notesOpen?'is-open':''} ${__dmImports["06-core-state"].notesModal?'is-modal':''}"><button type="button" class="notes-modal-backdrop" data-action="notes-modal-backdrop" aria-label="Zamknij notatki"></button><div class="panel-resizer notes-resizer" data-resize-panel="notes" role="separator" aria-orientation="vertical" aria-label="Szerokość notatnika" aria-controls="notes-panel" tabindex="0"></div><aside class="notes-panel" id="notes-panel" role="${__dmImports["06-core-state"].notesModal?'dialog':'complementary'}" ${__dmImports["06-core-state"].notesModal?'aria-modal="true"':''} aria-label="notatki i encyklopedia" aria-hidden="${!__dmImports["06-core-state"].notesOpen}" ${__dmImports["06-core-state"].notesOpen?'':'inert'}><div class="notes-top"><div class="notes-tabs" role="tablist" aria-label="Rodzaj dokumentu"><button type="button" class="notes-view-tab ${notesMode?'active':''}" data-action="notes-switch" data-tab="notes" role="tab" aria-selected="${notesMode}">Notatki</button><button type="button" class="notes-view-tab ${!notesMode?'active':''}" data-action="notes-switch" data-tab="wiki" role="tab" aria-selected="${!notesMode}">Encyklopedia</button></div><div class="notes-actions">${actions}<button type="button" class="notes-copy notes-expand" data-action="notes-expand" aria-label="${__dmImports["06-core-state"].notesModal?'Przywróć panel boczny':'Rozwiń notatki w oknie'}" aria-pressed="${__dmImports["06-core-state"].notesModal}"><svg class="notes-expand-icon dm-icon-stroke-action" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7"/></svg><svg class="notes-restore-icon dm-icon-stroke-action" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14h6v6M10 14l-7 7M20 10h-6V4M14 10l7-7"/></svg></button><button type="button" class="notes-close" data-action="notes-close" aria-label="zamknij notatki">${dmActionIcon('close')}</button></div></div><div class="notes-searchbar" id="notes-searchbar" role="search"><input type="search" class="notes-search-input" aria-label="Szukaj w aktualnej zakładce" placeholder="Znajdź w ${notesMode?'notatkach':'encyklopedii'}…" value="${(0,__dmImports["00-core"].esc)(__dmImports["06-core-state"].notesSearchQuery)}" autocomplete="off" spellcheck="false"><span class="notes-search-count" role="status" aria-live="polite"></span><button type="button" class="notes-search-nav" data-action="notes-search-prev" aria-label="Poprzedni wynik"><svg class="dm-icon-stroke-action" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg></button><button type="button" class="notes-search-nav" data-action="notes-search-next" aria-label="Następny wynik"><svg class="dm-icon-stroke-action" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><button type="button" class="notes-search-nav notes-search-reset" data-action="notes-search-reset" aria-label="Wyczyść wyszukiwanie">${dmActionIcon('close')}</button></div><div class="notes-formatbar" role="toolbar" aria-label="formatowanie notatek"><button type="button" class="notes-format-btn" data-action="notes-format" data-style="p" aria-label="Tekst (akapit)" title="tekst - Ctrl + Alt + 0"><svg class="dm-icon-stroke-note" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6h14M5 10h14M5 14h10M5 18h7"/></svg></button><button type="button" class="notes-format-btn" data-action="notes-format" data-style="h1" title="nagłówek 1 - Ctrl + Alt + 1">H1</button><button type="button" class="notes-format-btn" data-action="notes-format" data-style="h2" title="nagłówek 2 - Ctrl + Alt + 2">H2</button><button type="button" class="notes-format-btn" data-action="notes-format" data-style="h3" title="nagłówek 3 - Ctrl + Alt + 3">H3</button><span class="notes-format-divider" aria-hidden="true"></span><button type="button" class="notes-format-btn" data-action="notes-format" data-style="bold" title="pogrubienie - Ctrl + B"><strong>B</strong></button><button type="button" class="notes-format-btn" data-action="notes-format" data-style="italic" title="kursywa - Ctrl + I"><em>I</em></button><button type="button" class="notes-format-btn" data-action="notes-format" data-style="ul" aria-label="Lista punktowana" title="lista - Ctrl + Shift + L"><svg class="dm-icon-stroke-note" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none"/></svg></button><span class="notes-format-divider" aria-hidden="true"></span><button type="button" class="notes-format-btn" data-action="notes-insert-image" aria-label="Dodaj zdjęcie" title="dodaj zdjęcie (maks. 40 KB)"><svg class="dm-icon-size-toggle dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m3 17 5-5 4 4 3-3 6 6"/></svg></button><input type="file" class="notes-image-picker" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" hidden></div><div class="notes-body"><nav class="notes-outline" aria-label="Spis treści" data-notes-outline><div class="notes-outline-title">SPIS TREŚCI</div><div class="notes-outline-items"></div></nav><div class="notes-list">${notesMode?__dmImports["06-core-state"].state.noteSections.map(note=>`<section class="notes-section" data-note-section="${(0,__dmImports["00-core"].esc)(note.id)}"><div class="notes-section-top"><span class="notes-section-name" data-note-title="${(0,__dmImports["00-core"].esc)(note.id)}" tabindex="0">${(0,__dmImports["00-core"].esc)(note.title)}</span><button type="button" class="notes-heading-copy" data-action="notes-copy-section" data-copy-section="${(0,__dmImports["00-core"].esc)(note.id)}" aria-label="Kopiuj sekcję: ${(0,__dmImports["00-core"].esc)(note.title||'Bez nazwy')}">${NOTE_COPY_SVG}</button></div><div class="notes-editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Treść notatki: ${(0,__dmImports["00-core"].esc)(note.title||'Bez nazwy')}" data-note-text="${(0,__dmImports["00-core"].esc)(note.id)}" data-placeholder="Zacznij pisać…" spellcheck="true">${(0,__dmImports["06-core-state"].sanitizeNoteHtml)(note.html)}</div></section>`).join(''):wikiMarkup()}</div></div></aside></div>`;
}

function pdfModalMarkup(){return `<div class="pdf-backdrop" data-pdf-backdrop="1"><section class="pdf-dialog" role="dialog" aria-modal="true" aria-labelledby="pdf-title"><h2 id="pdf-title">Eksport do PDF</h2><p class="pdf-description">Wybierz elementy i sposób rozmieszczenia planszy. Sekcje są eksportowane w kolejności: etykiety, plansza, notatki.</p><div class="pdf-subtitle">Zawartość PDF</div><label class="pdf-option"><input type="checkbox" data-pdf-part="labels" checked> Etykiety (biblioteka oraz panel rozdziałów)</label><label class="pdf-option"><input type="checkbox" data-pdf-part="board" checked> Drabinka fabuły (rozdziały i wydarzenia)</label><label class="pdf-option"><input type="checkbox" data-pdf-part="notes" checked> Notatki</label><div class="pdf-subtitle">Wygląd PDF</div><label class="pdf-option"><input type="checkbox" data-pdf-dark> Eksportuj w trybie ciemnym <small style="margin-left:var(--dm-space-tight)">(domyślnie jasny)</small></label><div class="pdf-subtitle">Układ planszy</div><label class="pdf-option"><input type="radio" name="pdf-board-view" value="full" checked><span>Pełny - wszystkie wątki na swoich stałych pozycjach<small>Szeroka plansza z pustymi kolumnami. Zachowuje wspólną oś poziomą i chronologię wydarzeń.</small></span></label><label class="pdf-option"><input type="radio" name="pdf-board-view" value="compact"><span>Kompaktowy - tylko aktywne wątki w każdym rozdziale<small>Wątki z wydarzeniami są ustawiane obok siebie; bez pustych kolumn.</small></span></label><div class="pdf-subtitle">Podział na strony</div><label class="pdf-option"><input type="radio" name="pdf-page-layout" value="automatic" checked><span>Automatyczny<small>Rozdziały są układane jeden pod drugim; długie plansze mogą być dzielone na strony.</small></span></label><label class="pdf-option"><input type="radio" name="pdf-page-layout" value="one-chapter"><span>1 rozdział na stronę<small>Każdy rozdział zaczyna się na osobnej stronie. W razie potrzeby całość rozdziału zostanie przeskalowana, aby zmieściła się na jednej stronie.</small></span></label><p class="pdf-hint">PDF jest generowany lokalnie jako graficzna plansza, bez serwera. Strony mają dopasowany rozmiar, z zachowaniem limitów formatu PDF.</p><div class="pdf-footer"><button type="button" data-pdf-cancel>Wróć</button><button type="button" class="primary" data-pdf-generate>Eksportuj PDF</button></div></section></div>`}
let graphRenderGeneration=0;

}
