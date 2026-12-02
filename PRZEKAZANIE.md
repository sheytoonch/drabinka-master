# DRABINKA MASTER — aktualne przekazanie 3.4.1

**Baza do dalszej pracy** obejmuje `index.html` oraz `Drabinka_Master_QA_v3.4.1.zip`. SHA-256 HTML to `7c140481d3ac8fab7f8971b814e8a2d4fd36e6eb2513b36019b8d3d0309ed3b0`. Pełne techniczne QA etapu 0 znajduje się w `Drabinka_Master_QA_v3.2.83_B6.zip`.

Wersja 3.4.1 nadaje nagłówkom planszy, szynom i panelowi etykiet wspólne tło. W ciemnym motywie korzystają z tego samego granatu co górny pasek i stopka. W jasnym motywie elementy planszy mają chłodny jasnoszary odpowiednik, a górny pasek i stopka tworzą granatową ramę. Przeszły celowane próby pikselowe w Chrome i testy natywne. Pełna brama QA pozostaje do uruchomienia. Szczegóły są w `QA_REPORT.md`.

## 1. Stan przedsięwzięcia

Cel: jedna architektura interfejsu, stylów, parametrów i interakcji dla lokalnej aplikacji HTML/CSS/JS organizującej fabułę. GRAF i SIATKA pozostają różnymi modelami chronologii. Współdzielić rzeczywiście równoważne mechanizmy; nie zmieniać solverów, danych, historii ani bezpieczeństwa zapisu dla pozornej redukcji.

Etapy 0–7 (łącznie 8):

| Etap | Zakres | Stan |
|---|---|---|
| 0 | Wspólne fundamenty, wartości, geometria, CSS/JS/SVG | Regresja techniczna B6 zaliczona w 3.2.83 |
| 1 | System stylistyczny planszy | Zakończony w 3.2.85 |
| 2 | Rozdziały i szyna | Zakończony po weryfikacji w 3.2.89 |
| 3 | Panele, wątki i kafelki | Zakończony w 3.2.89 |
| 4 | Kamera i animacje | Zakończony w 3.2.90 |
| 5 | Przeciąganie i interakcje | Zakończony w 3.2.92 |
| 6 | Minimapa i nawigacja | Zakończony w 3.2.93 |
| 7 | Usuwanie pozostałości | Zakończony w 3.2.94 |

Część techniczna B6 ma wynik 13/13 na Ubuntu. Użytkownik ocenia wygląd w aplikacji i zgłasza konkretne uwagi. Zrzuty zachowywać do istniejących porównań automatycznych lub udokumentowania konkretnej regresji.

## 2. Wiążące ustalenia użytkownika

- Neutralne granice rozdziałów i przerw: 1 px tylko na początku sekcji, wspólny kolor ramy; opis, plansza i podsumowanie wyrównane. Krawędzie szyn i paneli 2 px, bez nawarstwiania obrysów. Przewody relacji zachowują funkcjonalną geometrię (kierunkowe 4→1 px, równoczesność 2 px). Obowiązkowy test pikselowy `--section-divider-pixels` w `test:board`.

- Priorytet: wdrażanie i zastępowanie zdublowanych implementacji, nie gromadzenie raportów, nie przenoszenie literału do osobnej zmiennej. Kod i dokumentacja mają się upraszczać. Pracować całymi mechanizmami; nie powtarzać audytu, nie nawarstwiać CSS, nie usuwać uzasadnionych niezależnych parametrów dla licznika. Utrzymywać jedną aktualną dokumentację; historyczne dowody w poprzednim archiwum. Bez zbędnego redesignu.
- Bazowa paleta 11 kolorów, stałe intensywności 0/20/40/60/80/100%, ciągłe suwaki i dane użytkownika odrębne. Wymiary bazowe całkowite px, ułamki z rzeczywistych obliczeń; CSS/JS/SVG mają wspólne źródło. Typografia 10/12/14/20, wagi 400/600/700, interlinie 1.2/1.4/1.6, odstępy 2/4/8/16/32, narożniki 6/12, dwa cienie. Szczegóły F01–F20 w DESIGN_TOKENS.md. Nie wymuszać wspólnej matematyki odmiennych solverów.
- Animacje reorganizacji bez skoków; po dodaniu/upuszczeniu/edycji utrzymać element docelowy na ekranie, przesuwa się otoczenie. Zachować reduced-motion. Plusy szyny luźne, bez niepotrzebnych obrysów; podgląd wstawienia pełnoszeroki ciemny pas, także przez szynę, bez dodatkowego plusa ani tekstu. Obie krawędzie szyny ciągłe. Separator po prawej to fizyczna lewa krawędź panelu PODSUMOWANIE, nie osobno malowana linia.
- Kolor podsumowania i opisu musi należeć do danego rozdziału/przerwy. W GRAFIE panele mają tę samą wysokość i położenie co pas sekcji, jak SIATKA; nie pojedynczy inspektor na pełny viewport. Rozdziały mają własne pola opisu; zachować edycję i dotychczasowe funkcje. Nie wprowadzać do GRAFU nowych danych opisu przerw bez decyzji.
- Migracja: złote strefy, obramowania i połączenia, kafelki nad nakładką (faktyczna widoczność pikseli). Bez napisów „Nieosadzone” i „równoległe” wewnątrz kafelków; stan wynika z koloru, licznik nieosadzonych na pasku migracji pozostaje. Zachować model migracji.
- Neutralne przyciski z otoczką: wzorzec 3.0.0 odtworzony z archiwalnych pikseli. Ciemny granat tła #2E4158, obrys #5C6C7F, hover #35485F; na jasnych powierzchniach jasny odpowiednik #F3F3F3 i obrys #42566E. Ciemny toolbar w obu motywach ma granatowe przyciski. Wyjątki: aktywny wybór, ostrzeżenia, błędy, dane i płaskie akcje. Nie rozjaśniać bielą dla samego kontrastu.
- Dwa niezależne paski stopki: pomarańczowy pending/dirty/demo, czerwony error, zielony clean; kontrast min. 4,5:1. Obowiązkowe testy niezależnych wzorców RGB i rzeczywistych pikseli. Każdy zgłoszony błąd wizualny zabezpieczyć trwałym testem regresji zdolnym odrzucić wersję wadliwą; nie mylić CSSOM/DOM z widocznością. Nie usuwać starych testów krytycznych.
- Polskie UI i komunikacja. Bez generowanych U+00B7 i U+2014 w interfejsie, zbędnych instrukcji i napisów. Zachować motywy, dane, bezpieczeństwo zapisu, format i kompatybilność. Przed zmianą pliku użytkownik powinien mieć sprawdzony eksport JSON; storage file:// może być odrębny.
- **Na końcu każdej odpowiedzi projektowej przekazać trzy aktualne pliki: HTML, ZIP QA, aktualne przekazanie (ten dokument).** W czacie tylko krótki stan etapu i bram spośród całego planu, faktycznie wykonana zmiana i istotne ograniczenia, trzy linki. Bez rozbudowanych raportów, tabel testów, zbędnych wiadomości i pytań o decyzje, które można podjąć samodzielnie. Ten dokument i PROJECT_RULES.md utrwalają tę zasadę dla losowego kolejnego agenta. Aktualizować przekazanie w miejscu; w ZIP umieścić identyczną kopię.

## 3. Co już wdrożono

- B1 zakończony w 3.2.49: wszystkie historyczne rekordy r37 i aktualne kontrakty rozstrzygnięte. 11 baz kolorów (z 33), 0 ogólnych scale-length (z 145), trzy progi responsywności, wspólne skale i role. Nie oznacza to wykonania B2–B6. Archiwum po oczyszczeniu 3.2.50 zmalało z ok. 108 MB do ok. 0,9 MB. Nie odtwarzać zbędnego rejestru.
- 3.2.42–3.2.49: konsolidacja pomiaru/rysowania PDF, typografii, kolorów, intensywności, geometrii, warstw, ikon, analityki, ustawień, minimap, pozycjonowania, animacji i indeksów stref. Wiele wcześniejszych zmiennych i aliasów usunięto. B1 formalnie zamknięty, nie mylić rozstrzygnięć z pełnym wdrożeniem.
- 3.2.50–3.2.52: usunięcie duplikatów kaskady i materiałów jednorazowych; wspólne pętle animacji przewodów, interpolacja, izolacja kopii wizualnych i ich sprzątanie; wspólna powłoka i nawigacja minimapy, centrowanie przy CSS zoom, podświetlenie i czyszczenie celu. Różne algorytmy sąsiedztwa pozostają.
- 3.2.53–3.2.62: poprawki faktycznych regresji: fizyczne krawędzie i separator, złota migracja pod kafelkami, tło podsumowania zgodne ze strefą, przyciski według wzorca 3.0.0, statusy stopki i obowiązkowe testy pikselowe. Wspólna agregacja podsumowań i PDF, odczyt bez modyfikacji modelu. Wspólne przeliczenie współrzędnych viewport/CSS px dla kamery i szyn; usunięte dwa napisy migracji; ciągłość obu krawędzi szyny przy zaznaczeniu.
- 3.2.63: zastąpiono pojedynczy inspektor GRAFU panelami dla każdego pasa. Panele lewe/prawe mierzą ten sam pas i przewijają się z planszą; wspólne minimum pola opisu, stare zależności wysokości viewportu usunięte. Zaznaczenie na szynie nie przełącza treści wszystkich paneli. Wspólne zliczanie podsumowań, indeks wydarzeń raz na przeliczenie; zachowanie tożsamości elementów przy reflow. Świadomie zwiększono minimum rozdziału GRAFU zgodnie z wysokością nagłówka i pola opisu; puste przerwy bez treści, nie dodano pól danych. Pozostałe różnice nagłówków i interakcji jeszcze otwarte. Zmiana dotyczy prezentacji, nie solvera, formatu zapisu ani danych.

- 3.2.64: wspólna granica sekcji 1 px, ramy paneli/szyn 2 px. Usunięto sprzeczne obramowania i niewidoczną nakładkę geometryczną GRAFU. Opis, plansza i podsumowanie mają wyrównane linie; panele animują się z pasem przy reflow. Przewody relacji, solvery, dane i zapis bez zmian. Obramowanie aktywnego celu upuszczenia jest odrębnym stanem.

- 3.2.65: wspólny `resolveDropTarget` dla podglądu, przewijania, drop i dragend; `gridEventDrop` zwraca cel modelu i element prezentacji, odczyt bez zakładania pustej komórki. `clearDropFeedback` i `dragEdgeResetAfterEnd` centralizują sprzątanie. GRAF przelicza hit-test na lokalne CSS px także przy zoom. Zachowano osobne funkcje ruchu i walidacji modeli. Regresja wykazała dodatkowy błąd animacji: drugi layout zapisywał do paneli chwilowy DOMRect pasa. Panele otrzymują docelowe top/height; przed nową animacją chrome kończone są poprzednie efekty. Nie zmieniono kolorów, solverów ani formatu zapisu.

- 3.2.66: Wspólny start gestu natywnego i pointer, jeden generator kopii wizualnej nagłówka i kafelka/rozdziału. Podgląd wątku poziomej SIATKI kopiuje rzeczywiście przeciągany widoczny nagłówek zamiast pierwszego (ukrytego) elementu. Odstęp kolumn dla celu i prowadnicy uwzględnia CSS zoom. Rozszerzono obowiązkową regresję o etykiety, zmianę kolejności wątków w trzech układach i rozdziałów SIATKI; sprawdzane są dane, sprzątanie, Escape i rozmiar kopii nagłówka.

- 3.2.67: Wspólny resolver `graphInsertionSlot` oblicza uporządkowanych kandydatów wstawienia dla dodawania, podglądu sekwencji i rzeczywistego upuszczenia. Podczas gestu pomija cały zapamiętany zbiór przenoszonych wydarzeń, a nie tylko sekwencję chwyconego kafelka. Podgląd i wykonanie korzystają z zapamiętanej sekwencji. Solvery, dane, format zapisu i CSS bez zmian.

- 3.2.68: Wspólne `graphMoveOrders` zastępuje trzy obliczenia kolejności: próbę konfliktu, ruch pojedynczego wydarzenia i ruch sekwencji. Przenoszenie grupy między strefami kotwiczy kamerę na faktycznie chwyconym kafelku, również po zatwierdzeniu konfliktu. Oddzielne transakcje, walidacja i solvery pozostają. CSS i format zapisu bez zmian.

- 3.2.69: Wspólny `trackHeadingMarkup` zastępuje cztery generatory nagłówków wątków: pełny (w tym pusty wątek), lokalny GRAFU, kompaktowy i poziomy SIATKI. `chapterDescriptionMarkup` zastępuje trzy generatory pól opisu (projekt GRAFU, rozdział GRAFU, sekcja SIATKI). Zachowano klasy, kod wątku, dane, etykiety dostępności i osobne powiązania edycji. Kafelki już korzystają z jednego `tileMarkup`; nie tworzono drugiego komponentu. CSS, solvery i format zapisu bez zmian.

- 3.2.70: Wspólny `dmRailActionMarkup` zastępuje cztery generatory plusów szyny: granicę GRAFU, wybór grupy GRAFU, przerwę między rzędami SIATKI i menu pustej przerwy SIATKI. Klasa `dm-rail-action` jest wspólnym kontraktem ikony i koloru; geometria, dostępność, akcje i odrębne modele pozostają. `dmPatchKeyedChildren` zastępuje dwa mechanizmy aktualizacji węzłów GRAFU (pasy/nagłówki i przyciski graniczne), zachowuje tożsamość węzłów, fokus i niezarządzane nakładki.

- 3.2.71: Wspólny `dmShowInsertionPreview` / `dmHideInsertionPreview` oraz `.dm-insertion-preview` zastępują odrębne renderowanie pustego pasa wstawiania GRAFU i SIATKI. Jeden delegowany cykl pointer/focus i czyszczenie po Escape, renderze, rozpoczęciu gestu, przewijaniu lub utracie fokusu okna. Wspólne tło i przerywane krawędzie 1 px według zaakceptowanej SIATKI, pas pełnej szerokości także nad szyną. Odrębne wyznaczanie granicy, podgląd grupy i błędu GRAFU pozostają. Bez zmian solverów i formatu danych.

- 3.2.72: Wspólny `panelSize` / `setPanelSizeState` zastępuje niezależne obliczenia szerokości i wysokości paneli oraz rozgałęzienia zwijania i przeciągania. Zachowano odrębne granice wynikające z osi i rozmiaru viewportu, poprzedni pełny rozmiar i dotychczasowe klucze preferencji. `aria-expanded` nagłówków jest aktualizowane również w trakcie gestu. Wspólne `mountContextMenu` i `clearMenu` obsługują menu planszy i notatek. Escape zamyka najpierw otwarte menu, bez utraty zaznaczenia ani zamykania panelu nadrzędnego. CSS, solvery i format zapisu bez zmian.

- 3.2.73: Wspólny `dmToggleSelectedId` zastępuje dwa algorytmy Ctrl/Meta+klik, a `pick` obsługuje także odznaczanie. `navigatorSelectRoot` ustala centrum minimapy według ostatniego pozostającego w wyborze kafelka, unieważnia oczekujący skok i czyści poprzedni cel. Wyszukiwarka uruchamia ten sam cykl wyboru. Po odznaczeniu ostatniego kafelka minimapa zachowuje ostatni punkt odniesienia; przy wybieraniu pary do relacji GRAFU nie zmienia centrum. `dmReadCell` zastępuje zapisujący odczyt komórki w wyszukiwaniu, lokalizacji wydarzenia i minimapie; odczyt nie dopisuje pustych komórek. Odrębne kolekcje, ograniczenia i reguły relacji GRAFU, CSS, solvery oraz format zapisu pozostają.

- 3.2.74: Wspólne `navigatorRevealLocation`, `navigatorMoveCamera` i `navigatorScrollTo` zastępują odrębne ścieżki wyszukiwarki i minimapy. Odsłonięcie celu usuwa filtr ukrywający wątek, a w SIATCE rozwija i zapamiętuje zwinięty rozdział. Kamera GRAFU czeka na zakończenie layoutu i przywracanie poprzedniego scrolla; kolejny wybór/skok, render lub zmiana projektu unieważnia oczekujące przesunięcie. Zachowano dotychczasowe kotwice: wyszukiwarka ustawia początek kafelka na 34% wysokości i 40% szerokości widoku, minimapa centruje kafelek i nie zmienia wyboru. Natychmiastowe przewijanie synchronizuje szynę z planszą, minimapa zachowuje płynne przewijanie przy zwykłym ruchu. Render służący wyłącznie odsłonięciu/nawigacji jest natychmiastowy, aby nie mierzyć przejściowej geometrii; animacje operacji strukturalnych i ich polityka kotwiczenia niezmienione. Bez zmian CSS, solverów, formatu danych i reguł relacji.

- 3.2.75: Wspólna reguła geometrii nagłówków ustawień, analityki i notatnika/encyklopedii zastępuje wcześniejsze rozbieżne definicje paddingu, odstępów, wysokości i flex. Usunięto nadpisywane reguły rozmiarów i układu ikon notatnika oraz zdublowane przełączanie ikon rozwinięcia/przywrócenia; zachowano wspólną geometrię przycisków, pierwotną specyficzność selektora, odrębne wyrównanie i obramowania nagłówków. 95 mniej deklaracji CSS (7262 → 7167). Bez zmian JS poza wersją, solverów, danych i zapisu.

- 3.2.76: Wspólny kontrakt powierzchni sekcji i podsekcji zastępuje odrębne definicje ustawień, analityki, celów i postępu, notatnika oraz encyklopedii. Usunięto wcześniejsze nadpisywane ramy, tła, paddingi i zdublowane reguły edytorów tabel. Zachowano lokalne wcięcia, odmienny odstęp bloków celów w ciemnym motywie oraz kolor niewidocznej krawędzi nagłówka. Usunięto nieużywany selektor dm-a-inspect. 64 mniej deklaracji CSS (7167 → 7103). Bez zmian JS poza wersją, solverów, danych i zapisu.

- 3.2.77: Wspólny `graphDropIsSequence` rozróżnia czystą sekwencję od grupy mieszanej w rozpoczęciu gestu, podglądzie i wykonaniu. Dla grupy mieszanej oznacza wszystkie wydarzenia, także automatycznie dołączonych członków sekwencji, bez prowadnicy wstawiania i bez mylącej kopii samej sekwencji (natywny obraz przeciąganego kafelka pozostaje). Przeniesienie między strefami nie jest wstawianiem do wątku: kontrola wnętrza innej sekwencji dotyczy rzeczywistej zmiany kolejności, nie przypisania rozdziału. Ruch grupy w tej samej strefie nadal odrzucony. CSS, solver, dane i format zapisu bez zmian. Numer PATCH zgodnie z regułami.

- 3.2.78: F09, `mountContextMenu` wybiera kontekst powiększonego notatnika dla menu notatek. Lokalna ranga 4 ponad panelem rangi 3; zwykłe menu zachowuje globalną rolę. Usunięto zasłanianie menu przez modal, bez globalnego podnoszenia z-index. W obu motywach przycisk realnie odbiera kliknięcie, a Escape zamyka menu. Bez zmian solverów, danych i zapisu. Numer PATCH zgodnie z regułami.

- 3.2.79: F09/F11/F20, wspólne przeliczenie ekranowych prostokątów na lokalne CSS px w animacjach GRAFU, także wymiary paneli, położenie zanikającego SVG, interpolacja przewodów i wybór ścieżek w viewport. `graphCaptureReflow` przechowuje wysokość layoutu do porównania, nie skalowaną wysokość ekranową. Kopia SVG korzysta z `dmMakeVisualOnly`, usuwa klucze ścieżek i ma własne oznaczenie `graph-wires-ghost`; aktywny SVG jest jawnie wybrany. Bez zmian CSS, solverów, danych i zapisu. Numer PATCH z uwagi na poprawkę kodu.

- 3.2.80: T05/T06/F16, jeden kontekstowy most CSS–JS. Opcjonalny element i odrębne snapshoty z przywracaniem poprzedniego kontekstu; minimapa czyta geometrię diagramu z canvasu, okna i uchwytu z panelu. Poprzedni kod przy lokalnych wartościach powodował kolizje i wychodzenie kafelków poza diagram. Uzupełniono statyczną kontrolę brakujących tokenów przy dodatkowym argumencie. CSS, solver, dane i format zapisu bez zmian. Numer PATCH ze względu na zmianę kodu.

- 3.2.81: T05/T06/F17, render statyczny przewodów i obie ścieżki animacji korzystają z kontekstu aktywnego SVG, dziedzicząc lokalne role planszy. Gałąź widocznych przewodów odczytuje plany i geometrię w jednym snapshotcie; pełna animacja używa wspólnej synchronizacji ścieżek. Usunięto rozbieżność geometrii przy lokalnym nadpisaniu. Bez zmian CSS, solverów, danych i zapisu.

- 3.2.82: F09, pasywne komunikaty tekstowe nie przechwytują kliknięć. Zachowano malowanie, rolę dostępności, pozycjonowanie i czas życia. Obowiązkowy `--floating-layer-hits` sprawdza realne nakładanie menu/dymku/powiadomienia na minimapę w obu modelach i motywach. 3.2.81 odrzucona na zasłoniętym przycisku. Solvery, dane i format zapisu bez zmian. Numer PATCH ze względu na zmianę CSS.

- 3.2.83. T05/T06/F14/F20. Lokalny GRAF mierzy wysokości po ustawieniu faktycznych szerokości, a kompaktowe kolumny korzystają ze wspólnego odstępu nagłówków i planszy. Trafienie w kolumnę korzysta z wyrenderowanej geometrii. Próg granicy rozdziału, próg gestu i bezpieczna strefa wskaźnika mają kontekstowe źródła. Powstał `yarn.lock`, test AST i próby Chromium dla kontekstowej geometrii, natywnego dialogu i dużego GRAFU. Numer PATCH odpowiada poprawkom geometrii i QA.

## 4. Weryfikacja i odbiór

3.2.85 domyka etap 1. GRAF i SIATKA współdzielą tła sekcji, separator podsumowania, styl i minimum wysokości pola OPIS, wzór prowadnicy oraz warstwę szyny. Przewody GRAFU korzystają z jednej roli warstwy dla aktywnego SVG i kopii animowanej. Pełny przebieg na Ubuntu zaliczył 13/13 faz. Wyniki są w pakiecie 3.2.85.

3.2.87 łączy wspólny pas wstawiania z jednym generatorem komórek szyny oraz jednym stylem plusów. 3.2.88 dodaje wspólną powierzchnię sekcji i zachowuje jej tło oraz pojedynczą linię początku w zwiniętych bocznych kolumnach GRAFU. Etap 2 domyka weryfikacja ramek, akcji szyny, podglądu i pikseli granic w 3.2.89.

3.2.89 wprowadza wspólne panele i podsumowania, jeden generator prowadnic oraz jeden element oznaczenia w kafelku. Pełny przebieg na Ubuntu zaliczył 13/13 faz, udokumentowanych w pakiecie 3.2.89.

3.2.90 przenosi stan widoku obu plansz i obsługę kotwic do jednego kontrolera. Powiększany edytor w SIATCE i dodawany rozdział GRAFU utrzymują wskazaną pozycję. Wspólna rejestracja i zastępowanie animacji korzystają z faktycznie wyświetlanych prostokątów. Pełny przebieg na Ubuntu zaliczył 13/13 faz. Wyniki są w `QA_REPORT.md`.

3.2.91 realizuje pozycje 73–77. W 3.2.92 oba widoki współdzielą domknięcie gestu, podgląd i przewijanie przy krawędzi oraz kółkiem. Zaznaczanie, schowek, klawiatura i fokus korzystają ze wspólnych mechanizmów. W SIATCE kafelek trafia we wskazaną przerwę między wierszami. W GRAFIE wklejenie przy zaznaczonej sekwencji dodaje kopię za jej ostatnim kafelkiem. Wyniki są w `QA_REPORT.md`.

3.2.93 współdzieli komponent minimapy, obsługę odsłaniania z wyników i miniatur oraz wyróżnienie celu. Minimapę można otworzyć przy zaznaczonym kafelku. Główny punkt jest dostępny również przy filtrze, a przejście z miniatury zachowuje fokus. Nowe zaznaczenie przerywa poprzedni dojazd. Wyniki są w `QA_REPORT.md`.

## 5. Etap 7

W 3.2.94 usunięto osiem nieczytanych powiązań fabryk oraz sześć ich nieużywanych elementów interfejsu. Kamera korzysta z kotwic bez dodatkowego licznika rewizji, a render uruchamia synchronizację minimapy w jednym miejscu.

Wspólna reguła nadaje obrysom kolor w dwóch wariantach obsługi względnego HSL. Usunięto powtórzone deklaracje stopki i listy notatek. Porównanie z 3.2.93 przebiegło w GRAFIE oraz w pionowej i poziomej SIATCE, w obu motywach i po obu stronach progów szerokości. Wyniki są w `QA_REPORT.md`.

## 6. Porządki w 3.2.95

Z produkcyjnego HTML usunięto trzy procedury używane tylko przez testy migracji, nieosiągalną gałąź podglądu i style nieistniejących kontrolek. HTML zajmuje 1 343 088 bajtów, o 3 629 mniej niż 3.2.94. Usunięto także tymczasowy katalog mutacji, duplikaty wzorców i rozpakowane kopie przechowywane w ZIP-ach wydań.

## 7. Praca z wydaniem

Edytować `src/`. Wersja HTML wynika z manifestu i budowania przez `node scripts/build.mjs`. Polecenia i wymagania środowiska w `README.md`. Pełne QA uruchamia `yarn test`. Celowane nowe polecenia to `yarn test:token-ast`, `python scripts/browser-contracts.py --contextual-board` i `python scripts/browser-contracts.py --stage0-runtime`. Do próby synchronizacji między kartami używać pełnego Chromium z pakietu Playwright.

Przed następną zmianą przeczytać `PROJECT_RULES.md`, `PLAN_NORMALIZACJI.md`, `DESIGN_TOKENS.md`, `QA_REPORT.md`, `TEST_DESIGN.md` i `README.md`. Zaktualizować dokumenty w miejscu oraz zweryfikować zgodność HTML, źródeł i ZIP. Trzy pliki wydania to samodzielny HTML, ZIP QA i identyczna kopia tego przekazania.
