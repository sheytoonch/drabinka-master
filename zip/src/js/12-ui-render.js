function* __dmFactory11(__dmImports){
// 50-ui-render.js
yield Object.freeze({get compactEmpty(){return compactEmpty},set compactEmpty(__dmValue){compactEmpty=__dmValue},
get boardCanInsertEvent(){return boardCanInsertEvent},
get finishEventInsertion(){return finishEventInsertion},
get selectBoardEvent(){return selectBoardEvent},
get storageViewBusy(){return storageViewBusy},
get interactionDialog(){return interactionDialog},set interactionDialog(__dmValue){interactionDialog=__dmValue},
get interactionSuspendGestures(){return interactionSuspendGestures},set interactionSuspendGestures(__dmValue){interactionSuspendGestures=__dmValue},
get locateEvent(){return locateEvent},set locateEvent(__dmValue){locateEvent=__dmValue},
get pick(){return pick},set pick(__dmValue){pick=__dmValue},
get render(){return render},set render(__dmValue){render=__dmValue},
get syncH(){return syncH},
get syncScrollbarSpace(){return syncScrollbarSpace},set syncScrollbarSpace(__dmValue){syncScrollbarSpace=__dmValue}});
// Filtr lokalny biblioteki: nie zmienia projektu ani zaznaczenia etykiet.
let dockSearchTerm='';
function updateDockSearch(){
 const q=dockSearchTerm.trim().toLocaleLowerCase('pl');
 const dock=__dmImports["00-core"].root.querySelector('.dock');if(!dock)return;
 let matches=0;
 for(const section of dock.querySelectorAll('.category[data-category]')){
  const title=section.querySelector('.category-title');
  const categoryMatches=!q||(title?.textContent||'').toLocaleLowerCase('pl').includes(q);
  let count=0;
  for(const label of section.querySelectorAll('.tag-pill')){
   const match=categoryMatches||(label.textContent||'').toLocaleLowerCase('pl').includes(q);
   label.classList.toggle('dock-filter-hidden',!match);if(match)count++;
  }
  const show=categoryMatches||count>0;section.classList.toggle('dock-filter-hidden',!show);if(show)matches++;
 }
 const empty=dock.querySelector('.dock-search-empty');if(empty)empty.hidden=!q||matches>0;
}
// Camera target is in viewport coordinates, independent of row/column geometry.
let gridGesturePoint=null;
function withGridGesture(e,fn){
 const prior=gridGesturePoint;
 gridGesturePoint={x:e.clientX,y:e.clientY,...e.grab,sourceChapter:e.sourceChapter};
 try{return fn()}finally{gridGesturePoint=prior}
}
function gridActionAnchor(key,point=gridGesturePoint,fy=point?.fy??.5,fx=point?.fx??.5){
 if(__dmImports['20-motion-camera'].isGraphMode()||!point||!Number.isFinite(point.y))return null;
 if(key.startsWith('t:')&&__dmImports['06-core-state'].state.orientation==='horizontal'){
  const ch=point.sourceChapter;
  if(ch)return {key:'t:'+ch+':'+key.slice(2),x:null,y:point.y,fx,fy,verticalTrack:true};
 }
 return {key,x:point.x,y:point.y,fx,fy};
}
function gridDestinationPoint(ch,rowOrIndex,track,asGap){
 const selector=asGap?`[data-gap][data-at="${Number(rowOrIndex)}"]`:`[data-slot][data-row="${CSS.escape(String(rowOrIndex))}"]`;
 return __dmImports['20-motion-camera'].gridElementPoint(__dmImports['00-core'].root.querySelector(`.chapter[data-chapter="${CSS.escape(ch)}"] ${selector}[data-track="${CSS.escape(track)}"]`));
}
function chapterPanelHeaderMarkup(side){
 const left=side==='left';
 const collapsed=__dmImports["06-core-state"].panelLayout[side+'Hidden'];
 const title=left?'OPIS':'PODSUMOWANIE',name=left?'opis':'podsumowanie';
 return `<button type="button" class="panel-cap ${side}" data-panel-header="${side}" aria-label="Zwiń lub rozwiń ${name}" aria-expanded="${!collapsed}"><span class="${left?'':'summary-cap-title '}panel-cap-label" title="${collapsed?'Rozwiń '+name:title}">${title}</span></button>`;
}
const MENU_OPTION_ICONS={
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
 remove:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7M14 10v7"/>',
 reset:'<path d="M3 11a9 9 0 1 1 3 8M3 4v7h7"/>',
 book:'<path d="M4 5h5a3 3 0 0 1 3 3v12a4 4 0 0 0-4-3H4zM20 5h-5a3 3 0 0 0-3 3v12a4 4 0 0 1 4-3h4z"/>',
 replay:'<path d="M3 11a9 9 0 1 1 3 8M3 4v7h7"/><path d="m11 9 5 3-5 3z"/>',
 demo:'<path d="M9 3h6M10 3v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M8 15h8"/>',
 back:'<path d="m10 5-7 7 7 7M3 12h18"/>',
 newFile:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M12 11v7M8.5 14.5h7"/>'
};
const SETTINGS_NOTIFICATION_HELP={
 operations:'Pokazuje krótkie potwierdzenie, gdy aplikacja wykona polecenie.',
 clipboard:'Informuje o skopiowaniu, wycięciu lub wklejeniu treści na planszy.',
 hints:'Podpowiada, co można zrobić, lub wyjaśnia, dlaczego akcja jest teraz niedostępna.',
 warnings:'Pokazuje ostrzeżenia podczas edycji, np. gdy ruch kafelka jest niedozwolony.',
 tutorialMessages:'Pokazuje krótkie komunikaty związane z działaniem samouczka.',
 deleteTrack:'Prosi o potwierdzenie przed usunięciem wątku zawierającego wydarzenia.',
 deleteCategory:'Prosi o potwierdzenie przed usunięciem kategorii etykiet.',
 deleteNote:'Prosi o potwierdzenie przed usunięciem sekcji notatek zawierającej treść.',
 deleteChapter:'Prosi o potwierdzenie przed usunięciem rozdziału w widoku GRAF.',
 closeJson:'Ostrzega przy zamykaniu strony, gdy aktualnych zmian jeszcze nie zapisano do pliku projektu.',
 tooltips:'Wyświetla nazwy i wskazówki po najechaniu na ikony narzędzi.'
};
function settingsPanelBody(openHelp){
 const core=__dmImports['00-core'],layout=__dmImports['06-core-state'].panelLayout;
 const {attr}=__dmImports['10-validation-storage'];
 const helpId=key=>'dm-settings-help-'+key;
 const row=(key,title,description,control,attrs='')=>{
  const expanded=key===openHelp;
  return `<div class="dm-setting" ${attrs}><button type="button" class="dm-setting-help" data-settings-help="${key}" aria-label="Wyjaśnienie: ${core.esc(title)}" aria-expanded="${expanded}" aria-controls="${helpId(key)}">${dmMenuIcon(MENU_OPTION_ICONS.info)}</button>${control}<p id="${helpId(key)}" class="dm-tooltip dm-setting-description" role="tooltip" ${expanded?'':'hidden'}>${core.esc(description)}</p></div>`;
 };
 const switchMarkup=(key,title,attrs,checked)=>`<label class="settings-switch"><span>${core.esc(title)}</span><input type="checkbox" role="switch" class="settings-switch-input" ${attrs} aria-describedby="${helpId(key)}" ${checked?'checked':''}></label>`;
 const toggle=(key,title,description,attrs,checked)=>row(key,title,description,switchMarkup(key,title,attrs,checked));
 const action=(key,title,description,attrs,icon)=>row(key,title,description,
  `<button type="button" ${attrs} aria-describedby="${helpId(key)}">${icon?dmMenuIcon(MENU_OPTION_ICONS[icon]):''}<span class="menu-action-label">${core.esc(title)}</span></button>`);
 const colorPreview=key=>`<span class="dm-color-preview" data-color-preview="${key}" aria-hidden="true">${['var(--dm-preview-track-a)','var(--dm-preview-track-b)','var(--dm-preview-track-c)','var(--dm-preview-track-d)'].map(color=>`<span style="--preview-color:${color}"></span>`).join('')}</span>`;
 const slider=(key,prop,title,description)=>row(key,title,description+' Pasek pokazuje wspólną paletę poglądową.',
  `<label class="placement-intensity-setting"><span class="placement-intensity-label">${core.esc(title)} <output data-ui-setting-value="${key}">${layout[prop]}%</output></span><input type="range" ${dmIntensityRangeAttrs(prop)} value="${layout[prop]}" data-ui-setting="${key}" aria-label="${core.esc(title)}" aria-describedby="${helpId(key)}">${colorPreview(key)}</label>`);
 const section=(title,body,headingAttrs='')=>`<section class="dm-settings-section"><h2 class="toolbar-menu-heading" ${headingAttrs}>${title}</h2>${body}</section>`;
 const {order,hidden}=dmReadAnalyticsPrefs();
 const statistics=order.map((id,index)=>{
  const [title,description]=DM_ANALYTICS_MODULES.get(id),key='statistic-'+id;
  const move=(direction,label,icon,disabled)=>`<button type="button" data-a-move="${id}" data-a-dir="${direction}" aria-label="Przesuń ${core.esc(title)} ${label}" ${disabled?'disabled':''}>${dmAIcon(icon)}</button>`;
  return row(key,title,description,`<div class="dm-analytics-option">${switchMarkup(key,title,`data-a-visible="${id}"`,!hidden.has(id))}${move(-1,'w górę','up',index===0)}${move(1,'w dół','down',index===order.length-1)}</div>`,`draggable="true" data-a-order="${id}"`);
 }).join('');
 const summary=[
  ['Count','Liczba wydarzeń','Pokazuje łączną liczbę wydarzeń w podsumowaniu rozdziału lub przestrzeni między rozdziałami.'],
  ['Placement','Ocena położenia','Pokazuje w podsumowaniu, ile kafelków ma każdą ocenę położenia: dobrą, niepewną, złą lub nieokreśloną.'],
  ['Tracks','Liczba wydarzeń w wątkach','Rozbija liczbę wydarzeń w podsumowaniu na poszczególne wątki.'],
  ['Tags','Etykiety i ich liczebność','Pokazuje w podsumowaniu użyte etykiety i liczbę wydarzeń oznaczonych każdą z nich.']
 ].map(([key,title,description])=>toggle('summary-'+key,title,description,`data-summary-setting="${key}"`,!layout['summary'+key+'Hidden'])).join('');
 const footer=[
  ['Total','Łącznie','Pokazuje w stopce łączny czas, przez który projekt był otwarty w aktywnej karcie.'],
  ['Active','Czas pracy','Pokazuje w stopce łączny czas aktywnej pracy nad projektem, z pominięciem dłuższych przerw.'],
  ['Session','Sesja','Pokazuje w stopce czas aktywnej pracy od ostatniego otwarcia projektu.'],
  ['JsonTime','Czas od niezapisanej zmiany','Pokazuje w stopce, ile czasu minęło od pierwszej zmiany od ostatniego zapisu do pliku projektu.']
 ].map(([key,title,description])=>toggle('footer-'+key,title,description,`data-footer-setting="${key}"`,!layout['footer'+key+'Hidden'])).join('');
 const alerts=core.NOTIFICATION_GROUPS.map(([name,entries])=>{
  const options=entries.filter(([key])=>key!=='tutorialAuto').map(([key,title])=>toggle('alert-'+key,title,SETTINGS_NOTIFICATION_HELP[key],`data-settings-notification="${key}"`,core.notificationEnabled(key))).join('');
  return `<div class="dm-settings-subsection"><h3 class="settings-subheading">${core.esc(name)}</h3>${options}</div>`;
 }).join(DM_MENU_SEPARATOR);
 const demoTitle=dmTestSession?'Powrót do projektu':'Przejdź do projektu demonstracyjnego';
 return [
  section('ANALITYKA',[
   action('analytics-show-all','Pokaż wszystkie statystyki','Włącza wszystkie statystyki, dla których projekt ma dane.','data-a-showall'),
   action('analytics-hide-all','Ukryj wszystkie statystyki','Wyłącza wszystkie statystyki. Podsumowanie projektu pozostaje widoczne.','data-a-hideall'),
   action('analytics-reset-order','Przywróć kolejność statystyk','Przywraca domyślną kolejność wyświetlania. Zachowuje ustawioną widoczność statystyk.','data-a-reset'),
   DM_MENU_SEPARATOR,`<div data-a-settings-list role="group" aria-label="Widoczność i kolejność statystyk">${statistics}</div>`
  ].join(''),'id="dm-analytics-settings-title" tabindex="-1"'),
  section('WYGLĄD',[
   slider('placement-intensity','placementIntensity','Intensywność kolorów ocen','Zmienia nasycenie stałych kolorów ocen położenia kafelków. Zielony oznacza ocenę „Dobry”, pomarańczowy „Niepewny”, czerwony „Zły”, a szary „Nieokreślony”.'),
   slider('track-intensity','trackIntensity','Intensywność kolorów wątków i kafelków','Zmienia nasycenie kolorów przypisanych wątkom i korzystającym z nich kafelkom.'),
   slider('label-intensity','labelIntensity','Intensywność kolorów etykiet','Zmienia nasycenie kolorów przypisanych kategoriom i etykietom na planszy oraz w ich bibliotece.'),
   toggle('theme','Motyw ciemny','Przełącza wygląd całej aplikacji między ciemnym i jasnym motywem.','data-action="theme-toggle"',core.theme==='dark'),
   toggle('identifiers','Oznaczenia wątków i kafelków','Pokazuje skrócone oznaczenia przy wątkach i wydarzeniach, żeby łatwiej wskazać konkretny kafelek.','data-action="toggle-qa-identifiers"',!layout.qaIdentifiersHidden),
   __dmImports['20-motion-camera'].isGraphMode()?toggle('graph-borders','Wszystkie ramki ciągłe','W widoku GRAF zastępuje różne obrysy kafelków jedną ciągłą linią.','data-action="toggle-graph-borders"',layout.graphBordersUniform):''
  ].join('')),
  section('PODSUMOWANIE',summary),section('LICZNIKI STOPKI',footer),
  section('ALERTY',alerts+action('alerts-reset','Przywróć domyślne alerty','Przywraca domyślną widoczność komunikatów, okien potwierdzenia i podpowiedzi.','data-settings-notifications-reset')+'<p class="settings-note" data-settings-feedback role="status" hidden></p>'),
  section('SAMOUCZEK',[
   action('tutorial-resume','Wznów samouczek','Przechodzi do nieobejrzanych lekcji. Po obejrzeniu wszystkich pozwala zacząć od nowa.','data-tutorial-action="resume"','book'),
   action('tutorial-replay','Odtwórz cały samouczek','Pozwala obejrzeć wszystkie lekcje od początku.','data-tutorial-action="replay"','replay'),
   action('tutorial-reset','Resetuj samouczek','Kasuje historię obejrzanych lekcji i zaczyna samouczek od nowa.','data-tutorial-action="reset"','reset'),
   toggle('tutorial-auto','Automatyczny samouczek','Przy otwarciu aplikacji proponuje samouczek, jeśli są jeszcze nieobejrzane lekcje.','data-settings-tutorial-auto',__dmImports['45-tutorial'].tutorialPrefs.auto)
  ].join('')),
  section('PROJEKT I TESTY',
   action('demo',demoTitle,dmTestSession?'Wraca z demonstracji do własnego projektu.':'Otwiera przykładowy projekt FENIKS, na którym można ćwiczyć bez zapisywania zmian.',attr(dmTestSession?'return-project':'test-project','',dmTestSession&&!dmDemoHasOwnProject?'disabled':''),'demo')+
   action('new-project','Stwórz nowy projekt','Otwiera wybór typu nowego, pustego projektu. Zastąpienie projektu w wybranym slocie wymaga potwierdzenia.',attr('reset','','class="danger"'),'remove'))
 ].join(DM_MENU_SEPARATOR);
}
function setSettingsHelp(button,expanded){
 const description=document.getElementById(button.getAttribute('aria-controls'));
 button.setAttribute('aria-expanded',String(expanded));
 description.hidden=!expanded;
 if(expanded)positionSettingsHelp(button,description);
}
function currentSettingsHelp(){
 return __dmImports['00-core'].root.querySelector('.dm-settings-overlay:not([hidden]) [data-settings-help][aria-expanded="true"]');
}
function positionSettingsHelp(button,description=document.getElementById(button.getAttribute('aria-controls'))){
 const anchor=button.getBoundingClientRect(),scroll=button.closest('.dm-settings-body').getBoundingClientRect();
 if(!dmRectVisible(anchor,scroll,0)){setSettingsHelp(button,false);return;}
 const width=description.offsetWidth,height=description.offsetHeight;
 const gap=dmCssLength('--dm-pointer-clearance'),margin=dmCssLength('--dm-floating-screen-margin');
 const right=anchor.right+gap,below=anchor.bottom+gap;
 const fitsRight=right+width<=innerWidth-margin;
 const top=fitsRight?anchor.top:below+height<=innerHeight-margin?below:anchor.top-gap-height;
 dmSetFloatingPosition(description,dmFitRect(fitsRight?right:anchor.left,top,width,height,innerWidth,innerHeight,margin));
}
function updateSettingsHelpPosition(e){
 if(e.type==='scroll'&&!e.target.matches?.('.dm-settings-body'))return;
 const button=currentSettingsHelp();if(button)positionSettingsHelp(button);
}
document.addEventListener('scroll',updateSettingsHelpPosition,true);
window.addEventListener('resize',updateSettingsHelpPosition);
function openProjectSettings(focusAnalytics=false){
 interactionSuspendGestures();
 __dmImports['40-graph-layout'].setToolbarMenu(true,'settings');
 syncAnalyticsSettings(dmReadAnalyticsPrefs());
 if(!focusAnalytics)return;
 const heading=document.getElementById('dm-analytics-settings-title');
 heading.focus({preventScroll:true});
 heading.scrollIntoView({block:'start'});
}
function syncAnalyticsSettings(prefs){
 const list=__dmImports['00-core'].root.querySelector('[data-a-settings-list]');
 const rows=new Map([...list.children].map(row=>[row.dataset.aOrder,row]));
 const active=list.contains(document.activeElement)?document.activeElement:null;
 if([...rows.keys()].some((id,index)=>id!==prefs.order[index]))list.append(...prefs.order.map(id=>rows.get(id)));
 prefs.order.forEach((id,index)=>{
  const row=rows.get(id);
  row.querySelector('[data-a-visible]').checked=!prefs.hidden.has(id);
  row.querySelector('[data-a-dir="-1"]').disabled=index===0;
  row.querySelector('[data-a-dir="1"]').disabled=index===prefs.order.length-1;
 });
 if(active){
  const target=active.disabled?active.closest('[data-a-order]').querySelector('[data-a-move]:not(:disabled)'):active;
  target?.focus({preventScroll:true});
 }
}
function saveAnalyticsSettings(prefs){
 dmWriteAnalyticsPrefs(prefs);
 syncAnalyticsSettings(prefs);
}
function moveAnalyticsSetting(prefs,id,to){
 const from=prefs.order.indexOf(id);
 if(from<0||to<0||to>=prefs.order.length||from===to)return;
 prefs.order.splice(from,1);prefs.order.splice(to,0,id);
 saveAnalyticsSettings(prefs);
}
let analyticsDragId=null;
function render({instantStructure=false,gridChapter=null,horizontalAnchor=null,gridAnchor=null}={}){
 const graphRailWidth=(0,__dmImports["06-core-state"].graphRailExtraWidth)();
 const gridRailActive=(0,__dmImports["06-core-state"].gridRailActive)();
 const hasRail=graphRailWidth>0||gridRailActive;
 const focus=boardFocusSelector();
 const railHead=hasRail?(0,__dmImports["00-core"].dmChapterRailMarkup)('head',{label:graphRailWidth?'Szyna rozdziałów':''}):'';
 const railFoot=hasRail?(0,__dmImports["00-core"].dmChapterRailMarkup)('footer'):'';
 if(workingMigrationGuard())gridChapter=null;
 if(graphTrackPicker)closeGraphTrackPicker(false);
 const oldSettings=__dmImports["00-core"].root.querySelector('.dm-settings-overlay:not([hidden])'),settingsScroll=oldSettings?.querySelector('.dm-settings-body')?.scrollTop||0;
 const previousGridCols=__dmImports["40-graph-layout"].gridCols,previousBoardW=__dmImports["40-graph-layout"].boardW;
 // Szybka ścieżka wyłącznie dla dodania wydarzenia w zwykłej SIATCE.
 // Zmiana szerokości wątku, aktywny edytor lub dialog wymaga pełnego renderu.
 const localGridChapter=gridChapter&&(0,__dmImports["06-core-state"].gridRailActive)()&&!__dmImports["06-core-state"].searchOpen&&!__dmImports["06-core-state"].notesOpen&&!__dmImports["10-validation-storage"].trackFilterOpen&&!__dmImports["06-core-state"].context&&!interactionDialog()&&!__dmImports["06-core-state"].drag&&!boardPointerActive&&!boardPointerPending&&!__dmImports["06-core-state"].graphNavigatorDrag&&!__dmImports["00-core"].root.querySelector('.edit-input,.empty-lane-name[contenteditable]')
  ?__dmImports["00-core"].root.querySelector(`.upper-shell.grid-rail-integrated .chapter[data-chapter="${CSS.escape(gridChapter)}"]`):null;
 // Pełny render usuwa obecny DOM edytora. Zwalniamy powiązaną z nim
 // kotwicę przed wymianą planszy, również gdy blur nie zostało wysłane.
 if(__dmImports["20-motion-camera"].boardCamera.editPin&&__dmImports["00-core"].root.querySelector('.graph-node .edit-textarea')){
  (0,__dmImports["20-motion-camera"].graphReleaseEditPin)(__dmImports["20-motion-camera"].boardCamera.editPin.id);
  (0,__dmImports["20-motion-camera"].graphCompactCameraTopBuffer)();
 }
 __dmImports["06-core-state"].inlineEditEpoch++;++__dmImports["40-graph-layout"].graphRenderGeneration;const structureSnapshot=(0,__dmImports["20-motion-camera"].structureMotionBegin)(instantStructure);clearRailPreviews();if(__dmImports["20-motion-camera"].graphLinkChooser)(0,__dmImports["20-motion-camera"].graphCloseLinkChooser)();__dmImports["20-motion-camera"].graphLinkPicking=false;if(!(0,__dmImports["20-motion-camera"].isGraphMode)())__dmImports["20-motion-camera"].graphMotionPending=null;previewLaneKey='';document.title='Drabinka Master';const viewport=(0,__dmImports["20-motion-camera"].captureBoardViewport)();const prevDock=__dmImports["00-core"].root.querySelector('.dock-scroll')?.scrollTop||0;const prevNotesY=__dmImports["00-core"].root.querySelector('.notes-list')?.scrollTop||0;const prevOutlineY=__dmImports["00-core"].root.querySelector('.notes-outline')?.scrollTop||0;if(__dmImports["10-validation-storage"].trackFilterActive&&!__dmImports["06-core-state"].state.tracks.some(t=>__dmImports["10-validation-storage"].trackFilterActive.has(t.id)))(0,__dmImports["10-validation-storage"].resetTrackFilter)();__dmImports["06-core-state"].state.selected=(0,__dmImports["10-validation-storage"].getCh)(__dmImports["06-core-state"].state.selected)?.id||__dmImports["06-core-state"].state.chapters[0]?.id;(0,__dmImports["40-graph-layout"].calcSizing)();if(__dmImports["06-core-state"].state.orientation==='horizontal'&&!(0,__dmImports["20-motion-camera"].isGraphMode)()){__dmImports["40-graph-layout"].boardW=dmHorizontalBoardWidth(Math.max(1,...__dmImports["06-core-state"].state.chapters.map(c=>c.rows.length)))}
(0,__dmImports["40-graph-layout"].rebuildGridEventCodes)();
if(localGridChapter&&previousGridCols===__dmImports["40-graph-layout"].gridCols&&previousBoardW===__dmImports["40-graph-layout"].boardW&&(0,__dmImports["10-validation-storage"].getCh)(gridChapter)){
 localGridChapter.outerHTML=(0,__dmImports["40-graph-layout"].chapterMarkup)((0,__dmImports["10-validation-storage"].getCh)(gridChapter));
 // Numery następnych rozdziałów również zmieniają się po lokalnym dodaniu.
 for(const node of __dmImports["00-core"].root.querySelectorAll('.tile-index'))node.textContent=__dmImports["40-graph-layout"].gridEventCodes.get(node.closest('.tile').dataset.event)||'';
 for(const bar of __dmImports["00-core"].root.querySelectorAll('.chapter-bar[data-select-id]'))bar.classList.toggle('active',bar.dataset.selectId===__dmImports["06-core-state"].state.selected);
}else __dmImports["00-core"].root.innerHTML=`<div class="app ${(0,__dmImports["20-motion-camera"].isGraphMode)()?'graph-mode-active':''} ${__dmImports["06-core-state"].panelLayout.tileLabelsHidden?'tile-labels-hidden':''} ${(0,__dmImports["20-motion-camera"].isGraphMode)()&&__dmImports["06-core-state"].panelLayout.graphBordersUniform?'graph-borders-uniform':''}"><div class="toolbar"><div class="brand"><span class="brand-fixed">DRABINKA MASTER</span><span class="app-version">v${__dmImports["00-core"].APP_VERSION}</span></div><span class="project-name" data-edit="project" data-id="project" tabindex="0" title="zmień nazwę projektu">${(0,__dmImports["00-core"].esc)(__dmImports["06-core-state"].state.projectName)}</span><div class="toolbar-actions"><button type="button" class="btn" data-action="analytics" aria-label="Analityka" data-tooltip="Analityka"><svg class="dm-icon-header dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M4 4v16h16M8 16v-5m4 5V8m4 8V5"/></svg></button><button type="button" class="btn toolbar-notes-btn" data-action="notes-toggle" aria-label="${__dmImports["06-core-state"].notesOpen?'Zamknij notatki':'Otwórz notatki'}" aria-pressed="${__dmImports["06-core-state"].notesOpen}" aria-controls="notes-panel" data-tooltip="notatki"><svg class="dm-icon-header dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5C6.8 4.2 9.8 4.2 12 6c2.2-1.8 5.2-1.8 8-.5V19c-3.1-1.3-5.8-1-8 1-2.2-2-4.9-2.3-8-1V5.5Z"/><path d="M12 6v14"/></svg></button><button type="button" class="btn search-btn" data-action="search-toggle" aria-label="Szukaj wydarzeń" aria-expanded="${__dmImports["06-core-state"].searchOpen}" data-tooltip="szukaj" title="Szukaj wydarzeń (Ctrl+F)"><svg class="dm-icon-header dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button><div class="toolbar-options"><button type="button" class="btn menu-toggle" ${(0,__dmImports["10-validation-storage"].attr)('toolbar-menu')} aria-label="Menu projektu" aria-haspopup="true" aria-controls="toolbar-project-menu" aria-expanded="false" data-tooltip="opcje"><svg class="dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><div class="toolbar-menu" id="toolbar-project-menu" hidden><div class="toolbar-menu-page" data-menu-page="main"><h2 class="toolbar-menu-heading">PLIK</h2><button type="button" ${(0,__dmImports["10-validation-storage"].attr)('export')} ${dmTestSession?'disabled aria-disabled="true"':''}>${dmMenuIcon(DM_EXPORT_ICON_PATHS)}<span>Zapisz projekt do pliku</span></button><button type="button" ${(0,__dmImports["10-validation-storage"].attr)('import')}>${dmMenuIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>')}<span>Wczytaj projekt z pliku</span></button><button type="button" ${(0,__dmImports["10-validation-storage"].attr)('export-pdf')} ${dmTestSession?'disabled aria-disabled="true"':''}>${dmMenuIcon(DM_EXPORT_ICON_PATHS)}<span>Eksport PDF… (wizualizacja)</span></button><button type="button" ${(0,__dmImports["10-validation-storage"].attr)('storage-recovery')} ${dmTestSession?'disabled aria-disabled="true"':''}>${dmMenuIcon('<path d="M4 8h16v12H4zM3 4h18v4H3zM10 12h4"/>')}<span class="menu-action-label">Kopie awaryjne</span></button>${DM_MENU_SEPARATOR}<h2 class="toolbar-menu-heading">MIGRACJA</h2><button type="button" data-action="switch-project-type">${dmMenuIcon('<path d="M4 7h16l-4-4M20 17H4l4 4"/>')}<span>${(0,__dmImports["20-motion-camera"].isGraphMode)()?'Migracja do SIATKI':'Migracja do GRAFU'}</span></button><button type="button" data-action="open-other-project">${dmMenuIcon('<path d="M3 7h6l2 2h10v10H3z"/>')}<span>Otwórz osobny projekt ${(0,__dmImports["20-motion-camera"].isGraphMode)()?'SIATKI':'GRAFU'}</span></button>${DM_MENU_SEPARATOR}<h2 class="toolbar-menu-heading">NARZĘDZIA</h2><button type="button" data-action="reset" ${dmTestSession&&dmDemoHasOwnProject?'hidden':''}>${dmMenuIcon(MENU_OPTION_ICONS.newFile)}<span>Stwórz nowy projekt</span></button><button type="button" data-action="${dmTestSession?'return-project':'test-project'}" ${dmTestSession&&!dmDemoHasOwnProject?'disabled':''}><svg class="menu-icon dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MENU_OPTION_ICONS[dmTestSession?'back':'demo']}</svg><span>${dmTestSession?'Powrót do projektu':'Przejdź do projektu demonstracyjnego'}</span></button><button type="button" data-action="toggle-fullscreen" aria-pressed="${!!document.fullscreenElement}" aria-label="${document.fullscreenElement?'Wyjdź z pełnego ekranu':'Włącz pełny ekran'}"><span class="menu-icon menu-fullscreen-icon" aria-hidden="true">${(0,__dmImports["00-core"].fullscreenIcon)(!!document.fullscreenElement)}</span><span class="menu-action-label">${document.fullscreenElement?'Wyjdź z pełnego ekranu':'Pełny ekran'}</span></button>${DM_MENU_SEPARATOR}<button type="button" data-action="toolbar-settings" aria-label="Więcej opcji">${dmMenuIcon('<path d="M4 6h16M4 12h16M4 18h16"/><path d="M8 3v6M16 9v6M10 15v6"/>')}<span class="menu-action-label">Więcej opcji</span></button></div></div></div></div><input type="file" id="import-file" accept="application/json,.json" hidden></div><section class="search-panel" aria-label="Wyszukiwanie wydarzeń" ${__dmImports["06-core-state"].searchOpen?'':'hidden'}><div class="search-top"><input class="search-input" type="search" value="${(0,__dmImports["00-core"].esc)(__dmImports["06-core-state"].searchTerm)}" placeholder="${__dmImports["06-core-state"].searchMode==='tags'?'Szukaj etykiety…':'Szukaj wydarzenia, wątku lub etykiety…'}" autocomplete="off" aria-label="Szukaj wydarzeń"><button type="button" class="search-close" data-action="search-close" aria-label="Zamknij wyszukiwanie">${dmAIcon('close')}</button></div><div class="search-modes" role="group" aria-label="Tryb wyszukiwania"><button type="button" class="search-mode" data-search-mode="all" aria-pressed="${__dmImports["06-core-state"].searchMode==='all'}">Wszystko</button><button type="button" class="search-mode" data-search-mode="tags" aria-pressed="${__dmImports["06-core-state"].searchMode==='tags'}">Etykiety</button><span class="search-selected-count" aria-live="polite"></span><button type="button" class="search-clear" data-search-clear>Wyczyść</button></div><div class="search-tags" ${__dmImports["06-core-state"].searchMode==='tags'?'':'hidden'} aria-label="Wybierz etykietę"></div><div class="search-results" role="listbox"></div></section>${dmTestSession?'<div class="dm-demo-banner"><span><strong>PROJEKT DEMONSTRACYJNY</strong></span><button type="button" data-action="return-project">'+dmDemoExitLabel()+'</button></div>':''}<div class="upper-shell ${__dmImports["06-core-state"].panelLayout.leftHidden?'left-collapsed':''} ${__dmImports["06-core-state"].panelLayout.rightHidden?'right-collapsed':''} ${graphRailWidth?'graph-rail-integrated':''} ${gridRailActive?'grid-rail-integrated':''}" style="--left:${(0,__dmImports["06-core-state"].sidebarWidth)('left')}px;--right:${(0,__dmImports["06-core-state"].sidebarWidth)('right')}px;--graph-rail-width:${graphRailWidth}px;--grid-rail-width:${(0,__dmImports["06-core-state"].gridRailExtraWidth)()}px"><div class="split-highlight" aria-hidden="true"></div><div class="tri-grid upper-head">${chapterPanelHeaderMarkup('left')}${railHead}<div class="center-head ${__dmImports["10-validation-storage"].compactView?'compact-mode':''}"><div class="panel-cap center-cap"><span class="board-cap-title" title="${(0,__dmImports["20-motion-camera"].isGraphMode)()?'GRAF WYDARZEŃ':'SIATKA WYDARZEŃ'}">${(0,__dmImports["20-motion-camera"].isGraphMode)()?'GRAF WYDARZEŃ':'SIATKA WYDARZEŃ'}</span><div class="board-controls">${(0,__dmImports["20-motion-camera"].isGraphMode)()?(0,__dmImports["20-motion-camera"].graphButtonsMarkup)():(0,__dmImports["20-motion-camera"].gridNavigatorButtonMarkup)()}<button type="button" class="panel-toggle graph-tool placement-view-tool ${document.documentElement.dataset.placementView==='on'||document.documentElement.dataset.placementView==='neutral'?'graph-tool-active':''}" data-action="placement-view-toggle" data-mode-step="${dmPlacementStep(document.documentElement.dataset.placementView)}" aria-label="${placementViewLabel()}" aria-pressed="${['on','neutral'].includes(document.documentElement.dataset.placementView)}" data-tooltip="${placementViewLabel()}">${dmToolIcon('<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M13 2v7h7"/><path class="placement-icon-lines" d="m8 15 2.5 2.5L16 12"/>')}</button>${placementToolsMarkup()}${(0,__dmImports["20-motion-camera"].isGraphMode)()?'':'<span class="board-controls-divider" aria-hidden="true"></span>'}<div class="thread-filter-wrap"><button type="button" class="panel-toggle graph-tool thread-filter-btn" data-action="track-filter-toggle" aria-label="Filtruj wątki" aria-controls="thread-filter-panel" aria-expanded="${__dmImports["10-validation-storage"].trackFilterOpen}" aria-pressed="${!!__dmImports["10-validation-storage"].trackFilterActive}" data-tooltip="filtr wątków"><svg class="dm-icon-header dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg></button>${(0,__dmImports["10-validation-storage"].trackFilterPanelMarkup)()}</div><span class="board-controls-divider" aria-hidden="true"></span><button type="button" class="panel-toggle graph-tool columns-compact-tool" data-action="toggle-column-compact" data-mode-step="${Number(document.documentElement.dataset.columnMode||0)+1}" aria-pressed="${Number(document.documentElement.dataset.columnMode||0)>0}" aria-label="Kompaktowanie kolumn" data-tooltip="Kompaktowanie kolumn">${dmToolIcon('<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/><path d="M10 12h4m-2-2 2 2-2 2"/>')}</button><button type="button" class="panel-toggle graph-tool view-mode-btn" data-action="toggle-compact" ${(0,__dmImports["20-motion-camera"].isGraphMode)()?`data-mode-step="${__dmImports["10-validation-storage"].compactView?3:document.documentElement.dataset.graphWiresHidden==='true'?2:1}"`:'disabled'} aria-pressed="${(0,__dmImports["20-motion-camera"].isGraphMode)()&&(__dmImports["10-validation-storage"].compactView||document.documentElement.dataset.graphWiresHidden==='true')}" aria-label="Kompaktowanie grafu" data-tooltip="${(0,__dmImports["20-motion-camera"].isGraphMode)()?(__dmImports["10-validation-storage"].compactView?'graf relacyjny':document.documentElement.dataset.graphWiresHidden==='true'?'spłaszcz stosy':'ukryj połączenia'):'Kompaktowanie grafu'}"><svg class="dm-icon-size-tool dm-icon-stroke-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(0,__dmImports["20-motion-camera"].isGraphMode)()?(__dmImports["10-validation-storage"].compactView?'<rect x="2" y="3" width="8" height="4.5" rx=".8"/><rect x="2" y="9.75" width="8" height="4.5" rx=".8"/><rect x="2" y="16.5" width="8" height="4.5" rx=".8"/><rect x="14" y="3" width="8" height="4.5" rx=".8"/><rect x="14" y="9.75" width="8" height="4.5" rx=".8"/><rect x="14" y="16.5" width="8" height="4.5" rx=".8"/>':document.documentElement.dataset.graphWiresHidden==='true'?'<rect x="2.5" y="2.5" width="7" height="5" rx="1"/><rect x="14.5" y="9.5" width="7" height="5" rx="1"/><rect x="2.5" y="16.5" width="7" height="5" rx="1"/>':'<path d="m9.5 5 5 7m0 0-5 7"/><rect x="2.5" y="2.5" width="7" height="5" rx="1"/><rect x="14.5" y="9.5" width="7" height="5" rx="1"/><rect x="2.5" y="16.5" width="7" height="5" rx="1"/>'):'<path d="m9.5 5 5 7m0 0-5 7"/><rect x="2.5" y="2.5" width="7" height="5" rx="1"/><rect x="14.5" y="9.5" width="7" height="5" rx="1"/><rect x="2.5" y="16.5" width="7" height="5" rx="1"/>'}</svg></button>${(0,__dmImports["20-motion-camera"].isGraphMode)()?'':`<button type="button" class="panel-toggle all-chapters-toggle" data-action="toggle-all-chapters" aria-label="${__dmImports["06-core-state"].state.chapters.every(c=>__dmImports["06-core-state"].collapsedChapters.has(c.id))?'Rozwiń wszystkie rozdziały':'Zwiń wszystkie rozdziały'}" aria-expanded="${!__dmImports["06-core-state"].state.chapters.every(c=>__dmImports["06-core-state"].collapsedChapters.has(c.id))}">${(0,__dmImports["06-core-state"].chaptersIcon)(__dmImports["06-core-state"].state.chapters.every(c=>__dmImports["06-core-state"].collapsedChapters.has(c.id)))}</button>`}<button type="button" class="panel-toggle tile-labels-toggle" data-action="toggle-tile-labels" aria-label="${__dmImports["06-core-state"].panelLayout.tileLabelsHidden?'Pokaż etykiety na kafelkach':'Ukryj etykiety na kafelkach'}" aria-pressed="${!__dmImports["06-core-state"].panelLayout.tileLabelsHidden}">${(0,__dmImports["06-core-state"].tileLabelsIcon)(__dmImports["06-core-state"].panelLayout.tileLabelsHidden)}</button></div></div><div class="head-clip">${(0,__dmImports["40-graph-layout"].headerMarkup)()}</div></div>${chapterPanelHeaderMarkup('right')}</div><div class="panel-resizer panel-resizer-left" data-resize-panel="left" role="separator" aria-orientation="vertical" aria-label="Przeciągnij, aby zmienić szerokość lewego panelu"></div><div class="panel-resizer panel-resizer-right" data-resize-panel="right" role="separator" aria-orientation="vertical" aria-label="Przeciągnij, aby zmienić szerokość podsumowania"></div><div class="upper-scroll">${(0,__dmImports["20-motion-camera"].isGraphMode)()?(0,__dmImports["20-motion-camera"].graphWithReadCache)(__dmImports["40-graph-layout"].graphProjectMarkup):__dmImports["06-core-state"].state.chapters.map(__dmImports["40-graph-layout"].chapterMarkup).join('')}</div>${(0,__dmImports["20-motion-camera"].graphNavigatorMarkup)()}<div class="h-rail-grid"><div class="spare"></div>${railFoot}<div class="h-rail-wrap"><div class="h-rail" aria-label="Przewijanie poziome planszy"><div class="h-rail-content" style="width:${__dmImports["40-graph-layout"].boardW+2*(0,__dmImports["20-motion-camera"].horizontalScrollPadding)()}px;${(0,__dmImports["20-motion-camera"].horizontalScrollPadding)()?`min-width:calc(100% + ${2*(0,__dmImports["20-motion-camera"].horizontalScrollPadding)()}px);`:''}"></div></div><button type="button" class="h-rail-arrow" data-h-rail-step="-1" aria-label="Przewiń planszę w lewo" title="Przewiń w lewo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 7 8l3.5 3.5"/></svg></button><button type="button" class="h-rail-arrow" data-h-rail-step="1" aria-label="Przewiń planszę w prawo" title="Przewiń w prawo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4.5 9 8l-3.5 3.5"/></svg></button></div><div class="spare"></div></div></div><div class="dock ${__dmImports["06-core-state"].panelLayout.dockHidden?'is-collapsed':''}" style="--dock-height:${(0,__dmImports["06-core-state"].dockHeight)()}px"><div class="dock-resizer" data-resize-panel="dock" role="separator" aria-orientation="horizontal" aria-label="Przeciągnij, aby zmienić wysokość etykiet"></div><div class="dock-header"><button type="button" class="dock-mini-title" data-panel-header="dock" aria-label="Zwiń lub rozwiń etykiety" aria-expanded="${!__dmImports["06-core-state"].panelLayout.dockHidden}">ETYKIETY</button><input type="search" class="dock-search-input" placeholder="Szukaj etykiet…" aria-label="Szukaj w bibliotece etykiet" autocomplete="off" value="${(0,__dmImports["00-core"].esc)(dockSearchTerm)}"></div><div class="dock-scroll">${__dmImports["06-core-state"].state.categories.map(__dmImports["40-graph-layout"].categoryMarkup).join('')}<p class="dock-search-empty" hidden>Brak pasujących etykiet.</p><div class="add-section-row"><button class="add-section-btn" ${(0,__dmImports["10-validation-storage"].attr)('add-cat')} aria-label="nowa kategoria" title="nowa kategoria">${DM_TAG_PLUS_SVG}</button></div></div></div><footer class="app-footer" aria-label="Wersja, czas pracy i statusy zapisu"><div class="app-footer-info"><div class="app-footer-meta"><span class="app-footer-name">DRABINKA MASTER</span><span class="app-footer-version">v${__dmImports["00-core"].APP_VERSION}</span><time class="app-footer-date" datetime="${__dmImports["00-core"].APP_VERSION_DATE}" aria-label="Data wersji aplikacji">${__dmImports["00-core"].APP_VERSION_DATE}</time></div><a class="app-footer-license" href="./LICENSE" target="_blank" rel="noopener noreferrer" aria-label="Licencja: © 2026 Przemysław Smażyk. Wszelkie prawa zastrzeżone / All rights reserved" title="© 2026 Przemysław Smażyk - Wszelkie prawa zastrzeżone / All rights reserved. Otwórz plik LICENSE"><span class="app-footer-license-full">© 2026 Przemysław Smażyk</span><span class="app-footer-license-compact">© P. Smażyk</span><span class="app-footer-license-rights"> - Wszelkie prawa zastrzeżone / All rights reserved</span></a><div class="project-timer" role="timer" aria-label="Liczniki czasu projektu"><span class="project-timer-part" data-footer-clock="total" aria-label="Łączny czas aktywnej karty"><span class="project-timer-label">ŁĄCZNIE</span><span class="project-timer-value" data-total-clock>${(0,__dmImports["10-validation-storage"].formatActiveTime)(__dmImports["06-core-state"].state.totalTimeMs??__dmImports["06-core-state"].state.activeTimeMs)}</span></span><span class="project-timer-part" data-footer-clock="active" aria-label="Czas pracy nad projektem"><span class="project-timer-label">CZAS PRACY</span><span class="project-timer-value" data-active-clock>${(0,__dmImports["10-validation-storage"].formatActiveTime)(__dmImports["06-core-state"].state.activeTimeMs)}</span></span><span class="project-timer-part" data-footer-clock="session" aria-label="Czas bieżącej sesji"><span class="project-timer-label">SESJA</span><span class="project-timer-value" data-session-clock>${(0,__dmImports["10-validation-storage"].formatActiveTime)(__dmImports["10-validation-storage"].sessionActiveMs)}</span></span></div></div><div class="app-footer-save" data-json-backup-status data-save-state="pending" role="status"><span data-json-status-label>PLIK: SPRAWDZANIE</span><time data-last-json-export hidden></time></div><div class="app-footer-save" data-browser-save-status data-save-state="pending" role="status">PRZEGLĄDARKA: SPRAWDZANIE</div></footer><div class="dm-settings-overlay" hidden><button type="button" class="dm-settings-backdrop" data-action="toolbar-settings-back" aria-label="Zamknij ustawienia" tabindex="-1"></button><section class="dm-settings-modal" role="dialog" aria-modal="true" aria-labelledby="dm-settings-title"><header class="dm-settings-header"><strong id="dm-settings-title">USTAWIENIA</strong><button type="button" class="dm-settings-close" data-action="toolbar-settings-back" aria-label="Zamknij ustawienia">${dmAIcon('close')}</button></header><div class="dm-settings-body">${settingsPanelBody(oldSettings?.querySelector('[data-settings-help][aria-expanded="true"]')?.dataset.settingsHelp)}</div></section></div>${(0,__dmImports["40-graph-layout"].notesMarkup)()}${__dmImports["40-graph-layout"].pdfDialogOpen?(0,__dmImports["40-graph-layout"].pdfModalMarkup)():''}</div>`;
syncGridEmptyLaneLabels();
/* SIATKA: własny pointer drag pozwala używać kółka bez przerywania gestu.
   GRAF, etykiety i wątki zachowują dotychczasowy mechanizm. */
if(oldSettings){(0,__dmImports["40-graph-layout"].setToolbarMenu)(true,'settings');const body=__dmImports["00-core"].root.querySelector('.dm-settings-body');if(body)body.scrollTop=settingsScroll;const help=currentSettingsHelp();if(help)positionSettingsHelp(help);}
updateDockSearch();(0,__dmImports["00-core"].installTooltips)();(0,__dmImports["00-core"].syncFullscreenButton)();(0,__dmImports["40-graph-layout"].autoGrowDescriptions)();if(__dmImports["06-core-state"].toolbarMenuShouldReopen){(0,__dmImports["40-graph-layout"].setToolbarMenu)(true);__dmImports["06-core-state"].toolbarMenuShouldReopen=false;}if(__dmImports["06-core-state"].searchOpen)updateSearchResults();if(__dmImports["10-validation-storage"].trackFilterOpen)(0,__dmImports["10-validation-storage"].updateTrackFilterList)();if(__dmImports["06-core-state"].notesSearchOpen)(0,__dmImports["06-core-state"].updateNotesSearch)();const sc=__dmImports["00-core"].root.querySelector('.upper-scroll'),dc=__dmImports["00-core"].root.querySelector('.dock-scroll'),h=__dmImports["00-core"].root.querySelector('.h-rail');syncScrollbarSpace();(0,__dmImports["20-motion-camera"].restoreBoardViewport)(viewport,sc,h);dc.scrollTop=prevDock;const notesList=__dmImports["00-core"].root.querySelector('.notes-list');if(notesList)notesList.scrollTop=prevNotesY;(0,__dmImports["40-graph-layout"].renderNotesOutline)();const notesOutline=__dmImports["00-core"].root.querySelector('.notes-outline');if(notesOutline)notesOutline.scrollTop=prevOutlineY;(0,__dmImports["20-motion-camera"].restoreTrackAnchor)(horizontalAnchor,h);styleSelected();(0,__dmImports["40-graph-layout"].watchGridRailHeights)();(0,__dmImports["40-graph-layout"].scheduleGridRailPositions)();
 const camera=__dmImports["20-motion-camera"],graph=camera.isGraphMode();
 if(graph)camera.graphSyncChoice();
 camera.graphNavigatorSync();
 if(graph)scheduleBoardLayout(viewport.y,anchor=>camera.structureMotionFinish(structureSnapshot,anchor?.key));
 renderWorkingMigration();
 if(!__dmImports['20-motion-camera'].isGraphMode()){
  __dmImports['20-motion-camera'].applyGridCamera(gridAnchor,sc,h);
  __dmImports['40-graph-layout'].syncGridRailPositions();
  __dmImports['20-motion-camera'].structureMotionFinish(structureSnapshot,gridAnchor?.key);
 }
 (0,__dmImports["06-core-state"].syncNotesResizeHandle)();
 restoreBoardFocus(focus,true);
 (0,__dmImports["10-validation-storage"].updateStorageStatus)();(0,__dmImports["09-storage-state"].saveOnChangedRender)();if(__dmImports["09-storage-state"].dbInitialized)(0,__dmImports["10-validation-storage"].saveViewPreferences)();(0,__dmImports["45-tutorial"].tutorialRefresh)();__dmImports["06-core-state"].context=null;}
// Full-height label layer, independent of chapter geometry; local lanes remain drop targets.
let gridEmptyLaneObserver=null;
function syncGridEmptyLaneLabels(){
 gridEmptyLaneObserver?.disconnect();gridEmptyLaneObserver=null;
 const sc=__dmImports["00-core"].root.querySelector('.upper-scroll');if(!sc)return;
 const old=sc.querySelector(':scope > .grid-empty-lane-overlay');
 if(!(0,__dmImports["06-core-state"].gridRailActive)()){old?.remove();return;}
 const labels=new Map();
 for(const layer of sc.querySelectorAll('.empty-lane-label-layer')){const id=layer.querySelector('.empty-lane-name')?.dataset.id;if(id&&!labels.has(id))labels.set(id,layer);}
 old?.remove();
 // Fresh local labels are templates only; leave no duplicated tab stops.
 for(const layer of sc.querySelectorAll('.empty-lane-label-layer'))layer.remove();
 if(!labels.size)return;
 const overlay=document.createElement('div');overlay.className='grid-empty-lane-overlay';
 const inner=document.createElement('div');inner.className='grid-empty-lane-labels';inner.dataset.shift='board';inner.style.width=__dmImports["40-graph-layout"].boardW+'px';
 for(const layer of labels.values())inner.append(layer);
 overlay.append(inner);sc.append(overlay);
 const sections=[...sc.querySelectorAll(':scope > .chapter')];
 const fit=()=>{if(!overlay.isConnected)return;const last=sections.at(-1);if(last){const scale=sc.currentCSSZoom||1;const start=parseFloat(sc.style.paddingTop)||0;overlay.style.top=start+'px';overlay.style.height=Math.max(0,(last.getBoundingClientRect().bottom-sc.getBoundingClientRect().top)/scale+sc.scrollTop-start)+'px';}};
 fit();if(typeof ResizeObserver==='function'){gridEmptyLaneObserver=new ResizeObserver(fit);gridEmptyLaneObserver.observe(sc);for(const sec of sections)gridEmptyLaneObserver.observe(sec);}
}
// Ten sam obserwator obsługuje zmiany wielkości okna oraz przeciąganie panelu ETYKIETY.
// Nie modyfikuje modelu projektu i nie uruchamia jego zapisu.
let observedUpperScroll=null;
const upperScrollSizeObserver=typeof ResizeObserver==='function'
 ? new ResizeObserver(()=>syncScrollbarSpace()) : null;
function syncScrollbarSpace(){
 const shell=__dmImports["00-core"].root.querySelector('.upper-shell'),sc=__dmImports["00-core"].root.querySelector('.upper-scroll');
 if(!shell||!sc)return;
 dmPlaceToast();
 shell.style.setProperty('--dm-board-visible-height',sc.clientHeight+'px');
 const fallbackSpace=Math.max(0,sc.offsetWidth-sc.clientWidth);
 // Prostokąty zachowują ułamki piksela CSS, inaczej przy dużym zoomie
 // zaokrąglone clientWidth/offsetWidth zmieniają grubość szyny.
 const first=sc.firstElementChild,zoom=sc.currentCSSZoom||1;
 const exactSpace=first?Math.max(0,(sc.getBoundingClientRect().width-first.getBoundingClientRect().width)/zoom):fallbackSpace;
 const space=Math.abs(exactSpace-fallbackSpace)<=2?Math.round(exactSpace*1000)/1000:fallbackSpace;
 shell.style.setProperty('--scrollbar-space',space+'px');
 // Odczyt natywnego scrollbara. Szyna rozdziałów ma niezależną szerokość podglądu.
 const size=space||dmCssLength('--dm-scrollbar-default-size');
 const sizeValue=size+'px';
 if(document.documentElement.style.getPropertyValue('--dm-scrollbar-size')!==sizeValue){
  document.documentElement.style.setProperty('--dm-scrollbar-size',sizeValue);
  (0,__dmImports["06-core-state"].applyPanelLayout)();
 }

 if(upperScrollSizeObserver&&observedUpperScroll!==sc){
  if(observedUpperScroll)upperScrollSizeObserver.unobserve(observedUpperScroll);
  observedUpperScroll=sc;
  upperScrollSizeObserver.observe(sc);
 }
}
function syncH(){
 const rail=__dmImports["00-core"].root.querySelector('.h-rail');
 // hOffset pozostaje współrzędną układu kafelków. Tylko suwak ma marginesy.
 if(rail)__dmImports["06-core-state"].hOffset=rail.scrollLeft-(0,__dmImports["20-motion-camera"].horizontalScrollPadding)();
 __dmImports["00-core"].root.querySelectorAll('[data-shift]').forEach(el=>el.style.transform=`translateX(${-__dmImports["06-core-state"].hOffset}px)`);
 if(!rail)return;
 const maxScroll=dmScrollLimit(rail,'x');
 __dmImports["00-core"].root.querySelectorAll('[data-h-rail-step]').forEach(btn=>{
  const dir=Number(btn.dataset.hRailStep);
  btn.disabled=dir<0 ? rail.scrollLeft<=.5 : rail.scrollLeft>=maxScroll-.5;
 });
}
function showSplitGuide(handle){if(!(0,__dmImports["20-motion-camera"].isGraphMode)())return;const shell=__dmImports["00-core"].root.querySelector('.upper-shell'),sc=__dmImports["00-core"].root.querySelector('.upper-scroll'),guide=__dmImports["00-core"].root.querySelector('.split-highlight');if(!shell||!sc||!guide||!handle?.isConnected)return;const a=handle.getBoundingClientRect(),b=shell.getBoundingClientRect(),area=sc.getBoundingClientRect();if(a.bottom<area.top||a.top>area.bottom){guide.classList.remove('is-visible');return}const rect=dmLayoutRect(a,b,shell.currentCSSZoom||1);guide.style.top=rect.top+'px';guide.style.height=rect.height+'px';guide.classList.add('is-visible')}
function hideSplitGuide(){const guide=__dmImports["00-core"].root.querySelector('.split-highlight');if(guide)guide.classList.remove('is-visible')}
function dmPlacementStep(mode){return mode==='on'?2:mode==='neutral'?3:1;}
function placementViewLabel(){return 'Manualna ocena położenia';}
function placementViewActive(){return ['on','neutral'].includes(document.documentElement.dataset.placementView);}
const placementToolOptions=[['green','Dobry'],['gray','Nieokreślony'],['orange','Niepewny'],['red','Zły']];
function placementToolsMarkup(){
 return `<div class="placement-selection-tools" role="group" aria-label="Ocena zaznaczonych kafelków">${placementToolOptions.map(([status,label])=>`<button type="button" class="panel-toggle graph-tool placement-color-btn" data-placement-set="${status}" data-placement-status="${status}" disabled aria-pressed="false" aria-label="${label}" data-tooltip="${label}"></button>`).join('')}<span class="board-controls-divider" aria-hidden="true"></span></div>`;
}
function placementSelectedIds(){
 const sel=__dmImports["06-core-state"].selected,events=__dmImports["06-core-state"].state.events;
 if(sel?.type!=='event'||!events[sel.id])return [];
 const {boardSelection:ids}=__dmImports["10-validation-storage"];
 return [...new Set(ids.includes(sel.id)?ids.filter(id=>!!events[id]):[sel.id])];
}
function syncPlacementTools(){
 const root=__dmImports["00-core"].root,ids=placementSelectedIds(),events=__dmImports["06-core-state"].state.events;
 const tools=root.querySelector('.placement-selection-tools');
 if(tools){tools.querySelectorAll('[data-placement-set]').forEach(btn=>{btn.disabled=!placementViewActive()||!ids.length;btn.setAttribute('aria-pressed',String(!btn.disabled&&ids.every(id=>(events[id].placementStatus||'gray')===btn.dataset.placementSet)));});}
 const grid=!((0,__dmImports["20-motion-camera"].isGraphMode)());
 root.querySelectorAll('.grid-placement-choice').forEach(tile=>tile.classList.remove('grid-placement-choice'));
 if(grid&&ids.length>1){const chosen=new Set(ids);root.querySelectorAll('.tile[data-event]').forEach(tile=>tile.classList.toggle('grid-placement-choice',chosen.has(tile.dataset.event)));}
}
function setPlacementStatus(ids,status){
 if(!placementViewActive()||!placementToolOptions.some(([value])=>value===status))return;
 const events=__dmImports["06-core-state"].state.events,changed=new Set();
 for(const id of ids){const event=events[id];if(!event||(event.placementStatus||'gray')===status)continue;
  if(status==='gray')delete event.placementStatus;else event.placementStatus=status;changed.add(id);
 }
 if(changed.size){__dmImports["00-core"].root.querySelectorAll('.tile[data-event]').forEach(tile=>{if(changed.has(tile.dataset.event))tile.dataset.placementStatus=status;});(0,__dmImports["10-validation-storage"].save)('placement-status');(0,__dmImports["40-graph-layout"].refreshPlacementSummaries)();}
 syncPlacementTools();
}
function styleSelected(){
 const sel=__dmImports["06-core-state"].selected;
 __dmImports["00-core"].root.querySelectorAll('[data-summary-label]').forEach(b=>b.setAttribute('aria-pressed',String(sel?.type==='label'&&sel.id===b.dataset.summaryLabel)));
 syncPlacementTools();
 __dmImports["00-core"].root.querySelectorAll('.wiki-label-select[aria-pressed="true"]').forEach(n=>n.setAttribute('aria-pressed','false'));
 __dmImports["00-core"].root.querySelectorAll('.selected, .label-focus, .label-match, .label-match-tag').forEach(n=>{
  n.classList.remove('selected','label-focus','label-match','label-match-tag');
  n.style.removeProperty('--label-focus-color');
 });
 if(!__dmImports["06-core-state"].selected)return;
 if(__dmImports["06-core-state"].selected.type==='label'){
  const label=(0,__dmImports["10-validation-storage"].getTag)(__dmImports["06-core-state"].selected.id);
  if(!label)return;
  const color=label.color;
  const wiki=__dmImports["00-core"].root.querySelector(`[data-wiki-select="${CSS.escape(__dmImports["06-core-state"].selected.id)}"]`);
  if(wiki){wiki.setAttribute('aria-pressed','true');const heading=wiki.closest('.wiki-entry-heading');heading.classList.add('label-focus');heading.style.setProperty('--label-focus-color',color)}
  const lib=Array.from(__dmImports["00-core"].root.querySelectorAll('[data-drag-label]')).find(n=>n.dataset.dragLabel===__dmImports["06-core-state"].selected.id);
  if(lib){lib.classList.add('selected','label-focus');lib.style.setProperty('--label-focus-color',color)}
  __dmImports["00-core"].root.querySelectorAll('.attached-tag').forEach(tag=>{
   if(tag.dataset.attached!==__dmImports["06-core-state"].selected.id)return;
   tag.classList.add('label-match-tag');
   tag.style.setProperty('--label-focus-color',color);
   const tile=tag.closest('[data-event]');
   if(tile){tile.classList.add('label-match');tile.style.setProperty('--label-focus-color',color)}
  });
  return;
 }
 let node=null;
 if(__dmImports["06-core-state"].selected.type==='event')node=__dmImports["00-core"].root.querySelector(`[data-event="${__dmImports["06-core-state"].selected.id}"]`);
 if(__dmImports["06-core-state"].selected.type==='cat')node=__dmImports["00-core"].root.querySelector(`[data-edit="cat"][data-id="${__dmImports["06-core-state"].selected.id}"]`);
 if(__dmImports["06-core-state"].selected.type==='track'){
  __dmImports["00-core"].root.querySelectorAll(`[data-track-drag="${__dmImports["06-core-state"].selected.id}"]`).forEach(n=>n.classList.add('selected'));
  return;
 }
 if(node)node.classList.add('selected');
 (0,__dmImports["20-motion-camera"].graphNavigatorSync)();
}
function pick(type,id,keepEvents=false,navigatorId=undefined){
 const view=__dmImports["06-core-state"],store=__dmImports["10-validation-storage"],camera=__dmImports["20-motion-camera"];
 if(!keepEvents)store.boardSelection=type==='event'?[id]:[];
 const primary=navigatorId===undefined&&!camera.isGraphMode()&&type==='event'?id:navigatorId;
 if(primary)camera.navigatorSelectRoot(primary);
 view.selected=type?{type,id}:null;
 styleSelected();camera.graphSyncChoice();
}
function selectBoardEvent(id,toggle=false){
 const store=__dmImports["10-validation-storage"],events=__dmImports["06-core-state"].state.events;
 if(!events[id])return;
 store.boardSelection=toggle?dmToggleSelectedId(store.boardSelection.filter(item=>!!events[item]),id):[id];
 const last=store.boardSelection.at(-1);
 pick(last?'event':null,last,true,last||id);
}
function clearMenu(){const root=__dmImports["00-core"].root;root.querySelectorAll('[data-grid-chapter-menu][aria-expanded="true"]').forEach(n=>n.setAttribute('aria-expanded','false'));root.querySelectorAll('.context-menu').forEach(n=>n.remove());__dmImports["06-core-state"].context=null}
function mountContextMenu(e,context,markup){
 const menu=document.createElement('div');menu.className='context-menu';menu.innerHTML=markup;
 __dmImports["06-core-state"].context=context;
 const host=context.type==='note'?e.target?.closest('.notes-widget.is-modal'):null;
 (host||__dmImports["00-core"].root).appendChild(menu);dmPlaceContextMenu(menu,e.clientX,e.clientY);return menu;
}
const BOARD_EDIT_LABEL='Edytuj',BOARD_DELETE_LABEL='Usuń';
function boardMenuButton(action,label,{danger=false,disabled=false,icon=''}={}){
 const text=__dmImports["00-core"].esc(label);
 return '<button type="button" data-menu="'+action+'"'+(danger?' class="danger"':'')+(disabled?' disabled':'')+'>'+icon+text+'</button>';
}
function boardMenuMarkup(type,id,extra){
 const button=boardMenuButton,edit=button('edit',BOARD_EDIT_LABEL);
 const remove=label=>DM_MENU_SEPARATOR+button('delete',label,{danger:true});
 const threadActions=()=>button('add-left',' Dodaj wątek po lewej',{icon:dmActionIcon('plus')})+button('add-right',' Dodaj wątek po prawej',{icon:dmActionIcon('plus')});
 const create=()=>button('create','Dodaj kafelek tutaj');
 switch(type){
  case 'graph-chapter':return button('edit','Zmień nazwę')+remove('Usuń rozdział');
  case 'note':return button('edit','Edytuj nazwę')+remove('Usuń sekcję');
  case 'gap':return create()+button('split','Podziel rozdział w tym miejscu')+DM_MENU_SEPARATOR+threadActions();
  case 'slot':{
   const row=__dmImports["10-validation-storage"].getCh(extra.ch)?.rows.find(item=>item.id===extra.row);
   return (row?.cells?.[extra.track]?.length?'':create())+button('split-above','Podziel rozdział przed tym miejscem')+DM_MENU_SEPARATOR+threadActions();
  }
  case 'track':return threadActions()+DM_MENU_SEPARATOR+edit+remove(BOARD_DELETE_LABEL);
  case 'chapter':{
   const root=__dmImports["00-core"].root,gap=__dmImports["10-validation-storage"].getCh(id)?.migrationGap;
   const node=root.querySelector('.migration-gap-empty[data-chapter="'+CSS.escape(id)+'"]');
   const gapActions=gap?button('promote-gap','Utwórz rozdział')+(node?button('expand-gap',node.classList.contains('dm-gap-expanded')?'Zwiń przestrzeń':'Rozwiń przestrzeń'):''):'';
   return gapActions+button('chapter-description','Edytuj opis')+button('gap-before','Dodaj przestrzeń powyżej')+button('gap-after','Dodaj przestrzeń poniżej')+button('chapter-up','Przesuń rozdział w górę')+button('chapter-down','Przesuń rozdział w dół')+button('merge-prev','Scal z górnym')+button('merge-next','Scal z dolnym')+button('edit','Edytuj nazwę')+remove(BOARD_DELETE_LABEL);
  }
  case 'event':{
   const camera=__dmImports["20-motion-camera"],ids=placementSelectedIds();
   let commands=edit;
   if(camera.isGraphMode()){
    const chain=camera.graphSequenceMembers(id),at=chain.indexOf(id);
    commands+=button('sequence-above','Dodaj nad'+(chain.length>1?'':' (w sekwencji)'))+button('sequence-below','Dodaj pod'+(chain.length>1?'':' (w sekwencji)'));
    if(chain.length>1)commands+=button('sequence-up','Przesuń w górę',{disabled:at===0})+button('sequence-down','Przesuń w dół',{disabled:at===chain.length-1});
   }
   const enabled=placementViewActive(),current=__dmImports["06-core-state"].state.events[id]?.placementStatus||'gray';
   commands+=DM_MENU_SEPARATOR+`<h2 class="toolbar-menu-heading placement-menu-heading${enabled?'':' is-disabled'}">Dodaj kolor</h2>`+placementToolOptions.map(([status,label])=>`<button type="button" class="placement-menu-option" data-menu="placement-${status}" role="menuitemradio" aria-checked="${current===status}" ${enabled?'':'disabled'}><span class="placement-swatch" data-placement-status="${status}"></span><span>${label}</span><span class="placement-menu-check">${current===status?'✓':''}</span></button>`).join('');
   return commands+remove(ids.length>1?'Usuń zaznaczone kafelki ('+ids.length+')':'Usuń kafelek');
  }
  case 'attached':return edit+button('show-wiki','Pokaż w encyklopedii')+button('detach','Odepnij etykietę')+remove(BOARD_DELETE_LABEL);
  case 'label':return edit+button('show-wiki','Pokaż w encyklopedii')+remove(BOARD_DELETE_LABEL);
  default:return edit+remove(BOARD_DELETE_LABEL);
 }
}
function openMenu(e,type,id,extra){
 clearMenu();
 const camera=__dmImports["20-motion-camera"],store=__dmImports["10-validation-storage"];
 if(type==='graph-chapter')camera.graphSelectChapter(id);
 else if(type==='event'){
  if(store.boardSelection.includes(id))pick(type,id,true);
  else selectBoardEvent(id);
 }else if(type!=='note')pick(type,id);
 const menu=mountContextMenu(e,{type,id,extra,focus:boardFocusSelector(e.target)},boardMenuMarkup(type,id,extra));
 return menu;
}
// Zachowaj dostępność przycisków + po wyjściu z edytora klawiaturą.
// Render() usuwa stary element, więc fokus trzeba przypiąć do nowego
// przycisku o tym samym znaczeniu, bez wykonywania żadnej akcji automatycznie.
function chapterPlusFocusSelector(target){
 const button=target?.closest?.('.grid-rail-add[data-split-here],[data-action="graph-insert-chapter"],[data-action="graph-rail-create"]');
 if(!button)return null;
 if(button.hasAttribute('data-split-here')){
  return `[data-split-here][data-id="${CSS.escape(button.dataset.id)}"][data-at="${Number(button.dataset.at)}"]`;
 }
 if(button.dataset.action==='graph-insert-chapter'){
  return `[data-action="graph-insert-chapter"][data-chapter-after="${Number(button.dataset.chapterAfter)}"][data-chapter-side="${button.dataset.chapterSide||'end'}"]`;
 }
 return '[data-action="graph-rail-create"]';
}
function boardFocusSelector(node=document.activeElement){
 const root=__dmImports["00-core"].root;
 if(!node||!root.contains(node)||node.matches('.edit-input,[contenteditable="true"],[contenteditable="plaintext-only"]'))return null;
 const plus=chapterPlusFocusSelector(node);if(plus)return plus;
 const attributes=['data-event','data-graph-nav-go','data-graph-chapter-header','data-grid-chapter-menu','data-collapse','data-panel-header','data-action','data-ui-setting','data-settings-notification','data-edit','data-select'];
 const element=node.closest(attributes.map(name=>'['+name+']').join(','));
 if(!element)return node.matches('.search-input,.thread-filter-input,.data-dock-search')?'.'+node.classList[0]:null;
 const attr=attributes.find(name=>element.hasAttribute(name));
 let selector=element.localName+'['+attr+'="'+CSS.escape(element.getAttribute(attr))+'"]';
 for(const key of ['data-id','data-select-id']){
  if(element.hasAttribute(key))selector+='['+key+'="'+CSS.escape(element.getAttribute(key))+'"]';
 }
 if(element.closest('.dm-settings-overlay'))selector='.dm-settings-overlay '+selector;
 return selector;
}
function restoreBoardFocus(selector,retry=false){
 if(!selector)return;
 const root=__dmImports["00-core"].root;
 const restore=()=>{
  const active=document.activeElement;
  if(active&&active!==document.body&&active!==root&&active.isConnected)return;
  const target=[...root.querySelectorAll(selector)].find(node=>!node.disabled&&node.getClientRects().length&&!node.closest('[hidden],[inert]'));
  target?.focus({preventScroll:true});
 };
 restore();
 if(retry)requestAnimationFrame(restore);
}
function keepChapterPlusFocus(selector){restoreBoardFocus(selector,true);}
function editStart(type,id,source=null){
 // Pusta kolumna ma pionowy podpis: edytujemy sam napis, bez podmieniania go
 // na poziome pole input, które przestawiało tekst i zmieniało jego rozmiar.
 const emptyTrackName=type==='track'?(source?.classList?.contains('empty-lane-name')&&source.dataset.id===id?source:__dmImports["00-core"].root.querySelector(`.empty-lane-name[data-id="${id}"]`)):null;
 if(emptyTrackName){
  clearMenu();
  if(emptyTrackName.isContentEditable)return;
  const track=(0,__dmImports["10-validation-storage"].getTrack)(id);
  if(!track)return;
  const editEpoch=++__dmImports["06-core-state"].inlineEditEpoch,editedState=__dmImports["06-core-state"].state;
  const before=track.name||'';
  let done=false;
  emptyTrackName.dataset.jsonDraft=before;
  emptyTrackName.contentEditable='plaintext-only';
  function finish(cancel=false){
   if(done||editEpoch!==__dmImports["06-core-state"].inlineEditEpoch||__dmImports["06-core-state"].state!==editedState)return;
   done=true;
   const value=cancel?before:(emptyTrackName.innerText||'').replace(/\s+/g,' ').trim();
   if(value.length>__dmImports["00-core"].PROJECT_TEXT_LIMITS.name){
    done=false;(0,__dmImports["10-validation-storage"].toast)('Nazwa wątku przekracza limit '+__dmImports["00-core"].PROJECT_TEXT_LIMITS.name+' znaków.');emptyTrackName.focus({preventScroll:true});return;
   }
   track.name=value||before||'Nowy wątek';
   render();
  }
  emptyTrackName.addEventListener('blur',event=>{
   const focusTarget=chapterPlusFocusSelector(event.relatedTarget);
   finish();keepChapterPlusFocus(focusTarget);
  },{once:true});
  emptyTrackName.addEventListener('keydown',event=>{
   if(event.key==='Escape'){event.preventDefault();event.stopPropagation();finish(true)}
   else if(event.key==='Enter'){event.preventDefault();event.stopPropagation();finish()}
  });
  emptyTrackName.focus({preventScroll:true});
  const selection=window.getSelection();
  if(selection){const range=document.createRange();range.selectNodeContents(emptyTrackName);range.collapse(false);selection.removeAllRanges();selection.addRange(range)}
  return;
 }
 clearMenu();const el=source?.matches?.(`[data-edit="${type}"][data-id="${id}"]`)?source:__dmImports["00-core"].root.querySelector(`[data-edit="${type}"][data-id="${id}"]`);
 if(!el||el.querySelector('input,textarea'))return;
 const obj=type==='project'?__dmImports["06-core-state"].state:type==='event'?__dmImports["06-core-state"].state.events[id]:type==='track'?(0,__dmImports["10-validation-storage"].getTrack)(id):type==='chapter'?(0,__dmImports["10-validation-storage"].getCh)(id):type==='cat'?(0,__dmImports["10-validation-storage"].getCat)(id):(0,__dmImports["10-validation-storage"].getLabel)(id);
 if(!obj)return;
 const editEpoch=++__dmImports["06-core-state"].inlineEditEpoch,editedState=__dmImports["06-core-state"].state;
 const key=type==='project'?'projectName':type==='event'?'text':'name',before=obj[key]||'';
 // Podczas edycji pastylka dopasowuje szerokość do pisanego tekstu.
 // Wcześniej zamrożona szerokość ucinała długie nazwy (np. "długie imię"
 // było widoczne tylko jako "mię"). Wysokość etykiet i odstępy pozostają stałe.
 const pill=(type==='label'?el.closest('.tag-pill'):type==='cat'?el.closest('.category-pill'):null);
 const input=document.createElement(type==='event'?'textarea':'input');
 input.className='edit-input'+(type==='event'?' edit-textarea':'');input.value=before;input.dataset.jsonDraft=before;input.spellcheck=true;
 input.maxLength=type==='event'?__dmImports["00-core"].PROJECT_TEXT_LIMITS.longText:type==='project'?__dmImports["00-core"].PROJECT_TEXT_LIMITS.projectName:__dmImports["00-core"].PROJECT_TEXT_LIMITS.name;
 if(!before&&type==='label')input.placeholder='Nazwa etykiety';
 if(!before&&type==='cat')input.placeholder='Nazwa sekcji';
 if(type==='project')input.placeholder='Nazwa projektu';
 if(type==='chapter')input.placeholder='Nazwa rozdziału';
 const initialGridEditAnchor=type==='event'?__dmImports['20-motion-camera'].gridCurrentAnchor('e:'+id):null;
 if(initialGridEditAnchor)input.style.height=Math.max(dmCssLength('--dm-grid-editor-min-height'),el.getBoundingClientRect().height/(el.currentCSSZoom||1))+'px';
 el.replaceChildren(input);
 // Edycja kafelka ma od razu zajmowac tyle miejsca co tekst: bez wlasnego scrollbara.
 if(type==='event'){
  if((0,__dmImports["20-motion-camera"].isGraphMode)())(0,__dmImports["20-motion-camera"].graphPinEditingTile)(id);
  let editorMeasuredHeight=null,editorLayoutFrame=0;
  const gridEditing=!(0,__dmImports["20-motion-camera"].isGraphMode)();
  const growEditor=()=>{
   if(!input.isConnected)return false;
   // Zmniejszenie wysokości przed pomiarem jest wymagane także przy kasowaniu.
   const previousHeight=input.style.height,oldHeight=input.getBoundingClientRect().height/(input.currentCSSZoom||1);
   input.style.height='0px';
   const height=Math.max(dmCssLength('--dm-grid-editor-min-height'),input.scrollHeight+dmCssLength('--dm-unit'));
   input.style.height=previousHeight;
   const changed=editorMeasuredHeight===null||Math.abs(height-editorMeasuredHeight)>.5;
   if(gridEditing&&Math.abs(height-oldHeight)>1){
    const anchor=editorMeasuredHeight===null?initialGridEditAnchor:__dmImports['20-motion-camera'].gridCurrentAnchor('e:'+id),motion=__dmImports['20-motion-camera'];
    const snapshot=motion.structureMotionBegin(false,true);
    input.style.height=height+'px';
    const root=__dmImports['00-core'].root;
    __dmImports['20-motion-camera'].applyGridCamera(anchor,root.querySelector('.upper-scroll'),root.querySelector('.h-rail'));
    __dmImports['40-graph-layout'].syncGridRailPositions();motion.structureMotionFinish(snapshot,anchor?.key);
   }else input.style.height=height+'px';
   editorMeasuredHeight=height;
   return changed;
  };
  input.addEventListener('input',()=>{
   if(editEpoch!==__dmImports["06-core-state"].inlineEditEpoch||__dmImports["06-core-state"].state!==editedState)return;
   if((0,__dmImports["20-motion-camera"].isGraphMode)())(0,__dmImports["20-motion-camera"].graphPinEditingTile)(id);
   const heightChanged=growEditor();
   // Dopóki wysokość się nie zmienia, nie ma potrzeby ponownego
   // uruchamiania solvera, geometrii SVG ani animacji przy KAŻDEJ literze.
   // Zmiany wysokości łączymy w maksymalnie jedną operację na klatkę.
   if((0,__dmImports["20-motion-camera"].isGraphMode)()&&heightChanged&&!editorLayoutFrame){
    editorLayoutFrame=requestAnimationFrame(()=>{
     editorLayoutFrame=0;
     if(editEpoch===__dmImports["06-core-state"].inlineEditEpoch&&__dmImports["06-core-state"].state===editedState&&input.isConnected&&(0,__dmImports["20-motion-camera"].isGraphMode)())(0,__dmImports["40-graph-layout"].graphLayoutAll)();
    });
   }
  });
  input.addEventListener('blur',()=>{
   if(editorLayoutFrame){cancelAnimationFrame(editorLayoutFrame);editorLayoutFrame=0}
  },{once:true});
  requestAnimationFrame(()=>{
   // Szybki klik poza nowym kafelkiem może zamknąć edytor przed
   // pierwszą klatką. Nie wolno wtedy ponownie zakotwiczać już
   // zamkniętego edytora - to wywoływało skok po pojedynczym kliknięciu.
   if(editEpoch!==__dmImports["06-core-state"].inlineEditEpoch||__dmImports["06-core-state"].state!==editedState||!input.isConnected||document.activeElement!==input)return;
   if((0,__dmImports["20-motion-camera"].isGraphMode)()&&!__dmImports["20-motion-camera"].boardCamera.anchor)(0,__dmImports["20-motion-camera"].graphPinEditingTile)(id);
   growEditor();
   if((0,__dmImports["20-motion-camera"].isGraphMode)()){
    (0,__dmImports["40-graph-layout"].graphLayoutAll)();
    // Nowy kafelek ma już ostateczny top po stworzeniu DOM: od tego momentu
    // pisanie kotwiczy rzeczywistą ekranową pozycję, nie wirtualny punkt kliknięcia.
    const node=[...__dmImports["00-core"].root.querySelectorAll('.graph-node')].find(n=>n.dataset.graphEvent===id);
    if(node&&__dmImports["20-motion-camera"].boardCamera.editPin?.id===id)__dmImports["20-motion-camera"].boardCamera.editPin.clientY=node.getBoundingClientRect().top;
    if(__dmImports["20-motion-camera"].boardCamera.anchor?.id===id)__dmImports["20-motion-camera"].boardCamera.anchor=null;
   }
  });
 }
 if(pill){
  const originalWidth=pill.getBoundingClientRect().width;
  // Miernik dziedziczy parametry pisma z inputu, więc szerokość jest precyzyjna.
  const ruler=document.createElement('span');
  const font=getComputedStyle(input);
  ruler.style.cssText='position:fixed;left:calc(-1 * var(--dm-measurement-offscreen-distance));top:calc(-1 * var(--dm-measurement-offscreen-distance));visibility:hidden;white-space:pre;pointer-events:none;';
  ruler.style.font=font.font;
  ruler.style.letterSpacing=font.letterSpacing;
  __dmImports["00-core"].root.appendChild(ruler);
  const sizeEditor=()=>{
   if(!pill.isConnected)return;
   ruler.textContent=input.value||input.placeholder||' ';
   const labelWidth=Math.ceil(ruler.getBoundingClientRect().width);
   // Własny box model i zmierzony przycisk zamiast odrębnych rezerw px.
   const title=type==='cat'?pill.querySelector('.category-title'):null;
   const action=type==='cat'?pill.querySelector('.cat-add'):null;
   const chrome=el=>{if(!el)return 0;const s=getComputedStyle(el);return ['paddingLeft','paddingRight','borderLeftWidth','borderRightWidth'].reduce((sum,key)=>sum+(parseFloat(s[key])||0),0)};
   const extra=chrome(pill)+chrome(title)+chrome(input)+(action?.getBoundingClientRect().width||0);
   const zone=pill.closest('.tag-zone'),available=zone?.clientWidth||originalWidth;
   const max=type==='cat'?available:Math.min(available,dmCssLength('--dm-dock-label-max-width'));
   const target=Math.min(max,Math.max(parseFloat(font.fontSize)||labelWidth,labelWidth)+extra);
   pill.style.width=target+'px';pill.style.minWidth=target+'px';pill.style.maxWidth=target+'px';
   input.style.minWidth='0';input.style.maxWidth='100%';
  };
  input.addEventListener('input',sizeEditor);
  // Rozpoczęcie edycji nie powoduje skoku do szerokości domyślnego inputu.
  pill.style.width=originalWidth+'px';pill.style.minWidth=originalWidth+'px';pill.style.maxWidth=originalWidth+'px';
  requestAnimationFrame(sizeEditor);
  input.addEventListener('blur',()=>ruler.remove(),{once:true});
 }
 let done=false;
 function finish(cancel=false){
  if(done||editEpoch!==__dmImports["06-core-state"].inlineEditEpoch||__dmImports["06-core-state"].state!==editedState)return;
  done=true;
  let v=cancel?before:input.value.trim();
  const maximum=type==='event'?__dmImports["00-core"].PROJECT_TEXT_LIMITS.longText:type==='project'?__dmImports["00-core"].PROJECT_TEXT_LIMITS.projectName:__dmImports["00-core"].PROJECT_TEXT_LIMITS.name;
  if(v.length>maximum){
   done=false;(0,__dmImports["10-validation-storage"].toast)('Tekst przekracza limit '+maximum+' znaków. Skróć go przed zapisem.');input.focus({preventScroll:true});return;
  }
  if((type==='label'||type==='cat')&&!before.trim()&&!v){
   if(type==='label'){for(const c of __dmImports["06-core-state"].state.categories)c.labels=c.labels.filter(l=>l.id!==id)}
   else __dmImports["06-core-state"].state.categories=__dmImports["06-core-state"].state.categories.filter(c=>c.id!==id);
   if(__dmImports["06-core-state"].selected?.id===id)__dmImports["06-core-state"].selected=null;
   render();return;
  }
  if(type==='project'&&!v)v=before||'Nowy projekt';
  if(type==='chapter'&&v.startsWith('Rozdział'))v=v.replace(/^Rozdział\s*\d+\s*:?\s*/i,'');
  // Nazwa rozdziału może być celowo pusta; nie przywracamy poprzedniego tekstu.
  obj[key]=type==='chapter'?v:(v||before||(type==='event'?'Nowe wydarzenie':type==='track'?'Nowy wątek':''));
  if(type==='event'){
   const graphEditing=(0,__dmImports["20-motion-camera"].isGraphMode)(),board=graphEditing?__dmImports["00-core"].root.querySelector('.graph-board'):null;
   const previous=board?(0,__dmImports["20-motion-camera"].graphCaptureReflow)(board):null;
   // Koniec edycji to koniec kotwiczenia kafelka. Dawniej pin był
   // odnawiany przy blur, a zwalniany dopiero PO kolejnym przeliczeniu.
   // Pojedynczy klik w pustą przestrzeń mógł wtedy wymusić scrollTop lub
   // dołożyć margines nad rozdziałem 1 - wyglądało to jak skok kamery.
   if(graphEditing){(0,__dmImports["20-motion-camera"].graphReleaseEditPin)(id);(0,__dmImports["20-motion-camera"].graphCompactCameraTopBuffer)()}
   // blur między mousedown a click/dblclick NIE MOŻE usunąć
   // elementu docelowego. Zapisujemy tekst w miejscu, bez renderowania
   // całej planszy. Dotyczy obu modeli chronologii.
   if(el.isConnected)el.textContent=obj[key];
   (0,__dmImports["10-validation-storage"].save)('typing:event:'+id);
   if(graphEditing)requestAnimationFrame(()=>{
    if(editEpoch!==__dmImports["06-core-state"].inlineEditEpoch||__dmImports["06-core-state"].state!==editedState||board!==__dmImports["00-core"].root.querySelector('.graph-board'))return;
    (0,__dmImports["20-motion-camera"].graphCompactCameraTopBuffer)();
    (0,__dmImports["40-graph-layout"].graphLayoutAll)();
    // Ewentualna zmiana wysokości po usunięciu textarea animuje otoczenie,
    // ale nie uruchamia ponownie korekty przewinięcia kamery.
    const currentBoard=__dmImports["00-core"].root.querySelector('.graph-board');
    if(previous&&currentBoard){
     const changed=[...currentBoard.querySelectorAll('.graph-node[data-graph-event]')].some(node=>{
      const old=previous.nodes.get(node.dataset.graphEvent);
      return old&&(dmMotionChanged(node.offsetLeft-old.layoutLeft,node.offsetTop-old.layoutTop,node.offsetHeight-old.layoutHeight));
     });
     if(changed)(0,__dmImports["20-motion-camera"].graphAnimateEditingReflow)(currentBoard,previous,id);
    }
    (0,__dmImports["20-motion-camera"].graphNavigatorSync)();
   });
   else{(0,__dmImports["40-graph-layout"].scheduleGridRailPositions)();(0,__dmImports["20-motion-camera"].graphNavigatorSync)()}
   return;
  }
  render();
 }
 input.addEventListener('blur',event=>{
  const focusTarget=type==='event'?null:chapterPlusFocusSelector(event.relatedTarget);
  finish();
  if(focusTarget)keepChapterPlusFocus(focusTarget);
 });
 input.addEventListener('keydown',e=>{
  if(e.key!=='Escape'&&(e.key!=='Enter'||type==='event'&&!e.ctrlKey))return;
  const focus=boardFocusSelector(el.closest('.tile[data-event]')||el);
  e.stopPropagation();e.preventDefault();finish(e.key==='Escape');
  restoreBoardFocus(focus,true);
 });
 // W obu widokach fokus edytora nie powinien samoczynnie przewijać
 // planszy w trakcie sekwencji dwóch kliknięć.
 if(type==='event')input.focus({preventScroll:true});
 else input.focus();
 input.select();
}
function locateEvent(id){for(const c of __dmImports["06-core-state"].state.chapters)for(const r of c.rows)for(const t of __dmImports["06-core-state"].state.tracks){let a=dmReadCell(r,t.id),idx=a.indexOf(id);if(idx!==-1)return {c,r,t,idx}}return null}
function compactEmpty(c){if(c.rows.length>1)c.rows=c.rows.filter(r=>Object.values(r.cells).some(ids=>ids?.length));if(!c.rows.length)c.rows=[(0,__dmImports["00-core"].row)()]}
// Gdy sąsiedni wątek ma dużo wyższy kafelek, wspólny wiersz SIATKI
// zostawia dużą wolną przestrzeń nad/pod naszym kafelkiem. Dotąd taka
// przestrzeń była bezwarunkowo blokowana jako "zajęta komórka".
// Rozpoznajemy wyłącznie rzeczywiście wolny obszar POZA kafelkami,
// wstawiając oddzielny wiersz (nigdy drugie wydarzenie w tej samej komórce).
function gridInsertFromOccupiedWhitespace(e){
 if((0,__dmImports["20-motion-camera"].isGraphMode)()||__dmImports["10-validation-storage"].compactView||__dmImports["06-core-state"].state.orientation!=='vertical')return null;
 if(e.target.closest?.('.tile[data-event]'))return null;
 const slot=e.target.closest?.('.chapter-middle .board-shift:not(.compact-board) > .moment > .cell.is-occupied[data-slot]');
 if(!slot)return null;
 const chapter=(0,__dmImports["10-validation-storage"].getCh)(slot.dataset.ch),track=(0,__dmImports["10-validation-storage"].getTrack)(slot.dataset.track);
 if(!chapter||!track)return null;
 const rowIndex=chapter.rows.findIndex(r=>r.id===slot.dataset.row);
 if(rowIndex<0)return null;
 const tiles=[...slot.querySelectorAll('.tile[data-event]')];
 if(!tiles.length)return null;
 const top=Math.min(...tiles.map(tile=>tile.getBoundingClientRect().top));
 const bottom=Math.max(...tiles.map(tile=>tile.getBoundingClientRect().bottom));
 const y=e.clientY;
 // Bezpieczna strefa przy krawędziach kafelka: nie traktujemy jej jak przerwy.
 const margin=5;
 const at=y<=top-margin?rowIndex:y>=bottom+margin?rowIndex+1:null;
 return at===null?null:{chapter:chapter.id,track:track.id,at,slot};
}
function finishEventInsertion(id,{edit=true,gridAnchor=null,gridChapter=null,focus=true}={}){
 const view=__dmImports["06-core-state"],camera=__dmImports["20-motion-camera"];
 const loc=locateEvent(id);
 if(!loc)return id;
 view.state.selected=loc.c.id;
 if(!edit)camera.navigatorRevealLocation(loc);
 selectBoardEvent(id);
 render({gridAnchor,gridChapter});
 if(edit)editStart('event',id);
 else{
  if(focus)__dmImports["00-core"].root.querySelector('.tile[data-event="'+CSS.escape(id)+'"]')?.focus({preventScroll:true});
  if(!gridAnchor)camera.navigatorMoveCamera(id,true);
 }
 return id;
}
function addEvent(chId,rowOrIndex,trackId,asGap=false,placeIndex=null){
 const view=__dmImports["06-core-state"],store=__dmImports["10-validation-storage"],core=__dmImports["00-core"];
 const c=store.getCh(chId),t=store.getTrack(trackId);
 if(!c||!t)return;
 const point=gridGesturePoint||gridDestinationPoint(chId,rowOrIndex,trackId,asGap);
 let row=asGap?null:c.rows.find(item=>item.id===rowOrIndex);
 if(!asGap&&!row)return;
 if(row&&(row.cells[t.id]||[]).length){store.toast('To miejsce jest zajęte - wybierz przerwę między kafelkami');return;}
 if(!boardCanInsertEvent(asGap?c:null))return;
 if(asGap){row=core.row();c.rows.splice(Math.max(0,Math.min(rowOrIndex,c.rows.length)),0,row);}
 const id=core.uid(),items=store.cell(row,t.id);
 view.state.events[id]={text:'Nowe wydarzenie',labels:[]};
 items.splice(placeIndex==null?items.length:placeIndex,0,id);
 return finishEventInsertion(id,{gridAnchor:gridActionAnchor('e:'+id,point),gridChapter:c.id});
}
function boardCanInsertEvent(chapter=null){
 const {state}=__dmImports["06-core-state"],{PROJECT_LIMITS}=__dmImports["00-core"],{toast}=__dmImports["10-validation-storage"];
 if(Object.keys(state.events).length>=PROJECT_LIMITS.events){toast('Osiągnięto limit wydarzeń.');return false;}
 if(chapter&&state.chapters.reduce((sum,c)=>sum+c.rows.length,0)>=PROJECT_LIMITS.rows){toast('Osiągnięto limit wierszy.');return false;}
 return true;
}

function addTrack(referenceId=null,side='right'){
 if((0,__dmImports["20-motion-camera"].isGraphMode)()&&document.documentElement.dataset.graphColumnsCompact==='true'){
  document.documentElement.dataset.graphColumnsCompact='false';document.documentElement.dataset.columnMode='0';__dmImports["10-validation-storage"].saveViewPreferences();
 }
 const id=(0,__dmImports["00-core"].uid)(),where=__dmImports["06-core-state"].state.tracks.findIndex(t=>t.id===referenceId);
 const index=where<0?__dmImports["06-core-state"].state.tracks.length:where+(side==='right'?1:0);
 // Plus zostaje zastąpiony nowym wątkiem w tym samym punkcie ekranu.
 // Wstawianie z menu zachowuje pozycję wątku odniesienia, a nie końca planszy.
 const referenceSelector=where>=0?`.track-head[data-track-drag="${CSS.escape(referenceId)}"]`:'.track-new';
 const reference=__dmImports["00-core"].root.querySelector(referenceSelector),rect=reference?.getBoundingClientRect();
 const horizontalAnchor=rect?{selector:`.track-head[data-track-drag="${CSS.escape(where>=0?referenceId:id)}"]`,clientX:rect.left+rect.width/2}:null;
 __dmImports["06-core-state"].state.tracks.splice(index,0,{id,name:'Nowy wątek',color:__dmImports["00-core"].colors[__dmImports["06-core-state"].state.tracks.length%__dmImports["00-core"].colors.length]});
 if(__dmImports["10-validation-storage"].trackFilterActive){__dmImports["10-validation-storage"].trackFilterActive.add(id);__dmImports["10-validation-storage"].trackFilterDraft.add(id)}
 render({horizontalAnchor,gridAnchor:horizontalAnchor?gridActionAnchor("t:"+(where>=0?referenceId:id),{x:horizontalAnchor.clientX,y:rect.top+rect.height/2}):null});
 // Plus nie uruchamia edytora nazwy; menu zachowuje dotychczasową edycję.
 if(referenceId)editStart('track',id,__dmImports["00-core"].root.querySelector(`[data-edit="track"][data-id="${id}"].empty-lane-name`));
}
function addLabel(cat){const c=(0,__dmImports["10-validation-storage"].getCat)(cat);if(!c)return;const id=(0,__dmImports["00-core"].uid)();c.labels.push({id,name:''});render();editStart('label',id)}
function addCat(){const id=(0,__dmImports["00-core"].uid)();__dmImports["06-core-state"].state.categories.push({id,name:'',color:__dmImports["00-core"].colors[__dmImports["06-core-state"].state.categories.length%__dmImports["00-core"].colors.length],labels:[]});render();editStart('cat',id)}
// A batch deletion is one model mutation, one render, one undo entry.
function removeEvents(eventIds){
 const ids=[...new Set(eventIds)].filter(id=>!!__dmImports["06-core-state"].state.events[id]);if(!ids.length)return false;
 const removed=new Set(ids);
 if((0,__dmImports["20-motion-camera"].isGraphMode)()){
  const place=locateEvent(ids[0]),order=place?(0,__dmImports["20-motion-camera"].graphOrder)(place.t.id):[],at=order.indexOf(ids[0]);
  const anchor=order.slice(at+1).find(id=>!removed.has(id))||order.slice(0,Math.max(0,at)).reverse().find(id=>!removed.has(id));
  if(anchor)(0,__dmImports["20-motion-camera"].graphPinViewport)(anchor);(0,__dmImports["20-motion-camera"].graphQueueMotion)('delete',ids);
 }
 // Bridge only sequence neighbours; never invent other chronology relations.
 for(const id of ids){
  const prev=(0,__dmImports["20-motion-camera"].graphSequencePrevious)(id),next=(0,__dmImports["20-motion-camera"].graphSequenceNext)(id);
  __dmImports["06-core-state"].state.graphRelations=(0,__dmImports["20-motion-camera"].graphRelationList)().filter(r=>r.from!==id&&r.to!==id);
  if(prev&&next)__dmImports["06-core-state"].state.graphRelations.push({from:prev,to:next,type:'sequence'});
  if(__dmImports["06-core-state"].state.graphChapterAssignments)delete __dmImports["06-core-state"].state.graphChapterAssignments[id];
  if(__dmImports["06-core-state"].state.graphChapterGapPlacement)delete __dmImports["06-core-state"].state.graphChapterGapPlacement[id];
  delete __dmImports["06-core-state"].state.events[id];
 }
 if(__dmImports["06-core-state"].state.graphTrackOrders)for(const [track,order] of Object.entries(__dmImports["06-core-state"].state.graphTrackOrders))__dmImports["06-core-state"].state.graphTrackOrders[track]=order.filter(id=>!removed.has(id));
 for(const c of __dmImports["06-core-state"].state.chapters){for(const r of c.rows)for(const a of Object.values(r.cells))for(let i=a.length-1;i>=0;i--)if(removed.has(a[i]))a.splice(i,1);compactEmpty(c)}
 const store=__dmImports["10-validation-storage"],view=__dmImports["06-core-state"];
 store.boardSelection=store.boardSelection.filter(id=>!removed.has(id));
 const last=store.boardSelection.at(-1);
 view.selected=last?{type:'event',id:last}:null;
 render();return true;
}
function removeEvent(id){return removeEvents([id])}
function removeLabel(id){for(const c of __dmImports["06-core-state"].state.categories)c.labels=c.labels.filter(l=>l.id!==id);for(const e of Object.values(__dmImports["06-core-state"].state.events))e.labels=(e.labels||[]).filter(l=>l!==id);__dmImports["06-core-state"].selected=null;render()}
function removeCat(id){const c=(0,__dmImports["10-validation-storage"].getCat)(id);if(!c)return;if(!(0,__dmImports["00-core"].notificationConfirm)('deleteCategory','Usunąć sekcję „'+c.name+'” wraz z jej etykietami?'))return;const ls=new Set(c.labels.map(l=>l.id));for(const e of Object.values(__dmImports["06-core-state"].state.events))e.labels=(e.labels||[]).filter(l=>!ls.has(l));__dmImports["06-core-state"].state.categories=__dmImports["06-core-state"].state.categories.filter(x=>x.id!==id);__dmImports["06-core-state"].selected=null;render()}
function removeTrack(id){const t=(0,__dmImports["10-validation-storage"].getTrack)(id);if(!t)return;if(__dmImports["06-core-state"].state.tracks.length<=1){(0,__dmImports["10-validation-storage"].toast)('Musi pozostać przynajmniej jeden wątek');return}const n=__dmImports["06-core-state"].state.chapters.reduce((a,c)=>a+c.rows.reduce((x,r)=>x+(0,__dmImports["10-validation-storage"].cell)(r,id).length,0),0);if(n&&!(0,__dmImports["00-core"].notificationConfirm)('deleteTrack',`Usunąć wątek „${t.name}” oraz ${n} wydarzeń?`))return;for(const c of __dmImports["06-core-state"].state.chapters){for(const r of c.rows){for(const e of (0,__dmImports["10-validation-storage"].cell)(r,id)){if(__dmImports["06-core-state"].state.graphChapterAssignments)delete __dmImports["06-core-state"].state.graphChapterAssignments[e];if(__dmImports["06-core-state"].state.graphChapterGapPlacement)delete __dmImports["06-core-state"].state.graphChapterGapPlacement[e];delete __dmImports["06-core-state"].state.events[e]}delete r.cells[id]}compactEmpty(c)}__dmImports["06-core-state"].state.tracks=__dmImports["06-core-state"].state.tracks.filter(x=>x.id!==id);
 if(__dmImports["06-core-state"].state.graphTrackOrders)delete __dmImports["06-core-state"].state.graphTrackOrders[id];
 if(__dmImports["06-core-state"].state.graphRelations)__dmImports["06-core-state"].state.graphRelations=(0,__dmImports["20-motion-camera"].graphRelationList)().filter(r=>__dmImports["06-core-state"].state.events[r.from]&&__dmImports["06-core-state"].state.events[r.to]);
 __dmImports["06-core-state"].selected=null;render()}
function removeChapter(id){const i=__dmImports["06-core-state"].state.chapters.findIndex(c=>c.id===id);if(i<0)return;if(__dmImports["06-core-state"].state.chapters.length===1){(0,__dmImports["10-validation-storage"].toast)('Musi pozostać przynajmniej jeden rozdział');return}let c=__dmImports["06-core-state"].state.chapters[i];if(i<__dmImports["06-core-state"].state.chapters.length-1)__dmImports["06-core-state"].state.chapters[i+1].rows.unshift(...c.rows);else __dmImports["06-core-state"].state.chapters[i-1].rows.push(...c.rows);__dmImports["06-core-state"].state.chapters.splice(i,1);__dmImports["06-core-state"].state.checks=__dmImports["06-core-state"].state.checks.filter(x=>x!==id);__dmImports["06-core-state"].state.selected=__dmImports["06-core-state"].state.chapters[Math.min(i,__dmImports["06-core-state"].state.chapters.length-1)].id;__dmImports["06-core-state"].selected=null;render()}
function deleteSelected(){if(!__dmImports["06-core-state"].selected)return;const {type,id}=__dmImports["06-core-state"].selected;if(type==='event')removeEvents(placementSelectedIds());else if(type==='label')removeLabel(id);else if(type==='cat')removeCat(id);else if(type==='track')removeTrack(id);else if(type==='chapter')removeChapter(id)}
function splitChapter(id,at,point=gridGesturePoint){const state=__dmImports["06-core-state"].state,core=__dmImports["00-core"],i=state.chapters.findIndex(c=>c.id===id),c=state.chapters[i];if(!c)return;if(!point){const button=core.root.querySelector(`.grid-rail-add[data-id="${CSS.escape(id)}"][data-at="${at}"]`);point=__dmImports['20-motion-camera'].gridElementPoint(button,0)}const nextRows=c.rows.splice(at);const next={id:core.uid(),name:'',desc:'',rows:nextRows.length?nextRows:[core.row()]};if(!c.rows.length)c.rows=[core.row()];const gap={id:core.uid(),name:'Przestrzeń międzyrozdziałowa',desc:'',migrationGap:true,rows:[core.row()]};state.chapters.splice(i+1,0,gap,next);state.selected=next.id;render({gridAnchor:gridActionAnchor("c:"+next.id,point,0)})}

// Dwa zdarzenia click w jednym fizycznym dwukliku na +
// nie mogą dodać dwóch rozdziałów. Blokada obejmuje tylko ten sam
// punkt ekranu w krótkim odstępie; inne przyciski i klawiatura działają.
const creationGestureLast={chapter:{time:-Infinity,x:0,y:0},eventButton:{time:-Infinity,x:0,y:0}};
function creationGestureAllowed(e,kind){
 if(!e)return true;
 const pointer=e.type==='pointerdown'||e.detail>0;
 if(!pointer)return true; // aktywacja przez Enter/Space
 const now=performance.now(),last=creationGestureLast[kind];
 const x=e.clientX,y=e.clientY;
 if(now-last.time<__dmImports["00-core"].UI_INTERACTION.creationGestureWindowMs&&Math.abs(x-last.x)<__dmImports["00-core"].UI_INTERACTION.creationGestureTolerancePx&&Math.abs(y-last.y)<__dmImports["00-core"].UI_INTERACTION.creationGestureTolerancePx)return false;
 creationGestureLast[kind]={time:now,x,y};
 return true;
}
function activateChapterPlus(btn){
 if(!btn?.isConnected)return;
 if(btn.hasAttribute('data-split-here')){splitChapter(btn.dataset.id,Number(btn.dataset.at),{x:null,y:btn.getBoundingClientRect().top});return}
 if(!(0,__dmImports["20-motion-camera"].isGraphMode)())return;
 if(btn.dataset.action==='graph-rail-create')(0,__dmImports["20-motion-camera"].graphRailCreateChapter)();
 else if(btn.dataset.action==='graph-insert-chapter'){
  __dmImports["20-motion-camera"].graphChapterPreviewCooldownUntil=Date.now()+__dmImports["00-core"].UI_INTERACTION.chapterPreviewCooldownMs;
  (0,__dmImports["20-motion-camera"].graphChapterPreviewClear)();
  (0,__dmImports["20-motion-camera"].graphInsertChapter)(Number(btn.dataset.chapterAfter),btn.dataset.chapterSide||'end',btn.getBoundingClientRect().top);
 }
}

function mergeChapters(){const indices=__dmImports["06-core-state"].state.checks.map(id=>__dmImports["06-core-state"].state.chapters.findIndex(c=>c.id===id)).filter(i=>i>=0).sort((a,b)=>a-b);if(indices.length<2){(0,__dmImports["10-validation-storage"].toast)('Zaznacz co najmniej dwa rozdziały na ich liniach','hints');return}if(indices.some((v,i)=>i&&v!==indices[i-1]+1)){(0,__dmImports["10-validation-storage"].toast)('Można scalać tylko sąsiednie rozdziały');return}if(indices.some(i=>__dmImports['06-core-state'].state.chapters[i].migrationGap)){(0,__dmImports['10-validation-storage'].toast)('Przestrzeń międzyrozdziałowa nie jest rozdziałem. Przenieś wydarzenia lub utwórz z niej rozdział.');return}const a=__dmImports["06-core-state"].state.chapters[indices[0]];for(let j=1;j<indices.length;j++)a.rows.push(...__dmImports["06-core-state"].state.chapters[indices[j]].rows);__dmImports["06-core-state"].state.chapters.splice(indices[0]+1,indices.length-1);__dmImports["06-core-state"].state.selected=a.id;__dmImports["06-core-state"].state.checks=[];render();(0,__dmImports["10-validation-storage"].toast)('Scalono rozdziały, zachowując kolejność wydarzeń','operations')}
// DM_GRID_CHAPTER_REORDER_BEGIN
// Chapter order is independent of the positional interchapter spaces.
function gridReorderSections(sections,id,targetId,side,makeGap){
 const from=sections.findIndex(c=>c.id===id),target=sections.findIndex(c=>c.id===targetId);
 if(from<0||target<0||from===target)return null;
 const moving=sections[from];
 if(moving.migrationGap){
  // Explicit moves of a space are distinct from moves of chapters.
  const next=sections.slice(),boundary=target+(side==='after'?1:0),insert=boundary-(from<boundary?1:0);
  if(insert===from)return null;next.splice(from,1);next.splice(insert,0,moving);return next;
 }
 const chapters=sections.filter(c=>!c.migrationGap),old=chapters.findIndex(c=>c.id===id);
 const boundary=sections.slice(0,target+(side==='after'?1:0)).filter(c=>!c.migrationGap).length;
 const insert=boundary-(old<boundary?1:0);if(insert===old)return null;
 chapters.splice(old,1);chapters.splice(insert,0,moving);
 let i=0;const reordered=sections.map(c=>c.migrationGap?c:chapters[i++]);
 if(!sections.some(c=>c.migrationGap))return reordered;
 // Repair missing boundaries and duplicate generated empty spaces from older moves.
 // Never discard a space containing events, description, writing data or a custom name.
 const blank=c=>c.migrationGap&&!c.desc?.trim()&&!c.writing&&c.rows.every(r=>Object.values(r.cells).every(ids=>!ids.length))&&/^(?:Przestrzeń międzyrozdziałowa|Przestrzeń bez rozdziału|Przed pierwszym rozdziałem|Po ostatnim rozdziale|Między rozdziałami \d+ i \d+)$/.test(c.name||'');
 const result=[];
 for(const c of reordered){
  const prev=result.at(-1);
  if(prev?.migrationGap&&c.migrationGap){if(blank(c))continue;if(blank(prev))result.pop();}
  else if(prev&&!prev.migrationGap&&!c.migrationGap)result.push(makeGap());
  result.push(c);
 }
 return result;
}
function gridChapterNeighbor(sections,id,dir){const i=sections.findIndex(c=>c.id===id);if(i<0)return null;for(let j=i+dir;j>=0&&j<sections.length;j+=dir)if(sections[i].migrationGap||!sections[j].migrationGap)return sections[j].id;return null;}
// DM_GRID_CHAPTER_REORDER_END
function applyGridChapterReorder(id,target,side){
 const p=__dmImports['06-core-state'].state,core=__dmImports['00-core'];
 const next=gridReorderSections(p.chapters,id,target,side,()=>({id:core.uid(),name:'Przestrzeń międzyrozdziałowa',desc:'',migrationGap:true,rows:[core.row()]}));
 if(!next)return false;
 if(next.length>core.PROJECT_LIMITS.chapters*2+1){__dmImports['10-validation-storage'].toast('Osiągnięto limit sekcji.');return false;}
 p.chapters=next;const ids=new Set(next.map(c=>c.id));p.checks=p.checks.filter(id=>ids.has(id));p.selected=id;render({gridAnchor:gridGesturePoint?gridActionAnchor("c:"+id,gridGesturePoint,gridGesturePoint.fy??0):__dmImports['20-motion-camera'].gridCurrentAnchor("c:"+id)});return true;
}
function moveChapterDir(id,dir){const target=gridChapterNeighbor(__dmImports['06-core-state'].state.chapters,id,dir);if(target)applyGridChapterReorder(id,target,dir<0?'before':'after');}
function mergeChapterWithNeighbor(id,dir){const i=__dmImports["06-core-state"].state.chapters.findIndex(c=>c.id===id);if(i<0)return;const ni=i+dir;if(ni<0||ni>=__dmImports["06-core-state"].state.chapters.length){(0,__dmImports["10-validation-storage"].toast)(dir<0?'Brak górnego rozdziału do scalenia':'Brak dolnego rozdziału do scalenia','hints');return}if([i,ni].some(j=>__dmImports['06-core-state'].state.chapters[j].migrationGap)){(0,__dmImports['10-validation-storage'].toast)('Przestrzeń międzyrozdziałowa nie jest rozdziałem. Przenieś wydarzenia lub utwórz z niej rozdział.');return}if(dir<0){const top=__dmImports["06-core-state"].state.chapters[ni],cur=__dmImports["06-core-state"].state.chapters[i];top.rows.push(...cur.rows);__dmImports["06-core-state"].state.chapters.splice(i,1);__dmImports["06-core-state"].state.selected=top.id}else{const cur=__dmImports["06-core-state"].state.chapters[i],bottom=__dmImports["06-core-state"].state.chapters[ni];cur.rows.push(...bottom.rows);__dmImports["06-core-state"].state.chapters.splice(ni,1);__dmImports["06-core-state"].state.selected=cur.id}render();(0,__dmImports["10-validation-storage"].toast)('Scalono sąsiednie rozdziały','operations')}
function exportJSON(){
 if(dmTestSession)return false;
 (0,__dmImports["10-validation-storage"].tickActiveProjectTime)();
 const previous=__dmImports["06-core-state"].state.lastJsonExportAt,previousFingerprint=__dmImports["06-core-state"].state.jsonSavedFingerprint,previousDirty=__dmImports["06-core-state"].state.jsonBackupDirty,previousDirtySince=__dmImports["06-core-state"].state.jsonDirtySince;
 __dmImports["06-core-state"].state.lastJsonExportAt=new Date().toISOString();
 (0,__dmImports["09-storage-state"].markJsonBackupBaseline)();
 let url=null;
 try{
  const snapshot=(0,__dmImports["09-storage-state"].projectSnapshot)();
  const blob=new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'});
  url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='drabinka-'+(__dmImports["00-core"].activeProjectType==='graph'?'graf':'siatka')+'-projekt.json';a.click();
  dmReleaseDownloadUrl(url);
  // Eksport nie jest zmianą fabuły i nie trafia do historii Ctrl+Z.
  (0,__dmImports["10-validation-storage"].persistWorkspaceSnapshot)(snapshot,true);
  (0,__dmImports["10-validation-storage"].updateJsonExportDisplay)();(0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
  return true;
 }catch(err){
  __dmImports["06-core-state"].state.lastJsonExportAt=previous;
  if(previousFingerprint===undefined)delete __dmImports["06-core-state"].state.jsonSavedFingerprint;else __dmImports["06-core-state"].state.jsonSavedFingerprint=previousFingerprint;
  __dmImports["06-core-state"].state.jsonBackupDirty=previousDirty;
  if(previousDirtySince===undefined)delete __dmImports["06-core-state"].state.jsonDirtySince;else __dmImports["06-core-state"].state.jsonDirtySince=previousDirtySince;
  (0,__dmImports["09-storage-state"].updateJsonBackupWarning)();
  if(url)URL.revokeObjectURL(url);
  (0,__dmImports["10-validation-storage"].updateJsonExportDisplay)();
  (0,__dmImports["09-storage-state"].reportProjectFailure)('EXPORT_JSON',err);
  return false;
 }
}
function moveTile(id,target){
 if(moveWorkingMigration(id,target))return;
 const view=__dmImports["06-core-state"],store=__dmImports["10-validation-storage"],core=__dmImports["00-core"];
 const source=locateEvent(id),chapter=store.getCh(target.ch),track=store.getTrack(target.track);
 if(!source||!chapter||!track)return;
 let row=chapter.rows.find(item=>item.id===target.row);
 if(!target.gap&&!row)return;
 const sameCell=source.r===row&&source.t.id===track.id;
 const occupied=!!row?.cells[track.id]?.length;
 source.r.cells[source.t.id].splice(source.idx,1);
 if(target.gap||!sameCell&&(occupied||target.overTile)){
  // The target index is still in the original row list. Compact the
  // source only after inserting, when the target boundary is fixed.
  const at=target.gap?target.index:chapter.rows.indexOf(row)+(target.overTile&&target.before?0:1);
  row=core.row();
  chapter.rows.splice(Math.max(0,Math.min(at,chapter.rows.length)),0,row);
 }
 const items=store.cell(row,track.id);
 const index=target.at??items.length;
 items.splice(Math.max(0,Math.min(index-(sameCell&&source.idx<index?1:0),items.length)),0,id);
 compactEmpty(source.c);
 if(chapter!==source.c)compactEmpty(chapter);
 view.state.selected=chapter.id;
 pick('event',id);
 render({gridAnchor:gridActionAnchor('e:'+id)});
}
function emptyLaneDestination(e){
 // Detect the empty track by the pointer's coordinates too: the moment/gap
 // grid can sit above the visual lane and otherwise swallow HTML5 drop events.
 let lane=e.target.closest?.('[data-empty-track]');
 if(!lane){
  const middle=e.target.closest?.('.chapter-middle');
  if(middle){
   for(const candidate of middle.querySelectorAll('[data-empty-track]')){
    const rect=candidate.getBoundingClientRect();
    if(e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){lane=candidate;break}
   }
  }
 }
 if(!lane)return null;
 const track=lane.dataset.emptyTrack;
 const ch=lane.closest('[data-chapter]')?.dataset.chapter;
 const chapter=(0,__dmImports["10-validation-storage"].getCh)(ch),board=lane.closest('.board-shift');
 if(!chapter||!board||!(0,__dmImports["10-validation-storage"].getTrack)(track))return null;
 const moments=[...board.querySelectorAll(':scope > .moment')];
 // We intentionally use the horizontal timeline rows, not an arbitrary append.
 for(let i=0;i<moments.length;i++){
  const rect=moments[i].getBoundingClientRect();
  if(e.clientY<rect.top)return {ch,index:i,track,gap:true};
  if(e.clientY<=rect.bottom)return {ch,row:chapter.rows[i].id,track,gap:false};
 }
 return {ch,index:chapter.rows.length,track,gap:true};
}
// Puste kolumny mają tylko 46 px, ale upuszczony kafelek rozszerza je do 187 px.
// Podgląd pokazuje docelową szerokość i dokładny moment chronologii bez przebudowy siatki podczas przeciągania.
let previewLaneKey='';
function clearEmptyLanePreview(){
 const preview=__dmImports["00-core"].root.querySelector('.lane-drop-preview');if(preview)preview.remove();
 previewLaneKey='';
}
function showEmptyLanePreview(dest){
 if(!dest||!__dmImports["06-core-state"].drag||__dmImports["06-core-state"].drag.kind!=='event'){clearEmptyLanePreview();return}
 const source=__dmImports["06-core-state"].state.events[__dmImports["06-core-state"].drag.id],track=(0,__dmImports["10-validation-storage"].getTrack)(dest.track);
 const chapter=__dmImports["00-core"].root.querySelector(`.chapter[data-chapter="${dest.ch}"]`);
 const board=chapter?.querySelector('.board-shift');
 const lane=board?.querySelector(`.empty-lane[data-empty-track="${dest.track}"]`);
 if(!source||!track||!board||!lane){clearEmptyLanePreview();return}
 const row=dest.gap?board.querySelectorAll(':scope > .gaprow')[dest.index]:board.querySelectorAll(':scope > .moment')[(0,__dmImports["10-validation-storage"].getCh)(dest.ch)?.rows.findIndex(r=>r.id===dest.row)];
 if(!row){clearEmptyLanePreview();return}
 const boardRect=board.getBoundingClientRect(),scale=board.currentCSSZoom||1,laneRect=dmLayoutRect(lane.getBoundingClientRect(),boardRect,scale),rowRect=dmLayoutRect(row.getBoundingClientRect(),boardRect,scale);
 const inset=dmCssLength('--dm-lane-preview-inset');
 const top=rowRect.top+inset;
 const left=laneRect.left;
 const key=`${dest.ch}:${dest.track}:${dest.gap?'gap-'+dest.index:dest.row}`;
 let preview=__dmImports["00-core"].root.querySelector('.lane-drop-preview');
 if(!preview||preview.parentElement!==board||previewLaneKey!==key){
  clearEmptyLanePreview();preview=document.createElement('div');preview.className='lane-drop-preview'+(dest.gap?' is-gap':'');
  preview.setAttribute('aria-hidden','true');preview.style.setProperty('--preview-color',(0,__dmImports["09-storage-state"].safeProjectColor)(track.color));
  preview.innerHTML=`<div class="preview-text">${(0,__dmImports["00-core"].esc)(source.text)}</div>${(source.labels||[]).length?`<div class="preview-tags">${source.labels.map(id=>(0,__dmImports["10-validation-storage"].getTag)(id)?`<span>${(0,__dmImports["00-core"].esc)((0,__dmImports["10-validation-storage"].getTag)(id).name)}</span>`:'').join('')}</div>`:''}`;
  board.appendChild(preview);previewLaneKey=key;
 }
 preview.style.setProperty('--lane-preview-width',Math.max(dmCssLength('--dm-lane-preview-min-width'),Math.round(laneRect.width)-2*inset)+'px');
 preview.style.left=Math.round(left+inset)+'px';preview.style.top=Math.round(top)+'px';
}
// A collapsed interchapter space is a real drop target, not a chapter.
function gridEmptyGapDestination(e){
 if((0,__dmImports["20-motion-camera"].isGraphMode)())return null;
 const st=__dmImports["06-core-state"],drag=st.drag;if(drag?.kind!=='event')return null;
 const section=e.target.closest?.('.migration-gap-empty:not(.dm-gap-expanded)[data-chapter]');if(!section)return null;
 const chapter=(0,__dmImports["10-validation-storage"].getCh)(section.dataset.chapter),source=locateEvent(drag.id);if(!chapter?.migrationGap||!source)return null;
 // The narrow plus and compact/rotated layouts have no unambiguous column.
 // Preserve the source track there; over the full grid use the visible track.
 let track=source.t.id;
 if((0,st.gridRailActive)()&&!e.target.closest('.grid-empty-gap-plus')){
  const heads=[...__dmImports["00-core"].root.querySelectorAll('.upper-head .track-head[data-track-drag]')];
  const head=heads.find(n=>{const r=n.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right;});
  if(head)track=head.dataset.trackDrag;
 }
 return {ch:chapter.id,index:0,track,gap:true};
}
// The GRID adapter returns both the model destination and the visible target.
// Resolving a preview must not create cells in the project.
function gridEventDrop(e){
 const collapsed=gridEmptyGapDestination(e);
 if(collapsed)return {dest:collapsed,hit:e.target.closest('.migration-gap-empty')};
 const empty=emptyLaneDestination(e);
 if(empty)return {dest:empty,empty:true,hit:__dmImports["00-core"].root.querySelector(`.chapter[data-chapter="${empty.ch}"] .empty-lane[data-empty-track="${empty.track}"]`)};
 const gap=e.target.closest('[data-gap]');
 if(gap)return {dest:{ch:gap.dataset.ch,index:Number(gap.dataset.at),track:gap.dataset.track,gap:true},hit:gap};
 const slot=e.target.closest('[data-slot]');
 if(slot){
  const {ch,row,track}=slot.dataset,model=(0,__dmImports["10-validation-storage"].getCh)(ch)?.rows.find(r=>r.id===row);
  if(!model)return null;
  const tile=e.target.closest('[data-event]');let at=null,overTile=false,before=false;
  if(tile){const index=(model.cells[track]||[]).indexOf(tile.dataset.event),rect=tile.getBoundingClientRect();before=__dmImports["06-core-state"].state.orientation==='horizontal'?e.clientX<=rect.left+rect.width/2:e.clientY<=rect.top+rect.height/2;at=Math.max(0,index+(before?0:1));overTile=true;}
  return {dest:{ch,row,track,at,gap:false,overTile,before},hit:slot};
 }
 return gridDropFallback(e);
}

function toggleSearch(open){
 __dmImports["06-core-state"].searchOpen=!!open;
 const pane=__dmImports["00-core"].root.querySelector('.search-panel'),button=__dmImports["00-core"].root.querySelector('[data-action="search-toggle"]');
 if(pane)pane.hidden=!__dmImports["06-core-state"].searchOpen;
 if(button)button.setAttribute('aria-expanded',String(__dmImports["06-core-state"].searchOpen));
 if(__dmImports["06-core-state"].searchOpen){updateSearchResults();__dmImports["00-core"].root.querySelector('.search-input')?.focus()}
 else {__dmImports["00-core"].root.querySelector('.search-input')?.blur();updateSearchDimming()}
 (0,__dmImports["00-core"].clearTooltip)();
}
// Wyszukiwanie wieloetykietowe: wydarzenie pasuje do dowolnej z zaznaczonych etykiet.
// Tekst wpisany w trybie „Etykiety” filtruje jedynie przyciski etykiet, nie odznacza wyboru.
function matchingEvents(term){
 const q=(term||'').trim().toLocaleLowerCase('pl');
 if(__dmImports["06-core-state"].searchMode==='tags'&&!__dmImports["06-core-state"].searchSelectedLabels.size)return [];
 if(__dmImports["06-core-state"].searchMode!=='tags'&&!q)return [];
 const found=[];
 for(const ch of __dmImports["06-core-state"].state.chapters)for(const r of ch.rows)for(const tr of __dmImports["06-core-state"].state.tracks)for(const id of dmReadCell(r,tr.id)){
  const ev=__dmImports["06-core-state"].state.events[id];if(!ev)continue;
  const tags=(ev.labels||[]).map(labelId=>(0,__dmImports["10-validation-storage"].getTag)(labelId)?.name||'').filter(Boolean).join(' ');
  const matches=__dmImports["06-core-state"].searchMode==='tags'
   ?[...__dmImports["06-core-state"].searchSelectedLabels].some(labelId=>(ev.labels||[]).includes(labelId))
   :[ev.text,tr.name,ch.name,tags].some(x=>(x||'').toLocaleLowerCase('pl').includes(q));
  if(matches)found.push({id,chapter:ch,name:tr.name,description:ev.text||'',tags});
 }
 return found;
}
function updateSearchDimming(matches=null){
 const active=__dmImports["06-core-state"].searchOpen&&(__dmImports["06-core-state"].searchMode==='tags'?__dmImports["06-core-state"].searchSelectedLabels.size>0:!!__dmImports["06-core-state"].searchTerm.trim());
 const visible=active?new Set((matches||matchingEvents(__dmImports["06-core-state"].searchTerm)).map(x=>x.id)):null;
 __dmImports["00-core"].root.querySelectorAll('.tile[data-event]').forEach(tile=>{
  tile.classList.toggle('search-dimmed',!!visible&&!visible.has(tile.dataset.event));
 });
}
function updateSearchResults(){
 const list=__dmImports["00-core"].root.querySelector('.search-results'),input=__dmImports["00-core"].root.querySelector('.search-input'),tagsPanel=__dmImports["00-core"].root.querySelector('.search-tags');
 if(!list||!input)return;
 dmPlaceSearch();
 // Usunięte etykiety nie mogą pozostać zaznaczone po zmianie struktury projektu.
 for(const id of __dmImports["06-core-state"].searchSelectedLabels)if(!(0,__dmImports["10-validation-storage"].getLabel)(id))__dmImports["06-core-state"].searchSelectedLabels.delete(id);
 const query=input.value.trim(),q=query.toLocaleLowerCase('pl');
 __dmImports["06-core-state"].searchTerm=input.value;
 const tagMode=__dmImports["06-core-state"].searchMode==='tags';
 const count=__dmImports["00-core"].root.querySelector('.search-selected-count');
 if(count)count.textContent=tagMode&&__dmImports["06-core-state"].searchSelectedLabels.size?`Wybrano: ${__dmImports["06-core-state"].searchSelectedLabels.size}`:'';
 const clear=__dmImports["00-core"].root.querySelector('[data-search-clear]');
 if(clear)clear.disabled=!query&&!__dmImports["06-core-state"].searchSelectedLabels.size;
 if(tagsPanel){
  tagsPanel.hidden=!tagMode;
  if(tagMode){
   const usageCounts=new Map();
   for(const ev of Object.values(__dmImports["06-core-state"].state.events))for(const lid of new Set(ev.labels||[]))usageCounts.set(lid,(usageCounts.get(lid)||0)+1);
   const groups=__dmImports["06-core-state"].state.categories.map(cat=>{
    const labels=(0,__dmImports["10-validation-storage"].sortedLabels)(cat.labels).filter(l=>l.name?.trim()&&(
      __dmImports["06-core-state"].searchSelectedLabels.has(l.id)||!q||l.name.toLocaleLowerCase('pl').includes(q)||cat.name?.toLocaleLowerCase('pl').includes(q)
    ));
    if(!labels.length)return '';
    return `<div class="search-tag-category"><span class="search-tag-category-name">${(0,__dmImports["00-core"].esc)(cat.name)}</span>${labels.map(l=>{
      const count=usageCounts.get(l.id)||0;
      return `<button type="button" class="search-tag" style="--search-tag-color:${(0,__dmImports["00-core"].esc)(cat.color)}" data-search-label="${(0,__dmImports["00-core"].esc)(l.id)}" aria-pressed="${__dmImports["06-core-state"].searchSelectedLabels.has(l.id)}">${(0,__dmImports["00-core"].esc)(l.name)}<span class="search-tag-count">${count}</span></button>`;
    }).join('')}</div>`;
   }).filter(Boolean).join('');
   tagsPanel.innerHTML=groups||'<p class="search-empty">Brak pasujących etykiet.</p>';
  }
 }
 const found=matchingEvents(query);
 updateSearchDimming(found);
 if(tagMode&&!__dmImports["06-core-state"].searchSelectedLabels.size){list.innerHTML='<p class="search-empty">Wybierz jedną lub kilka etykiet. Znalezione wydarzenia mogą mieć dowolną z wybranych etykiet.</p>';return}
 if(!tagMode&&!query){list.innerHTML='<p class="search-empty">Wpisz fragment wydarzenia lub nazwę etykiety.</p>';return}
 if(!found.length){list.innerHTML='<p class="search-empty">Brak wyników.</p>';return}
 list.innerHTML=found.slice(0,100).map(v=>`<button type="button" class="search-result" data-search-result="${(0,__dmImports["00-core"].esc)(v.id)}" role="option"><span class="search-result-text">${(0,__dmImports["00-core"].esc)(v.description||'(bez opisu)')}</span><span class="search-result-meta">${(0,__dmImports["00-core"].esc)((0,__dmImports["10-validation-storage"].chapterIndex)(v.chapter))}: ${(0,__dmImports["00-core"].esc)(v.name)}${v.tags?' / '+(0,__dmImports["00-core"].esc)(v.tags):''}</span></button>`).join('');
}
const BOARD_CLIPBOARD_KEYS={c:()=>copyEvent(),x:()=>copyEvent(true),v:()=>pasteEvent()};
function graphClipboardDestination(loc,id,after=true){
 const camera=__dmImports["20-motion-camera"],order=camera.graphOrder(loc.t.id);
 const sequence=camera.graphSequenceMembers(id);
 const boundary=after?sequence.at(-1):sequence[0];
 const index=order.indexOf(boundary);
 const zones=camera.graphChaptersVisible()?camera.graphChapterZones(camera.graphNetwork()):null;
 return {track:loc.t.id,before:index<0?null:order[index+(after?1:0)]||null,zone:zones?.get(id)??null};
}
function copyEvent(cut=false){
 const view=__dmImports["06-core-state"],camera=__dmImports["20-motion-camera"],store=__dmImports["10-validation-storage"];
 if(view.selected?.type!=='event')return false;
 const id=view.selected.id,loc=locateEvent(id);if(!loc)return false;
 const source=camera.isGraphMode()?graphClipboardDestination(loc,id,cut):{ch:loc.c.id,track:loc.t.id,row:loc.r.id,index:loc.idx,rowIndex:loc.c.rows.indexOf(loc.r)};
 const event=structuredClone(view.state.events[id]);
 if(cut&&!removeEvent(id))return false;
 view.eventClipboard={event,source,cut};
 store.toast(cut?'Wycięto wydarzenie - wybierz miejsce i wklej (Ctrl+V)':'Skopiowano wydarzenie (Ctrl+V)','clipboard');
 return true;
}
function rememberPastePosition(e){
 const view=__dmImports["06-core-state"],camera=__dmImports["20-motion-camera"];
 if(e.target.closest('[data-event]')){view.pasteTarget=null;return;}
 const board=e.target.closest('.graph-board');
 if(board&&camera.isGraphMode()){
  const track=camera.graphTrackAt(board,e.clientX,e.clientY);
  const zone=camera.graphChaptersVisible()?camera.graphChapterDropZoneAt(board,e.clientY):null;
  const before=track?camera.graphInsertionSlot(board,track,e.clientY,[],zone).before:null;
  view.pasteTarget=track?{track,before,zone}:null;
  return;
 }
 const lane=emptyLaneDestination(e);if(lane){view.pasteTarget=lane;return;}
 const gap=e.target.closest('[data-gap]');if(gap){view.pasteTarget={ch:gap.dataset.ch,track:gap.dataset.track,gap:true,index:Number(gap.dataset.at)};return;}
 const slot=e.target.closest('[data-slot]');if(slot){view.pasteTarget={ch:slot.dataset.ch,track:slot.dataset.track,row:slot.dataset.row};return;}
 if(e.target.closest('.chapter-middle'))view.pasteTarget=null;
}
function pasteGridEvent(event,source,loc){
 const view=__dmImports["06-core-state"],store=__dmImports["10-validation-storage"],core=__dmImports["00-core"];
 const dest=loc?{ch:loc.c.id,track:loc.t.id,row:loc.r.id,at:loc.idx+1}:view.pasteTarget||source;
 const chapter=store.getCh(dest.ch)||view.state.chapters[0],track=store.getTrack(dest.track)||view.state.tracks[0];
 if(!chapter||!track)return false;
 const point=loc?gridDestinationPoint(chapter.id,loc.c.rows.indexOf(loc.r)+1,track.id,true):gridDestinationPoint(chapter.id,dest.gap?dest.index:dest.row,track.id,!!dest.gap);
 let row=chapter.rows.find(item=>item.id===dest.row);
 const occupied=!!row?.cells[track.id]?.length,insert=dest.gap||!row||occupied;
 if(!boardCanInsertEvent(insert?chapter:null))return false;
 if(insert){
  const at=dest.gap?(dest.index??chapter.rows.length):occupied?chapter.rows.indexOf(row)+1:(dest.rowIndex??chapter.rows.length);
  row=core.row();chapter.rows.splice(Math.max(0,Math.min(at,chapter.rows.length)),0,row);
 }
 const id=core.uid(),items=store.cell(row,track.id);
 view.state.events[id]=event;
 items.splice(Math.max(0,Math.min(dest.at??(dest===source?source.index:items.length)??0,items.length)),0,id);
 return finishEventInsertion(id,{edit:false,gridAnchor:gridActionAnchor('e:'+id,point)});
}
function pasteEvent(){
 const view=__dmImports["06-core-state"],store=__dmImports["10-validation-storage"],camera=__dmImports["20-motion-camera"];
 const clip=view.eventClipboard;if(!clip)return false;
 const loc=view.selected?.type==='event'?locateEvent(view.selected.id):null;
 const event=structuredClone(clip.event);
 let id;
 if(camera.isGraphMode()){
  const dest=loc?graphClipboardDestination(loc,view.selected.id):view.pasteTarget||clip.source;
  const track=store.getTrack(dest.track)||view.state.tracks[0];
  if(!track)return false;
  const before=camera.graphOrder(track.id).includes(dest.before)?dest.before:null;
  id=camera.graphAdd(track.id,before,null,null,{event,zone:dest.zone,edit:false});
 }else id=pasteGridEvent(event,clip.source,loc);
 if(!id)return false;
 if(clip.cut)view.eventClipboard={...clip,cut:false};
 view.pasteTarget=null;
 store.toast(clip.cut?'Przeniesiono wydarzenie':'Wklejono kopię wydarzenia','clipboard');
 return true;
}
// Bezpieczne zastąpienie bieżącego projektu: bez natywnego confirm (który może
// wskazać OK po otwarciu). Anuluj jest pierwszym i automatycznie fokusowanym przyciskiem.
let pendingProjectSwitch=null,projectSwitchReturnFocus=null;
function showProjectSwitchDialog(kind,project=null,filename=''){
 if(pendingProjectSwitch)return;
 interactionSuspendGestures();
 if(project){
  const sourceType=(0,__dmImports["00-core"].inferProjectType)(project);
  if(kind!=='import'&&sourceType!==__dmImports["00-core"].activeProjectType){
   (0,__dmImports["10-validation-storage"].toast)('To projekt '+(0,__dmImports["00-core"].workspaceLabel)(sourceType)+'. Najpierw otwórz osobny projekt '+(0,__dmImports["00-core"].workspaceLabel)(sourceType)+' w menu Migracja.');
   return;
  }
 }
 const descriptions={
  reset:{title:'Utworzyć pusty projekt '+(0,__dmImports["00-core"].workspaceLabel)(__dmImports["00-core"].activeProjectType)+'?',confirm:'Utwórz projekt',detail:'Zastąpisz tylko aktualny projekt. Drugi typ pozostanie bez zmian.'},
  import:{title:'Wczytać projekt z pliku?',confirm:'Wczytaj i zastąp',detail:'Zawartość pliku zastąpi aktualnie otwarty projekt.'}
 };
 const info=descriptions[kind];if(!info)return;
 projectSwitchReturnFocus=document.activeElement;
 const targetType=kind==='import'?(0,__dmImports["00-core"].inferProjectType)(project):__dmImports["00-core"].activeProjectType;
 const own=kind==='import'?(!dmTestSession&&targetType===__dmImports["00-core"].activeProjectType?__dmImports["06-core-state"].state:__dmImports["00-core"].workspaceMemory[targetType]?.state):null;
 const dirty=!!(own&&own.jsonBackupDirty===true&&(!dmTestSession||dmDemoHasOwnProject));
 pendingProjectSwitch={kind,project,targetType,own,dirty};
 const dialog=document.createElement('div');dialog.className='project-switch-backdrop';
 dialog.innerHTML=`<section class="project-switch-dialog" role="alertdialog" aria-modal="true" aria-labelledby="project-switch-title" aria-describedby="project-switch-description"><h2 id="project-switch-title">${(0,__dmImports["00-core"].esc)(info.title)}</h2><p id="project-switch-description">${(0,__dmImports["00-core"].esc)(kind==='import'?'Plik zastąpi projekt '+(0,__dmImports["00-core"].workspaceLabel)(targetType)+'.':info.detail)}${filename?` Plik: <strong>${(0,__dmImports["00-core"].esc)(filename)}</strong>.`:''}</p><p class="project-switch-warning">${kind==='import'?(dirty?'Projekt ma niezapisane zmiany. Zapisać kopię projektu przed wczytaniem?':''):kind==='test-project'||dmTestSession?'Zmiany w projekcie testowym nie są zapisywane.':'Automatyczny zapis w przeglądarce zostanie nadpisany. Przed kontynuacją zapisz bieżący projekt do pliku, jeśli chcesz go zachować.'}</p><div class="project-switch-actions"><button type="button" class="project-switch-cancel" data-project-switch="cancel" autofocus>Anuluj</button>${dirty?'<button type="button" data-project-switch="backup">Zapisz projekt do pliku</button>':''}<button type="button" class="project-switch-confirm" data-project-switch="confirm">${(0,__dmImports["00-core"].esc)(dirty?'Wczytaj bez zapisu':info.confirm)}</button></div></section>`;
 __dmImports["00-core"].root.querySelector('.app')?.append(dialog);
 dialog.querySelector('.project-switch-cancel')?.focus();
}
function closeProjectSwitchDialog(){
 pendingProjectSwitch=null;
 __dmImports["00-core"].root.querySelector('.project-switch-backdrop')?.remove();
 if(projectSwitchReturnFocus?.isConnected)projectSwitchReturnFocus.focus();
 projectSwitchReturnFocus=null;
}
function replaceCurrentProject(next,kind){
 // Dane zastępujemy tylko po świadomym potwierdzeniu - nie przy wyborze pliku.
 const prepared=(0,__dmImports["06-core-state"].prepareLoadedProject)(next);
 if(prepared.boardMode!==__dmImports["00-core"].activeProjectType)throw Error('Niezgodny typ: '+(0,__dmImports["00-core"].workspaceLabel)(prepared.boardMode)+'. Otwórz właściwy projekt przed importem.');
 prepared.projectId=(0,__dmImports["00-core"].uid)();
 if(kind!=='import'){prepared.activeTimeMs=0;prepared.totalTimeMs=0;prepared.lastJsonExportAt=null}
 if(!dmTestSession)__dmImports["00-core"].blockedWorkspaceTypes.delete(__dmImports["00-core"].activeProjectType); // jawnie potwierdzona wymiana projektu
 __dmImports["06-core-state"].state=prepared;
 // Import jest kopią istniejącą na dysku; reset i QA to nowe punkty startowe.
 (0,__dmImports["09-storage-state"].markJsonBackupBaseline)();
 __dmImports["40-graph-layout"].graphLocalZoneMemo.clear();
 (0,__dmImports["20-motion-camera"].graphCameraReset)();
 (0,__dmImports["10-validation-storage"].resetTrackFilter)();__dmImports["20-motion-camera"].graphSelectedGap=null;__dmImports["20-motion-camera"].graphSelectedChapterId=null;(0,__dmImports["10-validation-storage"].restartSessionClock)();__dmImports["06-core-state"].selected=null;__dmImports["06-core-state"].hOffset=0;__dmImports["06-core-state"].graphNavigatorRootId=null;__dmImports["06-core-state"].graphNavigatorViewedId=null;__dmImports["06-core-state"].graphNavigatorArrivalId=null;__dmImports["06-core-state"].graphNavigatorClosed=true;
 __dmImports["06-core-state"].collapsedChapters.clear();(0,__dmImports["06-core-state"].savePanelLayout)();__dmImports["06-core-state"].eventClipboard=null;__dmImports["06-core-state"].pasteTarget=null;
 __dmImports["06-core-state"].state.selected=__dmImports["06-core-state"].state.chapters[0]?.id||null;
 __dmImports["08-history-state"].history=[(0,__dmImports["08-history-state"].historySnapshot)()];__dmImports["08-history-state"].historyIndex=0;__dmImports["08-history-state"].lastHistoryKind='';
 render(); // render utrwala snapshot, nie pozwalamy na cofnięcie do obcego projektu
 __dmImports["08-history-state"].history=[(0,__dmImports["08-history-state"].historySnapshot)()];__dmImports["08-history-state"].historyIndex=0;__dmImports["08-history-state"].lastHistoryKind='';
 if(dmTestSession)return;
 // Render po wymianie projectId już zlecił pojedynczą rewizję.
 // Nie twórz drugiego stempla tej samej migawki; przyspiesz istniejącą kolejkę.
 (0,__dmImports["10-validation-storage"].flushProjectDatabaseSave)();
 (0,__dmImports["10-validation-storage"].toast)(kind==='reset'?'Utworzono pusty projekt':kind==='test-project'?'Projekt testowy FENIKS – zapis wyłączony':'Zaimportowano projekt','operations');
}
async function enterDemoProject(project){
 if(dmTestSession||dmTestEntering)return;
 dmTestEntering=true;
 const core=__dmImports["00-core"],store=__dmImports["10-validation-storage"],status=__dmImports["09-storage-state"],state=__dmImports["06-core-state"],history=__dmImports["08-history-state"],type=core.activeProjectType;
 try{
  document.activeElement?.blur?.();
  interactionSuspendGestures();
  (0,store.tickActiveProjectTime)();
  // Przełączenie nie inicjuje zapisu. Wcześniejsze migawki pozostają w zwykłej kolejce.
  core.workspaceMemory[type]={state:state.state,history:history.history,historyIndex:history.historyIndex,lastHistoryKind:history.lastHistoryKind,lastHistoryAt:history.lastHistoryAt};
  const session=store.sessionActiveMs,collapsed=new Set(state.collapsedChapters),selection=state.selected,offset=state.hOffset;
  dmDemoNeedsSync=false;
  dmRestoreOwnProject=()=>{
   if(!dmTestSession)return;
   (0,__dmImports["45-tutorial"].tutorialClose)({focus:false});
   dmTestSession=false;dmRestoreOwnProject=null;delete document.documentElement.dataset.testSession;
   try{sessionStorage.removeItem(DM_DEMO_RETURN_KEY)}catch{}
   core.activeProjectType=type;
   const own=core.workspaceMemory[type];state.state=own.state;history.history=own.history;history.historyIndex=own.historyIndex;history.lastHistoryKind=own.lastHistoryKind;history.lastHistoryAt=own.lastHistoryAt;
   __dmImports["40-graph-layout"].graphLocalZoneMemo.clear();(0,__dmImports["20-motion-camera"].graphCameraReset)();
   state.selected=selection;state.hOffset=offset;state.collapsedChapters=collapsed;state.eventClipboard=null;state.pasteTarget=null;state.notesOpen=false;state.searchOpen=false;
   store.boardSelection=[];__dmImports["20-motion-camera"].graphSelectedGap=null;__dmImports["20-motion-camera"].graphSelectedChapterId=null;
   state.graphNavigatorRootId=null;state.graphNavigatorViewedId=null;state.graphNavigatorArrivalId=null;state.graphNavigatorClosed=true;
   (0,store.restoreViewPreferences)();(0,store.restartSessionClock)();store.sessionActiveMs=session;
   status.renderingStartupProject=true;try{render()}finally{status.renderingStartupProject=false}
   status.lastProjectRenderFingerprint=(0,status.projectFingerprint)();
   if(dmDemoNeedsSync){const root=core.root;root.inert=true;Promise.resolve(dmResumeOwnStorage?.()).catch(err=>console.warn('Synchronizacja projektu',err)).finally(()=>{root.inert=false});}
  };
  dmDemoHasOwnProject=true;dmTestSession=true;document.documentElement.dataset.testSession='true';
  try{sessionStorage.setItem(DM_DEMO_RETURN_KEY,'1')}catch{}
  replaceCurrentProject(project,'test-project');
 }finally{dmTestEntering=false;}
}
dmTutorialEnterDemo=async()=>{
 if(dmTestSession)return;
 await enterDemoProject((0,__dmImports["06-core-state"].loadTestProject)(__dmImports["00-core"].activeProjectType));
};
dmCreateOwnProject=()=>{
 if(!dmTestSession||dmDemoHasOwnProject||pendingProjectSwitch)return;
 openMigrationDialog('new');
};
function backupBeforeImport(){
 const action=pendingProjectSwitch;if(action?.kind!=='import'||!action.own)return;
 let url=null;
 try{
  const snapshot=(0,__dmImports["09-storage-state"].projectSnapshot)(action.own);
  (0,__dmImports["05-validation"].checkProjectData)(snapshot);
  snapshot.lastJsonExportAt=new Date().toISOString();
  (0,__dmImports["09-storage-state"].markJsonBackupBaseline)(snapshot);
  url=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='drabinka-'+(action.targetType==='graph'?'graf':'siatka')+'-kopia.json';a.click();dmReleaseDownloadUrl(url);
  const scope=__dmImports["00-core"].root.querySelector('.project-switch-dialog');
  scope.querySelector('.project-switch-warning').textContent='Po zapisaniu pliku potwierdź import.';
  scope.querySelector('[data-project-switch="confirm"]').textContent='Wczytaj i zastąp';
  scope.querySelector('[data-project-switch="cancel"]').focus();
 }catch(err){if(url)URL.revokeObjectURL(url);(0,__dmImports["09-storage-state"].reportProjectFailure)('EXPORT_JSON',err)}
}
async function confirmProjectSwitch(){
 const action=pendingProjectSwitch;
 if(!action)return;
 closeProjectSwitchDialog();
 try{
  const project=action.kind==='reset'?(0,__dmImports["00-core"].createEmptyProject)(__dmImports["00-core"].activeProjectType):action.project;
  if(action.kind==='test-project'){await enterDemoProject(project);return;}
  if(action.kind==='import'){
   const core=__dmImports["00-core"];
   if(dmTestSession){
    (0,__dmImports["45-tutorial"].tutorialClose)({focus:false});
    dmTestSession=false;dmDemoHasOwnProject=true;dmRestoreOwnProject=null;dmDemoNeedsSync=false;delete document.documentElement.dataset.testSession;
    try{sessionStorage.removeItem(DM_DEMO_RETURN_KEY)}catch{}
    core.activeProjectType=action.targetType;
    if(!__dmImports["10-validation-storage"].storageOtherWriter)try{localStorage.setItem(core.WORKSPACE_ACTIVE_KEY,action.targetType)}catch{}
    (0,__dmImports["10-validation-storage"].restoreViewPreferences)();
   }else if(core.activeProjectType!==action.targetType){await switchWorkspace(action.targetType);if(core.activeProjectType!==action.targetType)throw Error('Nie udało się otworzyć typu projektu.');}
  }
  replaceCurrentProject(project,action.kind);
 }catch(err){(0,__dmImports["10-validation-storage"].toast)('Nie można zastąpić projektu: '+err.message,'critical');console.error(err)}
}
// W otwartym oknie Enter domyślnie uruchamia Anuluj; Escape zawsze anuluje.
document.addEventListener('keydown',e=>{
 if(!pendingProjectSwitch)return;
 const dialog=__dmImports["00-core"].root.querySelector('.project-switch-dialog');
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeProjectSwitchDialog();return}
 if(e.key==='Tab'){
  const buttons=[...dialog.querySelectorAll('button')];
  const i=buttons.indexOf(document.activeElement);
  if(e.shiftKey&&i<=0){e.preventDefault();e.stopImmediatePropagation();buttons.at(-1)?.focus()}
  else if(!e.shiftKey&&i===buttons.length-1){e.preventDefault();e.stopImmediatePropagation();buttons[0]?.focus()}
  return;
 }
 if(e.key==='Enter'&&!document.activeElement?.matches('[data-project-switch="confirm"],[data-project-switch="backup"]')){
  e.preventDefault();e.stopImmediatePropagation();closeProjectSwitchDialog();return;
 }
 if(e.key===' '||e.key==='Enter')return; // obsługa przycisków przez przeglądarkę
 if(e.ctrlKey||e.metaKey){e.preventDefault();e.stopImmediatePropagation()}
},true);
function graphTrackPickerChapter(){return graphTrackPicker?__dmImports["06-core-state"].state.graphChapters?.find(ch=>ch.id===graphTrackPicker.chapterId)||null:null}
function graphTrackPickerAvailableTracks(){const chapter=graphTrackPickerChapter();if(!chapter)return [];const project=__dmImports["06-core-state"].state;const zone=dmZone.chapter(project.graphChapters.indexOf(chapter));const shown=new Set([...__dmImports["00-core"].root.querySelectorAll(`.graph-local-lane[data-local-zone="${zone}"]`)].map(n=>n.dataset.localTrack));const q=graphTrackPicker.query.trim().toLocaleLowerCase('pl');return project.tracks.filter(t=>!shown.has(t.id)&&(!q||t.name.toLocaleLowerCase('pl').includes(q)));}
function graphTrackPickerListMarkup(){if(!graphTrackPicker)return '';const esc=__dmImports["00-core"].esc;const available=graphTrackPickerAvailableTracks();const query=graphTrackPicker.query.trim();const hasExact=__dmImports["06-core-state"].state.tracks.some(t=>t.name.trim().toLocaleLowerCase('pl')===query.toLocaleLowerCase('pl'));const items=available.map(t=>`<button type="button" class="graph-track-picker-item dm-menu-row" data-picker-use="${esc(t.id)}"><span class="dm-picker-identifier">${esc((0,__dmImports["40-graph-layout"].trackCode)(t.id)||'')}</span><span class="dm-picker-name">${esc(t.name)}</span></button>`);if(query&&!hasExact){if(items.length)items.push(DM_MENU_SEPARATOR);items.push(`<button type="button" class="graph-track-picker-create dm-menu-row" data-picker-create>${dmActionIcon('plus')} Dodaj nowy wątek: ${esc(query)}</button>`);}if(!items.length)items.push(`<div class="graph-track-picker-empty">Brak pasujących dostępnych wątków.</div>`);return items.join('');}
function graphTrackPickerMarkup(){const chapter=graphTrackPickerChapter();if(!chapter)return '';const esc=__dmImports["00-core"].esc;return `<div class="graph-track-picker-backdrop"><div class="graph-track-picker" role="dialog" aria-modal="true" aria-label="Dodaj wątek do rozdziału"><div class="graph-track-picker-top"><div><h2 class="graph-track-picker-title toolbar-menu-heading">Dodaj wątek</h2><div class="graph-track-picker-sub">${esc(chapter.name||'Bez nazwy')}</div></div><button type="button" class="graph-track-picker-close" data-picker-close aria-label="Zamknij">${dmAIcon('close')}</button></div><input type="search" maxlength="10000" class="graph-track-picker-search" data-track-picker-search placeholder="Wybierz lub wpisz nazwę wątku…" aria-label="Nazwa wątku" value="${esc(graphTrackPicker.query)}" autocomplete="off"><div class="graph-track-picker-results">${graphTrackPickerListMarkup()}</div><div class="graph-track-picker-actions"><button type="button" class="graph-track-picker-cancel" data-picker-close>Anuluj</button></div></div></div>`;}
function graphTrackPickerRefresh(){const list=__dmImports["00-core"].root.querySelector('.graph-track-picker-results');if(list)list.innerHTML=graphTrackPickerListMarkup();}
function openGraphTrackPicker(chapterId){if(!(0,__dmImports["20-motion-camera"].isGraphMode)()||document.documentElement.dataset.columnMode!=='2')return;closeGraphTrackPicker(false);interactionSuspendGestures();graphTrackPicker={chapterId,query:''};const markup=graphTrackPickerMarkup();if(!markup){graphTrackPicker=null;return}__dmImports["00-core"].root.insertAdjacentHTML('beforeend',markup);__dmImports["00-core"].root.querySelector('[data-track-picker-search]')?.focus({preventScroll:true});}
function closeGraphTrackPicker(restoreFocus=true){const chapterId=graphTrackPicker?.chapterId;graphTrackPicker=null;__dmImports["00-core"].root.querySelector('.graph-track-picker-backdrop')?.remove();if(restoreFocus&&chapterId)__dmImports["00-core"].root.querySelector(`[data-action="graph-track-picker-open"][data-chapter-id="${CSS.escape(chapterId)}"]`)?.focus({preventScroll:true});}
function commitGraphTrackPicker(trackId=null){const ch=graphTrackPickerChapter();if(!ch)return;const project=__dmImports["06-core-state"].state,prefs=__dmImports["10-validation-storage"];if(trackId){if(!graphTrackPickerAvailableTracks().some(t=>t.id===trackId))return}else{const name=graphTrackPicker.query.trim();if(!name||project.tracks.some(t=>t.name.trim().toLocaleLowerCase('pl')===name.toLocaleLowerCase('pl')))return;if(project.tracks.length>=__dmImports["00-core"].PROJECT_LIMITS.tracks){prefs.toast('Osiągnięto limit wątków');return}trackId=__dmImports["00-core"].uid();project.tracks.push({id:trackId,name,color:__dmImports["00-core"].colors[project.tracks.length%__dmImports["00-core"].colors.length]});}if(prefs.trackFilterActive){prefs.trackFilterActive.add(trackId);prefs.trackFilterDraft.add(trackId);prefs.saveViewPreferences()}dmPins(project,ch.id).add(trackId);closeGraphTrackPicker(false);render({instantStructure:true});}
// Koordynator interakcji: priorytet dialog > przeciąganie > edycja > animacja.
// Stan wynika z istniejących właścicieli, bez równoległej flagi "modalOpen".
function interactionDialog(){
 if(migrationDialog?.open)return {kind:"migration",scope:migrationDialog};
 const settings=__dmImports["00-core"].root.querySelector('.dm-settings-overlay:not([hidden])');if(settings)return {kind:'settings',scope:settings};
 const notifications=document.querySelector('.dm-notification-settings[open]');if(notifications)return {kind:'notifications',scope:notifications};
 const recovery=document.querySelector('.dm-storage-recovery[open]');if(recovery)return {kind:'recovery',scope:recovery};
 const trackPicker=__dmImports["00-core"].root.querySelector('.graph-track-picker-backdrop:not([hidden])');if(trackPicker)return {kind:'track-picker',scope:trackPicker};
 if(pendingProjectSwitch)return {kind:'project',scope:__dmImports["00-core"].root.querySelector('.project-switch-backdrop')};
 if(__dmImports["20-motion-camera"].graphPendingConflict)return {kind:'conflict',scope:__dmImports["00-core"].root.querySelector('.graph-conflict-overlay')};
 if(__dmImports["40-graph-layout"].pdfDialogOpen)return {kind:'pdf',scope:__dmImports["00-core"].root.querySelector('.pdf-backdrop')};
 if(__dmImports["06-core-state"].notesOpen&&__dmImports["06-core-state"].notesModal)return {kind:'notes',scope:__dmImports["00-core"].root.querySelector('.notes-widget')};
 return null;
}
// Pasywny odczyt nie może rozmontować interakcji trwającej w tej karcie.
function storageViewBusy(){
 const active=document.activeElement,core=__dmImports["06-core-state"];
 return !!(interactionDialog()||workspaceSwitchBusy||boardPointerPending||boardPointerActive||noteImageDrag||core.drag||core.graphNavigatorDrag||core.context||__dmImports["20-motion-camera"].graphLinkPicking||__dmImports["20-motion-camera"].graphLinkChooser||active?.isContentEditable||active?.matches('input:not([type="file"]),textarea,select'));
}
function interactionSuspendGestures(){
 (0,__dmImports["20-motion-camera"].graphNavigatorStopDrag)();
 boardPointerCancel();
 clearRailPreviews();(0,__dmImports["00-core"].clearTooltip)();
}
function interactionTrapTab(e,scope){
 const items=[...scope.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[tabindex]:not([tabindex="-1"])')]
  .filter(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
 if(!items.length)return;
 const first=items[0],last=items.at(-1),active=document.activeElement;
 if(e.shiftKey&&(active===first||!scope.contains(active))){e.preventDefault();last.focus({preventScroll:true})}
 else if(!e.shiftKey&&(active===last||!scope.contains(active))){e.preventDefault();first.focus({preventScroll:true})}
}
// Zamknięte okno ma wyłączność na gesty i skróty. Bez tego Delete/Ctrl+Z
// potrafiły zmieniać wydarzenia pod widocznym dialogiem eksportu PDF.
for(const name of ['pointerdown','mousedown','click','dblclick','contextmenu','dragstart','dragover','drop','dragend','wheel','input','change','paste','beforeinput']){
 document.addEventListener(name,e=>{
  if(['input','change','paste','beforeinput','dragend'].includes(name))return;
  const modal=interactionDialog();if(!modal?.scope)return;
  if(modal.kind==='settings'&&e.target.closest?.('.dm-tutorial,.dm-tutorial-outline'))return;
  if(modal.scope.contains(e.target)){
   if(name==='dragstart'&&modal.kind!=='migration'){
    const noteImage=modal.kind==='notes'&&e.target.matches?.('img')&&__dmImports['06-core-state'].richEditorFrom(e.target);
    const statistic=modal.kind==='settings'&&e.target.closest?.('[data-a-order]');
    if(!noteImage&&!statistic){e.preventDefault();e.stopImmediatePropagation();}
   }
   return;
  }
  e.preventDefault();e.stopImmediatePropagation();
 },{capture:true,passive:false});
}
document.addEventListener('keydown',e=>{
 const modal=interactionDialog();
 // The innermost open context menu owns Escape before selection or its parent panel.
 if(e.key==='Escape'&&!e.defaultPrevented&&__dmImports['06-core-state'].context&&(!modal||modal.kind==='notes')){
  const root=__dmImports["00-core"].root,context=__dmImports['06-core-state'].context;
  const trigger=root.querySelector('[data-grid-chapter-menu][aria-expanded="true"]');
  e.preventDefault();e.stopImmediatePropagation();clearMenu();
  if(trigger)trigger.focus({preventScroll:true});else restoreBoardFocus(context.focus);
  return;
 }
 if(!modal?.scope)return;
 if(!modal.scope.contains(e.target)){
  // Projekt i konflikt mają własne mechanizmy Escape/Tab, zarejestrowane wcześniej.
  if(e.key==='Escape'&&modal.kind==='pdf')(0,__dmImports["40-graph-layout"].closePdfExportDialog)();
  else if(e.key==='Escape'&&modal.kind==='notes')(0,__dmImports["06-core-state"].setNotesModal)(false);
  e.preventDefault();e.stopImmediatePropagation();return;
 }
 if(modal.kind==='settings'){
  if(e.key==='Escape'){
   e.preventDefault();e.stopImmediatePropagation();
   const help=modal.scope.querySelector('[data-settings-help][aria-expanded="true"]');
   if(help){setSettingsHelp(help,false);help.focus({preventScroll:true});return;}
   (0,__dmImports["40-graph-layout"].setToolbarMenu)(false);__dmImports["00-core"].root.querySelector('[data-action="toolbar-menu"]')?.focus({preventScroll:true});return;
  }
  if(e.key==='Tab')interactionTrapTab(e,modal.scope.querySelector('.dm-settings-modal'));
 }
 if(modal.kind==='track-picker'){
  if(e.key==='Enter'&&e.target.matches('[data-track-picker-search]')){e.preventDefault();e.stopImmediatePropagation();const exact=graphTrackPickerAvailableTracks().filter(t=>t.name.trim().toLocaleLowerCase('pl')===graphTrackPicker.query.trim().toLocaleLowerCase('pl'));if(exact.length===1)commitGraphTrackPicker(exact[0].id);else if(!exact.length&&graphTrackPicker.query.trim())commitGraphTrackPicker();return;}
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeGraphTrackPicker();return;}
  if(e.key==='Tab')interactionTrapTab(e,modal.scope.querySelector('.graph-track-picker'));
 }
 if(modal.kind==='pdf'||modal.kind==='notes'){
  if(e.key==='Escape'){
   e.preventDefault();e.stopImmediatePropagation();
   if(modal.kind==='pdf')(0,__dmImports["40-graph-layout"].closePdfExportDialog)();else (0,__dmImports["06-core-state"].setNotesModal)(false);
   return;
  }
  if(e.key==='Tab')interactionTrapTab(e,modal.scope);
 }
},true);
// Zmiana TYPU PROJEKTU, nie konwersja: osobne dane, historia, zapisy i czas pracy.
// DM_MIGRATION_BEGIN
function migrationClone(value){return JSON.parse(JSON.stringify(value))}
function migrationOrders(p){
 const result=new Map(p.tracks.map(t=>[t.id,[]]));
 for(const c of p.chapters)for(const row of c.rows)for(const [t,ids] of Object.entries(row.cells))result.get(t).push(...ids);
 if(p.boardMode==='graph')for(const [t,ids] of result)result.set(t,[...new Set([...(p.graphTrackOrders[t]||[]),...ids])]);
 return result;
}
function migrationPlan(source,zones,uid){
 const orders=migrationOrders(source),track=new Map([...orders].flatMap(([t,ids])=>ids.map(id=>[id,t]))),parent=new Map([...track.keys()].map(id=>[id,id]));
 function find(id){let x=id;while(parent.get(x)!==x)x=parent.get(x);while(id!==x){const n=parent.get(id);parent.set(id,x);id=n}return x}
 for(const r of source.graphRelations||[])if(r.type==='equal')parent.set(find(r.from),find(r.to));
 const groups=new Map();for(const id of track.keys()){const k=find(id);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(id)}
 const chapters=source.graphChapters||[],sections=[];
 for(let i=0;i<=chapters.length;i++){
  const name=!chapters.length?'Przestrzeń bez rozdziału':i===0?'Przed pierwszym rozdziałem':i===chapters.length?'Po ostatnim rozdziale':'Między rozdziałami '+i+' i '+(i+1);
  sections.push({id:uid(),name,desc:'',migrationGap:true,rows:[]});
  if(i<chapters.length)sections.push({...migrationClone(chapters[i]),rows:[]});
 }
 const groupZone=new Map(),edges=[];
 for(const [k,ids] of groups){
  const fixed=[...new Set(ids.map(id=>source.graphChapterAssignments?.[id]).filter(Boolean))];
  let z=fixed.length?dmZone.chapter(chapters.findIndex(c=>c.id===fixed[0])):zones?.get(ids[0])??0;
  if(!fixed.length){const hint=ids.map(id=>source.graphChapterGapPlacement?.[id]).find(Boolean);if(hint){const a=chapters.findIndex(c=>c.id===hint.after),b=chapters.findIndex(c=>c.id===hint.before);if(a>=0)z=dmZone.gap(a+1);else if(b>=0)z=dmZone.gap(b);else if(hint.after===null)z=0;}if(dmZone.isChapter(z))z=dmZone.gap(dmZone.chapterIndex(z));}
  groupZone.set(k,Math.max(0,Math.min(sections.length-1,z)));
 }
 for(const ids of orders.values())for(let i=1;i<ids.length;i++)edges.push([find(ids[i-1]),find(ids[i])]);
 for(const r of source.graphRelations||[])if(r.type==='before')edges.push([find(r.from),find(r.to)]);
 const forward=new Map([...groups.keys()].map(k=>[k,new Set()])),back=new Map([...groups.keys()].map(k=>[k,new Set()]));
 for(const [a,b] of edges){forward.get(a).add(b);back.get(b).add(a)}
 return {source,orders,track,groups,groupZone,edges,forward,back,sections,uid};
}
function migrationPositions(plan){const positions=new Map();plan.sections.forEach((s,z)=>s.rows.forEach((row,i)=>row.groups.forEach(k=>{if(positions.has(k))throw Error('Powtórzone wydarzenie');positions.set(k,[z,i])})));return positions}
function migrationCheck(plan,complete=false){
 const pos=migrationPositions(plan);
 for(const [k,[z]] of pos)if(plan.groupZone.get(k)!==z)throw Error('Nie można zmienić sekcji źródłowej w trakcie osadzania.');
 if(complete&&pos.size!==plan.groups.size)throw Error('Rozmieść wszystkie wydarzenia.');
 for(const [a,b] of plan.edges){const x=pos.get(a),y=pos.get(b);if(x&&y&&(x[0]>y[0]||(x[0]===y[0]&&x[1]>=y[1])))throw Error('Układ narusza kolejność wątku lub relację przed/po.');}
 for(const s of plan.sections)for(const row of s.rows){const used=new Set();for(const k of row.groups){if(!plan.groups.has(k))throw Error('Nieznana grupa');for(const id of plan.groups.get(k)){const t=plan.track.get(id);if(used.has(t))throw Error('W jednym wierszu może być tylko jedno wydarzenie danego wątku.');used.add(t)}}}
 return pos;
}
function migrationReach(map,k){const seen=new Set(),q=[k];for(let i=0;i<q.length;i++)for(const n of map.get(q[i])||[]){if(!seen.has(n)){seen.add(n);q.push(n)}}return seen}
function migrationCandidate(plan,k,z,i,join,positions=migrationPositions(plan),ancestors=migrationReach(plan.back,k),descendants=migrationReach(plan.forward,k)){
 if(plan.groupZone.get(k)!==z||!plan.sections[z]||i<0||i>plan.sections[z].rows.length||(join&&i===plan.sections[z].rows.length))return false;
 const order=(p)=>p[0]-z||p[1]-i;
 for(const a of ancestors){const p=positions.get(a);if(p&&(order(p)>0||(join&&order(p)===0)||(!join&&order(p)===0)))return false}
 for(const a of descendants){const p=positions.get(a);if(p&&(order(p)<0||(join&&order(p)===0)))return false}
 if(join){const tracks=new Set(plan.groups.get(k).map(id=>plan.track.get(id)));for(const g of plan.sections[z].rows[i]?.groups||[])if(g!==k&&plan.groups.get(g).some(id=>tracks.has(plan.track.get(id))))return false}
 return true;
}
function migrationTopo(plan){
 const incoming=new Map([...plan.groups.keys()].map(k=>[k,0]));
 for(const [a,targets] of plan.forward)for(const b of targets){if(plan.groupZone.get(a)>plan.groupZone.get(b))throw Error('Zachowane sekcje są sprzeczne z kolejnością. Skoryguj przypisania w GRAFIE.');incoming.set(b,incoming.get(b)+1)}
 const q=[...incoming].filter(([,n])=>!n).map(([k])=>k),ordered=[];
 for(let i=0;i<q.length;i++){const k=q[i];ordered.push(k);for(const b of plan.forward.get(k)){incoming.set(b,incoming.get(b)-1);if(!incoming.get(b))q.push(b)}}
 if(ordered.length!==plan.groups.size)throw Error('Sprzeczny porządek.');return ordered;
}
function migrationSeed(plan){
 // Pick a maximum chain of existing equality moments per section. A single
 // moment needs no relative ordering; incomparable moments remain pending.
 // Ties use stable topological/source order, not inferred chronology.
 const order=migrationTopo(plan),byZone=new Map();
 for(const k of order){const z=plan.groupZone.get(k);if(!byZone.has(z))byZone.set(z,[]);byZone.get(z).push(k)}
 for(const sec of plan.sections)sec.rows=[];
 for(const [z,keys] of byZone){
  const equal=keys.filter(k=>plan.groups.get(k).length>1),best=new Map();
  let end=null;
  for(const k of equal){
   const a=migrationReach(plan.back,k);let prev=null,length=1;
   for(const g of equal){if(g===k)break;const candidate=best.get(g);if(a.has(g)&&candidate.length+1>length){prev=g;length=candidate.length+1;}}
   best.set(k,{prev,length});if(end===null||length>best.get(end).length)end=k;
  }
  const anchors=new Set();for(let k=end;k!==null;k=best.get(k).prev)anchors.add(k);
  for(const k of keys){
   const a=migrationReach(plan.back,k),d=migrationReach(plan.forward,k),comparable=g=>g===k||a.has(g)||d.has(g);
   if(anchors.has(k)||keys.every(comparable))plan.sections[z].rows.push({id:plan.uid(),groups:[k]});
  }
 }
 migrationCheck(plan);return plan;
}
function migrationRange(plan,k,positions=migrationPositions(plan)){
 const z=plan.groupZone.get(k),a=migrationReach(plan.back,k),d=migrationReach(plan.forward,k),insert=[],join=[];
 // Find boundaries from already fixed ancestors/descendants, without creating new constraints.
 let lo=0,hi=plan.sections[z].rows.length;
 for(const n of a){const p=positions.get(n);if(p?.[0]===z)lo=Math.max(lo,p[1]+1);else if(p&&p[0]>z)return {z,insert,join}}
 for(const n of d){const p=positions.get(n);if(p?.[0]===z)hi=Math.min(hi,p[1]);else if(p&&p[0]<z)return {z,insert,join}}
 for(let i=lo;i<=hi;i++)insert.push(i);
 const tracks=new Set(plan.groups.get(k).map(id=>plan.track.get(id)));
 for(let i=lo;i<hi;i++)if(!plan.sections[z].rows[i].groups.some(g=>g!==k&&plan.groups.get(g).some(id=>tracks.has(plan.track.get(id)))))join.push(i);
 return {z,insert,join};
}
const migrationGraphKeys=['graphTrackOrders','graphRelations','graphDescription','graphChapters','graphChaptersVisible','graphChapterAssignments','graphChapterGapPlacement'];
function migrationGridBase(plan){
 const p=migrationClone(plan.source),archive={};
 for(const key of migrationGraphKeys){if(Object.hasOwn(p,key))archive[key]=p[key];delete p[key]}
 const old=p.migrationGraphArchive,prior=[...(Array.isArray(old?.inactiveRelations)?old.inactiveRelations:[]),...(Array.isArray(old?.graphRelations)?old.graphRelations:[])];
 const inactive=new Map();for(const r of prior)if(r&&typeof r.from==='string'&&typeof r.to==='string'&&['before','equal','sequence'].includes(r.type))inactive.set(JSON.stringify([r.type,r.from,r.to]),migrationClone(r));
 for(const r of archive.graphRelations||[])inactive.delete(JSON.stringify([r.type,r.from,r.to]));
 if(inactive.size)archive.inactiveRelations=[...inactive.values()];p.migrationGraphArchive=archive;
 p.boardMode='grid';p.selected=null;p.checks=[];return p;
}
function migrationToGrid(plan){
 migrationCheck(plan,true);const p=migrationGridBase(plan);p.chapters=plan.sections.map(s=>{
  const section=migrationClone(s);section.rows=s.rows.map(r=>({id:r.id,cells:Object.fromEntries(r.groups.flatMap(k=>plan.groups.get(k).map(id=>[plan.track.get(id),[id]])))}));
  if(!section.rows.length)section.rows=[{id:plan.uid(),cells:{}}];return section;
 });
 if(!p.chapters.length)p.chapters=[{id:plan.uid(),name:'',desc:'',rows:[{id:plan.uid(),cells:{}}]}];
 p.selected=null;p.checks=[];return p;
}
function migrationToWorkingGrid(plan){
 const pos=migrationPositions(plan),pending=[...plan.groups.keys()].filter(k=>!pos.has(k));
 if(!pending.length)return migrationToGrid(plan);
 // Keep the archival conversion independent from unresolved positions.
 const p=migrationGridBase(plan),topo=migrationTopo(plan),ranges=new Map(pending.map(k=>[k,migrationRange(plan,k,pos)]));
 p.chapters=plan.sections.map((sec,z)=>{
  const rows=[],remaining=topo.filter(k=>ranges.get(k)?.z===z);
  const add=(id,groups)=>rows.push({id,cells:Object.fromEntries(groups.flatMap(k=>plan.groups.get(k).map(e=>[plan.track.get(e),[e]])))});
  for(let i=0;i<=sec.rows.length;i++){
   const levels=[];for(const k of remaining.filter(k=>(ranges.get(k).insert[0]??0)===i)){
    const tracks=plan.groups.get(k).map(e=>plan.track.get(e)),ancestors=migrationReach(plan.back,k);let level=0;
    for(let j=0;j<levels.length;j++)if(levels[j].some(g=>ancestors.has(g)))level=j+1;
    while(levels[level]?.some(g=>plan.groups.get(g).some(e=>tracks.includes(plan.track.get(e)))))level++;
    (levels[level]??=[]).push(k);
   }
   for(const gs of levels)add(plan.uid(),gs);if(i<sec.rows.length)add(sec.rows[i].id,sec.rows[i].groups);
  }
  if(!rows.length)add(plan.uid(),[]);return {...migrationClone(sec),rows};
 });
 p.schemaVersion+=1;p.migrationWork={pending:pending.flatMap(k=>plan.groups.get(k)),groups:[...plan.groups.values()].map(ids=>[...ids]),orders:[...plan.orders.values()].map(ids=>[...ids]),before:(plan.source.graphRelations||[]).filter(r=>r.type==='before').map(r=>[r.from,r.to])};
 migrationConsumeFixedEquality(p);return p;
}
// Once a parallel group occupies a real grid row, the row alone defines equality.
// Keep singleton source identities for inherited order and archive compatibility.
function migrationConsumeFixedEquality(p){
 const w=p.migrationWork;if(!w)return false;const pending=new Set(w.pending);
 if(!w.groups.some(g=>g.length>1&&g.every(id=>!pending.has(id))))return false;
 w.groups=w.groups.flatMap(g=>g.length>1&&g.every(id=>!pending.has(id))?g.map(id=>[id]):[g]);return true;
}
// Infer only strict relations forced by inherited edges and explicitly fixed grid rows.
// Provisional row alignment is never evidence; fixed rows are contracted for inference only.
function migrationSettleForced(p,topology,uid,sectionIds){
 const q=topology(p),settled=new Set(),affected=new Set(sectionIds);
 for(const [z,sec] of q.sections.entries()){
  if(!affected.has(sec.id))continue;
  const keys=[...q.groups.keys()].filter(k=>q.groupZone.get(k)===z),pending=keys.filter(k=>q.pending.has(q.groups.get(k)[0]));if(!pending.length)continue;
  const fixed=sec.rows.filter(r=>r.groups.length),rep=new Map(keys.map(k=>[k,k]));
  // A stacked cell does not express a single common moment: avoid inferring from it.
  if(fixed.some(r=>{const tracks=r.groups.flatMap(k=>q.groups.get(k).map(id=>q.track.get(id)));return new Set(tracks).size!==tracks.length}))continue;
  for(const row of fixed)for(const k of row.groups)rep.set(k,row.groups[0]);
  const nodes=[...new Set(rep.values())],forward=new Map(nodes.map(k=>[k,new Set()])),back=new Map(nodes.map(k=>[k,new Set()]));
  const edge=(a,b)=>{if(a!==b){forward.get(a).add(b);back.get(b).add(a)}};
  for(const [a,b] of q.edges)if(rep.has(a)&&rep.has(b))edge(rep.get(a),rep.get(b));
  for(let i=1;i<fixed.length;i++)edge(fixed[i-1].groups[0],fixed[i].groups[0]);
  const incoming=new Map(nodes.map(k=>[k,back.get(k).size])),order=nodes.filter(k=>!incoming.get(k));
  for(let i=0;i<order.length;i++)for(const k of forward.get(order[i])){incoming.set(k,incoming.get(k)-1);if(!incoming.get(k))order.push(k)}
  if(order.length!==nodes.length)continue;
  const forced=new Set(pending.filter(k=>migrationReach(back,k).size+migrationReach(forward,k).size===nodes.length-1));
  if(!forced.size)continue;
  const ch=p.chapters[z],ids=new Set([...forced].flatMap(k=>q.groups.get(k)));
  // Existing fixed rows keep their identities and cells; unrelated provisional cards keep their rows.
  for(const row of ch.rows)for(const [t,items] of Object.entries(row.cells)){const kept=items.filter(id=>!ids.has(id));if(kept.length)row.cells[t]=kept;else delete row.cells[t];}
  ch.rows=ch.rows.filter(r=>Object.values(r.cells).some(a=>a.length));
  const fixedByKey=new Map(fixed.map(r=>[r.groups[0],r.id]));let cursor=0;
  for(const k of order){
   if(fixedByKey.has(k)){cursor=ch.rows.findIndex(r=>r.id===fixedByKey.get(k))+1;continue;}
   if(!forced.has(k))continue;
   const row={id:uid(),cells:Object.fromEntries(q.groups.get(k).map(id=>[q.track.get(id),[id]]))};
   ch.rows.splice(cursor++,0,row);for(const id of q.groups.get(k))settled.add(id);
  }
 }
 if(settled.size){p.migrationWork.pending=p.migrationWork.pending.filter(id=>!settled.has(id));migrationConsumeFixedEquality(p);topology(p);}
 return settled.size;
}
// Release only explicitly selected inherited constraints. Preserve the original archive.
function migrationReleaseConstraints(p,ids,split=false){
 const w=p.migrationWork,chosen=new Set(ids),original=new Set(w.groups.flat());
 const affected=[...chosen].filter(id=>original.has(id));
 w.before=w.before.filter(([a,b])=>!chosen.has(a)&&!chosen.has(b));
 w.orders=w.orders.map(order=>order.filter(id=>!chosen.has(id))).filter(order=>order.length);
 for(const id of affected)w.orders.push([id]);
 if(split)w.groups=w.groups.flatMap(group=>[group.filter(id=>!chosen.has(id)),...group.filter(id=>chosen.has(id)).map(id=>[id])]).filter(g=>g.length);
 return p;
}
function migrationToGraph(source,topology){
 const p=migrationClone(source),work=p.migrationWork,q=work&&topology?topology(source):null,orders=migrationOrders(p);
 if(work?.pending.length&&!q)throw Error('Brak walidatora nieosadzonych wydarzeń.');
 if(q){
  // Provisional rows are not moments. Insert pending groups in a valid order,
  // respecting all fixed positions and the inherited partial order.
  const pos=migrationPositions(q),topo=migrationTopo(q),byZone=new Map();
  for(const k of topo)if(!pos.has(k)){const r=migrationRange(q,k,pos);if(!r.insert.length)throw Error('Brak dopuszczalnego położenia.');const key=r.z+':'+r.insert[0];if(!byZone.has(key))byZone.set(key,[]);byZone.get(key).push(k);}
  for(const ids of orders.values())ids.length=0;
  const add=gs=>{for(const k of gs)for(const id of q.groups.get(k))orders.get(q.track.get(id)).push(id)};
  q.sections.forEach((sec,z)=>{for(let i=0;i<=sec.rows.length;i++){add(byZone.get(z+':'+i)||[]);if(i<sec.rows.length)add(sec.rows[i].groups)}});
 }
 if(work){delete p.migrationWork;p.schemaVersion-=1;}p.boardMode='graph';p.graphTrackOrders=Object.fromEntries(orders);p.graphRelations=[];p.graphChapters=[];p.graphChapterAssignments={};p.graphChapterGapPlacement={};p.graphChaptersVisible=true;
 for(const c of p.chapters){if(!c.migrationGap){const {rows,...ch}=c;p.graphChapters.push(migrationClone(ch))}}
 const equal=(ids)=>{for(let j=1;j<ids.length;j++)p.graphRelations.push({type:'equal',from:ids[0],to:ids[j]})};
 for(let i=0;i<p.chapters.length;i++){
  const c=p.chapters[i],after=p.chapters.slice(0,i).reverse().find(ch=>!ch.migrationGap)?.id??null,before=p.chapters.slice(i+1).find(ch=>!ch.migrationGap)?.id??null;
  for(const row of c.rows){const ids=Object.values(row.cells).flat(),fixed=ids.filter(id=>!q?.pending.has(id)),ambiguous=Object.values(row.cells).some(ids=>ids.filter(id=>!q?.pending.has(id)).length>1);
   for(const id of ids){if(c.migrationGap)p.graphChapterGapPlacement[id]={after,before};else p.graphChapterAssignments[id]=c.id}
   if(!ambiguous)equal(fixed);
  }
 }
 if(q){const linked=new Set(p.graphRelations.flatMap(r=>[r.from,r.to]));for(const ids of q.groups.values())if(ids.every(id=>q.pending.has(id))&&ids.some(id=>!linked.has(id)))equal(ids);for(const [from,to] of work.before)if(p.events[from]&&p.events[to])p.graphRelations.push({type:'before',from,to});}
 if(typeof p.migrationGraphArchive?.graphDescription==='string')p.graphDescription=p.migrationGraphArchive.graphDescription;
 p.selected=null;p.checks=[];return p;
}
function migrationRestoreSequences(graph,validate){
 const archive=graph.migrationGraphArchive;
 const original=Array.isArray(archive?.graphRelations)?archive.graphRelations.filter(r=>r?.type==='sequence'):[];
 const next=new Map(),sections=new Map();for(const ids of Object.values(graph.graphTrackOrders))for(let i=1;i<ids.length;i++)next.set(ids[i-1],ids[i]);
 for(const c of graph.chapters)for(const row of c.rows)for(const ids of Object.values(row.cells))for(const id of ids)sections.set(id,c.id);
 // Restore whole original chains, never a fragment of a broken chain.
 const outgoing=new Map(),incoming=new Set();for(const r of original){if(typeof r.from!=='string'||typeof r.to!=='string')continue;outgoing.set(r.from,r);incoming.add(r.to)}
 const candidates=[];for(const [from] of outgoing){if(incoming.has(from))continue;const seen=new Set(),chain=[];let id=from;while(outgoing.has(id)&&!seen.has(id)){seen.add(id);const r=outgoing.get(id);chain.push(r);id=r.to;}
  if(chain.length&&!seen.has(id)&&chain.every(r=>next.get(r.from)===r.to&&sections.get(r.from)===sections.get(r.to)))candidates.push(...chain.map(r=>({type:'sequence',from:r.from,to:r.to})));}
 const result=migrationClone(graph);result.graphRelations.push(...candidates);
 try{validate(result);return {project:result,restored:candidates.length,total:original.length}}catch{return {project:graph,restored:0,total:original.length}}

}
// DM_MIGRATION_END

// DM_MIGRATION_WIRE_LAYOUT_BEGIN
// Presentation lanes only. A linked group reserves the whole interval between
// its visible members; unrelated tiles may share a lane only outside that span.
function migrationWireLanes(items){
 const groups=new Map();
 for(const item of items){const key=item.pending?item.group:item.id;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(item);}
 const entries=[...groups.values()].map(members=>({members,left:Math.min(...members.map(m=>m.col)),right:Math.max(...members.map(m=>m.col)),pending:members.some(m=>m.pending)}));
 if(!entries.some(g=>g.left!==g.right))return null;
 entries.sort((a,b)=>Number(a.pending)-Number(b.pending)||a.left-b.left||a.right-b.right);
 const lanes=[],byId=new Map();
 for(const g of entries){let n=lanes.findIndex(lane=>lane.every(other=>g.right<other.left||g.left>other.right));if(n<0){n=lanes.length;lanes.push([]);}lanes[n].push(g);for(const m of g.members)byId.set(m.id,n);}
 return {count:lanes.length,byId};
}
// DM_MIGRATION_WIRE_LAYOUT_END

function migrationLayoutWireRows(board,groupById,horizontal){
 const rows=new Map(),cells=[...board.querySelectorAll('[data-slot]')],tracks=new Map();
 for(const cell of cells){const track=cell.dataset.track;if(!tracks.has(track))tracks.set(track,tracks.size);if(!rows.has(cell.dataset.row))rows.set(cell.dataset.row,[]);rows.get(cell.dataset.row).push(cell);}
 const widths=new Map();
 for(const [id,row] of rows){
  const items=row.flatMap(cell=>[...cell.querySelectorAll('.tile[data-event]')].map(tile=>({id:tile.dataset.event,group:groupById.get(tile.dataset.event)||tile.dataset.event,col:tracks.get(cell.dataset.track),pending:tile.hasAttribute('data-mig-unplaced'),tile})));
  const layout=migrationWireLanes(items);
  // One band also aligns unequal-height linked cards when a cell contains a stack.
  const active=layout&&layout.count>1;
  const laneWidth=dmCssLength('--dm-grid-migration-lane-width'),laneGap=dmCssLength('--dm-grid-migration-lane-gap');
  const sizes=active?Array(layout.count).fill(horizontal?laneWidth:0):[];
  if(active&&!horizontal)for(const m of items){const n=layout.byId.get(m.id);sizes[n]=Math.max(sizes[n],Math.ceil(m.tile.offsetHeight)+laneGap);}
  if(active&&horizontal)widths.set(id,sizes.length*laneWidth+(sizes.length-1)*laneGap+dmCssLength('--dm-grid-migration-lane-insets'));
  for(const cell of row){
   cell.classList.toggle('dm-mig-wire-cell',!!active);
   cell.classList.toggle('dm-mig-wire-flip-cell',!!active&&horizontal);
   if(active){cell.style.setProperty('--dm-mig-lanes',sizes.map(n=>n+'px').join(' '));if(horizontal)cell.style.setProperty('--dm-mig-cell-width',widths.get(id)+'px');}
   else{cell.style.removeProperty('--dm-mig-lanes');cell.style.removeProperty('--dm-mig-cell-width');}
  }
  for(const m of items){if(active)m.tile.style.setProperty('--dm-mig-lane',String(layout.byId.get(m.id)+1));else m.tile.style.removeProperty('--dm-mig-lane');}
 }
 if(horizontal)for(const flip of board.querySelectorAll('.flip-cells')){
  const columns=[...flip.children].map(cell=>cell.hasAttribute('data-slot')?(widths.get(cell.dataset.row)||dmCssLength('--dm-grid-flip-cell-width'))+'px':'var(--dm-grid-flip-gap-width)');
  if(widths.size)flip.style.setProperty('--dm-mig-flip-cols',columns.join(' '));else flip.style.removeProperty('--dm-mig-flip-cols');
 }
}


function decorateMigrationBoard(appRoot,app,plan,draft,previewRows,groupById,selected,ranges,pos,relations){
  appRoot.querySelectorAll('.dm-mig-ranges,.dm-mig-wires').forEach(n=>n.remove());
  appRoot.querySelectorAll('[data-mig-original-title]').forEach(n=>{const title=n.dataset.migOriginalTitle;if(title)n.title=title;else n.removeAttribute('title');delete n.dataset.migOriginalTitle});
  appRoot.querySelectorAll('[data-mig-zone]').forEach(n=>{for(const a of ['data-mig-zone','data-mig-index','data-mig-join','data-mig-allowed'])n.removeAttribute(a)});
  appRoot.querySelectorAll('.chapter .tile[data-event]').forEach(tile=>{const k=groupById.get(tile.dataset.event);if(!k)return;tile.dataset.migGroup=k;tile.removeAttribute('data-mig-unplaced');tile.classList.toggle('dm-mig-ghost',!pos.has(k));tile.classList.toggle('dm-mig-picked',selected===k&&!pos.has(k));if(!pos.has(k)){tile.dataset.migUnplaced='';const r=ranges.get(k);tile.dataset.migOriginalTitle=tile.getAttribute('title')||'';tile.title='Dopuszczalne pozycje: '+(r.insert[0]+1)+'–'+(r.insert.at(-1)+1);}});
  // Preserve the real grid cells and gaps as the only destinations. Preview rows are insertion slots, never equality commitments.
  for(const ch of appRoot.querySelectorAll('.chapter[data-chapter]')){
   const c=draft.chapters.find(c=>c.id===ch.dataset.chapter);if(!c)continue;
   const z=plan.sections.findIndex(s=>s.id===c.id),board=ch.querySelector('.board-shift');if(!board)continue;
   for(const el of board.querySelectorAll('[data-slot],[data-gap]')){
    const gap=el.hasAttribute('data-gap'),r=gap?previewRows.get(c.rows[Number(el.dataset.at)]?.id):previewRows.get(el.dataset.row);
    const i=r?.index??plan.sections[z].rows.length,join=!gap&&!r?.ghost;
    el.dataset.migZone=z;el.dataset.migIndex=i;if(join)el.dataset.migJoin='';
    if(selected&&!pos.has(selected)&&plan.groups.get(selected)?.some(id=>plan.track.get(id)===el.dataset.track)&&migrationCandidate(plan,selected,z,i,join,pos))el.dataset.migAllowed='';
   }

  }
  // Fixed groups already share a committed grid row; only provisional groups need wires.
  const equalEdges=relations.filter(r=>r.type==='equal'&&!pos.has(groupById.get(r.from)));
  const currentRanges=(board)=>{
   const z=plan.sections.findIndex(s=>s.id===board.closest('.chapter')?.dataset.chapter);
   const picked=board.querySelector('.dm-mig-picked')?.dataset.migGroup||appRoot.querySelector('.dm-mig-picked')?.dataset.migGroup;
   // One isolated background plane: row stacking contexts and their tiles must paint above every range.
   const layer=document.createElement('div');layer.className='dm-mig-ranges';layer.setAttribute('aria-hidden','true');
   for(const k of [...ranges.keys()].filter(k=>ranges.get(k).z===z))for(const id of plan.groups.get(k)){
    const t=plan.track.get(id),range=ranges.get(k),nodes=[...board.querySelectorAll('[data-mig-zone]')].filter(el=>el.dataset.track===t&&(el.hasAttribute('data-mig-join')?range.join:range.insert).includes(Number(el.dataset.migIndex)));
    if(!nodes.length)continue;const scale=board.currentCSSZoom||1,br=board.getBoundingClientRect(),rects=nodes.map(n=>n.getBoundingClientRect());
    const top=Math.min(...rects.map(r=>r.top)),bottom=Math.max(...rects.map(r=>r.bottom)),rect=dmLayoutRect({top,left:rects[0].left,width:rects[0].width,height:bottom-top},br,scale);
    const zone=document.createElement('div');zone.className='dm-mig-range'+(picked===k?' dm-mig-range-active':'');zone.dataset.migRange=k;zone.setAttribute('aria-hidden','true');Object.assign(zone.style,{top:rect.top+'px',left:rect.left+'px',width:rect.width+'px',height:rect.height+'px'});layer.append(zone);
   }
   const previous=board.querySelector('.dm-mig-ranges');if(previous)previous.replaceWith(layer);else board.append(layer);
  };
  const wireBoards=[...appRoot.querySelectorAll('.chapter .board-shift')];
  let paintQueued=0,painting=false;
  let mutationObserver=null;
  const resizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(()=>queueWirePaint()):null;
  const observedTiles=new WeakSet();
  function syncObservedTiles(){
   if(!resizeObserver)return;
   for(const board of wireBoards){
    resizeObserver.observe(board);
    for(const tile of board.querySelectorAll('.tile[data-event]')){
     if(observedTiles.has(tile))continue;
     observedTiles.add(tile);
     resizeObserver.observe(tile);
    }
   }
  }
  function queueWirePaint(){
   if(paintQueued||painting)return;
   paintQueued=requestAnimationFrame(()=>{paintQueued=0;paintWires();});
  }
  function paintWires(reflow=true){
   if(!app.isConnected)return;
   painting=true;
   try{
    const ns='http://www.w3.org/2000/svg',endpointRadius=dmCssLength('--dm-migration-wire-end-radius');
    for(const board of wireBoards){
     board.querySelector('.dm-mig-wires')?.remove();
     if(!board.isConnected||!board.getBoundingClientRect().width)continue;
     if(reflow)migrationLayoutWireRows(board,groupById,draft.orientation==='horizontal');
     if(reflow)currentRanges(board);
     const tiles=new Map([...board.querySelectorAll('.tile[data-event]')].map(t=>[t.dataset.event,t]));
     const scale=board.currentCSSZoom||1,br=board.getBoundingClientRect(),svg=document.createElementNS(ns,'svg');
     svg.setAttribute('class','dm-mig-wires');svg.setAttribute('aria-hidden','true');
     for(const rel of equalEdges){
      const a=tiles.get(rel.from),b=tiles.get(rel.to);if(!a||!b)continue;
      const horizontal=draft.orientation==='horizontal',axes=rect=>horizontal?{left:rect.top,right:rect.bottom,top:rect.left,bottom:rect.right}:rect;
      let x=axes(a.getBoundingClientRect()),y=axes(b.getBoundingClientRect());if(x.left>y.left)[x,y]=[y,x];
      const top=Math.max(x.top,y.top),bottom=Math.min(x.bottom,y.bottom);if(bottom<=top||y.left<=x.right)continue;
      const mid=(top+bottom)/2;
      // A wire must stay straight; visual lanes keep other cards outside its span.
      const collision=[...tiles.values()].some(tile=>{if(tile===a||tile===b||groupById.get(tile.dataset.event)===groupById.get(rel.from))return false;const bounds=tile.getBoundingClientRect();if(!bounds.width||!bounds.height)return false;const badge=tile.querySelector('.tile-index')?.getBoundingClientRect();const r=axes(badge?.width&&badge?.height?{left:Math.min(bounds.left,badge.left),right:Math.max(bounds.right,badge.right),top:Math.min(bounds.top,badge.top),bottom:Math.max(bounds.bottom,badge.bottom)}:bounds);return r.left<y.left&&r.right>x.right&&r.top<mid+endpointRadius*scale&&r.bottom>mid-endpointRadius*scale;});
      if(collision)continue;
      const relKey=rel.from+'|'+rel.to;
      const points=[[x.right,mid],[y.left,mid]].map(([u,v])=>horizontal?[(v-br.left)/scale,(u-br.top)/scale]:[(u-br.left)/scale,(v-br.top)/scale]);
      const wire=document.createElementNS(ns,'line');
      for(const [key,value] of Object.entries({x1:points[0][0],y1:points[0][1],x2:points[1][0],y2:points[1][1]}))wire.setAttribute(key,value);
      wire.dataset.migEqual=relKey;svg.append(wire);
      for(const endpoint of [x.right,y.left]){
       const dot=document.createElementNS(ns,'circle');
       dot.setAttribute('cx',((horizontal?mid:endpoint)-br.left)/scale);
       dot.setAttribute('cy',((horizontal?endpoint:mid)-br.top)/scale);
       dot.setAttribute('r',String(endpointRadius));
       dot.dataset.migEndpoint=relKey;
       svg.append(dot);
      }
     }
     if(svg.childElementCount)board.append(svg);
    }
   }finally{
    painting=false;
    syncObservedTiles();
   }
  }
  paintWires();
  // During structural FLIP the wires follow the actual animated tile rectangles.
  // Do not change the migration solver or committed positions on animation frames.
  let disposed=false,motionFrame=requestAnimationFrame(function followMotion(){
   if(disposed||!app.isConnected)return;
   const active=app.getAnimations({subtree:true}).some(a=>a.id==='dm-board-movement'&&a.playState==='running');
   if(active){if(equalEdges.length)paintWires(false);motionFrame=requestAnimationFrame(followMotion);}
   else queueWirePaint();
  });
  if(typeof MutationObserver==='function'){
   mutationObserver=new MutationObserver(mutations=>{
    let relevant=false;
    for(const m of mutations){
     if(m.type==='childList'){
      const nodes=[...m.addedNodes,...m.removedNodes];
      if(nodes.every(n=>n.nodeType===1&&n.matches?.('.dm-mig-wires,.dm-mig-ranges')))continue;
      relevant=true;break;
     }
    }
    if(relevant)queueWirePaint();
   });
   for(const board of wireBoards)mutationObserver.observe(board,{childList:true,subtree:true});
  }
  return {disconnect(){disposed=true;cancelAnimationFrame(motionFrame);if(paintQueued)cancelAnimationFrame(paintQueued);resizeObserver?.disconnect();mutationObserver?.disconnect();}};
}
let workingMigrationObserver=null,workingMigrationSelection=null;
function workingMigrationGuard(){
 const st=__dmImports['06-core-state'],p=st.state;if(!p?.migrationWork)return;
 p.migrationWork.pending=p.migrationWork.pending.filter(id=>Object.hasOwn(p.events,id));
 try{__dmImports['05-validation'].migrationWorkingTopology(p);migrationConsumeFixedEquality(p)}catch(err){
  const h=__dmImports['08-history-state'];let previous=null;try{previous=JSON.parse(__dmImports["07-history-codec"].materializeHistory(h.history,h.historyIndex));if(previous.projectId!==p.projectId||!previous.migrationWork)previous=null;else __dmImports['05-validation'].migrationWorkingTopology(previous)}catch{previous=null}
  if(!previous){throw err}
  const meta=Object.fromEntries(['activeTimeMs','totalTimeMs','lastJsonExportAt','jsonSavedFingerprint','jsonBackupDirty','jsonDirtySince','selected','checks'].filter(k=>Object.hasOwn(p,k)).map(k=>[k,p[k]]));st.state={...previous,...meta};migrationConsumeFixedEquality(st.state);workingMigrationSelection=null;
  __dmImports['10-validation-storage'].toast(err.message,'critical');return true;
 }
}
function workingMigrationPlan(p){const q=__dmImports['05-validation'].migrationWorkingTopology(p);q.uid=__dmImports['00-core'].uid;return q}
function workingMigrationRows(p,q){
 const map=new Map();p.chapters.forEach((c,z)=>{let i=0;for(const r of c.rows){const fixed=q.sections[z].rows[i]?.id===r.id;map.set(r.id,{z,index:i,ghost:!fixed});if(fixed)i++}});return map;
}
function workingMigrationCanRelease(p,id){const w=p.migrationWork;return !!id&&(w.groups.some(g=>g.filter(e=>p.events[e]).length>1&&g.includes(id))||w.orders.some(g=>g.filter(e=>p.events[e]).length>1&&g.includes(id))||w.before.some(([a,b])=>(a===id&&p.events[b])||(b===id&&p.events[a])));}
function renderWorkingMigration(){
 workingMigrationObserver?.disconnect();workingMigrationObserver=null;
 const p=__dmImports['06-core-state'].state,root=__dmImports['00-core'].root,app=root.querySelector('.app');if(!app||!p?.migrationWork){workingMigrationSelection=null;return;}
 const plan=workingMigrationPlan(p),pos=migrationPositions(plan),selected=plan.groupById.get(workingMigrationSelection),ranges=new Map([...plan.groups.keys()].filter(k=>!pos.has(k)).map(k=>[k,migrationRange(plan,k,pos)]));
 app.classList.add('dm-inline-migration','dm-working-migration');app.querySelector('.dm-working-mig-bar')?.remove();
 const bar=document.createElement('section');bar.className='dm-inline-mig-bar dm-working-mig-bar';bar.innerHTML=`<div class="dm-inline-mig-main"><strong>MIGRACJA DO SIATKI</strong><span class="dm-mig-count">Nieosadzone: ${p.migrationWork.pending.length}</span><button type="button" class="btn" data-working-mig-unplace ${selected&&pos.has(selected)?'':'disabled'}>Zwolnij osadzenie</button><button type="button" class="btn" data-working-mig-release ${workingMigrationCanRelease(p,workingMigrationSelection)?'':'disabled'}>Zwolnij powiązania</button><button type="button" class="btn" data-working-mig-finish ${p.migrationWork.pending.length?'disabled':''}>Zakończ migrację</button></div>`;app.querySelector('.toolbar').after(bar);
 const equalEdges=(p.migrationGraphArchive?.graphRelations||[]).filter(r=>r.type==='equal'&&p.events[r.from]&&p.events[r.to]&&plan.groupById.get(r.from)===plan.groupById.get(r.to));
 const adjacency=new Map();for(const {from,to} of equalEdges){if(!adjacency.has(from))adjacency.set(from,[]);if(!adjacency.has(to))adjacency.set(to,[]);adjacency.get(from).push(to);adjacency.get(to).push(from);}
 for(const ids of plan.groups.values()){const reached=new Set(),visit=id=>{const queue=[id];reached.add(id);for(let i=0;i<queue.length;i++)for(const n of adjacency.get(queue[i])||[])if(!reached.has(n)){reached.add(n);queue.push(n)}};visit(ids[0]);for(const id of ids)if(!reached.has(id)){equalEdges.push({type:'equal',from:ids[0],to:id});visit(id);}}
 workingMigrationObserver=decorateMigrationBoard(root,app,plan,p,workingMigrationRows(p,plan),plan.groupById,selected,ranges,pos,equalEdges);
}
function workingMigrationHighlight(id){const p=__dmImports['06-core-state'].state;if(!p?.migrationWork)return;workingMigrationSelection=id;const q=workingMigrationPlan(p),pos=migrationPositions(q),k=q.groupById.get(workingMigrationSelection);if(k){const a=migrationReach(q.back,k),d=migrationReach(q.forward,k),tracks=new Set(q.groups.get(k).map(id=>q.track.get(id)));for(const n of __dmImports['00-core'].root.querySelectorAll('.tile[data-mig-group]'))n.classList.toggle('dm-mig-picked',n.dataset.migGroup===k&&!pos.has(k));for(const n of __dmImports['00-core'].root.querySelectorAll('[data-mig-range]'))n.classList.toggle('dm-mig-range-active',n.dataset.migRange===k);for(const n of __dmImports['00-core'].root.querySelectorAll('[data-mig-zone]')){const allowed=tracks.has(n.dataset.track)&&migrationCandidate(q,k,Number(n.dataset.migZone),Number(n.dataset.migIndex),n.hasAttribute('data-mig-join'),pos,a,d);n.toggleAttribute('data-mig-allowed',!pos.has(k)&&allowed)}const btn=__dmImports['00-core'].root.querySelector('[data-working-mig-unplace]');if(btn)btn.disabled=!pos.has(k);const release=__dmImports['00-core'].root.querySelector('[data-working-mig-release]');if(release)release.disabled=!workingMigrationCanRelease(p,id)}}
function workingMigrationClick(e){
 const st=__dmImports['06-core-state'],p=st.state;if(!p?.migrationWork)return false;
 if(e.target.closest('[data-working-mig-finish]')){if(!p.migrationWork.pending.length){delete p.migrationWork;p.schemaVersion-=1;workingMigrationSelection=null;render()}return true}
 if(e.target.closest('[data-working-mig-release]')){const id=workingMigrationSelection;if(id&&p.events[id]&&workingMigrationCanRelease(p,id)&&window.confirm('Zwolnić odziedziczone powiązania wybranego wydarzenia? Oryginalne dane pozostaną w archiwum.')){const copy=migrationClone(p);migrationReleaseConstraints(copy,[id],true);__dmImports['05-validation'].migrationWorkingTopology(copy);st.state=copy;render();}return true;}
 if(e.target.closest('[data-working-mig-unplace]')){
  const q=workingMigrationPlan(p),k=q.groupById.get(workingMigrationSelection);if(!k)return true;
  const ids=q.groups.get(k);p.migrationWork.pending=[...new Set([...p.migrationWork.pending,...ids])];workingMigrationSelection=null;render();return true;
 }
 const tile=e.target.closest('.chapter .tile[data-event]');if(tile){workingMigrationHighlight(tile.dataset.event);return false}
 const cell=e.target.closest('[data-mig-zone][data-mig-allowed]');if(cell&&workingMigrationSelection){
  const ch=p.chapters[Number(cell.dataset.migZone)],target=cell.hasAttribute('data-mig-join')?{ch:ch.id,row:cell.dataset.row,track:cell.dataset.track}:{ch:ch.id,index:cell.hasAttribute('data-gap')?Number(cell.dataset.at):ch.rows.findIndex(r=>r.id===cell.dataset.row),track:cell.dataset.track,gap:true};
  return moveWorkingMigration(workingMigrationSelection,target);
 }
 workingMigrationSelection=null;for(const n of __dmImports['00-core'].root.querySelectorAll('[data-mig-allowed]'))n.removeAttribute('data-mig-allowed');for(const n of __dmImports['00-core'].root.querySelectorAll('.dm-mig-range-active,.dm-mig-picked'))n.classList.remove('dm-mig-range-active','dm-mig-picked');const btn=__dmImports['00-core'].root.querySelector('[data-working-mig-unplace]');if(btn)btn.disabled=true;const release=__dmImports['00-core'].root.querySelector('[data-working-mig-release]');if(release)release.disabled=true;return false;
}
function moveWorkingMigration(id,target){
 const st=__dmImports['06-core-state'],p=st.state;if(!p?.migrationWork)return false;
 const q=workingMigrationPlan(p),k=q.groupById.get(id);if(!k)return false;
 try{
  const z=p.chapters.findIndex(c=>c.id===target.ch);if(z<0||!p.tracks.some(t=>t.id===target.track))throw Error('Nie istnieje miejsce docelowe.');
  const copy=migrationClone(p),dest=copy.chapters[z],source=copy.chapters[q.groupZone.get(k)],all=q.groups.get(k),split=all.length>1&&target.track!==q.track.get(id);
  if(!q.pending.has(id)&&!target.gap&&source===dest&&target.track===q.track.get(id)&&source.rows[q.loc.get(id)[1]]?.id===target.row)return true;
  if(split&&!window.confirm('Przeniesienie do innego wątku rozdzieli grupę równoległą. Kontynuować?'))return true;
  const ids=split?[id]:all,moving=new Set(ids),trackOf=e=>e===id?target.track:q.track.get(e),targetRow=target.gap?null:dest.rows.find(r=>r.id===target.row);
  if(!target.gap&&!targetRow)throw Error('Nie istnieje wiersz.');
  if(split)copy.migrationWork.groups=copy.migrationWork.groups.flatMap(group=>group.includes(id)?[group.filter(e=>e!==id),[id]].filter(g=>g.length):[group]);
  const rowMap=workingMigrationRows(p,q),occupied=targetRow&&ids.some(e=>(targetRow.cells[trackOf(e)]||[]).some(x=>!moving.has(x)));
  const join=!!targetRow&&!rowMap.get(targetRow.id)?.ghost&&!target.overTile&&!occupied;
  let index=target.gap?target.index:dest.rows.indexOf(targetRow)+((target.overTile&&!target.before)||occupied&&!target.before?1:0);
  index=Math.max(0,Math.min(dest.rows.length,index));
  for(const r of source.rows)for(const [t,items] of Object.entries(r.cells)){r.cells[t]=items.filter(e=>!moving.has(e));if(!r.cells[t].length)delete r.cells[t]}
  const row=join?targetRow:{id:__dmImports['00-core'].uid(),cells:{}};if(!join)dest.rows.splice(index,0,row);for(const e of ids)row.cells[trackOf(e)]=[e];
  for(const c of new Set([source,dest])){c.rows=c.rows.filter(r=>Object.values(r.cells).some(a=>a.length));if(!c.rows.length)c.rows=[{id:__dmImports['00-core'].uid(),cells:{}}];}
  copy.migrationWork.pending=copy.migrationWork.pending.filter(e=>!moving.has(e));
  migrationConsumeFixedEquality(copy);
  const validate=__dmImports['05-validation'].migrationWorkingTopology;
  try{validate(copy)}catch{
   const released=migrationClone(copy);migrationReleaseConstraints(released,ids,false);validate(released);
   if(!window.confirm('Zmiana narusza odziedziczoną chronologię. Zwolnić ograniczenia przed/po i kolejności przenoszonych wydarzeń?'))return true;
   copy.migrationWork=released.migrationWork;
  }
  migrationSettleForced(copy,validate,__dmImports['00-core'].uid,[source.id,dest.id]);
  st.state=copy;workingMigrationSelection=null;st.selected={type:'event',id};render({gridAnchor:gridActionAnchor("e:"+id)});return true;
 }catch(err){__dmImports['10-validation-storage'].toast(err.message,'critical');return true;}
}

// Illustrative comparison only: the same nine events and one explicit synchronisation.
function newProjectTypePreview(type){
 const grid=type==='grid',tracks=['A','B','C'],palette={A:'var(--dm-preview-track-a)',B:'var(--dm-preview-track-b)',C:'var(--dm-preview-track-d)'};
 // Local illustrative units, not board CSS px or solver geometry.
 const laneW=90,inset=7,nodeInset=3,nodeH=28,step=nodeH+inset,rows=6,top=28;
 const nodeW=laneW-2*nodeInset,bottom=top+rows*step,right=inset+tracks.length*laneW;
 const laneX=i=>inset+i*laneW,nodeX=id=>laneX(tracks.indexOf(id[0]))+nodeInset;
 const nodes=grid
  ?[['A1',0],['A2',2],['A3',5],['B1',1],['B2',5],['C1',1],['C2',2],['C3',3],['C4',4]].map(([id,row])=>[id,top+4+step*row])
  :[['A1',51],['A2',115],['A3',208],['B1',77],['B2',168],['C1',32],['C2',115],['C3',155],['C4',183]];
 const rects=nodes.map(([id,y])=>{const track=id[0],x=nodeX(id),joined=!grid&&['C3','C4'].includes(id),uncertain=!grid&&!['A2','C2'].includes(id);return `<rect data-preview-event="${id}" x="${x}" y="${y}" width="${nodeW}" height="${nodeH}" rx="${joined?0:4}" fill="${palette[track]}" stroke="var(--dm-color-frame-dark)" ${uncertain?'stroke-dasharray="4 2"':''}/><text x="${x+nodeW/2}" y="${y+18}" text-anchor="middle" fill="var(--dm-color-chapter-dark)">${id}</text>`}).join('');
 const vertical=i=>`M${laneX(i)} ${top}V${bottom}`;
 const rails=grid
  ?`<path d="${Array.from({length:rows-1},(_,i)=>`M${inset} ${top+step*(i+1)}H${right}`).join(' ')} ${tracks.slice(1).map((_,i)=>vertical(i+1)).join(' ')}"/>`
  :`<path stroke-dasharray="1 5" d="${Array.from({length:tracks.length+1},(_,i)=>vertical(i)).join(' ')}"/>`;
 const from=nodeX('A2')+nodeW,to=nodeX('C2'),y=nodes.find(([id])=>id==='A2')[1]+nodeH/2;
 const graphLinks=grid?'':`<path data-preview-equal="A2 C2" d="M${from} ${y}H${to}" stroke="currentColor"/>${[from,to].map(cx=>`<circle cx="${cx}" cy="${y}" r="2.5" fill="currentColor"/>`).join('')}`;
 return `<svg class="dm-new-type-preview" viewBox="0 0 ${right+inset} ${bottom+6}" aria-hidden="true" focusable="false"><g text-anchor="middle" fill="currentColor">${tracks.map((name,i)=>`<text x="${laneX(i)+laneW/2}" y="20">WĄTEK ${name}</text>`).join('')}</g><g stroke="currentColor" class="dm-preview-guides" fill="none">${rails}</g>${rects}${graphLinks}</svg>`;
}
function migrationTypeComparison(source,target,label){
 const figure=type=>`<figure class="dm-migration-type-example" data-migration-preview="${type}"><figcaption>${label(type)}</figcaption>${newProjectTypePreview(type)}</figure>`;
 return `<div class="dm-migration-type-comparison" role="group" aria-label="Przykładowa zmiana układu">${figure(source)}<span class="dm-migration-type-arrow" aria-hidden="true">→</span>${figure(target)}</div>`;
}
let migrationDialog=null;
function openMigrationDialog(kind='migration'){
 if(migrationDialog||workspaceSwitchBusy)return;
 const core=__dmImports['00-core'],store=__dmImports['10-validation-storage'],status=__dmImports['09-storage-state'];
 const priorFocus=document.activeElement;document.activeElement?.blur?.();interactionSuspendGestures();
 const source=status.projectSnapshot(),target=source.boardMode==='graph'?'grid':'graph',esc=core.esc, label=core.workspaceLabel;
 const migrating=kind==='migration';
 const comparison=migrating?migrationTypeComparison(source.boardMode,target,label):'';
 if(migrating&&!dmTestSession)status.latchJsonBackupChange(source);
 const dlg=document.createElement('dialog');dlg.className='dm-migration-dialog';dlg.setAttribute('aria-labelledby','dm-migration-title');
 let busy=false,preview=null,sequencePreview=null;
 const sourceFingerprint=status.projectFingerprint(source);
 const getTargetFingerprint=type=>core.workspaceMemory[type]?.state?status.projectFingerprint(status.projectSnapshot(core.workspaceMemory[type].state)):null;
 const targetFingerprints=Object.fromEntries(core.PROJECT_TYPES.map(t=>[t,t===source.boardMode?sourceFingerprint:getTargetFingerprint(t)]));
 const targetNames=Object.fromEntries(core.PROJECT_TYPES.map(t=>[t,t===source.boardMode?source.projectName:core.workspaceMemory[t]?.state?.projectName||'pusty slot']));
 function close(){if(busy)return;migrationDialog=null;dlg.close();dlg.remove();if(priorFocus?.isConnected)priorFocus.focus();}
 dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
 const message=t=>{const box=dlg.querySelector('[data-mig-status]');if(box)box.textContent=t};
 function draw(){
  const consent=dlg.querySelector('[data-mig-consent]')?.checked;
  const title=migrating?'MIGRACJA: '+label(source.boardMode)+' → '+label(target):'NOWY PROJEKT';
  let content,destination;
  if(migrating){
   const total=Object.keys(source.events).length,remaining=preview.migrationWork?.pending.length??0;
   const manual=remaining?`Pozostałe trzeba ustawić ręcznie (${remaining}).`:'Migracja jest bezkonfliktowa.';
   content=`<p data-mig-summary>Automatycznie przeniesiemy ${total-remaining} z ${total} wydarzeń. ${manual}</p>
    ${!dmTestSession&&source.jsonBackupDirty?'<p>Projekt ma zmiany, których jeszcze nie zapisano do pliku.</p>':''}
    <p>Zalecamy zapisanie projektu do pliku przed migracją.</p>`;
   if(target==='graph'){
    const multiple=source.chapters.reduce((n,c)=>n+c.rows.filter(row=>Object.values(row.cells).some(ids=>ids.length>1)).length,0);
    const restore=dlg.querySelector('[data-mig-sequences]')?.checked??Boolean(sequencePreview.restored);
    content+=`<p>Wspólne wiersze staną się połączeniami równoległymi. GRAF zachowa kolejność w wątkach i przypisania rozdziałowe. Ustalenie kolejności pomiędzy niezależnymi wątkami pozostanie otwarte, a metadane pozostaną w archiwum.</p>
     ${source.migrationWork?'<p>GRAF zachowa aktywne relacje źródłowe. Robocze wiersze nie utworzą nowych połączeń równoległych.</p>':''}
     ${multiple?`<p>Wiersze z kilkoma kafelkami w jednym wątku zachowają kolejność bez narzucania równoczesności (${multiple}).</p>`:''}
     ${sequencePreview.total?`<label><input type="checkbox" data-mig-sequences ${sequencePreview.restored?(restore?'checked':''):'disabled'}> Przywróć zgodne archiwalne sekwencje (${sequencePreview.restored} z ${sequencePreview.total} połączeń).</label>`:''}`;
   }
   destination=dmTestSession?'Tryb demonstracyjny: bez zapisu.':'Projekt źródłowy pozostanie w swoim slocie jako kopia sprzed migracji. Docelowy slot: '+esc(targetNames[target])+'.';
  }else{
   const selectedType=dlg.querySelector('input[name=dm-new-type]:checked')?.value??source.boardMode;
   const choices=['graph','grid'].map(type=>`<label class="dm-new-type-option"><span class="dm-new-type-heading"><input type="radio" name="dm-new-type" value="${type}" ${selectedType===type?'checked':''} aria-describedby="dm-new-${type}-desc"><strong>${label(type)}</strong></span>${newProjectTypePreview(type)}<span class="dm-new-type-description" id="dm-new-${type}-desc">${type==='graph'?'Kolejność w każdym wątku, relacje i sekwencje. Nie musisz ustalać całej chronologii.':'Wspólne wiersze ustalają równoczesność, a ich kolejność – chronologię wszystkich wątków.'}</span></label>`).join('');
   content=`<fieldset class="dm-new-types"><legend>Typ projektu</legend><div class="dm-new-type-options">${choices}</div></fieldset><p class="dm-new-migration-note">W dowolnej chwili możesz zmienić typ projektu przez <strong>Opcje → Migracja</strong>. Przed migracją zalecamy zapisanie projektu do pliku.</p>`;
   destination=dmTestSession?(dmDemoHasOwnProject?'Tryb demonstracyjny: bez zapisu.':'Powstanie nowy projekt roboczy. FENIKS nie zostanie zapisany.'):'Nowy projekt zastąpi wybrany slot: GRAF – '+esc(targetNames.graph)+', SIATKA – '+esc(targetNames.grid)+'.';
  }
  dlg.innerHTML=`<header><h2 id="dm-migration-title">${title}</h2></header>${comparison}${content}
   <p class="dm-mig-destination">${destination}</p>
   ${dmTestSession?'':`<label class="dm-mig-confirm-label"><input type="checkbox" data-mig-consent ${consent?'checked':''}> Akceptuję zastąpienie projektu w slocie docelowym (dotychczasowy stan zachowuje mechanizm kopii awaryjnych).</label>`}
   <p role="status" aria-live="polite" data-mig-status></p>
   <footer><button type="button" data-mig-cancel autofocus>Anuluj</button>
    <button type="button" data-mig-commit>${migrating?'Migruj':'Utwórz projekt'}</button>
    ${migrating?`<button type="button" data-mig-save ${dmTestSession?'disabled':''}>Zapisz i migruj</button>`:''}
   </footer>`;
 }
 async function handleClick(e){
  const el=e.target.closest('button');if(!el||busy)return;
  if(el.hasAttribute('data-mig-cancel'))return close();
  const saveFirst=el.hasAttribute('data-mig-save');
  if(!saveFirst&&!el.hasAttribute('data-mig-commit'))return;
  if(migrating&&!dmTestSession&&status.pendingJsonDraft()){message('Zakończ edycję przed migracją.');return;}
  if(!dmTestSession&&!dlg.querySelector('[data-mig-consent]').checked){message('Zaznacz zgodę na zastąpienie slotu docelowego.');return}
  const dest=kind==='new'?dlg.querySelector('input[name=dm-new-type]:checked').value:target;
  try{
   const next=kind==='new'?core.createEmptyProject(dest):dlg.querySelector('[data-mig-sequences]')?.checked?sequencePreview.project:preview;
   (0,__dmImports['05-validation'].checkProjectData)(next);
   if(status.projectFingerprint(status.projectSnapshot())!==sourceFingerprint)throw Error('Projekt źródłowy zmienił się. Anuluj i rozpocznij ponownie.');
   if(saveFirst){
    if(!exportJSON()){message('Nie udało się zapisać projektu do pliku.');return;}
    source.jsonBackupDirty=false;
   }
   busy=true;dlg.querySelectorAll('button,input').forEach(x=>x.disabled=true);message('Zatwierdzanie zapisu…');
   if(dmTestSession){
    if(kind==='new'&&!dmDemoHasOwnProject){
     (0,__dmImports['45-tutorial'].tutorialClose)({focus:false});
     dmTestSession=false;dmDemoHasOwnProject=true;dmRestoreOwnProject=null;dmDemoNeedsSync=false;delete document.documentElement.dataset.testSession;
     try{sessionStorage.removeItem(DM_DEMO_RETURN_KEY)}catch{}
     core.activeProjectType=dest;
     if(!store.storageOtherWriter)try{localStorage.setItem(core.WORKSPACE_ACTIVE_KEY,dest)}catch{}
     busy=false;close();replaceCurrentProject(next,'reset');return;
    }
    core.activeProjectType=dest;busy=false;close();replaceCurrentProject(next,'test-project');return;
   }
   store.tickActiveProjectTime();const outgoing=status.projectSnapshot();
   if(migrating){
    next.activeTimeMs=outgoing.activeTimeMs;next.totalTimeMs=outgoing.totalTimeMs;
    next.lastJsonExportAt=outgoing.lastJsonExportAt;next.jsonSavedFingerprint=outgoing.jsonSavedFingerprint;
    next.jsonBackupDirty=true;next.jsonDirtySince=Date.now();
   }
   else status.markJsonBackupBaseline(next);
   await store.commitMigrationSnapshots(outgoing,next,targetFingerprints[dest]);
   // The source and the target have been durably accepted before any UI change.
   const state=__dmImports['06-core-state'],history=__dmImports['08-history-state'];
   const old=source.boardMode;core.workspaceMemory[old]={state:state.state,history:history.history,historyIndex:history.historyIndex,lastHistoryKind:history.lastHistoryKind,lastHistoryAt:history.lastHistoryAt};
   const prepared=(0,state.prepareLoadedProject)(next);
   core.workspaceMemory[dest]={state:prepared,history:[],historyIndex:0,lastHistoryKind:'',lastHistoryAt:0};
   busy=false;close();
   if(dest!==old){await switchWorkspace(dest,true)}else{state.state=prepared;state.selected=null;state.hOffset=0;state.collapsedChapters.clear();state.eventClipboard=null;state.pasteTarget=null;state.notesOpen=false;state.searchOpen=false;state.graphNavigatorRootId=null;state.graphNavigatorViewedId=null;state.graphNavigatorArrivalId=null;state.graphNavigatorClosed=true;store.resetTrackFilter();store.boardSelection=[];const motion=__dmImports['20-motion-camera'];motion.graphSelectedChapterId=null;motion.graphSelectedGap=null;motion.graphLinkPicking=false;motion.graphCameraReset();__dmImports['40-graph-layout'].graphLocalZoneMemo.clear();history.history=[history.historySnapshot()];history.historyIndex=0;history.lastHistoryKind='';history.lastHistoryAt=0;status.renderingStartupProject=true;try{render()}finally{status.renderingStartupProject=false}status.lastProjectRenderFingerprint=status.projectFingerprint();store.restartSessionClock()}
   store.toast(kind==='new'?'Utworzono nowy projekt.':next.migrationWork?'Rozpoczęto migrację.':'Migracja zakończona. Oryginał dostępny w osobnym slocie.','operations');
  }catch(e){busy=false;draw();message(e.message);console.warn('Migracja:',e.message)}
 }
 dlg.addEventListener('click',handleClick);
 try{
  if(migrating){
   const validate=__dmImports['05-validation'].checkProjectData;
   if(target==='grid'){
    const motion=__dmImports['20-motion-camera'];
    const plan=migrationSeed(migrationPlan(source,motion.graphChapterZones(motion.graphNetwork()),core.uid));
    preview=migrationToWorkingGrid(plan);
    validate(preview);
   }else{
    preview=migrationToGraph(source,__dmImports['05-validation'].migrationWorkingTopology);
    validate(preview);sequencePreview=migrationRestoreSequences(preview,validate);
   }
  }
  migrationDialog=dlg;draw();document.body.append(dlg);dlg.showModal();dlg.scrollTop=0;
 }catch(e){migrationDialog=dlg;dlg.innerHTML=`<h2 id="dm-migration-title">Nie można przygotować migracji</h2>${comparison}<p>${esc(e.message)}</p><footer><button type="button" data-mig-cancel autofocus>Anuluj</button></footer>`;if(!dlg.isConnected)document.body.append(dlg);if(!dlg.open)dlg.showModal();}
}

let workspaceSwitchBusy=false;
async function switchWorkspace(type,alreadySaved=false){
 if(!__dmImports["00-core"].PROJECT_TYPES.includes(type)||type===__dmImports["00-core"].activeProjectType||workspaceSwitchBusy)return;
 // Chroniony slot można otworzyć w pamięci; zapis pozostaje zablokowany aż do jawnej wymiany projektu.
 workspaceSwitchBusy=true;
 try{
  if(dmTestSession){
   document.activeElement?.blur?.();
   const project=(0,__dmImports["06-core-state"].loadTestProject)(type);
   __dmImports["00-core"].activeProjectType=type;
   replaceCurrentProject(project,'test-project');return;
  }
  document.activeElement?.blur?.(); // zatwierdzenie edycji przed zmianą projektu
  (0,__dmImports["10-validation-storage"].tickActiveProjectTime)();
  const oldType=__dmImports["00-core"].activeProjectType;
  const outgoing=(0,__dmImports["09-storage-state"].projectSnapshot)();
  __dmImports["00-core"].workspaceMemory[oldType]={state:__dmImports["06-core-state"].state,history:__dmImports["08-history-state"].history,historyIndex:__dmImports["08-history-state"].historyIndex,lastHistoryKind:__dmImports["08-history-state"].lastHistoryKind,lastHistoryAt:__dmImports["08-history-state"].lastHistoryAt};
  if(!alreadySaved)(0,__dmImports["10-validation-storage"].persistWorkspaceSnapshot)(outgoing,true);
  if(__dmImports["09-storage-state"].dbIsWorking)await __dmImports["09-storage-state"].dbWriteSequence;
  (0,__dmImports["10-validation-storage"].saveViewPreferences)();__dmImports["06-core-state"].collapsedChaptersByType[oldType]=[...__dmImports["06-core-state"].collapsedChapters];
  __dmImports["00-core"].activeProjectType=type;
  __dmImports["40-graph-layout"].graphLocalZoneMemo.clear();
  (0,__dmImports["20-motion-camera"].graphCameraReset)();
  if(!__dmImports["10-validation-storage"].storageOtherWriter)try{localStorage.setItem(__dmImports["00-core"].WORKSPACE_ACTIVE_KEY,type)}catch{}
  if(!__dmImports["00-core"].workspaceMemory[type]){
   const fresh=(0,__dmImports["06-core-state"].prepareLoadedProject)((0,__dmImports["00-core"].createEmptyProject)(type));(0,__dmImports["09-storage-state"].markJsonBackupBaseline)(fresh);
   __dmImports["00-core"].workspaceMemory[type]={state:fresh,history:[],historyIndex:0,lastHistoryKind:'',lastHistoryAt:0};
  }
  const next=__dmImports["00-core"].workspaceMemory[type];
  __dmImports["06-core-state"].state=next.state;
  __dmImports["08-history-state"].history=next.history;
  __dmImports["08-history-state"].historyIndex=next.historyIndex;
  __dmImports["08-history-state"].lastHistoryKind=next.lastHistoryKind;__dmImports["08-history-state"].lastHistoryAt=next.lastHistoryAt;
  __dmImports["06-core-state"].selected=null;__dmImports["06-core-state"].hOffset=0;__dmImports["06-core-state"].eventClipboard=null;__dmImports["06-core-state"].pasteTarget=null;__dmImports["06-core-state"].graphNavigatorRootId=null;__dmImports["06-core-state"].graphNavigatorViewedId=null;__dmImports["06-core-state"].graphNavigatorArrivalId=null;__dmImports["06-core-state"].graphNavigatorClosed=true;
  __dmImports["06-core-state"].collapsedChapters=new Set(__dmImports["06-core-state"].collapsedChaptersByType[type]);
  (0,__dmImports["10-validation-storage"].restoreViewPreferences)();__dmImports["10-validation-storage"].boardSelection=[];__dmImports["20-motion-camera"].graphLinkPicking=false;
  __dmImports["20-motion-camera"].graphSelectedChapterId=null;__dmImports["20-motion-camera"].graphSelectedGap=null;__dmImports["06-core-state"].notesOpen=false;__dmImports["06-core-state"].searchOpen=false;
  if(!__dmImports["08-history-state"].history.length){__dmImports["08-history-state"].history=[(0,__dmImports["08-history-state"].historySnapshot)()];__dmImports["08-history-state"].historyIndex=0;next.history=__dmImports["08-history-state"].history;next.historyIndex=0}
  (0,__dmImports["10-validation-storage"].restartSessionClock)();
  __dmImports["09-storage-state"].renderingStartupProject=true;try{render()}finally{__dmImports["09-storage-state"].renderingStartupProject=false}
  __dmImports["09-storage-state"].lastProjectRenderFingerprint=(0,__dmImports["09-storage-state"].projectFingerprint)();
  (0,__dmImports["06-core-state"].savePanelLayout)();
  const snapshot=(0,__dmImports["09-storage-state"].projectSnapshot)();
  if(!alreadySaved)(0,__dmImports["10-validation-storage"].persistWorkspaceSnapshot)(snapshot,true);
  if(__dmImports["00-core"].blockedWorkspaceTypes.has(type))(0,__dmImports["10-validation-storage"].toast)('Zapis '+(0,__dmImports["00-core"].workspaceLabel)(type)+' jest chroniony. Możesz zapisać projekt do pliku lub przywrócić go z kopii.','critical');
 }catch(err){console.error('Przełączanie projektu:',err);(0,__dmImports["10-validation-storage"].toast)('Nie udało się otworzyć projektu: '+err.message,'critical')}
 finally{workspaceSwitchBusy=false}
}
function dmUpdateNotificationSettings(key,value){
 const core=__dmImports["00-core"];let ok=true;
 for(const item of key===null?core.notificationKeys:[key]){
  ok=core.setNotificationPref(item,value)&&ok;
  if(item==='tooltips'&&!value)core.clearTooltip();
  if(!value){const current=core.root.querySelector('.toast');if(current?.dataset.notificationKind===item)current.remove();}
 }
 core.root.querySelectorAll('[data-settings-notification]').forEach(input=>{input.checked=core.notificationEnabled(input.dataset.settingsNotification)});
 const feedback=core.root.querySelector('[data-settings-feedback]');if(feedback){feedback.hidden=ok;feedback.textContent=ok?'':'Nie udało się utrwalić ustawień w przeglądarce.';}
}
function onClick(e){
 if(e.target.closest('.notes-resizer'))return;
 const help=e.target.closest('[data-settings-help]');
 const openHelp=currentSettingsHelp();
 if(openHelp)setSettingsHelp(openHelp,false);
 if(help){
  if(openHelp!==help)setSettingsHelp(help,true);
  return;
 }
 const analyticsControl=e.target.closest('button[data-a-move],button[data-a-showall],button[data-a-hideall],button[data-a-reset]');
 if(analyticsControl){
  if(analyticsControl.disabled)return;
  const prefs=dmReadAnalyticsPrefs(),data=analyticsControl.dataset;
  if('aMove' in data){moveAnalyticsSetting(prefs,data.aMove,prefs.order.indexOf(data.aMove)+Number(data.aDir));return;}
  if('aReset' in data)prefs.order=[...DM_ANALYTICS_DEFAULT_ORDER];
  else prefs.hidden=new Set('aHideall' in data?DM_ANALYTICS_DEFAULT_ORDER:[]);
  saveAnalyticsSettings(prefs);return;
 }
 if(e.target.closest('.settings-switch'))return;
 const chapterMenu=e.target.closest('[data-grid-chapter-menu]');if(chapterMenu){if(chapterMenu.getAttribute('aria-expanded')==='true'){clearMenu();return}const r=chapterMenu.getBoundingClientRect();openMenu({clientX:r.left,clientY:r.bottom+3},'chapter',chapterMenu.dataset.gridChapterMenu);chapterMenu.setAttribute('aria-expanded','true');if(e.detail===0)__dmImports['00-core'].root.querySelector('.context-menu button')?.focus();return}
 if(withGridGesture(e,()=>workingMigrationClick(e)))return;
 const picker=e.target.closest('.graph-track-picker-backdrop');if(picker){const use=e.target.closest('[data-picker-use]');if(use)commitGraphTrackPicker(use.dataset.pickerUse);else if(e.target.closest('[data-picker-create]'))commitGraphTrackPicker();else if(e.target===picker||e.target.closest('[data-picker-close]'))closeGraphTrackPicker();return}
 if(pendingProjectSwitch){
  const action=e.target.closest('[data-project-switch]')?.dataset.projectSwitch;
  if(action==='confirm')confirmProjectSwitch();
  else if(action==='backup')backupBeforeImport();
  else if(action==='cancel'||e.target.matches('.project-switch-backdrop'))closeProjectSwitchDialog();
  return;
 }
 const summaryLabel=e.target.closest('[data-summary-label]');
 if(summaryLabel){const id=summaryLabel.dataset.summaryLabel,sel=__dmImports["06-core-state"].selected;clearMenu();if(sel?.type==='label'&&sel.id===id){pick(null)}else pick('label',id);return;}
 const placementSet=e.target.closest('[data-placement-set]');
 if(placementSet){if(placementSet.disabled)return;clearMenu();setPlacementStatus(placementSelectedIds(),placementSet.dataset.placementSet);return;}
 const placementToggle=e.target.closest('[data-action="placement-view-toggle"]');
 if(placementToggle){
  clearMenu();const current=document.documentElement.dataset.placementView;
  const next=current==='on'?'neutral':current==='neutral'?'off':'on';
  document.documentElement.dataset.placementView=next;placementToggle.dataset.modeStep=String(dmPlacementStep(next));
  placementToggle.classList.toggle('graph-tool-active',next!=='off');placementToggle.setAttribute('aria-pressed',String(next!=='off'));
  placementToggle.setAttribute('aria-label',placementViewLabel());placementToggle.dataset.tooltip=placementViewLabel();syncPlacementTools();return;
 }
 const filterButton=e.target.closest('[data-action^="track-filter-"]');
 if(filterButton){
  const action=filterButton.dataset.action;
  if(action==='track-filter-toggle')(0,__dmImports["10-validation-storage"].setTrackFilterOpen)(!__dmImports["10-validation-storage"].trackFilterOpen);
  else if(action==='track-filter-close')(0,__dmImports["10-validation-storage"].setTrackFilterOpen)(false);
  else if(action==='track-filter-apply')(0,__dmImports["10-validation-storage"].applyTrackFilter)();
  else if(action==='track-filter-show-all')(0,__dmImports["10-validation-storage"].showAllTracks)();
  return;
 }
 if(e.target.closest('.thread-filter-panel'))return;
 const navGo=e.target.closest('[data-graph-nav-go]');
 if(navGo){(0,__dmImports["20-motion-camera"].navigatorJump)(navGo.dataset.graphNavGo);return}
 if(e.target.closest('[data-action="graph-nav-close"]')){(0,__dmImports["20-motion-camera"].graphNavigatorClose)();return}
 if(e.target.closest('[data-action="graph-nav-toggle"]')){(0,__dmImports["20-motion-camera"].graphNavigatorToggle)();return}

 if((0,__dmImports["20-motion-camera"].isGraphMode)()){
  const chapterChip=e.target.closest('[data-graph-chapter-header]');
  if(chapterChip){(0,__dmImports["20-motion-camera"].graphSelectChapter)(chapterChip.dataset.graphChapterHeader);return}
  if(e.target.closest('.graph-chapter-rail')&&!e.target.closest('button')){(0,__dmImports["20-motion-camera"].graphSelectRailAt)(e.clientY);return}
  const connect=e.target.closest('[data-action="graph-connect"]');
  if(connect){(0,__dmImports["20-motion-camera"].graphStartConnecting)(e.clientX,e.clientY);return}
  const add=e.target.closest('[data-graph-add]');if(add){if(creationGestureAllowed(e,'eventButton'))(0,__dmImports["20-motion-camera"].graphAdd)(add.dataset.graphAdd,add.dataset.graphTrack);return}
  const graphTile=e.target.closest('.graph-node [data-event]');
  if(graphTile){(0,__dmImports["20-motion-camera"].graphChooseEvent)(graphTile.dataset.event,e.ctrlKey||e.metaKey,e.clientX,e.clientY);return}
  if(__dmImports["20-motion-camera"].graphLinkPicking&&e.target.closest('.graph-board')){(0,__dmImports["20-motion-camera"].graphCancelLinking)();return}
 }
 const sr=e.target.closest('[data-search-result]');if(sr){__dmImports["20-motion-camera"].navigatorJump(sr.dataset.searchResult,'search');return}
 const mode=e.target.closest('[data-search-mode]');if(mode){__dmImports["06-core-state"].searchMode=mode.dataset.searchMode;__dmImports["06-core-state"].searchTerm='';const input=__dmImports["00-core"].root.querySelector('.search-input');if(input){input.value='';input.placeholder=__dmImports["06-core-state"].searchMode==='tags'?'Szukaj etykiety…':'Szukaj wydarzenia, wątku lub etykiety…'}__dmImports["00-core"].root.querySelectorAll('[data-search-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.searchMode===__dmImports["06-core-state"].searchMode)));updateSearchResults();input?.focus();return}
 if(e.target.closest('[data-search-clear]')){__dmImports["06-core-state"].searchSelectedLabels.clear();__dmImports["06-core-state"].searchTerm='';const input=__dmImports["00-core"].root.querySelector('.search-input');if(input)input.value='';updateSearchResults();input?.focus();return}
 const label=e.target.closest('[data-search-label]');if(label){const id=label.dataset.searchLabel;if(__dmImports["06-core-state"].searchSelectedLabels.has(id))__dmImports["06-core-state"].searchSelectedLabels.delete(id);else __dmImports["06-core-state"].searchSelectedLabels.add(id);__dmImports["06-core-state"].searchTerm='';const input=__dmImports["00-core"].root.querySelector('.search-input');if(input)input.value='';updateSearchResults();return}
 if(e.target.closest('[data-action="search-close"]')){toggleSearch(false);return}
 const layoutButton=e.target.closest('[data-action="toggle-left-panel"],[data-action="toggle-right-panel"],[data-action="toggle-dock-panel"]');
 if(layoutButton){(0,__dmImports["06-core-state"].togglePanel)(layoutButton.dataset.action==='toggle-left-panel'?'left':layoutButton.dataset.action==='toggle-right-panel'?'right':'dock');return}
 if(e.target.closest('[data-action="toggle-all-chapters"]')){
  if(__dmImports["06-core-state"].state.chapters.every(c=>__dmImports["06-core-state"].collapsedChapters.has(c.id)))__dmImports["06-core-state"].collapsedChapters.clear();
  else __dmImports["06-core-state"].collapsedChapters=new Set(__dmImports["06-core-state"].state.chapters.map(c=>c.id));
  (0,__dmImports["06-core-state"].savePanelLayout)();render();return;
 }
 if(e.target.closest('[data-action="toggle-tile-labels"]')){
  __dmImports["06-core-state"].panelLayout.tileLabelsHidden=!__dmImports["06-core-state"].panelLayout.tileLabelsHidden;
  (0,__dmImports["06-core-state"].savePanelLayout)();
  __dmImports["00-core"].root.querySelector('.app')?.classList.toggle('tile-labels-hidden',__dmImports["06-core-state"].panelLayout.tileLabelsHidden);
  // Widoczność etykiet zmienia wysokości kafelków. Przelicz istniejący układ i przewody.
  scheduleBoardLayout();
  const button=__dmImports["00-core"].root.querySelector('[data-action="toggle-tile-labels"]');
  if(button){button.setAttribute('aria-pressed',String(!__dmImports["06-core-state"].panelLayout.tileLabelsHidden));button.setAttribute('aria-label',__dmImports["06-core-state"].panelLayout.tileLabelsHidden?'Pokaż etykiety na kafelkach':'Ukryj etykiety na kafelkach');}
  return;
 }
 if(e.target.closest('[data-settings-notifications-reset]')){dmUpdateNotificationSettings(null,true);return;}
 const collapse=e.target.closest('[data-collapse]');if(collapse){const id=collapse.dataset.collapse;if(__dmImports["06-core-state"].collapsedChapters.has(id))__dmImports["06-core-state"].collapsedChapters.delete(id);else __dmImports["06-core-state"].collapsedChapters.add(id);(0,__dmImports["06-core-state"].savePanelLayout)();render({gridAnchor:gridActionAnchor("c:"+id,{x:null,y:collapse.closest(".chapter-bar").getBoundingClientRect().top},0)});return}
 if(!e.target.closest('.search-panel'))rememberPastePosition(e);
 if(e.target.closest('[data-pdf-cancel]')||e.target.matches('[data-pdf-backdrop]')){(0,__dmImports["40-graph-layout"].closePdfExportDialog)();return}
 if(e.target.closest('[data-pdf-generate]')){const options={labels:!!__dmImports["00-core"].root.querySelector('[data-pdf-part="labels"]')?.checked,board:!!__dmImports["00-core"].root.querySelector('[data-pdf-part="board"]')?.checked,notes:!!__dmImports["00-core"].root.querySelector('[data-pdf-part="notes"]')?.checked,dark:!!__dmImports["00-core"].root.querySelector('[data-pdf-dark]')?.checked,mode:__dmImports["00-core"].root.querySelector('[name="pdf-board-view"]:checked')?.value||'full',oneChapterPerPage:__dmImports["00-core"].root.querySelector('[name="pdf-page-layout"]:checked')?.value==='one-chapter'};if(!options.labels&&!options.board&&!options.notes){(0,__dmImports["10-validation-storage"].toast)('Wybierz przynajmniej jedną część projektu','hints');return}const b=e.target.closest('[data-pdf-generate]');b.disabled=true;b.textContent='Tworzę PDF…';setTimeout(()=>{try{exportDocumentPdf(options);(0,__dmImports["40-graph-layout"].closePdfExportDialog)();(0,__dmImports["10-validation-storage"].toast)('PDF został zapisany','operations')}catch(error){b.disabled=false;b.textContent='Eksportuj PDF';(0,__dmImports["10-validation-storage"].toast)('Błąd eksportu PDF: '+error.message,'critical');console.error(error)}},40);return}
 const noteAction=e.target.closest('[data-action^="notes-"]');
 if(noteAction){
  const act=noteAction.dataset.action;
  if(act==='notes-nav'){
   const target=document.getElementById(noteAction.dataset.navTarget);
   const entry=target?.closest('.wiki-entry');
   if(entry&&__dmImports["06-core-state"].notesTab==='wiki')pick('label',entry.dataset.wikiLabel);
   (0,__dmImports["40-graph-layout"].navigateNotesOutline)(noteAction.dataset.navTarget);
  }
  else if(act==='notes-select-wiki'){
   const id=noteAction.dataset.wikiSelect;
   if(__dmImports["06-core-state"].selected?.type==='label'&&__dmImports["06-core-state"].selected.id===id){pick(null)}else pick('label',id);
  }
  else if(act==='notes-copy-all-wiki'){
   const text=__dmImports["06-core-state"].state.categories.filter(cat=>cat.name?.trim()).map(wikiCategoryClipboardText).join('\n\n');
   if(!text){(0,__dmImports["10-validation-storage"].toast)('Encyklopedia jest pusta','hints');return}
   (0,__dmImports["06-core-state"].copyNoteText)(text,'Skopiowano całą encyklopedię');
  }
  else if(act==='notes-search-prev'){(0,__dmImports["06-core-state"].noteSearchStep)(-1)}
  else if(act==='notes-search-next'){(0,__dmImports["06-core-state"].noteSearchStep)(1)}
  else if(act==='notes-search-reset'){__dmImports["06-core-state"].notesSearchQuery='';__dmImports["06-core-state"].notesSearchIndex=0;const input=__dmImports["00-core"].root.querySelector('.notes-search-input');if(input){input.value='';input.focus()}(0,__dmImports["06-core-state"].updateNotesSearch)();}
  else if(act==='notes-copy-section'){
   const note=__dmImports["06-core-state"].state.noteSections.find(n=>n.id===noteAction.dataset.copySection);
   if(note)(0,__dmImports["06-core-state"].copyNoteText)([note.title.trim()||'Bez nazwy',note.text||(0,__dmImports["06-core-state"].noteHtmlToPlain)(note.html||'')].filter(Boolean).join('\n'),'Skopiowano sekcję');
  }
  else if(act==='notes-copy-wiki'){
   const label=(0,__dmImports["10-validation-storage"].getLabel)(noteAction.dataset.copyWiki);
   if(label)(0,__dmImports["06-core-state"].copyNoteText)([label.name,(0,__dmImports["06-core-state"].noteHtmlToPlain)(label.wikiHtml||'')].filter(Boolean).join('\n'),'Skopiowano wpis encyklopedii');
  }
  else if(act==='notes-copy-category'){
   const category=__dmImports["06-core-state"].state.categories.find(cat=>cat.id===noteAction.dataset.copyCategory);
   if(category)(0,__dmImports["06-core-state"].copyNoteText)(wikiCategoryClipboardText(category),'Skopiowano kategorię');
  }
  else if(act==='notes-toggle'){(0,__dmImports["06-core-state"].setNotesOpen)(!__dmImports["06-core-state"].notesOpen,{focus:!__dmImports["06-core-state"].notesOpen})}
  else if(act==='notes-expand'){(0,__dmImports["06-core-state"].setNotesModal)(!__dmImports["06-core-state"].notesModal)}
  else if(act==='notes-modal-backdrop'){(0,__dmImports["06-core-state"].setNotesOpen)(false)}
  else if(act==='notes-close'){(0,__dmImports["06-core-state"].setNotesOpen)(false)}
  else if(act==='notes-add'){(0,__dmImports["06-core-state"].addNoteSection)()}
  else if(act==='notes-switch'){
   __dmImports["06-core-state"].notesTab=noteAction.dataset.tab==='wiki'?'wiki':'notes';__dmImports["06-core-state"].notesSearchIndex=0;__dmImports["06-core-state"].activeNoteId=null;__dmImports["06-core-state"].activeNoteRange=null;render();(0,__dmImports["06-core-state"].setNotesOpen)(true);
  }
  else if(act==='notes-insert-image'){(0,__dmImports["06-core-state"].openNoteImagePicker)()}
  else if(act==='notes-format'){(0,__dmImports["06-core-state"].formatNote)(noteAction.dataset.style)}
  else if(act==='notes-copy'){
   const text=(0,__dmImports["06-core-state"].noteTextForClipboard)();
   if(!text){(0,__dmImports["10-validation-storage"].toast)('Notatki są puste','hints');return}
   (0,__dmImports["06-core-state"].copyNoteText)(text,'Skopiowano notatki');
  }
  return;
 }
 if(e.target.closest('.notes-section,.wiki-category,.notes-panel')){pick(null);return;}
 // W SIATCE pojedyncze kliknięcie nigdy nie tworzy wydarzenia.
 // Puste komórki, przerwy i wolny margines zajętego wiersza obsługuje
 // WYŁĄCZNIE onDblClick. Jednoklik przycisku + rozdziału pozostaje aktywny.
 if(e.target.closest('.track-head.is-empty'))return;if(e.target.closest('.context-menu'))return;const trackMenu=e.target.closest('[data-track-menu]');if(trackMenu){e.preventDefault();e.stopPropagation();return}clearMenu();const split=e.target.closest('[data-split-here]');if(split){if(creationGestureAllowed(e,'chapter'))activateChapterPlus(split);return}let btn=e.target.closest('[data-action]');if(btn){const {action,id}=btn.dataset;if(['export','export-pdf','import','storage-recovery','notification-settings','reset','test-project','toggle-fullscreen','switch-project-type','open-other-project'].includes(action))(0,__dmImports["40-graph-layout"].setToolbarMenu)(false);if(action==='graph-chapters')(0,__dmImports["20-motion-camera"].graphToggleChapters)();else if(action==='graph-rail-create'||action==='graph-insert-chapter'){if(creationGestureAllowed(e,'chapter'))activateChapterPlus(btn);}else if(action==='search-toggle')toggleSearch(!__dmImports["06-core-state"].searchOpen);else if(action==='switch-project-type'){openMigrationDialog()}else if(action==='open-other-project'){switchWorkspace(__dmImports['00-core'].activeProjectType==='graph'?'grid':'graph')}else if(action==='theme-toggle')(0,__dmImports["00-core"].toggleTheme)();else if(action==='toggle-fullscreen')(0,__dmImports["00-core"].toggleFullscreen)();else if(action==='toggle-column-compact'){
 const prefs=__dmImports["10-validation-storage"],html=document.documentElement;
 const mode=(Number(html.dataset.columnMode||0)+1)%3;html.dataset.columnMode=String(mode);
 if((0,__dmImports["20-motion-camera"].isGraphMode)())html.dataset.graphColumnsCompact=String(mode!==0);
 else prefs.compactView=mode===2;
 prefs.saveViewPreferences();render({instantStructure:true});
}else if(action==='toggle-compact'){
 if(!(0,__dmImports["20-motion-camera"].isGraphMode)())return;
 const prefs=__dmImports["10-validation-storage"],isGraph=(0,__dmImports["20-motion-camera"].isGraphMode)(),html=document.documentElement;
 if(isGraph){
  if(prefs.compactView){(0,__dmImports["20-motion-camera"].graphQueueMotion)('layout');prefs.compactView=false;html.dataset.graphWiresHidden='false';}
  else if(html.dataset.graphWiresHidden==='true'){(0,__dmImports["20-motion-camera"].graphQueueMotion)('layout');prefs.compactView=true;}
  else{html.dataset.graphWiresHidden='true';}
 }else{prefs.compactView=!prefs.compactView;html.dataset.graphWiresHidden='false';}
 prefs.saveViewPreferences();render()
}else if(action==='analytics'){interactionSuspendGestures();dmOpenAnalytics(__dmImports['06-core-state'].state,()=>{(0,__dmImports['10-validation-storage'].save)();},__dmImports['00-core'].esc,__dmImports['09-storage-state'].safeProjectColor,()=>openProjectSettings(true));}else if(action==='toolbar-settings'){openProjectSettings()}else if(action==='toolbar-settings-back'){(0,__dmImports["40-graph-layout"].setToolbarMenu)(false);__dmImports["00-core"].root.querySelector('[data-action="toolbar-menu"]')?.focus({preventScroll:true})}else if(action==='toolbar-menu'){const menu=__dmImports["00-core"].root.querySelector('.toolbar-menu');(0,__dmImports["40-graph-layout"].setToolbarMenu)(menu?.hidden??false)}else if(action==='graph-track-picker-open'){openGraphTrackPicker(btn.dataset.chapterId)}else if(action==='add-track')addTrack();else if(action==='add-cat')addCat();else if(action==='add-label')addLabel(id);else if(action==='merge')mergeChapters();else if(action==='notification-settings')openNotificationSettings();else if(action==='storage-recovery')openStorageRecovery();else if(action==='export')exportJSON();else if(action==='export-pdf'){(0,__dmImports["40-graph-layout"].openPdfExportDialog)()}else if(action==='import')__dmImports["00-core"].root.querySelector('#import-file')?.click();
 else if(action==='reset'){if(dmTestSession){if(!dmDemoHasOwnProject)dmCreateOwnProject?.();else dmReturnToProject();}else openMigrationDialog('new');}
 else if(action==='return-project'){dmReturnToProject();}
 else if(action==='test-project'){
  if(dmTestSession)return;
  try{enterDemoProject((0,__dmImports["06-core-state"].loadTestProject)(__dmImports["00-core"].activeProjectType)).catch(err=>(0,__dmImports["10-validation-storage"].toast)('Nie udało się otworzyć projektu testowego: '+err.message,'critical'))}
  catch(err){(0,__dmImports["10-validation-storage"].toast)('Nie udało się otworzyć projektu testowego: '+err.message,'critical')}
 }return}
if(e.target.matches('[data-check]')){const id=e.target.dataset.check;__dmImports["06-core-state"].state.checks=e.target.checked?[...new Set([...__dmImports["06-core-state"].state.checks,id])]:__dmImports["06-core-state"].state.checks.filter(x=>x!==id);(0,__dmImports["10-validation-storage"].save)();return}
const target=e.target.closest('[data-select]');if(target){
 if(target.dataset.select==='event'){selectBoardEvent(target.dataset.selectId,e.ctrlKey||e.metaKey);return;}

if(target.dataset.select==='label'&&__dmImports["06-core-state"].selected?.type==='label'&&__dmImports["06-core-state"].selected.id===target.dataset.selectId&&e.detail===1){pick(null);return}pick(target.dataset.select,target.dataset.selectId);if(target.dataset.select==='chapter')__dmImports["06-core-state"].state.selected=target.dataset.selectId;return}pick(null)}
function graphEditChapterName(banner){
 const title=banner?.querySelector('[data-graph-chapter-name]');
 if(!title)return;
 title.dataset.jsonDraft=title.textContent;
 title.contentEditable='true';
 title.focus();
 const selection=window.getSelection();
 if(selection){
  const range=document.createRange();
  range.selectNodeContents(title);
  selection.removeAllRanges();selection.addRange(range);
 }
}
function onDblClick(e){return withGridGesture(e,()=>onDblClickImpl(e))}
function onDblClickImpl(e){
 if(e.target.closest?.('.notes-resizer'))return;
 if(e.target.closest?.(".graph-local-add,.graph-track-picker-backdrop"))return;
 if(e.target.closest?.('.grid-rail-add[data-split-here],[data-action="graph-insert-chapter"],[data-action="graph-rail-create"]'))return;
 const inspectorName=e.target.closest?.('[data-graph-chapter-inspector-name]');
 if(inspectorName){e.preventDefault();(0,__dmImports["20-motion-camera"].graphEditInspectorChapterName)(inspectorName);return}
 if((0,__dmImports["20-motion-camera"].isGraphMode)()){
  // Edycja tylko po dwukliku małej etykiety, nigdy pustej przestrzeni grafu.
  const banner=e.target.closest('[data-graph-chapter-header]');
  if(banner){e.preventDefault();(0,__dmImports["20-motion-camera"].graphSelectChapter)(banner.dataset.graphChapterHeader);graphEditChapterName(banner);return;}
 }
 const noteTitle=e.target.closest('.notes-section-name');if(noteTitle){e.preventDefault();(0,__dmImports["06-core-state"].startNoteTitleEdit)(noteTitle.dataset.noteTitle);return}
 if(e.target.closest('.notes-section,.wiki-category,.notes-panel'))return;
 const attached=e.target.closest('.attached-tag');
 if(attached){
  e.preventDefault();e.stopPropagation();
  const tile=attached.closest('[data-event]');
  const event=tile&&__dmImports["06-core-state"].state.events[tile.dataset.event];
  if(event){event.labels=(event.labels||[]).filter(id=>id!==attached.dataset.attached);render()}
  return;
 }
 // A tile is occupied across its full rectangle, not only over its text.
 // Without this guard a double-click on its padding/border falls through to
 // the empty bottom-of-column handler and appends an unwanted new event.
 const hitTile=e.target.closest('.tile[data-event]');
 if(hitTile&&!e.target.closest('[data-edit]')){
  e.preventDefault();
  editStart('event',hitTile.dataset.event,hitTile.querySelector('[data-edit="event"]'));
  return;
 }
 if(e.target.closest('[data-track-menu]')){e.preventDefault();return}const edit=e.target.closest('[data-edit]');if(edit){e.preventDefault();editStart(edit.dataset.edit,edit.dataset.id,edit);return}
 const gridWhitespace=gridInsertFromOccupiedWhitespace(e);
 if(gridWhitespace){e.preventDefault();addEvent(gridWhitespace.chapter,gridWhitespace.at,gridWhitespace.track,true);return}
 const chapterBar=e.target.closest('.chapter-bar');
 if(chapterBar&&!e.target.closest('[data-check],[data-ch-drag]')){
  e.preventDefault();editStart('chapter',chapterBar.closest('[data-chapter]').dataset.chapter);return;
 }
 if((0,__dmImports["20-motion-camera"].isGraphMode)()){
  const board=e.target.closest('.graph-board');
  if(board){
   if(e.target.closest('.graph-node,.graph-chapter-band-head,.graph-local-trackname'))return;
   const track=(0,__dmImports["20-motion-camera"].graphTrackAt)(board,e.clientX,e.clientY);
   if(track){e.preventDefault();(0,__dmImports["20-motion-camera"].graphAdd)(track,(0,__dmImports["20-motion-camera"].graphInsertBefore)(board,track,e.clientY),e.clientY)}
   return;
  }
 }
 const laneTarget=emptyLaneDestination(e);if(laneTarget){e.preventDefault();addEvent(laneTarget.ch,laneTarget.gap?laneTarget.index:laneTarget.row,laneTarget.track,laneTarget.gap);return}const tagZone=e.target.closest('[data-tag-zone]');if(tagZone&&!e.target.closest('.tag-pill,.category-pill')){e.preventDefault();addLabel(tagZone.dataset.tagZone);return}const gap=e.target.closest('[data-gap]');if(gap){e.preventDefault();addEvent(gap.dataset.ch,Number(gap.dataset.at),gap.dataset.track,true);return}const sl=e.target.closest('[data-slot]');if(sl){e.preventDefault();if(sl.querySelector('[data-event]'))return;addEvent(sl.dataset.ch,sl.dataset.row,sl.dataset.track,false,0);return}
// Dwuklik w wolnej, dolnej części wątku: odczytaj FAKTYCZNE granice
// komórek z DOM (także przy 24px między wątkami, filtrach i poziomym scrollu).
// Nie obliczaj kolumn z archiwalnego odstępu 3px.
const panel=e.target.closest('.chapter-middle');
if(panel&&!(0,__dmImports["20-motion-camera"].isGraphMode)()&&__dmImports["06-core-state"].state.orientation==='vertical'&&!__dmImports["10-validation-storage"].compactView){
 const board=panel.querySelector('.board-shift');
 const firstRow=board?.querySelector('.moment');
 if(!firstRow)return;
 const destination=[...firstRow.querySelectorAll('.cell[data-slot][data-track]')].find(cell=>{
  const rect=cell.getBoundingClientRect();
  return e.clientX>=rect.left&&e.clientX<rect.right;
 });
 if(destination){
  const ch=panel.closest('[data-chapter]')?.dataset.chapter,c=(0,__dmImports["10-validation-storage"].getCh)(ch);
  if(c){e.preventDefault();addEvent(ch,c.rows.length,destination.dataset.track,true)}
 }
}}
function onRightClick(e){(0,__dmImports["00-core"].clearTooltip)();
 const railPlus=(0,__dmImports["20-motion-camera"].isGraphMode)()?e.target.closest?.('[data-action="graph-insert-chapter"]'):null;
 if(railPlus){e.preventDefault();clearMenu();(0,__dmImports["20-motion-camera"].graphSelectRailZone)(dmZone.gap(Number(railPlus.dataset.chapterAfter)+1));return}
 const graphHeader=(0,__dmImports["20-motion-camera"].isGraphMode)()?e.target.closest?.('[data-graph-chapter-header]'):null;
 if(graphHeader){e.preventDefault();openMenu(e,'graph-chapter',graphHeader.dataset.graphChapterHeader);return}
 const noteTitle=e.target.closest('.notes-section-top');
 if(noteTitle){
  e.preventDefault();const section=noteTitle.closest('[data-note-section]');if(!section)return;
  const id=section.dataset.noteSection;
  openMenu(e,'note',id);return;
 }
 const gridWhitespace=gridInsertFromOccupiedWhitespace(e);
 if(gridWhitespace){e.preventDefault();openMenu(e,'gap',gridWhitespace.chapter,{at:gridWhitespace.at,track:gridWhitespace.track});return}
 let tar=e.target.closest('[data-event],[data-drag-label],[data-category] [data-edit="cat"],[data-chapter] .chapter-bar,[data-track-drag],[data-empty-track],[data-gap],[data-slot],.attached-tag');if(!tar)return;e.preventDefault();if(tar.matches('[data-gap]')){openMenu(e,'gap',tar.dataset.ch,{at:+tar.dataset.at,track:tar.dataset.track});return}if(tar.matches('[data-slot]')){openMenu(e,'slot',tar.dataset.track,{ch:tar.dataset.ch,row:tar.dataset.row,track:tar.dataset.track});return}if(tar.matches('.attached-tag')){let tile=tar.closest('[data-event]');if(tile){openMenu(e,'attached',tar.dataset.attached,tile.dataset.event)}return}if(tar.hasAttribute('data-event'))openMenu(e,'event',tar.dataset.event);else if(tar.hasAttribute('data-drag-label'))openMenu(e,'label',tar.dataset.dragLabel);else if(tar.hasAttribute('data-track-drag'))openMenu(e,'track',tar.dataset.trackDrag);else if(tar.hasAttribute('data-empty-track'))openMenu(e,'track',tar.dataset.emptyTrack);else if(tar.hasAttribute('data-edit')&&tar.dataset.edit==='cat')openMenu(e,'cat',tar.dataset.id);else if(tar.matches('.chapter-bar'))openMenu(e,'chapter',tar.closest('[data-chapter]').dataset.chapter)}
// Efekt nawigacji jest wyłącznie wizualny (poza edytowalną treścią).
let wikiTargetFlashTimer=0;
function wikiCategoryClipboardText(category){
 return [category.name,...(0,__dmImports["10-validation-storage"].sortedLabels)(category.labels).filter(l=>l.name?.trim()).map(l=>[l.name,(0,__dmImports["06-core-state"].noteHtmlToPlain)(l.wikiHtml||'')].filter(Boolean).join('\n'))].join('\n\n');
}
function flashWikiTarget(heading){
 clearTimeout(wikiTargetFlashTimer);
 __dmImports["00-core"].root.querySelectorAll('.wiki-entry-heading.wiki-target-flash').forEach(el=>el.classList.remove('wiki-target-flash'));
 void heading.offsetWidth; // restart animacji również dla tego samego wpisu
 heading.classList.add('wiki-target-flash');
 wikiTargetFlashTimer=setTimeout(()=>{heading.classList.remove('wiki-target-flash');wikiTargetFlashTimer=0},dmCssTime('--dm-motion-arrival-duration'));
}
// Nawigacja po stabilnym identyfikatorze, nie po nazwie etykiety.
function showLabelInWiki(id){
 const label=(0,__dmImports["10-validation-storage"].getLabel)(id);
 if(!label?.name?.trim()||!__dmImports["06-core-state"].state.categories.some(cat=>cat.name?.trim()&&cat.labels.some(l=>l.id===id))){(0,__dmImports["10-validation-storage"].toast)('Najpierw nadaj nazwę etykiecie i kategorii','hints');return}
 if(__dmImports["06-core-state"].notesTab!=='wiki'){
  __dmImports["06-core-state"].notesTab='wiki';__dmImports["06-core-state"].notesSearchIndex=0;__dmImports["06-core-state"].activeNoteId=null;__dmImports["06-core-state"].activeNoteRange=null;render();
 }
 (0,__dmImports["06-core-state"].setNotesOpen)(true);
 const heading=__dmImports["00-core"].root.querySelector(`.wiki-entry[data-wiki-label="${CSS.escape(id)}"] .wiki-entry-heading`);
 if(!heading)return;
 pick('label',id);
 (0,__dmImports["40-graph-layout"].renderNotesOutline)();
 heading.tabIndex=-1;
 heading.focus({preventScroll:true});
 (0,__dmImports["40-graph-layout"].navigateNotesOutline)(heading.id);
 flashWikiTarget(heading);
}
function setEmptyGapExpanded(id,expanded=true){
 const node=__dmImports['00-core'].root.querySelector(`.migration-gap-empty[data-chapter="${CSS.escape(id)}"]`);if(!node)return;
 const anchor=__dmImports['20-motion-camera'].gridCurrentAnchor('c:'+id),motion=__dmImports['20-motion-camera'],snapshot=motion.structureMotionBegin(false,true);
 node.classList.toggle('dm-gap-expanded',expanded);if(expanded&&node.classList.contains('is-collapsed')){__dmImports['06-core-state'].collapsedChapters.delete(id);node.classList.remove('is-collapsed');const b=node.querySelector('[data-collapse]');if(b)b.setAttribute('aria-expanded','true');}
 __dmImports['40-graph-layout'].scheduleGridRailPositions();if(__dmImports['06-core-state'].state.migrationWork)renderWorkingMigration();syncScrollbarSpace();const root=__dmImports['00-core'].root;__dmImports['20-motion-camera'].applyGridCamera(anchor,root.querySelector('.upper-scroll'),root.querySelector('.h-rail'));__dmImports['40-graph-layout'].syncGridRailPositions();motion.structureMotionFinish(snapshot,anchor?.key);
}
function menuAction(e){const b=e.target.closest('[data-menu]');if(!b||!__dmImports["06-core-state"].context)return;const {type,id,extra}=__dmImports["06-core-state"].context,op=b.dataset.menu;if(b.disabled)return;clearMenu();if(type==='event'&&op.startsWith('placement-')){
 setPlacementStatus([id],op.slice('placement-'.length));return;
 }if(type==='event' &&(0,__dmImports["20-motion-camera"].isGraphMode)()&&op.startsWith('sequence-')){if(op==='sequence-above'||op==='sequence-below')(0,__dmImports["20-motion-camera"].graphSequenceInsert)(id,op==='sequence-above'?'above':'below');else (0,__dmImports["20-motion-camera"].graphSequenceReorder)(id,op==='sequence-up'?-1:1);return}if(op==='show-wiki'&&(type==='label'||type==='attached')){showLabelInWiki(id);return}if(type==='note'){if(op==='edit')(0,__dmImports["06-core-state"].startNoteTitleEdit)(id);else if(op==='delete')(0,__dmImports["06-core-state"].removeNoteSection)(id);return}
 if(type==='graph-chapter'){
  if(op==='delete')(0,__dmImports["20-motion-camera"].graphRemoveChapter)(id);
  else if(op==='edit'){const chip=__dmImports["00-core"].root.querySelector(`[data-graph-chapter-header="${CSS.escape(id)}"]`);if(chip)graphEditChapterName(chip)}
  return;
 }
 if(type==='gap'){if(op==='create')addEvent(id,extra.at,extra.track,true);else if(op==='split')splitChapter(id,extra.at);else if(op==='add-left'||op==='add-right')addTrack(extra.track,op==='add-left'?'left':'right');return}if(type==='slot'){if(op==='create')addEvent(extra.ch,extra.row,extra.track,false);else if(op==='split-above'){const ch=(0,__dmImports["10-validation-storage"].getCh)(extra.ch);if(ch)splitChapter(extra.ch,Math.max(0,ch.rows.findIndex(r=>r.id===extra.row)))}else if(op==='add-left'||op==='add-right')addTrack(extra.track,op==='add-left'?'left':'right');return}if(type==='track'&&(op==='add-left'||op==='add-right')){addTrack(id,op==='add-left'?'left':'right');return}if(type==='chapter'){if(op==='expand-gap'){const node=__dmImports['00-core'].root.querySelector(`.migration-gap-empty[data-chapter="${CSS.escape(id)}"]`);setEmptyGapExpanded(id,!node?.classList.contains('dm-gap-expanded'));return}if(op==='promote-gap'){const ch=(0,__dmImports['10-validation-storage'].getCh)(id);if(ch?.migrationGap){const state=__dmImports['06-core-state'].state,core=__dmImports['00-core'],i=state.chapters.findIndex(c=>c.id===id);delete ch.migrationGap;ch.name='';const makeGap=()=>({id:core.uid(),name:'Przestrzeń międzyrozdziałowa',desc:'',migrationGap:true,rows:[core.row()]});if(i>=0){if(i===0||!state.chapters[i-1]?.migrationGap)state.chapters.splice(i,0,makeGap());const j=state.chapters.findIndex(c=>c.id===id);if(j===state.chapters.length-1||!state.chapters[j+1]?.migrationGap)state.chapters.splice(j+1,0,makeGap());}render()}return}if(op==='chapter-description'){const st=__dmImports['06-core-state'];if(st.collapsedChapters.has(id)){st.collapsedChapters.delete(id);render()}setEmptyGapExpanded(id);const ta=__dmImports['00-core'].root.querySelector(`[data-desc="${CSS.escape(id)}"]`);if(ta){ta.classList.add('dm-desc-open');ta.focus()}return}if(op==='gap-before'||op==='gap-after'){const state=__dmImports['06-core-state'].state,core=__dmImports['00-core'],i=state.chapters.findIndex(c=>c.id===id);if(i<0)return;if(state.chapters.length>=core.PROJECT_LIMITS.chapters){__dmImports['10-validation-storage'].toast('Osiągnięto limit sekcji.');return}const ch={id:core.uid(),name:'Przestrzeń międzyrozdziałowa',desc:'',migrationGap:true,rows:[core.row()]};state.chapters.splice(i+(op==='gap-after'?1:0),0,ch);state.selected=ch.id;render();return}if(op==='chapter-up'){moveChapterDir(id,-1);return}else if(op==='chapter-down'){moveChapterDir(id,1);return}else if(op==='merge-prev'){mergeChapterWithNeighbor(id,-1);return}else if(op==='merge-next'){mergeChapterWithNeighbor(id,1);return}}if(op==='edit'){if(type==='attached')editStart('label',id);else{if(type==='chapter')setEmptyGapExpanded(id);editStart(type,id)}}else if(op==='detach'&&type==='attached'){const event=__dmImports["06-core-state"].state.events[extra];if(event)event.labels=(event.labels||[]).filter(l=>l!==id);render()}else if(op==='delete'){if(type==='attached'){const event=__dmImports["06-core-state"].state.events[extra];if(event)event.labels=(event.labels||[]).filter(l=>l!==id);render()}else{__dmImports["06-core-state"].selected={type,id};deleteSelected()}}}
/* Przewijanie podczas przeciągania przy krawędzi. */
const DRAG_EDGE_SCROLL=Object.freeze({
 zonePx:dmCssLength('--dm-drag-edge-zone'),outsidePx:dmCssLength('--dm-drag-edge-outside'),minPxPerFrame:dmCssLength('--dm-drag-edge-min-step'),maxPxPerFrame:dmCssLength('--dm-drag-edge-max-step'),
 horizontalZonePx:dmCssLength('--dm-drag-edge-horizontal-zone'),horizontalMaxPxPerFrame:dmCssLength('--dm-drag-edge-horizontal-max-step')
});
let dragEdgePointer=null,dragEdgeFrame=0,dragEdgePreviousTime=0;
function dragEdgeStop(){
 if(dragEdgeFrame)cancelAnimationFrame(dragEdgeFrame);
 dragEdgeFrame=0;dragEdgePointer=null;dragEdgePreviousTime=0;
}
function dragEdgeSpeed(coord,start,end,zone,outside,maxSpeed){
 const distance=coord<start+zone ? (start+zone-coord) : coord>end-zone ? -(coord-(end-zone)) : 0;
 if(coord<start-outside||coord>end+outside||!distance)return 0;
 const strength=Math.min(1,Math.abs(distance)/(zone+outside));
 return Math.sign(distance)*(DRAG_EDGE_SCROLL.minPxPerFrame+(maxSpeed-DRAG_EDGE_SCROLL.minPxPerFrame)*strength*strength);
}
function dragEdgeInBoard(x){
 const center=__dmImports["00-core"].root.querySelector('.center-head');if(!center)return false;
 const rect=center.getBoundingClientRect();
 const inset=dmCssLength('--dm-drag-safe-inset',center)*(center.currentCSSZoom||1);
 return x>=rect.left+inset&&x<=rect.right-inset;
}
function dragEdgeRemember(e){
 if(!boardDragCanScroll()||!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;
 dragEdgePointer={x:e.clientX,y:e.clientY};
 if(!dragEdgeFrame)dragEdgeFrame=requestAnimationFrame(dragEdgeTick);
}
function dragEdgeSafeY(scroll,rect,y){
 const inset=dmCssLength('--dm-drag-safe-inset',scroll)*(scroll.currentCSSZoom||1);
 const limit=Math.min(inset,rect.height/2);
 return Math.max(rect.top+limit,Math.min(rect.bottom-limit,y));
}
function dragEdgeNormalizeTarget(e){
 if(!__dmImports["06-core-state"].drag||__dmImports["06-core-state"].drag.kind!=='event')return e;
 const scroll=__dmImports["00-core"].root.querySelector('.upper-scroll');if(!scroll)return e;
 const r=scroll.getBoundingClientRect();
 if(!dragEdgeInBoard(e.clientX)||e.clientY<r.top-DRAG_EDGE_SCROLL.outsidePx||e.clientY>r.bottom+DRAG_EDGE_SCROLL.outsidePx)return e;
 // Gdy wskaźnik dotyka paska przewijania lub panelu ETYKIETY,
 // szukamy miejsca na planszy pod tą samą współrzędną X.
 const safeY=dragEdgeSafeY(scroll,r,e.clientY);
 const at=document.elementFromPoint(e.clientX,safeY);
 if(!at)return e;
 if(at===e.target&&safeY===e.clientY)return e;
 return {target:at,clientX:e.clientX,clientY:safeY};
}
function boardDragCanScroll(){
 return ['event','chapter'].includes(__dmImports["06-core-state"].drag?.kind);
}
function scrollBoardDuringDrag(scroll,rail,dx,dy){
 const y=scroll.scrollTop,x=rail?.scrollLeft;
 if(dy)scroll.scrollTop+=dy;
 if(dx&&rail){rail.scrollLeft+=dx;if(rail.scrollLeft!==x)syncH();}
 if((scroll.scrollTop!==y||rail?.scrollLeft!==x)&&dragEdgePointer){
  refreshDragTarget(dragEdgePointer.x,dragEdgePointer.y,scroll);
 }
}
function dragEdgeTick(now){
 dragEdgeFrame=0;
 const root=__dmImports["00-core"].root,point=dragEdgePointer;
 const scroll=root.querySelector('.upper-scroll'),rail=root.querySelector('.h-rail');
 if(!point||!scroll||!boardDragCanScroll()){dragEdgeStop();return;}
 const rect=scroll.getBoundingClientRect(),config=DRAG_EDGE_SCROLL;
 const elapsed=dragEdgePreviousTime?Math.min(2,(now-dragEdgePreviousTime)/16.67):1;
 dragEdgePreviousTime=now;
 const chapter=__dmImports["06-core-state"].drag.kind==='chapter';
 const shell=chapter?root.querySelector('.upper-shell')?.getBoundingClientRect():null;
 const inBoard=dragEdgeInBoard(point.x),inSection=shell&&point.x>=shell.left&&point.x<=shell.right;
 const dy=inBoard||inSection?dragEdgeSpeed(point.y,rect.top,rect.bottom,config.zonePx,config.outsidePx,config.maxPxPerFrame):0;
 let dx=0;
 if(inBoard&&!chapter&&rail&&point.y>=rect.top-config.outsidePx&&point.y<=rect.bottom+config.outsidePx){
  const middle=root.querySelector('.center-head').getBoundingClientRect();
  dx=dragEdgeSpeed(point.x,middle.left,middle.right,config.horizontalZonePx,0,config.horizontalMaxPxPerFrame);
 }
 scrollBoardDuringDrag(scroll,rail,-dx*elapsed/(rail?.currentCSSZoom||1),-dy*elapsed/(scroll.currentCSSZoom||1));
 dragEdgeFrame=requestAnimationFrame(dragEdgeTick);
}
function gridDropFallback(e){
 if((0,__dmImports["20-motion-camera"].isGraphMode)()||__dmImports["06-core-state"].state.orientation!=='vertical'||__dmImports["10-validation-storage"].compactView)return null;
 const mid=e.target.closest?.('.chapter-middle');if(!mid)return null;
 const chapterEl=mid.closest('.chapter[data-chapter]'),chapter=(0,__dmImports["10-validation-storage"].getCh)(chapterEl?.dataset.chapter);
 const board=mid.querySelector('.board-shift');
 if(!chapter||!board)return null;
 const first=board.querySelector(':scope > .moment');
 const cells=[...(first||board.querySelector('.moment'))?.querySelectorAll('.cell[data-slot][data-track]')||[]];
 const destination=cells.find(el=>{const rect=el.getBoundingClientRect();return e.clientX>=rect.left&&e.clientX<=rect.right});
 if(!destination)return null;
 const rows=[...board.querySelectorAll(':scope > .moment')];
 let index=0;for(const r of rows){const rect=r.getBoundingClientRect();if(e.clientY>rect.top+rect.height/2)index++;else break}
 const track=destination.dataset.track;
 const hit=[...board.querySelectorAll('[data-gap]')].find(n=>n.dataset.track===track&&Number(n.dataset.at)===index)||destination;
 return {dest:{ch:chapter.id,index,track,gap:true},hit};
}
/* Cel rozdziału można wskazać na całej jego powierzchni, nie tylko
   na wąskim nagłówku. Dwa stabilne sposoby wstawienia: przed / po. */
function gridChapterDropCandidate(x,y,target){
 if((0,__dmImports["20-motion-camera"].isGraphMode)()||!Number.isFinite(x)||!Number.isFinite(y))return null;
 const scroll=__dmImports["00-core"].root.querySelector('.upper-scroll');
 if(!scroll)return null;
 const view=scroll.getBoundingClientRect();
 if(y<view.top-DRAG_EDGE_SCROLL.outsidePx||y>view.bottom+DRAG_EDGE_SCROLL.outsidePx)return null;
 const shell=__dmImports["00-core"].root.querySelector('.upper-shell')?.getBoundingClientRect();
 if(!shell||x<shell.left||x>shell.right)return null;
 const safeY=Math.max(view.top+8,Math.min(view.bottom-8,y));
 let chapter=target?.closest?.('.chapter[data-chapter]');
 const rectMatches=ch=>{
  const r=ch.getBoundingClientRect();
  return safeY>=r.top&&safeY<=r.bottom;
 };
 if(!chapter||!rectMatches(chapter)){
  chapter=[...scroll.querySelectorAll('.chapter[data-chapter]')].find(rectMatches);
 }
 if(!chapter)return null;
 const rect=chapter.getBoundingClientRect();
 return {id:chapter.dataset.chapter,side:safeY<rect.top+rect.height/2?'before':'after',element:chapter};
}
function gridChapterDropPreview(candidate){
 __dmImports["00-core"].root.querySelectorAll('.chapter-reorder-before,.chapter-reorder-after').forEach(el=>el.classList.remove('chapter-reorder-before','chapter-reorder-after'));
 let guide=document.querySelector('.dm-chapter-drop-guide');
 if(!candidate||__dmImports["06-core-state"].drag?.kind!=='chapter'||candidate.id===__dmImports["06-core-state"].drag.id){guide?.remove();return}
 candidate.element.classList.add(candidate.side==='before'?'chapter-reorder-before':'chapter-reorder-after');
 const view=__dmImports["00-core"].root.querySelector('.upper-scroll')?.getBoundingClientRect();
 const rect=candidate.element.getBoundingClientRect();
 const boundary=candidate.side==='before'?rect.top:rect.bottom;
 if(!view||boundary>=view.top+2&&boundary<=view.bottom-2){guide?.remove();return}
 if(!guide){guide=document.createElement('div');guide.className='dm-drop-guide dm-chapter-drop-guide';document.body.appendChild(guide)}
 guide.style.top=(boundary<view.top?view.top+2:view.bottom-4)+'px';
 guide.style.left=rect.left+'px';guide.style.width=rect.width+'px';
 const name=candidate.element.querySelector('.chapter-index')?.textContent?.trim()||'';
 guide.dataset.dropLabel=(candidate.side==='before'?'PRZED ':'ZA ')+(name||'ROZDZIAŁEM');
}
function gridChapterReorder(id,candidate){
 if(!candidate||!id||candidate.id===id||(0,__dmImports["20-motion-camera"].isGraphMode)())return false;
 return applyGridChapterReorder(id,candidate.id,candidate.side);
}
// Shift/kółko i deltaX przewijają poziomo w trakcie gestu.
function dragWheelDuringMove(e){
 if(!boardDragCanScroll()||e.ctrlKey)return;
 const shell=__dmImports["00-core"].root.querySelector('.upper-shell');
 if(!shell||!shell.contains(e.target))return;
 const scroll=__dmImports["00-core"].root.querySelector('.upper-scroll'),rail=__dmImports["00-core"].root.querySelector('.h-rail');
 if(!scroll)return;
 const unit=e.deltaMode===1?16:e.deltaMode===2?scroll.clientHeight:1;
 const vertical=e.shiftKey?0:e.deltaY*unit;
 const horizontal=(e.deltaX+(e.shiftKey?e.deltaY:0))*unit;
 e.preventDefault();e.stopImmediatePropagation();
 scrollBoardDuringDrag(scroll,rail,horizontal,vertical);
}
const BOARD_DRAG_SOURCE='.tile[data-event], [data-track-drag], .chapter-bar[data-ch-drag], [data-drag-label]';
let boardPointerPending=null,boardPointerActive=null,boardPointerGhost=null;
let boardPointerBlockClick=false;
function boardPointerDown(e){
 if(!e.isPrimary||boardPointerActive)return;
 boardPointerBlockClick=false;
 if(interactionDialog()||e.button!==0||e.pointerType==='touch')return;
 if(e.target.closest('button,input,select,textarea,[contenteditable="true"],[contenteditable="plaintext-only"],.context-menu,.notes-panel'))return;
 const source=e.target.closest(BOARD_DRAG_SOURCE);
 if(!source)return;
 const {event,trackDrag,chDrag,dragLabel}=source.dataset;
 const kind=event?'event':trackDrag?'track':chDrag?'chapter':'label';
 const id=event||trackDrag||chDrag||dragLabel;
 const rect=source.getBoundingClientRect(),fraction=(position,length)=>Math.max(0,Math.min(1,position/Math.max(1,length)));
 boardPointerPending={kind,id,source,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,
  project:__dmImports["06-core-state"].state,
  threshold:dmCssLength('--dm-drag-start-threshold',source)*(source.currentCSSZoom||1),
  grab:{fx:fraction(e.clientX-rect.left,rect.width),fy:fraction(e.clientY-rect.top,rect.height)}};
}
function beginDragGesture(p){
 clearBoardDropGesture();
 (0,__dmImports["00-core"].clearTooltip)();
 clearRailPreviews();
 const {kind,id,source}=p,d={kind,id};
 p.tiles=[source];
 const graph=__dmImports["20-motion-camera"];
 if(kind==='event'&&graph.isGraphMode()){
  const {boardSelection}=__dmImports["10-validation-storage"],events=p.project.events;
  const ids=boardSelection.includes(id)?boardSelection.filter(eventId=>!!events[eventId]):[id];
  d.sequence=graph.graphSequenceMembers(id);
  d.zones=graph.graphChaptersVisible()?graph.graphChapterZones(graph.graphNetwork()):null;
  d.ids=[...new Set(ids.flatMap(eventId=>eventId===id?d.sequence:graph.graphSequenceMembers(eventId)))];
  const board=source.closest('.graph-board');
  const members=graphDropIsSequence(d)?d.sequence:d.ids;
  p.tiles=members.map(eventId=>board?.querySelector('.tile[data-event="'+CSS.escape(eventId)+'"]')).filter(Boolean);
 }
 __dmImports["06-core-state"].drag=d;
 for(const node of p.tiles)node.classList.add('dragging');
}
function pointerGhostClone(source,kind){
 const rect=source.getBoundingClientRect(),style=getComputedStyle(source);
 if(!rect.width||!rect.height)return null;
 const node=source.cloneNode(true);
 node.classList.remove('selected','dragging','drop','track-reorder-before','track-reorder-after','graph-choice-one','graph-choice-two','graph-choice-more','is-navigation-target','is-nav-arriving');
 node.classList.add('dm-grid-drag-ghost',kind);
 dmMakeVisualOnly(node,{stripTitle:true});
 Object.assign(node.style,{width:rect.width+'px',height:rect.height+'px',background:style.backgroundColor,color:style.color});
 node.style.setProperty('--dm-font-scale',style.getPropertyValue('--dm-font-scale'));
 return {source,node,rect,style};
}
function boardPointerMakeGhost(p,x,y){
 let node;
 if(p.kind==='track'){
  const header=p.source.matches('.track-head,.flip-title')?p.source:[...__dmImports["00-core"].root.querySelectorAll(`.track-head[data-track-drag="${CSS.escape(p.id)}"],.flip-title[data-track-drag="${CSS.escape(p.id)}"]`)].find(n=>n.getBoundingClientRect().width>0&&n.getBoundingClientRect().height>0);
  const copy=header&&pointerGhostClone(header,'dm-track-drag-ghost');
  if(copy){
   const {rect}=copy;node=copy.node;
   const horizontal=header.classList.contains('flip-title');
   p.ghostHeader={horizontal,left:rect.left,top:rect.top,offsetX:Math.max(0,Math.min(rect.width,p.startX-rect.left)),offsetY:Math.max(0,Math.min(rect.height,p.startY-rect.top))};
   p.grab={fx:p.ghostHeader.offsetX/Math.max(1,rect.width),fy:p.ghostHeader.offsetY/Math.max(1,rect.height)};
   header.classList.add('dragging');
  }
 }
 if(!node&&p.kind!=='track'){
  const drag=__dmImports["06-core-state"].drag;
  const sources=graphDropIsSequence(drag)?p.tiles:[p.source];
  const copies=sources.map(source=>pointerGhostClone(source,'dm-board-drag-ghost')).filter(Boolean);
  for(const {node:copy,style} of copies){
   Object.assign(copy.style,{border:style.border,borderRadius:style.borderRadius,padding:style.padding});
   for(const key of ['--tile-accent','--dm-tile-padding','--dm-tile-border-width'])copy.style.setProperty(key,style.getPropertyValue(key));
  }
  const picked=copies.find(copy=>copy.source===p.source);
  if(picked){
   node=picked.node;
   const {width,height}=picked.rect;
   p.ghostBoard={x:width*p.grab.fx,y:height*p.grab.fy};
   if(copies.length>1){
    node=document.createElement('div');node.className='dm-board-drag-group';
    node.append(...copies.map(copy=>copy.node));
    p.ghostBoard.y+=copies.slice(0,copies.indexOf(picked)).reduce((height,copy)=>height+copy.rect.height,0);
   }
  }
 }
 if(!node){
  node=document.createElement('div');node.className='dm-grid-drag-ghost';
  node.textContent=p.kind==='chapter'?`Rozdział: ${__dmImports["06-core-state"].state.chapters.find(c=>c.id===p.id)?.name||'bez nazwy'}`:p.kind==='track'?((0,__dmImports["10-validation-storage"].getTrack)(p.id)?.name||'Wątek'):(__dmImports["06-core-state"].state.events[p.id]?.text||'Wydarzenie');
 }
 if(!node.inert)dmMakeVisualOnly(node);
 document.body.appendChild(node);boardPointerGhost=node;
 boardPointerGhostMove(x,y);
}
function boardPointerGhostMove(x,y){
 if(!boardPointerGhost)return;
 const h=boardPointerActive?.ghostHeader;
 if(h){
  const px=h.horizontal?h.left:x-h.offsetX,py=h.horizontal?y-h.offsetY:h.top;
  boardPointerGhost.style.transform=`translate(${px}px,${py}px)`;
  return;
 }
 const board=boardPointerActive?.ghostBoard;if(board){boardPointerGhost.style.transform=`translate(${x-board.x}px,${y-board.y}px)`;return;}
 const pos=dmFitRect(x+dmCssLength('--dm-drag-ghost-offset-x'),y+dmCssLength('--dm-drag-ghost-offset-y'),boardPointerGhost.offsetWidth,boardPointerGhost.offsetHeight);
 boardPointerGhost.style.transform=`translate(${pos.x}px,${pos.y}px)`;
}
function trackHalfGap(node){
 const gap=Number.parseFloat(getComputedStyle(node.parentElement).columnGap)||0;
 return gap*(node.currentCSSZoom||1)/2;
}
function trackReorderGuide(target,after=false){
 let guide=document.querySelector('.dm-track-drop-guide');
 if(!target){guide?.remove();return;}
 const node=target.node,r=node.getBoundingClientRect(),horizontal=node.classList.contains('flip-title');
 const view=__dmImports["00-core"].root.querySelector('.upper-scroll')?.getBoundingClientRect();
 const clip=__dmImports["00-core"].root.querySelector('.head-clip')?.getBoundingClientRect();
 if(!view||!clip){guide?.remove();return;}
 if(!guide){guide=document.createElement('div');guide.className='dm-drop-guide dm-track-drop-guide';guide.setAttribute('aria-hidden','true');document.body.appendChild(guide);}
 guide.classList.toggle('is-horizontal',horizontal);
 if(horizontal){
  const lane=node.closest('.flip-track')?.getBoundingClientRect()||r;
  const y=Math.max(view.top+2,Math.min(view.bottom-2,after?lane.bottom:lane.top));
  const right=Math.min(view.right,lane.right);
  Object.assign(guide.style,{left:Math.max(view.left,lane.left)+'px',top:(y-dmCssLength('--dm-drag-guide-width')/2)+'px',width:Math.max(0,right-Math.max(view.left,lane.left))+'px',height:'var(--dm-drag-guide-width)'});
 }else{
  const neighbor=after?node.nextElementSibling:node.previousElementSibling;
  const n=neighbor?.matches('.track-head,.track-new')?neighbor.getBoundingClientRect():null;
  const x=n?(after?(r.right+n.left)/2:(r.left+n.right)/2):(after?r.right+trackHalfGap(node):r.left-trackHalfGap(node));
  Object.assign(guide.style,{left:(Math.max(clip.left+dmCssLength('--dm-drag-guide-width')/2,Math.min(clip.right-dmCssLength('--dm-drag-guide-width')/2,x))-dmCssLength('--dm-drag-guide-width')/2)+'px',top:r.top+'px',width:'var(--dm-drag-guide-width)',height:Math.max(0,view.bottom-r.top)+'px'});
 }
}
function boardPointerTarget(e){
 const {clientX,clientY}=e;
 return dragEdgeNormalizeTarget({target:document.elementFromPoint(clientX,clientY),clientX,clientY});
}
function boardPointerMove(e){
 const p=boardPointerPending||boardPointerActive;
 if(!p||e.pointerId!==p.pointerId)return;
 if(!(e.buttons&1)||p.project!==__dmImports["06-core-state"].state){boardPointerCancel();return;}
 if(!boardPointerActive){
  if(Math.hypot(e.clientX-p.startX,e.clientY-p.startY)<p.threshold)return;
  if(!p.source.isConnected){
   if(p.kind==='track')p.source=__dmImports["00-core"].root.querySelector('[data-track-drag="'+CSS.escape(p.id)+'"]');
   if(!p.source?.isConnected){boardPointerPending=null;return;}
  }
  beginDragGesture(p);
  boardPointerActive=p;boardPointerPending=null;
  if(p.kind==='event')workingMigrationHighlight(p.id);
  p.oldUserSelect=document.body.style.userSelect;
  document.body.style.userSelect='none';
  window.getSelection()?.removeAllRanges();
  boardPointerMakeGhost(p,e.clientX,e.clientY);
 }
 e.preventDefault();
 boardPointerGhostMove(e.clientX,e.clientY);
 dragEdgeRemember(e);
 const hit=boardPointerTarget(e);
 previewDropTarget(resolveDropTarget(hit));
}
function boardPointerClear(){
 const p=boardPointerActive;
 boardPointerPending=null;boardPointerActive=null;
 boardPointerGhost?.remove();boardPointerGhost=null;
 if(p){
  document.body.style.userSelect=p.oldUserSelect;
  clearBoardDropGesture();
  boardPointerBlockClick=true;
 }
}
function boardPointerUp(e){
 if(boardPointerPending?.pointerId===e.pointerId){boardPointerPending=null;return;}
 const p=boardPointerActive;if(!p||e.pointerId!==p.pointerId)return;
 e.preventDefault();
 const hit=boardPointerTarget(e),root=__dmImports["00-core"].root;
 const drag=__dmImports["06-core-state"].drag;
 const target=p.project===__dmImports["06-core-state"].state&&hit.target&&root.contains(hit.target)?resolveDropTarget(hit,drag):null;
 boardPointerClear();
 if(!target)return;
 if(target.blocked){__dmImports["10-validation-storage"].toast(target.blocked,'hints');return;}
 const point={...hit,grab:p.grab,sourceChapter:p.source.closest('.chapter')?.dataset.chapter};
 withGridGesture(point,()=>commitBoardDrop(drag,target,point));
}
function boardPointerCancel(e){
 const p=boardPointerPending||boardPointerActive;
 if(p&&(e?.pointerId===undefined||e.pointerId===p.pointerId))boardPointerClear();
}
let sequenceDropGuide=null;
// Only a selection consisting of one sequence has a lane insertion guide.
function graphDropIsSequence(d){return d.sequence?.length>1&&d.ids.every(id=>d.sequence.includes(id));}
function sequenceDragTarget(board,trackId,slot,zone){
 if(!trackId||!slot)return;
 const {before:beforeId,beforeNode:before,last}=slot;
 const lane=board.classList.contains('graph-local-columns')?[...board.querySelectorAll('.graph-local-lane')].find(n=>n.dataset.localTrack===trackId&&Number(n.dataset.localZone)===zone):[...board.querySelectorAll('.graph-lane,.empty-lane')].find(n=>(n.dataset.graphTrack||n.dataset.emptyTrack)===trackId);
 const band=zone===null?null:board.querySelector(`.graph-chapter-band[data-graph-zone="${zone}"]`),anchor=before||last||lane;if(!anchor)return;
 const guide=document.createElement('div');guide.className='dm-drop-guide sequence-drop-guide'+(beforeId&&(0,__dmImports["20-motion-camera"].graphSequencePrevious)(beforeId)?' is-blocked':'');
 const offset=dmCssLength(before||last?'--dm-sequence-drop-offset':'--dm-sequence-drop-empty-offset',board);
 guide.style.left=anchor.offsetLeft+'px';guide.style.width=anchor.offsetWidth+'px';
 guide.style.top=Math.max(0,before?before.offsetTop-offset:last?last.offsetTop+last.offsetHeight+offset:(band?.offsetTop||0)+offset)+'px';
 board.append(guide);sequenceDropGuide=guide;
}
// Track reorder is a pointer gesture: the header and the board share an X axis.
// A gap is a valid drop position, not a dead zone. Horizontal SIATKA uses Y.
function trackReorderTarget(e,id){
 const t=e.target;
 if(!t?.closest)return null;
 const flip=t.closest('.flip-track');
 if(flip&&!(0,__dmImports["20-motion-camera"].isGraphMode)()){
  const target=flip.querySelector('.flip-title[data-track-drag]');
  return target?{node:target,id:target.dataset.trackDrag}:null;
 }
 const direct=t.closest('[data-track-drag]');
 const headers=[...__dmImports["00-core"].root.querySelectorAll('.track-head[data-track-drag]')];
 const clip=__dmImports["00-core"].root.querySelector('.head-clip')?.getBoundingClientRect();
 if(!headers.length)return direct?{node:direct,id:direct.dataset.trackDrag}:null;
 if(!t.closest('.head-clip,[data-board-clip]')||!clip||e.clientX<clip.left||e.clientX>clip.right)return null;
 const boxes=headers.map(node=>({node,r:node.getBoundingClientRect(),id:node.dataset.trackDrag}));
 const first=boxes[0],last=boxes.at(-1),halfGap=trackHalfGap(first.node);
 if(e.clientX<first.r.left-halfGap||e.clientX>last.r.right+halfGap)return null;
 // Between columns choose the insertion boundary based on travel direction.
 let target=boxes.find(b=>e.clientX>=b.r.left&&e.clientX<=b.r.right);
 if(!target){
  const source=boxes.findIndex(b=>b.id===id);
  const right=boxes.findIndex(b=>b.r.left>e.clientX);
  const index=right<0?boxes.length-1:Math.max(0,right>source?right-1:right);
  target=boxes[index];
 }
 return target?{node:target.node,id:target.id}:null;
}
// One hit-test dispatch for the pointer, scroll refresh and drop.
// Model-specific move/validation functions remain separate.
function resolveDropTarget(e,d=__dmImports["06-core-state"].drag){
 if(!d||!e.target?.closest)return null;
 const graph=__dmImports["20-motion-camera"];
 if(d.kind==='track'){const target=trackReorderTarget(e,d.id);return target&&target.id!==d.id?{kind:'track',target}:null;}
 if(d.kind==='label'){
  const hit=e.target.closest('.tile[data-event]'),event=hit&&__dmImports["06-core-state"].state.events[hit.dataset.event];
  if(event)return {kind:'label',hit,blocked:event.labels?.includes(d.id)?'Ta etykieta jest już przypięta.':null};
  return null;
 }
 if(d.kind==='chapter'){const target=gridChapterDropCandidate(e.clientX,e.clientY,e.target);return target&&target.id!==d.id?{kind:'chapter',target}:null;}
 if(d.kind!=='event')return null;
 if(graph.isGraphMode()){
  const board=e.target.closest('.graph-board');if(!board)return null;
  const track=graph.graphTrackAt(board,e.clientX,e.clientY),zone=graph.graphChaptersVisible()?graph.graphChapterDropZoneAt(board,e.clientY):null;
  if(!track&&zone===null)return null;
  const slot=track?graph.graphInsertionSlot(board,track,e.clientY,d.ids||[d.id],zone):null;
  const before=slot?.before||null,ids=d.ids||[d.id],sequence=graphDropIsSequence(d);
  const desired=graph.graphChapterTarget(zone),memberships=graph.graphChapterMembership();
  const moveZone=zone!==null&&ids.some(id=>d.zones?.get(id)!==zone||(memberships[id]||null)!==desired);
  let blocked=null;
  if(sequence&&!track)blocked='Upuść sekwencję wewnątrz wątku.';
  else if(!sequence&&!moveZone&&ids.length>1)blocked=zone===null?'Upuść zaznaczoną grupę wewnątrz rozdziału lub przerwy.':'Grupa jest już w tym obszarze. Upuść ją w innym rozdziale lub przerwie.';
  else if((sequence||!moveZone)&&before&&graph.graphSequencePrevious(before))blocked='Nie można rozdzielić sekwencji przez przeciąganie.';
  return {kind:'graph',board,track,zone,slot,before,sequence,desired,moveZone,blocked,hit:e.target.closest('.graph-node,.graph-lane,.empty-lane')};
 }
 const target=gridEventDrop(e);return target?{kind:'grid',...target}:null;
}
function clearDropFeedback(keep=null){
 __dmImports["00-core"].root.querySelectorAll('.dm-drop-target,.drop,.is-drop-target,.track-reorder-before,.track-reorder-after').forEach(n=>n.classList.remove('dm-drop-target','dm-drop-blocked','drop','is-drop-target','track-reorder-before','track-reorder-after'));
 if(keep?.kind!=='chapter')gridChapterDropPreview(null);
 if(keep?.kind!=='track')trackReorderGuide(null);
 if(!keep?.empty)clearEmptyLanePreview();
 sequenceDropGuide?.remove();sequenceDropGuide=null;
}
function markBoardDropTarget(node,target,className='drop'){
 node?.classList.add('dm-drop-target',className);
 node?.classList.toggle('dm-drop-blocked',!!target.blocked);
}
function previewDropTarget(target){
 // Reuse the empty-lane preview when moving within the same destination.
 clearDropFeedback(target);
 const d=__dmImports["06-core-state"].drag;
 if(!target||!d)return;
 if(target.kind==='track'){
  const a=__dmImports["06-core-state"].state.tracks.findIndex(t=>t.id===d.id),b=__dmImports["06-core-state"].state.tracks.findIndex(t=>t.id===target.target.id);
  markBoardDropTarget(target.target.node,target);
  target.target.node.classList.add(a<b?'track-reorder-after':'track-reorder-before');trackReorderGuide(target.target,a<b);return;
 }
 if(target.kind==='chapter'){gridChapterDropPreview(target.target);return;}
 if(target.kind==='graph'){
  const {board,track,slot,zone,hit}=target,band=zone!==null?board.querySelector(`.graph-chapter-band[data-graph-zone="${zone}"]`):null;
  markBoardDropTarget(band,target,'is-drop-target');
  if(target.sequence)sequenceDragTarget(board,track,slot,zone);
  if(!band&&!(hit?.classList.contains('graph-node')&&hit.dataset.graphTrack===locateEvent(d.id)?.t.id))markBoardDropTarget(hit,target);
  return;
 }
 markBoardDropTarget(target.hit,target);if(target.empty)showEmptyLanePreview(target.dest);
}
function refreshDragTarget(x,y,scroll){
 const target=document.elementFromPoint(x,y)||scroll;
 const e=dragEdgeNormalizeTarget({target,clientX:x,clientY:y});
 previewDropTarget(resolveDropTarget(e));
}
function commitBoardDrop(drag,target,point){
 const {id}=drag,{kind}=target;
 if(kind==='graph'){
  const graph=__dmImports["20-motion-camera"],{track,before,zone,sequence,moveZone,desired}=target;
  const {clientY,grab}=point;
  if(sequence)graph.graphMoveSequence(id,track,before,clientY,zone,grab.fy);
  else if(moveZone)graph.graphChapterMove(drag.ids||[id],desired,clientY,false,zone,id,grab.fy);
  else if(track)graph.graphMove(id,track,before,clientY,false,grab.fy);
  return;
 }
 if(kind==='label'){
  const event=__dmImports["06-core-state"].state.events[target.hit.dataset.event];
  if(event){(event.labels||=[]).push(id);render();}
  return;
 }
 if(kind==='grid'){moveTile(id,target.dest);return;}
 if(kind==='track'){
  const tracks=__dmImports["06-core-state"].state.tracks;
  const from=tracks.findIndex(t=>t.id===id),to=tracks.findIndex(t=>t.id===target.target.id);
  if(from<0||to<0||from===to)return;
  tracks.splice(to,0,tracks.splice(from,1)[0]);
  render({gridAnchor:gridActionAnchor('t:'+id)});
  return;
 }
 if(kind==='chapter')gridChapterReorder(id,target.target);
}
// One delegated lifecycle for the insertion previews, separate model geometry.
function clearRailPreviews(){
 (0,__dmImports["20-motion-camera"].graphChapterPreviewClear)();
 __dmImports["00-core"].root.querySelectorAll('.dm-rail-action.is-hovered').forEach(button=>{
  (0,__dmImports["40-graph-layout"].gridRailHover)(button,false);
 });
}
function railPreviewInteraction(e,on){
 if(e.pointerType==='touch')return;
 const button=e.target.closest?.('.dm-rail-action');
 if(!button||button.contains(e.relatedTarget))return;
 if(button.matches('.grid-rail-add,.grid-empty-gap-plus')){
  if(on)__dmImports["00-core"].root.querySelectorAll('.dm-rail-action.is-hovered').forEach(other=>{if(other!==button)(0,__dmImports["40-graph-layout"].gridRailHover)(other,false)});
  (0,__dmImports["40-graph-layout"].gridRailHover)(button,on);
 }else if(button.matches('[data-action="graph-insert-chapter"],[data-action="graph-rail-create"]')){
  if(on)(0,__dmImports["20-motion-camera"].graphChapterPreviewStart)(button);
  else if(__dmImports["20-motion-camera"].graphChapterPreviewTrigger===button)(0,__dmImports["20-motion-camera"].graphChapterPreviewClear)();
 }
}
for(const type of ['pointerover','focusin','pointerout','focusout']){
 __dmImports["00-core"].root.addEventListener(type,e=>railPreviewInteraction(e,type==='pointerover'||type==='focusin'));
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearRailPreviews()},true);
__dmImports["00-core"].root.addEventListener('pointerover',e=>{
 const hit=(0,__dmImports["00-core"].tooltipAt)(e.target);
 if(e.pointerType!=='touch'&&hit!==__dmImports["00-core"].tipTarget)(0,__dmImports["00-core"].scheduleTooltip)(hit,e.clientX,e.clientY);
});
__dmImports["00-core"].root.addEventListener('pointerout',e=>{
 if(__dmImports["00-core"].tipTarget&&!__dmImports["00-core"].tipTarget.contains(e.relatedTarget))(0,__dmImports["00-core"].clearTooltip)();
});
__dmImports["00-core"].root.addEventListener('pointermove',e=>{__dmImports["00-core"].tipX=e.clientX;__dmImports["00-core"].tipY=e.clientY;if(__dmImports["00-core"].tipNode)(0,__dmImports["00-core"].placeTooltip)()});
// Adopt a manually scrolled edit position after the browser consumes the gesture.
__dmImports["00-core"].root.addEventListener('wheel',e=>{
 const scroll=e.target.closest('.upper-scroll');
 if(scroll)(0,__dmImports["20-motion-camera"].boardCameraAfterWheel)(scroll);
},{passive:true});
__dmImports["00-core"].root.addEventListener('pointerdown',__dmImports["00-core"].clearTooltip,true);

__dmImports["00-core"].root.addEventListener('focusin',e=>{
 const hit=(0,__dmImports["00-core"].tooltipAt)(e.target);
 if(hit){const r=hit.getBoundingClientRect();(0,__dmImports["00-core"].scheduleTooltip)(hit,r.left+r.width/2,r.bottom)}
});
__dmImports["00-core"].root.addEventListener('focusout',__dmImports["00-core"].clearTooltip);
window.addEventListener('blur',()=>{(0,__dmImports["00-core"].clearTooltip)();clearRailPreviews()});
window.addEventListener('scroll',__dmImports["00-core"].clearTooltip,true);
__dmImports["00-core"].root.addEventListener('pointerover',e=>{const handle=e.target.closest?.('.gap-split');if(handle)showSplitGuide(handle)});
__dmImports["00-core"].root.addEventListener('pointerout',e=>{const handle=e.target.closest?.('.gap-split');if(handle&&!handle.contains(e.relatedTarget))hideSplitGuide()});
__dmImports["00-core"].root.addEventListener('focusin',e=>{
 const editor=(0,__dmImports["06-core-state"].richEditorFrom)(e.target);
 if(editor)__dmImports["06-core-state"].activeNoteId=editor.dataset.noteText||('wiki:'+editor.dataset.wikiText);
});
// edycja innych pól (nazwa wątku / rozdziału / etykiety)
// wciąż wymaga pełnego renderu na blur. Przechwytujemy więc intencję
// kliknięcia + przed usunięciem DOM, dla GRAFU i SIATKI. Edytor tekstu
// WYDARZENIA nie renderuje już na blur i obsługuje normalny click.
__dmImports["00-core"].root.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary)return;
 const plus=e.target.closest?.('.grid-rail-add[data-split-here],[data-action="graph-insert-chapter"],[data-action="graph-rail-create"]');
 if(!plus)return;
 const editor=document.activeElement;
 if(!editor?.matches?.('.edit-input')||editor.closest('[data-edit="event"]'))return;
 // Pamiętamy tożsamość operacji przed blur i ewentualnym renderowaniem.
 const type=plus.hasAttribute('data-split-here')?'grid':plus.dataset.action;
 const chapter=plus.dataset.id,at=Number(plus.dataset.at);
 const after=Number(plus.dataset.chapterAfter),side=plus.dataset.chapterSide||'end',anchorY=plus.getBoundingClientRect().top;
 if(!creationGestureAllowed(e,'chapter')){e.preventDefault();return}
 e.preventDefault();e.stopImmediatePropagation();
 editor.blur();
 if(type==='grid')splitChapter(chapter,at);
 else if(type==='graph-rail-create')(0,__dmImports["20-motion-camera"].graphRailCreateChapter)();
 else if(type==='graph-insert-chapter'){
  __dmImports["20-motion-camera"].graphChapterPreviewCooldownUntil=Date.now()+__dmImports["00-core"].UI_INTERACTION.chapterPreviewCooldownMs;
  (0,__dmImports["20-motion-camera"].graphChapterPreviewClear)();(0,__dmImports["20-motion-camera"].graphInsertChapter)(after,side,anchorY);
 }
},true);
__dmImports["00-core"].root.addEventListener('pointerdown',__dmImports["06-core-state"].startPanelResize,true);
__dmImports["00-core"].root.addEventListener('keydown',__dmImports["06-core-state"].resizeNotesWithKeyboard);
__dmImports["00-core"].root.addEventListener('input',e=>{
 if(!e.target.matches('.dock-search-input'))return;
 dockSearchTerm=e.target.value;
 if(__dmImports["06-core-state"].panelLayout.dockHidden&&dockSearchTerm.trim()){
  const start=e.target.selectionStart,end=e.target.selectionEnd;
  (0,__dmImports["06-core-state"].togglePanel)('dock');const input=__dmImports["00-core"].root.querySelector('.dock-search-input');input?.focus({preventScroll:true});
  if(input&&start!==null)input.setSelectionRange(start,end);
 }else{updateDockSearch();const sc=__dmImports["00-core"].root.querySelector('.dock-scroll');if(sc)sc.scrollTop=0;}
});
__dmImports["00-core"].root.addEventListener('keydown',e=>{
 if(e.target.matches('.dock-search-input')&&e.key==='Escape'){
  e.preventDefault();e.stopPropagation();e.target.value='';dockSearchTerm='';updateDockSearch();
 }
});

__dmImports["00-core"].root.addEventListener('click',e=>{
 const header=e.target.closest?.('[data-panel-header]');
 if(header){e.preventDefault();const part=header.dataset.panelHeader;(0,__dmImports["06-core-state"].togglePanel)(part);if(e.detail===0)__dmImports["00-core"].root.querySelector(`[data-panel-header="${part}"]`)?.focus({preventScroll:true})}
});
__dmImports["00-core"].root.addEventListener('pointerdown',e=>{
 if(e.target.closest?.('[data-action="notes-format"],[data-action="notes-insert-image"]'))e.preventDefault();
});
__dmImports["00-core"].root.addEventListener('pointermove',e=>{
 const panel=e.target.closest?.('[data-graph-navigator]');
 if(panel&&!__dmImports["06-core-state"].graphNavigatorDrag&&!e.target.closest('[data-graph-nav-go],[data-action="graph-nav-close"]')){
  panel.style.cursor=(0,__dmImports["20-motion-camera"].graphNavigatorEdgeCursor)((0,__dmImports["20-motion-camera"].graphNavigatorEdge)(panel,e));
 }
});
__dmImports["00-core"].root.addEventListener('pointerdown',e=>{
 (0,__dmImports["20-motion-camera"].graphNavigatorStartDrag)(e);
});
document.addEventListener('pointermove',e=>{
 (0,__dmImports["20-motion-camera"].graphNavigatorMoveDrag)(e);
},true);
document.addEventListener('pointerup',()=>{
 (0,__dmImports["20-motion-camera"].graphNavigatorStopDrag)();
},true);
document.addEventListener('pointercancel',()=>{
 (0,__dmImports["20-motion-camera"].graphNavigatorStopDrag)();
},true);
// Skróty działają tylko wewnątrz notatek i odpowiadają podpowiedziom przy przyciskach.
// Ctrl+Alt+0/1/2 - akapit / nagłówki, Ctrl+B/I - styl tekstu, Ctrl+Shift+L - lista.
const NOTE_BLOCK_SHORTCUTS = Object.freeze({Digit1:'h1',Digit2:'h2',Digit3:'h3',Digit0:'p'});
__dmImports["00-core"].root.addEventListener('keydown',e=>{
 if(e.target.matches('.notes-search-input')){if(e.key==='Enter'){e.preventDefault();(0,__dmImports["06-core-state"].noteSearchStep)(e.shiftKey?-1:1)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();(0,__dmImports["06-core-state"].noteSearchToggle)(false)}return}
 const editor=(0,__dmImports["06-core-state"].richEditorFrom)(e.target);
 if(!editor||e.isComposing||e.metaKey||!e.ctrlKey)return;
 let command=null;
 if(e.altKey&&!e.shiftKey)command=NOTE_BLOCK_SHORTCUTS[e.code]||null;
 else if(!e.altKey){
  if(!e.shiftKey&&e.code==='KeyB')command='bold';
  else if(!e.shiftKey&&e.code==='KeyI')command='italic';
  else if(e.shiftKey&&e.code==='KeyL')command='ul';
 }
 if(!command)return;
 e.preventDefault();
 e.stopPropagation();
 (0,__dmImports["06-core-state"].rememberNoteSelection)();
 (0,__dmImports["06-core-state"].formatNote)(command);
});
document.addEventListener('selectionchange',__dmImports["06-core-state"].rememberNoteSelection);
__dmImports["00-core"].root.addEventListener('paste',e=>{
 const editor=(0,__dmImports["06-core-state"].richEditorFrom)(e.target);if(!editor)return;
 const image=Array.from(e.clipboardData?.items||[]).find(item=>item.kind==='file'&&item.type.startsWith('image/'))?.getAsFile();
 if(image){e.preventDefault();(0,__dmImports["06-core-state"].insertImageBlob)(image,editor,(0,__dmImports["06-core-state"].capturedImageRange)(editor));return}
 e.preventDefault();
 const clipboard=e.clipboardData,rich=clipboard?.getData('text/html'),plain=clipboard?.getData('text/plain')||'';
 const html=rich?(0,__dmImports["06-core-state"].sanitizeNoteHtml)(rich):'';
 if(html)document.execCommand('insertHTML',false,html);
 else document.execCommand('insertText',false,plain);
 (0,__dmImports["06-core-state"].saveNoteEditor)(editor);
});
let noteImageDrag=null,noteImageDropMark=null;
function clearNoteImageDropMark(){noteImageDropMark?.classList.remove('note-image-drop-before','note-image-drop-after');noteImageDropMark=null}
function noteImageDropPosition(editor,y){
 const blocks=[...editor.childNodes].map(block=>{if(block.nodeType===Node.ELEMENT_NODE)return {block,r:block.getBoundingClientRect()};if(block.nodeType===Node.TEXT_NODE&&block.textContent.trim()){const range=document.createRange();range.selectNodeContents(block);return {block,r:range.getBoundingClientRect()}}return null}).filter(item=>item&&item.r.height>0);
 for(const {block,r} of blocks){if(y<r.top+r.height/2)return {block,before:true};if(y<r.bottom)return {block,before:false}}
 return {block:blocks.at(-1)?.block||null,before:false};
}
__dmImports["00-core"].root.addEventListener('dragstart',e=>{
 const statistic=e.target.closest('[data-a-order]');
 if(statistic&&e.dataTransfer){
  analyticsDragId=statistic.dataset.aOrder;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',analyticsDragId);return;
 }
 const image=e.target.matches?.('img')?e.target:null,editor=image&&(0,__dmImports["06-core-state"].richEditorFrom)(image);
 if(!editor||!e.dataTransfer)return;
 noteImageDrag={image,editor};e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('application/x-dm-note-image','move');e.stopImmediatePropagation();
},true);
__dmImports["00-core"].root.addEventListener('dragend',()=>{analyticsDragId=null;noteImageDrag=null;clearNoteImageDropMark()},true);
__dmImports["00-core"].root.addEventListener('dragleave',e=>{if(noteImageDrag&&!(0,__dmImports["06-core-state"].richEditorFrom)(e.relatedTarget))clearNoteImageDropMark()},true);
__dmImports["00-core"].root.addEventListener('dragover',e=>{
 if(analyticsDragId&&e.target.closest('[data-a-order]')){e.preventDefault();e.dataTransfer.dropEffect='move';return;}
 const editor=(0,__dmImports["06-core-state"].richEditorFrom)(e.target);
 if(noteImageDrag){clearNoteImageDropMark();if(!editor)return;e.preventDefault();e.stopImmediatePropagation();e.dataTransfer.dropEffect='move';const pos=noteImageDropPosition(editor,e.clientY);noteImageDropMark=pos.block?.nodeType===Node.ELEMENT_NODE?pos.block:null;noteImageDropMark?.classList.add(pos.before?'note-image-drop-before':'note-image-drop-after');return}
 if(editor&&Array.from(e.dataTransfer?.items||[]).some(x=>x.kind==='file'&&x.type.startsWith('image/'))){e.preventDefault();e.dataTransfer.dropEffect='copy'}
},true);
__dmImports["00-core"].root.addEventListener('drop',e=>{
 const statistic=e.target.closest('[data-a-order]');
 if(analyticsDragId&&statistic){
  e.preventDefault();
  const prefs=dmReadAnalyticsPrefs(),id=analyticsDragId;analyticsDragId=null;
  moveAnalyticsSetting(prefs,id,prefs.order.indexOf(statistic.dataset.aOrder));return;
 }
 const editor=(0,__dmImports["06-core-state"].richEditorFrom)(e.target);
 if(noteImageDrag){
  e.preventDefault();e.stopImmediatePropagation();clearNoteImageDropMark();
  const {image,editor:source}=noteImageDrag;noteImageDrag=null;
  if(!editor||!source.isConnected||!source.contains(image))return;
  const {block,before}=noteImageDropPosition(editor,e.clientY);
  // Przenosimy cały akapit obrazu, jeśli nie zawiera innej treści.
  const parent=image.parentElement;
  const wrapper=parent!==source&&parent.tagName==='P'&&parent.childNodes.length===1?parent:null;
  if(block&&(block===image||block===wrapper||block.contains(image)))return;
  const oldSource=source.innerHTML,oldDestination=editor.innerHTML;
  const moving=wrapper||document.createElement('p');if(!wrapper)moving.append(image);
  if(block)editor.insertBefore(moving,before?block:block.nextSibling);else editor.append(moving);
  const editors=source===editor?[editor]:[source,editor];
  if(editors.some(el=>{const html=(0,__dmImports["06-core-state"].sanitizeNoteHtml)(el.innerHTML);return html.length>__dmImports["00-core"].PROJECT_TEXT_LIMITS.richText||(0,__dmImports["06-core-state"].noteHtmlToPlain)(html).length>__dmImports["00-core"].PROJECT_TEXT_LIMITS.richText})){
   source.innerHTML=oldSource;if(editor!==source)editor.innerHTML=oldDestination;(0,__dmImports["10-validation-storage"].toast)('Nie przeniesiono obrazu: przekroczony limit notatki.');return;
  }
  editors.forEach(el=>(0,__dmImports["06-core-state"].saveNoteEditor)(el,false));(0,__dmImports["10-validation-storage"].save)('mutation');
  editor.focus({preventScroll:true});const selection=window.getSelection(),range=document.createRange();range.setStartAfter(moving);range.collapse(true);selection.removeAllRanges();selection.addRange(range);(0,__dmImports["06-core-state"].rememberNoteSelection)();(0,__dmImports["40-graph-layout"].scheduleNotesOutline)();if(__dmImports["06-core-state"].notesSearchOpen&&__dmImports["06-core-state"].notesSearchQuery.trim())(0,__dmImports["06-core-state"].updateNotesSearch)();return;
 }
 const image=editor&&Array.from(e.dataTransfer?.files||[]).find(x=>x.type.startsWith('image/'));
 if(image){e.preventDefault();e.stopImmediatePropagation();(0,__dmImports["06-core-state"].insertImageBlob)(image,editor,(0,__dmImports["06-core-state"].capturedImageRange)(editor))}
},true);

__dmImports["00-core"].root.addEventListener('click',e=>{
 // Jeden stan zaznaczenia GRAFU: zwykły klik poza kafelkiem usuwa także
 // wybór chronologiczny, nie tylko selected. Kontrolki wykorzystujące wybór
 // (łączenie i rozdział z zaznaczenia) muszą otrzymać go przed skasowaniem.
 if((0,__dmImports["20-motion-camera"].isGraphMode)()&&(__dmImports["10-validation-storage"].boardSelection.length||__dmImports["06-core-state"].selected?.type==='event'||__dmImports["20-motion-camera"].graphLinkPicking||__dmImports["20-motion-camera"].graphLinkChooser)&&
    !e.target.closest('.graph-node [data-event], [data-action="graph-connect"], .graph-rail-selection, .graph-link-popover, .context-menu, [data-graph-navigator], [data-action="graph-nav-toggle"], [data-placement-set], [data-action="placement-view-toggle"]')){
  (0,__dmImports["20-motion-camera"].graphCancelLinking)();
 }
 const inspectorName=e.target.closest?.('[data-graph-chapter-inspector-name]');
 if(inspectorName){e.stopPropagation();(0,__dmImports["20-motion-camera"].graphEditInspectorChapterName)(inspectorName);return}
 const chapterDelete=e.target.closest?.('[data-graph-chapter-delete]');
 if(chapterDelete){e.preventDefault();e.stopPropagation();(0,__dmImports["20-motion-camera"].graphRemoveChapter)(chapterDelete.dataset.graphChapterDelete);return}
 const arrow=e.target.closest('[data-h-rail-step]');
 if(arrow){
  const rail=__dmImports["00-core"].root.querySelector('.h-rail');
  if(rail){rail.scrollLeft+=Number(arrow.dataset.hRailStep)*Math.max(__dmImports["00-core"].UI_INTERACTION.railScrollMinimumPx,Math.min(__dmImports["00-core"].UI_INTERACTION.railScrollMaximumPx,rail.clientWidth*__dmImports["00-core"].UI_INTERACTION.railScrollViewportFraction));__dmImports["06-core-state"].hOffset=rail.scrollLeft;syncH();}
  return;
 }
 if(e.target.closest('.context-menu [data-menu]')){menuAction(e);return}
 onClick(e);
});
document.addEventListener('pointerdown',e=>{if(__dmImports["20-motion-camera"].graphLinkChooser&&!__dmImports["20-motion-camera"].graphLinkChooser.contains(e.target)&&!e.target.closest('[data-action="graph-connect"]')){(0,__dmImports["20-motion-camera"].graphCloseLinkChooser)();__dmImports["20-motion-camera"].graphLinkPicking=false;(0,__dmImports["20-motion-camera"].graphSyncChoice)()}},true);
__dmImports["00-core"].root.addEventListener('dblclick',onDblClick);__dmImports["00-core"].root.addEventListener('contextmenu',onRightClick);
function clearBoardDropGesture(){
 dragEdgeStop();__dmImports["06-core-state"].drag=null;clearDropFeedback();
 __dmImports["00-core"].root.querySelectorAll('.dragging').forEach(el=>el.classList.remove('dragging'));
}
__dmImports["00-core"].root.addEventListener('wheel',dragWheelDuringMove,{capture:true,passive:false});
__dmImports["00-core"].root.addEventListener('pointerdown',boardPointerDown,true);
document.addEventListener('pointermove',boardPointerMove,true);
document.addEventListener('pointerup',boardPointerUp,true);
document.addEventListener('pointercancel',boardPointerCancel,true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(boardPointerPending||boardPointerActive)){
  e.preventDefault();e.stopImmediatePropagation();boardPointerCancel();
 }
},true);
window.addEventListener('blur',boardPointerCancel);
__dmImports["00-core"].root.addEventListener('click',e=>{
 if(!boardPointerBlockClick||!e.detail)return;
 boardPointerBlockClick=false;
 e.preventDefault();e.stopImmediatePropagation();
},true);
let boardLayoutFrame=0;
function scheduleBoardLayout(previousScroll=null,finish=null){
 if(boardLayoutFrame&&!finish)return;
 if(boardLayoutFrame)cancelAnimationFrame(boardLayoutFrame);
 const layout=__dmImports["40-graph-layout"],camera=__dmImports["20-motion-camera"];
 const generation=layout.graphRenderGeneration;
 boardLayoutFrame=requestAnimationFrame(()=>{
  boardLayoutFrame=0;
  if(generation!==layout.graphRenderGeneration)return;
  syncScrollbarSpace();
  const anchor=layout.graphLayoutAll(previousScroll);
  if(!camera.isGraphMode())layout.syncGridRailPositions();
  dmPlaceSearch();
  camera.graphNavigatorApplyPosition();
  finish?.(anchor);
 });
}
window.addEventListener('resize',()=>{
 (0,__dmImports["06-core-state"].syncNotesResizeHandle)();
 scheduleBoardLayout();
});
__dmImports["00-core"].root.addEventListener('scroll',e=>{if(e.target.classList.contains('h-rail')){__dmImports["06-core-state"].hOffset=e.target.scrollLeft-(0,__dmImports["20-motion-camera"].horizontalScrollPadding)();syncH()}if(e.target.classList.contains('upper-scroll')){hideSplitGuide();clearRailPreviews()}},true);
__dmImports["00-core"].root.addEventListener('wheel',e=>{if(!e.target.closest('.center-head,.chapter-middle'))return;const dx=e.shiftKey?e.deltaY:e.deltaX;if(Math.abs(dx)<1)return;const h=__dmImports["00-core"].root.querySelector('.h-rail');if(h&&h.scrollWidth>h.clientWidth){e.preventDefault();h.scrollLeft+=dx}}, {passive:false});
__dmImports["00-core"].root.addEventListener('beforeinput',e=>{
 const field=e.target.closest?.('.empty-lane-name[contenteditable], [data-graph-chapter-name][contenteditable]');
 if(!field||e.inputType?.startsWith('delete')||e.inputType==='historyUndo'||e.inputType==='historyRedo')return;
 const max=field.matches('[data-graph-chapter-name]')?__dmImports["00-core"].PROJECT_TEXT_LIMITS.graphChapterEdit:__dmImports["00-core"].PROJECT_TEXT_LIMITS.name;
 const selected=window.getSelection()?.toString().length||0;
 const inserted=e.data??e.dataTransfer?.getData('text/plain')??'';
 if((field.textContent||'').length-selected+inserted.length>max){e.preventDefault();(0,__dmImports["10-validation-storage"].toast)('Nazwa przekracza limit '+max+' znaków.');}
});
__dmImports["00-core"].root.addEventListener('focusout',e=>{const el=e.target.closest?.('[data-graph-chapter-name]');if(!el)return;const c=__dmImports["06-core-state"].state.graphChapters?.find(c=>c.id===el.dataset.graphChapterName);if(c){c.name=el.textContent.trim().slice(0,__dmImports["00-core"].PROJECT_TEXT_LIMITS.graphChapterEdit)||c.name;(0,__dmImports["10-validation-storage"].save)();const chip=el.closest('[data-graph-chapter-header]');if(chip)chip.setAttribute('aria-label','Rozdział: '+c.name+'. Kliknij, aby wyświetlić szczegóły; dwuklik lub F2 edytuje nazwę');const left=__dmImports["00-core"].root.querySelector('.graph-chapter-inspector-left'),right=__dmImports["00-core"].root.querySelector('.graph-chapter-inspector-right');for(const panel of [left,right])if(panel?.dataset.chapterId===c.id){const title=panel.querySelector('.graph-chapter-inspector-title');if(title)title.textContent=c.name;}}el.contentEditable='false';});
__dmImports["00-core"].root.addEventListener('keydown',e=>{
 const emptyTitle=e.target.closest?.('.empty-lane-name:not([contenteditable])');
 if(emptyTitle && ['Enter',' ','F2'].includes(e.key)){
  e.preventDefault();e.stopPropagation();
  const id=emptyTitle.dataset.id;pick('track',id);
  if(e.key===' '){return} // spacja zaznacza, Enter/F2 edytuje
  editStart('track',id,emptyTitle);return;
 }
 if(e.target.matches?.('[data-graph-chapter-inspector-name]')&&['Enter',' ','F2'].includes(e.key)){
  e.preventDefault();(0,__dmImports["20-motion-camera"].graphEditInspectorChapterName)(e.target);return;
 }
 const chip=e.target.closest?.('[data-graph-chapter-header]');
 if(chip && e.target===chip && (e.key==='Enter'||e.key===' '||e.key==='F2'||e.key==='Delete')){
  e.preventDefault();(0,__dmImports["20-motion-camera"].graphSelectChapter)(chip.dataset.graphChapterHeader);
  if(e.key==='F2')graphEditChapterName(chip);
  else if(e.key==='Delete'){e.stopPropagation();(0,__dmImports["20-motion-camera"].graphRemoveChapter)(chip.dataset.graphChapterHeader);}
 }
 if(e.target.matches?.('[data-graph-chapter-name]')&&e.key==='Enter'){e.preventDefault();e.target.blur()}
});
__dmImports['00-core'].root.addEventListener('focusout',e=>{if(e.target.matches('textarea.dm-desc-open'))e.target.classList.remove('dm-desc-open')});
__dmImports["00-core"].root.addEventListener('input',e=>{if(e.target.matches('[data-desc],[data-graph-desc],[data-graph-chapter-desc]')&&e.target.value.length>__dmImports["00-core"].PROJECT_TEXT_LIMITS.longText){e.target.value=e.target.value.slice(0,__dmImports["00-core"].PROJECT_TEXT_LIMITS.longText);(0,__dmImports["10-validation-storage"].toast)('Opis osiągnął limit znaków');}const intensityKey=COLOR_INTENSITY_SETTINGS.get(e.target.dataset.uiSetting);if(intensityKey){applyColorIntensity(e.target,intensityKey);return;}if(e.target.matches('[data-ui-setting="text-scale"]')){__dmImports["06-core-state"].panelLayout.textScale=(0,__dmImports["06-core-state"].clampTextScale)(e.target.value);const out=__dmImports["00-core"].root.querySelector('[data-ui-setting-value="text-scale"]');if(out)out.textContent=__dmImports["06-core-state"].panelLayout.textScale+'%';return}if(e.target.matches('[data-ui-setting="track-width"]')){__dmImports["06-core-state"].panelLayout.trackWidthScale=(0,__dmImports["06-core-state"].clampTrackWidthScale)(e.target.value);const out=__dmImports["00-core"].root.querySelector('[data-ui-setting-value="track-width"]');if(out)out.textContent=__dmImports["06-core-state"].panelLayout.trackWidthScale+'%';return}if(e.target.matches('.notes-search-input')){__dmImports["06-core-state"].notesSearchQuery=e.target.value;__dmImports["06-core-state"].notesSearchIndex=0;(0,__dmImports["06-core-state"].updateNotesSearch)(true);return}if(e.target.matches('.search-input')){__dmImports["06-core-state"].searchTerm=e.target.value;updateSearchResults();return}if(e.target.matches('[data-track-picker-search]')){if(graphTrackPicker){graphTrackPicker.query=e.target.value;graphTrackPickerRefresh();}return}if(e.target.matches('.thread-filter-input')){__dmImports["10-validation-storage"].trackFilterSearch=e.target.value;(0,__dmImports["10-validation-storage"].updateTrackFilterList)();return}const noteField=(0,__dmImports["06-core-state"].richEditorFrom)(e.target);if(noteField){__dmImports["06-core-state"].activeNoteId=noteField.dataset.noteText||('wiki:'+noteField.dataset.wikiText);(0,__dmImports["06-core-state"].saveNoteEditor)(noteField);(0,__dmImports["06-core-state"].rememberNoteSelection)();(0,__dmImports["40-graph-layout"].scheduleNotesOutline)();if(__dmImports["06-core-state"].notesSearchOpen&&__dmImports["06-core-state"].notesSearchQuery.trim())(0,__dmImports["06-core-state"].updateNotesSearch)();return}if(e.target.matches('[data-graph-chapter-desc]')){const ch=__dmImports["06-core-state"].state.graphChapters?.find(c=>c.id===e.target.dataset.graphChapterDesc);if(ch){ch.desc=e.target.value;(0,__dmImports["10-validation-storage"].save)('typing:graph-chapter-desc:'+ch.id)}return}if(e.target.matches('[data-graph-desc]')){__dmImports["06-core-state"].state.graphDescription=e.target.value;(0,__dmImports["10-validation-storage"].save)('typing:graph-desc');return}const ta=e.target.closest('[data-desc]');if(ta){const c=(0,__dmImports["10-validation-storage"].getCh)(ta.dataset.desc);if(c){c.desc=ta.value;(0,__dmImports["10-validation-storage"].save)('typing:desc:'+c.id)}}});
__dmImports["00-core"].root.addEventListener('change',e=>{
 const input=e.target;
 if(input.matches('input.settings-switch-input')){
  const layout=__dmImports["06-core-state"].panelLayout,core=__dmImports["00-core"],ui=__dmImports["06-core-state"];
  if(input.hasAttribute('data-a-visible')){
   const prefs=dmReadAnalyticsPrefs(),id=input.dataset.aVisible;
   if(input.checked)prefs.hidden.delete(id);else prefs.hidden.add(id);
   dmWriteAnalyticsPrefs(prefs);
  }else if(input.hasAttribute('data-footer-setting')){
   const key=input.dataset.footerSetting;if(!['Total','Active','Session','JsonTime'].includes(key))return;
   layout['footer'+key+'Hidden']=!input.checked;ui.applyAppearanceSettings();if(!ui.savePanelLayout(true))__dmImports["10-validation-storage"].toast('Nie udało się utrwalić ustawienia stopki.','critical');__dmImports["09-storage-state"].updateJsonBackupWarning();
  }else if(input.hasAttribute('data-summary-setting')){
   const key=input.dataset.summarySetting;if(!['Count','Placement','Tracks','Tags'].includes(key))return;
   layout['summary'+key+'Hidden']=!input.checked;ui.applyAppearanceSettings();ui.savePanelLayout();
  }else if(input.hasAttribute('data-settings-notification'))dmUpdateNotificationSettings(input.dataset.settingsNotification,input.checked);
  else if(input.hasAttribute('data-settings-tutorial-auto')){
   const tutorial=__dmImports["45-tutorial"];tutorial.tutorialPrefs.auto=input.checked;tutorial.saveTutorialPrefs();if(!input.checked)tutorial.tutorialClose({focus:false});
  }else if(input.dataset.action==='theme-toggle'){if(input.checked!==(core.theme==='dark'))core.toggleTheme();}
  else if(input.dataset.action==='toggle-qa-identifiers'){
   layout.qaIdentifiersHidden=!input.checked;ui.savePanelLayout();render();core.root.querySelector('[data-action="toggle-qa-identifiers"]')?.focus({preventScroll:true});
  }else if(input.dataset.action==='toggle-graph-borders'){
   layout.graphBordersUniform=input.checked;ui.savePanelLayout();core.root.querySelector('.app')?.classList.toggle('graph-borders-uniform',input.checked);
  }
  return;
 }
 const intensityKey=COLOR_INTENSITY_SETTINGS.get(input.dataset.uiSetting);
 if(intensityKey){applyColorIntensity(input,intensityKey);__dmImports['06-core-state'].savePanelLayout();return;}
 if(e.target.matches('[data-ui-setting="text-scale"],[data-ui-setting="track-width"]')){
  applyBoardGeometrySetting(e.target);return;
 }
 if(e.target.matches('[data-thread-choice]')){const id=e.target.dataset.threadChoice;if(e.target.checked)__dmImports["10-validation-storage"].trackFilterDraft.add(id);else __dmImports["10-validation-storage"].trackFilterDraft.delete(id);(0,__dmImports["10-validation-storage"].updateTrackFilterList)();return;}
 if(e.target.matches('.notes-image-picker')){
  const img=e.target.files?.[0],editor=e.target._editor,range=e.target._range;
  if(img&&editor)(0,__dmImports["06-core-state"].insertImageBlob)(img,editor,range);e.target.value='';return;
 }
 if(e.target.id==='import-file'){
  const file=e.target.files?.[0];e.target.value='';if(!file)return;
  if(file.size>__dmImports["00-core"].PROJECT_LIMITS.bytes){(0,__dmImports["10-validation-storage"].toast)('Nie można wczytać projektu: plik przekracza limit 24 MB.','critical');return}
  file.text().then(txt=>{
   const next=JSON.parse(txt);
   (0,__dmImports["05-validation"].checkProjectData)(next); // walidacja bez zmiany aktywnego projektu
   // Sprawdź również sanityzację zanim pokażesz potwierdzenie.
   const prepared=(0,__dmImports["06-core-state"].prepareLoadedProject)(next);
   showProjectSwitchDialog('import',prepared,file.name);
  }).catch(er=>{console.warn('Odrzucono import:',er);(0,__dmImports["10-validation-storage"].toast)('Nie można wczytać projektu. Plik jest nieprawidłowy lub nieobsługiwany.','critical')});
 }});

function applyBoardGeometrySetting(input){
 const ui=__dmImports["06-core-state"];
 if(input.dataset.uiSetting==='text-scale')ui.panelLayout.textScale=ui.clampTextScale(input.value);
 else ui.panelLayout.trackWidthScale=ui.clampTrackWidthScale(input.value);
 ui.applyAppearanceSettings();ui.savePanelLayout();
 ui.toolbarMenuShouldReopen=true;
 render();
}
const COLOR_INTENSITY_SETTINGS=new Map([
 ['placement-intensity','placementIntensity'],['track-intensity','trackIntensity'],['label-intensity','labelIntensity']
]);
function applyColorIntensity(input,key){
 const ui=__dmImports['06-core-state'];
 const value=dmNormalizeAppearance(key,input.valueAsNumber);
 ui.panelLayout[key]=value;
 ui.applyAppearanceSettings();
 const output=input.closest('.placement-intensity-setting').querySelector('output');
 output.value=value+'%';
}
function boardKeyboard(e){
 if(interactionDialog()||e.isComposing||e.defaultPrevented)return;
 const view=__dmImports["06-core-state"],store=__dmImports["10-validation-storage"],camera=__dmImports["20-motion-camera"];
 const active=document.activeElement;
 const editing=active?.matches('input,textarea')||active?.isContentEditable;
 const key=e.key.toLowerCase(),command=(e.ctrlKey||e.metaKey)&&!e.altKey;
 if(command&&key==='f'){
  e.preventDefault();
  if(view.notesOpen&&__dmImports["00-core"].root.querySelector('.notes-panel')?.contains(active))view.noteSearchToggle(true);
  else toggleSearch(true);
  return;
 }
 if(key==='escape'){
  if(store.trackFilterOpen){
   e.preventDefault();e.stopImmediatePropagation();
   store.setTrackFilterOpen(false);
   __dmImports["00-core"].root.querySelector('[data-action="track-filter-toggle"]')?.focus();return;
  }
  if(view.searchOpen){e.preventDefault();e.stopImmediatePropagation();toggleSearch(false);return;}
  if(editing)return;
  if(camera.isGraphMode()&&(store.boardSelection.length||camera.graphLinkPicking||camera.graphLinkChooser)){
   e.preventDefault();e.stopImmediatePropagation();camera.graphCancelLinking();return;
  }
  __dmImports["40-graph-layout"].setToolbarMenu(false);clearMenu();
  if(view.notesOpen&&!active?.matches('.notes-title-input'))view.setNotesOpen(false);
  pick(null);return;
 }
 if(key==='enter'&&view.searchOpen&&active?.matches('.search-input')){
  const first=__dmImports["00-core"].root.querySelector('[data-search-result]');
  if(first){e.preventDefault();camera.navigatorJump(first.dataset.searchResult,'search');}
  return;
 }
 if(editing)return;
 if(active?.matches('.notes-resizer'))return;
 if(command){
  if(key==='z'||key==='y'){
   e.preventDefault();__dmImports["08-history-state"].restoreHistory(key==='z'&&!e.shiftKey?-1:1);
  }else if(!e.shiftKey&&Object.hasOwn(BOARD_CLIPBOARD_KEYS,key)&&BOARD_CLIPBOARD_KEYS[key]())e.preventDefault();
  return;
 }
 const source=e.target.closest?.('.tile[data-event]');
 if(source&&(key==='contextmenu'||key==='f10'&&e.shiftKey)){
  const r=source.getBoundingClientRect();e.preventDefault();
  openMenu({target:source,clientX:r.left,clientY:r.bottom},'event',source.dataset.event).querySelector('button')?.focus({preventScroll:true});
  return;
 }
 if(source&&key===' '){e.preventDefault();selectBoardEvent(source.dataset.event);return;}
 if(e.target.closest?.('button,a,select,[role="button"],[role="link"],[role="tab"]'))return;
 const selected=view.selected;
 if((key==='delete'||key==='backspace')&&selected){
  e.preventDefault();deleteSelected();return;
 }
 if((key==='f2'||key==='enter')&&(source||['event','label','cat','track','chapter'].includes(selected?.type))){
  e.preventDefault();
  if(source){selectBoardEvent(source.dataset.event);editStart('event',source.dataset.event);}
  else editStart(selected.type,selected.id);
 }
}
document.addEventListener('keydown',boardKeyboard,true);
document.addEventListener('click',e=>{if(__dmImports["06-core-state"].context&&!e.target.closest('.context-menu,[data-grid-chapter-menu]'))clearMenu()},true);
/* Menu zamyka się przy pierwszym kliknięciu/pointerdown poza jego obszarem.
   Nie ingeruje w kliknięcia wewnątrz menu ani w działanie innych narzędzi. */
function dismissToolbarOutside(e){
 const menu=__dmImports["00-core"].root.querySelector('.toolbar-menu');
 if(!menu||menu.hidden)return;
 if(e.target?.closest?.('.dm-tutorial'))return;
 const path=typeof e.composedPath==='function'?e.composedPath():[];
 const wrapper=__dmImports["00-core"].root.querySelector('.toolbar-options');
 if(wrapper&&(path.includes(wrapper)||e.target?.closest?.('.toolbar-options')))return;
 (0,__dmImports["40-graph-layout"].setToolbarMenu)(false);
}
document.addEventListener('pointerdown',dismissToolbarOutside,true);
document.addEventListener('click',e=>{dismissToolbarOutside(e);if(__dmImports["10-validation-storage"].trackFilterOpen&&!e.target.closest('.thread-filter-wrap'))(0,__dmImports["10-validation-storage"].setTrackFilterOpen)(false)},true);
// Samodzielny generator plików PDF. Brak zewnętrznych bibliotek i połączeń sieciowych.
// Tekst jest rasteryzowany razem z kolorową planszą, co zachowuje polskie znaki.
function exportDocumentPdf(options){return dmWithCssSnapshot(()=>exportDocumentPdfImpl(options))}
function exportDocumentPdfImpl(options){
 (0,__dmImports["10-validation-storage"].tickActiveProjectTime)();
 // PDF zachowuje własny wybór kolorystyki - nie czyta motywu aplikacji.
 PDF_COLORS=options.dark?PDF_PALETTES.dark:PDF_PALETTES.light;
 let result;
 try{
  const scenes=[];
  if(options.labels)scenes.push(buildPdfLabelsScene());
  if(options.board){
   if(options.oneChapterPerPage){
    __dmImports["06-core-state"].state.chapters.forEach((chapter,i)=>{
     const scene=buildPdfBoardScene(options.mode,options.labels,i);
     scene.keepOnOnePage=true;
     scenes.push(scene);
    });
   }else scenes.push(buildPdfBoardScene(options.mode,options.labels));
  }
  if(options.notes)scenes.push(buildPdfNotesScene());
  result=buildCanvasPdf(scenes);
 }finally{PDF_COLORS=PDF_PALETTES.light}
 const name=(__dmImports["06-core-state"].state.projectName||'projekt').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'projekt';
 const url=URL.createObjectURL(result),link=document.createElement('a');
 link.href=url;link.download='drabinka-master-'+name+'.pdf';document.body.append(link);link.click();link.remove();
 dmReleaseDownloadUrl(url,'pdf');
}
function pdfPalette(theme){return {dark:theme==='dark',...Object.fromEntries(["ink", "muted", "line", "background", "pale", "chapter", "panel", "description", "section", "badge", "header", "heading", "subheading"].map(k=>[k,dmCssText('--dm-pdf-'+theme+'-'+k)]))}}
const PDF_PALETTES={get light(){return pdfPalette('light')},get dark(){return pdfPalette('dark')}};
let PDF_COLORS=PDF_PALETTES.light;
function pdfRounded(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function pdfFillRect(c,x,y,w,h,fill,r=0){c.fillStyle=fill;if(r){pdfRounded(c,x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)}
function pdfStroke(c,x,y,w,h,color,r=dmCssLength('--dm-radius-control')){c.strokeStyle=color;c.lineWidth=dmCssLength('--dm-border-width-thin');if(r){pdfRounded(c,x,y,w,h,r);c.stroke()}else c.strokeRect(x,y,w,h)}
function pdfColor(color,alpha=dmCssNumber('--dm-intensity-low')){
 const value=(0,__dmImports["09-storage-state"].safeProjectColor)(color);
 const ratio=Math.max(0,Math.min(1,alpha));
 return `color-mix(in srgb, ${value} ${ratio*100}%, ${PDF_COLORS.background})`;
}
function pdfMeasure(){const c=document.createElement('canvas');return c.getContext('2d')}
// Canvas measures and draws the same font. Document roles are shared with notes/wiki.
function pdfFont(size='--dm-doc-label',weight='regular'){return dmCssNumber('--dm-font-weight-'+weight)+' '+dmCssLength(size)+'px '+dmCssText('--dm-doc-font-family')}
function pdfLines(c,text,maxWidth,font=pdfFont('--dm-doc-label')){
 c.font=font;const output=[];for(const paragraph of String(text||'').replace(/\r/g,'').split('\n')){
  if(!paragraph){output.push('');continue}
  let line='';for(const word of paragraph.split(/\s+/)){
   const trial=line?line+' '+word:word;
   if(c.measureText(trial).width<=maxWidth){line=trial;continue}
   if(line){output.push(line);line=''}
   if(c.measureText(word).width<=maxWidth){line=word;continue}
   let part='';for(const char of word){if(part&&c.measureText(part+char).width>maxWidth){output.push(part);part=''}part+=char}line=part;
  }
  output.push(line)
 }return output;
}
function pdfTextLayout(c,text,maxWidth,size='--dm-doc-label',weight='regular',lineHeight=Math.ceil(dmCssLength(size)*dmCssNumber('--dm-line-body'))){
 const font=pdfFont(size,weight),lines=pdfLines(c,text,maxWidth,font);
 return {font,lines,lineHeight,height:lines.length*lineHeight};
}
function pdfPaintText(c,layout,x,y,color=PDF_COLORS.ink,align='left'){
 c.font=layout.font;c.fillStyle=color;c.textBaseline='top';c.textAlign=align;
 layout.lines.forEach((line,i)=>c.fillText(line,x,y+i*layout.lineHeight));
 c.textAlign='left';return layout.height;
}
// Three PDF label contexts share a single line-breaking, wrapping and painting mechanism.
// CSS supplies padding, spacing, typography, minimum control height and radii.
function pdfPillFlow(ctx,items,width,large=false){
 const px=dmCssLength(large?'--dm-space-standard':'--dm-space-tight'),py=dmCssLength(large?'--dm-space-tight':'--dm-space-micro'),gap=dmCssLength(large?'--dm-space-standard':'--dm-space-tight');
 const size=large?'--dm-doc-label':'--dm-doc-caption',minHeight=large?dmCssLength('--dm-tag-pill-height'):0;
 let x=0,y=0,rowH=0;const pills=[];
 for(const item of items){
  const weight=item.weight||'regular';ctx.font=pdfFont(size,weight);
  const w=Math.min(width,Math.ceil(ctx.measureText(item.label).width)+2*px);
  const text=pdfTextLayout(ctx,item.label,Math.max(1,w-2*px),size,weight);
  const h=Math.max(minHeight,text.height+2*py);
  if(x&&x+w>width){x=0;y+=rowH+gap;rowH=0}
  pills.push({...item,x,y,w,h,text,px,py:(h-text.height)/2});
  x+=w+gap;rowH=Math.max(rowH,h);
 }
 return {pills,height:y+rowH};
}
function pdfTint(color,level){return pdfColor(color,dmCssNumber('--dm-intensity-'+level))}
function pdfPaintPills(ctx,flow,x,y,large=false){
 const radius=dmCssLength(large?'--dm-radius-panel':'--dm-radius-control');
 for(const p of flow.pills){
  const xx=x+p.x,yy=y+p.y;
  pdfFillRect(ctx,xx,yy,p.w,p.h,p.color?pdfTint(p.color,p.weight==='bold'&&!PDF_COLORS.dark?'moderate':'low'):PDF_COLORS.badge,radius);
  if(p.color&&p.weight!=='bold')pdfStroke(ctx,xx,yy,p.w,p.h,pdfTint(p.color,'high'),radius);
  pdfPaintText(ctx,p.text,xx+p.px,yy+p.py);
 }
}
function pdfCardMetrics(ctx,ev,w){
 const pad=dmCssLength('--dm-space-standard'),gap=dmCssLength('--dm-space-tight');
 const body=pdfTextLayout(ctx,ev.text||'',w-2*pad,'--dm-doc-label','regular',Math.round(dmCssLength('--dm-doc-label')*dmCssNumber('--dm-doc-body-line')));
 const labels=(ev.labels||[]).map(__dmImports["10-validation-storage"].getTag).filter(Boolean).map(l=>({label:l.name||''}));
 const flow=pdfPillFlow(ctx,labels,w-2*pad);
 const labelY=pad+body.height+(labels.length?gap:0);
 return {height:Math.max(dmCssLength('--dm-pdf-card-min-height'),labelY+flow.height+pad),body,flow,pad,labelY};
}
function pdfDrawCard(ctx,metrics,t,x,y,w){
 const {height:h,pad,body,flow,labelY}=metrics,r=dmCssLength('--dm-tile-radius');
 pdfFillRect(ctx,x,y,w,h,pdfTint(t.color,'low'),r);pdfStroke(ctx,x,y,w,h,pdfTint(t.color,'high'),r);
 pdfPaintText(ctx,body,x+pad,y+pad);pdfPaintPills(ctx,flow,x+pad,y+labelY);
 return h;
}
// One measured document header for all three scenes. Print width is independent
// of the screen, but spacing, typography and borders share the CSS design system.
function pdfDocumentGeometry(){
 const margin=dmCssLength('--dm-space-group'),gap=dmCssLength('--dm-space-section'),pad=dmCssLength('--dm-space-standard');
 return {margin,gap,pad,border:dmCssLength('--dm-border-width-thin'),radius:dmCssLength('--dm-radius-control')};
}
function pdfDocumentHeaderLayout(ctx,width,secondary,g){
 const {margin,gap}=g,inner=width-2*margin;
 const time='Łączny czas pracy: '+(0,__dmImports["10-validation-storage"].formatActiveTime)(__dmImports["06-core-state"].state.activeTimeMs);
 ctx.font=pdfFont('--dm-doc-caption');
 const timeWidth=Math.min(inner/3,Math.ceil(ctx.measureText(time).width));
 const titleWidth=inner-timeWidth-gap;
 const title=pdfTextLayout(ctx,'DRABINKA MASTER',titleWidth,'--dm-doc-subheading','bold');
 const subtitle=pdfTextLayout(ctx,(__dmImports["06-core-state"].state.projectName||'Projekt')+'  /  '+secondary,titleWidth);
 const active=pdfTextLayout(ctx,time,timeWidth,'--dm-doc-caption');
 const subtitleY=gap+title.height+g.pad;
 return {width,title,subtitle,active,subtitleY,height:Math.max(subtitleY+subtitle.height,gap+active.height)+gap,g};
}
function pdfDrawDocumentTitle(c,header){
 const {width,title,subtitle,active,subtitleY,height,g}=header;
 pdfFillRect(c,0,0,width,height,PDF_COLORS.header);
 pdfPaintText(c,title,g.margin,g.gap,PDF_COLORS.heading);
 pdfPaintText(c,subtitle,g.margin,subtitleY,PDF_COLORS.subheading);
 pdfPaintText(c,active,width-g.margin,g.gap,PDF_COLORS.subheading,'right');
}
function pdfRule(c,x,y,width,g){
 c.strokeStyle=PDF_COLORS.line;c.lineWidth=g.border;c.beginPath();c.moveTo(x,y);c.lineTo(x+width,y);c.stroke();
}
function buildPdfLabelsScene(){
 const width=dmCssLength('--dm-pdf-page-width'),ctx=pdfMeasure(),g=pdfDocumentGeometry();
 const header=pdfDocumentHeaderLayout(ctx,width,'Etykiety',g),groups=[];let y=header.height+g.gap;
 for(const cat of __dmImports["06-core-state"].state.categories){
  const items=[{label:cat.name||'Bez nazwy',color:cat.color,weight:'bold'},...(0,__dmImports["10-validation-storage"].sortedLabels)(cat.labels).filter(l=>(l.name||'').trim()).map(l=>({label:l.name,color:cat.color}))];
  const flow=pdfPillFlow(ctx,items,width-2*g.margin,true);groups.push({y,flow});y+=flow.height+g.gap;
 }
 const height=y+g.margin;
 return {width,height,breaks:groups.map(group=>group.y),layout:{header,groups},draw(c){
  pdfFillRect(c,0,0,width,height,PDF_COLORS.background);pdfDrawDocumentTitle(c,header);
  for(const group of groups)pdfPaintPills(c,group.flow,g.margin,group.y,true);
 }};
}
// Etykiety użyte w danym rozdziale, pogrupowane według kategorii.
function pdfChapterTagGroups(ch){
 const {tags}=dmChapterSummaryData((0,__dmImports["10-validation-storage"].chapterItems)(ch));
 return __dmImports["06-core-state"].state.categories.map(cat=>({cat,labels:(0,__dmImports["10-validation-storage"].sortedLabels)(cat.labels).filter(l=>tags.has(l.id))})).filter(g=>g.labels.length);
}
function pdfChapterSummaryLayout(ctx,ch,w,includeLabels){
 const used=(0,__dmImports["40-graph-layout"].chapterActiveTracks)(ch),groups=includeLabels?pdfChapterTagGroups(ch):[];
 const pad=dmCssLength('--dm-space-standard'),gap=dmCssLength('--dm-space-tight'),marker=dmCssLength('--dm-data-marker-size'),inner=w-2*pad;
 const tracksTitle=pdfTextLayout(ctx,'WĄTKI W ROZDZIALE',inner,'--dm-doc-caption','bold');
 let yy=pad+tracksTitle.height+gap;
 const tracks=used.map(t=>{const text=pdfTextLayout(ctx,t.name,inner-marker-gap,'--dm-doc-caption');const h=Math.max(marker,text.height);const r={t,text,y:yy,h};yy+=h+gap;return r});
 let labelsTitle=null,labelsY=null,empty=null;const tags=[];
 if(includeLabels){
  yy+=pad;labelsY=yy;labelsTitle=pdfTextLayout(ctx,'ETYKIETY',inner,'--dm-doc-caption','bold');yy+=labelsTitle.height+gap;
  if(!groups.length){empty=pdfTextLayout(ctx,'Brak etykiet',inner,'--dm-doc-caption');yy+=empty.height+gap}
  for(const group of groups){
   const title=pdfTextLayout(ctx,group.cat.name,inner,'--dm-doc-caption','bold'),titleY=yy;yy+=title.height+gap;
   const flow=pdfPillFlow(ctx,group.labels.map(tag=>({label:tag.name,color:group.cat.color})),inner),flowY=yy;yy+=flow.height+pad;
   tags.push({title,titleY,flow,flowY});
  }
 }
 return {tracksTitle,tracks,labelsTitle,labelsY,empty,tags,pad,gap,marker,total:yy+pad};
}
function pdfDrawChapterSummary(c,summary,x,y){
 const {pad,gap,marker}=summary;const left=x+pad;
 pdfPaintText(c,summary.tracksTitle,left,y+pad,PDF_COLORS.section);
 for(const r of summary.tracks){pdfFillRect(c,left,y+r.y+(r.h-marker)/2,marker,marker,r.t.color,marker/2);pdfPaintText(c,r.text,left+marker+gap,y+r.y)}
 if(summary.labelsTitle){
  pdfPaintText(c,summary.labelsTitle,left,y+summary.labelsY,PDF_COLORS.section);
  if(summary.empty)pdfPaintText(c,summary.empty,left,y+summary.labelsY+summary.labelsTitle.height+gap,PDF_COLORS.muted);
  for(const g of summary.tags){pdfPaintText(c,g.title,left,y+g.titleY,PDF_COLORS.muted);pdfPaintPills(c,g.flow,left,y+g.flowY)}
 }
}
function buildPdfBoardScene(mode,includeLabels=false,onlyChapterIndex=null){
 const compact=mode==='compact',ctx=pdfMeasure(),g=pdfDocumentGeometry(),{margin,gap,pad}=g;
 const side=dmCssLength('--dm-pdf-board-side-width'),W=dmCssLength('--dm-pdf-track-width'),cardGap=dmCssLength('--dm-space-tight');
 const chapterEntries=__dmImports["06-core-state"].state.chapters.map((chapter,index)=>({chapter,index})).filter(entry=>onlyChapterIndex===null||entry.index===onlyChapterIndex);
 const trackLists=chapterEntries.map(({chapter})=>compact?(0,__dmImports["40-graph-layout"].chapterActiveTracks)(chapter):__dmImports["06-core-state"].state.tracks);
 const maxN=Math.max(1,...trackLists.map(t=>t.length)),trackSpan=n=>Math.max(1,n)*W+(Math.max(1,n)-1)*gap;
 const boardX=margin+side+gap,boardWidth=trackSpan(maxN),rightX=boardX+boardWidth+gap,width=rightX+side+margin;
 const header=pdfDocumentHeaderLayout(ctx,width,compact?'Plansza - układ kompaktowy':'Plansza - pełny układ',g);
 let current=header.height+gap;const chapters=[];
 for(let chIndex=0;chIndex<chapterEntries.length;chIndex++){
  const {chapter,index}=chapterEntries[chIndex],tracks=trackLists[chIndex];
  const number=pdfTextLayout(ctx,(0,__dmImports['10-validation-storage'].chapterIndex)(chapter),side-2*pad,'--dm-doc-label','bold');
  const title=pdfTextLayout(ctx,chapter.name||'',boardWidth,'--dm-doc-label','bold');
  const bannerH=Math.max(number.height,title.height)+2*pad;
  const trackHeaders=tracks.map(t=>pdfTextLayout(ctx,t.name,W-2*pad,'--dm-doc-label','bold'));
  const trackH=trackHeaders.length?Math.max(...trackHeaders.map(t=>t.height))+2*pad+g.border:0;
  const rows=[];let rowY=trackH+(tracks.length?pad:0);
  const empty=tracks.length?null:pdfTextLayout(ctx,'Brak wydarzeń',boardWidth);
  for(const r of chapter.rows){
   const cells=tracks.map(t=>(r.cells[t.id]||[]).map(id=>__dmImports["06-core-state"].state.events[id]).filter(Boolean).map(ev=>pdfCardMetrics(ctx,ev,W)));
   const rh=Math.max(dmCssLength('--dm-pdf-card-min-height'),...cells.map(cell=>cell.reduce((sum,card)=>sum+card.height,0)+Math.max(0,cell.length-1)*cardGap));
   rows.push({cells,height:rh,y:rowY});rowY+=rh+pad;
  }
  const desc=pdfTextLayout(ctx,chapter.desc||'',side-2*pad,'--dm-doc-label','regular',Math.ceil(dmCssLength('--dm-doc-label')*dmCssNumber('--dm-doc-body-line')));
  const summary=pdfChapterSummaryLayout(ctx,chapter,side,includeLabels);
  const boardH=empty?empty.height+2*pad:rowY;
  const bodyH=Math.max(boardH,desc.height+2*pad,summary.total),bodyY=current+bannerH+pad;
  const chapterH=bannerH+pad+bodyH;
  chapters.push({chapter,index,tracks,rows,y:current,height:chapterH,number,title,bannerH,bodyY,bodyH,trackHeaders,trackH,summary,desc,empty});current+=chapterH+gap;
 }
 const height=current+margin;
 return {width,height,breaks:chapters.map(ch=>ch.y),layout:{header,chapters,boardX,boardWidth,rightX,side,W,g,cardGap},draw(c){
  pdfFillRect(c,0,0,width,height,PDF_COLORS.background);pdfDrawDocumentTitle(c,header);
  for(const entry of chapters){
   const {tracks,rows,y,number,title,bannerH,bodyY,bodyH,trackHeaders,trackH,summary,desc,empty}=entry;
   pdfFillRect(c,margin,y,width-2*margin,bannerH,PDF_COLORS.chapter,g.radius);
   pdfPaintText(c,number,margin+pad,y+pad);pdfPaintText(c,title,boardX,y+pad);
   pdfRule(c,margin,y+bannerH,width-2*margin,g);
   pdfFillRect(c,margin,bodyY,side,bodyH,PDF_COLORS.panel,g.radius);
   pdfPaintText(c,desc,margin+pad,bodyY+pad,PDF_COLORS.description);
   pdfFillRect(c,rightX,bodyY,side,bodyH,PDF_COLORS.panel,g.radius);
   pdfDrawChapterSummary(c,summary,rightX,bodyY);
   if(empty){pdfPaintText(c,empty,boardX,bodyY+pad,PDF_COLORS.muted);continue}
   tracks.forEach((t,i)=>{const x=boardX+i*(W+gap);pdfFillRect(c,x,bodyY,W,trackH,pdfTint(t.color,'low'),g.radius);pdfFillRect(c,x,bodyY+trackH-g.border,W,g.border,t.color);pdfPaintText(c,trackHeaders[i],x+pad,bodyY+pad)});
   for(const row of rows)tracks.forEach((t,i)=>{let tileY=bodyY+row.y;const x=boardX+i*(W+gap);for(const card of row.cells[i])tileY+=pdfDrawCard(c,card,t,x,tileY,W)+cardGap});
  }
 }};
}
function pdfNoteTextBlocks(note){
 const holder=document.createElement('div');holder.innerHTML=(0,__dmImports["06-core-state"].sanitizeNoteHtml)(note.html);
 const blocks=[];function walk(node){if(node.nodeType===Node.TEXT_NODE){if(node.textContent.trim())blocks.push({type:'p',text:node.textContent});return}if(node.nodeType!==Node.ELEMENT_NODE)return;
 const tag=node.tagName.toLowerCase();if(['p','h1','h2','h3','li','blockquote'].includes(tag)){blocks.push({type:tag,text:node.textContent.trim()})}
 else if(tag==='ul'||tag==='ol'){Array.from(node.children).forEach(child=>blocks.push({type:'li',text:'• '+child.textContent.trim()}))}
 else Array.from(node.childNodes).forEach(walk)}
 Array.from(holder.childNodes).forEach(walk);return blocks;
}
function buildPdfNotesScene(){
 const ctx=pdfMeasure(),width=dmCssLength('--dm-pdf-page-width'),g=pdfDocumentGeometry(),maxW=width-2*g.margin,layout=[];
 const header=pdfDocumentHeaderLayout(ctx,width,'Notatki',g);let y=header.height+g.gap;
 for(const note of __dmImports["06-core-state"].state.noteSections){
  const start=y,title=pdfTextLayout(ctx,note.title||'Bez nazwy',maxW,'--dm-doc-heading','bold');
  const ruleY=start+title.height+g.pad;y=ruleY+g.border+g.pad;
  const blocks=[];for(const block of pdfNoteTextBlocks(note)){
   const h1=block.type==='h1',heading=/^h[123]$/.test(block.type),fontSize=h1?'--dm-doc-heading':heading?'--dm-doc-subheading':'--dm-doc-body',weight=heading?'bold':'regular',lh=Math.ceil(dmCssLength(fontSize)*dmCssNumber(heading?'--dm-doc-heading-line':'--dm-doc-body-line'));
   const text=pdfTextLayout(ctx,block.text,maxW,fontSize,weight,lh);
   const before=heading&&blocks.length?dmCssLength('--dm-doc-heading-before'):0, after=dmCssLength(heading?'--dm-doc-heading-after':'--dm-doc-paragraph-gap');y+=before;const h=Math.max(lh,text.height)+after;blocks.push({y,height:h,text});y+=h;
  }
  layout.push({title,start,ruleY,blocks,end:y});y+=g.gap;
 }
 const height=y+g.margin;
 return {width,height,breaks:layout.map(b=>b.start),layout:{header,sections:layout,g},draw(c){
  pdfFillRect(c,0,0,width,height,PDF_COLORS.background);pdfDrawDocumentTitle(c,header);
  for(const sec of layout){pdfPaintText(c,sec.title,g.margin,sec.start);pdfRule(c,g.margin,sec.ruleY,maxW,g);
   for(const b of sec.blocks)pdfPaintText(c,b.text,g.margin,b.y);
  }
 }};
}
// Raster/page limits are PDF encoder policy, not screen geometry or opacity.
const DM_PDF_RASTER=Object.freeze({cssPxToPt:.75,pageLimitPt:13600,worldHeightLimit:17000,rasterMaxScale:1.6,rasterWidthLimit:2800,rasterMinStep:120,rasterTargetHeight:1850,jpegQuality:.9,minBreakDistance:300});
function buildCanvasPdf(scenes){
 const p=DM_PDF_RASTER;
 const pages=[];
 for(const scene of scenes){
  // PDF ma limit 14400 punktów na wymiar strony (około 5 m bez UserUnit).
  // Tryb "1 rozdział na stronę" skaluje cały rozdział zamiast dzielić go na kolejne strony.
  const ptScale=scene.keepOnOnePage
   ?Math.min(p.cssPxToPt,p.pageLimitPt/scene.width,p.pageLimitPt/scene.height)
   :Math.min(p.cssPxToPt,p.pageLimitPt/scene.width);
  const maxWorldH=scene.keepOnOnePage?scene.height:Math.min(p.worldHeightLimit,p.pageLimitPt/ptScale);
  const rasterScale=Math.min(p.rasterMaxScale,p.rasterWidthLimit/scene.width),step=Math.max(p.rasterMinStep,Math.round(p.rasterTargetHeight/rasterScale));
  let from=0;
  while(from<scene.height){let to=Math.min(scene.height,from+maxWorldH);
   if(to<scene.height){const candidates=scene.breaks.filter(v=>v>from+p.minBreakDistance&&v<to);if(candidates.length)to=candidates[candidates.length-1]}
   if(to<=from)to=Math.min(scene.height,from+maxWorldH);
   const parts=[];for(let slice=from;slice<to;){const bottom=Math.min(to,slice+step),w=Math.max(1,Math.ceil(scene.width*rasterScale)),h=Math.max(1,Math.ceil((bottom-slice)*rasterScale));
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;const ctx=cv.getContext('2d',{alpha:false});ctx.fillStyle=dmCssText('--dm-color-white');ctx.fillRect(0,0,w,h);
    ctx.save();ctx.scale(rasterScale,rasterScale);ctx.translate(0,-slice);scene.draw(ctx);ctx.restore();
    const base64=cv.toDataURL('image/jpeg',p.jpegQuality).split(',')[1];const raw=atob(base64),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    parts.push({bytes,w,h,top:slice-from,bottom:bottom-from});slice=bottom;cv.width=0;cv.height=0;
   }
   pages.push({width:scene.width*ptScale,height:(to-from)*ptScale,scale:ptScale,parts});from=to;
  }
 }
 if(!pages.length)throw Error('Nie ma danych do eksportu');
 const pdfObjects=new Map();let next=3;const pids=[];
 for(const page of pages){page.id=next++;page.contentId=next++;page.parts.forEach(im=>im.id=next++);pids.push(page.id)}
 pdfObjects.set(1,{text:'<< /Type /Catalog /Pages 2 0 R >>'});
 pdfObjects.set(2,{text:`<< /Type /Pages /Kids [${pids.map(n=>n+' 0 R').join(' ')}] /Count ${pages.length} >>`});
 for(const page of pages){
  const dim=n=>Number(n.toFixed(3));
  const images=page.parts.map((im,i)=>`/Im${i} ${im.id} 0 R`).join(' ');
  pdfObjects.set(page.id,{text:`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${dim(page.width)} ${dim(page.height)}] /Resources << /XObject << ${images} >> >> /Contents ${page.contentId} 0 R >>`});
  let content='';page.parts.forEach((im,i)=>{const h=(im.bottom-im.top)*page.scale,y=page.height-im.bottom*page.scale;content+=`q ${dim(page.width)} 0 0 ${dim(h)} 0 ${dim(y)} cm /Im${i} Do Q\n`});
  pdfObjects.set(page.contentId,{stream:new TextEncoder().encode(content),dict:`<< /Length ${new TextEncoder().encode(content).length} >>`});
  page.parts.forEach(im=>pdfObjects.set(im.id,{stream:im.bytes,dict:`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>`}));
 }
 const encoder=new TextEncoder(),blocks=[],offsets=[0];let total=0;
 function append(data){const bytes=typeof data==='string'?encoder.encode(data):data;blocks.push(bytes);total+=bytes.length}
 append('%PDF-1.4\n%DRABINKA\n');
 for(let id=1;id<next;id++){offsets[id]=total;const obj=pdfObjects.get(id);append(`${id} 0 obj\n`);if(obj.text)append(obj.text+'\n');else{append(obj.dict+'\nstream\n');append(obj.stream);append('\nendstream\n')}append('endobj\n')}
 const xref=total;append(`xref\n0 ${next}\n0000000000 65535 f \n`);for(let id=1;id<next;id++)append(String(offsets[id]).padStart(10,'0')+' 00000 n \n');
 append(`trailer\n<< /Size ${next} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
 return new Blob(blocks,{type:'application/pdf'});
}


__dmImports["00-core"].root.innerHTML='<div style="min-height:100vh;display:grid;place-items:center;color:var(--dm-loading-text);font:var(--dm-font-size-heading) var(--dm-font-family-ui)">Wczytywanie projektu…</div>';
__dmImports["09-storage-state"].bootFinished=true;
(0,__dmImports["10-validation-storage"].initializeProjectDatabase)();


async function openStorageRecovery(){
 if(dmTestSession)return;
 if(document.querySelector('.dm-storage-recovery'))return;
 interactionSuspendGestures();
 const dialog=document.createElement('dialog');dialog.className='dm-storage-recovery';dialog.setAttribute('aria-label','Kopie awaryjne');
 const heading=document.createElement('h2');heading.textContent='KOPIE AWARYJNE';dialog.append(heading);
 const intro=document.createElement('p');intro.textContent='Pobranie kopii nie zastępuje projektu. Aby ją przywrócić, wczytaj pobrany plik projektu. Przed zastąpieniem projektu możesz ręcznie zabezpieczyć jego aktualną wersję.';dialog.append(intro);
 const close=document.createElement('button');close.type='button';close.textContent='Zamknij';close.onclick=()=>dialog.close();
 const list=document.createElement('div');list.textContent='Odczytywanie kopii...';dialog.append(list,close);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.addEventListener('cancel',e=>{if(dialog.dataset.conflictBusy)e.preventDefault()});dialog.addEventListener('click',e=>{if(dialog.dataset.conflictBusy&&e.target===dialog){e.preventDefault();e.stopImmediatePropagation()}},true);dmDialogBackdrop(dialog);dialog.showModal();
 const revisionDate=stamp=>new Date(stamp).toLocaleString('pl-PL',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',fractionalSecondDigits:3});
 const download=(data,name)=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();dmReleaseDownloadUrl(url)};
 try{
  const records=await Promise.all(__dmImports["00-core"].PROJECT_TYPES.map(t=>(0,__dmImports["10-validation-storage"].readStorageRecovery)(t)));if(!dialog.isConnected)return;list.replaceChildren();
  for(const [i,type] of __dmImports["00-core"].PROJECT_TYPES.entries()){
   const info=records[i],section=document.createElement('section'),h=document.createElement('h3');h.textContent=(0,__dmImports["00-core"].workspaceLabel)(type);section.append(h);
   const preview=await (0,__dmImports["10-validation-storage"].readStorageConflict)(type);
   if(!dialog.isConnected)return;
   if(preview){
    const panel=document.createElement('div');panel.className='dm-recovery-copy dm-conflict-review';section.append(panel);
    const title=document.createElement('h3');title.textContent='ROZSTRZYGANIE KONFLIKTU';panel.append(title);
    const warn=document.createElement('p');warn.textContent=preview.mode==='whole'?'Nie można bezpiecznie scalić struktury. Wybór zachowa cały projekt z jednej karty i odrzuci zmiany z drugiej. Możesz wcześniej ręcznie pobrać obie wersje projektu.':'Wybierz treść każdego sprzecznego pola. Niewybrane wartości nie znajdą się w nowym projekcie, a wcześniejsza historia cofania zostanie zresetowana. Po poprawnym zapisie możesz cofnąć zastosowane zmiany względem ostatniej zapisanej wersji. Możesz wcześniej ręcznie pobrać lokalną kopię projektu.';panel.append(warn);
    const backup=document.createElement('button');backup.type='button';backup.textContent='Pobierz lokalną kopię projektu';backup.onclick=()=>download(preview.draft,'drabinka-'+type+'-lokalny-konflikt.json');panel.append(backup);
    if(preview.mode==='whole'){const other=document.createElement('button');other.type='button';other.textContent='Pobierz drugą kopię projektu';other.onclick=()=>download(preview.remote,'drabinka-'+type+'-zapisany-konflikt.json');panel.append(other);}
    const choices=Object.create(null),labels={wholeProject:'CAŁY PROJEKT',projectName:'NAZWA PROJEKTU',graphDescription:'OPIS GRAFU',events:'WYDARZENIE',tracks:'WĄTEK',chapters:'ROZDZIAŁ',graphChapters:'ROZDZIAŁ'};
    const submit=document.createElement('button');submit.type='button';submit.textContent=preview.mode==='whole'?'Zapisz wybraną wersję':'Zapisz wybrane wartości';submit.disabled=true;
    preview.conflicts.forEach((field,index)=>{
     const group=document.createElement('fieldset');group.className='dm-conflict-field';const path=JSON.parse(field.path),legend=document.createElement('legend');
     legend.textContent=labels[path[0]]+(path.length>1?' / '+(typeof path[1]==='number'?String(path[1]+1):path[1])+(path[2]==='desc'?' / OPIS':path[2]==='name'?' / NAZWA':' / TREŚĆ'):'');group.append(legend);
     for(const [key,label] of [['base','WSPÓLNA WERSJA'],['local','TA KARTA'],['remote','DRUGA KARTA']]){
      const row=document.createElement(key==='base'?'div':'label');row.className='dm-conflict-value';
      if(key!=='base'){const radio=document.createElement('input');radio.type='radio';radio.name='dm-conflict-'+index;radio.value=key;radio.onchange=()=>{choices[field.path]=key;submit.disabled=Object.keys(choices).length!==preview.conflicts.length};row.append(radio)}
      const caption=document.createElement('strong');caption.textContent=label;const value=document.createElement('div');value.className='dm-conflict-text';value.textContent=field[key]||'(pusta treść)';row.append(caption,value);group.append(row);
     }panel.append(group);
    });
    const feedback=document.createElement('p');feedback.className='dm-recovery-error';feedback.setAttribute('role','status');panel.append(submit,feedback);
    submit.onclick=async()=>{
     if(dialog.dataset.conflictBusy)return;dialog.dataset.conflictBusy='1';submit.disabled=true;close.disabled=true;backup.disabled=true;panel.querySelectorAll('input').forEach(el=>el.disabled=true);
     try{const result=await (0,__dmImports["10-validation-storage"].resolveStorageConflict)(preview,{...choices});if(result.ok){(0,__dmImports["10-validation-storage"].toast)(result.message);dialog.close()}else{feedback.textContent=result.message}}
     finally{delete dialog.dataset.conflictBusy;close.disabled=false;backup.disabled=false;panel.querySelectorAll('input').forEach(el=>el.disabled=false);submit.disabled=Object.keys(choices).length!==preview.conflicts.length;}
    };
   }
   for(const error of info.raw.errors){const p=document.createElement('p');p.className='dm-recovery-error';p.textContent=error;section.append(p)}
   for(const rejected of info.rejected){const p=document.createElement('p');p.className='dm-recovery-error';p.textContent=rejected.source+' / '+(rejected.index?'Migawka '+rejected.index:'Bieżąca')+': '+(rejected.updatedAt?revisionDate(rejected.updatedAt)+' / ':'')+rejected.error;section.append(p)}
   if(!info.copies.length){const p=document.createElement('p');p.textContent='Brak poprawnych kopii w dostępnej pamięci.';section.append(p)}
   info.copies.forEach((entry,index)=>{
    const row=document.createElement('div');row.className='dm-recovery-copy';
    const name=document.createElement('strong');name.textContent=(entry.updatedAt===info.copies[0].updatedAt?'Najnowsza: ':'')+revisionDate(entry.updatedAt)+' | '+entry.project.projectName;
    const counts=document.createElement('div');counts.className='dm-recovery-meta';counts.textContent=Object.keys(entry.project.events||{}).length+' wydarzeń | '+(type==='graph'?(entry.project.graphChapters||[]).length:(entry.project.chapters||[]).length)+' rozdziałów | '+(entry.project.tracks||[]).length+' wątków';
    const origins=document.createElement('div');origins.className='dm-recovery-meta';origins.textContent=entry.origins.map(o=>o.source+' / '+(o.index?'Migawka '+o.index:'Bieżąca')+' / '+({verified:'Suma poprawna',legacy:'Brak sumy (starszy format)',repaired:'Naprawiono wskazówki położenia'}[o.integrity])).join(' | ');
    row.append(name,counts,origins);
    if(entry.divergent){const conflict=document.createElement('div');conflict.className='dm-recovery-error';conflict.textContent='Różne dane pod tym samym znacznikiem rewizji.';row.append(conflict);}
    const button=document.createElement('button');button.type='button';button.textContent='Pobierz kopię projektu';button.onclick=()=>download(entry.project,'drabinka-'+type+'-kopia-'+entry.updatedAt+'-'+(index+1)+'.json');row.append(button);section.append(row);
   });
   const raw=document.createElement('button');raw.type='button';raw.textContent='Pobierz dane diagnostyczne';raw.onclick=()=>download(info.raw,'drabinka-'+type+'-diagnostyka.json');section.append(raw);list.append(section);
  }
 }catch(error){list.textContent='Błąd odczytu kopii: '+error.message}
}

function openNotificationSettings(){
 if(document.querySelector('.dm-notification-settings'))return;
 interactionSuspendGestures();
 const dialog=document.createElement('dialog');dialog.className='dm-notification-settings';dialog.setAttribute('aria-labelledby','dm-notifications-title');
 const checked=key=>key==='tutorialAuto'?__dmImports["45-tutorial"].tutorialPrefs.auto:(0,__dmImports["00-core"].notificationEnabled)(key);
 dialog.innerHTML=`<h2 id="dm-notifications-title">Włącz / wyłącz alerty</h2><p>Zaznacz alerty, które chcesz widzieć. Odznacz te, które chcesz wyłączyć. Ustawienia są wspólne dla GRAFU i SIATKI.</p>${__dmImports["00-core"].NOTIFICATION_GROUPS.map(([name,entries])=>`<fieldset><legend>${(0,__dmImports["00-core"].esc)(name)}</legend>${entries.map(([key,label])=>`<label class="settings-switch"><span>${(0,__dmImports["00-core"].esc)(label)}</span><input type="checkbox" role="switch" class="settings-switch-input" data-notification-key="${key}" ${(checked(key))?'checked':''}></label>`).join('')}</fieldset>`).join('')}<p class="dm-notification-safety">Ostrzeżenie o niezapisanych zmianach w pliku projektu dotyczy także odświeżania strony. Jego wyłączenie nie wyłącza autozapisu w przeglądarce.</p><p class="dm-notification-safety">Zawsze wyświetlane: błędy zapisu i importu/eksportu, konflikty wymagające decyzji oraz potwierdzenia zastąpienia projektu. Przy błędzie autozapisu ostrzeżenie przed zamknięciem także pozostaje aktywne.</p><p class="dm-notification-feedback" role="status" hidden></p><div class="dm-notification-actions"><button type="button" data-notification-reset>Przywróć domyślne</button><button type="button" data-notification-close autofocus>Zamknij</button></div>`;
 const feedback=dialog.querySelector('.dm-notification-feedback');
 const refresh=()=>{for(const input of dialog.querySelectorAll('[data-notification-key]'))input.checked=checked(input.dataset.notificationKey)};
 const set=(key,value)=>{
  let ok=true;
  if(key==='tutorialAuto'){
   __dmImports["45-tutorial"].tutorialPrefs.auto=value;(0,__dmImports["45-tutorial"].saveTutorialPrefs)();if(!value)(0,__dmImports["45-tutorial"].tutorialClose)({focus:false});
   try{ok=JSON.parse(localStorage.getItem(__dmImports["45-tutorial"].TUTORIAL_KEY)||'null')?.auto===value}catch{ok=false}
   const label=__dmImports["00-core"].root.querySelector('[data-tutorial-action="toggle-auto"] .menu-action-label');if(label)label.textContent=value?'Wyłącz automatyczny samouczek':'Włącz automatyczny samouczek';
  }else{ok=(0,__dmImports["00-core"].setNotificationPref)(key,value);if(key==='tooltips'&&!value)(0,__dmImports["00-core"].clearTooltip)();}
  if(!value){const current=__dmImports["00-core"].root.querySelector('.toast');if(current?.dataset.notificationKind===key)current.remove()}
  return ok;
 };
 const showFeedback=ok=>{feedback.hidden=false;feedback.textContent=ok?'Ustawienia zapisane.':'Nie udało się utrwalić ustawień w przeglądarce. Zmiana działa w tej karcie.';};
 dialog.addEventListener('change',e=>{const input=e.target.closest('input[data-notification-key]');if(!input)return;showFeedback(set(input.dataset.notificationKey,input.checked));refresh()});
 dialog.querySelector('[data-notification-reset]').onclick=()=>{let ok=true;for(const key of [...__dmImports["00-core"].notificationKeys,'tutorialAuto'])ok=set(key,true)&&ok;refresh();showFeedback(ok)};
 dialog.querySelector('[data-notification-close]').onclick=()=>dialog.close();
 const onStorage=e=>{if(e.key===__dmImports["00-core"].NOTIFICATION_KEY||e.key===__dmImports["45-tutorial"].TUTORIAL_KEY||e.key===null)refresh()};window.addEventListener('storage',onStorage);
 dialog.addEventListener('close',()=>{window.removeEventListener('storage',onStorage);dialog.remove();__dmImports["00-core"].root.querySelector('[data-action="toolbar-menu"]')?.focus({preventScroll:true})},{once:true});
 document.body.append(dialog);dmDialogBackdrop(dialog);dialog.showModal();
}

}
