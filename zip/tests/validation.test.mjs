import {test} from '../scripts/test-api.mjs';
import assert from 'node:assert/strict';
import {validation as v,PROJECT_LIMITS as L,PROJECT_TEXT_LIMITS as T,PROJECT_SCHEMA_VERSION as S} from '../scripts/pure.mjs';
import {fixture} from '../scripts/source.mjs';
// Niezależny minimalny model, bez danych demonstracyjnych i bez produkcyjnego generatora.
import {minimal} from '../fixtures/minimal.mjs';
const rel=(from,to,type='before')=>({from,to,type});
function accept(id,mutate=()=>{},factory=minimal){test('V '+id,()=>{const p=factory();mutate(p);const before=structuredClone(p);assert.equal(v.checkProjectData(p),p);assert.deepEqual(p,before,'walidacja nie może modyfikować projektu');assert.equal(v.validProject(p),true)})}
function reject(id,mutate,path,factory=minimal){test('V '+id,()=>{const p=factory();mutate(p);assert.throws(()=>v.checkProjectData(p),e=>e instanceof Error&&e.message.startsWith(path),`Oczekiwane pole: ${path}`);assert.equal(v.validProject(p),false)})}
accept('minimalny GRAF');accept('FENIKS',()=>{},()=>structuredClone(fixture));
accept('SIATKA bez danych grafu',p=>{p.boardMode='grid';for(const k of Object.keys(p))if(k.startsWith('graph'))delete p[k]});
accept('projekt bez wydarzeń',p=>{p.events={};p.chapters[0].rows=[];p.graphTrackOrders={}});
accept('pusta nazwa projektu',p=>p.projectName='');
reject('nieznany schemat',p=>p.schemaVersion=S+1,'schemaVersion');reject('stary schemat',p=>p.schemaVersion=S-1,'schemaVersion');
reject('orientacja pozioma',p=>p.orientation='horizontal','orientation');reject('nieznany tryb',p=>p.boardMode='other','boardMode');
reject('ujemny czas',p=>p.activeTimeMs=-1,'activeTimeMs');reject('czas jako tekst',p=>p.activeTimeMs='0','activeTimeMs');reject('NaN',p=>p.activeTimeMs=NaN,'projekt.activeTimeMs');reject('Infinity',p=>p.activeTimeMs=Infinity,'projekt.activeTimeMs');
accept('data kopii ISO',p=>p.lastJsonExportAt='2026-11-27T12:00:00.000Z');reject('zła data kopii',p=>p.lastJsonExportAt='not-a-date','lastJsonExportAt');
accept('poprawny odcisk kopii',p=>p.jsonSavedFingerprint='1:15:0123456789abcdef');reject('uszkodzony odcisk',p=>p.jsonSavedFingerprint='bad','jsonSavedFingerprint');reject('nieboolean statusu kopii',p=>p.jsonBackupDirty=1,'jsonBackupDirty');
for(const k of ['graphOrders','notes'])reject('pole historyczne '+k,p=>p[k]=[],'projekt');
for(const [field,max,get] of [['projectName',T.projectName,p=>p],['name',T.name,p=>p.tracks[0]],['text',T.longText,p=>p.events.a1]]){
 for(const d of [-1,0,1]){const name=`${field} długość limit ${d>=0?'+':''}${d}`,change=p=>get(p)[field]='x'.repeat(max+d);if(d<=0)accept(name,change);else reject(name,change,field==='projectName'?'projectName':field==='name'?'tracks[0].name':'events.a1.text')}
}
for(const [name,value] of [['pusty',''],['spacja','a b'],['HTML','<x>'],['constructor','constructor'],['Unicode','ą'],['zaczyna od kropki','.a'],['za długi','a'.repeat(T.id+1)]])reject('ID '+name,p=>p.projectId=value,'projectId');
accept('ID dokładnie limit',p=>p.projectId='a'.repeat(T.id));accept('ID z dozwolonymi separatorami',p=>p.projectId='A-0_.:x');
for(const [name,value] of [['pusty',''],['wstrzyknięcie CSS','red;display:none'],['HTML','<red>'],['hex błędny','#ggg'],['zły typ',42],['url','url(https://example.com)']])reject('kolor '+name,p=>p.tracks[0].color=value,'tracks[0].color');
for(const col of ['#123','#1234','#123456','#12345678'])accept('kolor '+col,p=>p.tracks[0].color=col);
reject('brak wątków',p=>p.tracks=[],'tracks');reject('duplikat wątku',p=>p.tracks.push({...p.tracks[0]}),'tracks[2]');
for(const d of [-1,0,1]){const f=p=>p.tracks.push(...Array.from({length:L.tracks+d-p.tracks.length},(_,i)=>({id:'extra'+i,name:'',color:'#123'})));if(d<=0)accept('wątki limit '+d,f);else reject('wątki limit +1',f,'tracks')}
reject('brak rozdziałów',p=>p.chapters=[],'chapters');reject('duplikat rozdziału',p=>p.chapters.push({id:'ch',rows:[]}),'chapters[1]');
for(const d of [-1,0,1]){const f=p=>p.chapters.push(...Array.from({length:L.chapters+d-p.chapters.length},(_,i)=>({id:'extra'+i,rows:[]})));if(d<=0)accept('rozdziały limit '+d,f);else reject('rozdziały limit +1',f,'chapters')}
reject('duplikat wiersza',p=>p.chapters[0].rows.push({id:'row',cells:{}}),'chapters[0].rows[1]');reject('nieznany wątek w komórce',p=>p.chapters[0].rows[0].cells.z=[],'chapters[0].rows[0].cells.z');reject('nieznane wydarzenie w komórce',p=>p.chapters[0].rows[0].cells.a.push('missing'),'chapters[0].rows[0].cells.a[2]');reject('wydarzenie w dwóch komórkach',p=>p.chapters[0].rows[0].cells.b.push('a1'),'chapters[0].rows[0]');reject('wydarzenie bez komórki',p=>p.chapters[0].rows[0].cells.a.pop(),'events.a2');
for(const d of [-1,0,1]){const f=p=>{p.chapters[0].rows.push(...Array.from({length:L.rows+d-1},(_,i)=>({id:'r'+i,cells:{}})))};if(d<=0)accept('wiersze limit '+d,f);else reject('wiersze limit +1',f,'chapters[0].rows')}
for(const d of [-1,0,1]){const f=p=>{for(let i=0;i<L.events+d-4;i++){const id='e'+i;p.events[id]={text:''};p.chapters[0].rows[0].cells.a.push(id)}};if(d<=0)accept('wydarzenia limit '+d,f);else reject('wydarzenia limit +1',f,'events')}
for(const status of ['gray','green','orange','red'])accept('ocena '+status,p=>p.events.a1.placementStatus=status);reject('nieznana ocena',p=>p.events.a1.placementStatus='blue','events.a1.placementStatus');
accept('istniejąca etykieta',p=>p.events.a1.labels=['tag']);reject('nieistniejąca etykieta',p=>p.events.a1.labels=['missing'],'events.a1.labels[0]');reject('duplikat kategorii',p=>p.categories.push({id:'cat',name:'',color:'#123',labels:[]}),'categories[1]');reject('duplikat etykiety między kategoriami',p=>p.categories.push({id:'cat2',name:'',color:'#123',labels:[{id:'tag',name:''}]}),'categories[1].labels[0]');
reject('brak sekcji notatek',p=>p.noteSections=[],'noteSections');reject('duplikat sekcji',p=>p.noteSections.push({...p.noteSections[0]}),'noteSections[1]');
for(const d of [-1,0,1]){const f=p=>p.noteSections.push(...Array.from({length:L.notes+d-1},(_,i)=>({id:'n'+i,title:'',text:'',html:''})));if(d<=0)accept('notatki limit '+d,f);else reject('notatki limit +1',f,'noteSections')}
reject('brak graphChapters',p=>delete p.graphChapters,'graphChapters');reject('brak graphTrackOrders',p=>delete p.graphTrackOrders,'graphTrackOrders');reject('brak graphRelations',p=>delete p.graphRelations,'graphRelations');reject('brak graphChapterAssignments',p=>delete p.graphChapterAssignments,'graphChapterAssignments');reject('widoczność rozdziałów nieboolean',p=>p.graphChaptersVisible=1,'graphChaptersVisible');
accept('przypisanie do rozdziału',p=>p.graphChapterAssignments={a1:'g1'});reject('przypisanie nieznanego wydarzenia',p=>p.graphChapterAssignments={unknown:'g1'},'graphChapterAssignments.unknown');reject('przypisanie nieznanego rozdziału',p=>p.graphChapterAssignments={a1:'unknown'},'graphChapterAssignments.a1');reject('duplikat rozdziału grafu',p=>p.graphChapters.push({id:'g1'}),'graphChapters[2]');
accept('podpowiedź po rozdziale',p=>p.graphChapterGapPlacement={a1:{after:'g1',before:'g2'}});reject('podpowiedź obcego rozdziału',p=>p.graphChapterGapPlacement={a1:{before:'missing'}},'graphChapterGapPlacement.a1');reject('podpowiedź obcego wydarzenia',p=>p.graphChapterGapPlacement={missing:{after:'g1'}},'graphChapterGapPlacement.missing');
accept('częściowa kolejność wątku',p=>p.graphTrackOrders.a=['a1']);reject('powtórzenie w kolejności',p=>p.graphTrackOrders.a=['a1','a1'],'graphTrackOrders.a');reject('obce wydarzenie w kolejności',p=>p.graphTrackOrders.a=['b1'],'graphTrackOrders.a');reject('obcy wątek w kolejności',p=>p.graphTrackOrders.x=[],'graphTrackOrders.x');
accept('relacja przed między wątkami',p=>p.graphRelations=[rel('a1','b2')]);accept('relacja równości między wątkami',p=>p.graphRelations=[rel('a1','b1','equal')]);accept('sekwencja sąsiadów',p=>p.graphRelations=[rel('a1','a2','sequence')]);reject('relacja sama do siebie',p=>p.graphRelations=[rel('a1','a1')],'graphRelations[0]');reject('relacja z nieznanym końcem',p=>p.graphRelations=[rel('a1','missing')],'graphRelations[0]');reject('nieznany typ relacji',p=>p.graphRelations=[rel('a1','b1','other')],'graphRelations[0]');reject('cykl bezpośredni',p=>p.graphRelations=[rel('a1','b1'),rel('b1','a1')],'graphRelations');reject('cykl pośredni z kolejnością implicitną',p=>p.graphRelations=[rel('a2','b1'),rel('b2','a1')],'graphRelations');reject('równość w jednym wątku',p=>p.graphRelations=[rel('a1','a2','equal')],'graphRelations');reject('sekwencja między wątkami',p=>p.graphRelations=[rel('a1','b1','sequence')],'graphRelations');reject('sekwencja odwrócona',p=>p.graphRelations=[rel('a2','a1','sequence')],'graphRelations');
accept('równość w jednym rozdziale',p=>{p.graphRelations=[rel('a1','b1','equal')];p.graphChapterAssignments={a1:'g1',b1:'g1'}});reject('równość w różnych rozdziałach',p=>{p.graphRelations=[rel('a1','b1','equal')];p.graphChapterAssignments={a1:'g1',b1:'g2'}},'graphChapterAssignments');reject('sekwencja przecina rozdziały',p=>{p.graphRelations=[rel('a1','a2','sequence')];p.graphChapterAssignments={a1:'g1',a2:'g2'}},'graphChapterAssignments');
reject('cykliczna struktura',p=>p.extra=p,'projekt.extra');reject('współdzielona referencja',p=>p.extra=p.tracks,'projekt');reject('niedozwolony klucz __proto__',p=>Object.defineProperty(p,'__proto__',{value:{},enumerable:true}),'projekt');reject('niedozwolony klucz constructor',p=>p.extra={constructor:42},'projekt.extra');reject('zagnieżdżenie poza limitem',p=>{p.extra={};let n=p.extra;for(let i=0;i<L.depth;i++)n=n.child={}},'projekt.extra');reject('funkcja w danych',p=>p.extra=()=>{},'projekt.extra');
// CSS Color: zapis hex ma 3, 4, 6 lub 8 cyfr, nigdy 5 ani 7.
reject('kolor hex 5 cyfr jest niepoprawny',p=>p.tracks[0].color='#12345','tracks[0].color');
reject('kolor hex 7 cyfr jest niepoprawny',p=>p.tracks[0].color='#1234567','tracks[0].color');
accept('łączny czas poprawny',p=>p.totalTimeMs=123456);
accept('starszy projekt bez łącznego czasu',p=>delete p.totalTimeMs);
reject('łączny czas ujemny',p=>p.totalTimeMs=-1,'totalTimeMs');
reject('łączny czas tekst',p=>p.totalTimeMs='0','totalTimeMs');
