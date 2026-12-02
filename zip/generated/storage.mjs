// Generated verbatim sections from HTML SHA256 7c140481d3ac8fab7f8971b814e8a2d4fd36e6eb2513b36019b8d3d0309ed3b0; adapters supply dependencies. DO NOT EDIT.
import {validation,isRecord} from './core.mjs';
const STORAGE_BACKUP_LIMIT=5;
const __dmImports={'09-storage-state':{normalizeProjectStamp,projectFingerprint,isRecord,workspaceDatabaseKey:type=>'workspace:'+type},'05-validation':validation,'00-core':{inferProjectType:p=>p.boardMode}};
const storageSessionId='qa-adapter';
function normalizeProjectStamp(value){
 const stamp=Number(value);
 // Odrzuć nieprawidłowe metadane; zabezpiecza też przypadek zegara
 // przestawionego o wiele lat w przód (np. po uszkodzeniu storage).
 return Number.isSafeInteger(stamp)&&stamp>0&&stamp<Date.now()+86400000?stamp:0;
}
function projectFingerprint(snapshot=null){
 const copy={...(snapshot||projectSnapshot())};
 delete copy.selected;delete copy.checks;delete copy.activeTimeMs;delete copy.totalTimeMs;delete copy.lastJsonExportAt;
 delete copy.jsonSavedFingerprint;delete copy.jsonBackupDirty;delete copy.jsonDirtySince;
 delete copy.orientation;delete copy.boardMode; // stan widoku nie zmienia danych fabuły
 return JSON.stringify(copy);
}
function jsonBackupFingerprint(snapshot){
 const copy={...snapshot};
 for(const key of ['selected','checks','activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince','orientation','graphChaptersVisible'])delete copy[key];
 // Renderer may materialize missing cells as empty arrays. This is not an edit.
 copy.chapters=(copy.chapters||[]).map(ch=>({...ch,rows:ch.rows.map(r=>({...r,cells:Object.fromEntries(Object.entries(r.cells||{}).filter(([,ids])=>ids.length))}))}));
 const text=JSON.stringify(copy);let a=2166136261,b=0x9e3779b9;
 for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,0x85ebca6b);b^=b>>>13}
 return '1:'+text.length+':'+(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');
}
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
function storageMakeDatabaseRecord(previous,snapshot,type,updatedAt,rejectedLocal=null){
 const record={id:(0,__dmImports["09-storage-state"].workspaceDatabaseKey)(type),updatedAt,writerId:storageSessionId,project:snapshot,checksum:storagePayloadChecksum(snapshot),backups:storageHistory(previous,snapshot,type)};
 if(previous){try{storageValidatedEntry(previous,type)}catch{record.rejected={updatedAt:previous.updatedAt,project:previous.project}}}
 if(previous?.rejected){if(record.rejected)record.rejectedLatest=record.rejected;record.rejected=previous.rejected;}
 if(previous?.rejectedLatest&&!record.rejectedLatest)record.rejectedLatest=previous.rejectedLatest;
 if(rejectedLocal!==null||previous?.rejectedLocal)record.rejectedLocal=rejectedLocal??previous.rejectedLocal;
 return record;
}
function parseLocalCheckpoint(raw,type){
 const entry=JSON.parse(raw);
 if(entry?.format!==1||!entry.project||!(0,__dmImports["09-storage-state"].normalizeProjectStamp)(entry.updatedAt))
  throw Error('Uszkodzona migawka awaryjna');
 storageValidatedEntry(entry,type);
 return {project:entry.project,updatedAt:entry.updatedAt};
}

export {normalizeProjectStamp,projectFingerprint,jsonBackupFingerprint,storagePayloadChecksum,storageValidatedEntry,storageRecoverGapEntry,storageHistory,storageCandidates,storageBestCandidate,storageMakeDatabaseRecord,parseLocalCheckpoint};
