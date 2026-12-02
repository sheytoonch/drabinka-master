// Generated verbatim sections from HTML SHA256 7c140481d3ac8fab7f8971b814e8a2d4fd36e6eb2513b36019b8d3d0309ed3b0; adapters supply dependencies. DO NOT EDIT.
const PROJECT_SCHEMA_VERSION=3;
const PROJECT_LIMITS=Object.freeze({bytes:24*1024*1024,records:120000,depth:32,events:5000,tracks:200,chapters:400,rows:30000,relations:20000,notes:500,labels:12000});
// Limity napisów mierzone przez JS .length (jednostki UTF-16, nie bajty pliku).
// Tylko limit PROJECT_LIMITS.bytes odnosi się do szacowanego rozmiaru całego projektu.
const PROJECT_TEXT_LIMITS=Object.freeze({
 id:160,projectName:1000,exportDate:100,name:10_000,
 longText:262_144,richText:4*1024*1024,cssColor:80,graphChapterEdit:80
});
const dmZone=Object.freeze({chapter:i=>2*i+1,gap:i=>2*i,isChapter:z=>z%2===1,chapterIndex:z=>(z-1)/2,gapIndex:z=>z/2,last:n=>2*n,count:n=>2*n+1});
const DM_ANALYTICS_STATUS=['Nie rozpoczęto','Planowanie','Pisanie','Napisano','Redakcja','Ukończono'];
const DM_WRITING_MAX=1000000000;
const __dmImports={'00-core':{PROJECT_SCHEMA_VERSION,PROJECT_LIMITS,PROJECT_TEXT_LIMITS}};
const CSS={supports(){throw Error('CSS.supports requires browser')}};
function graphSequenceTopology(orders,relations){
 const items=[...orders.values()].flat(),ids=new Set(items),seq=relations.filter(r=>r.type==='sequence'&&ids.has(r.from)&&ids.has(r.to));
 if(!seq.length)return null;
 const rels=relations.filter(r=>ids.has(r.from)&&ids.has(r.to));
 const makeUnion=values=>{const parent=new Map(values.map(id=>[id,id]));const find=id=>{let p=id;while(parent.get(p)!==p)p=parent.get(p);while(id!==p){const next=parent.get(id);parent.set(id,p);id=next}return p};return {find,join:(a,b)=>{a=find(a);b=find(b);if(a===b)return false;parent.set(a,b);return true}}};
 const equality=makeUnion(items),rigid=makeUnion(items),next=new Map();
 for(const r of rels)if(r.type==='equal'){equality.join(r.from,r.to);rigid.join(r.from,r.to)}
 for(const order of orders.values())for(let i=1;i<order.length;i++)next.set(order[i-1],order[i]);
 const links=new Set();
 for(const r of seq){
  if(next.get(r.from)!==r.to)throw Error('Sekwencja wymaga dwóch sąsiednich kafelków tego samego wątku');
  if(links.has(r.from)||!rigid.join(r.from,r.to))throw Error('Sekwencja i równości tworzą sprzeczne sztywne połączenia');
  links.add(r.from);
 }
 const find=rigid.find,groups=[...new Set(items.map(find))],arcs=[],seen=new Set(),out=new Map(groups.map(g=>[g,[]])),indeg=new Map(groups.map(g=>[g,0]));
 const edge=(a,b)=>{
  const u=find(a),v=find(b);
  if(u===v)throw Error('Relacje wymagałyby rozciągnięcia sekwencji lub zmiany równości');
  const key=u+'>'+v;if(seen.has(key))return;seen.add(key);arcs.push([u,v,a,b]);out.get(u).push(v);indeg.set(v,indeg.get(v)+1);
 };
 for(const order of orders.values())for(let i=1;i<order.length;i++)if(!links.has(order[i-1]))edge(order[i-1],order[i]);
 for(const r of rels)if(r.type==='before')edge(r.from,r.to);
 const topo=groups.filter(g=>!indeg.get(g));for(let i=0;i<topo.length;i++)for(const v of out.get(topo[i])){indeg.set(v,indeg.get(v)-1);if(!indeg.get(v))topo.push(v)}
 if(topo.length!==groups.length)throw Error('Relacje wymagają sprzecznej kolejności zwartych sekwencji');
 return {items,find,groups,arcs,topo,links,equalityFind:equality.find};
}
// Active migration is a normal grid; provisional cells are not chronology commitments.
function migrationWorkingTopology(p){
 const w=p.migrationWork,fail=msg=>{throw Error('Migracja: '+msg)},arr=(x)=>{if(!Array.isArray(x))fail('niepoprawne dane robocze');return x};
 if(p.boardMode!=='grid'||!w||typeof w!=='object'||Array.isArray(w))fail('niepoprawny stan migracji');
 const live=new Set(Object.keys(p.events)),pending=new Set(arr(w.pending));
 if(pending.size!==w.pending.length||[...pending].some(id=>!live.has(id)))fail('nieznane lub powtórzone nieosadzone wydarzenie');
 const groups=new Map(),groupById=new Map(),original=new Set(),track=new Map(),loc=new Map();
 const safe=id=>typeof id==='string'&&/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(id)&&!['__proto__','constructor','prototype'].includes(id);
 for(const ids of arr(w.groups)){
  arr(ids);if(!ids.length)fail('pusta grupa');
  for(const id of ids){if(!safe(id)||original.has(id))fail('niepoprawna grupa źródłowa');original.add(id)}
  const kept=ids.filter(id=>live.has(id));if(!kept.length)continue;const k=kept[0];groups.set(k,kept);for(const id of kept)groupById.set(id,k);
 }
 for(const id of live)if(!groupById.has(id)){groups.set(id,[id]);groupById.set(id,id)}
 const sections=p.chapters.map((c,z)=>{
  const rows=[];for(const [i,r] of c.rows.entries()){
   const fixed=new Set();for(const [t,ids] of Object.entries(r.cells))for(const id of ids){track.set(id,t);loc.set(id,[z,i]);if(!pending.has(id))fixed.add(groupById.get(id));}
   if(fixed.size||!Object.values(r.cells).some(ids=>ids.length))rows.push({id:r.id,groups:[...fixed]});
  }return {...c,rows};
 });
 const groupZone=new Map(),fixedPosition=new Map();
 for(const [k,ids] of groups){
  const a=loc.get(ids[0]),isPending=pending.has(ids[0]);if(!a)fail('wydarzenie bez komórki');
  const used=new Set();for(const id of ids){const b=loc.get(id);if(!b||a[0]!==b[0]||a[1]!==b[1]||pending.has(id)!==isPending||used.has(track.get(id)))fail('rozdzielona grupa równoległa');used.add(track.get(id))}
  groupZone.set(k,a[0]);if(!isPending)fixedPosition.set(k,a);
 }
 const forward=new Map([...groups.keys()].map(k=>[k,new Set()])),back=new Map([...groups.keys()].map(k=>[k,new Set()])),edges=[];
 function edge(a,b){if(!live.has(a)||!live.has(b))return;const x=groupById.get(a),y=groupById.get(b);if(x===y||groupZone.get(x)>groupZone.get(y))fail('sprzeczna kolejność lub sekcja');if(!forward.get(x).has(y)){forward.get(x).add(y);back.get(y).add(x);edges.push([x,y])}}
 const seenOrder=new Set();for(const order of arr(w.orders)){
  arr(order);for(const id of order){if(!original.has(id)||seenOrder.has(id))fail('niepoprawna kolejność źródłowa');seenOrder.add(id)}
  const ids=order.filter(id=>live.has(id));for(let i=1;i<ids.length;i++)edge(ids[i-1],ids[i]);
 }
 if(seenOrder.size!==original.size)fail('brak kolejności źródłowej');
 for(const pair of arr(w.before)){if(!Array.isArray(pair)||pair.length!==2||!pair.every(id=>original.has(id)))fail('niepoprawna relacja źródłowa');edge(...pair)}
 // Propagate the latest fixed predecessor through unplaced nodes. A direct-edge
 // check alone would allow A > C even when A -> unplaced B -> C.
 const incoming=new Map([...groups.keys()].map(k=>[k,back.get(k).size])),q=[...incoming].filter(([,n])=>!n).map(([k])=>k),bound=new Map();
 const cmp=(a,b)=>a[0]-b[0]||a[1]-b[1];
 for(let i=0;i<q.length;i++){const k=q[i],b=bound.get(k),f=fixedPosition.get(k);if(f&&b&&cmp(f,b)<=0)fail('ustalone położenie narusza kolejność źródłową');const last=f||b;for(const n of forward.get(k)){if(last&&(!bound.has(n)||cmp(last,bound.get(n))>0))bound.set(n,last);incoming.set(n,incoming.get(n)-1);if(!incoming.get(n))q.push(n)}}
 if(q.length!==groups.size)fail('cykl zależności');
 return {groups,groupById,track,loc,groupZone,forward,back,edges,sections,pending};
}
function createProjectValidator({isRecord,projectError,projectString,projectId,projectColor,PROJECT_LIMITS,PROJECT_TEXT_LIMITS,PROJECT_SCHEMA_VERSION}){
function checkProjectData(x){
 if(!isRecord(x))projectError('projekt','oczekiwano obiektu');
 // Ochrona przed dużymi / zagnieżdżonymi / cyklicznymi strukturami z IndexedDB.
 let count=0,bytes=0;const visited=new WeakSet(),stack=[[x,0,'projekt']];
 while(stack.length){
  const [v,d,path]=stack.pop();if(++count>PROJECT_LIMITS.records)projectError(path,'zbyt wiele elementów');
  if(d>PROJECT_LIMITS.depth)projectError(path,'zbyt głęboka struktura');
  if(typeof v==='string'){bytes+=v.length*2;if(bytes>PROJECT_LIMITS.bytes)projectError(path,'przekroczony limit wielkości danych');continue}
  if(typeof v==='number'){if(!Number.isFinite(v))projectError(path,'niepoprawna liczba');continue}
  if(v===null||typeof v==='boolean')continue;
  if(typeof v!=='object'||(!Array.isArray(v)&&!isRecord(v)))projectError(path,'niepoprawny typ wartości');
  if(visited.has(v))projectError(path,'powtórzona referencja lub cykl w danych');visited.add(v);
  if(Array.isArray(v)){for(let i=0;i<v.length;i++)stack.push([v[i],d+1,path+'['+i+']']);}
  else for(const [k,item] of Object.entries(v)){
   if(['__proto__','prototype','constructor'].includes(k))projectError(path,'niedozwolony klucz');
   bytes+=k.length*2;stack.push([item,d+1,path+'.'+k]);
  }
 }
 if(x.schemaVersion!==(x.migrationWork!==undefined?PROJECT_SCHEMA_VERSION+1:PROJECT_SCHEMA_VERSION))projectError('schemaVersion','niezgodny schemat projektu lub trwającej migracji');
 if(Object.hasOwn(x,'graphOrders')||Object.hasOwn(x,'notes'))projectError('projekt','niedozwolone pola historyczne');
 const arr=(value,path,max)=>{if(!Array.isArray(value)||value.length>max)projectError(path,'oczekiwano tablicy (limit '+max+')');return value};
 const obj=(value,path)=>{if(!isRecord(value))projectError(path,'oczekiwano obiektu');return value};
 const optional=(value,check)=>{if(value!==undefined&&value!==null)check(value)};
 projectString(x.projectName,'projectName',PROJECT_TEXT_LIMITS.projectName);
 projectId(x.projectId,'projectId');
 if(x.orientation!=='vertical')projectError('orientation','wymagana orientacja vertical');
 if(!['graph','grid'].includes(x.boardMode))projectError('boardMode','nieznany widok');
 if(!Number.isFinite(x.activeTimeMs)||x.activeTimeMs<0)projectError('activeTimeMs','niepoprawny licznik');
 if(Object.hasOwn(x,'totalTimeMs')&&(!Number.isFinite(x.totalTimeMs)||x.totalTimeMs<0))projectError('totalTimeMs','niepoprawny licznik');
 if(x.lastJsonExportAt!==null){projectString(x.lastJsonExportAt,'lastJsonExportAt',PROJECT_TEXT_LIMITS.exportDate);if(!Number.isFinite(Date.parse(x.lastJsonExportAt)))projectError('lastJsonExportAt','niepoprawna data')}
 optional(x.jsonSavedFingerprint,v=>{if(typeof v!=='string'||!/^1:\d{1,9}:[0-9a-f]{16}$/.test(v))projectError('jsonSavedFingerprint','niepoprawny odcisk zapisanego pliku')});
 optional(x.jsonBackupDirty,v=>{if(typeof v!=='boolean')projectError('jsonBackupDirty','niepoprawny status zapisanego pliku')});
 const writingData=(value,path,keys)=>{if(value===undefined)return;obj(value,path);for(const [k,v] of Object.entries(value)){if(!keys.includes(k)||!Number.isSafeInteger(v)||v<0||v>(k==='status'?DM_ANALYTICS_STATUS.length-1:DM_WRITING_MAX))projectError(path+'.'+k,'nieprawidłowa wartość statystyczna')}};
 writingData(x.writingGoals,'writingGoals',['chars','words','chapters']);
 const tracks=arr(x.tracks,'tracks',PROJECT_LIMITS.tracks);if(!tracks.length)projectError('tracks','wymagany co najmniej jeden wątek');
 const trackIds=new Set();tracks.forEach((t,i)=>{
  const p='tracks['+i+']';obj(t,p);const id=projectId(t.id,p+'.id');if(trackIds.has(id))projectError(p,'duplikat ID wątku');trackIds.add(id);
  projectString(t.name,p+'.name',PROJECT_TEXT_LIMITS.name);projectColor(t.color,p+'.color');
 });
 const cats=arr(x.categories,'categories',PROJECT_LIMITS.labels),catIds=new Set(),labelIds=new Set();
 cats.forEach((c,i)=>{
  const p='categories['+i+']';obj(c,p);const id=projectId(c.id,p+'.id');if(catIds.has(id))projectError(p,'duplikat ID kategorii');catIds.add(id);
  projectString(c.name,p+'.name',PROJECT_TEXT_LIMITS.name);projectColor(c.color,p+'.color');
  arr(c.labels,p+'.labels',PROJECT_LIMITS.labels).forEach((l,j)=>{
   const q=p+'.labels['+j+']';obj(l,q);const lid=projectId(l.id,q+'.id');if(labelIds.has(lid))projectError(q,'duplikat ID etykiety');labelIds.add(lid);
   projectString(l.name,q+'.name',PROJECT_TEXT_LIMITS.name);optional(l.wikiHtml,v=>projectString(v,q+'.wikiHtml',PROJECT_TEXT_LIMITS.richText));
  });
 });
 const events=obj(x.events,'events'),eventIds=new Set(Object.keys(events));if(eventIds.size>PROJECT_LIMITS.events)projectError('events','przekroczony limit wydarzeń');
 for(const [id,e] of Object.entries(events)){
  const p='events.'+id;projectId(id,p);obj(e,p);projectString(e.text,p+'.text',PROJECT_TEXT_LIMITS.longText);
  if(e.placementStatus!==undefined&&!['gray','green','orange','red'].includes(e.placementStatus))projectError(p+'.placementStatus','nieznana ocena położenia');
  if(e.labels!==undefined)arr(e.labels,p+'.labels',PROJECT_LIMITS.labels).forEach((l,i)=>{if(!labelIds.has(l))projectError(p+'.labels['+i+']','nieistniejąca etykieta')});
 }
 const chapters=arr(x.chapters,'chapters',PROJECT_LIMITS.chapters*2+1);if(chapters.filter(c=>!c?.migrationGap).length>PROJECT_LIMITS.chapters)projectError('chapters','przekroczony limit rozdziałów');if(!chapters.length)projectError('chapters','wymagany co najmniej jeden rozdział');
 const chapterIds=new Set(),rowIds=new Set(),placements=new Map(),allTrackOrders=new Map(tracks.map(t=>[t.id,[]]));let rowCount=0;
 chapters.forEach((c,i)=>{
  const p='chapters['+i+']';obj(c,p);const id=projectId(c.id,p+'.id');if(chapterIds.has(id))projectError(p,'duplikat ID rozdziału');chapterIds.add(id);
  optional(c.migrationGap,v=>{if(typeof v!=='boolean')projectError(p+'.migrationGap','oczekiwano boolean')});optional(c.name,v=>projectString(v,p+'.name',PROJECT_TEXT_LIMITS.name));optional(c.desc,v=>projectString(v,p+'.desc',PROJECT_TEXT_LIMITS.longText));writingData(c.writing,p+'.writing',['chars','words','planChars','planWords','status']);
  arr(c.rows,p+'.rows',PROJECT_LIMITS.rows).forEach((r,j)=>{
   const q=p+'.rows['+j+']';if(++rowCount>PROJECT_LIMITS.rows)projectError(q,'za dużo wierszy');obj(r,q);const rowId=projectId(r.id,q+'.id');if(rowIds.has(rowId))projectError(q,'duplikat ID wiersza');rowIds.add(rowId);obj(r.cells,q+'.cells');
   for(const [tid,ids] of Object.entries(r.cells)){
    if(!trackIds.has(tid))projectError(q+'.cells.'+tid,'nieistniejący wątek');
    arr(ids,q+'.cells.'+tid,PROJECT_LIMITS.events).forEach((eid,k)=>{
     if(!eventIds.has(eid))projectError(q+'.cells.'+tid+'['+k+']','nieistniejące wydarzenie');
     if(placements.has(eid))projectError(q,'wydarzenie umieszczone w więcej niż jednej komórce');
     placements.set(eid,tid);allTrackOrders.get(tid).push(eid);
    });
   }
  });
 });
 for(const id of eventIds)if(!placements.has(id))projectError('events.'+id,'wydarzenie bez miejsca w rozdziale');
 const noteIds=new Set();
 arr(x.noteSections,'noteSections',PROJECT_LIMITS.notes).forEach((n,i)=>{
  const p='noteSections['+i+']';obj(n,p);const id=projectId(n.id,p+'.id');if(noteIds.has(id))projectError(p,'duplikat ID notatki');noteIds.add(id);projectString(n.title,p+'.title',PROJECT_TEXT_LIMITS.name);
  projectString(n.text,p+'.text',PROJECT_TEXT_LIMITS.richText);projectString(n.html,p+'.html',PROJECT_TEXT_LIMITS.richText);
 });
 if(!x.noteSections.length)projectError('noteSections','wymagana przynajmniej jedna sekcja');
 optional(x.graphDescription,v=>projectString(v,'graphDescription',PROJECT_TEXT_LIMITS.longText));
 optional(x.graphChaptersVisible,v=>{if(typeof v!=='boolean')projectError('graphChaptersVisible','oczekiwano boolean')});
 if(x.boardMode==='graph'){
  arr(x.graphChapters,'graphChapters',PROJECT_LIMITS.chapters);
  obj(x.graphTrackOrders,'graphTrackOrders');obj(x.graphChapterAssignments,'graphChapterAssignments');arr(x.graphRelations,'graphRelations',PROJECT_LIMITS.relations);
  if(typeof x.graphChaptersVisible!=='boolean')projectError('graphChaptersVisible','oczekiwano boolean');
 }
 let graphChapterIds=new Set();
 optional(x.graphChapters,v=>arr(v,'graphChapters',PROJECT_LIMITS.chapters).forEach((ch,i)=>{
  const p='graphChapters['+i+']';obj(ch,p);const id=projectId(ch.id,p+'.id');if(graphChapterIds.has(id))projectError(p,'duplikat ID');graphChapterIds.add(id);
  optional(ch.name,v=>projectString(v,p+'.name',PROJECT_TEXT_LIMITS.name));optional(ch.desc,v=>projectString(v,p+'.desc',PROJECT_TEXT_LIMITS.longText));writingData(ch.writing,p+'.writing',['chars','words','planChars','planWords','status']);
 }));
 optional(x.graphChapterAssignments,v=>{
  obj(v,'graphChapterAssignments');for(const [id,ch] of Object.entries(v)){
   if(!eventIds.has(id)||!graphChapterIds.has(ch))projectError('graphChapterAssignments.'+id,'niepoprawne przypisanie wydarzenia do rozdziału');
  }
 });
 optional(x.graphChapterGapPlacement,v=>{
  obj(v,'graphChapterGapPlacement');for(const [id,h] of Object.entries(v)){
   if(!eventIds.has(id))projectError('graphChapterGapPlacement.'+id,'nieistniejące wydarzenie');obj(h,'graphChapterGapPlacement.'+id);
   for(const key of ['after','before'])if(h[key]!==undefined&&h[key]!==null&&!graphChapterIds.has(h[key]))projectError('graphChapterGapPlacement.'+id,'nieistniejący rozdział w podpowiedzi');
  }
 });
 optional(x.graphTrackOrders,v=>{obj(v,'graphTrackOrders');for(const [tid,order] of Object.entries(v)){
  if(!trackIds.has(tid))projectError('graphTrackOrders.'+tid,'nieistniejący wątek');
  const seen=new Set();arr(order,'graphTrackOrders.'+tid,PROJECT_LIMITS.events).forEach(id=>{
   if(placements.get(id)!==tid||seen.has(id))projectError('graphTrackOrders.'+tid,'nieistniejące, zdublowane lub obce wydarzenie');seen.add(id);
  });
 }});
 if(x.migrationWork!==undefined){try{migrationWorkingTopology(x)}catch(err){projectError('migrationWork',err.message)}}
 // Walidacja acykliczności uwzględnia implicitną kolejność w każdym wątku.
 const orders=new Map();
 for(const tid of trackIds){
  const stored=x.graphTrackOrders?.[tid]||[];
  const seen=new Set();orders.set(tid,[...stored,...allTrackOrders.get(tid)].filter(id=>!seen.has(id)&&seen.add(id)));
 }
 const rels=x.graphRelations===undefined?[]:arr(x.graphRelations,'graphRelations',PROJECT_LIMITS.relations);
 const parent=new Map([...eventIds].map(id=>[id,id]));
 function find(id){let p=id;while(p!==parent.get(p))p=parent.get(p);while(id!==p){const next=parent.get(id);parent.set(id,p);id=next}return p}
 rels.forEach((r,i)=>{
  const p='graphRelations['+i+']';obj(r,p);
  if(!eventIds.has(r.from)||!eventIds.has(r.to))projectError(p,'relacja do nieistniejącego wydarzenia');
  if(!['before','equal','sequence'].includes(r.type))projectError(p,'nieznany typ relacji');
  if(r.from===r.to)projectError(p,'relacja do samego siebie');
  if(r.type==='equal')parent.set(find(r.from),find(r.to));
 });
 const groups=new Set([...eventIds].map(find)),arcs=new Map([...groups].map(id=>[id,new Set()])),indegree=new Map([...groups].map(id=>[id,0]));
 function edge(from,to){const a=find(from),b=find(to);if(a===b)projectError('graphRelations','relacja narusza kolejność wątku');if(!arcs.get(a).has(b)){arcs.get(a).add(b);indegree.set(b,indegree.get(b)+1)}}
 for(const order of orders.values())for(let i=1;i<order.length;i++)edge(order[i-1],order[i]);
 for(const r of rels)if(r.type==='before')edge(r.from,r.to);
 const queue=[...groups].filter(id=>indegree.get(id)===0);let processed=0;
 for(let i=0;i<queue.length;i++){const n=queue[i];processed++;for(const to of arcs.get(n)){indegree.set(to,indegree.get(to)-1);if(indegree.get(to)===0)queue.push(to)}}
 if(processed!==groups.size)projectError('graphRelations','sprzeczny cykl chronologiczny');
 // Przypisania nie mogą rozdzielać grup równorzędnych między rozdziały.
 const membership=x.graphChapterAssignments||{},equalChapters=new Map();
 let rigid=null;try{rigid=graphSequenceTopology(orders,rels)}catch(err){projectError('graphRelations',err.message)}
 if(rigid){const chapters=new Map();for(const [id,ch] of Object.entries(membership)){const group=rigid.find(id);if(chapters.has(group)&&chapters.get(group)!==ch)projectError('graphChapterAssignments','sekwencja przecina granicę rozdziałów');chapters.set(group,ch)}}
 for(const [id,ch] of Object.entries(membership)){
  const g=find(id);if(equalChapters.has(g)&&equalChapters.get(g)!==ch)projectError('graphChapterAssignments','wydarzenia równorzędne w innych rozdziałach');equalChapters.set(g,ch);
 }
 return x;
}
function validProject(x){try{checkProjectData(x);return true}catch{return false}}

return Object.freeze({checkProjectData,validProject});
}
function isRecord(x){return x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)!==null&&Object.getPrototypeOf(x)!==Array.prototype}
function reportProjectFailure(code,error){
 const message=error instanceof Error?error.message:String(error);
 console.error('[Drabinka '+code+']',message); // nie logujemy tekstu ani danych projektu
 (0,__dmImports["10-validation-storage"].toast)(code==='EXPORT_JSON'?'Nie udało się zapisać projektu do pliku.':code==='HISTORY'?'Nie udało się przywrócić wcześniejszego stanu projektu.':'Operacja nie powiodła się.','critical');
}
function projectError(path,msg){throw Error(path+': '+msg)}
function projectString(x,path,max=__dmImports["00-core"].PROJECT_TEXT_LIMITS.longText,required=false){
 if(typeof x!=='string'||x.length>max||(required&&!x.length))projectError(path,'nieprawidłowy tekst lub przekroczony limit '+max);
 return x;
}
function projectId(x,path){
 projectString(x,path,__dmImports["00-core"].PROJECT_TEXT_LIMITS.id,true);
 if(!/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(x)||['__proto__','prototype','constructor'].includes(x))projectError(path,'niebezpieczny identyfikator');
 return x;
}
const PROJECT_COLOR_FALLBACK='#8fa9c7'; // Domain-safe color, independent of UI theme and import validation.
function safeProjectColor(value){
 const v=typeof value==='string'?value.trim():'';
 if(v.length>__dmImports["00-core"].PROJECT_TEXT_LIMITS.cssColor||!v||/[<>"'`\\;{}!@]/.test(v))return PROJECT_COLOR_FALLBACK;
 if(/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(v))return v;
 if(/^[a-z]{3,24}$/i.test(v)&&CSS.supports('color',v))return v;
 if(/^(?:rgb|rgba|hsl|hsla)\([\d.,%\s+\-/]+\)$/i.test(v)&&CSS.supports('color',v))return v;
 return PROJECT_COLOR_FALLBACK;
}
function projectColor(x,path){
 if(typeof x!=='string'||safeProjectColor(x)!==x.trim())projectError(path,'nieprawidłowy kolor CSS');
 return x;
}
function historyApplyDelta(previous,delta){
 if(typeof delta==='string')return delta;
 if(!delta||delta.kind!=='splice'||!Number.isInteger(delta.p)||!Number.isInteger(delta.s)||
    delta.p<0||delta.s<0||delta.p+delta.s>previous.length||typeof delta.t!=='string')throw Error('Uszkodzony wpis historii');
 return previous.slice(0,delta.p)+delta.t+previous.slice(previous.length-delta.s);
}
function materializeHistory(entries,index){
 if(index<0||index>=entries.length)throw Error('Brak wpisu historii');
 let start=index;
 while(start>=0&&typeof entries[start]!=='string')start--;
 if(start<0)throw Error('Brak punktu kontrolnego historii');
 let value=entries[start];
 for(let i=start+1;i<=index;i++)value=historyApplyDelta(value,entries[i]);
 return value;
}
// V8 may retain the backing string of a substring or rope. A detached copy
// ensures a retained history entry cannot keep evicted snapshots alive.
function historyDetachedString(value){return JSON.parse(JSON.stringify(value))}
function historyEncode(previous,next,forceFull=false){
 if(forceFull||typeof previous!=='string')return next;
 const limit=Math.min(previous.length,next.length);
 let p=0;while(p<limit&&previous.charCodeAt(p)===next.charCodeAt(p))p++;
 let suffix=0;while(suffix<limit-p&&previous.charCodeAt(previous.length-1-suffix)===next.charCodeAt(next.length-1-suffix))suffix++;
 const delta={kind:'splice',p,s:suffix,t:historyDetachedString(next.slice(p,next.length-suffix))};
 return JSON.stringify(delta).length+32<next.length?delta:next;
}
function historyCost(entry){return (typeof entry==='string'?entry.length:JSON.stringify(entry).length)*2}
// A bounded history stays at HISTORY_LIMIT after eviction. Absolute array
// indices therefore cannot determine the checkpoint cadence.
function historyCheckpointNeeded(entries,index,interval){
 let previous=index-1;
 while(previous>=0&&typeof entries[previous]!=='string')previous--;
 return previous<0||index-previous>=interval;
}
function graphSolveVertical(grouped,alignment,h,placement='center'){
 const groups=alignment.groups;
 if(!groups.length)return new Map();
 const halfHeight=new Map(groups.map(g=>[g,Math.max(...grouped.get(g).map(id=>h(id)))/2]));
 const next=new Map(groups.map(g=>[g,[]]));
 for(const edge of alignment.arcs)next.get(edge.u).push(edge);
 const earliest=new Map(groups.map(g=>[g,halfHeight.get(g)]));
 for(const g of alignment.topo){
  for(const edge of next.get(g))earliest.set(edge.v,Math.max(earliest.get(edge.v),earliest.get(g)+edge.gap));
 }
 if(placement==='top')return earliest;
 const minSpan=Math.max(...groups.map(g=>earliest.get(g)+halfHeight.get(g)));
 const latest=new Map(groups.map(g=>[g,minSpan-halfHeight.get(g)]));
 for(const g of alignment.topo.slice().reverse()){
  for(const edge of next.get(g))latest.set(g,Math.min(latest.get(g),latest.get(edge.v)-edge.gap));
 }
 return new Map(groups.map(g=>[g,(earliest.get(g)+latest.get(g))/2-minSpan/2]));
}
const validation={...createProjectValidator({isRecord,projectError,projectString,projectId,projectColor,...__dmImports['00-core']}),projectId,projectString,projectColor,safeProjectColor};
const history={historyApplyDelta,materializeHistory,historyEncode,historyCost,historyCheckpointNeeded};
export {dmZone,DM_WRITING_MAX,DM_ANALYTICS_STATUS,PROJECT_SCHEMA_VERSION,PROJECT_LIMITS,PROJECT_TEXT_LIMITS,validation,history,graphSequenceTopology,migrationWorkingTopology,graphSolveVertical,isRecord};
