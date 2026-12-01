function* __dmFactory0(__dmImports){
// 00-core.js
yield Object.freeze({get ANIMATION_TIMING(){return ANIMATION_TIMING},
get APP_VERSION(){return APP_VERSION},
get APP_VERSION_DATE(){return APP_VERSION_DATE},
get BUILTIN_TEST_ID(){return BUILTIN_TEST_ID},
get GRAPH_CONNECTION_STYLE(){return GRAPH_CONNECTION_STYLE},
get GRAPH_LAYOUT_POLICY(){return GRAPH_LAYOUT_POLICY},
get NOTIFICATION_GROUPS(){return NOTIFICATION_GROUPS},
get NOTIFICATION_KEY(){return NOTIFICATION_KEY},
get PROJECT_LIMITS(){return PROJECT_LIMITS},
get PROJECT_SCHEMA_VERSION(){return PROJECT_SCHEMA_VERSION},
get PROJECT_TEXT_LIMITS(){return PROJECT_TEXT_LIMITS},
get PROJECT_TYPES(){return PROJECT_TYPES},
get UI_INTERACTION(){return UI_INTERACTION},
get WORKSPACE_ACTIVE_KEY(){return WORKSPACE_ACTIVE_KEY},
get activeProjectType(){return activeProjectType},set activeProjectType(__dmValue){activeProjectType=__dmValue},
get blockedWorkspaceTypes(){return blockedWorkspaceTypes},
get clearTooltip(){return clearTooltip},set clearTooltip(__dmValue){clearTooltip=__dmValue},
get colors(){return colors},
get createEmptyProject(){return createEmptyProject},set createEmptyProject(__dmValue){createEmptyProject=__dmValue},
get esc(){return esc},
get dmChapterRailMarkup(){return dmChapterRailMarkup},
get dmRailActionMarkup(){return dmRailActionMarkup},
get fullscreenIcon(){return fullscreenIcon},
get inferProjectType(){return inferProjectType},set inferProjectType(__dmValue){inferProjectType=__dmValue},
get installTooltips(){return installTooltips},set installTooltips(__dmValue){installTooltips=__dmValue},
get notificationConfirm(){return notificationConfirm},set notificationConfirm(__dmValue){notificationConfirm=__dmValue},
get notificationEnabled(){return notificationEnabled},set notificationEnabled(__dmValue){notificationEnabled=__dmValue},
get notificationKeys(){return notificationKeys},
get placeTooltip(){return placeTooltip},set placeTooltip(__dmValue){placeTooltip=__dmValue},
get root(){return root},
get row(){return row},
get scheduleTooltip(){return scheduleTooltip},set scheduleTooltip(__dmValue){scheduleTooltip=__dmValue},
get setNotificationPref(){return setNotificationPref},set setNotificationPref(__dmValue){setNotificationPref=__dmValue},
get syncFullscreenButton(){return syncFullscreenButton},set syncFullscreenButton(__dmValue){syncFullscreenButton=__dmValue},
get theme(){return theme},set theme(__dmValue){theme=__dmValue},
get tipNode(){return tipNode},set tipNode(__dmValue){tipNode=__dmValue},
get tipTarget(){return tipTarget},set tipTarget(__dmValue){tipTarget=__dmValue},
get tipX(){return tipX},set tipX(__dmValue){tipX=__dmValue},
get tipY(){return tipY},set tipY(__dmValue){tipY=__dmValue},
get toggleFullscreen(){return toggleFullscreen},set toggleFullscreen(__dmValue){toggleFullscreen=__dmValue},
get toggleTheme(){return toggleTheme},set toggleTheme(__dmValue){toggleTheme=__dmValue},
get tooltipAt(){return tooltipAt},set tooltipAt(__dmValue){tooltipAt=__dmValue},
get uid(){return uid},
get workspaceLabel(){return workspaceLabel},
get workspaceLocalKey(){return workspaceLocalKey},
get workspaceMemory(){return workspaceMemory}});

const root=document.getElementById('plot-app');
// Nowa przestrzeń zapisu; brak odczytu danych poprzednich wydań.
const WORKSPACE_ACTIVE_KEY='drabinka-master-2-active-workspace';
const WORKSPACE_LOCAL_PREFIX='drabinka-master-2-workspace-';
const PROJECT_TYPES=['grid','graph'];
const workspaceLabel=type=>type==='graph'?'GRAF':'SIATKA';
const workspaceLocalKey=type=>WORKSPACE_LOCAL_PREFIX+type;
function inferProjectType(project){return project.boardMode}
let activeProjectType='graph';
try{const requested=localStorage.getItem(WORKSPACE_ACTIVE_KEY);if(PROJECT_TYPES.includes(requested))activeProjectType=requested}catch{}
const workspaceMemory={grid:null,graph:null};
const blockedWorkspaceTypes=new Set();
const BUILTIN_TEST_ID='dm-qa-fixture';
// Jedno miejsce do zmiany czasu oczekiwania na podpowiedź.
const TOOLTIP_DELAY_MS=600;
const UI_INTERACTION=Object.freeze({
 get creationGestureWindowMs(){return dmCssTime('--dm-creation-gesture-window')},get creationGestureTolerancePx(){return dmCssLength('--dm-creation-gesture-tolerance')},
 get chapterPreviewCooldownMs(){return dmCssTime('--dm-chapter-preview-cooldown')},get navigatorArrivalHighlightMs(){return dmCssTime('--dm-navigator-arrival-highlight')},
 get railScrollMinimumPx(){return dmCssLength('--dm-rail-scroll-minimum')},get railScrollMaximumPx(){return dmCssLength('--dm-rail-scroll-maximum')},railScrollViewportFraction:.18
});
// Strukturalna animacja GRAFU i SIATKI używa wspólnego easing i czasu.
const ANIMATION_TIMING=Object.freeze({
 structureMs:dmCssTime('--dm-motion-structure-duration'),easing:dmCssText('--dm-motion-easing'),
 get overscanPx(){return dmCssLength('--dm-motion-overscan')},
 maxOldClones:280,maxNewAnimations:250,maxRemovedGhosts:20,maxAnimatedGraphNodes:500
});
const GRAPH_CONNECTION_STYLE=Object.freeze({get startWidthPx(){return dmCssLength('--dm-graph-wire-start-width')},get endWidthPx(){return dmCssLength('--dm-graph-wire-end-width')},curveSamples:28});
// Parametry preferencji układu są odrębne od twardych ograniczeń chronologii.
// Zmiana ich wartości wymaga uruchomienia QA solvera i porównania geometrii.
const GRAPH_LAYOUT_POLICY=Object.freeze({
 nearestColumnMinPx:90,alignmentMaxDifferencePx:90,
 slackWeight:.6,alignmentWeight:.27,displacementWeight:.002,
 nearWireGapFactor:3,wireCollisionInsetPx:20,wireLineGapPx:21,wireCandidateInsetPx:2,
 wireAvoidanceMaxPasses:32,wireSafetyMaxPasses:48,
 alignmentPeerDistanceBasePx:260,medianAttractionWeight:.24,originalPositionWeight:.015,
 relationSlackWeight:1.25,wireSlackWeight:.09,
 compactIterations:65,compactStepThresholdPx:.015,compactCurrentWeight:.25,compactTargetWeight:.75
});
const APP_VERSION='3.2.109';
// Preferencje powiadomień: globalne dla obu projektów, niezależne od historii i JSON.
const NOTIFICATION_KEY='drabinka-master-2-notifications';
const NOTIFICATION_GROUPS=[
 ['Komunikaty',[['operations','Potwierdzenia wykonanych operacji'],['clipboard','Kopiowanie, wycinanie i wklejanie'],['hints','Wskazówki i brak dostępnej operacji'],['warnings','Ostrzeżenia edycji i niedozwolone operacje'],['tutorialMessages','Komunikaty samouczka']]],
 ['Okna potwierdzenia',[['deleteTrack','Usuwanie wątku z wydarzeniami'],['deleteCategory','Usuwanie kategorii etykiet'],['deleteNote','Usuwanie sekcji notatek z treścią'],['deleteChapter','Usuwanie rozdziału w GRAFIE'],['closeJson','Ostrzegaj przed zamknięciem strony bez zapisania projektu do pliku']]],
 ['Podpowiedzi',[['tooltips','Dymki przy ikonach'],['tutorialAuto','Automatyczny samouczek']]]
];
const notificationKeys=NOTIFICATION_GROUPS.flatMap(([,entries])=>entries.map(([key])=>key)).filter(key=>key!=='tutorialAuto');
function readNotificationPrefs(){
 let stored;try{stored=JSON.parse(localStorage.getItem(NOTIFICATION_KEY)||'null')}catch{}
 return Object.fromEntries(notificationKeys.map(key=>[key,stored?.[key]!==false]));
}
let notificationPrefs=readNotificationPrefs(),notificationPrefsPersisted=true;
function notificationEnabled(key){return notificationPrefs[key]!==false}
function setNotificationPref(key,value){
 if(!notificationKeys.includes(key))return false;
 // Odczyt przed zapisem, aby nie cofać zmian innych checkboxów z drugiej karty.
 let current=notificationPrefs;
 if(notificationPrefsPersisted)try{const raw=localStorage.getItem(NOTIFICATION_KEY);if(raw!==null)current=readNotificationPrefs()}catch{}
 notificationPrefs={...current,[key]:!!value};
 try{localStorage.setItem(NOTIFICATION_KEY,JSON.stringify(notificationPrefs));notificationPrefsPersisted=true;return true}catch{notificationPrefsPersisted=false;return false}
}
window.addEventListener('storage',e=>{if(e.key===NOTIFICATION_KEY||e.key===null){notificationPrefs=readNotificationPrefs();if(!notificationEnabled('tooltips'))clearTooltip();root.querySelectorAll('[data-settings-notification]').forEach(input=>{input.checked=notificationEnabled(input.dataset.settingsNotification)});}});
function notificationConfirm(key,message){return !notificationEnabled(key)||window.confirm(message)}

const APP_VERSION_DATE='2026-12-01';
const THEME_STORAGE_KEY='drabinka-master-2-theme';
let theme='dark';
try{const savedTheme=localStorage.getItem(THEME_STORAGE_KEY);if(savedTheme==='light'||savedTheme==='dark')theme=savedTheme}catch{}
document.documentElement.dataset.theme=theme;
function toggleTheme(){
 theme=theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=theme;
 try{localStorage.setItem(THEME_STORAGE_KEY,theme)}catch{}
 const btn=root.querySelector('[data-action="theme-toggle"]');
 if(btn){const icon=btn.querySelector('.menu-theme-icon'),label=btn.querySelector('.menu-action-label');if(icon)icon.textContent=theme==='dark'?'☀':'☾';if(label)label.textContent=theme==='dark'?'Włącz motyw jasny':'Włącz motyw ciemny';btn.setAttribute('data-tooltip','Zmień motyw');btn.setAttribute('aria-label','Motyw ciemny');if(btn.matches('input[type=checkbox]'))btn.checked=theme==='dark';else btn.setAttribute('aria-pressed',String(theme==='dark'))}
 clearTooltip();
}
// Pełny ekran jest sterowany natywnym Fullscreen API, niezależnie od trybu planszy.
const fullscreenIcon=expanded=>expanded
 ? dmToolIcon('<path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6"/>')
 : dmToolIcon('<path d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6"/>');
function syncFullscreenButton(){
 const button=root.querySelector('[data-action="toggle-fullscreen"]');if(!button)return;
 const expanded=!!document.fullscreenElement;
 const label=expanded?'wyjdź z pełnego ekranu':'pełny ekran';
 const icon=button.querySelector('.menu-fullscreen-icon'),name=button.querySelector('.menu-action-label');
 if(icon)icon.innerHTML=fullscreenIcon(expanded);
 if(name)name.textContent=expanded?'Wyjdź z pełnego ekranu':'Pełny ekran';
 button.setAttribute('aria-label',label);
 button.setAttribute('data-tooltip',label);
 button.setAttribute('aria-pressed',String(expanded));
 clearTooltip();
}
async function toggleFullscreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
  else{(0,__dmImports["10-validation-storage"].toast)('Tryb pełnoekranowy nie jest dostępny w tej przeglądarce');return}
 }catch{(0,__dmImports["10-validation-storage"].toast)('Nie można włączyć trybu pełnoekranowego - sprawdź uprawnienia przeglądarki')}
 finally{syncFullscreenButton()}
}
document.addEventListener('fullscreenchange',syncFullscreenButton);
document.addEventListener('fullscreenerror',syncFullscreenButton);
// Escape najpierw opuszcza pełny ekran; nie uruchamia jednocześnie innych skrótów aplikacji.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.fullscreenElement){e.stopImmediatePropagation();document.exitFullscreen().catch(()=>{});}},true);
// Podpowiedzi pozostają wyłącznie na głównych ikonach nagłówka
// oraz przy skrótach klawiaturowych w edytorze notatek.
// Reszta elementów nie powinna tworzyć ani natywnych, ani własnych dymków.
let tipTarget=null,tipTimer=null,tipNode=null,tipX=0,tipY=0;
function clearTooltip(){clearTimeout(tipTimer);tipTimer=null;tipTarget=null;tipNode?.remove();tipNode=null;}
function tooltipPermitted(el,label=el.getAttribute('data-tooltip')||el.getAttribute('title')||''){
 if(el.matches('.toolbar-actions .toolbar-notes-btn, .toolbar-actions .search-btn, .center-cap .thread-filter-btn, .center-cap .view-mode-btn, .toolbar-actions .graph-mode-btn, .toolbar-actions .theme-btn, .toolbar-actions .fullscreen-btn, .toolbar-actions .menu-toggle, .center-cap .graph-tool'))return true;
 if(el.matches('.notes-format-btn'))return /Ctrl\s*\+/i.test(label);
 return false;
}
function installTooltips(){
 clearTooltip();
 root.querySelectorAll('[title],[data-tooltip]').forEach(el=>{
  const value=el.getAttribute('data-tooltip')||el.getAttribute('title')||'';
  const permitted=value.trim()&&tooltipPermitted(el,value);
  el.removeAttribute('title');
  if(permitted)el.setAttribute('data-tooltip',value);
  else el.removeAttribute('data-tooltip');
 });
}
function tooltipAt(node){
 const candidate=node.closest?.('[data-tooltip]');
 return candidate&&tooltipPermitted(candidate)?candidate:null;
}
function placeTooltip(){if(!tipNode)return;
 tipNode.style.left='0px';tipNode.style.top='0px';
 dmSetFloatingPosition(tipNode,dmPointerPosition(tipX,tipY,tipNode.offsetWidth,tipNode.offsetHeight));
}
function scheduleTooltip(target,x,y){
 if(!notificationEnabled('tooltips')){clearTooltip();return}
 if(target===tipTarget)return;
 clearTooltip();if(!target||!target.dataset.tooltip)return;
 tipTarget=target;tipX=x;tipY=y;
 tipTimer=setTimeout(()=>{
  if(!tipTarget?.isConnected||__dmImports["06-core-state"].drag)return;
  tipNode=document.createElement('div');tipNode.className='dm-tooltip';
  tipNode.textContent=tipTarget.dataset.tooltip;document.body.appendChild(tipNode);placeTooltip();
 },TOOLTIP_DELAY_MS);
}

const PROJECT_SCHEMA_VERSION=3;
const PROJECT_LIMITS=Object.freeze({bytes:24*1024*1024,records:120000,depth:32,events:5000,tracks:200,chapters:400,rows:30000,relations:20000,notes:500,labels:12000});
// Limity napisów mierzone przez JS .length (jednostki UTF-16, nie bajty pliku).
// Tylko limit PROJECT_LIMITS.bytes odnosi się do szacowanego rozmiaru całego projektu.
const PROJECT_TEXT_LIMITS=Object.freeze({
 id:160,projectName:1000,exportDate:100,name:10_000,
 longText:262_144,richText:4*1024*1024,cssColor:80,graphChapterEdit:80
});
const colors=['#ffb575','#81e7de','#d1f09f','#b8acfb','#b2d0fe','#ffd2f2','#ffe86d','#ff9e9e','#9ce6ff','#b3e65f','#fd9ae7','#86b4f9','#fff79e','#6ae08d'];
// UUIDv7 (RFC 9562): 48-bitowy czas Unix w ms i 74 losowe bity.
const uid=()=>{
 const bytes=globalThis.crypto.getRandomValues(new Uint8Array(16));
 let timestamp=Date.now();
 for(let i=5;i>=0;i--){
  bytes[i]=timestamp%256;
  timestamp=Math.floor(timestamp/256);
 }
 bytes[6]=(bytes[6]&0x0f)|0x70;
 bytes[8]=(bytes[8]&0x3f)|0x80;
 const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function dmChapterRailMarkup(part,{layout='',label='',inactive=false,content=''}={}){
 const classes=`dm-chapter-rail dm-chapter-rail-${part}${layout?' '+layout+'-chapter-rail':''}`;
 const access=label?`aria-label="${esc(label)}"`:'aria-hidden="true"';
 return `<div class="${classes}" ${access}${inactive?' inert aria-disabled="true"':''}>${content}</div>`;
}
// One rail action component; only the model-specific binding and geometry vary.
function dmRailActionMarkup(kind,{id,at,after,side,top,label}={}){
 let role,attrs;
 switch(kind){
  case 'graph-boundary': role='graph-rail-boundary-add';attrs=`data-action="graph-insert-chapter" data-chapter-after="${after}" data-chapter-side="${esc(side)}" style="top:${top}px" aria-label="${esc(label)}" title="Klik: wstaw rozdział; PPM: podsumowanie przestrzeni"`;break;
  case 'graph-selection': role='';attrs='data-action="graph-rail-create" aria-label="Utwórz rozdział z zaznaczonych wydarzeń i wydarzeń chronologicznie pomiędzy nimi"';break;
  case 'grid-boundary': role='grid-rail-add';attrs=`data-split-here="1" data-id="${esc(id)}" data-at="${at}" aria-label="Dodaj rozdział w przerwie ${at+1}"`;break;
  case 'grid-gap': role='grid-empty-gap-plus';attrs=`data-grid-chapter-menu="${esc(id)}" aria-label="Opcje przestrzeni międzyrozdziałowej" aria-haspopup="true" aria-expanded="false"`;break;
  default: throw Error('Nieznana akcja szyny: '+kind);
 }
 return `<button type="button" class="${role?role+' ':''}dm-rail-action" ${attrs}>${DM_RAIL_PLUS_SVG}</button>`;
}
const row=()=>({id:uid(),cells:{}});
// Nowy projekt wywołany przez Reset pozostaje pusty; start ma jeden zestaw QA.
function createEmptyProject(type=activeProjectType){
 const project={schemaVersion:PROJECT_SCHEMA_VERSION,projectName:'Nowy projekt '+workspaceLabel(type),boardMode:type,orientation:'vertical',tracks:[{id:uid(),name:'Nowy wątek',color:colors[0]}],
  chapters:[{id:uid(),name:'',desc:'',rows:[row()]}],events:{},categories:[],
  selected:null,checks:[],projectId:uid(),activeTimeMs:0,totalTimeMs:0,lastJsonExportAt:null,noteSections:[{id:uid(),title:'Ogólne',text:'',html:''}]};
 if(type==='graph')Object.assign(project,{graphTrackOrders:{},graphRelations:[],graphChapters:[],graphChapterAssignments:{},graphChaptersVisible:true});
 return project;
}

}
