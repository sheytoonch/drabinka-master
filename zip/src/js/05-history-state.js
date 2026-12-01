function* __dmFactory4(__dmImports){
// 08-history-state.js
yield Object.freeze({get history(){return history},set history(__dmValue){history=__dmValue},
get historyIndex(){return historyIndex},set historyIndex(__dmValue){historyIndex=__dmValue},
get historySnapshot(){return historySnapshot},set historySnapshot(__dmValue){historySnapshot=__dmValue},
get lastHistoryAt(){return lastHistoryAt},set lastHistoryAt(__dmValue){lastHistoryAt=__dmValue},
get lastHistoryKind(){return lastHistoryKind},set lastHistoryKind(__dmValue){lastHistoryKind=__dmValue},
get recordHistory(){return recordHistory},set recordHistory(__dmValue){recordHistory=__dmValue},
get restoreHistory(){return restoreHistory},set restoreHistory(__dmValue){restoreHistory=__dmValue}});
// Historia obejmuje dane fabuły, ale nie zaznaczenia, tryb wyświetlania ani pozycję kursora.
const HISTORY_LIMIT=120;
const HISTORY_BYTE_LIMIT=16*1024*1024; // Budżet reprezentacji historii w pamięci (UTF-16)
const HISTORY_FULL_INTERVAL=24; // okresowe punkty kontrolne ograniczają koszt odtwarzania
let history=[],historyIndex=-1,historyRestoring=false,lastHistoryKind='',lastHistoryAt=0;
function historySnapshot(project=__dmImports["06-core-state"].state){const copy=JSON.parse(JSON.stringify(project));delete copy.selected;delete copy.checks;delete copy.activeTimeMs;delete copy.totalTimeMs;delete copy.lastJsonExportAt;delete copy.jsonSavedFingerprint;delete copy.jsonBackupDirty;delete copy.jsonDirtySince;return JSON.stringify(copy)}
// Wpis jest pełnym JSON-em albo odwracalną różnicą
// względem poprzedniego wpisu. Porównujemy ciągi JSON, nie referencje modelu:
// to zachowuje zgodność z wszystkimi typami zmian, także zmianami całego projektu.
function historyMaterialize(index){return (0,__dmImports["07-history-codec"].materializeHistory)(history,index)}
function trimHistoryBudget(){
 let total=history.reduce((sum,item)=>sum+(0,__dmImports["07-history-codec"].historyCost)(item),0);
 while(history.length>2&&(history.length>HISTORY_LIMIT||total>HISTORY_BYTE_LIMIT)){
  // Przed usunięciem bazy materializuj następną różnicę - brak sierot.
  const following=(0,__dmImports["07-history-codec"].historyDetachedString)(historyMaterialize(1));
  total-=(0,__dmImports["07-history-codec"].historyCost)(history[0])+(0,__dmImports["07-history-codec"].historyCost)(history[1]);
  history.shift();history[0]=following;total+=(0,__dmImports["07-history-codec"].historyCost)(following);
  historyIndex=Math.max(0,historyIndex-1);
 }
}
function recordHistory(kind='mutation'){
 if(historyRestoring)return;
 const data=historySnapshot();
 if(historyIndex>=0&&historyMaterialize(historyIndex)===data)return;
 const now=Date.now();
 if(kind.startsWith('typing:')&&kind===lastHistoryKind&&now-lastHistoryAt<1100&&historyIndex>0){
  const previous=historyMaterialize(historyIndex-1);
  history[historyIndex]=(0,__dmImports["07-history-codec"].historyEncode)(previous,data,(0,__dmImports["07-history-codec"].historyCheckpointNeeded)(history,historyIndex,HISTORY_FULL_INTERVAL));
 }else{
  history=history.slice(0,historyIndex+1);
  const previous=historyIndex>=0?historyMaterialize(historyIndex):null;
  history.push((0,__dmImports["07-history-codec"].historyEncode)(previous,data,(0,__dmImports["07-history-codec"].historyCheckpointNeeded)(history,history.length,HISTORY_FULL_INTERVAL)));
  historyIndex=history.length-1;
 }
 trimHistoryBudget();
 lastHistoryKind=kind;lastHistoryAt=now;
}
function restoreHistory(direction){
 if(!(0,__dmImports["10-validation-storage"].storageCanRestoreHistory)()){(0,__dmImports["10-validation-storage"].toast)('Cofanie i ponawianie dostępne po przejęciu zapisu.','critical');return}
 const index=historyIndex+direction;if(index<0||index>=history.length){(0,__dmImports["10-validation-storage"].toast)(direction<0?'Brak zmian do cofnięcia':'Brak zmian do ponowienia','hints');return}
 historyRestoring=true;try{
  // Zachowaj aktualny indeks jeśli wpis historii jest uszkodzony.
  const source=JSON.parse(historyMaterialize(index));
  historyIndex=index;
  // Odtwórz pełny stan historii, nie scalaj z późniejszą wersją.
  // Pola opcjonalne nieobecne w starszym stanie (np. podpowiedzi luk)
  // muszą zniknąć przy cofnięciu. Zachowujemy wyłącznie metadane poza historią.
  const meta=Object.fromEntries(['orientation','graphChaptersVisible','activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince'].filter(key=>Object.hasOwn(__dmImports["06-core-state"].state,key)).map(key=>[key,__dmImports["06-core-state"].state[key]]));
  __dmImports["06-core-state"].state={...source,...meta,selected:__dmImports["06-core-state"].state.selected,checks:[]};(0,__dmImports["06-core-state"].normalizeNoteSections)(__dmImports["06-core-state"].state);
  if(__dmImports["06-core-state"].selected?.type==='event'&&!__dmImports["06-core-state"].state.events[__dmImports["06-core-state"].selected.id])__dmImports["06-core-state"].selected=null;
  if(__dmImports["06-core-state"].selected?.type==='track'&&!(0,__dmImports["10-validation-storage"].getTrack)(__dmImports["06-core-state"].selected.id))__dmImports["06-core-state"].selected=null;
  if(__dmImports["06-core-state"].selected?.type==='chapter'&&!(0,__dmImports["10-validation-storage"].getCh)(__dmImports["06-core-state"].selected.id))__dmImports["06-core-state"].selected=null;
  __dmImports["06-core-state"].collapsedChapters=new Set([...__dmImports["06-core-state"].collapsedChapters].filter(id=>(0,__dmImports["10-validation-storage"].getCh)(id)));
  // Historia odtwarza model, nie tymczasowy bufor kamery usuniętego edytora.
  if((0,__dmImports["20-motion-camera"].isGraphMode)()){
   const scroll=__dmImports["00-core"].root.querySelector('.upper-scroll');
   const board=__dmImports["00-core"].root.querySelector('.graph-board');
   const buffer=__dmImports["20-motion-camera"].boardCamera.topBuffer;
   (0,__dmImports["20-motion-camera"].graphCameraReset)();__dmImports["20-motion-camera"].graphMotionPending=null;
   if(__dmImports["20-motion-camera"].graphMotionFrame){cancelAnimationFrame(__dmImports["20-motion-camera"].graphMotionFrame);__dmImports["20-motion-camera"].graphMotionFrame=0}
   if(board)board.style.marginTop='0px';
   if(scroll)scroll.scrollTop=Math.max(0,scroll.scrollTop-buffer);
  }
  __dmImports["06-core-state"].activeNoteRange=null;(0,__dmImports["50-ui-render"].render)();
 }catch(error){(0,__dmImports["09-storage-state"].reportProjectFailure)('HISTORY',error)}finally{historyRestoring=false;lastHistoryKind=''}
}

}
