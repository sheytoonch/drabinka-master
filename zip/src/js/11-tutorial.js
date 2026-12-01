function* __dmFactory10(__dmImports){
// 45-tutorial.js
yield Object.freeze({get TUTORIAL_KEY(){return TUTORIAL_KEY},
get saveTutorialPrefs(){return saveTutorialPrefs},set saveTutorialPrefs(__dmValue){saveTutorialPrefs=__dmValue},
get tutorialAutoStart(){return tutorialAutoStart},set tutorialAutoStart(__dmValue){tutorialAutoStart=__dmValue},
get tutorialClose(){return tutorialClose},set tutorialClose(__dmValue){tutorialClose=__dmValue},
get tutorialPrefs(){return tutorialPrefs},set tutorialPrefs(__dmValue){tutorialPrefs=__dmValue},
get tutorialRefresh(){return tutorialRefresh},set tutorialRefresh(__dmValue){tutorialRefresh=__dmValue}});
// Ustawienia i historia samouczka są lokalne, niezależne od projektu i jego historii.
// Identyfikatory lekcji są trwałe. Nowa funkcja dostaje nowy ID, nie zmienia starych.
const TUTORIAL_KEY='drabinka-master-2-tutorial';
const tutorialLessons=[
 ["workspace","Dwa niezależne projekty","Środek aplikacji to plansza wydarzeń. Po lewej znajduje się opis, po prawej podsumowanie, a na dole biblioteka etykiet. GRAF porządkuje wydarzenia według relacji, SIATKA według rozdziałów i wierszy. W menu projektu sekcja Migracja pozwala zmienić typ lub otworzyć osobny zapis.",".upper-scroll||[data-action=\"switch-project-type\"]"],
 ["project-name","Nazwa projektu","Kliknij podwójnie nazwę projektu, aby ją zmienić. Tutaj możesz ćwiczyć bez zapisywania zmian.",".project-name"],
 ["threads","Wątki","Wątki to kolumny planszy. Dodaj wątek przyciskiem + obok nagłówków. Przeciągaj nagłówki, aby zmieniać kolejność; PPM otwiera opcje wątku. Puste wątki zajmują mniej miejsca.",".head-clip"],
 ["graph-chapters","Rozdziały w GRAFIE","Włącz rozdziały w narzędziach GRAFU. Przyciski + na szynie wstawiają rozdział; zaznaczone wydarzenia można objąć rozdziałem. Przeciągnięcie do przestrzeni zmienia przypisanie.","[data-action=\"graph-chapters\"]"],
 ["grid-chapters","Rozdziały w SIATCE","W SIATCE przyciski + dodają rozdziały, a wiersze organizują wydarzenia. Rozdziały możesz zwijać i porządkować.",".grid-rail-integrated .center-cap||.app:not(.graph-mode-active) .upper-scroll"],
 ["event-add","Tworzenie wydarzeń","Kliknij podwójnie w wolnym miejscu planszy, aby dodać wydarzenie. Kliknij podwójnie kafelek, aby edytować jego treść. W GRAFIE możesz też użyć przycisków dodawania przy wątku.",".graph-board||.chapter-middle||.upper-scroll"],
 ["event-menu","Edycja i przenoszenie","Gdy masz już wydarzenia, kliknij kafelek PPM, aby otworzyć jego menu. Przeciągnij go, aby zmienić położenie. Ctrl+Z i Ctrl+Y cofają i ponawiają zmiany.",".tile[data-event]||.graph-node[data-graph-event]||.upper-scroll"],
 ["graph-relations","Relacje w GRAFIE","Zaznacz dwa kafelki z różnych wątków (Ctrl lub Cmd) i użyj narzędzia „Dodaj relacje”. Relacje wcześniejsze/późniejsze i równoczesność wyznaczają chronologię. Aplikacja sprawdza konflikty.","[data-action=\"graph-connect\"]||.graph-mode-active .board-controls||[data-action=\"switch-project-type\"]"],
 ["rail-summary","Podsumowanie z szyny rozdziałów","Kliknij tytuł lub wolny fragment szyny na wysokości rozdziału, aby zobaczyć opis i statystyki. Kliknięcie przestrzeni między rozdziałami pokazuje jej wydarzenia i etykiety, bez opisu. + dodaje rozdział, a PPM na + pokazuje podsumowanie przerwy.",".graph-chapter-rail||[data-action=\"graph-chapters\"]"],
 ["panels","Panele i przewijanie","Dostosuj przestrzeń roboczą przed rozpoczęciem pracy. Kliknij nagłówki OPIS, PODSUMOWANIE lub ETYKIETY, aby zwinąć albo rozwinąć panele. Przeciągnij krawędzie, aby zmienić ich rozmiary. Dolna szyna przewija planszę poziomo.",".upper-head"],
['navigator','Nawigator i minimapa','Nawigator pomaga odnaleźć wydarzenia. W GRAFIE pokazuje sieć powiązań, a w SIATCE prowadzi po wydarzeniach. Możesz zmienić jego rozmiar i położenie.','[data-action="graph-nav-toggle"]'],
['filters','Filtr wątków','Wybierz, które wątki mają być widoczne, i zatwierdź wybór. Ukrycie wątku nie usuwa danych. Pokaż wszystkie przywraca pełną planszę.','[data-action="track-filter-toggle"]'],
['compact','Kompaktowanie kolumn','Pierwsze kliknięcie zmniejsza przerwy między wątkami, drugie ukrywa puste wątki w rozdziałach, trzecie przywraca pełny układ. Osobny przycisk GRAFU przełącza graf relacyjny, graf bez połączeń i spłaszczone stosy.','[data-action="toggle-column-compact"]'],
['search','Wyszukiwanie','Ctrl+F lub przycisk lupy pozwala wyszukać wydarzenia, wątki i etykiety. Kliknij wynik, aby przejść do wydarzenia.','[data-action="search-toggle"]'],
 ["label-display","Widoczność etykiet","Etykiety pomagają odnaleźć powiązane wydarzenia. Tym przyciskiem możesz je ukryć lub pokazać na kafelkach, bez usuwania przypisań.","[data-action=\"toggle-tile-labels\"]"],
['labels','Biblioteka etykiet','Twórz kategorie i etykiety w dolnym panelu. Przeciągnij etykietę na kafelek. PPM > Edytuj zmienia jej nazwę, a PPM > Odepnij etykietę usuwa przypisanie bez usuwania jej z biblioteki. Opcja Usuń w bibliotece kasuje etykietę w całym projekcie.','.dock'],
['dock-search','Wyszukiwanie w bibliotece etykiet','Wpisz nazwę etykiety lub kategorii w polu nad biblioteką. Filtr nie zmienia przypisań ani projektu. Wyczyść pole, aby pokazać wszystkie etykiety.','.dock-search-input'],
 ["wiki-jump","Przejście do wpisu encyklopedii","Każda nazwana etykieta ma odpowiadające jej hasło w encyklopedii. Kliknij etykietę PPM i wybierz „Pokaż w encyklopedii”. Aplikacja otworzy wpis i podświetli jego nagłówek.",".dock .tag-pill||.dock-mini-title"],
 ["notes","Notatki i encyklopedia","Przycisk książki otwiera wspólny panel dokumentacji. Notatki służą do własnych materiałów i pomysłów, a Encyklopedia zbiera hasła powiązane z etykietami.","[data-action=\"notes-toggle\"]"],
 ["notes-edit","Praca z notatkami","W zakładce Notatki przycisk + dodaje sekcję, np. pomysły lub plan świata. Spis treści pomaga poruszać się po dokumencie.",".notes-widget.is-open [data-action=\"notes-add\"]"],
 ["notes-format","Formatowanie notatek","Zaznacz tekst i użyj paska formatowania. Możesz dodawać nagłówki, listy i obrazy oraz przenosić obrazy myszą.",".notes-widget.is-open .notes-formatbar"],
 ["wiki-overview","Encyklopedia projektu","Zakładka Encyklopedia grupuje hasła według kategorii etykiet. Każde hasło ma własny edytowalny opis, a spis treści pozwala szybko odnaleźć wpis.",".notes-widget.is-open [data-tab=\"wiki\"]"],
 ["wiki-copy-select","Kopiowanie i podświetlanie encyklopedii","W otwartej encyklopedii przycisk kopiowania u góry kopiuje wszystkie kategorie, hasła i opisy jako tekst. Możesz też kopiować kategorię lub wpis osobno. Kliknij nazwę hasła, aby wyróżnić etykietę i powiązane wydarzenia; ponowne kliknięcie wyłącza wyróżnienie.",".notes-widget.is-open [data-action=\"notes-copy-all-wiki\"]||.notes-widget.is-open [data-tab=\"wiki\"]||[data-action=\"notes-toggle\"]"],
 ["backup","Autozapis i zamknięcie karty","We własnym projekcie na dole dwa osobne pola pokazują zapis do pliku i autozapis w przeglądarce. W demonstracji zapis jest wyłączony. Zielony oznacza brak niezapisanych zmian, pomarańczowy licznik czasu od pierwszej zmiany do zapisu do pliku lub oczekiwanie, czerwony błąd autozapisu. Przeglądarka przechowuje dane robocze, ale może je usunąć lub nadpisać. Przy zamykaniu karty może poprosić o potwierdzenie. Dlatego zapisuj projekt do pliku.",".app-footer"],
 ["json","Zapis projektu","We własnym projekcie wybierz Opcje → Zapisz projekt do pliku. Zachowaj plik jako edytowalną kopię. W demonstracji zapis jest zablokowany.",".toolbar-menu [data-action=\"export\"]"],
 ["json-import","Wczytanie projektu","We własnym projekcie wybierz Opcje → Wczytaj projekt z pliku i wskaż zapisany plik. W demonstracji import jest zablokowany.",".toolbar-menu [data-action=\"import\"]"],
 ["pdf","PDF to wizualizacja","Obok zapisu projektu znajdziesz Eksport PDF. To wizualizacja, nie kopia edytowalnego projektu. PDF nie zastępuje zapisu projektu. Eksport w demonstracji jest zablokowany.",".toolbar-menu [data-action=\"export-pdf\"]"],
 ["qa-reset","Projekt testowy i reset","W Opcjach możesz przejść do demonstracji FENIKS lub wrócić do swojego projektu. Zapis demonstracji jest wyłączony. Odświeżenie przywraca własny projekt, a jeśli go nie ma – początkową demonstrację.",".dm-settings-modal [data-action=\"return-project\"]"],
 ["appearance","Wygląd i ustawienia","W Opcjach znajdziesz pełny ekran, a w Ustawieniach motyw jasny/ciemny oraz ustawienia oznaczeń i obramowań. Przeglądarka zapamiętuje ustawienia widoku.",".dm-settings-modal [data-action=\"theme-toggle\"]"],
 ["placement-review","Manualna ocena położenia","Włącz przycisk dokumentu z haczykiem. Zaznacz kafelki i wybierz kolor: dobry, niepewny, zły lub nieokreślony. Kolejne kliknięcia przełączają widok oceny z obramowaniami, bez obramowań i widok zwykły.","[data-action=\"placement-view-toggle\"]||.placement-selection-tools"],
 ["tutorial-controls","Samouczek i nowe funkcje","W ustawieniach (Więcej opcji) możesz wznowić lekcje, odtworzyć całość, zresetować historię lub wyłączyć automatyczny samouczek.",".dm-settings-modal [data-tutorial-action=\"resume\"]"]
].map(([id,title,body,selector])=>({id,title,body,selector}));
// Kolejność wynika z przebiegu pracy, nie z daty dodania funkcji. Własny widok ma pierwszeństwo.
function tutorialOrderedLessons(){
 const graph=!!__dmImports["00-core"].root.querySelector('.app.graph-mode-active');
 const stages=[
  ['Rozpoczęcie projektu',['project-name','workspace','panels']],
  ['Bezpieczeństwo projektu',['backup','json','json-import','pdf']],
  ['Budowanie fabuły',graph?['threads','graph-chapters','event-add','event-menu','graph-relations','rail-summary','grid-chapters']:['threads','grid-chapters','event-add','event-menu','graph-chapters','graph-relations','rail-summary']],
  ['Etykiety',['labels','label-display','dock-search']],
  ['Notatki i encyklopedia',['notes','notes-edit','notes-format','wiki-overview','wiki-jump','wiki-copy-select']],
  ['Nawigacja i widok',['search','navigator','filters','compact','placement-review']],
  ['Pozostałe opcje',['appearance','qa-reset','tutorial-controls']]
 ];
 const lookup=new Map(tutorialLessons.map(step=>[step.id,step]));
 return stages.flatMap(([stage,ids])=>ids.map(id=>({...lookup.get(id),stage})));
}
const tutorialMenuSteps=new Set(['json','json-import','pdf','qa-reset','appearance','tutorial-controls']);
let tutorialPrefs={auto:true,seen:[]};
try{const raw=JSON.parse(localStorage.getItem(TUTORIAL_KEY)||'null');if(raw&&typeof raw==='object')tutorialPrefs={auto:raw.auto!==false,seen:Array.isArray(raw.seen)?[...new Set(raw.seen.filter(x=>typeof x==='string'))]:[]}}catch{}
window.addEventListener('storage',e=>{
 if(e.key!==TUTORIAL_KEY&&e.key!==null)return;
 try{const raw=JSON.parse(localStorage.getItem(TUTORIAL_KEY)||'null');tutorialPrefs={auto:raw?.auto!==false,seen:Array.isArray(raw?.seen)?[...new Set(raw.seen.filter(x=>typeof x==='string'))]:[]};
 if(!tutorialPrefs.auto&&tutorialRun)tutorialClose({focus:false});
 const input=__dmImports["00-core"].root.querySelector('[data-settings-tutorial-auto]');if(input)input.checked=tutorialPrefs.auto;
 const label=__dmImports["00-core"].root.querySelector('[data-tutorial-action="toggle-auto"] .menu-action-label');if(label)label.textContent=tutorialPrefs.auto?'Wyłącz automatyczny samouczek':'Włącz automatyczny samouczek';
 }catch{}
});
let tutorialRun=null,tutorialPanel=null,tutorialOutline=null,tutorialFrame=0,tutorialReturnFocus=null,tutorialPulsePending=false,tutorialMenuOwned=false,tutorialNotesSnapshot=null;

// Sceny poglądowe: wspólny przykład fabularny, bez odczytu lub modyfikacji projektu.
const tutorialDemoFrames={
 'event-add':[
  ['Kliknij podwójnie w pustym miejscu.','blank'],['Wpisz treść nowego wydarzenia.','add'],['Kliknij podwójnie kafelek, aby poprawić treść.','edit'],['Zmieniona treść pozostaje na kafelku.','edited']],
 'event-menu':[
  ['Kliknij PPM na kafelku, aby zobaczyć menu.','eventmenu'],['Przeciągnij kafelek w inne miejsce.','moving'],['Kafelek zmienia położenie.','moved'],['Ctrl+Z przywraca poprzedni stan.','undo']],
 'graph-relations':[
  ['Zaznacz dwa kafelki z różnych wątków.','select'],['Kliknij narzędzie łączenia i wybierz kolejność.','choose'],['1 przed 2: klucz przed otwarciem drzwi.','before'],['Na równi: oba wydarzenia w tym samym momencie.','equal'],['Usuń połączenie: oba kafelki pozostają.','unlinked']],
 'labels':[
  ['Etykieta Trop znajduje się w bibliotece.','label-start'],['Przeciągnij etykietę z biblioteki na kafelek.','label-drag'],['Etykieta jest przypięta do wydarzenia.','label-attached'],['PPM na etykiecie > Edytuj.','label-edit'],['Wpisz nową nazwę: Wskazówka.','label-typing'],['Nowa nazwa pojawia się także na kafelku.','label-renamed'],['PPM na przypiętej etykiecie > Odepnij etykietę.','label-detach'],['Przypisanie usunięte. Etykieta nadal jest w bibliotece.','label-removed']],
 'wiki-jump':[
  ['PPM na etykiecie Wskazówka.','wiki-menu'],['Wybierz Pokaż w encyklopedii.','wiki-open'],['Encyklopedia wskazuje właściwe hasło.','wiki-found']],
 'wiki-copy-select':[
  ['Przypnij ponownie Wskazówkę do kafelka.','wiki-attach'],['Kliknij nazwę hasła Wskazówka.','wiki-click'],['Powiązany kafelek i etykieta są wyróżnione.','wiki-selected'],['Kopiuj wszystko: kategorie, hasła i opisy jako tekst.','wiki-copy']]
};
let tutorialDemoTimer=0,tutorialDemoIndex=0;
function tutorialDemoStop(){clearTimeout(tutorialDemoTimer);tutorialDemoTimer=0;}
function tutorialDemoSvg(scene){
 // Shared local illustration geometry, independent of the app's board solver.
 const sceneWidth=350,sceneHeight=230,sceneInset=8,laneGap=6,laneHeaderHeight=24;
 const laneWidth=(sceneWidth-2*sceneInset-laneGap)/2,laneRight=sceneInset+laneWidth+laneGap,sceneCenter=sceneWidth/2,libraryHeight=44,libraryTop=sceneHeight-sceneInset-libraryHeight;
 const first={x:18,y:48},moved={x:196,y:112},library={x:89,y:libraryTop+19},tagInset={x:8,y:43};
 const attachedTag={x:first.x+tagInset.x,y:first.y+tagInset.y};
 const cardWidth=136,cardHeight=48,tagHeight=16,cardTextInset=8,cardTextStep=16;
 const demoPillHeight=18,demoPillRadius=demoPillHeight/2,categoryPill={x:sceneInset+9,y:libraryTop+19,w:65},labelPill={w:91,dragW:62},pillTextOffset={x:8,y:13};
 const menuInset=3,menuRow=20,menuWidths={left:152,right:172};
 const relationStart={x:first.x,y:52},relationEndX=moved.x;
 const cardCenterY=y=>y+cardHeight/2;
 const drag=(from,to,content)=>`<g class="demo-drag" style="--demo-dx:${to.x-from.x}px;--demo-dy:${to.y-from.y}px">${content}</g>`;
 const guide=(from,to,grab)=>{const x=from.x+grab.x,y=from.y+grab.y,ex=to.x+grab.x,ey=to.y+grab.y;return `<path d="M${x} ${y} Q${(x+ex)/2} ${y} ${ex} ${ey}" stroke="var(--dm-color-border-light)" stroke-dasharray="4 4" fill="none"/>`};
 const isLabel=scene.startsWith('label-')||scene.startsWith('wiki-');
 const isWiki=scene.startsWith('wiki-');
 const isRelation=['select','choose','before','equal','unlinked'].includes(scene);
 const card=(x,y,t,sub='',selected=false,tag='')=>`<g><rect x="${x}" y="${y}" width="${cardWidth}" height="${tag?tagInset.y+tagHeight+6:cardHeight}" rx="4" fill="${x<laneRight?'var(--dm-tutorial-track-a)':'var(--dm-tutorial-track-b)'}" stroke="${selected?'var(--dm-color-border-light)':'var(--dm-color-status-unset)'}" class="${selected?'dm-demo-stroke-selected':'dm-demo-stroke-normal'}"/><text x="${x+cardTextInset}" y="${y+cardTextStep}" class="dm-demo-text-emphasis">${t}</text><text x="${x+cardTextInset}" y="${y+2*cardTextStep}" class="demo-small">${sub}</text>${tag?`<rect x="${x+tagInset.x}" y="${y+tagInset.y}" width="85" height="${tagHeight}" rx="${tagHeight/2}" fill="var(--dm-color-amber-dark)"/><text x="${x+14}" y="${y+54}" class="demo-small">${tag}</text>`:''}</g>`;
 const menu=(x,y,items,active)=>{
  const w=x>155?menuWidths.right:menuWidths.left;
  const removeIndex=items.indexOf('Usuń'),dividerY=y+menuInset+removeIndex*menuRow;
  const divider=removeIndex>0?`<path class="dm-demo-menu-separator" d="M${x+menuInset} ${dividerY}H${x+w-menuInset}"/>`:'';
  return `<g class="dm-demo-menu"><rect x="${x}" y="${y}" width="${w}" height="${items.length*menuRow+2*menuInset}" rx="${menuInset}" fill="var(--dm-ui-surface)" stroke="var(--dm-ui-border)"/>${items.map((t,i)=>`${i===active?`<rect x="${x+menuInset}" y="${y+menuInset+i*menuRow}" width="${w-2*menuInset}" height="${menuRow}" rx="2" fill="var(--dm-ui-hover)"/>`:''}<text x="${x+8}" y="${y+17+i*menuRow}" class="demo-small">${t}</text>`).join('')}${divider}</g>`;
 };
 const pointer=(x,y,drag=false)=>`<g class="${drag?'demo-drag-pointer':''}" transform="translate(${x} ${y})"><path d="M0 0 L0 16 L5 12 L9 19 L13 17 L9 10 L16 9 Z" fill="var(--dm-color-white)" stroke="var(--dm-color-field-dark)" class="dm-demo-stroke-pointer"/></g>`;
 const tagName=['label-renamed','label-detach','label-removed'].includes(scene)||isWiki?'Wskazówka':'Trop';
 let art=`<rect x="0" y="0" width="${sceneWidth}" height="${sceneHeight}" rx="5" fill="var(--dm-color-canvas)"/><rect x="${sceneInset}" y="${sceneInset}" width="${laneWidth}" height="${laneHeaderHeight}" rx="3" fill="var(--dm-tutorial-track-a)"/><rect x="${laneRight}" y="${sceneInset}" width="${laneWidth}" height="${laneHeaderHeight}" rx="3" fill="var(--dm-tutorial-track-b)"/><text x="${sceneInset+10}" y="${laneHeaderHeight}">Wątek A</text><text x="${laneRight+10}" y="${laneHeaderHeight}">Wątek B</text><path d="M${sceneCenter} ${sceneInset+laneHeaderHeight+3}V${isLabel?libraryTop-2:sceneHeight-sceneInset}" stroke="var(--dm-color-frame-dark)" stroke-dasharray="3 4"/>`;
 if(isRelation){
  const y2=scene==='before'?115:scene==='equal'?relationStart.y:88;
  if(scene==='before'||scene==='equal')art+=`<path d="M${relationStart.x+cardWidth} ${cardCenterY(relationStart.y)} C180 ${cardCenterY(relationStart.y)} 168 ${cardCenterY(y2)} ${relationEndX} ${cardCenterY(y2)}" stroke="var(--dm-color-gap-light)" class="dm-demo-stroke-selected" fill="none"/>`;
  art+=card(relationStart.x,relationStart.y,'1. Odnalezienie klucza','Bohater znajduje klucz.',scene==='select'||scene==='choose')+card(relationEndX,y2,'2. Otwarcie drzwi','Bohater otwiera drzwi.',scene==='select'||scene==='choose');
  if(scene==='choose')art+=menu(91,142,['1 przed 2','Na równi','2 przed 1'],0)+pointer(143,156);
  if(scene==='before'||scene==='equal')art+=`<text x="175" y="207" text-anchor="middle" class="demo-small">${scene==='before'?'1 przed 2':'Na równi'}</text>`;
 }else if(isLabel){
  const attached=!['label-start','label-drag','label-removed','wiki-menu','wiki-open','wiki-found'].includes(scene);
  art+=card(first.x,first.y,'Odnalezienie klucza','Bohater znajduje klucz.',scene==='wiki-selected',attached?tagName:'');
  if(!isWiki)art+=card(196,111,'Otwarcie drzwi','Bohater otwiera drzwi.');
  art+=`<rect x="${sceneInset}" y="${libraryTop}" width="${sceneWidth-2*sceneInset}" height="${libraryHeight}" rx="4" fill="var(--dm-color-field-hover-dark)"/><text x="17" y="191" class="demo-small">ETYKIETY</text><rect x="${categoryPill.x}" y="${categoryPill.y}" width="${categoryPill.w}" height="${demoPillHeight}" rx="${demoPillRadius}" fill="var(--dm-color-border-dark)"/><text x="${categoryPill.x+pillTextOffset.x}" y="${categoryPill.y+pillTextOffset.y}" class="demo-small">FABUŁA</text><rect x="${library.x}" y="${library.y}" width="${labelPill.w}" height="${demoPillHeight}" rx="${demoPillRadius}" fill="var(--dm-color-amber-dark)" stroke="${scene==='wiki-selected'?'var(--dm-color-border-light)':'none'}" class="dm-demo-stroke-emphasis"/><text x="${library.x+9}" y="${library.y+13}" class="demo-small">${tagName}</text>`;
  if(scene==='label-drag'){const grab={x:48,y:demoPillHeight/2};art+=guide(library,attachedTag,grab)+drag(library,attachedTag,`<rect x="${library.x}" y="${library.y}" width="${labelPill.dragW}" height="${demoPillHeight}" rx="${demoPillRadius}" fill="var(--dm-color-amber-dark)"/><text x="${library.x+9}" y="${library.y+13}" class="demo-small">Trop</text>${pointer(library.x+grab.x,library.y+grab.y)}`);}
  if(scene==='label-edit')art+=menu(91,107,['Edytuj','Pokaż w encyklopedii','Usuń'],0)+pointer(122,122);
  if(scene==='label-typing')art+=`<rect x="89" y="195" width="114" height="22" rx="3" fill="var(--dm-color-field-dark)" stroke="var(--dm-color-border-light)" class="dm-demo-stroke-emphasis"/><text x="97" y="210" class="demo-small">Wskazówka|</text>`;
  if(scene==='label-detach')art+=menu(156,71,['Edytuj','Pokaż w encyklopedii','Odepnij etykietę','Usuń'],2)+pointer(215,126);
  if(scene==='wiki-menu')art+=menu(91,107,['Edytuj','Pokaż w encyklopedii','Usuń'],1)+pointer(152,143);
  if(isWiki&&scene!=='wiki-menu')art+=`<rect x="130" y="0" width="220" height="230" fill="var(--dm-color-field-dark)" stroke="var(--dm-color-status-unset)"/><rect x="130" y="0" width="220" height="29" fill="var(--dm-color-field-hover-dark)"/><text x="139" y="18" class="demo-small">Notatki</text><text x="190" y="18" class="dm-demo-text-emphasis">Encyklopedia</text><path d="M188 26h77" stroke="var(--dm-color-border-light)" class="dm-demo-stroke-emphasis"/><rect x="275" y="5" width="69" height="19" rx="3" fill="${scene==='wiki-copy'?'var(--dm-color-frame-dark)':'var(--dm-color-border-dark)'}"/><text x="279" y="18" class="dm-demo-small-print">Kopiuj wszystko</text><rect x="137" y="36" width="206" height="20" rx="3" fill="var(--dm-color-canvas)" stroke="var(--dm-color-frame-dark)"/><text x="144" y="50" class="demo-small" fill="var(--dm-color-gap-light)">Szukaj w encyklopedii</text><rect x="130" y="62" width="220" height="22" fill="var(--dm-color-field-hover-dark)"/><text x="139" y="77" class="demo-small">H1   H2   H3     B     I     ≡</text><rect x="130" y="84" width="69" height="146" fill="var(--dm-color-chapter-dark)"/><text x="136" y="97" class="dm-demo-small-print">SPIS TREŚCI</text><rect x="135" y="104" width="59" height="18" rx="2" fill="var(--dm-color-border-dark)"/><text x="139" y="116" class="demo-small">FABUŁA</text><text x="139" y="135" class="dm-demo-small-print">Wskazówka</text><rect x="205" y="94" width="138" height="23" fill="var(--dm-color-border-dark)"/><text x="213" y="109" class="dm-demo-text-emphasis">FABUŁA</text><rect x="205" y="126" width="138" height="24" rx="2" fill="${['wiki-found','wiki-selected'].includes(scene)?'var(--dm-color-border-dark)':'var(--dm-color-field-dark)'}" stroke="${['wiki-found','wiki-selected'].includes(scene)?'var(--dm-color-border-light)':'none'}" class="dm-demo-stroke-emphasis"/><text x="212" y="142" class="dm-demo-text-emphasis">Wskazówka</text><text x="212" y="163" class="demo-small">Klucz do drzwi.</text><path d="M205 180H343" stroke="var(--dm-color-frame-dark)"/>${scene==='wiki-click'?pointer(264,139):scene==='wiki-copy'?pointer(315,16):''}`;

 }else{
  if(scene==='blank')art+=`<rect x="${first.x}" y="${first.y}" width="${cardWidth}" height="${cardHeight}" rx="4" fill="none" stroke="var(--dm-color-separator-light)" stroke-dasharray="4 4"/><text x="30" y="75" class="demo-small">Kliknij podwójnie</text>${pointer(112,80)}`;
  else if(scene==='add'||scene==='edit')art+=`<rect x="${first.x}" y="${first.y}" width="${cardWidth}" height="58" rx="4" fill="var(--dm-color-border-dark)" stroke="var(--dm-color-border-light)" class="dm-demo-stroke-emphasis"/><text x="26" y="68">${scene==='add'?'Odnalezienie klucza':'Odnalezienie klucza'}</text><text x="26" y="87" class="demo-small">${scene==='add'?'|':'Klucz jest ukryty.|'}</text>`;
  else art+=card(scene==='moved'?moved.x:first.x,scene==='moved'?moved.y:first.y,'Odnalezienie klucza','Klucz jest ukryty.');
  if(scene==='eventmenu')art+=menu(105,78,['Edytuj','Usuń'],0)+pointer(125,94);
  if(scene==='moving'){const grab={x:cardWidth/2,y:cardHeight/2+5};art+=guide(first,moved,grab)+drag(first,moved,card(first.x,first.y,'Odnalezienie klucza','Klucz jest ukryty.')+pointer(first.x+grab.x,first.y+grab.y));}
  if(scene==='undo')art+=`<rect x="18" y="190" width="64" height="24" rx="4" fill="var(--dm-color-frame-dark)"/><text x="29" y="206">Ctrl+Z</text>`;
 }
 return `<svg viewBox="0 0 ${sceneWidth} ${sceneHeight}" aria-hidden="true" focusable="false">${art}</svg>`;
}
function tutorialDemoRender(index=0,autoplay=true){
 tutorialDemoStop();
 const frames=tutorialRun&&!tutorialRun.welcome&&!tutorialRun.finished?tutorialDemoFrames[tutorialRun.lessons[tutorialRun.index].id]:null;
 const box=tutorialPanel?.querySelector('.dm-tutorial-demo');if(!frames||!box)return;
 tutorialDemoIndex=Math.max(0,Math.min(frames.length-1,index));const [caption,scene]=frames[tutorialDemoIndex];
 box.querySelector('.dm-demo-visual').innerHTML=tutorialDemoSvg(scene);
 box.querySelector('.dm-demo-caption').textContent=`${tutorialDemoIndex+1}/${frames.length}  ${caption}`;
 box.querySelector('[data-tutorial-action="demo-prev"]').disabled=tutorialDemoIndex===0;
 box.querySelector('[data-tutorial-action="demo-next"]').disabled=tutorialDemoIndex===frames.length-1;
 if(autoplay&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)tutorialDemoTimer=setTimeout(()=>tutorialDemoRender((tutorialDemoIndex+1)%frames.length,true),tutorialDemoIndex===frames.length-1?1700:1200);
}

function saveTutorialPrefs(){try{localStorage.setItem(TUTORIAL_KEY,JSON.stringify(tutorialPrefs))}catch{}}
function tutorialPending(){return tutorialOrderedLessons().filter(step=>!tutorialPrefs.seen.includes(step.id))}
function tutorialAutoStart(){
 try{if(sessionStorage.getItem(DM_DEMO_RETURN_KEY)){sessionStorage.removeItem(DM_DEMO_RETURN_KEY);return;}}catch{}
 if(tutorialPrefs.auto&&tutorialPending().length)tutorialStart(false,true);
}
function tutorialStart(replay=false,welcome=false){
 const lessons=replay||(!welcome&&!tutorialPending().length)?tutorialOrderedLessons():tutorialPending();
 if(!lessons.length){(0,__dmImports["10-validation-storage"].toast)('Wszystkie funkcje zostały pokazane. Możesz odtworzyć cały samouczek.','tutorialMessages');return}
 if(!tutorialRun)tutorialReturnFocus=document.activeElement;
 tutorialRun={lessons,index:0,welcome:true,finished:false,entering:false};tutorialDraw(!welcome);
}
function tutorialClose({disable=false,focus=true}={}){
 tutorialDemoStop();
 if(disable){tutorialPrefs.auto=false;saveTutorialPrefs()}
 if(tutorialMenuOwned){(0,__dmImports["40-graph-layout"].setToolbarMenu)(false);tutorialMenuOwned=false;}
 tutorialPulsePending=false;tutorialRun=null;tutorialShowNotes(null);tutorialPanel?.remove();tutorialOutline?.remove();tutorialPanel=null;tutorialOutline=null;
 if(focus&&tutorialReturnFocus?.isConnected&&tutorialReturnFocus!==document.body)tutorialReturnFocus.focus({preventScroll:true});
 tutorialReturnFocus=null;
}
function tutorialShowNotes(stepId){
 const tab=['notes-edit','notes-format'].includes(stepId)?'notes':stepId==='wiki-overview'?'wiki':null;
 if(!tab){if(tutorialNotesSnapshot){const old=tutorialNotesSnapshot;tutorialNotesSnapshot=null;if(__dmImports["06-core-state"].notesTab!==old.tab){__dmImports["00-core"].root.querySelector(`[data-action="notes-switch"][data-tab="${old.tab}"]`)?.click();}(0,__dmImports["06-core-state"].setNotesOpen)(old.open);if(old.open&&old.modal)(0,__dmImports["06-core-state"].setNotesModal)(true);}return;}
 if(!tutorialNotesSnapshot)tutorialNotesSnapshot={open:__dmImports["06-core-state"].notesOpen,tab:__dmImports["06-core-state"].notesTab,modal:__dmImports["06-core-state"].notesModal};
 if(__dmImports["06-core-state"].notesModal)(0,__dmImports["06-core-state"].setNotesModal)(false);
 (0,__dmImports["06-core-state"].setNotesOpen)(true);
 if(__dmImports["06-core-state"].notesTab!==tab)__dmImports["00-core"].root.querySelector(`[data-action="notes-switch"][data-tab="${tab}"]`)?.click();
 (0,__dmImports["06-core-state"].setNotesOpen)(true);
}
function tutorialDraw(focus=false){
 if(!tutorialRun)return;
 tutorialDemoStop();
 if(!tutorialPanel){tutorialPanel=document.createElement('section');tutorialPanel.className='dm-tutorial';tutorialPanel.setAttribute('role','region');tutorialPanel.setAttribute('aria-label','Samouczek');document.body.append(tutorialPanel)}
 tutorialPulsePending=!tutorialRun.welcome;
 if(tutorialOutline){tutorialOutline.classList.remove('is-pulsing');tutorialOutline.hidden=true;}
 const {lessons,index,welcome,finished}=tutorialRun;
 if(finished){
  tutorialShowNotes(null);
  if(tutorialMenuOwned){(0,__dmImports["40-graph-layout"].setToolbarMenu)(false);tutorialMenuOwned=false;}
  tutorialPanel.innerHTML=`<div class="dm-tutorial-head"><strong>Samouczek zakończony</strong><button type="button" data-tutorial-action="close" aria-label="Zamknij">${dmAIcon('close')}</button></div><p>${dmDemoHasOwnProject?'Czy chcesz wrócić do własnego projektu?':'Czy chcesz utworzyć własny projekt?'} Możesz też pozostać w demonstracji. ${dmDemoRefreshText()} Zmiany w demonstracji nie są zapisywane.</p><div class="dm-tutorial-buttons dm-tutorial-choice"><button data-tutorial-action="stay-demo">Pozostań w demonstracji</button><button class="dm-tutorial-primary" data-tutorial-action="return-project">${dmDemoExitLabel()}</button></div>`;
  tutorialRefresh();tutorialPanel.querySelector('[data-tutorial-action="stay-demo"]')?.focus({preventScroll:true});return;
 }
 const step=lessons[index];
 tutorialShowNotes(welcome?null:step.id);
 const demo=!welcome&&tutorialDemoFrames[step.id];
 const demoMarkup=demo?`<div class="dm-tutorial-demo"><div class="dm-demo-label">Przykład na fikcyjnych danych</div><div class="dm-demo-visual"></div><div class="dm-demo-caption" aria-live="off"></div><div class="dm-demo-controls"><button data-tutorial-action="demo-prev" aria-label="Poprzedni etap demonstracji">‹</button><button data-tutorial-action="demo-replay">Od początku</button><button data-tutorial-action="demo-next" aria-label="Następny etap demonstracji">›</button></div></div>`:'';
 const menuStep=!welcome&&tutorialMenuSteps.has(step.id);
 if(menuStep){const menu=__dmImports["00-core"].root.querySelector('.toolbar-menu');if(menu?.hidden||['appearance','qa-reset','tutorial-controls'].includes(step.id))tutorialMenuOwned=true;(0,__dmImports["40-graph-layout"].setToolbarMenu)(true,['appearance','qa-reset','tutorial-controls'].includes(step.id)?'settings':'main');__dmImports["00-core"].root.querySelector(step.selector)?.scrollIntoView({block:'nearest',inline:'nearest'});}
 else if(tutorialMenuOwned){(0,__dmImports["40-graph-layout"].setToolbarMenu)(false);tutorialMenuOwned=false;}
 const graph=!!__dmImports["00-core"].root.querySelector('.app.graph-mode-active');
 const otherMode=(!graph&&(['graph-chapters','graph-relations','rail-summary'].includes(step.id)))||(graph&&step.id==='grid-chapters');
 const contextHint=otherMode?`<div class="dm-tutorial-context">Ta funkcja dotyczy widoku ${graph?'SIATKA':'GRAF'}. Przełącznik otwiera osobny projekt; nie zmieniamy go automatycznie.</div>`:'';
 if(welcome){tutorialPanel.innerHTML=`<div class="dm-tutorial-head"><strong>${tutorialPrefs.seen.length?'Kontynuuj samouczek / nowe funkcje':'Poznaj Drabinka Master'}</strong><button type="button" data-tutorial-action="close" aria-label="Zamknij samouczek">${dmAIcon('close')}</button></div><p>${tutorialPrefs.seen.length?'Są dostępne niepoznane lekcje, w tym ewentualne nowe funkcje.':'Krótki przewodnik pokaże najważniejsze narzędzia aplikacji.'} (${lessons.length} ${lessons.length===1?'lekcja':lessons.length<5?'lekcje':'lekcji'})</p><p>Czy chcesz rozpocząć samouczek w projekcie demonstracyjnym FENIKS? ${dmDemoHasOwnProject?'Twój własny projekt pozostanie nienaruszony. ':''}Zmiany w demonstracji nie są zapisywane.</p><div class="dm-tutorial-buttons"><button data-tutorial-action="disable">Nie pokazuj automatycznie</button><button data-tutorial-action="close">Nie teraz</button><button class="dm-tutorial-primary" data-tutorial-action="begin">Rozpocznij</button></div>`}
 else{tutorialPanel.innerHTML=`<div class="dm-tutorial-head"><strong tabindex="-1" data-tutorial-heading>${(0,__dmImports["00-core"].esc)(step.title)}</strong><button type="button" data-tutorial-action="close" aria-label="Zamknij samouczek">${dmAIcon('close')}</button></div><div class="dm-tutorial-progress">${index+1} / ${lessons.length}<span class="dm-tutorial-stage">${(0,__dmImports["00-core"].esc)(step.stage)}</span></div>${contextHint}<p>${(0,__dmImports["00-core"].esc)(step.body)}</p>${demoMarkup}<div class="dm-tutorial-buttons"><button data-tutorial-action="back" ${index===0?'disabled':''}>Wstecz</button><button data-tutorial-action="skip">Pomiń</button><button class="dm-tutorial-primary" data-tutorial-action="next">${index===lessons.length-1?'Zakończ':'Dalej'}</button></div>`}
 if(demo)tutorialDemoRender();
 tutorialRefresh();if(!welcome&&['notes-edit','notes-format','wiki-overview'].includes(step.id))setTimeout(tutorialRefresh,250);if(focus)tutorialPanel.querySelector('[data-tutorial-heading], [data-tutorial-action="begin"]')?.focus({preventScroll:true});
}
function tutorialRefresh(){
 if(!tutorialRun||!tutorialPanel)return;
 if(tutorialFrame)return;
 tutorialFrame=requestAnimationFrame(()=>{tutorialFrame=0;tutorialPosition()});
}
function tutorialPosition(){
 if(!tutorialRun||!tutorialPanel)return;
 if(tutorialRun.finished){if(tutorialOutline)tutorialOutline.hidden=true;const w=tutorialPanel.offsetWidth,h=tutorialPanel.offsetHeight;dmSetFloatingPosition(tutorialPanel,dmFitRect((innerWidth-w)/2,(innerHeight-h)/2,w,h,innerWidth,innerHeight,dmCssLength('--dm-tutorial-screen-margin')));return;}
 const step=tutorialRun.lessons[tutorialRun.index];
 if(!tutorialRun.welcome&&tutorialMenuSteps.has(step.id)&&((['appearance','qa-reset','tutorial-controls'].includes(step.id)?__dmImports["00-core"].root.querySelector('.dm-settings-overlay')?.hidden:__dmImports["00-core"].root.querySelector('.toolbar-menu')?.hidden)||__dmImports["00-core"].root.querySelector(step.selector)?.closest('[hidden]'))){(0,__dmImports["40-graph-layout"].setToolbarMenu)(true,['appearance','qa-reset','tutorial-controls'].includes(step.id)?'settings':'main');tutorialMenuOwned=true;__dmImports["00-core"].root.querySelector(step.selector)?.scrollIntoView({block:'nearest',inline:'nearest'});}

 // Uwzględnij przycięcie w przewijanych panelach, a nie tylko krawędzie okna.
 const visibleRect=el=>{if(!el||el.closest('[hidden],[inert],[aria-hidden="true"]')||getComputedStyle(el).visibility==='hidden')return null;
  const r=el.getBoundingClientRect();let left=Math.max(0,r.left),right=Math.min(innerWidth,r.right),top=Math.max(0,r.top),bottom=Math.min(innerHeight,r.bottom);
  for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){const st=getComputedStyle(p),b=p.getBoundingClientRect();if(/hidden|clip|auto|scroll/.test(st.overflowX)){left=Math.max(left,b.left+p.clientLeft);right=Math.min(right,b.left+p.clientLeft+p.clientWidth)}if(/hidden|clip|auto|scroll/.test(st.overflowY)){top=Math.max(top,b.top+p.clientTop);bottom=Math.min(bottom,b.top+p.clientTop+p.clientHeight)}}
  return right-left>3&&bottom-top>3?{left,right,top,bottom}:null;
 };
 const candidates=tutorialRun.welcome||tutorialDemoFrames[step.id]?[]:step.selector.split('||').flatMap(sel=>[...__dmImports["00-core"].root.querySelectorAll(sel)]);
 const target=candidates.find(el=>visibleRect(el));
 if(!tutorialOutline){tutorialOutline=document.createElement('div');tutorialOutline.className='dm-tutorial-outline';tutorialOutline.setAttribute('aria-hidden','true');tutorialOutline.hidden=true;tutorialOutline.addEventListener('animationend',e=>{if(e.animationName==='dm-tutorial-flash')e.currentTarget.classList.remove('is-pulsing')});document.body.append(tutorialOutline)}
 const r=visibleRect(target);
 if(r){tutorialOutline.hidden=false;if(tutorialPulsePending){tutorialPulsePending=false;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){void tutorialOutline.offsetWidth;tutorialOutline.classList.add('is-pulsing');}}}
 else if(!r){tutorialOutline.hidden=true;tutorialOutline.classList.remove('is-pulsing');}
 if(r){const l=Math.max(2,r.left-3),t=Math.max(2,r.top-3),right=Math.min(innerWidth-2,r.right+3),bottom=Math.min(innerHeight-2,r.bottom+3);Object.assign(tutorialOutline.style,{left:l+'px',top:t+'px',width:Math.max(0,right-l)+'px',height:Math.max(0,bottom-t)+'px'})}
 const w=tutorialPanel.offsetWidth,h=tutorialPanel.offsetHeight,margin=dmCssLength('--dm-tutorial-screen-margin');
 const menuRect=!tutorialRun.welcome&&tutorialMenuSteps.has(step.id)?__dmImports["00-core"].root.querySelector('.toolbar-menu')?.getBoundingClientRect():null;
 let x=Math.max(margin,innerWidth-w-margin),y=Math.max(margin,innerHeight-h-margin-24);
 if(r){x=Math.max(margin,Math.min(r.left,innerWidth-w-margin));if(r.bottom+h+margin*2<=innerHeight)y=r.bottom+margin;else if(r.top-h-margin>=margin)y=r.top-h-margin;else if(r.right+w+margin*2<=innerWidth){x=r.right+margin;y=Math.max(margin,Math.min(r.top,innerHeight-h-margin))}else if(r.left-w-margin>=margin){x=r.left-w-margin;y=Math.max(margin,Math.min(r.top,innerHeight-h-margin))}}
 if(menuRect&&menuRect.left-w-margin>=margin){x=menuRect.left-w-margin;y=Math.max(margin,Math.min(r?.top??menuRect.top,innerHeight-h-margin));}
 dmSetFloatingPosition(tutorialPanel,dmFitRect(x,y,w,h,innerWidth,innerHeight,margin));
}
async function tutorialHandle(action){
 if(tutorialRun?.entering)return;
 if(action==='resume'||action==='replay'||action==='reset'||action==='toggle-auto'){
  (0,__dmImports["40-graph-layout"].setToolbarMenu)(false);
  if(action==='resume')tutorialStart();
  if(action==='replay')tutorialStart(true);
  if(action==='reset'){tutorialPrefs.seen=[];saveTutorialPrefs();tutorialStart(true)}
  if(action==='toggle-auto'){tutorialPrefs.auto=!tutorialPrefs.auto;saveTutorialPrefs();if(!tutorialPrefs.auto)tutorialClose({focus:false});const b=__dmImports["00-core"].root.querySelector('[data-tutorial-action="toggle-auto"] .menu-action-label');if(b)b.textContent=tutorialPrefs.auto?'Wyłącz automatyczny samouczek':'Włącz automatyczny samouczek';(0,__dmImports["10-validation-storage"].toast)(tutorialPrefs.auto?'Automatyczny samouczek włączony':'Automatyczny samouczek wyłączony','tutorialMessages')}
  return;
 }
 if(!tutorialRun)return;
 if(action==='return-project'){if(!dmDemoHasOwnProject)tutorialClose({focus:false});dmReturnToProject();return;}
 if(action==='stay-demo'){tutorialClose();return;}
 if(action==='close'||action==='disable'){tutorialClose({disable:action==='disable'});const b=__dmImports["00-core"].root.querySelector('[data-tutorial-action="toggle-auto"] .menu-action-label');if(b)b.textContent=tutorialPrefs.auto?'Wyłącz automatyczny samouczek':'Włącz automatyczny samouczek';return}
 if(action==='demo-replay'){tutorialDemoRender(0,true);return}
 if(action==='demo-prev'||action==='demo-next'){tutorialDemoRender(tutorialDemoIndex+(action==='demo-next'?1:-1),true);return}
 if(action==='begin'){
  const run=tutorialRun;run.entering=true;
  tutorialPanel?.querySelectorAll('button').forEach(b=>b.disabled=true);
  try{if(!dmTestSession){if(!dmTutorialEnterDemo)throw Error('Projekt demonstracyjny nie jest jeszcze dostępny.');await dmTutorialEnterDemo();}if(tutorialRun===run){run.welcome=false;run.entering=false;tutorialDraw(true);}}
  catch(err){if(tutorialRun===run){run.entering=false;tutorialDraw(true);const p=document.createElement('p');p.setAttribute('role','alert');p.textContent='Nie można uruchomić samouczka: '+err.message;tutorialPanel.append(p);}console.error(err);}
  return;
 }
 if(action==='back'){tutorialRun.index=Math.max(0,tutorialRun.index-1);tutorialDraw(true);return}
 if(action==='next'||action==='skip'){
  if(action==='next'){const id=tutorialRun.lessons[tutorialRun.index].id;if(!tutorialPrefs.seen.includes(id)){tutorialPrefs.seen.push(id);saveTutorialPrefs()}}
  if(++tutorialRun.index>=tutorialRun.lessons.length){tutorialRun.finished=true;tutorialDraw(true);return}
  tutorialDraw(true);
 }
}
document.addEventListener('click',e=>{const btn=e.target.closest?.('[data-tutorial-action]');if(!btn||btn.disabled)return;e.preventDefault();e.stopPropagation();tutorialHandle(btn.dataset.tutorialAction)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&tutorialRun&&!tutorialRun.entering&&tutorialPanel?.contains(document.activeElement)){e.preventDefault();e.stopPropagation();tutorialClose()}},true);
window.addEventListener('resize',tutorialRefresh);document.addEventListener('scroll',tutorialRefresh,true);

}
