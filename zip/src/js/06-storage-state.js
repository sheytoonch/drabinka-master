function* __dmFactory5(__dmImports){
// 09-storage-state.js
yield Object.freeze({get PROJECT_DB_NAME(){return PROJECT_DB_NAME},
get PROJECT_DB_STORE(){return PROJECT_DB_STORE},
get PROJECT_DB_WRITE_DELAY_MS(){return PROJECT_DB_WRITE_DELAY_MS},
get bootFinished(){return bootFinished},set bootFinished(__dmValue){bootFinished=__dmValue},
get dbInitialized(){return dbInitialized},set dbInitialized(__dmValue){dbInitialized=__dmValue},
get dbIsWorking(){return dbIsWorking},set dbIsWorking(__dmValue){dbIsWorking=__dmValue},
get dbLastSavedAt(){return dbLastSavedAt},set dbLastSavedAt(__dmValue){dbLastSavedAt=__dmValue},
get dbPending(){return dbPending},set dbPending(__dmValue){dbPending=__dmValue},
get dbTouchedBeforeLoad(){return dbTouchedBeforeLoad},set dbTouchedBeforeLoad(__dmValue){dbTouchedBeforeLoad=__dmValue},
get dbWriteSequence(){return dbWriteSequence},set dbWriteSequence(__dmValue){dbWriteSequence=__dmValue},
get dbWriteTimer(){return dbWriteTimer},set dbWriteTimer(__dmValue){dbWriteTimer=__dmValue},
get dbWriteVersionByType(){return dbWriteVersionByType},
get initializeJsonBackupStatus(){return initializeJsonBackupStatus},set initializeJsonBackupStatus(__dmValue){initializeJsonBackupStatus=__dmValue},
get isRecord(){return isRecord},set isRecord(__dmValue){isRecord=__dmValue},
get jsonBackupFingerprint(){return jsonBackupFingerprint},set jsonBackupFingerprint(__dmValue){jsonBackupFingerprint=__dmValue},
get lastProjectRenderFingerprint(){return lastProjectRenderFingerprint},set lastProjectRenderFingerprint(__dmValue){lastProjectRenderFingerprint=__dmValue},
get latchJsonBackupChange(){return latchJsonBackupChange},set latchJsonBackupChange(__dmValue){latchJsonBackupChange=__dmValue},
get markJsonBackupBaseline(){return markJsonBackupBaseline},set markJsonBackupBaseline(__dmValue){markJsonBackupBaseline=__dmValue},
get normalizeProjectStamp(){return normalizeProjectStamp},set normalizeProjectStamp(__dmValue){normalizeProjectStamp=__dmValue},
get pendingJsonDraft(){return pendingJsonDraft},set pendingJsonDraft(__dmValue){pendingJsonDraft=__dmValue},
get projectColor(){return projectColor},set projectColor(__dmValue){projectColor=__dmValue},
get projectDB(){return projectDB},set projectDB(__dmValue){projectDB=__dmValue},
get projectError(){return projectError},set projectError(__dmValue){projectError=__dmValue},
get projectFingerprint(){return projectFingerprint},set projectFingerprint(__dmValue){projectFingerprint=__dmValue},
get projectId(){return projectId},set projectId(__dmValue){projectId=__dmValue},
get projectSnapshot(){return projectSnapshot},set projectSnapshot(__dmValue){projectSnapshot=__dmValue},
get projectString(){return projectString},set projectString(__dmValue){projectString=__dmValue},
get projectWriteStamp(){return projectWriteStamp},set projectWriteStamp(__dmValue){projectWriteStamp=__dmValue},
get protectUnsavedJson(){return protectUnsavedJson},set protectUnsavedJson(__dmValue){protectUnsavedJson=__dmValue},
get renderingStartupProject(){return renderingStartupProject},set renderingStartupProject(__dmValue){renderingStartupProject=__dmValue},
get reportProjectFailure(){return reportProjectFailure},set reportProjectFailure(__dmValue){reportProjectFailure=__dmValue},
get safeProjectColor(){return safeProjectColor},set safeProjectColor(__dmValue){safeProjectColor=__dmValue},
get saveOnChangedRender(){return saveOnChangedRender},set saveOnChangedRender(__dmValue){saveOnChangedRender=__dmValue},
get storageRecoveryWarning(){return storageRecoveryWarning},set storageRecoveryWarning(__dmValue){storageRecoveryWarning=__dmValue},
get updateJsonBackupWarning(){return updateJsonBackupWarning},set updateJsonBackupWarning(__dmValue){updateJsonBackupWarning=__dmValue},
get workspaceDatabaseKey(){return workspaceDatabaseKey},
get workspaceTimerKey(){return workspaceTimerKey}});
// IndexedDB i atomowa kopia awaryjna localStorage dla bieżącej wersji.
const PROJECT_DB_NAME='drabinka-master-storage-2';
const PROJECT_DB_STORE='projects';
const workspaceDatabaseKey=type=>'workspace:'+type;
const workspaceTimerKey=type=>'active-time:'+type;
const PROJECT_DB_WRITE_DELAY_MS=350;
let projectDB=null,dbInitialized=false,dbIsWorking=false,dbTouchedBeforeLoad=false,bootFinished=false;
let storageRecoveryWarning='';
let renderingStartupProject=false; // pierwszy render nie jest edycją i nie zapisuje projektu
let lastProjectRenderFingerprint=null;
function projectFingerprint(snapshot=null){
 const copy={...(snapshot||projectSnapshot())};
 delete copy.selected;delete copy.checks;delete copy.activeTimeMs;delete copy.totalTimeMs;delete copy.lastJsonExportAt;
 delete copy.jsonSavedFingerprint;delete copy.jsonBackupDirty;delete copy.jsonDirtySince;
 delete copy.orientation;delete copy.boardMode; // stan widoku nie zmienia danych fabuły
 return JSON.stringify(copy);
}
// Porównujemy treść projektu, nie zegar, zaznaczenie ani widoczność rozdziałów.
// Krótki, deterministyczny odcisk (dwa niezależne 32-bitowe akumulatory i długość).
// Metadane ostatniej kopii są przechowywane razem z projektem, także po restarcie.
function jsonBackupFingerprint(snapshot){
 const copy={...snapshot};
 for(const key of ['selected','checks','activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince','orientation','graphChaptersVisible'])delete copy[key];
 // Renderer may materialize missing cells as empty arrays. This is not an edit.
 copy.chapters=(copy.chapters||[]).map(ch=>({...ch,rows:ch.rows.map(r=>({...r,cells:Object.fromEntries(Object.entries(r.cells||{}).filter(([,ids])=>ids.length))}))}));
 const text=JSON.stringify(copy);let a=2166136261,b=0x9e3779b9;
 for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,0x85ebca6b);b^=b>>>13}
 return '1:'+text.length+':'+(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');
}
function markJsonBackupBaseline(project=__dmImports["06-core-state"].state){project.jsonSavedFingerprint=jsonBackupFingerprint(projectSnapshot(project));project.jsonBackupDirty=false;delete project.jsonDirtySince;if(draftClockProject===project){draftClockProject=null;draftClockSince=0}}
// Status zatrzaskowy. Starszy checkpoint bez flagi porównujemy tylko raz.
let draftClockProject=null,draftClockSince=0;
function validDirtySince(value){return Number.isSafeInteger(value)&&value>0&&value<=Date.now();}
function initializeJsonBackupStatus(project){
 if(typeof project.jsonBackupDirty!=='boolean')project.jsonBackupDirty=project.jsonSavedFingerprint!==jsonBackupFingerprint(projectSnapshot(project));
 if(project.jsonBackupDirty){if(!validDirtySince(project.jsonDirtySince))project.jsonDirtySince=Date.now();}
 else delete project.jsonDirtySince;
}
function latchJsonBackupChange(snapshot){
 initializeJsonBackupStatus(__dmImports["06-core-state"].state);
 const project=__dmImports["06-core-state"].state;
 if(!project.jsonBackupDirty&&project.jsonSavedFingerprint!==jsonBackupFingerprint(snapshot)){
  project.jsonBackupDirty=true;project.jsonDirtySince=draftClockProject===project&&validDirtySince(draftClockSince)?draftClockSince:Date.now();
 }
 snapshot.jsonBackupDirty=project.jsonBackupDirty;
 if(project.jsonBackupDirty)snapshot.jsonDirtySince=project.jsonDirtySince;else delete snapshot.jsonDirtySince;
}
function pendingJsonDraft(){
 for(const el of __dmImports["00-core"].root.querySelectorAll('[data-json-draft]')){
  if(el.matches('[contenteditable]')&&!el.isContentEditable)continue;
  if((el.value??el.textContent).trim()!==el.dataset.jsonDraft.trim())return true;
 }
 return false;
}
function unsavedJsonTypes(){
 return __dmImports["00-core"].PROJECT_TYPES.filter(type=>{
  const project=type===__dmImports["00-core"].activeProjectType?__dmImports["06-core-state"].state:__dmImports["00-core"].workspaceMemory[type]?.state;
  return project&&(project.jsonBackupDirty===true||(type===__dmImports["00-core"].activeProjectType&&pendingJsonDraft()));
 });
}
function updateJsonBackupWarning(){
 const json=__dmImports["00-core"].root.querySelector('[data-json-backup-status]'),browser=__dmImports["00-core"].root.querySelector('[data-browser-save-status]');if(!json||!browser)return;
 const label=json.querySelector('[data-json-status-label]');
 const update=(node,textNode,state,text,title)=>{
  if(node.dataset.saveState!==state)node.dataset.saveState=state;
  if(textNode.textContent!==text)textNode.textContent=text;
  if(node.title!==title)node.title=title;
 };
 if(dmTestSession){
  update(json,label,'pending','PROJEKT TESTOWY','Sesja testowa – zmiany zostaną odrzucone po odświeżeniu.');
  update(browser,browser,'pending','ZAPIS WYŁĄCZONY',dmDemoRefreshText());return;
 }
 const project=__dmImports["06-core-state"].state;
 if(dbInitialized)initializeJsonBackupStatus(project);
 const draft=dbInitialized&&pendingJsonDraft();
 if(draft&&!project.jsonBackupDirty){if(draftClockProject!==project||!draftClockSince){draftClockProject=project;draftClockSince=Date.now();}}
 else{draftClockProject=null;draftClockSince=0;}
 const dirty=dbInitialized&&(project.jsonBackupDirty||draft);
 const since=project.jsonBackupDirty?project.jsonDirtySince:draftClockSince;
 const jsonStatus=!dbInitialized?'pending':dirty?'dirty':'clean';
 const jsonText=!dbInitialized?'PLIK: SPRAWDZANIE':dirty?(document.documentElement.hasAttribute('data-footer-hide-jsontime')?'PLIK: NIEZAPISANE':'OSTATNI ZAPIS: '+(0,__dmImports["10-validation-storage"].formatActiveTime)(Date.now()-since)):'PROJEKT ZAPISANY';
 const jsonTitle=dirty?'Czas od pierwszej niezapisanej zmiany. Zapis projektu do pliku zeruje licznik.': 'Brak niezapisanych zmian. '+(project.lastJsonExportAt?'Ostatni zapis do pliku: '+(0,__dmImports["10-validation-storage"].formatJsonExportDate)(project.lastJsonExportAt)+'.':'Nie zapisano jeszcze projektu do pliku.');
 update(json,label,jsonStatus,jsonText,jsonTitle);
 const status=(0,__dmImports["10-validation-storage"].browserSaveDisplay)();
 update(browser,browser,status.state,status.text,status.title);
}
function protectUnsavedJson(event){
 if(dmTestSession||!dbInitialized)return;
 document.activeElement?.blur?.();
 const risky=(0,__dmImports["10-validation-storage"].browserSaveDisplay)().state==='error'||(0,__dmImports["10-validation-storage"].hasUnsavedBrowserRevision)()||pendingJsonDraft();
 if(!risky&&(!unsavedJsonTypes().length||!(0,__dmImports["00-core"].notificationEnabled)('closeJson')))return;
 event.preventDefault();event.returnValue='';
}
function saveOnChangedRender(){
 const snapshot=projectSnapshot();
 const fingerprint=projectFingerprint(snapshot);
 if(renderingStartupProject){lastProjectRenderFingerprint=fingerprint;updateJsonBackupWarning();return}
 if(fingerprint!==lastProjectRenderFingerprint){lastProjectRenderFingerprint=fingerprint;(0,__dmImports["10-validation-storage"].save)('mutation',snapshot,fingerprint)}else updateJsonBackupWarning();
}
let dbWriteTimer=null,dbPending=null,dbWriteSequence=Promise.resolve(),dbLastSavedAt=0;
// Czas dotyczy MIGAWKI z chwili zmiany, nie chwili ukończenia transakcji.
// Starsze asynchroniczne zapisy nie mogą wyprzedzić nowszej kopii awaryjnej.
const dbWriteVersionByType=Object.fromEntries(__dmImports["00-core"].PROJECT_TYPES.map(type=>[type,0]));
function projectWriteStamp(type=__dmImports["00-core"].activeProjectType){
 const stamp=Math.max(Date.now(),(dbWriteVersionByType[type]||0)+1);
 dbWriteVersionByType[type]=stamp;
 return stamp;
}
function normalizeProjectStamp(value){
 const stamp=Number(value);
 // Odrzuć nieprawidłowe metadane; zabezpiecza też przypadek zegara
 // przestawionego o wiele lat w przód (np. po uszkodzeniu storage).
 return Number.isSafeInteger(stamp)&&stamp>0&&stamp<Date.now()+86400000?stamp:0;
}
function projectSnapshot(project=__dmImports["06-core-state"].state){
 const copy=JSON.parse(JSON.stringify(project));
 // Pusta etykieta jest szkicem i może zostać pominięta TYLKO jeśli nie
 // używa jej żadne wydarzenie. Nie wolno zapisywać wiszących referencji.
 const referencedLabels=new Set(Object.values(copy.events||{}).flatMap(e=>e?.labels||[]));
 copy.categories=(copy.categories||[]).map(c=>{
  const labels=(c.labels||[]).filter(l=>l.name?.trim()||referencedLabels.has(l.id));
  return {...c,labels};
 }).filter(c=>c.name?.trim()||c.labels.length);
 copy.activeTimeMs=Math.round(Math.max(0,Number(copy.activeTimeMs)||0));
 copy.totalTimeMs=Math.round(Math.max(copy.activeTimeMs,Number(copy.totalTimeMs)||0));
 copy.lastJsonExportAt=(0,__dmImports["06-core-state"].normalizeJsonExportDate)(copy.lastJsonExportAt);
 return copy;
}
// Drabinka Master v1.1.65 - synchronizowana z kodem wewnątrz index.html.
// Walidator celowo nie zmienia wejścia. Każde niepowodzenie przerywa import.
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

}
