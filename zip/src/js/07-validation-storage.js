function* __dmFactory6(__dmImports){
// 10-validation-storage.js
yield Object.freeze({get applyTrackFilter(){return applyTrackFilter},set applyTrackFilter(__dmValue){applyTrackFilter=__dmValue},
get attr(){return attr},
get browserSaveDisplay(){return browserSaveDisplay},set browserSaveDisplay(__dmValue){browserSaveDisplay=__dmValue},
get cell(){return cell},
get chapterIndex(){return chapterIndex},
get chapterItems(){return chapterItems},set chapterItems(__dmValue){chapterItems=__dmValue},
get compactView(){return compactView},set compactView(__dmValue){compactView=__dmValue},
get formatActiveTime(){return formatActiveTime},set formatActiveTime(__dmValue){formatActiveTime=__dmValue},
get formatJsonExportDate(){return formatJsonExportDate},set formatJsonExportDate(__dmValue){formatJsonExportDate=__dmValue},
get getCat(){return getCat},
get getCh(){return getCh},
get getLabel(){return getLabel},
get getTag(){return getTag},
get getTrack(){return getTrack},
get boardSelection(){return boardSelection},set boardSelection(__dmValue){boardSelection=__dmValue},
get initializeProjectDatabase(){return initializeProjectDatabase},set initializeProjectDatabase(__dmValue){initializeProjectDatabase=__dmValue},
get labelSorter(){return labelSorter},
get persistWorkspaceSnapshot(){return persistWorkspaceSnapshot},
get commitMigrationSnapshots(){return commitMigrationSnapshots},
get hasUnsavedBrowserRevision(){return hasUnsavedBrowserRevision},
get flushProjectDatabaseSave(){return flushProjectDatabaseSave},
get readStorageConflict(){return readStorageConflict},
get resolveStorageConflict(){return resolveStorageConflict},
get readStorageRecovery(){return readStorageRecovery},set readStorageRecovery(__dmValue){readStorageRecovery=__dmValue},
get resetTrackFilter(){return resetTrackFilter},set resetTrackFilter(__dmValue){resetTrackFilter=__dmValue},
get restartSessionClock(){return restartSessionClock},set restartSessionClock(__dmValue){restartSessionClock=__dmValue},
get restoreViewPreferences(){return restoreViewPreferences},set restoreViewPreferences(__dmValue){restoreViewPreferences=__dmValue},
get save(){return save},set save(__dmValue){save=__dmValue},
get saveViewPreferences(){return saveViewPreferences},set saveViewPreferences(__dmValue){saveViewPreferences=__dmValue},
get sessionActiveMs(){return sessionActiveMs},set sessionActiveMs(__dmValue){sessionActiveMs=__dmValue},
get setTrackFilterOpen(){return setTrackFilterOpen},set setTrackFilterOpen(__dmValue){setTrackFilterOpen=__dmValue},
get showAllTracks(){return showAllTracks},set showAllTracks(__dmValue){showAllTracks=__dmValue},
get sortedLabels(){return sortedLabels},
get storageCanRestoreHistory(){return storageCanRestoreHistory},
get storageOtherWriter(){return storageOtherWriter},set storageOtherWriter(__dmValue){storageOtherWriter=__dmValue},
get tickActiveProjectTime(){return tickActiveProjectTime},set tickActiveProjectTime(__dmValue){tickActiveProjectTime=__dmValue},
get toast(){return toast},set toast(__dmValue){toast=__dmValue},
get trackFilterActive(){return trackFilterActive},set trackFilterActive(__dmValue){trackFilterActive=__dmValue},
get trackFilterDraft(){return trackFilterDraft},set trackFilterDraft(__dmValue){trackFilterDraft=__dmValue},
get trackFilterOpen(){return trackFilterOpen},set trackFilterOpen(__dmValue){trackFilterOpen=__dmValue},
get trackFilterPanelMarkup(){return trackFilterPanelMarkup},set trackFilterPanelMarkup(__dmValue){trackFilterPanelMarkup=__dmValue},
get trackFilterSearch(){return trackFilterSearch},set trackFilterSearch(__dmValue){trackFilterSearch=__dmValue},
get updateJsonExportDisplay(){return updateJsonExportDisplay},set updateJsonExportDisplay(__dmValue){updateJsonExportDisplay=__dmValue},
get updateStorageStatus(){return updateStorageStatus},set updateStorageStatus(__dmValue){updateStorageStatus=__dmValue},
get updateTrackFilterList(){return updateTrackFilterList},set updateTrackFilterList(__dmValue){updateTrackFilterList=__dmValue},
get visibleTracks(){return visibleTracks},set visibleTracks(__dmValue){visibleTracks=__dmValue}});
function openProjectDatabase(){
 if(!('indexedDB' in window))return Promise.resolve(null);
 return new Promise(resolve=>{
  let request,settled=false;
  const timeout=setTimeout(()=>finish(null),5000);
  const finish=value=>{if(!settled){settled=true;clearTimeout(timeout);resolve(value)}};
  try{request=indexedDB.open(__dmImports["09-storage-state"].PROJECT_DB_NAME,1)}catch{return finish(null)}
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(__dmImports["09-storage-state"].PROJECT_DB_STORE))db.createObjectStore(__dmImports["09-storage-state"].PROJECT_DB_STORE,{keyPath:'id'})};
  request.onsuccess=()=>{const db=request.result;if(settled){db.close();return}db.onversionchange=()=>{
   db.close();if(__dmImports["09-storage-state"].projectDB!==db)return;
   __dmImports["09-storage-state"].projectDB=null;__dmImports["09-storage-state"].dbIsWorking=false;
   // Utrata połączenia z istniejącą bazą nie uprawnia do promowania starego modelu.
   storageDatabaseLost=true;
   for(const type of __dmImports["00-core"].PROJECT_TYPES)storageSetError(type,Error('Połączenie z IndexedDB zostało zamknięte z powodu zmiany wersji bazy.'));
   toast('Połączenie z bazą zostało zamknięte. Zapis chroniony do ponownego otwarcia aplikacji.','critical');
  };finish(db)};
  request.onerror=()=>finish(null);
  request.onblocked=()=>finish(null);
 });
}
function readDatabaseRecord(db,id){return new Promise((resolve,reject)=>{
 try{const tx=db.transaction(__dmImports["09-storage-state"].PROJECT_DB_STORE,'readonly');const req=tx.objectStore(__dmImports["09-storage-state"].PROJECT_DB_STORE).get(id);req.onsuccess=()=>resolve(req.result===undefined?null:req.result);req.onerror=()=>reject(req.error||Error('Błąd odczytu IndexedDB'));tx.onabort=()=>reject(tx.error||Error('Przerwany odczyt IndexedDB'))}catch(err){reject(err)}
})}
function readDatabaseProject(db,id){return readDatabaseRecord(db,id)}
function readDatabaseTimer(db,id){return readDatabaseRecord(db,id).catch(()=>null)}
// Co 5 s zapisujemy tylko kilkadziesiąt bajtów, a nie całą planszę i zdjęcia.
// Wspólny dziennik rewizji: rozpoznaj zmianę przez inną kartę nawet wtedy,
// gdy jej zegar jest starszy. Osobna blokada konfliktu nie znika przy imporcie.
const storageSessionId=(0,__dmImports['00-core'].uid)();
const databaseRevisions=Object.create(null),localRevisions=Object.create(null);
const storageConflicts=new Set();
let storageOtherWriter=false;
let storageRelease=null,storageLockDone=null,storageHandoff=Promise.resolve(),storageDesiredFocus=false;
let storageTransition=false,storageChannel=null,storageRemoteNotice=false,storageFocusGeneration=0;
let storagePassiveQueued=false,storagePassiveRendering=false;
const storageTimerNotices=new Set();
let storageTimerReading=false;
const storageUncommitted=new Set();
const storageMergeBases=new Map(),storageMergeDrafts=new Map();
function storageRememberMergeBase(type,entry){
 if(entry?.project&&entry.checksum===storagePayloadChecksum(entry.project))storageMergeBases.set(type,{project:entry.project,revision:revisionOf(entry)});
 else storageMergeBases.delete(type);
}
// DM_TEXT_MERGE_BEGIN
// Scalanie trójstronne: tylko istniejące pola tekstowe, bez zmian struktury.
function storageMergeTextProjects(base,local,remote,choices=null,allowNoChanges=false){
 if(!base?.projectId||base.projectId!==local?.projectId||base.projectId!==remote?.projectId)return null;
 const copy=p=>JSON.parse(JSON.stringify(p));
 const canonical=value=>JSON.stringify(value,(_key,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
 function split(project){
  const shape=copy(project),fields=new Map();
  for(const key of ['selected','checks','orientation','graphChaptersVisible','activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince'])delete shape[key];
  for(const ch of shape.chapters||[])for(const row of ch.rows||[])if(row.cells)for(const key of Object.keys(row.cells))if(Array.isArray(row.cells[key])&&!row.cells[key].length)delete row.cells[key];
  const take=(obj,key,path)=>{if(typeof obj?.[key]==='string'){fields.set(JSON.stringify([...path,key]),obj[key]);obj[key]=null}};
  for(const key of ['projectName','graphDescription'])take(shape,key,[]);
  for(const [id,event] of Object.entries(shape.events||{}))take(event,'text',['events',id]);
  for(const key of ['tracks','chapters','graphChapters'])for(const [index,item] of (shape[key]||[]).entries()){
   take(item,'name',[key,index]);if(key!=='tracks')take(item,'desc',[key,index]);
  }
  return {shape:canonical(shape),fields};
 }
 const b=split(base),l=split(local),r=split(remote);
 if(b.shape!==l.shape||b.shape!==r.shape||b.fields.size!==l.fields.size||b.fields.size!==r.fields.size)return null;
 const result=copy(remote),conflicts=[];let localChanges=0,unresolved=0;
 for(const [path,bv] of b.fields){
  if(!l.fields.has(path)||!r.fields.has(path))return null;
  const lv=l.fields.get(path),rv=r.fields.get(path);
  if(lv===bv)continue;
  let value=lv;
  if(rv!==bv&&rv!==lv){
   if(choices===null)return null;
   conflicts.push({path,base:bv,local:lv,remote:rv});
   const choice=Object.hasOwn(choices,path)?choices[path]:null;
   if(choice==='remote')value=rv;else if(choice!=='local')unresolved++;
  }
  const keys=JSON.parse(path),last=keys.pop();let target=result;
  for(const key of keys)target=target[key];target[last]=value;localChanges++;
 }
 return localChanges||allowNoChanges?{project:result,localChanges,...(choices===null?{}:{conflicts,unresolved})}:null;
}
// DM_EVENT_ADDITION_MERGE_BEGIN
// Zachowawcze scalanie nowych wydarzeń. Każdy wątek ma najwyżej jednego
// autora zmian strukturalnych; istniejące elementy mogą zmieniać tylko tekst.
function storageMergeAddedEvents(base,local,remote){
 const copy=p=>JSON.parse(JSON.stringify(p));
 const own=(o,k)=>Object.hasOwn(o||{},k);
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(!base?.projectId||base.projectId!==local?.projectId||base.projectId!==remote?.projectId||base.boardMode!==local.boardMode||base.boardMode!==remote.boardMode)return null;
 const baseIds=Object.keys(base.events||{}),trackIds=new Set(base.tracks.map(t=>t.id));
 const graph=base.boardMode==='graph';
 function branch(project){
  if(baseIds.some(id=>!own(project.events,id)))return null;
  const ids=new Set(Object.keys(project.events||{}).filter(id=>!own(base.events,id))),tracks=new Set(),placements=new Set();
  const projection=copy(project),newRows=new Map(),cells=[],orders=new Map();
  for(const id of ids)delete projection.events[id];
  if(project.chapters.length!==base.chapters.length)return null;
  for(const [i,ch] of projection.chapters.entries()){
   const bch=base.chapters[i];if(ch.id!==bch.id)return null;
   const known=new Set(bch.rows.map(r=>r.id)),retained=[],added=[];let after=null,seenNew=false;
   for(const [ri,row] of ch.rows.entries()){
    const original=project.chapters[i].rows[ri],isNew=!known.has(row.id);
    if(isNew&&(Object.keys(row).some(k=>k!=='id'&&k!=='cells')||!Object.values(row.cells).some(a=>a.length)))return null;
    if(graph&&!isNew&&seenNew)return null; // nowe wiersze grafu są dopisywane
    for(const [tid,entries] of Object.entries(row.cells)){
     if(!trackIds.has(tid)||!Array.isArray(entries))return null;
     const incoming=entries.filter(id=>ids.has(id));
     if(isNew&&incoming.length!==entries.length)return null;
     if(incoming.length){
      if(!graph&&entries.length!==1)return null;
      tracks.add(tid);
      for(const id of incoming){if(placements.has(id))return null;placements.add(id)}
      if(!isNew)cells.push({chapter:i,row:row.id,track:tid,value:copy(entries)});
      row.cells[tid]=entries.filter(id=>!ids.has(id));
     }
    }
    if(isNew){added.push({after,row:copy(original)});seenNew=true;}
    else{retained.push(row);after=row.id;}
   }
   if(!equal(retained.map(r=>r.id),bch.rows.map(r=>r.id)))return null;
   ch.rows=retained;if(added.length)newRows.set(i,added);
  }
  if(placements.size!==ids.size)return null;
  for(const [tid,order] of Object.entries(projection.graphTrackOrders||{})){
   if(!Array.isArray(order))return null;
   if(!order.some(id=>ids.has(id)))continue;
   if(!tracks.has(tid))return null;
   orders.set(tid,copy(order));
   const filtered=order.filter(id=>!ids.has(id));
   if(!own(base.graphTrackOrders,tid)){
    const implicit=base.chapters.flatMap(c=>c.rows.flatMap(r=>r.cells[tid]||[]));
    if(!equal(filtered,implicit))return null;
    delete projection.graphTrackOrders[tid];
   }else projection.graphTrackOrders[tid]=filtered;
  }
  for(const key of ['graphChapterAssignments','graphChapterGapPlacement'])for(const id of ids)if(own(projection[key],id))delete projection[key][id];
  return {project,ids,tracks,projection,newRows,cells,orders};
 }
 const l=branch(local),r=branch(remote);
 if(!l||!r||!l.ids.size&&!r.ids.size||[...l.ids].some(id=>r.ids.has(id))||[...l.tracks].some(t=>r.tracks.has(t)))return null;
 if(!graph&&[...l.newRows.keys()].some(i=>r.newRows.has(i)))return null; // wspólna oś SIATKI
 const text=storageMergeTextProjects(base,l.projection,r.projection,null,true);
 if(!text||!l.ids.size&&!text.localChanges)return null;
 const result=text.project;
 const rowIds=new Set(result.chapters.flatMap(c=>c.rows.map(row=>row.id)));
 for(const b of [r,l]){
  for(const id of b.ids){result.events[id]=copy(b.project.events[id]);for(const key of ['graphChapterAssignments','graphChapterGapPlacement'])if(own(b.project[key],id)){result[key]||={};result[key][id]=copy(b.project[key][id]);}}
  for(const [tid,order] of b.orders){result.graphTrackOrders||={};result.graphTrackOrders[tid]=order;}
  for(const c of b.cells)result.chapters[c.chapter].rows.find(row=>row.id===c.row).cells[c.track]=c.value;
  for(const [i,rows] of b.newRows){
   const target=result.chapters[i].rows;let previous=null,lastAfter=null;
   for(const {after,row} of rows){
    if(rowIds.has(row.id))return null;rowIds.add(row.id);
    const anchor=previous&&after===lastAfter?previous:after;
    const pos=graph?target.length:anchor===null?0:target.findIndex(r=>r.id===anchor)+1;
    target.splice(pos,0,row);previous=row.id;lastAfter=after;
   }
  }
 }
 return {project:result,localChanges:text.localChanges+l.ids.size};
}
// DM_EVENT_ADDITION_MERGE_END
// DM_EVENT_DELETION_MERGE_BEGIN
// Usuwanie bez relacji: odtwórz dokładnie usunięcie w modelu, nie zgaduj
// nowych identyfikatorów wierszy, kolejności ani mostów sekwencji.
function storageMergeDeletedEvents(base,local,remote){
 const copy=p=>JSON.parse(JSON.stringify(p));
 const own=(o,k)=>Object.hasOwn(o||{},k);
 const canonical=value=>JSON.stringify(value,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
 if(!base?.projectId||base.projectId!==local?.projectId||base.projectId!==remote?.projectId||base.boardMode!==local.boardMode||base.boardMode!==remote.boardMode)return null;
 const baseIds=Object.keys(base.events||{});
 const positions=new Map();
 for(const ch of base.chapters)for(const row of ch.rows)for(const [tid,ids] of Object.entries(row.cells))for(const id of ids)positions.set(id,tid);
 function prune(project,removed){
  const result=copy(project);if(!removed.size)return result;
  for(const id of removed){
   delete result.events[id];
   for(const key of ['graphChapterAssignments','graphChapterGapPlacement'])if(own(result[key],id))delete result[key][id];
  }
  for(const [tid,order] of Object.entries(result.graphTrackOrders||{}))result.graphTrackOrders[tid]=order.filter(id=>!removed.has(id));
  for(const ch of result.chapters){
   for(const row of ch.rows)for(const [tid,ids] of Object.entries(row.cells))row.cells[tid]=ids.filter(id=>!removed.has(id));
   if(ch.rows.length>1)ch.rows=ch.rows.filter(row=>Object.values(row.cells).some(ids=>ids.length));
   if(!ch.rows.length)return null; // UI tworzy nowy losowy ID; nie rekonstruujemy go.
  }
  return result;
 }
 function branch(project){
  if(Object.keys(project.events||{}).some(id=>!own(base.events,id)))return null;
  const ids=new Set(baseIds.filter(id=>!own(project.events,id))),tracks=new Set();
  for(const id of ids){
   if(!positions.has(id)||(base.graphRelations||[]).some(rel=>rel.from===id||rel.to===id))return null;
   tracks.add(positions.get(id));
  }
  const expected=prune(base,ids);
  if(!expected||!storageMergeTextProjects(expected,project,expected,null,true))return null;
  return {ids,tracks};
 }
 const l=branch(local),r=branch(remote);
 if(!l||!r||!l.ids.size&&!r.ids.size||[...l.tracks].some(t=>r.tracks.has(t)))return null;
 // Usunięcie kontra edycja tego samego wydarzenia jest konfliktem, nie sukcesem.
 for(const [removed,other] of [[l.ids,remote],[r.ids,local]])for(const id of removed){
  if(!own(other.events,id)||canonical(other.events[id])!==canonical(base.events[id]))return null;
 }
 const union=new Set([...l.ids,...r.ids]),b=prune(base,union),lp=prune(local,union),rp=prune(remote,union);
 if(!b||!lp||!rp)return null;
 const text=storageMergeTextProjects(b,lp,rp,null,true);
 if(!text||!l.ids.size&&!text.localChanges)return null;
 return {project:text.project,localChanges:text.localChanges+l.ids.size};
}
// DM_EVENT_DELETION_MERGE_END
// DM_STRUCTURAL_MERGE_BEGIN
// Three-way merge by stable identity, not array index. Never invent order or repair data.
const STRUCTURAL_LOCAL_KEYS=['selected','checks','orientation','graphChaptersVisible','activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince'];
const STRUCTURAL_FIELDS=new Set(['projectName','graphDescription','tracks','chapters','graphChapters','events','categories','noteSections','graphTrackOrders','graphRelations','graphChapterAssignments','graphChapterGapPlacement','writingGoals']);
function structuralCanonical(v){return JSON.stringify(v,(_k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x)}
function structuralContent(p){return Object.fromEntries(Object.entries(p).filter(([k])=>!STRUCTURAL_LOCAL_KEYS.includes(k)))}
function storageMergeStructure(base,local,remote,validate){
 const equal=(a,b)=>structuralCanonical(a)===structuralCanonical(b);
 const copy=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
 const fail=()=>{throw Error('Ambiguous structure')};
 const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const keyed=v=>Array.isArray(v)&&v.every(e=>record(e)&&typeof e.id==='string')&&new Set(v.map(e=>e.id)).size===v.length;
 const keyList=path=>['tracks','chapters','graphChapters','categories','noteSections'].includes(path[0])&&path.length===1||['rows','labels'].includes(path.at(-1))&&path.length===3;
 const forbidden=k=>['__proto__','prototype','constructor'].includes(k);
 function order(b,l,r){
  if(equal(l,b))return r;if(equal(r,b))return l;
  // Both changed: only insertion/deletion with stable surviving order.
  const bs=new Set(b),ls=new Set(l),rs=new Set(r);
  if(b.some(id=>!ls.has(id)&&!rs.has(id)))fail();
  if(l.some(id=>!bs.has(id)&&rs.has(id)))fail();
  if(!equal(l.filter(id=>bs.has(id)),b.filter(id=>ls.has(id)))||!equal(r.filter(id=>bs.has(id)),b.filter(id=>rs.has(id))))fail();
  const survivors=b.filter(id=>ls.has(id)&&rs.has(id)),surv=new Set(survivors),gaps=new Map();
  for(const branch of [l,r]){
   let anchor=null;const own=new Map();
   for(const id of branch){if(bs.has(id)){if(surv.has(id))anchor=id;}else{if(!own.has(anchor))own.set(anchor,[]);own.get(anchor).push(id)}}
   for(const [a,ids] of own){if(gaps.has(a))fail();gaps.set(a,ids)}
  }
  return [...(gaps.get(null)||[]),...survivors.flatMap(id=>[id,...(gaps.get(id)||[])])];
 }
 function merge(b,l,r,path){
  if(equal(l,b))return copy(r);if(equal(r,b))return copy(l);
  if(b===undefined||l===undefined||r===undefined)fail(); // no double create/delete or delete vs edit
  // Notes are HTML/plain-text pairs. Treat each note atomically, not separate fields.
  if(path[0]==='noteSections'&&path.length===2)fail();
  if(Array.isArray(b)||Array.isArray(l)||Array.isArray(r)){
   if(path.length===1&&path[0]==='graphRelations'){
    // Independent relation edits may coexist only when their endpoints are disjoint.
    // A modification of one edge is removal + addition, never an index replacement.
    const relKey=e=>JSON.stringify([e.from,e.to,e.type]);
    if(![b,l,r].every(a=>Array.isArray(a)&&new Set(a.map(relKey)).size===a.length))fail();
    const [bm,lm,rm]=[b,l,r].map(a=>new Map(a.map(e=>[relKey(e),e])));
    const delta=m=>[...bm.keys(),...m.keys()].filter(k=>bm.has(k)!==m.has(k));
    const lc=new Set(delta(lm)),rc=new Set(delta(rm));
    if(!lc.size||!rc.size)fail(); // do not guess reorder or metadata edits
    for(const m of [lm,rm]){
     if(!equal([...m.keys()].filter(k=>bm.has(k)),[...bm.keys()].filter(k=>m.has(k))))fail();
     for(const [k,v] of m)if(bm.has(k)&&!equal(v,bm.get(k)))fail();
    }
    const endpoints=keys=>new Set([...keys].flatMap(k=>JSON.parse(k).slice(0,2)));
    const le=endpoints(lc),re=endpoints(rc);if([...le].some(id=>re.has(id)))fail();
    return [...r.filter(e=>!lc.has(relKey(e))),...l.filter(e=>!bm.has(relKey(e)))].map(copy);
   }
   if(!keyList(path)||!keyed(b)||!keyed(l)||!keyed(r))fail();
   const ids=order(b.map(e=>e.id),l.map(e=>e.id),r.map(e=>e.id));
   const [bm,lm,rm]=[b,l,r].map(a=>new Map(a.map(e=>[e.id,e]))),out=new Map();
   for(const id of new Set([...bm.keys(),...lm.keys(),...rm.keys()])){
    const v=merge(bm.get(id),lm.get(id),rm.get(id),[...path,id]);if(v!==undefined)out.set(id,v);
   }
   if(out.size!==ids.length||ids.some(id=>!out.has(id)))fail();return ids.map(id=>out.get(id));
  }
  if(record(b)&&record(l)&&record(r)){
   const result={};for(const k of new Set([...Object.keys(b),...Object.keys(l),...Object.keys(r)])){
    if(forbidden(k))fail();const v=merge(b[k],l[k],r[k],[...path,k]);if(v!==undefined)result[k]=v;
   }return result;
  }
  if(equal(l,r)&&typeof l==='string'&&['name','text','desc','projectName','graphDescription'].includes(path.at(-1)))return copy(l);
  fail();
 }
 // Structural edits of the same track are ambiguous even when stored in different rows.
 function trackFootprints(p){
  const result=new Map((p.tracks||[]).map(t=>[t.id,[]]));
  for(const c of p.chapters||[])for(const row of c.rows||[])for(const [tid,ids] of Object.entries(row.cells||{}))if(ids.length){if(!result.has(tid))fail();result.get(tid).push([c.id,row.id,ids]);}
  for(const [tid,entries] of result)entries.push(p.graphTrackOrders?.[tid]||null);
  return result;
 }
 try{
  if(!base?.projectId||base.projectId!==local?.projectId||base.projectId!==remote?.projectId||base.boardMode!==local.boardMode||base.boardMode!==remote.boardMode)return null;
  const b=structuralContent(base),l=structuralContent(local),r=structuralContent(remote);
  if(equal(b,l))return null;
  for(const k of new Set([...Object.keys(b),...Object.keys(l),...Object.keys(r)]))if(!STRUCTURAL_FIELDS.has(k)&&(!equal(b[k],l[k])||!equal(b[k],r[k])))return null;
  const [bf,lf,rf]=[base,local,remote].map(trackFootprints);
  for(const id of new Set([...bf.keys(),...lf.keys(),...rf.keys()]))if(!equal(bf.get(id),lf.get(id))&&!equal(bf.get(id),rf.get(id)))return null;
  // If no structural or other non-text change, leave existing text policy in charge.
  if(storageMergeTextProjects(base,local,base,null,true)&&storageMergeTextProjects(base,remote,base,null,true))return null;
  const result=merge(b,l,r,[]);
  // Do not let graph assignments, relations or cell references silently dangle.
  if(result.boardMode==='grid'&&result.chapters.some(c=>c.rows.some(row=>Object.values(row.cells).some(ids=>ids.length>1)))){
   // Historical SIATKA files can have multiple tiles; do not create new multi-tile cells.
   const allowed=new Map();for(const p of [local,remote])for(const c of p.chapters)for(const row of c.rows)for(const [t,ids] of Object.entries(row.cells))if(ids.length>1){const k=JSON.stringify([c.id,row.id,t]);if(!allowed.has(k))allowed.set(k,[]);allowed.get(k).push(ids)}
   for(const c of result.chapters)for(const row of c.rows)for(const [t,ids] of Object.entries(row.cells))if(ids.length>1&&!allowed.get(JSON.stringify([c.id,row.id,t]))?.some(a=>equal(a,ids)))return null;
  }
  for(const k of STRUCTURAL_LOCAL_KEYS)if(Object.hasOwn(remote,k))result[k]=copy(remote[k]);
  validate(result);return {project:result,localChanges:1};
 }catch{return null}
}
function storageStructuralConflictPlan(base,draft,remotes){
 if(!remotes.length||[draft,...remotes].some(p=>p.projectId!==base.projectId||p.boardMode!==base.boardMode))return null;
 // Do not turn a pure textual conflict (including a hidden intermediate one) into a whole-project choice.
 if([draft,...remotes].every(p=>storageMergeTextProjects(base,p,base,null,true)))return null;
 const summarize=p=>{
  const fields=[['tracks','Wątki'],['chapters','Rozdziały SIATKI'],['graphChapters','Rozdziały GRAFU'],['events','Wydarzenia'],['categories','Etykiety'],['graphRelations','Relacje'],['graphTrackOrders','Kolejność'],['graphChapterAssignments','Przypisania'],['graphChapterGapPlacement','Położenie'],['noteSections','Notatki'],['writingGoals','Cele'],['projectName','Nazwa projektu'],['graphDescription','Opis grafu']];
  return p.projectName+'\n'+Object.keys(p.events||{}).length+' wydarzeń | '+(p.tracks||[]).length+' wątków\nZmiany względem wspólnej wersji: '+(fields.filter(([k])=>structuralCanonical(base[k])!==structuralCanonical(p[k])).map(([,label])=>label).join(', ')||'brak');
 };
 return {mode:'whole',conflicts:[{path:JSON.stringify(['wholeProject']),base:summarize(base),local:summarize(draft),remote:summarize(remotes.at(-1))}]};
}
// DM_STRUCTURAL_MERGE_END

// Ręczne rozstrzygnięcie wielorewizyjne. Nie ukrywaj konfliktu pośredniego,
// którego nie można rozstrzygnąć na podstawie końcowych wartości.
function storageManualTextPlan(base,draft,remoteSnapshots){
 if(!Array.isArray(remoteSnapshots)||!remoteSnapshots.length)return null;
 const paths=new Set();let plan=null;
 for(const remote of remoteSnapshots){
  plan=storageMergeTextProjects(base,draft,remote,{});
  if(!plan)return null;
  for(const field of plan.conflicts)paths.add(field.path);
 }
 const finalPaths=new Set(plan.conflicts.map(field=>field.path));
 if(!finalPaths.size||[...paths].some(path=>!finalPaths.has(path)))return null;
 return plan;
}
// DM_TEXT_MERGE_END
// DM_TEXT_ANCESTRY_BEGIN
// Dowód ciągłości: wyłącznie bieżący rekord IDB i jego uporządkowane,
// nieprzerwane kopie historyczne. Nie zgaduj rodzica po czasie ani po treści.
function storageTextMergeChain(record,baseRevision,type){
 const entries=[record,...(Array.isArray(record?.backups)?record.backups.slice(0,STORAGE_BACKUP_LIMIT):[])],chain=[];
 const id=record?.project?.projectId;
 if(!id||typeof baseRevision!=='string')return null;
 try{
  for(const entry of entries){
   if(!entry?.checksum||entry.project?.projectId!==id)return null;
   storageValidatedEntry(entry,type);
   const revision=revisionOf(entry),child=chain.at(-1);
   if(child&&(child.textMergeParent!==revision||child.updatedAt<=entry.updatedAt))return null;
   chain.push(entry);
   if(revision===baseRevision)return chain;
  }
 }catch{return null}
 return null;
}
// Dokładny token potwierdzonego łańcucha, również podczas transakcji CAS.
function storageTextChainToken(chain){
 return JSON.stringify(chain.map(entry=>[revisionOf(entry),entry.textMergeParent??null,entry.project]));
}
// DM_TEXT_ANCESTRY_END
function storageTryTextMerge(type,old,record,local){
 const base=storageMergeDrafts.get(type),root=__dmImports["00-core"].root;
 if(!base||!old||!storageRelease||!storageFocused()||type!==__dmImports["00-core"].activeProjectType||storageSaveErrors.has(type)||storageFallbackErrors.has(type)||pendingStorageRepairs.has(type)||__dmImports["09-storage-state"].dbPending||footerWritesInFlight)return null;
 if((0,__dmImports["50-ui-render"].storageViewBusy)()||(0,__dmImports["09-storage-state"].pendingJsonDraft)()||root.querySelector('.edit-input,.edit-textarea,.empty-lane-name[contenteditable],.dm-settings-overlay:not([hidden]),.graph-track-picker-backdrop:not([hidden]),.project-switch-backdrop')||document.querySelector('dialog[open]'))return null;
 // Tylko zgodne głowy obu magazynów i dowód wspólnej rewizji.
 if(!record||!local||revisionOf(record)!==revisionOf(local)||!record.checksum||local.format!==1)return null;
 try{
  storageValidatedEntry(record,type);storageValidatedEntry(local,type);
  const chain=storageTextMergeChain(record,base.revision,type);
  if(!chain)return null;
  // Każda pośrednia rewizja także musi dopuszczać bezpieczne scalenie.
  // Nie przekraczamy importu/resetu, zmian struktury ani konfliktu pola,
  // nawet gdy późniejsza rewizja przywróciła poprzednią treść.
  const prepare=__dmImports["06-core-state"].prepareLoadedProject,snapshot=__dmImports["09-storage-state"].projectSnapshot;
  const baseSnapshot=snapshot(prepare(base.project)),localSnapshot=snapshot(old);
  let merged=null;
  for(const entry of chain.slice().reverse()){
   const remoteSnapshot=snapshot(prepare(entry.project));
   merged=storageMergeTextProjects(baseSnapshot,localSnapshot,remoteSnapshot)||storageMergeAddedEvents(baseSnapshot,localSnapshot,remoteSnapshot)||storageMergeDeletedEvents(baseSnapshot,localSnapshot,remoteSnapshot)||storageMergeStructure(baseSnapshot,localSnapshot,remoteSnapshot,__dmImports["05-validation"].checkProjectData);
   if(!merged)return null;
   (0,__dmImports["05-validation"].checkProjectData)(merged.project);
  }
  const next=merged.project;
  next.jsonBackupDirty=true;
  next.jsonDirtySince=Math.min(...[old.jsonDirtySince,record.project.jsonDirtySince,Date.now()].filter(v=>Number.isSafeInteger(v)&&v>0&&v<=Date.now()));
  (0,__dmImports["05-validation"].checkProjectData)(next);
  return next;
 }catch{return null}
}
// DM_MERGED_UNDO_BEGIN
// Only undo the text actually applied to the remote head. Never resurrect the
// draft or the old common base. The current view and non-history data stay local.
function storageMergedUndoPair(current,remote,snapshot,validate=null,whole=false){
 const reverse=storageMergeTextProjects(current,remote,current);
 let prior=reverse?.project;
 if(!prior&&(storageMergeAddedEvents(remote,current,remote)||storageMergeDeletedEvents(remote,current,remote)||(validate&&storageMergeStructure(remote,current,remote,validate))||(whole&&current.projectId===remote.projectId&&current.boardMode===remote.boardMode&&structuralCanonical(structuralContent(current))!==structuralCanonical(structuralContent(remote))))){
  // Cofnij wyłącznie lokalne zmiany strukturalne i tekst, zachowaj głowę zdalną i metadane karty.
  prior=JSON.parse(JSON.stringify(remote));
  for(const key of ['selected','checks','orientation','graphChaptersVisible','activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince']){
   if(Object.hasOwn(current,key))prior[key]=current[key];else delete prior[key];
  }
 }
 if(!prior)return null;
 const previous=snapshot(prior),latest=snapshot(current);
 return previous===latest?null:[previous,latest];
}
// DM_MERGED_UNDO_END
function storageInstallMergedUndo(type,remote,expected,model,initialHistory,initialState,whole=false){
 const core=__dmImports["06-core-state"],history=__dmImports["08-history-state"],db=__dmImports["09-storage-state"];
 // Asynchronous completion must not replace a newer edit, history or workspace.
 if(dmTestSession||type!==__dmImports["00-core"].activeProjectType||core.state!==model||history.history!==initialHistory||history.historyIndex!==0||history.historySnapshot()!==initialState)return false;
 if(storageConflicts.has(type)||storageSaveErrors.has(type)||storageFallbackErrors.has(type)||storageUnsavedRevisions.has(type)||storageUncommitted.has(type)||pendingStorageRepairs.has(type)||db.dbPending||footerWritesInFlight)return false;
 const persisted=storageMergeBases.get(type);
 if(!persisted||databaseRevisions[type]!==localRevisions[type]||persisted.revision!==databaseRevisions[type]||JSON.stringify(persisted.project)!==JSON.stringify(expected))return false;
 try{
  const pair=storageMergedUndoPair(core.state,(0,core.prepareLoadedProject)(remote),history.historySnapshot,__dmImports["05-validation"].checkProjectData,whole);
  if(!pair)return false;
  (0,__dmImports["05-validation"].checkProjectData)(db.projectSnapshot(JSON.parse(pair[0])));
  history.history=pair;history.historyIndex=1;history.lastHistoryKind='';history.lastHistoryAt=0;
  __dmImports["00-core"].workspaceMemory[type]={state:core.state,history:pair,historyIndex:1,lastHistoryKind:'',lastHistoryAt:0};
  return true;
 }catch{return false}
}
// DM_SHARED_UNDO_BEGIN
const SHARED_HISTORY_STEPS=5,SHARED_HISTORY_BYTES=2*1024*1024;
const SHARED_HISTORY_LOCAL_KEYS=['selected','checks','orientation','graphChaptersVisible','activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince'];
function sharedHistoryContent(project){
 const copy={...project};for(const key of SHARED_HISTORY_LOCAL_KEYS)delete copy[key];
 copy.chapters=(copy.chapters||[]).map(ch=>({...ch,rows:ch.rows.map(r=>({...r,cells:Object.fromEntries(Object.entries(r.cells||{}).filter(([,ids])=>ids.length))}))}));
 return JSON.stringify(copy,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
}
function sharedHistoryWindow(entries,index,read,normalize,head){
 if(!Array.isArray(entries)||!Number.isInteger(index)||index<0||index>=entries.length)return null;
 try{
  const current=normalize(read(entries,index));
  if(sharedHistoryContent(JSON.parse(current))!==sharedHistoryContent(head))return null;
  let bytes=current.length*2, left=[],right=[];
  if(bytes>SHARED_HISTORY_BYTES)return null;
  for(const [direction,out] of [[-1,left],[1,right]]){
   let last=sharedHistoryContent(JSON.parse(current));
   for(let i=index+direction;i>=0&&i<entries.length&&out.length<SHARED_HISTORY_STEPS;i+=direction){
    const value=normalize(read(entries,i)),key=sharedHistoryContent(JSON.parse(value));
    if(key===last)continue;
    if(bytes+value.length*2>SHARED_HISTORY_BYTES)break;
    bytes+=value.length*2;out.push(value);last=key;
   }
  }
  const history=[...left.reverse(),current,...right];
  return history.length>1?{entries:history,index:left.length}:null;
 }catch{return null}
}
function sharedHistoryDecode(payload,head,normalize){
 if(!payload||!Array.isArray(payload.entries)||!Number.isInteger(payload.index)||payload.index<0||payload.index>=payload.entries.length||payload.index>SHARED_HISTORY_STEPS||payload.entries.length-payload.index-1>SHARED_HISTORY_STEPS||payload.entries.length<2)return null;
 let bytes=0;
 for(const entry of payload.entries){if(typeof entry!=='string'||(bytes+=entry.length*2)>SHARED_HISTORY_BYTES)return null}
 try{
  const entries=payload.entries.map(normalize),keys=entries.map(e=>sharedHistoryContent(JSON.parse(e)));
  if(keys[payload.index]!==sharedHistoryContent(head)||keys.some((k,i)=>i>0&&k===keys[i-1]))return null;
  return {history:entries,historyIndex:payload.index,lastHistoryKind:'',lastHistoryAt:0};
 }catch{return null}
}
// DM_SHARED_UNDO_END
function storageSharedHistoryNormalize(raw,head,type){
 const db=__dmImports["09-storage-state"],history=__dmImports["08-history-state"];
 const source=JSON.parse(raw);
 if(!source||source.projectId!==head.projectId||source.boardMode!==head.boardMode)throw Error('Inny projekt historii');
 // Validation requires timing metadata; it is never restored from history.
 for(const key of SHARED_HISTORY_LOCAL_KEYS){delete source[key];if(Object.hasOwn(head,key))source[key]=head[key]}
 const snapshot=db.projectSnapshot(source);
 (0,__dmImports["05-validation"].checkProjectData)(snapshot);
 if((0,__dmImports["00-core"].inferProjectType)(snapshot)!==type)throw Error('Inny typ historii');
 return history.historySnapshot((0,__dmImports["06-core-state"].prepareLoadedProject)(snapshot));
}
function storageCaptureSharedHistory(snapshot,type,pair=null){
 const history=__dmImports["08-history-state"],codec=__dmImports["07-history-codec"];
 return sharedHistoryWindow(pair||history.history,pair?1:history.historyIndex,codec.materializeHistory,raw=>storageSharedHistoryNormalize(raw,snapshot,type),snapshot);
}
function storageAttachSharedHistory(record,payload){
 if(payload)record.sharedUndo={...payload,format:1,checksum:storagePayloadChecksum([revisionOf(record),payload])};
}
function storageReadSharedHistory(record,type,model,mirrorRevision){
 try{
  const data=record?.sharedUndo;
  if(!data||data.format!==1||!record.checksum||revisionOf(record)!==mirrorRevision||record.checksum!==storagePayloadChecksum(record.project))return null;
  // Bound input before hashing, including hostile metadata from a damaged database.
  if(!Array.isArray(data.entries)||data.entries.length>2*SHARED_HISTORY_STEPS+1||!Number.isInteger(data.index))return null;
  let bytes=0;for(const entry of data.entries){if(typeof entry!=='string'||(bytes+=entry.length*2)>SHARED_HISTORY_BYTES)return null}
  const payload={entries:data.entries,index:data.index};
  if(data.checksum!==storagePayloadChecksum([revisionOf(record),payload]))return null;
  if(sharedHistoryContent(model)!==sharedHistoryContent(record.project))return null;
  return sharedHistoryDecode(payload,record.project,raw=>storageSharedHistoryNormalize(raw,model,type));
 }catch{return null}
}
function storageApplySharedHistory(data,model){
 const history=__dmImports["08-history-state"];
 Object.assign(history,data||{history:[history.historySnapshot(model)],historyIndex:0,lastHistoryKind:'',lastHistoryAt:0});
}

// Ostatnia rewizja wymagająca potwierdzenia zapisu, osobno dla każdego projektu.
const storageUnsavedRevisions=new Map();
let storageDatabaseLost=false;
function hasUnsavedBrowserRevision(){return storageUnsavedRevisions.size>0}
function storageMarkPersisted(type,stamp){if(storageUnsavedRevisions.get(type)===stamp)storageUnsavedRevisions.delete(type)}
const storageSaveErrors=new Map(),storageFallbackErrors=new Map(),storageTimerErrors=new Map();
const pendingStorageRepairs=new Set();
let footerWritesInFlight=0;
const STORAGE_BACKUP_LIMIT=5;
// Kontrola integralności danych, nie podpis kryptograficzny. Starsze zapisy bez sumy pozostają czytelne.
function storagePayloadChecksum(project){
 const text=JSON.stringify(project);let a=2166136261,b=0x9e3779b9;
 for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,0x85ebca6b);b^=b>>>13}
 return '1:'+text.length+':'+(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');
}
function storageValidatedEntry(entry,type){
 if(!entry?.project||!(0,__dmImports["09-storage-state"].normalizeProjectStamp)(entry.updatedAt)||(entry.format!==undefined&&entry.format!==1))throw Error('Brak poprawnej migawki lub daty zapisu');
 if(Object.hasOwn(entry,'checksum')&&entry.checksum!==storagePayloadChecksum(entry.project))throw Error('Niezgodna suma kontrolna migawki');
 (0,__dmImports["05-validation"].checkProjectData)(entry.project);
 if((0,__dmImports["00-core"].inferProjectType)(entry.project)!==type)throw Error('Niepoprawny typ projektu');
 return entry;
}
// Tylko odzyskiwanie zapisów: usuń osierocone, nieautorytatywne
// podpowiedzi położenia. Nie zmieniaj wydarzeń ani prawdziwych przypisań.
// Walidator pozostaje rygorystyczny dla zapisu i importu.
function storageRecoverGapEntry(entry,type){
 if(type!=='graph'||!entry?.project||entry.project.boardMode!=='graph')return null;
 const project=entry.project,hints=project.graphChapterGapPlacement;
 if(Object.hasOwn(entry,'checksum')&&entry.checksum!==storagePayloadChecksum(project))return null;
 if(!(0,__dmImports["09-storage-state"].isRecord)(hints)||!(0,__dmImports["09-storage-state"].isRecord)(project.events))return null;
 const orphanIds=Object.keys(hints).filter(id=>!Object.hasOwn(project.events,id));
 if(!orphanIds.length||orphanIds.some(id=>['__proto__','prototype','constructor'].includes(id)))return null;
 const cleanHints={...hints};for(const id of orphanIds)delete cleanHints[id];
 const repaired={...entry,project:{...project,graphChapterGapPlacement:cleanHints,jsonBackupDirty:true}};
 if(Object.hasOwn(entry,'checksum'))repaired.checksum=storagePayloadChecksum(repaired.project);
 try{storageValidatedEntry(repaired,type);return repaired}catch{return null}
}
function storageSetError(type,error){storageSaveErrors.set(type,String(error?.message||error));updateStorageStatus()}
function storageClearError(type){storageSaveErrors.delete(type);updateStorageStatus()}
function storageHistory(previous,snapshot,type){
 const result=[],seen=new Set([(0,__dmImports["09-storage-state"].projectFingerprint)(snapshot)]);
 for(const entry of [previous,...(Array.isArray(previous?.backups)?previous.backups:[])]){
  if(result.length>=STORAGE_BACKUP_LIMIT)break;
  try{storageValidatedEntry(entry,type);const key=(0,__dmImports["09-storage-state"].projectFingerprint)(entry.project);if(seen.has(key))continue;seen.add(key);result.push({updatedAt:entry.updatedAt,writerId:entry.writerId,project:entry.project,checksum:entry.checksum??storagePayloadChecksum(entry.project),...(typeof entry.textMergeParent==='string'?{textMergeParent:entry.textMergeParent}:{})})}catch{}
 }
 return result;
}
function storageCandidates(record,type){
 const result=[];
 for(const entry of [record,...(Array.isArray(record?.backups)?record.backups.slice(0,STORAGE_BACKUP_LIMIT):[])]){
  try{result.push(storageValidatedEntry(entry,type))}catch{const repaired=storageRecoverGapEntry(entry,type);if(repaired)result.push(repaired)}
 }
 return result;
}
function storageBestCandidate(records,type){return records.flatMap(record=>storageCandidates(record,type)).sort((a,b)=>b.updatedAt-a.updatedAt)[0]||null}
function browserSaveDisplay(){
 if(dmTestSession)return {state:"pending",text:"ZAPIS WYŁĄCZONY",title:"Projekt testowy – zmiany tylko w pamięci sesji."};
 if(!__dmImports["09-storage-state"].dbInitialized)return {state:'pending',text:'PRZEGLĄDARKA: SPRAWDZANIE',title:'Wczytywanie pamięci przeglądarki.'};
 const bad=__dmImports["00-core"].PROJECT_TYPES.filter(t=>storageSaveErrors.has(t)||storageFallbackErrors.has(t)||storageTimerErrors.has(t)||storageConflicts.has(t)||__dmImports["00-core"].blockedWorkspaceTypes.has(t));
 if(bad.length)return {state:'error',text:'PRZEGLĄDARKA: BŁĄD ZAPISU',title:'Błąd autozapisu: '+bad.map(__dmImports["00-core"].workspaceLabel).join(', ')+'. Sprawdź kopie awaryjne w Opcjach.'};
 if(storageUncommitted.size||(storageOtherWriter&&storageFocused()&&!storageTransition))return {state:'error',text:'PRZEGLĄDARKA: BLOKADA',title:'Zapis zablokowany. Zapisz projekt do pliku przed zamknięciem.'};
 if(__dmImports["09-storage-state"].dbPending||footerWritesInFlight||pendingStorageRepairs.size||storageTransition||(storageOtherWriter&&(storageRemoteNotice||storagePassiveQueued))||(0,__dmImports["09-storage-state"].pendingJsonDraft)())return {state:'pending',text:'PRZEGLĄDARKA: ZAPIS W TOKU',title:'Oczekiwanie na zatwierdzenie edycji, zapis lub synchronizację.'};
 if(hasUnsavedBrowserRevision())return {state:'error',text:'PRZEGLĄDARKA: NIEZAPISANE ZMIANY',title:'Najnowsze zmiany nie mają potwierdzonego zapisu w pamięci przeglądarki.'};
 if(!__dmImports["09-storage-state"].dbIsWorking)return {state:'clean',text:'ZAPIS AWARYJNY',title:'Dostępny tylko zapis awaryjny w przeglądarce. Zapisz projekt do pliku.'};
 return {state:'clean',text:'ZAPISANO W PRZEGLĄDARCE',title:'Brak oczekujących zapisów i wykrytych błędów autozapisu SIATKI i GRAFU.'};
}

const storageFocused=()=>!document.hidden&&document.hasFocus();
function storageNotify(type,kind='project'){try{storageChannel?.postMessage({type,kind,writer:storageSessionId})}catch{}}
function storageTimerPassiveReady(){return !dmTestSession&&!dmTestEntering&&!storageDatabaseLost&&__dmImports["09-storage-state"].dbInitialized&&storageOtherWriter&&!storageFocused()&&!storageTransition;}
function schedulePassiveTimerSync(){
 if(storageTimerReading||!storageTimerNotices.size||!storageTimerPassiveReady())return;
 storageTimerReading=true;
 const generation=storageFocusGeneration;
 const ready=()=>generation===storageFocusGeneration&&storageTimerPassiveReady();
 const types=[...storageTimerNotices];storageTimerNotices.clear();
 (async()=>{
  for(const type of types){
   if(!ready()){storageTimerNotices.add(type);continue;}
   const db=__dmImports["09-storage-state"],core=__dmImports["00-core"],state=__dmImports["06-core-state"];
   const current=()=>type===core.activeProjectType?state.state:core.workspaceMemory[type]?.state;
   const model=current();if(!model)continue;
   let timer=null;
   try{if(db.projectDB)timer=await readDatabaseRecord(db.projectDB,db.workspaceTimerKey(type));}
   catch{storageTimerNotices.add(type);}
   if(!ready()||current()!==model){storageTimerNotices.add(type);continue;}
   mergeProjectTimer(model,timer,readLocalTimer(type));
   if(type===core.activeProjectType){lastTimePersistedAt=Math.max(lastTimePersistedAt,model.totalTimeMs);updateProjectTimerDisplay();}
  }
 })().catch(error=>{for(const type of types)storageTimerNotices.add(type);console.warn('Odczyt liczników',error)}).finally(()=>{storageTimerReading=false;});
}
function storageTimerNotice(type){
 if(!__dmImports["00-core"].PROJECT_TYPES.includes(type))return;
 storageTimerNotices.add(type);schedulePassiveTimerSync();
}
// Rewizja obejmuje rzeczywistą treść, także dla starszych rekordów bez sumy.
const revisionOf=record=>record==null?'absent':JSON.stringify([record.updatedAt??null,record.writerId??null,record.project?.projectId??null,record.project?storagePayloadChecksum(record.project):null,record.checksum??null]);
function storageDivergentHeads(database,local,type){
 if(!database||!local||database.updatedAt!==local.updatedAt)return false;
 try{storageValidatedEntry(database,type);storageValidatedEntry(local,type)}catch{return false}
 return JSON.stringify(database.project)!==JSON.stringify(local.project);
}
const malformedLocalRevision=raw=>'invalid:'+raw;
function storageWriteAllowed(type,ownQueued=false){return (!dmTestSession||ownQueued)&&__dmImports["09-storage-state"].dbInitialized&&!storageDatabaseLost&&!storageOtherWriter&&!storageConflicts.has(type)&&!__dmImports["00-core"].blockedWorkspaceTypes.has(type)}
function storageCanRestoreHistory(){
 if(dmTestSession)return true;
 return !storageTransition&&storageFocused()&&storageWriteAllowed(__dmImports["00-core"].activeProjectType);
}
function storageConflict(type,divergent=false){
 if(storageConflicts.has(type))return;
 storageConflicts.add(type);
 toast(divergent?'Rozbieżne kopie '+(0,__dmImports["00-core"].workspaceLabel)(type)+' mają ten sam znacznik rewizji. Zapis zablokowany. Sprawdź kopie awaryjne.':'Inna karta zmieniła '+(0,__dmImports["00-core"].workspaceLabel)(type)+'. Zachowano lokalne zmiany bez nadpisania wspólnego projektu. Sprawdź Kopie awaryjne lub zapisz projekt do pliku przed zamknięciem.','critical');
 if(typeof updateStorageStatus==='function')updateStorageStatus();
}
function updateStorageStatus(){
 if(typeof __dmImports["00-core"].root==='undefined')return;
 const name=__dmImports["00-core"].root.querySelector('.project-name');if(!name)return;
 const protectedWrite=(storageOtherWriter&&storageFocused()&&!storageTransition)||storageConflicts.has(__dmImports["00-core"].activeProjectType)||__dmImports["00-core"].blockedWorkspaceTypes.has(__dmImports["00-core"].activeProjectType);
 name.toggleAttribute('data-storage-protected',protectedWrite);
 if(protectedWrite){name.setAttribute('aria-description','Zapis zablokowany. Zapisz projekt do pliku przed zamknięciem.');}
 else name.removeAttribute('aria-description');
 (0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
}
// Blokada należy do aktywnej karty, a nie do całego życia dokumentu.
// Przy oczekiwaniu na blokadę nie wolno rozpocząć edycji starego modelu.
async function acquireStorageWriter(wait=false,generation=null){
 const current=()=>storageFocused()&&(generation===null||generation===storageFocusGeneration);
 if(storageRelease)return current();
 storageOtherWriter=true;
 if(!current())return false;
 if(typeof navigator==='undefined'||!navigator.locks?.request){storageOtherWriter=false;return true}
 return new Promise(resolve=>{
  const controller=new AbortController();
  const timeout=wait?setTimeout(()=>controller.abort(),4000):null;
  try{
   const options=wait?{mode:'exclusive',signal:controller.signal}:{mode:'exclusive',ifAvailable:true};
   storageLockDone=navigator.locks.request(__dmImports["09-storage-state"].PROJECT_DB_NAME+':writer',options,lock=>{
    clearTimeout(timeout);
    if(!lock||!current()){resolve(false);return}
    storageOtherWriter=false;
    return new Promise(release=>{storageRelease=release;resolve(true)});
   }).catch(()=>{clearTimeout(timeout);resolve(false)});
  }catch{clearTimeout(timeout);resolve(false)}
 });
}
async function releaseStorageWriter(){
 storageOtherWriter=true;
 const release=storageRelease;storageRelease=null;
 if(release){release();await storageLockDone}
 storageLockDone=null;
}
// Pasywny odbiorca nie przejmuje blokady ani nie zapisuje projektu.
// Nie przebudowujemy otwartego edytora/dialogu. Analityka w trybie podglądu
// ma osobny bezpieczny mechanizm odświeżenia modelu.
function storagePassiveReady(){
 if(dmTestSession||dmTestEntering||storageDatabaseLost||!__dmImports["09-storage-state"].dbInitialized||storageFocused()||!storageOtherWriter||storageRelease||storageTransition)return false;
 const root=__dmImports["00-core"].root;
 if((0,__dmImports["50-ui-render"].storageViewBusy)())return false;
 if((0,__dmImports["09-storage-state"].pendingJsonDraft)()||root.querySelector('.edit-input,.edit-textarea,.empty-lane-name[contenteditable],.dm-settings-overlay:not([hidden]),.graph-track-picker-backdrop:not([hidden]),.project-switch-backdrop'))return false;
 for(const dialog of document.querySelectorAll('dialog[open]'))if(dialog.id!=='dm-analytics'||!dialog.dmCanRefreshProject?.())return false;
 return true;
}
function schedulePassiveStorageSync(){
 if(!storageRemoteNotice||storagePassiveQueued||!storagePassiveReady())return;
 storagePassiveQueued=true;
 storageHandoff=storageHandoff.catch(()=>{}).then(async()=>{
  if(!storageRemoteNotice||!storagePassiveReady())return;
  storageRemoteNotice=false;
  try{await synchronizeStorageProjects(true)}catch(error){storageRemoteNotice=true;console.warn('Odczyt zmian w tle',error)}
 }).finally(()=>{storagePassiveQueued=false;updateStorageStatus()});
}
// Odczyt po przejęciu blokady lub pasywnie w tle. Aktywny slot ostatni:
// po zastosowaniu jego treści render następuje bez kolejnego await.
async function synchronizeStorageProjects(passive=false,generation=null){
 if(dmTestSession||storageDatabaseLost)return;
 const activeType=__dmImports["00-core"].activeProjectType;
 const canApply=()=>!dmTestSession&&!storageDatabaseLost&&(generation===null||(generation===storageFocusGeneration&&storageFocused()))&&(!passive||(storagePassiveReady()&&activeType===__dmImports["00-core"].activeProjectType));
 let renderNeeded=false,mergedType=null,mergedRemote=null;
 for(const type of [...__dmImports["00-core"].PROJECT_TYPES.filter(t=>t!==activeType),activeType]){
  if(!canApply()){storageRemoteNotice=true;return;}
  if(storageConflicts.has(type)||__dmImports["00-core"].blockedWorkspaceTypes.has(type))continue;
  try{
   const record=__dmImports["09-storage-state"].projectDB?await readDatabaseRecord(__dmImports["09-storage-state"].projectDB,(0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type)):null;
   const timer=__dmImports["09-storage-state"].projectDB?await readDatabaseTimer(__dmImports["09-storage-state"].projectDB,(0,__dmImports["09-storage-state"].workspaceTimerKey)(type)):null;
   if(!canApply()){storageRemoteNotice=true;return;}
   let raw=null;try{raw=localStorage.getItem(workspaceLocalCheckpointKey(type))}catch{}let local=null,localRevision='absent';
   if(raw!==null)try{local=JSON.parse(raw);localRevision=revisionOf(local)}catch{localRevision=malformedLocalRevision(raw);pendingStorageRepairs.add(type)}
   if(record)try{storageValidatedEntry(record,type)}catch{pendingStorageRepairs.add(type)}
   if(local)try{storageValidatedEntry(local,type);if(local.format!==1)throw Error('Niepoprawny format kopii')}catch{pendingStorageRepairs.add(type)}
   if(storageDivergentHeads(record,local,type)){storageConflict(type,true);continue}
   const dbRevision=revisionOf(record);
   const changed=dbRevision!==(databaseRevisions[type]??'absent')||localRevision!==(localRevisions[type]??'absent');
   if(!canApply()){storageRemoteNotice=true;return;}
   const old=type===__dmImports["00-core"].activeProjectType?__dmImports["06-core-state"].state:__dmImports["00-core"].workspaceMemory[type]?.state;
   let merged=null;
   if(storageUncommitted.has(type)&&storageMergeDrafts.has(type)){
    if(passive)continue; // nigdy nie zapisuj z pasywnego odbiorcy
    merged=storageTryTextMerge(type,old,record,local);
   }
   if(!merged&&(storageUncommitted.has(type)||(changed&&storageUnsavedRevisions.has(type))||(changed&&type===__dmImports["00-core"].activeProjectType&&(0,__dmImports["09-storage-state"].pendingJsonDraft)()))){storageConflict(type);continue}
   if(changed&&!record&&!local){storageConflict(type);continue}
   if(changed||merged){
    const candidate=storageBestCandidate([record,local],type);
    if(!candidate?.project)throw Error('Brak poprawnej migawki');
    storageValidatedEntry(candidate,type);
    const next=(0,__dmImports["06-core-state"].prepareLoadedProject)(merged||candidate.project);
    if((0,__dmImports["00-core"].inferProjectType)(next)!==type)throw Error('Błędny typ projektu');
    (0,__dmImports["09-storage-state"].initializeJsonBackupStatus)(next);
    const sameProject=old?.projectId===next.projectId;
    // Widok i zaznaczenie pozostają lokalne. Historia nie może odtwarzać starej fabuły.
    if(sameProject){for(const key of ['orientation','graphChaptersVisible','selected','checks'])if(key in old)next[key]=old[key];next.activeTimeMs=Math.max(next.activeTimeMs,old.activeTimeMs||0);next.totalTimeMs=Math.max(next.activeTimeMs,next.totalTimeMs,old.totalTimeMs||0)}
    const contentChanged=!old||(0,__dmImports["09-storage-state"].jsonBackupFingerprint)((0,__dmImports["09-storage-state"].projectSnapshot)(old))!==(0,__dmImports["09-storage-state"].jsonBackupFingerprint)((0,__dmImports["09-storage-state"].projectSnapshot)(next));
    mergeProjectTimer(next,timer,readLocalTimer(type));
    databaseRevisions[type]=dbRevision;localRevisions[type]=localRevision;storageRememberMergeBase(type,candidate);
    __dmImports["09-storage-state"].dbWriteVersionByType[type]=Math.max(__dmImports["09-storage-state"].dbWriteVersionByType[type]||0,(0,__dmImports["09-storage-state"].normalizeProjectStamp)(candidate.updatedAt));
    const shared=!merged&&revisionOf(candidate)===dbRevision?storageReadSharedHistory(record,type,next,localRevision):null;
    if(type===__dmImports["00-core"].activeProjectType){
     if(contentChanged||merged){
      __dmImports["06-core-state"].state=next;
      storageApplySharedHistory(shared,next);
      if(__dmImports["06-core-state"].selected?.type==='event'&&!__dmImports["06-core-state"].state.events[__dmImports["06-core-state"].selected.id]||__dmImports["06-core-state"].selected?.type==='track'&&!getTrack(__dmImports["06-core-state"].selected.id)||__dmImports["06-core-state"].selected?.type==='chapter'&&!getCh(__dmImports["06-core-state"].selected.id))__dmImports["06-core-state"].selected=null;
      boardSelection=boardSelection.filter(id=>__dmImports["06-core-state"].state.events[id]);
      __dmImports["06-core-state"].collapsedChapters=new Set([...__dmImports["06-core-state"].collapsedChapters].filter(id=>getCh(id)));
      __dmImports["40-graph-layout"].graphLocalZoneMemo.clear();__dmImports["06-core-state"].activeNoteRange=null;renderNeeded=true;
     }else{
      for(const key of ['activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince'])__dmImports["06-core-state"].state[key]=next[key];
      storageApplySharedHistory(shared,__dmImports["06-core-state"].state);
     }
     __dmImports["00-core"].workspaceMemory[type]={state:__dmImports["06-core-state"].state,history:__dmImports["08-history-state"].history,historyIndex:__dmImports["08-history-state"].historyIndex,lastHistoryKind:__dmImports["08-history-state"].lastHistoryKind,lastHistoryAt:__dmImports["08-history-state"].lastHistoryAt};
     __dmImports["09-storage-state"].lastProjectRenderFingerprint=(0,__dmImports["09-storage-state"].projectFingerprint)();lastTimePersistedAt=__dmImports["06-core-state"].state.totalTimeMs;
     if(merged){mergedType=type;mergedRemote=candidate.project;}
    }else{
     __dmImports["00-core"].workspaceMemory[type]={state:next,...(shared||{history:[],historyIndex:0,lastHistoryKind:'',lastHistoryAt:0})};
    }
   }else if(old){mergeProjectTimer(old,timer,readLocalTimer(type));}
  }catch(error){if(!canApply()){storageRemoteNotice=true;return;}storageConflict(type);console.warn('Synchronizacja projektu nie powiodła się',error)}
 }
 if(renderNeeded){
  storagePassiveRendering=passive;
  __dmImports["09-storage-state"].renderingStartupProject=true;
  try{(0,__dmImports["50-ui-render"].render)({instantStructure:true});document.getElementById('dm-analytics')?.dmRefreshProject?.(__dmImports["06-core-state"].state)}
  finally{__dmImports["09-storage-state"].renderingStartupProject=false;storagePassiveRendering=false}
 }
 if(mergedType){
  storageUncommitted.delete(mergedType);storageMergeDrafts.delete(mergedType);
  const model=__dmImports["06-core-state"].state,history=__dmImports["08-history-state"],db=__dmImports["09-storage-state"];
  const initialHistory=history.history,initialState=history.historySnapshot(),expected=db.projectSnapshot();
  const pair=storageMergedUndoPair(model,(0,__dmImports["06-core-state"].prepareLoadedProject)(mergedRemote),history.historySnapshot,__dmImports["05-validation"].checkProjectData);
  persistWorkspaceSnapshot(expected,true,false,true,pair);
  await db.dbWriteSequence;
  storageInstallMergedUndo(mergedType,mergedRemote,expected,model,initialHistory,initialState);
 }
 lastTimePersistedAt=__dmImports["06-core-state"].state.totalTimeMs;
 (0,__dmImports["09-storage-state"].updateJsonBackupWarning)();updateJsonExportDisplay();updateProjectTimerDisplay();updateStorageStatus();
}
function databaseRevisionMatches(type,record){
 return revisionOf(record)===(databaseRevisions[type]??'absent');
}
function storageWriteTransaction(db){
 const store=__dmImports["09-storage-state"].PROJECT_DB_STORE;
 try{return db.transaction(store,'readwrite',{durability:'strict'})}catch(error){if(!(error instanceof TypeError))throw error;return db.transaction(store,'readwrite')}
}
function writeDatabaseTimer(){
 const type=__dmImports["00-core"].activeProjectType;
 if(!__dmImports["09-storage-state"].projectDB||!storageWriteAllowed(type))return Promise.resolve();
 const record={id:(0,__dmImports["09-storage-state"].workspaceTimerKey)(type),projectId:__dmImports["06-core-state"].state.projectId,activeTimeMs:Math.round(Math.max(0,Number(__dmImports["06-core-state"].state.activeTimeMs)||0)),totalTimeMs:Math.round(Math.max(__dmImports["06-core-state"].state.activeTimeMs,Number(__dmImports["06-core-state"].state.totalTimeMs)||0)),updatedAt:Date.now()};
 const warn=error=>{storageTimerErrors.set(type,'Zapis czasu IndexedDB: '+String(error?.message||error||'Błąd transakcji'));updateStorageStatus();if(!storageWarningShown){storageWarningShown=true;toast('Nie udało się zapisać czasu pracy - zapisz kopię projektu','critical')}};
 return new Promise(resolve=>{try{const tx=storageWriteTransaction(__dmImports["09-storage-state"].projectDB),store=tx.objectStore(__dmImports["09-storage-state"].PROJECT_DB_STORE);let confirmed=false,changed=false;
  const read=store.get((0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type));
  read.onsuccess=()=>{if(!storageWriteAllowed(type,true))return;if(!databaseRevisionMatches(type,read.result)){storageConflict(type);return}if(read.result?.project?.projectId!==record.projectId)return;
   const prior=store.get(record.id);prior.onsuccess=()=>{
    if(!storageWriteAllowed(type,true))return;
    const old=prior.result;mergeProjectTimer(record,old,readLocalTimer(type));
    if(!sameProjectTimer(record,old)){store.put(record);changed=true;}
    confirmed=true;
   };
  };
  tx.oncomplete=()=>{if(confirmed){
   // A newer timer may already exist (e.g. fallback without Web Locks).
   // Adopt only matching cumulative totals, never add them or change session time.
   const core=__dmImports["00-core"],model=__dmImports["06-core-state"].state;
   if(!dmTestSession&&type===core.activeProjectType&&model.projectId===record.projectId){mergeProjectTimer(model,record);lastTimePersistedAt=Math.max(lastTimePersistedAt,record.totalTimeMs);updateProjectTimerDisplay();}
   storageTimerErrors.delete(type);updateStorageStatus();if(changed)storageNotify(type,'timer')
  }resolve()};tx.onerror=()=>{warn(tx.error);resolve()};tx.onabort=()=>{warn(tx.error);resolve()};
 }catch(error){warn(error);resolve()}})
}
function storageMakeDatabaseRecord(previous,snapshot,type,updatedAt,rejectedLocal=null){
 const record={id:(0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type),updatedAt,writerId:storageSessionId,project:snapshot,checksum:storagePayloadChecksum(snapshot),backups:storageHistory(previous,snapshot,type)};
 if(previous){try{storageValidatedEntry(previous,type)}catch{record.rejected={updatedAt:previous.updatedAt,project:previous.project}}}
 if(previous?.rejected){if(record.rejected)record.rejectedLatest=record.rejected;record.rejected=previous.rejected;}
 if(previous?.rejectedLatest&&!record.rejectedLatest)record.rejectedLatest=previous.rejectedLatest;
 if(rejectedLocal!==null||previous?.rejectedLocal)record.rejectedLocal=rejectedLocal??previous.rejectedLocal;
 return record;
}
function writeDatabaseSnapshot(snapshot,type=__dmImports["00-core"].activeProjectType,updatedAt=(0,__dmImports["09-storage-state"].projectWriteStamp)(type),rejectedLocal=null,ownQueued=false,fromMutation=false,databaseFirst=false,sharedUndo=null){
 if(!storageWriteAllowed(type,ownQueued))return Promise.resolve({persisted:false});
 if(!__dmImports["09-storage-state"].projectDB)return Promise.reject(Error('IndexedDB jest niedostępna'));
 try{(0,__dmImports["05-validation"].checkProjectData)(snapshot);if((0,__dmImports["00-core"].inferProjectType)(snapshot)!==type)throw Error('Niepoprawny typ projektu')}catch(error){storageSetError(type,error);return Promise.reject(error)}
 return new Promise((resolve,reject)=>{
  try{
   const tx=storageWriteTransaction(__dmImports["09-storage-state"].projectDB);
   const store=tx.objectStore(__dmImports["09-storage-state"].PROJECT_DB_STORE),key=(0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type);
   let persisted=false,record=null;
   tx.oncomplete=()=>{if(persisted){storageMarkPersisted(type,updatedAt);databaseRevisions[type]=revisionOf(record);storageRememberMergeBase(type,record);__dmImports["09-storage-state"].dbLastSavedAt=Math.max(__dmImports["09-storage-state"].dbLastSavedAt,updatedAt);storageClearError(type);if(!storageRelease||databaseFirst)saveFallback(snapshot,type,updatedAt,rejectedLocal,ownQueued,true);storageNotify(type)}resolve({persisted})};
   tx.onerror=()=>reject(tx.error||Error('Błąd zapisu IndexedDB'));
   tx.onabort=()=>reject(tx.error||Error('Przerwany zapis IndexedDB'));
   // Atomowy odczyt przed zapisem w tej samej transakcji. Transakcja
   // opóźniona przez inny zapis NIE MOŻE nadpisać nowszego rekordu.
   const read=store.get(key);
   read.onsuccess=()=>{
    if(!storageWriteAllowed(type,ownQueued))return;
    if(!databaseRevisionMatches(type,read.result)){storageConflict(type);return}
    if((0,__dmImports["09-storage-state"].normalizeProjectStamp)(read.result?.updatedAt)>updatedAt){try{storageValidatedEntry(read.result,type);return}catch{}}
    record=storageMakeDatabaseRecord(read.result,snapshot,type,updatedAt,rejectedLocal);
    storageAttachSharedHistory(record,sharedUndo);
    if(fromMutation&&read.result?.project?.projectId===snapshot.projectId&&read.result.checksum){
     try{storageValidatedEntry(read.result,type);record.textMergeParent=revisionOf(read.result)}catch{}
    }
    try{store.put(record);persisted=true}catch(error){try{tx.abort()}catch{}reject(error)}
   };
   read.onerror=()=>{try{tx.abort()}catch{}};
  }catch(err){reject(err)}
 }).catch(error=>{
  // Optional shared undo must not make the project exceed IndexedDB quota.
  // Retry once without it, with the same revision checks and transaction rules.
  if(sharedUndo&&error?.name==='QuotaExceededError')return writeDatabaseSnapshot(snapshot,type,updatedAt,rejectedLocal,ownQueued,fromMutation,databaseFirst,null);
  throw error;
 });
}
// Jedna atomowa migawka awaryjna bieżącego formatu.
const workspaceLocalCheckpointKey=type=>(0,__dmImports["00-core"].workspaceLocalKey)(type)+':checkpoint-v1';
const workspaceLocalTimerKey=type=>(0,__dmImports["00-core"].workspaceLocalKey)(type)+':timer-v1';
// DM_SHARED_TIMER_BEGIN
function validProjectTimer(r){return !!r&&typeof r.projectId==='string'&&Number.isSafeInteger(r.activeTimeMs)&&r.activeTimeMs>=0&&Number.isSafeInteger(r.totalTimeMs)&&r.totalTimeMs>=r.activeTimeMs;}
function sameProjectTimer(a,b){return validProjectTimer(a)&&validProjectTimer(b)&&a.projectId===b.projectId&&a.activeTimeMs===b.activeTimeMs&&a.totalTimeMs===b.totalTimeMs;}
function mergeProjectTimer(project,...records){
 for(const r of records){if(!validProjectTimer(r)||r.projectId!==project.projectId)continue;
  project.activeTimeMs=Math.max(project.activeTimeMs||0,r.activeTimeMs);
  project.totalTimeMs=Math.max(project.activeTimeMs,project.totalTimeMs||0,r.totalTimeMs);
 }
}
// DM_SHARED_TIMER_END
function readLocalTimer(type){try{const r=JSON.parse(localStorage.getItem(workspaceLocalTimerKey(type)));return validProjectTimer(r)?r:null}catch{return null}}
function saveLocalTimer(type=__dmImports["00-core"].activeProjectType,project=__dmImports["06-core-state"].state){
 if(!storageWriteAllowed(type))return false;
 const record={projectId:project.projectId,activeTimeMs:Math.round(Math.max(0,Number(project.activeTimeMs)||0)),totalTimeMs:Math.round(Math.max(project.activeTimeMs,Number(project.totalTimeMs)||0))};
 try{const raw=localStorage.getItem(workspaceLocalCheckpointKey(type));if(raw){let id;try{id=JSON.parse(raw)?.project?.projectId}catch{}if(id&&id!==record.projectId)return false}const previous=readLocalTimer(type);mergeProjectTimer(record,previous);if(!sameProjectTimer(record,previous)){localStorage.setItem(workspaceLocalTimerKey(type),JSON.stringify(record));storageNotify(type,'timer')}if(!__dmImports["09-storage-state"].dbIsWorking)storageTimerErrors.delete(type);updateStorageStatus();return true}catch(error){if(!__dmImports["09-storage-state"].dbIsWorking){storageTimerErrors.set(type,'Zapis czasu: '+String(error?.message||error));updateStorageStatus()}return false}
}
function parseLocalCheckpoint(raw,type){
 const entry=JSON.parse(raw);
 if(entry?.format!==1||!entry.project||!(0,__dmImports["09-storage-state"].normalizeProjectStamp)(entry.updatedAt))
  throw Error('Uszkodzona migawka awaryjna');
 storageValidatedEntry(entry,type);
 return {project:entry.project,updatedAt:entry.updatedAt};
}
function saveFallback(snapshot,type=__dmImports["00-core"].activeProjectType,updatedAt=(0,__dmImports["09-storage-state"].projectWriteStamp)(type),archivedRaw=null,ownQueued=false,committedDatabase=false){
 if(!storageWriteAllowed(type,ownQueued))return false;
 // Bez blokady najpierw zatwierdź rekord IDB; inaczej lokalna kopia
 // przegranej transakcji mogłaby zostać błędnie uznana za nowszy projekt.
 if(__dmImports["09-storage-state"].dbIsWorking&&!storageRelease&&!committedDatabase)return false;
 try{(0,__dmImports["05-validation"].checkProjectData)(snapshot);if((0,__dmImports["00-core"].inferProjectType)(snapshot)!==type)throw Error('Niepoprawny typ projektu')}catch(error){storageSetError(type,error);return false}
 try{
  // Odczyt poprzedniego punktu kontrolnego zapobiega nadpisaniu nowej
  // migawki przez zakończoną po czasie operację starego projektu.
  let previousStamp=0,previous=null,previousRaw=null;
  try{
   const raw=localStorage.getItem(workspaceLocalCheckpointKey(type));
   if(raw){
    previousRaw=raw;const entry=JSON.parse(raw);previous=entry;
    if(revisionOf(entry)!==(localRevisions[type]??'absent')){storageConflict(type);return false}
    previousStamp=entry?.format===1?(0,__dmImports["09-storage-state"].normalizeProjectStamp)(entry.updatedAt):0;
    // Pełną walidację (kosztowną dla tysięcy wydarzeń) wykonujemy
    // tylko gdy wcześniejszy, nowszy zapis miałby blokować bieżący.
    if(previousStamp>updatedAt){
     try{parseLocalCheckpoint(raw,type);return true}catch{previousStamp=0}
    }
   }else if((localRevisions[type]??'absent')!=='absent'){storageConflict(type);return false}
  }catch{if(previousRaw!==null&&malformedLocalRevision(previousRaw)!==(localRevisions[type]??'absent')){storageConflict(type);return false}} // nie nadpisuj obcej uszkodzonej kopii
  // setItem dla JEDNEGO klucza jest atomowe.
  const entry={format:1,updatedAt,writerId:storageSessionId,project:snapshot,checksum:storagePayloadChecksum(snapshot),backups:storageHistory(previous,snapshot,type)};
  let archivedInDatabase=false;
  if(previousRaw){try{parseLocalCheckpoint(previousRaw,type)}catch{
   const key=workspaceLocalCheckpointKey(type)+':rejected';
   if(previousRaw===archivedRaw)archivedInDatabase=true;
   else{const original=localStorage.getItem(key);if(original&&original!==previousRaw)throw Error('Istnieje inna odrzucona kopia. Nie nadpisano jej.');if(!original)localStorage.setItem(key,previousRaw)}
  }}
  // W razie limitu localStorage zmniejszamy historię, nie usuwając bieżącej kopii przed zapisem.
  while(true){try{localStorage.setItem(workspaceLocalCheckpointKey(type),JSON.stringify(entry));break}catch(error){if(!entry.backups.length)throw error;entry.backups.pop()}}
  localRevisions[type]=revisionOf(entry);storageMarkPersisted(type,updatedAt);if(!__dmImports["09-storage-state"].dbIsWorking||committedDatabase)storageRememberMergeBase(type,entry);
  // Drugą kopię oryginału twórz tylko po skutecznym zapisie, jeśli jest miejsce.
  if(archivedInDatabase)try{const key=workspaceLocalCheckpointKey(type)+':rejected';if(!localStorage.getItem(key))localStorage.setItem(key,previousRaw)}catch{}
  storageFallbackErrors.delete(type);updateStorageStatus();
  if(!__dmImports["09-storage-state"].dbIsWorking){storageClearError(type);storageNotify(type)}
  return true;
 }catch(error){storageFallbackErrors.set(type,'localStorage: '+String(error?.message||error));updateStorageStatus();if(!__dmImports["09-storage-state"].dbIsWorking)storageSetError(type,error);return false}
}
// Naprawa nie kończy się na odczycie: odłóż ją do czasu przejęcia blokady,
// utrwal oryginał i zweryfikuj obie bieżące kopie. Nie czyścimy archiwów.
function queueStorageRepairs(){
 if(dmTestSession)return __dmImports["09-storage-state"].dbWriteSequence;
 if(!pendingStorageRepairs.size||storageOtherWriter)return __dmImports["09-storage-state"].dbWriteSequence;
 __dmImports["09-storage-state"].dbWriteSequence=__dmImports["09-storage-state"].dbWriteSequence.catch(()=>{}).then(async()=>{
  for(const type of [...pendingStorageRepairs]){
   if(!storageWriteAllowed(type))continue;
   try{
    let invalidLocal=false,dbRecord=null,invalidDatabase=false,localRecord=null;
    const raw=localStorage.getItem(workspaceLocalCheckpointKey(type));
    let localRevision='absent';
    if(raw!==null){
     try{localRecord=JSON.parse(raw);localRevision=revisionOf(localRecord)}catch{localRevision=malformedLocalRevision(raw)}
     try{parseLocalCheckpoint(raw,type)}catch{invalidLocal=true}
    }
    if(localRevision!==(localRevisions[type]??'absent')){storageConflict(type);continue}
    if(__dmImports["09-storage-state"].dbIsWorking)dbRecord=await readDatabaseRecord(__dmImports["09-storage-state"].projectDB,(0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type));
    if(dmTestSession)return;
    // Migawka i jej stempel muszą powstać razem, przed kolejną zmianą modelu.
    const snapshot=(0,__dmImports["09-storage-state"].projectSnapshot)(type===__dmImports["00-core"].activeProjectType?__dmImports["06-core-state"].state:__dmImports["00-core"].workspaceMemory[type].state),stamp=(0,__dmImports["09-storage-state"].projectWriteStamp)(type);
    (0,__dmImports["05-validation"].checkProjectData)(snapshot);
    if(__dmImports["09-storage-state"].dbIsWorking){
     if(dbRecord)try{storageValidatedEntry(dbRecord,type)}catch{invalidDatabase=true}
     if(!databaseRevisionMatches(type,dbRecord)){storageConflict(type);continue}
     // Nawet gdy główny zapis jest poprawny, zachowaj surową kopię awaryjną
     // w IDB przed jej zastąpieniem. Nie zależy to od limitu localStorage.
     const localStamp=(0,__dmImports["09-storage-state"].normalizeProjectStamp)(storageBestCandidate([localRecord],type)?.updatedAt);
     if(invalidDatabase||!dbRecord||localStamp>(0,__dmImports["09-storage-state"].normalizeProjectStamp)(dbRecord.updatedAt)||(invalidLocal&&dbRecord.rejectedLocal!==raw)){
      const result=await writeDatabaseSnapshot(snapshot,type,stamp,invalidLocal?raw:null);
      if(!result.persisted)throw Error('Nie utrwalono naprawy IndexedDB');
      dbRecord=await readDatabaseRecord(__dmImports["09-storage-state"].projectDB,(0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type));
     }
     storageValidatedEntry(dbRecord,type);
    }
    if(invalidLocal||(!localRecord&&dbRecord)||((0,__dmImports["09-storage-state"].normalizeProjectStamp)(dbRecord?.updatedAt)>(0,__dmImports["09-storage-state"].normalizeProjectStamp)(localRecord?.updatedAt))){
     const mirror=dbRecord?.project??snapshot,mirrorStamp=dbRecord?.updatedAt??stamp;
     if(!saveFallback(mirror,type,mirrorStamp,dbRecord?.rejectedLocal===raw?raw:null,false,!!dbRecord))throw Error(storageFallbackErrors.get(type)||'Nie utrwalono naprawy localStorage (brak blokady lub miejsca)');
     parseLocalCheckpoint(localStorage.getItem(workspaceLocalCheckpointKey(type)),type);
    }
    pendingStorageRepairs.delete(type);storageFallbackErrors.delete(type);storageClearError(type);
    console.info('Naprawa zapisu '+(0,__dmImports["00-core"].workspaceLabel)(type)+' utrwalona i zweryfikowana.');
   }catch(error){storageFallbackErrors.set(type,String(error?.message||error));updateStorageStatus();console.warn('Nie utrwalono naprawy '+(0,__dmImports["00-core"].workspaceLabel)(type)+': '+error.message)}
  }
 });
 return __dmImports["09-storage-state"].dbWriteSequence;
}
// Jedna ścieżka zapisu także dla importu, zmiany typu i metadanych ręcznego eksportu.
// Commit source first, then target; a target failure cannot destroy the source.
async function commitMigrationSnapshots(source,next,expectedTarget){
 const core=__dmImports['00-core'],db=__dmImports['09-storage-state'],from=source.boardMode,to=next.boardMode;
 if(!storageWriteAllowed(from)||!storageWriteAllowed(to)||storageTransition||!storageFocused())throw Error('Brak bezpiecznego prawa zapisu.');
 if(!db.dbIsWorking&&!storageRelease)throw Error('Migracja wymaga IndexedDB albo wyłącznej blokady zapisu.');
 flushProjectDatabaseSave();await db.dbWriteSequence;
 const target=to===from?__dmImports['06-core-state'].state:core.workspaceMemory[to]?.state;
 if((target?db.projectFingerprint(db.projectSnapshot(target)):null)!==expectedTarget)throw Error('Projekt docelowy zmienił się. Rozpocznij ponownie.');
 const persist=async(p,type)=>{
  if(!storageWriteAllowed(type)||!storageFocused()||storageTransition)throw Error('Utracono prawo zapisu.');
  const stamp=db.projectWriteStamp(type);
  if(db.dbIsWorking){const r=await writeDatabaseSnapshot(p,type,stamp,null,false,false,true);if(!r.persisted)throw Error('Nie zatwierdzono zapisu '+core.workspaceLabel(type));}
  else if(!saveFallback(p,type,stamp))throw Error('Nie zatwierdzono kopii '+core.workspaceLabel(type));
 };
 if(from!==to)await persist(source,from);
 await persist(next,to);
}
function persistWorkspaceSnapshot(snapshot=(0,__dmImports["09-storage-state"].projectSnapshot)(),immediate=false,fromMutation=false,databaseFirst=false,mergedUndoPair=null){
 if(dmTestSession||!__dmImports["09-storage-state"].dbInitialized)return;
 const type=__dmImports["00-core"].activeProjectType,stamp=(0,__dmImports["09-storage-state"].projectWriteStamp)(type);
 if(!fromMutation){storageMergeDrafts.delete(type);if(storageOtherWriter)storageUncommitted.add(type)}
 storageUnsavedRevisions.set(type,stamp);
 const checkpointSaved=!databaseFirst&&saveFallback(snapshot,type,stamp);
 queueProjectDatabaseSave(snapshot,immediate||!checkpointSaved,stamp,checkpointSaved,fromMutation,databaseFirst,mergedUndoPair);
 updateStorageStatus();
}
function queueProjectDatabaseSave(snapshot=(0,__dmImports["09-storage-state"].projectSnapshot)(),immediate=false,updatedAt=(0,__dmImports["09-storage-state"].projectWriteStamp)(),checkpointSaved=false,fromMutation=false,databaseFirst=false,mergedUndoPair=null){
 if(dmTestSession)return;
 if(!__dmImports["09-storage-state"].dbInitialized){if(__dmImports["09-storage-state"].bootFinished)__dmImports["09-storage-state"].dbTouchedBeforeLoad=true;return}
 if(!storageWriteAllowed(__dmImports["00-core"].activeProjectType))return;
 try{(0,__dmImports["05-validation"].checkProjectData)(snapshot);if((0,__dmImports["00-core"].inferProjectType)(snapshot)!==__dmImports["00-core"].activeProjectType)throw Error('Niepoprawny typ projektu')}catch(error){storageSetError(__dmImports["00-core"].activeProjectType,error);return}
 if(!__dmImports["09-storage-state"].dbIsWorking){if(!checkpointSaved&&!saveFallback(snapshot,__dmImports["00-core"].activeProjectType,updatedAt)&&!storageWarningShown){storageWarningShown=true;toast('Nie można zapisać projektu - zapisz projekt do pliku','critical')};return}
 if(__dmImports["09-storage-state"].dbPending&&__dmImports["09-storage-state"].dbPending.type!==__dmImports["00-core"].activeProjectType)flushProjectDatabaseSave();
 __dmImports["09-storage-state"].dbPending={snapshot,type:__dmImports["00-core"].activeProjectType,updatedAt,fromMutation,databaseFirst,sharedUndo:storageCaptureSharedHistory(snapshot,__dmImports["00-core"].activeProjectType,mergedUndoPair)};
 (0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
 clearTimeout(__dmImports["09-storage-state"].dbWriteTimer);
 if(immediate){flushProjectDatabaseSave();return}
 __dmImports["09-storage-state"].dbWriteTimer=setTimeout(flushProjectDatabaseSave,__dmImports["09-storage-state"].PROJECT_DB_WRITE_DELAY_MS);
}
function flushProjectDatabaseSave(){
 clearTimeout(__dmImports["09-storage-state"].dbWriteTimer);__dmImports["09-storage-state"].dbWriteTimer=null;
 const pending=__dmImports["09-storage-state"].dbPending;if(!pending)return;
 if(!__dmImports["09-storage-state"].dbIsWorking){if(saveFallback(pending.snapshot,pending.type,pending.updatedAt,null,true))__dmImports["09-storage-state"].dbPending=null;else storageSetError(pending.type,Error('Nie utrwalono oczekującego zapisu'));return;}
 __dmImports["09-storage-state"].dbPending=null;footerWritesInFlight++;(0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
 __dmImports["09-storage-state"].dbWriteSequence=__dmImports["09-storage-state"].dbWriteSequence.catch(()=>{}).then(()=>writeDatabaseSnapshot(pending.snapshot,pending.type,pending.updatedAt,null,true,pending.fromMutation,pending.databaseFirst,pending.sharedUndo)).catch(err=>{
  if(!storageWarningShown){storageWarningShown=true;toast('Nie udało się zapisać w pamięci przeglądarki - zapisz kopię projektu','critical')}
  const recovered=!pending.databaseFirst&&saveFallback(pending.snapshot,pending.type,pending.updatedAt,null,true);
  storageSetError(pending.type,Error('IndexedDB: '+String(err?.message||err)+(recovered?' (zachowano kopię awaryjną)':' (brak nowej kopii awaryjnej)')));
 }).finally(()=>{footerWritesInFlight--;(0,__dmImports["09-storage-state"].updateJsonBackupWarning)()});
}
// Kolejność: IndexedDB → localStorage → pusty projekt dla brakującego slotu.
// Reset nadal daje pusty projekt; nigdy nie nadpisujemy istniejącej pracy.
async function initializeProjectDatabase(){
 const loaded={grid:null,graph:null},timers={grid:null,graph:null},databaseHeads={grid:null,graph:null},databaseStamps={grid:0,graph:0},unreadable=new Set(),repairLocal=new Set(),repairDatabase=new Set();
 try{
  await acquireStorageWriter();
  const db=await openProjectDatabase();__dmImports["09-storage-state"].projectDB=db;__dmImports["09-storage-state"].dbIsWorking=!!db;
  if(db){
   const readProtected=(key,type)=>readDatabaseProject(db,key).catch(err=>{
    if(type){unreadable.add(type);__dmImports["00-core"].blockedWorkspaceTypes.add(type)}
    __dmImports["09-storage-state"].storageRecoveryWarning='Nie udało się odczytać IndexedDB; zapis chroniony przed nadpisaniem.';console.warn(__dmImports["09-storage-state"].storageRecoveryWarning,err);return null;
   });
   const records=await Promise.all([
    readProtected((0,__dmImports["09-storage-state"].workspaceDatabaseKey)('grid'),'grid'),
    readProtected((0,__dmImports["09-storage-state"].workspaceDatabaseKey)('graph'),'graph'),
    readDatabaseTimer(db,(0,__dmImports["09-storage-state"].workspaceTimerKey)('grid')),
    readDatabaseTimer(db,(0,__dmImports["09-storage-state"].workspaceTimerKey)('graph'))
   ]);
   for(const [index,type] of __dmImports["00-core"].PROJECT_TYPES.entries()){
    timers[type]=records[index+2];
    databaseRevisions[type]=revisionOf(records[index]);
    if(records[index]!==null){
     try{
      storageValidatedEntry(records[index],type);
      if((0,__dmImports["00-core"].inferProjectType)(records[index].project)!==type)throw Error('Niepoprawny typ projektu w slocie '+type);
      databaseHeads[type]=records[index];loaded[type]=records[index].project;databaseStamps[type]=(0,__dmImports["09-storage-state"].normalizeProjectStamp)(records[index].updatedAt);__dmImports["09-storage-state"].dbWriteVersionByType[type]=Math.max(__dmImports["09-storage-state"].dbWriteVersionByType[type],databaseStamps[type]);
     }catch(err){
      const recovered=storageBestCandidate([records[index]],type);
      if(recovered){loaded[type]={...recovered.project,jsonBackupDirty:true};databaseStamps[type]=recovered.updatedAt;__dmImports["09-storage-state"].dbWriteVersionByType[type]=Math.max(__dmImports["09-storage-state"].dbWriteVersionByType[type],recovered.updatedAt);repairDatabase.add(type);__dmImports["09-storage-state"].storageRecoveryWarning='Odzyskano poprawny zapis '+(0,__dmImports["00-core"].workspaceLabel)(type)+'. '+err.message}
      else{repairDatabase.add(type);__dmImports["00-core"].blockedWorkspaceTypes.add(type);storageSetError(type,err);__dmImports["09-storage-state"].storageRecoveryWarning='Uszkodzony zapis '+(0,__dmImports["00-core"].workspaceLabel)(type)+': '+err.message;}
      if(recovered)console.info(__dmImports["09-storage-state"].storageRecoveryWarning);else console.warn(__dmImports["09-storage-state"].storageRecoveryWarning,err)
     }
    }
   }
  }
  for(const type of __dmImports["00-core"].PROJECT_TYPES){
   let best=null,invalidLocal=false;
   try{
    const raw=localStorage.getItem(workspaceLocalCheckpointKey(type));
    if(raw){
     const head=JSON.parse(raw);
     localRevisions[type]=revisionOf(head);
     if(storageDivergentHeads(databaseHeads[type],head,type)){
      storageConflict(type,true);
      __dmImports["09-storage-state"].storageRecoveryWarning='Rozbieżne kopie '+(0,__dmImports["00-core"].workspaceLabel)(type)+'. Zapis zablokowany; sprawdź kopie awaryjne.';
      continue;
     }
     const entry=parseLocalCheckpoint(raw,type);
     if(databaseHeads[type]&&revisionOf(databaseHeads[type])===revisionOf(head))storageRememberMergeBase(type,head);
     best={project:entry.project,stamp:entry.updatedAt};
     __dmImports["09-storage-state"].dbWriteVersionByType[type]=Math.max(__dmImports["09-storage-state"].dbWriteVersionByType[type],best.stamp);
    }
   }catch(err){
    invalidLocal=true;try{const raw=localStorage.getItem(workspaceLocalCheckpointKey(type));if(raw){try{JSON.parse(raw)}catch{localRevisions[type]=malformedLocalRevision(raw)}}}catch{};__dmImports["09-storage-state"].storageRecoveryWarning='Błąd kopii awaryjnej '+(0,__dmImports["00-core"].workspaceLabel)(type)+': '+err.message;
    try{const recovered=storageBestCandidate([JSON.parse(localStorage.getItem(workspaceLocalCheckpointKey(type)))],type);if(recovered)best={project:{...recovered.project,jsonBackupDirty:true},stamp:recovered.updatedAt}}catch{}
    if(!best&&!loaded[type]){storageSetError(type,err);console.warn(__dmImports["09-storage-state"].storageRecoveryWarning,err)}else console.info('Kopia awaryjna '+(0,__dmImports["00-core"].workspaceLabel)(type)+' wymaga utrwalenia naprawy: '+err.message);
   }
   if(best&&(!loaded[type]||best.stamp>databaseStamps[type])){loaded[type]=best.project;if(db&&!unreadable.has(type))repairDatabase.add(type);}
   if(db&&loaded[type]&&databaseStamps[type]>(best?.stamp??0)&&!unreadable.has(type))repairLocal.add(type);
   if(best)__dmImports["09-storage-state"].dbWriteVersionByType[type]=Math.max(__dmImports["09-storage-state"].dbWriteVersionByType[type],best.stamp);
   if(best&&!unreadable.has(type)){__dmImports["00-core"].blockedWorkspaceTypes.delete(type);storageSaveErrors.delete(type)}
   if(invalidLocal&&!best&&!loaded[type])__dmImports["00-core"].blockedWorkspaceTypes.add(type);
   if(invalidLocal&&loaded[type]&&!__dmImports["00-core"].blockedWorkspaceTypes.has(type)){
    repairLocal.add(type);
    if(best)__dmImports["09-storage-state"].storageRecoveryWarning='Odzyskano poprawny zapis '+(0,__dmImports["00-core"].workspaceLabel)(type)+'.';
   }
   if(db&&invalidLocal&&best&&!unreadable.has(type))repairDatabase.add(type);
  }
  // Brak zapisów: demonstracja wyłącznie w pamięci, bez tworzenia zapisu pustego projektu.
  const savedTypes=__dmImports["00-core"].PROJECT_TYPES.filter(type=>!!loaded[type]);
  const defaultDemo=!savedTypes.length&&!__dmImports["00-core"].blockedWorkspaceTypes.size;
  if(savedTypes.length&&!loaded[__dmImports["00-core"].activeProjectType])__dmImports["00-core"].activeProjectType=savedTypes[0];
  // Brakujący slot zaczyna się pustym projektem; QA jest tylko sesją tymczasową.
  // Nie nadpisujemy istniejących projektów i nie dotykamy uszkodzonych rekordów.
  for(const type of __dmImports["00-core"].PROJECT_TYPES){
   const fresh=!loaded[type];
   if(fresh)loaded[type]=(0,__dmImports["00-core"].createEmptyProject)(type);
   const prepared=(0,__dmImports["06-core-state"].prepareLoadedProject)(loaded[type]);
   if(fresh)(0,__dmImports["09-storage-state"].markJsonBackupBaseline)(prepared);else (0,__dmImports["09-storage-state"].initializeJsonBackupStatus)(prepared);
   mergeProjectTimer(prepared,timers[type],readLocalTimer(type));
   const shared=!fresh&&!repairDatabase.has(type)&&!repairLocal.has(type)&&!storageConflicts.has(type)?storageReadSharedHistory(databaseHeads[type],type,prepared,localRevisions[type]):null;
   __dmImports["00-core"].workspaceMemory[type]={state:prepared,...(shared||{history:[],historyIndex:0,lastHistoryKind:'',lastHistoryAt:0})};
  }
  if(__dmImports["00-core"].blockedWorkspaceTypes.has(__dmImports["00-core"].activeProjectType)){
   const alternate=__dmImports["00-core"].activeProjectType==='graph'?'grid':'graph';
   if(!__dmImports["00-core"].blockedWorkspaceTypes.has(alternate))__dmImports["00-core"].activeProjectType=alternate;
  }
  if(defaultDemo){
   const demo=(0,__dmImports["06-core-state"].prepareLoadedProject)((0,__dmImports["06-core-state"].loadTestProject)(__dmImports["00-core"].activeProjectType));
   dmDemoHasOwnProject=false;dmTestSession=true;document.documentElement.dataset.testSession='true';
   __dmImports["06-core-state"].state=demo;
  }else __dmImports["06-core-state"].state=__dmImports["00-core"].workspaceMemory[__dmImports["00-core"].activeProjectType].state;
  restoreViewPreferences();
  __dmImports["06-core-state"].selected=null;__dmImports["06-core-state"].hOffset=0;__dmImports["06-core-state"].collapsedChapters=new Set(__dmImports["06-core-state"].collapsedChaptersByType[__dmImports["00-core"].activeProjectType]);
  const activeMemory=__dmImports["00-core"].workspaceMemory[__dmImports["00-core"].activeProjectType];
  storageApplySharedHistory(!dmTestSession&&activeMemory.history.length?{history:activeMemory.history,historyIndex:activeMemory.historyIndex,lastHistoryKind:'',lastHistoryAt:0}:null,__dmImports["06-core-state"].state);
  activeMemory.history=__dmImports["08-history-state"].history;activeMemory.historyIndex=__dmImports["08-history-state"].historyIndex;
  __dmImports["09-storage-state"].renderingStartupProject=true;try{(0,__dmImports["50-ui-render"].render)()}finally{__dmImports["09-storage-state"].renderingStartupProject=false}
 }catch(err){
  console.error('Błąd uruchamiania projektu:',err);
  // Nie zapisuj projektu zastępczego po niepełnej inicjalizacji.
  for(const type of __dmImports["00-core"].PROJECT_TYPES)__dmImports["00-core"].blockedWorkspaceTypes.add(type);
  const fallback=(0,__dmImports["00-core"].createEmptyProject)(__dmImports["00-core"].activeProjectType);
  __dmImports["06-core-state"].state=(0,__dmImports["06-core-state"].prepareLoadedProject)(fallback);(0,__dmImports["09-storage-state"].markJsonBackupBaseline)();__dmImports["00-core"].activeProjectType=(0,__dmImports["00-core"].inferProjectType)(__dmImports["06-core-state"].state);
  __dmImports["00-core"].workspaceMemory[__dmImports["00-core"].activeProjectType]={state:__dmImports["06-core-state"].state,history:[],historyIndex:0,lastHistoryKind:'',lastHistoryAt:0};
  __dmImports["06-core-state"].selected=null;__dmImports["06-core-state"].hOffset=0;__dmImports["08-history-state"].history=[(0,__dmImports["08-history-state"].historySnapshot)()];__dmImports["08-history-state"].historyIndex=0;__dmImports["08-history-state"].lastHistoryKind='';
  __dmImports["09-storage-state"].renderingStartupProject=true;try{(0,__dmImports["50-ui-render"].render)()}finally{__dmImports["09-storage-state"].renderingStartupProject=false}
  __dmImports["09-storage-state"].storageRecoveryWarning='Nie udało się wczytać wszystkich projektów - sprawdź zapis i zapisz kopię projektu.';
 }finally{
  __dmImports["09-storage-state"].dbInitialized=true;
  
  updateStorageStatus();
  if(!dmTestSession&&!storageOtherWriter)try{localStorage.setItem(__dmImports["00-core"].WORKSPACE_ACTIVE_KEY,__dmImports["00-core"].activeProjectType)}catch{}
  if((0,__dmImports["05-validation"].validProject)(__dmImports["06-core-state"].state)){
   // Utrwal odzyskane sloty również wtedy, gdy nie są aktualnie wyświetlane.
   // Zachowaj oryginał w rejected / rejectedLocal; zapis nadal sprawdza rewizję.
   for(const type of [...repairLocal,...repairDatabase])if(!__dmImports["00-core"].blockedWorkspaceTypes.has(type))pendingStorageRepairs.add(type);
   queueStorageRepairs();(0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
   // Nie nadpisuj wczytanego projektu tylko dlatego, że aplikacja została otwarta.
   startActiveProjectTimer();restartSessionClock();
   if(__dmImports["09-storage-state"].storageRecoveryWarning)setTimeout(()=>toast(__dmImports["09-storage-state"].storageRecoveryWarning,'critical'),100);
   (0,__dmImports["45-tutorial"].tutorialAutoStart)();
   if(storageOtherWriter&&storageFocused())projectVisibilityChanged();
  }
 }
}
let storageWarningShown=false;
function save(kind='mutation',existingSnapshot=null,existingFingerprint=null){
 if(__dmImports["09-storage-state"].renderingStartupProject)return;
 if(dmTestSession){
  if(kind!=='timer'&&kind!=='timer-flush'){
   __dmImports["09-storage-state"].lastProjectRenderFingerprint=existingFingerprint||(0,__dmImports["09-storage-state"].projectFingerprint)(existingSnapshot||(0,__dmImports["09-storage-state"].projectSnapshot)());
   (0,__dmImports["08-history-state"].recordHistory)(kind);
  }
  (0,__dmImports["09-storage-state"].updateJsonBackupWarning)();return;
 }
 if(__dmImports["09-storage-state"].dbInitialized&&storageOtherWriter&&kind!=='timer'&&kind!=='timer-flush'){
  const type=__dmImports["00-core"].activeProjectType;
  if(!storageUncommitted.has(type)&&!storageUnsavedRevisions.has(type)&&storageMergeBases.has(type))storageMergeDrafts.set(type,storageMergeBases.get(type));
  storageUncommitted.add(type);
 }
 if(__dmImports["09-storage-state"].dbInitialized&&!storageWriteAllowed(__dmImports["00-core"].activeProjectType)&&!storageWarningShown){storageWarningShown=true;toast('Zapis projektu jest chroniony przed nadpisaniem - zapisz bieżące zmiany do pliku lub przywróć projekt z kopii.','critical')}
 const snapshot=existingSnapshot||(0,__dmImports["09-storage-state"].projectSnapshot)();
 if(kind!=='timer'&&kind!=='timer-flush'){(0,__dmImports["09-storage-state"].latchJsonBackupChange)(snapshot);__dmImports["09-storage-state"].lastProjectRenderFingerprint=existingFingerprint||(0,__dmImports["09-storage-state"].projectFingerprint)(snapshot);}
 // Nie dodawaj tyknięć licznika do historii Ctrl+Z.
 if(kind!=='timer')(0,__dmImports["08-history-state"].recordHistory)(kind);
 if(kind!=='timer'&&kind!=='timer-flush')(0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
 if(!__dmImports["09-storage-state"].dbInitialized){
  if(__dmImports["09-storage-state"].bootFinished)__dmImports["09-storage-state"].dbTouchedBeforeLoad=true;
  saveFallback(snapshot);
 }else{
  // Każda zatwierdzona zmiana tekstu także otrzymuje synchroniczny checkpoint.
  if(kind==='timer'||kind==='timer-flush'){saveLocalTimer();if(__dmImports["09-storage-state"].dbIsWorking)writeDatabaseTimer();}
  else persistWorkspaceSnapshot(snapshot,false,true);
 }
}

// Licznik czasu aktywnej pracy; bezczynność po 15 sekundach wstrzymuje naliczanie.
const PROJECT_IDLE_MS=15_000;
const PROJECT_TIMER_INTERVAL_MS=1000;
const PROJECT_TIMER_SAVE_INTERVAL_MS=5000; // można zmienić na 15000 bez zmian w logice
let timeCounterStarted=false,timeCounterVisible=false,lastTimeTick=0,lastActivityAt=0,lastTimePersistedAt=0;
let sessionActiveMs=0; // nie jest eksportowany ani zapisywany: zeruje się przy otwarciu projektu
function restartSessionClock(){
 sessionActiveMs=0;
 lastTimeTick=performance.now();lastActivityAt=lastTimeTick;
 lastTimePersistedAt=__dmImports["06-core-state"].state.totalTimeMs;
 timeCounterVisible=storageFocused()&&!storageOtherWriter;
 updateProjectTimerDisplay();
}
function formatActiveTime(ms){
 const sec=Math.floor(Math.max(0,ms)/1000),hours=Math.floor(sec/3600),minutes=Math.floor(sec%3600/60),seconds=sec%60;
 return [hours,minutes,seconds].map(n=>String(n).padStart(2,'0')).join(':');
}
function formatJsonExportDate(value){
 const stamp=(0,__dmImports["06-core-state"].normalizeJsonExportDate)(value);
 if(!stamp)return 'brak';
 const date=new Date(stamp);
 return `${String(date.getDate()).padStart(2,'0')}.${String(date.getMonth()+1).padStart(2,'0')}.${date.getFullYear()} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
}
function updateJsonExportDisplay(){
 updateProjectTimerDisplay();
 const field=__dmImports["00-core"].root.querySelector('[data-last-json-export]');if(!field)return;
 field.textContent=formatJsonExportDate(__dmImports["06-core-state"].state.lastJsonExportAt);
 if(__dmImports["06-core-state"].state.lastJsonExportAt)field.setAttribute('datetime',__dmImports["06-core-state"].state.lastJsonExportAt);
 else field.removeAttribute('datetime');
}
function updateProjectTimerDisplay(){
 const root=__dmImports["00-core"].root,project=__dmImports["06-core-state"].state;
 const update=(selector,ms)=>{
  const field=root.querySelector(selector);if(!field)return;
  const text=formatActiveTime(ms);if(field.textContent!==text)field.textContent=text;
 };
 update('[data-total-clock]',project.totalTimeMs??project.activeTimeMs);
 update('[data-active-clock]',project.activeTimeMs);
 update('[data-session-clock]',sessionActiveMs);
 (0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
}
function tickActiveProjectTime(refreshDisplay=true){
 if(!timeCounterStarted)return;
 const now=performance.now();
 if(timeCounterVisible){
  // Zlicz tylko rzeczywisty czas do 15 sekund od ostatniej aktywności.
  const activeUntil=Math.min(now,lastActivityAt+PROJECT_IDLE_MS);
  const delta=Math.max(0,activeUntil-lastTimeTick);
  __dmImports["06-core-state"].state.totalTimeMs=Math.max(__dmImports["06-core-state"].state.activeTimeMs,__dmImports["06-core-state"].state.totalTimeMs??0)+Math.max(0,now-lastTimeTick);
  __dmImports["06-core-state"].state.activeTimeMs+=delta;sessionActiveMs+=delta;
 }
 lastTimeTick=now;
 if(refreshDisplay){updateProjectTimerDisplay();schedulePassiveStorageSync();schedulePassiveTimerSync();}
 if(storageWriteAllowed(__dmImports["00-core"].activeProjectType)&&__dmImports["06-core-state"].state.totalTimeMs-lastTimePersistedAt>=PROJECT_TIMER_SAVE_INTERVAL_MS){
  lastTimePersistedAt=__dmImports["06-core-state"].state.totalTimeMs;
  saveLocalTimer();if(__dmImports["09-storage-state"].dbIsWorking)writeDatabaseTimer();
 }
}
function projectActivity(event){
 if(!timeCounterStarted||!storageFocused()||storageOtherWriter||storageTransition)return;
 // Ruch wskaźnika i przewijanie rozliczają czas natychmiast, ale stopka
 // odświeża się w istniejącym zegarze 1 s. Edycje i operacje zapisu nadal
 // aktualizują status bezpośrednio; nie zmieniamy okresu utrwalania czasu.
 tickActiveProjectTime(!['pointermove','wheel','scroll'].includes(event?.type));
 lastActivityAt=performance.now();
 timeCounterVisible=true;
}
dmResumeOwnStorage=async()=>{if(!dmDemoNeedsSync)return;dmDemoNeedsSync=false;if(!storageFocused()||storageOtherWriter||storageTransition){schedulePassiveStorageSync();return}storageRemoteNotice=false;await synchronizeStorageProjects();await queueStorageRepairs();};
function projectVisibilityChanged(){
 if(dmTestSession)dmDemoNeedsSync=true;
 if(!__dmImports["09-storage-state"].dbInitialized)return;
 const focused=storageFocused();
 if(focused===storageDesiredFocus&&!storageTransition&&(!storageOtherWriter)===focused)return;
 if(focused===storageDesiredFocus&&storageTransition)return;
 tickActiveProjectTime();timeCounterVisible=false;
 storageDesiredFocus=focused;
 const generation=++storageFocusGeneration;
 // Zatwierdź edytor zanim oddamy blokadę. Przejście nie może zgubić tekstu.
 if(!focused&&!storageOtherWriter)document.activeElement?.blur?.();
 storageTransition=true;
 if(focused)__dmImports["00-core"].root.inert=true;
 storageHandoff=storageHandoff.catch(()=>{}).then(async()=>{
  if(!focused){
   if(!storageOtherWriter){
    flushProjectDatabaseSave();await __dmImports["09-storage-state"].dbWriteSequence;
    saveLocalTimer();if(__dmImports["09-storage-state"].dbIsWorking)await writeDatabaseTimer();
    await releaseStorageWriter();
   }
   return;
  }
  if(!storageFocused()||generation!==storageFocusGeneration)return;
  if(!await acquireStorageWriter(true,generation)){if(storageFocused()&&generation===storageFocusGeneration)toast('Nie udało się przejąć zapisu. Przełącz kartę ponownie lub zapisz projekt do pliku.','critical');return}
  if(!storageFocused()||generation!==storageFocusGeneration){await releaseStorageWriter();return}
  storageRemoteNotice=false;await synchronizeStorageProjects(false,generation);
  if(!storageFocused()||generation!==storageFocusGeneration){await releaseStorageWriter();return}
  await queueStorageRepairs();
  if(!storageFocused()||generation!==storageFocusGeneration){await releaseStorageWriter();return}
  if(!storageConflicts.has(__dmImports["00-core"].activeProjectType)&&!__dmImports["00-core"].blockedWorkspaceTypes.has(__dmImports["00-core"].activeProjectType)&&!storageUncommitted.has(__dmImports["00-core"].activeProjectType))storageWarningShown=false;
 }).catch(async error=>{console.warn('Przekazanie zapisu',error);storageConflict(__dmImports["00-core"].activeProjectType);await releaseStorageWriter()}).finally(()=>{
  if(storageFocusGeneration!==generation)return;
  storageTransition=false;__dmImports["00-core"].root.inert=false;
  timeCounterVisible=storageFocused()&&!storageOtherWriter;
  lastTimeTick=performance.now();if(timeCounterVisible)lastActivityAt=lastTimeTick;
  updateStorageStatus();(0,__dmImports["09-storage-state"].updateJsonBackupWarning)();schedulePassiveStorageSync();
 });
}
function flushOnPageHide(){
 if(dmTestSession){
  const pending=__dmImports["09-storage-state"].dbPending;
  if(pending&&storageWriteAllowed(pending.type,true)){saveFallback(pending.snapshot,pending.type,pending.updatedAt,null,true);flushProjectDatabaseSave();}
  return;
 }
 if(!storageWriteAllowed(__dmImports["00-core"].activeProjectType))return;
 tickActiveProjectTime();
 // Nie twórz nowej rewizji fabuły wyłącznie z powodu zamknięcia karty.
 saveLocalTimer();
 const pending=__dmImports["09-storage-state"].dbPending;
 if(pending&&storageWriteAllowed(pending.type,true)){
  saveFallback(pending.snapshot,pending.type,pending.updatedAt,null,true);
  flushProjectDatabaseSave();
 }
 if(__dmImports["09-storage-state"].dbIsWorking)writeDatabaseTimer();
}
function startActiveProjectTimer(){
 if(timeCounterStarted)return;
 timeCounterStarted=true;
 lastTimeTick=performance.now();lastActivityAt=lastTimeTick;
 timeCounterVisible=storageFocused()&&!storageOtherWriter;
 storageDesiredFocus=storageFocused();
 lastTimePersistedAt=__dmImports["06-core-state"].state.totalTimeMs;
 document.addEventListener('visibilitychange',projectVisibilityChanged);
 window.addEventListener('focus',projectVisibilityChanged);
 window.addEventListener('blur',projectVisibilityChanged);
 window.addEventListener('pagehide',flushOnPageHide);
 window.addEventListener('beforeunload',event=>{
  if(dmTestSession){if(dmDemoHasOwnProject&&(storageSaveErrors.size||storageFallbackErrors.size||storageTimerErrors.size||storageUncommitted.size||hasUnsavedBrowserRevision()||storageConflicts.size||(!storageRelease&&__dmImports["09-storage-state"].dbIsWorking&&(__dmImports["09-storage-state"].dbPending||footerWritesInFlight)))){event.preventDefault();event.returnValue='';}return}
  (0,__dmImports["09-storage-state"].protectUnsavedJson)(event);
  if(!storageRelease&&__dmImports["09-storage-state"].dbIsWorking&&(__dmImports["09-storage-state"].dbPending||footerWritesInFlight)){event.preventDefault();event.returnValue='';}
 });
 window.addEventListener('keydown',event=>{if(storageTransition&&storageDesiredFocus){event.preventDefault();event.stopImmediatePropagation()}},true);
 // Edytory zatwierdzane na blur mogą jeszcze nie mieć tekstu w modelu.
 const refreshDraft=()=>queueMicrotask(__dmImports["09-storage-state"].updateJsonBackupWarning);
 for(const name of ['input','focusout','keydown'])__dmImports["00-core"].root.addEventListener(name,event=>{if(event.target.closest?.('[data-json-draft]'))refreshDraft()},true);
 (0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
 // Powiadomienie jest tylko sygnałem do odczytu zweryfikowanych migawek. Nie przyjmujemy treści wiadomości jako danych projektu.
 try{if(typeof BroadcastChannel==='function')storageChannel=new BroadcastChannel(__dmImports["09-storage-state"].PROJECT_DB_NAME+':changes')}catch{}
 const changedElsewhere=()=>{storageRemoteNotice=true;if(dmTestSession)dmDemoNeedsSync=true;updateStorageStatus();schedulePassiveStorageSync()};
 if(storageChannel)storageChannel.onmessage=event=>{if(event.data?.writer===storageSessionId)return;if(event.data?.kind==='timer')storageTimerNotice(event.data.type);else changedElsewhere()};
 window.addEventListener('storage',event=>{
  if(event.key===null||__dmImports["00-core"].PROJECT_TYPES.some(type=>event.key===workspaceLocalCheckpointKey(type)))changedElsewhere();
  for(const type of __dmImports["00-core"].PROJECT_TYPES)if(event.key===null||event.key===workspaceLocalTimerKey(type))storageTimerNotice(type);
 });
 const listen=['pointermove','pointerdown','keydown','wheel','scroll','input','paste','drop','touchstart'];
 for(const eventName of listen){document.addEventListener(eventName,projectActivity,{passive:true,capture:true})}
 setInterval(tickActiveProjectTime,PROJECT_TIMER_INTERVAL_MS);
 updateProjectTimerDisplay();
}

const getCh=id=>__dmImports["06-core-state"].state.chapters.find(c=>c.id===id);
const getTrack=id=>__dmImports["06-core-state"].state.tracks.find(t=>t.id===id);
const getCat=id=>__dmImports["06-core-state"].state.categories.find(c=>c.id===id);
const labelSorter=new Intl.Collator('pl',{sensitivity:'base',numeric:true});
const sortedLabels=labels=>[...(labels||[])].sort((a,b)=>labelSorter.compare(a.name||'',b.name||''));
const getLabel=id=>__dmImports["06-core-state"].state.categories.flatMap(c=>c.labels).find(l=>l.id===id);
const getTag=id=>{for(const c of __dmImports["06-core-state"].state.categories){let l=c.labels.find(x=>x.id===id);if(l)return {...l,color:c.color}}return null};
const cell=(r,t)=>r.cells[t]||(r.cells[t]=[]);
const chapterIndex=c=>c.migrationGap?'Przestrzeń':('Rozdział '+(__dmImports["06-core-state"].state.chapters.slice(0,__dmImports["06-core-state"].state.chapters.indexOf(c)+1).filter(ch=>!ch.migrationGap).length));
const attr=(action,id='',more='')=>`data-action="${action}" data-id="${(0,__dmImports["00-core"].esc)(id)}" ${more}`;
function toast(s,kind='warnings'){if(kind!=='critical'&&!(0,__dmImports["00-core"].notificationEnabled)(kind))return;__dmImports["00-core"].root.querySelector('.toast')?.remove();clearTimeout(__dmImports["06-core-state"].toastTimeout);let n=document.createElement('div');n.className='toast';n.dataset.notificationKind=kind;n.setAttribute('role',kind==='critical'?'alert':'status');n.textContent=s;__dmImports["00-core"].root.appendChild(n);dmPlaceToast();__dmImports["06-core-state"].toastTimeout=setTimeout(()=>n.remove(),2400)}
function chapterItems(c){const {tracks,events}=__dmImports["06-core-state"].state,list=[];for(const r of c.rows)for(const track of tracks)for(const id of r.cells[track.id]||[])if(events[id])list.push({id,event:events[id],track});return list}
// Filtr jest stanem widoku, nie częścią projektu ani eksportowanego JSON.
let trackFilterActive=null; // Set(id) albo null = wszystkie wątki
let trackFilterDraft=new Set(),trackFilterSearch='',trackFilterOpen=false;
function visibleTracks(){
 const state=__dmImports["06-core-state"].state;
 const tracks=trackFilterActive?state.tracks.filter(t=>trackFilterActive.has(t.id)):state.tracks;
 // Kompaktowanie GRAFU ukrywa wyłącznie puste globalnie kolumny.
 // Jawny filtr ma pierwszeństwo; na pustej planszy pozostaw dostęp do wątków.
 if(state.boardMode==='graph'&&document.documentElement.dataset.columnMode==='2'&&(!state.graphChapters?.length||state.graphChaptersVisible===false)&&!trackFilterActive){
  const used=new Set();for(const ch of state.chapters)for(const row of ch.rows)for(const [id,events] of Object.entries(row.cells))if(events.some(e=>state.events[e]))used.add(id);
  const active=tracks.filter(t=>used.has(t.id));if(active.length)return active;
 }
 return tracks;
}
function resetTrackFilter(){trackFilterActive=null;trackFilterDraft.clear();trackFilterSearch='';trackFilterOpen=false}
function trackFilterPanelMarkup(){return `<section class="thread-filter-panel" id="thread-filter-panel" aria-label="Filtr wątków" ${trackFilterOpen?'':'hidden'}><div class="thread-filter-top"><h2 class="toolbar-menu-heading">Filtr wątków</h2><button type="button" class="thread-filter-close" data-action="track-filter-close" aria-label="Zamknij filtr">${dmAIcon('close')}</button></div><input type="search" class="thread-filter-input" value="${(0,__dmImports["00-core"].esc)(trackFilterSearch)}" placeholder="Szukaj wątku…" autocomplete="off" aria-label="Wyszukaj wątek po nazwie"><div class="thread-filter-counter" aria-live="polite"></div>${DM_MENU_SEPARATOR}<div class="thread-filter-list" role="group" aria-label="Wybierz wątki"></div>${DM_MENU_SEPARATOR}<div class="thread-filter-actions"><button type="button" class="dm-menu-row" data-action="track-filter-show-all">Pokaż wszystkie</button><button type="button" class="thread-filter-apply dm-menu-row" data-action="track-filter-apply" disabled>Pokaż wybrane</button></div></section>`}
function updateTrackFilterList(){
 const list=__dmImports["00-core"].root.querySelector('.thread-filter-list');if(!list)return;
 // Wyszukiwarka ogranicza tylko listę checkboxów, nie kasuje wcześniejszych wyborów.
 const key=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[łŁ]/g,'l').toLocaleLowerCase('pl');
 const q=key(trackFilterSearch.trim());
 const matches=__dmImports["06-core-state"].state.tracks.filter(t=>key(t.name).includes(q));
 list.innerHTML=matches.map(t=>`<label class="thread-filter-item dm-menu-row"><input type="checkbox" data-thread-choice="${(0,__dmImports["00-core"].esc)(t.id)}" ${trackFilterDraft.has(t.id)?'checked':''}><span>${(0,__dmImports["00-core"].esc)(t.name||'Bez nazwy')}</span></label>`).join('')||'<div class="thread-filter-empty">Nie znaleziono wątków.</div>';
 const count=__dmImports["06-core-state"].state.tracks.filter(t=>trackFilterDraft.has(t.id)).length;
 const counter=__dmImports["00-core"].root.querySelector('.thread-filter-counter');if(counter)counter.textContent=`Zaznaczono ${count} z ${__dmImports["06-core-state"].state.tracks.length}`;
 const apply=__dmImports["00-core"].root.querySelector('[data-action="track-filter-apply"]');if(apply)apply.disabled=count===0;
}
function setTrackFilterOpen(open){
 trackFilterOpen=!!open;
 const panel=__dmImports["00-core"].root.querySelector('.thread-filter-panel');if(panel)panel.hidden=!trackFilterOpen;
 const button=__dmImports["00-core"].root.querySelector('[data-action="track-filter-toggle"]');if(button)button.setAttribute('aria-expanded',String(trackFilterOpen));
 if(trackFilterOpen){(0,__dmImports["40-graph-layout"].setToolbarMenu)(false);(0,__dmImports["00-core"].clearTooltip)();updateTrackFilterList();__dmImports["00-core"].root.querySelector('.thread-filter-input')?.focus()}
}
function applyTrackFilter(){
 const ids=new Set(__dmImports["06-core-state"].state.tracks.filter(t=>trackFilterDraft.has(t.id)).map(t=>t.id));
 if(!ids.size)return;
 trackFilterActive=ids;trackFilterOpen=false;__dmImports["06-core-state"].hOffset=0;(0,__dmImports["50-ui-render"].render)();
}
function showAllTracks(){resetTrackFilter();__dmImports["06-core-state"].hOffset=0;(0,__dmImports["50-ui-render"].render)()}
let compactView=false;
const VIEW_PREFERENCES_KEY='drabinka-master-2-view-preferences';
let viewPreferences={};
try{const raw=JSON.parse(localStorage.getItem(VIEW_PREFERENCES_KEY)||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw))viewPreferences=raw}catch{}
function saveViewPreferences(){
 if(dmTestSession||storagePassiveRendering)return;
 viewPreferences[__dmImports["00-core"].activeProjectType]={compact:compactView,columnsCompact:document.documentElement.dataset.graphColumnsCompact==='true',columnMode:Number(document.documentElement.dataset.columnMode||0),wiresHidden:document.documentElement.dataset.graphWiresHidden==='true',projectId:__dmImports["06-core-state"].state.projectId,tracks:trackFilterActive?[...trackFilterActive]:null,notesTab:__dmImports["06-core-state"].notesTab, navigatorClosed:__dmImports["06-core-state"].graphNavigatorClosed};
 try{localStorage.setItem(VIEW_PREFERENCES_KEY,JSON.stringify(viewPreferences))}catch{}
}
function restoreViewPreferences(){
 const pref=viewPreferences[__dmImports["00-core"].activeProjectType];
 resetTrackFilter();const graph=__dmImports["00-core"].activeProjectType==='graph';const mode=[0,1,2].includes(pref?.columnMode)?pref.columnMode:(graph?(pref?.columnsCompact?2:0):(pref?.compact?2:0));document.documentElement.dataset.columnMode=String(mode);compactView=graph?pref?.compact===true:mode===2;document.documentElement.dataset.graphColumnsCompact=String(graph&&mode!==0);document.documentElement.dataset.graphWiresHidden=String(__dmImports["00-core"].activeProjectType==='graph'&&(compactView||pref?.wiresHidden===true));__dmImports["06-core-state"].notesTab=pref?.notesTab==='wiki'?'wiki':'notes';
 __dmImports["06-core-state"].graphNavigatorClosed=pref?.navigatorClosed!==false;
 if(!__dmImports["06-core-state"].graphNavigatorClosed&&!__dmImports["06-core-state"].state.events[__dmImports["06-core-state"].graphNavigatorRootId]){
  __dmImports["06-core-state"].graphNavigatorRootId=Object.keys(__dmImports["06-core-state"].state.events)[0]||null;__dmImports["06-core-state"].graphNavigatorViewedId=__dmImports["06-core-state"].graphNavigatorRootId;
 }
 if(pref?.projectId===__dmImports["06-core-state"].state.projectId&&Array.isArray(pref.tracks)){
  const ids=__dmImports["06-core-state"].state.tracks.filter(t=>pref.tracks.includes(t.id)).map(t=>t.id);
  if(ids.length){trackFilterActive=new Set(ids);trackFilterDraft=new Set(ids)}
 }
}

let boardSelection=[];

// DM_MANUAL_CONFLICT_BEGIN
function storageConflictReady(type){
 const core=__dmImports["00-core"],db=__dmImports["09-storage-state"];
 return !dmTestSession&&!dmTestEntering&&!storageDatabaseLost&&db.dbIsWorking&&!!db.projectDB&&db.dbInitialized&&type===core.activeProjectType&&storageFocused()&&!!storageRelease&&!storageOtherWriter&&!storageTransition&&storageConflicts.has(type)&&storageUncommitted.has(type)&&storageMergeDrafts.has(type)&&!core.blockedWorkspaceTypes.has(type)&&!storageSaveErrors.has(type)&&!storageFallbackErrors.has(type)&&!pendingStorageRepairs.has(type)&&!db.dbPending&&!footerWritesInFlight&&!db.pendingJsonDraft();
}
// Exact comparison, not a hash. Only clocks may advance while the modal is open.
function storageConflictLocalToken(snapshot){
 const copy={...snapshot};delete copy.activeTimeMs;delete copy.totalTimeMs;return JSON.stringify(copy);
}
async function readStorageConflict(type){
 if(!storageConflictReady(type))return null;
 const db=__dmImports["09-storage-state"],state=__dmImports["06-core-state"].state;
 const base=storageMergeDrafts.get(type),draft=db.projectSnapshot(state),token=storageConflictLocalToken(draft),generation=storageFocusGeneration;
 try{
  const record=await readDatabaseRecord(db.projectDB,db.workspaceDatabaseKey(type));
  const raw=localStorage.getItem(workspaceLocalCheckpointKey(type)),local=JSON.parse(raw);
  if(!storageConflictReady(type)||generation!==storageFocusGeneration||state!==__dmImports["06-core-state"].state||token!==storageConflictLocalToken(db.projectSnapshot()))return null;
  if(!record?.checksum||local?.format!==1||revisionOf(record)!==revisionOf(local)||JSON.stringify(record.project)!==JSON.stringify(local.project))return null;
  storageValidatedEntry(record,type);storageValidatedEntry(local,type);
  const chain=storageTextMergeChain(record,base.revision,type);
  if(!chain||chain.length<2||JSON.stringify(chain.at(-1).project)!==JSON.stringify(base.project))return null;
  const prepare=__dmImports["06-core-state"].prepareLoadedProject;
  const b=db.projectSnapshot(prepare(base.project));
  const remotes=chain.slice(0,-1).reverse().map(entry=>db.projectSnapshot(prepare(entry.project)));
  const plan=storageManualTextPlan(b,draft,remotes)||storageStructuralConflictPlan(b,draft,remotes);
  if(!plan)return null;
  return {type,generation,token,revision:revisionOf(record),raw,baseRevision:base.revision,chainToken:storageTextChainToken(chain),base:b,draft,remote:remotes.at(-1),mode:plan.mode||'text',conflicts:plan.conflicts};
 }catch{return null}
}
function resolveStorageConflict(preview,choices){
 // Serialize with focus handoff. A blur can invalidate the preview, but must
 // not release the lock before a started transaction has settled.
 const task=storageHandoff.catch(()=>{}).then(async()=>{
  const {type}=preview,db=__dmImports["09-storage-state"],core=__dmImports["06-core-state"],history=__dmImports["08-history-state"];
  const stale=()=>({ok:false,message:'Projekt lub uprawnienie do zapisu uległy zmianie. Otwórz Kopie awaryjne ponownie.'});
  const fresh=await readStorageConflict(type);
  if(!fresh||fresh.mode!==preview.mode||fresh.generation!==preview.generation||fresh.token!==preview.token||fresh.revision!==preview.revision||fresh.raw!==preview.raw||fresh.baseRevision!==preview.baseRevision||fresh.chainToken!==preview.chainToken||JSON.stringify(fresh.conflicts)!==JSON.stringify(preview.conflicts)||JSON.stringify(fresh.remote)!==JSON.stringify(preview.remote))return stale();
  const whole=fresh.mode==='whole',choice=choices[JSON.stringify(['wholeProject'])];
  const plan=whole?(['local','remote'].includes(choice)?{project:JSON.parse(JSON.stringify(choice==='local'?fresh.draft:fresh.remote)),conflicts:fresh.conflicts,unresolved:0}:null):storageMergeTextProjects(fresh.base,fresh.draft,fresh.remote,choices);
  if(!plan||plan.unresolved||Object.keys(choices).length!==plan.conflicts.length)return {ok:false,message:'Wybierz wartość każdego sprzecznego pola.'};
  const old=core.state,stillLocal=()=>type===__dmImports["00-core"].activeProjectType&&!dmTestSession&&core.state===old&&fresh.token===storageConflictLocalToken(db.projectSnapshot());
  const next=plan.project;
  for(const key of ['orientation','graphChaptersVisible','selected','checks'])if(key in old)next[key]=old[key];
  if(whole){next.selected=null;next.checks=[];}
  mergeProjectTimer(next,fresh.remote,{projectId:old.projectId,activeTimeMs:Math.round(old.activeTimeMs||0),totalTimeMs:Math.round(old.totalTimeMs||0)},readLocalTimer(type));
  next.jsonBackupDirty=true;next.jsonDirtySince=Math.min(...[old.jsonDirtySince,next.jsonDirtySince,Date.now()].filter(v=>Number.isSafeInteger(v)&&v>0&&v<=Date.now()));
  const snapshot=db.projectSnapshot(next);
  try{(0,__dmImports["05-validation"].checkProjectData)(snapshot)}catch{return {ok:false,message:'Wynik nie przeszedł walidacji. Nie zapisano zmian.'}}
  let committed;
  const pair=storageMergedUndoPair(core.prepareLoadedProject(snapshot),core.prepareLoadedProject(fresh.remote),history.historySnapshot,__dmImports["05-validation"].checkProjectData,whole);
  const sharedUndo=pair?storageCaptureSharedHistory(snapshot,type,pair):null;
  const commit=payload=>new Promise((resolve,reject)=>{
    const tx=storageWriteTransaction(db.projectDB),store=tx.objectStore(db.PROJECT_DB_STORE);let saved=null;
    tx.oncomplete=()=>resolve(saved);tx.onabort=()=>reject(tx.error||Error('Przerwana transakcja'));tx.onerror=()=>reject(tx.error||Error('Błąd transakcji'));
    const req=store.get(db.workspaceDatabaseKey(type));
    req.onsuccess=()=>{try{
     if(!storageConflictReady(type)||fresh.generation!==storageFocusGeneration||!stillLocal()||localStorage.getItem(workspaceLocalCheckpointKey(type))!==fresh.raw||revisionOf(req.result)!==fresh.revision||JSON.stringify(req.result?.project)!==JSON.stringify(JSON.parse(fresh.raw).project))return;
     const chain=storageTextMergeChain(req.result,fresh.baseRevision,type);
     if(!chain||storageTextChainToken(chain)!==fresh.chainToken)return;
     db.dbWriteVersionByType[type]=Math.max(db.dbWriteVersionByType[type]||0,req.result.updatedAt);
     const stamp=db.projectWriteStamp(type);
     saved=storageMakeDatabaseRecord(req.result,snapshot,type,stamp);
     storageAttachSharedHistory(saved,payload);
     // Explicit conflict resolution is an ancestry boundary, never an automatic merge parent.
     store.put(saved);
    }catch(error){try{tx.abort()}catch{}reject(error)}};
    req.onerror=()=>{try{tx.abort()}catch{}reject(req.error||Error('Błąd odczytu'))};
   });
  try{
   try{committed=await commit(sharedUndo)}catch(error){if(!sharedUndo||error?.name!=='QuotaExceededError')throw error;committed=await commit(null)}
  }catch{return {ok:false,message:'Nie zatwierdzono zapisu. Obie wersje pozostają bez zmian.'}}
  if(!committed)return stale();
  // IDB is committed. Do not replace a changed local model even now.
  if(!stillLocal()){storageNotify(type);return {ok:false,message:'Rozstrzygnięcie zapisano w bazie, ale lokalny projekt zmienił się w trakcie. Zapis lokalny nadal chroniony.'}}
  databaseRevisions[type]=revisionOf(committed);localRevisions[type]=fresh.revision;
  storageRememberMergeBase(type,committed);db.dbLastSavedAt=Math.max(db.dbLastSavedAt,committed.updatedAt);
  core.state=(0,core.prepareLoadedProject)(snapshot);
  if(whole){core.selected=null;boardSelection=[];core.collapsedChapters=new Set([...core.collapsedChapters].filter(id=>getCh(id)));}
  history.history=[history.historySnapshot()];history.historyIndex=0;history.lastHistoryKind='';history.lastHistoryAt=0;
  __dmImports["00-core"].workspaceMemory[type]={state:core.state,history:history.history,historyIndex:0,lastHistoryKind:'',lastHistoryAt:0};
  __dmImports["40-graph-layout"].graphLocalZoneMemo.clear();core.activeNoteRange=null;
  storageConflicts.delete(type);storageUncommitted.delete(type);storageMergeDrafts.delete(type);storageUnsavedRevisions.delete(type);
  const mirror=saveFallback(snapshot,type,committed.updatedAt,null,true,true);
  if(!mirror){pendingStorageRepairs.add(type);storageSetError(type,Error('Rozstrzygnięcie zapisano w IndexedDB, ale nie w kopii awaryjnej.'))}else{storageWarningShown=false;storageClearError(type)}
  db.renderingStartupProject=true;
  try{(0,__dmImports["50-ui-render"].render)({instantStructure:true})}finally{db.renderingStartupProject=false}
  db.lastProjectRenderFingerprint=db.projectFingerprint();lastTimePersistedAt=core.state.totalTimeMs;
  if(mirror)storageInstallMergedUndo(type,fresh.remote,snapshot,core.state,history.history,history.historySnapshot(),whole);
  updateStorageStatus();updateJsonExportDisplay();updateProjectTimerDisplay();storageNotify(type);
  return {ok:true,message:mirror?'Konflikt rozstrzygnięty.':'Rozstrzygnięcie zapisano w IndexedDB. Błąd kopii awaryjnej.'};
 });
 storageHandoff=task.catch(()=>{});
 return task.catch(()=>({ok:false,message:'Nie udało się zakończyć rozstrzygania. Sprawdź status zapisu i kopie awaryjne.'}));
}
// DM_MANUAL_CONFLICT_END

async function readStorageRecovery(type){
 const result={database:null,local:null,rejectedLocal:null,errors:[]};
 if(__dmImports["09-storage-state"].projectDB)try{result.database=await readDatabaseRecord(__dmImports["09-storage-state"].projectDB,(0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type))}catch(e){result.errors.push('IndexedDB: '+e.message)}
 try{result.local=localStorage.getItem(workspaceLocalCheckpointKey(type));result.rejectedLocal=localStorage.getItem(workspaceLocalCheckpointKey(type)+':rejected')}catch(e){result.errors.push('localStorage: '+e.message)}
 let localRecord=null;
 if(result.local)try{localRecord=JSON.parse(result.local);parseLocalCheckpoint(result.local,type)}catch(e){result.errors.push('localStorage: '+e.message)}
 if(result.database)try{storageValidatedEntry(result.database,type)}catch(e){result.errors.push('IndexedDB: '+e.message)}
 if(storageSaveErrors.has(type))result.errors.push(storageSaveErrors.get(type));
 if(storageFallbackErrors.has(type))result.errors.push(storageFallbackErrors.get(type));
 if(storageTimerErrors.has(type))result.errors.push(storageTimerErrors.get(type));
 if(pendingStorageRepairs.has(type))result.errors.push('Naprawa oczekuje na trwały zapis.');
 if(__dmImports["00-core"].blockedWorkspaceTypes.has(type)||storageConflicts.has(type))result.errors.push('Zapis chroniony przed nadpisaniem.');
 const byRevision=new Map(),rejected=[];
 for(const [source,record] of [['IndexedDB',result.database],['localStorage',localRecord]]){
  if(!record)continue;
  const entries=[record,...(Array.isArray(record.backups)?record.backups.slice(0,STORAGE_BACKUP_LIMIT):[])];
  entries.forEach((raw,index)=>{
   let entry,integrity;
   try{entry=storageValidatedEntry(raw,type);integrity=Object.hasOwn(raw,'checksum')?'verified':'legacy'}catch(error){
    entry=storageRecoverGapEntry(raw,type);integrity='repaired';
    if(!entry){rejected.push({source,index,updatedAt:(0,__dmImports["09-storage-state"].normalizeProjectStamp)(raw?.updatedAt),error:String(error.message||error)});return;}
   }
   const key=JSON.stringify([entry.updatedAt,entry.project]); // exact payload, not a short hash or content-only fingerprint
   let copy=byRevision.get(key);if(!copy){copy={...entry,origins:[]};byRevision.set(key,copy);}
   copy.origins.push({source,index,integrity});
  });
 }
 const copies=[...byRevision.values()].sort((a,b)=>b.updatedAt-a.updatedAt);
 const sameStamp=new Map();for(const entry of copies){const group=sameStamp.get(entry.updatedAt)||[];group.push(entry);sameStamp.set(entry.updatedAt,group);}
 for(const group of sameStamp.values())if(group.length>1)for(const entry of group)entry.divergent=true;
 return {raw:result,copies,rejected};
}

}
