# Projekt testów 3.2.94

3.2.94. Porównanie z wydaniem 3.2.93 obejmuje style obliczone stopki, modala notatek, kafelków, wątków i etykiet. Próby objęły oba motywy, trzy układy planszy, szerokości wokół 480, 620 i 1080 px oraz kombinacje obsługi dwóch warunków względnego HSL wymuszone w kopiach do porównania.

3.2.93. `--navigator-stage6` sprawdza dostępność głównej miniatury po ukryciu wątku, odsłonięcie z fokusem klawiatury, zmianę oznaczenia bieżącego elementu, wyszukiwanie przez Enter i przerwanie natywnego płynnego przewijania. Próby działają w GRAFIE oraz w pionowej i poziomej SIATCE. `--navigation-contract` oraz `--smooth` mierzą geometrię docelową w dwóch skalach CSS.

3.2.92. `--board-interactions` sprawdza menu klawiaturowe, powrót fokusu, Escape w edycji, grupowe usunięcie cofane jedną operacją, kopię i wycięcie z wklejeniem, kółko w obu osiach w trakcie gestu oraz upuszczenie na rzeczywistą granicę wierszy SIATKI. GRAF weryfikuje zachowanie danych i relacji przy wklejeniu za sekwencją.

3.2.90. `--board-camera` mierzy odchylenie ekranu po kliknięciu plusa rozdziału w GRAFIE, po otwarciu edytora w SIATCE i w dwóch kolejnych zmianach wysokości. Próby obejmują zoom 80/100/125%, zastąpienie aktywnego ruchu otoczenia i zachowanie górnej krawędzi w trybie ograniczonego ruchu.

3.2.89. `--shared-components` dodatkowo potwierdza jedno oznaczenie na kafelek, poprawną kolejność wydarzeń w wątku C, ukrywanie oznaczeń i zgodność koloru oceny na kafelku i oznaczeniu. `--summary-surface` porównuje odmianę licznika oraz pusty komunikat z zawartością rozdziału lub przerwy w modelu.

3.2.88. `--section-divider-pixels` mierzy piksele linii początku i paletę rozdziału albo przerwy w kolumnach OPIS, planszy i PODSUMOWANIA. Próba obejmuje oba motywy, zwinięte panele boczne w GRAFIE i zwinięty rozdział w SIATCE. Zwijanie odbywa się przez rzeczywiste kontrolki.

3.2.87. Test ramy sprawdza kolejność wspólnych komórek szyny od nagłówka do stopki, zgodne współrzędne i obie krawędzie. Próba `--insertion-preview` mierzy także piksele plusa nad pasem i sprawdza hit-test. `--shared-rail-actions` sprawdza aktywację z klawiatury, zachowanie fokusu po przeliczeniu szyny GRAFU i kliknięcie dzielące rozdział w SIATCE.

3.2.86. `--insertion-preview` sprawdza jeden element pasa na sekcję, jego ponowne użycie po hoverze i fokusie, ukrycie i usunięcie geometrii po zakończeniu interakcji. Próbki pikseli potwierdzają ciągłość przez szynę, a hit-test sprawdza dostępność plusa. Przypadki obejmują GRAF, rozdział i zwiniętą przerwę w SIATCE oraz oba motywy.

3.2.85, F06/F09/F14. `--board-design-tokens` w `test:board` porównuje reguły CSS pola OPIS, prowadnic i zwykłej warstwy szyny w GRAFIE oraz pionowej SIATCE w dwóch motywach. Sprawdza lokalną propagację koloru, grubości i skoku prowadnicy, tła i stanu fokusu pola, odstępu, promienia, minimum wysokości i warstwy szyny oraz powrót do wartości domyślnych. Malowane granice sprawdzają istniejące próby ramek i separatorów.

3.2.83, T05/T06/F14/F20. `--contextual-board` sprawdza cztery konfiguracje lokalnego GRAFU (dwa motywy × zoom 100% i 125%), pozycje i szerokości 153 kafelków, ułożenie w pasie i trafienie w kolumnę oraz próg granicy rozdziału. Lokalne wartości zmieniają szerokość kolumny z 187 na 143 px, wcięcie z 2 na 7 px i próg granicy z 10 na 24 px. Test sprawdza powrót do wartości wyjściowych. 3.2.82 musi zostać odrzucona na geometrii lokalnej. Próby uzupełniające mierzą zgodność nagłówków i komórek w kompaktowym GRAFIE i SIATCE oraz rzeczywisty gest myszy poniżej i powyżej lokalnego progu 30 px, zakończony Escape.

3.2.83, F09/T08. `--stage0-runtime` sprawdza rzeczywiste kliknięcie przycisku w natywnym oknie analityki ponad nakładającą się minimapą, fokus i jego powrót w dwóch modelach i dwóch motywach. Pomiar reflow na 553 kafelkach obejmuje trzy próbki w pełnych i lokalnych kolumnach. Czas obejmuje produkcyjne przeliczenie i odczyt geometrii. To pomiar na FENIKSIE rozszerzonym syntetycznie, bez symulacji ciężkiej edycji czy obciążenia innych urządzeń.

3.2.83, T07. `test:token-ast` potwierdza zgodność złożonego skryptu i CSS. Negatywna próba wykrywa brak roli w drugiej gałęzi warunku, odczyt czasu jako długości przez alias, cykl lokalnych deklaracji, `197 + 'px'` i bezpośredni czas WAAPI. Próba pozytywna zachowuje wcześniejszą deklarację `!important` zgodnie z kaskadą.

3.2.83, T08. E2E w pełnym Chromium weryfikuje synchronizację nieaktywnej karty i zapis samodzielnej aplikacji przez `file://`. Test pliku porównuje sumę kontrolną zapisu przed i po ponownym otwarciu tego samego adresu. Stryker uruchamia testy zależne od integralności HTML bez przepisywania szablonów. Zakres mutowanych adapterów i próg wyniku pozostają te same. Zestaw obejmuje istniejące testy migracji i rewizji oraz nowe przypadki oczyszczania HTML, obrazów i eksportu tekstu notatek.

3.2.82/F09: `--floating-layer-hits` w `test:board`: 12 prób GRAF/SIATKA pionowa × dark/light × 3 nakładki. Kontrolowane położenie istniejącej minimapy wymusza pokrycie środka przycisku zamykania przez menu, dymek wywołany hover i komunikat tekstowy z rolą alert. Sprawdzić hit-test menu nad minimapą, Escape, przepuszczanie wskaźnika przez dymek, rzeczywiste kliknięcie zamykające minimapę spod powiadomienia i pozostanie komunikatu aż do jego zwykłego zniknięcia. 3.2.81 musi FAIL na przechwyceniu wskaźnika przez `.toast` (`--floating-layer-hits --floating-layer-hits-html ścieżka`). To test hit-testu, nie odrębna próba pikselowa ani czytnika ekranu.

3.2.81/T05–T06/F17: `--contextual-wires` w `test:board`: 10 prób (oba motywy). Statyczne ścieżki lokalne i krzywe: dziedziczenie ról planszy 6→2 px, nadpisanie aktywnego SVG 8→3 px, powrót 4→1 px; przesunięcie źródła odpowiednio 5/7/3 px. Niezależny pomiar współrzędnych `d`, szerokości i niezmienności korzenia. Dwie ścieżki animacji (widoczne i pełne) sprawdzają wymiary, początkową, pośrednią i końcową pozycję przy lokalnych wartościach SVG; kontrolowane przesunięcie węzłów o 24 px. Dane bez zmian. 3.2.80 musi FAIL na lokalnej geometrii: `--contextual-wires --contextual-wires-html ścieżka`. To próba geometrii kierunkowej, nie pełny test wszystkich ról planszy, pikseli lub wydajności.

3.2.80/T05–T06/F16: `--contextual-tokens` w `test:board`: 12 prób lokalnych wartości canvasu i panelu (GRAF, SIATKA pionowa/pozioma, dark/light, zmiana i powrót). Niezależne wzorce rozmiarów 48×26 i 24×12 px, kroków, obszaru diagramu i okna 250×146 / 190×108 px; brak nachodzenia, wyjścia poza diagram i zmiany globalnych wartości/modelu. Dodatkowy rzeczywisty gest: strefa lokalna 20 px, wskaźnik 15 px od krawędzi, minimum 210 px, błąd przeciwległej krawędzi < 1 px, sprzątanie. Sonda produkcyjnych funkcji: konteksty dokumentu i dwóch elementów z zoom .8/1.25, calc/var, liczby/czas/tekst, jawny odczyt korzenia, zagnieżdżenie tego samego/innego elementu, wyjątek, świeży odczyt i odrzucenie procentu. 3.2.79 musi FAIL na rzeczywistym układzie `--contextual-tokens --contextual-tokens-html ścieżka` (2 kolizje i 2 wyjścia poza diagram). Testy lokalnych ról to kontrolowane nadpisania testowe, nie nowa funkcja preferencji. Nie zastępują weryfikacji innych kontekstów planszy.

3.2.79/F09/F11/F20: `--structural-motion-zoom` obowiązkowe w `test:board`. Na rzeczywistym DOM, SVG i WAAPI z kontrolowaną zmianą położenia węzła/pasa: 6 prób animacji strukturalnej z kopią przewodów i 6 prób mechanizmu reflow edycji (80/100/125%, oba motywy, sprawdzony faktyczny zoom), 3 próby zoptymalizowanej gałęzi widocznych przewodów z niezależnym przeliczeniem zakresu viewportu w pikselach ekranowych, anulowanie kopii i reduced-motion. Początek/koniec węzła i pasa ≤ 0,6 px ekranowego, współrzędne ścieżek ≤ 0,05 CSS px i brak kluczy modelu w kopii. Przy reflow i w gałęzi widocznych przewodów wymagane zgodne końcowe `d`. Od 3.2.80 zakończenie zanikania sprawdzać przez rzeczywiste `Animation.finished` z ograniczeniem 2 s i następną klatkę, nie stałe 540 ms; nadal wymagane usunięcie kopii, zgodna geometria i odrzucenie 3.2.78. Test używa produkcyjnych funkcji i kontrolowanego DOM, nie pełnego gestu edycji przy każdej skali; osobna rodzina `--graph-side-geometry` sprawdza realną edycję i reflow. 3.2.78 musi FAIL na początku animacji: `--structural-motion-zoom --structural-motion-zoom-html ścieżka`.

3.2.78/F09–F12: `--layer-motion-icons` obowiązkowe w `test:board`. Na rzeczywistym UI w obu motywach: menu notatnika bocznego i modalnego, środek przycisku trafia w rzeczywisty przycisk (`elementFromPoint`), Escape zachowuje panel, kliknięcie Edytuj aktywuje edytor. Kliknięcie widocznego tła modala poza panelem zamyka notatki. Odczyt rzeczywistej animacji transformacji 260 ms ease-out (różny początek i środek) oraz brak animacji przy reduced-motion. Ikony nagłówka 18×18, viewBox 24×24, kreska 2; dwa rzeczywiste cienie CSSOM (0/1/4 px, 20%; 0/8/24 px, 40%). Próba negatywna `--layer-motion-icons --layer-motion-icons-html ścieżka-do-3.2.77.html` musi odrzucić menu modalne na hit-test, a nie dowolnej awarii. Nie zastępuje testu rasteryzacji, czytnika ekranu ani pełnego hit-testu wszystkich warstw.

QA-2: `test:mutation:smoke` w pełnym pipeline. Regeneruje adaptery z bieżącego HTML, trafia w rzeczywisty warunek walidacji schematu migracji i w operację odtworzenia delty historii. Każda mutacja wymaga zaliczonej próby bazowej i niezaliczonej konkretnej próby docelowej (nie dowolnego błędu procesu). Brak mutacji albo brak dopasowania testu oznacza FAIL. Sześć mutacji nie zastępuje pełnego Strykera.

3.2.77: `--graph-mixed-groups` i `--navigation-contract --smooth` w obowiązkowym `test:board`. Pierwszy obejmuje rzeczywiste natywne przeciąganie pełnej grupy mieszanej, brak prowadnicy, sprzątanie, niezmienność przy Escape i tej samej strefie oraz atomowy ruch do przerwy i do rozdziału przy wskazaniu wnętrza innej sekwencji. 3.2.76 odrzucona na błędnej prowadnicy. Drugi bada aktualny węzeł scrolla po odsłonięciu celu, różne próbki ruchu i stabilne zakończenie, niezależną geometrię kotwicy, zachowanie danych i wyboru przy skoku. GRAF i oba układy SIATKI, zoom 1/1,25, 6 rzeczywistych płynnych skoków. Zachować również dotychczasowe próby reduced-motion.

3.2.76: `--shared-surfaces` w `test:board`: 36 prób rzeczywistych sekcji i podsekcji, dwóch motywów, szerokości 1440/390 px i fokusu pola celów. Niezależne wzorce RGB i wymiary oraz próbki pikseli tła i krawędzi. Opcjonalne porównanie poprzedniego arkusza w tym samym DOM: identyczna geometria i badane style, dopuszczalne różnice rasteryzacji maks. 8/255 na kanał i 0,2% pikseli w próbie. Negatywna nakładka inset zmieniająca widoczne tło musi FAIL również bez poprzedniego HTML.

3.2.75: `--shared-headers` w `test:board`: rzeczywiste nagłówki ustawień, analityki, notatek i wiki w obu trybach, trzy szerokości, dwa motywy. Niezależne oczekiwania wymiarów i widoczności ikon; opcjonalny arkusz poprzedniego HTML porównuje 27 właściwości, prostokąty oraz piksele w tym samym DOM. Mutacja odstępu 7→8 px musi FAIL.

3.2.74: `--navigation-contract` w obowiązkowym `test:board`: 12 prób rzeczywistej geometrii dwóch narzędzi, trzy układy, CSS zoom 1/1,25, odsłanianie ukrytego wątku/zwiniętego rozdziału, niezmienność modelu i wyboru przy skoku minimapy. Wzorzec kotwic i granice scrolla niezależne od implementacji. 3.2.73 odrzucona na położeniu niewidocznego wyniku GRAFU.

3.2.73: `--selection-contract` w obowiązkowym `test:board`: rzeczywiste kliknięcia Ctrl/Meta, Escape, skok minimapy i wyszukiwanie w trzech układach; aktywny kafelek, kolejność wyboru, centrum i cel minimapy, stan DOM, odrębne warianty relacji, niezmienność wydarzeń, rozdziałów i relacji. Negatywna próba 3.2.72 odrzucona na centrum minimapy.

3.2.72: `--panel-menu-contract` w obowiązkowym `test:board`: rzeczywiste gesty i klawiatura, wszystkie trzy panele obu modeli, zgodność rozmiaru, zwinięcia i aria-expanded podczas zmiany rozmiaru, przywrócenie pełnego rozmiaru i fokusu, Escape zamykający wyłącznie menu oraz kliknięcie poza menu. 3.2.71 odrzucona na stanie aria-expanded w trakcie gestu. `--dnd-contract-head` i `--dnd-contract-tail` pozwalają uruchomić dwie części dotychczasowej macierzy bez pomijania scenariuszy w domyślnym teście.

3.2.71: `--insertion-preview` w obowiązkowym `test:board`: rzeczywiste piksele pasa przez szynę i panele, tło RGB i obie przerywane krawędzie, oba motywy, trzy akcje, bez tekstu lub dodatkowego symbolu, hover/focus/Escape/blur, niezmienność modelu z wyjątkiem liczników czasu. Odrębny podgląd grupy. 3.2.70 odrzucona na pikselach szyny.

3.2.69: `--shared-components` w `test:board`: powiązania, nazwy i kodowanie znaków specjalnych w nagłówkach oraz opisach, cztery warianty nagłówków, trzy rodzaje opisów, kody widoczne/ukryte. Opcjonalny argument HTML poprzedniej wersji sprawdza dodatkowo równoważność drzewa DOM, wymiarów i tła. 

3.2.68: `--graph-dnd-groups` dodatkowo sprawdza zatwierdzony ruch grupy, niezmienność pozostałych danych, anulowanie konfliktu, jawne zatwierdzenie usunięcia relacji oraz identyfikator kotwicy chwyconego kafelka. Negatywna próba 3.2.67 odrzucona.

3.2.67: `--graph-dnd-groups` w `test:board`: grupa pomijana w całości przy hit-teście, Escape bez zmiany modelu; sekwencja czterech wydarzeń do pustego wątku, zoom 0.8/1/1.25, ciągłość geometrii oraz niezmienione relacje i przypisania. Negatywna próba 3.2.66 odrzucona.

3.2.66: Obowiązkowy `--dnd-contract` obejmuje także rzeczywiste gesty etykiet, wątków i rozdziałów oraz pomiar podglądu nagłówka.

Kryteria T01–T09 i F01–F20: `PLAN_NORMALIZACJI.md` oraz `DESIGN_TOKENS.md`. Aktywne przypadki znajdują się w `tests/` oraz `scripts/browser-contracts.py`; nie powielać ich w tabeli CSV. Historyczny katalog jest w archiwum 3.2.49. Nie usuwać niezależnych testów przy refaktoringu. Pełne poprzednie opisy i wyniki w archiwum 3.2.49.

## Obowiązkowe regresje wizualne i interakcji
- `test:board` uruchamia `--dnd-contract` na obu planszach. Rzeczywiste ruchy myszy sprawdzają próg gestu, położenie chwytu w podglądzie, sprzątanie przy wyjściu, Escape, odrzucenie, przewijanie i zachowanie danych. Punkt chwytu i wymiary są mierzone w skalach 80%, 100% i 125%. `--graph-dnd-groups` sprawdza stos sekwencji i punkt chwytu drugiego kafelka, a `--graph-mixed-groups` sprawdza przypisanie całej grupy oraz podświetlenie jej składników. `--graph-side-geometry` sprawdza granice i wysokości paneli po zmianie rozmiaru okna w trakcie ruchu.
- `test:board` / `--section-divider-pixels`: dokładnie 1 piksel granicy sekcji przy zoom=1 i DPR=1, trzy kolumny × trzy widoczne granice × oba widoki i motywy, próbki nad i pod linią, niezależny wzorzec RGB. Negatywna próba 3.2.63 odrzucona. `--graph-side-geometry`: rzeczywista edycja i zgodność animowanych paneli z pasem w każdej zmierzonej klatce.
- `test:board` / `--graph-side-geometry`: każdy z 49 pasów FENIKS ma jeden panel lewy i prawy, zgodność górnej i dolnej krawędzi oraz tła z pasem, oba motywy, zwykłe i lokalne kolumny. Rzeczywista edycja opisu drugiego rozdziału bez modyfikacji innych i zachowanie po reflow. Negatywna próba 3.2.62 wykrywa pojedynczy inspektor zamiast 49 par. Test tła w spoczynku opuszcza plus, którego pełnoszeroki hover celowo przykrywa pas; osobne testy podglądu pozostają.
- `test:buttons`: niezależny wzorzec RGB tła, obrysu i hover (ciemny: 46/65/88, 92/108/127, 53/72/95; jasny: 243/243/243, 66/86/110). Rzeczywiste piksele przycisków toolbara, ustawień, notatek, wyszukiwarki, analityki, minimapy, migracji, PDF, powiadomień i samouczka w obu motywach; osobno stany aktywne i płaskie plusy szyny. Tolerancja 2. Próba negatywna na 3.2.59 wykrywa niejednolity obrys ustawień. PDF otwierany w kopii testowej przez kontrolowany hook, bez zmiany blokady demonstracji w produkcji.
- `test:footer`: niezależny wzorzec RGB, piksele, kontrast obu pasków w obu motywach. `test:board`: krawędzie i separator, złote pola, 79 kafelków w sześciu konfiguracjach, kliknięcie i osadzenie, tła i kontrast podsumowań. Dane podsumowań porównywane z modelem (identyfikatory wydarzeń, liczby wątków, etykiety, ocena); grupy etykiet PDF porównywane niezależnie, rzeczywisty eksport sprawdzany jako plik. Atrapy pamięci nie potwierdzają trwałości zapisu.

## NAV: wspólna nawigacja minimapy
- Testy W52: centrowanie w lokalnych CSS px przy różnych skalach i granicach scrolla, bezpieczny wspólny renderer. Chromium: rzeczywiste kliknięcia miniatur, zmiana celu bez zmiany zaznaczenia/modelu, pomiar dwóch faz pulsowania, powrót w reduced-motion i usunięcie oznaczenia po zamknięciu. GRAF, migracja i zwykła SIATKA w obu motywach; osobno przesuwanie i zmiana rozmiaru panelu.

## NC-2131: HTML-first / geometria natywnych kontrolek (P1)
- Native state: input[type=checkbox] z przypisaną label, bez button.settings-switch, checked zamiast aria-pressed; test rzeczywistych interakcji, resetu i ponownego odczytu preferencji na projekcie roboczym.
- Macierz 2 motywów × 3 szerokości (1440,1024,390); 33 wiersze, padding 12/12, wysokość >=38, brak overflow; przełącznik 42×24, tło/położenie uchwytu zgodne ze stanem. Widoczność fokusu przy nawigacji Tab; aktywacja Space i kliknięciem etykiety. Panel header natywny button, Enter/Space, zachowanie focus po renderze.
- Alerty główne i dodatkowy dialog, odświeżenie preferencji po zdarzeniu storage; native progress w analityce po wpisaniu celu i objętości, natywny select. Regresja stopki i kopii awaryjnych z checked zamiast aria-pressed; żadnych automatycznych pobrań. Chromium z atrapami, nie test trwałości fizycznej.

## SM-2130 / SMB-2130: wspólne scalanie struktury i wybór wersji (P0)
- SM-01..20: bezpośrednie testy scalania z rzeczywistym walidatorem, zmiany niezależne i sprzeczne, dodawanie/usuwanie, ruch i kolejność, relacje, cykle, rozdziały/wątki, etykiety, notatki, cele, SIATKA, nieznane pola, zmiana tożsamości, wybór wersji i Undo. Sprawdzenie niezmienności danych wejściowych.
- SMB-1..8: Chromium z atrapami magazynów, Web Locks, BroadcastChannel i kontrolowanym fokusem; rzeczywista ścieżka zapisu, zatwierdzenia i Undo/Redo. Dodanie + usunięcie, kolejność + etykieta, niezależne relacje, wybór całej wersji lokalnej/zdalnej, anulowanie, abort/retry, zmiana łańcucha przy tej samej głowie. Kontrola IDB przed localStorage, zgodność sum i zero automatycznych pobrań.
- BR-6 i BM-3: zmiana oczekiwań starszych scenariuszy ze względu na celowo rozszerzony zakres funkcjonalny. Historyczne wyniki pozostają w starszych logach. BR-6 oczekuje teraz jawnego wyboru całego projektu przy konflikcie strukturalnym, BM-3 scalenia niezależnej zmiany etykiety z nazwą projektu. BM-3 nie ponowiono w tej wersji; analogiczne niezależne zmiany etykiet sprawdzono w nowych testach.
- Rzeczywiste IDB/Web Locks i współdzielenie originu: nawigacja zablokowana, testy niewykonane. Dotychczasowe testy REAL pozostają w pakiecie do uruchomienia na dozwolonym środowisku.

## RC-270 / BR-270: rozstrzyganie wielorewizyjne (P0)
- RC-01..08: zachowanie rozłącznych edycji, wybór strony, ewolucja konfliktu, znikający konflikt pośredni (powrót do bazy lub zgodność z lokalną wartością), odwrócona zmiana strukturalna, inny projekt, jeden krok/bez kroków, pięć kroków i wiele wyborów. Testowane wydobyte funkcje źródłowe.
- BR-1..9: poprzednie przypadki ręcznego wyboru powtórzone z dwiema obcymi rewizjami; zachować niesprzeczną edycję wydarzenia, IDB przed localStorage, anulowanie, abort/retry, nieaktualna głowa/szkic, ręczny JSON, błąd kopii awaryjnej i odmowa struktury.
- BR-10..14: zmiana samego łańcucha po otwarciu panelu, uszkodzony rekord pośredni, brak wskazania rodzica, zanik konfliktu pośredniego, zmiana historii w transakcji przy tej samej głowie. Brak zapisów oraz zachowanie obu wartości. Atrapy storage/Web Locks/BroadcastChannel i fokus kontrolowany; nie dowodzą rzeczywistej trwałości ani współbieżności. Pięć kroków testowane natywnie, dwa kroki w interfejsie.

## TR-260 / BR-260: świadome rozstrzyganie konfliktu

TR-01..08: czysta funkcja wyodrębniona ze źródła; dokładne pola i wartości konfliktu, brak domyślnego wyboru, wybór lokalny/zdalny z zachowaniem niezależnych zmian, wiele wyborów w jednym projekcie, pusta treść, niepoprawne lub odziedziczone decyzje, odrzucenie struktury i obcego projektu, literalne znaczniki. BR-1..9: dwie strony Chromium z kontrolowanymi atrapami pamięci, blokad, komunikacji i fokusu; rzeczywista edycja nazwy w UI, wybór obu stron, anulowanie, przerwanie IDB i ponowienie, zmiana głowy po otwarciu, odrzucenie struktury, dostęp przez menu i jawne pobranie lokalnej migawki, zmiana lokalnej treści po otwarciu, błąd pojemności kopii awaryjnej po zatwierdzeniu IDB. Sprawdzić zero zapisów/pobrań przy samym podglądzie, kolejność IDB→localStorage, zgodność sum, status zapisu i brak znacznika automatycznego rodzica po ręcznej decyzji. Przy awarii nie promować niezatwierdzonego wyniku. Rzeczywiste Web Locks/IDB i awaria procesu wymagają dalszych testów bez atrap.

## TA-250 / BA-250: ciągłość historii scalania

TA-01..12: funkcja odczytana ze źródła z rzeczywistym generowanym walidatorem, sumą i historią. Weryfikacja 0/1/2/5 kroków, przekroczenie retencji, brak rodzica, brak rekordu, uszkodzenie treści, brak sumy, inna tożsamość, kolejność, niemonotoniczny znacznik, zgodność z bezpośrednim rodzicem starszego formatu, niezmienność wejść. BA-1..4: dwie strony Chromium z atrapami, dwa kolejne zatwierdzone zapisy z realnej ścieżki aplikacji, lokalna niezależna edycja, brak zapisu w tle, IDB przed localStorage; brak rodzica i zła suma w pośredniej migawce oraz sprzeczność pośrednia, mimo zgodności końcowych pól, mają pozostawić bieżący rekord nietknięty. BM-1..8 regresja wcześniejszego scalania, w tym przerwanie transakcji. Nie zastępuje realnego storage.

## TM-240 / BM-240: ograniczone scalanie trójstronne

TM-01..12: czysta funkcja odczytana z aktualnych źródeł, rzeczywisty FENIKS, kopie niezależne i porównania wejść; dopuszczone pola tekstowe, konflikty, struktura, kolejność, ID projektu, metadane, puste komórki renderera, brak pola. Walidator wyniku. BM-1..8: dwie strony z kontrolowanym wspólnym punktem startowym i przekazaniem zatwierdzonych rekordów. Odbiorca bez blokady edytuje lokalnie, po powiadomieniu nie zapisuje ani nie nadpisuje szkicu; po przejęciu blokady sprawdza bazę, dozwolone pola i pochodzenie obcej rewizji. Asercje modelu, UI, liczby i kolejności zapisów, sum, statusu i braku pobrań. Negatywne przypadki: to samo pole, zmiana struktury, brak Web Locks, brak dowodu rodzica, import innej tożsamości, przerwana transakcja IDB. Oczekiwane w ostatnim przypadku: brak nowej kopii localStorage, oba teksty pozostają w pamięci i ostrzeżenie. Powtórzyć w prawdziwych magazynach i niezależnych kartach po usunięciu blokady nawigacji środowiska. Niezależnie testować dalsze łańcuchy rewizji, historię, zmianę projektu i awarie procesu; nie uznać obecnej ograniczonej funkcji za ogólne scalanie.

## MT-230: pasywna synchronizacja wielu kart

Dwie strony Chromium, niezależne atrapy storage, kontrolowany fokus i jawne przekazanie zatwierdzonych rekordów oraz sygnału. MT-1..8: BroadcastChannel, duplikat, storage, aktualizacja otwartej analityki, odroczenie w formularzu, demo, zamiana kierunku po handoff, ochrona szkicu. Asercje: treść obu modeli/DOM, otwarty dialog, brak zapisów checkpointu odbiorcy, brak pobrań i błędów wykonania. W testach rzeczywistych sprawdzić ten sam origin i niezależne karty bez atrap; odczytywać kartę odbiorcy bez bringToFront, zweryfikować brak dodatkowej rewizji, osobno powtórzyć po zmianie fokusu. REAL-MT-01 jest testem początkowym, nie zastępuje pełnej macierzy konfliktów, crash/restart i file://. Izolowany versionchange bez poprzedniego eksportu służy rozróżnieniu ochrony bazy od błędu nawigacji złożonego testu.

## REG-99: regresja po refaktoringu

Porównanie bajtowe poprzedniej i bieżącej dystrybucji poza wersją. Porównanie arkuszy v2.2.91 i v2.2.99 na bieżącym DOM, 44 stany, oba motywy, cztery zrzuty z maską zmiennych statusów. Ponowne wykonanie macierzy grafu i przywróceń etykiet, testów rewizji, konfliktu/versionchange, odzyskiwania, izolacji demo, stopki, analityki i sanitizer. Próbkowanie CDP po 3 cyklach rozgrzewki i 30 cyklach właściwych, GC, liczba DOM i nasłuchiwaczy, sterta; bez deklaracji braku wycieku. Odtworzenie wybranych mutacji. Osobna próba nawigacji file i HTTP bez atrap; nie zaliczać realnych testów, jeśli nawigacja jest blokowana.

## BUILD-97: powtarzalne składanie HTML

Porównanie bajtowe z bazowym wydaniem po zmianie wyłącznie wersji. Odtwarzanie bez wcześniejszej dystrybucji, dwa kolejne buildy o identycznym skrócie. Niezgodność wynikowego pliku i źródeł ma zatrzymać adaptery i serwer QA. Ujemne przypadki w izolowanych kopiach: brak pliku, powtórzenie lub pominięcie ścieżki manifestu, wyjście poza katalog, wadliwy JSON, błąd składni JS, niedozwolony znacznik zamykający, rozbieżność wersji, brak znacznika szablonu, niepoprawne UTF-8. Po każdym błędzie poprzedni HTML musi pozostać identyczny. Test literalnych znaków `$` i znaczników w treści. Regresja Chromium w obu motywach na wygenerowanej dystrybucji; kontrola DOM, kontrolek i SVG, bez utożsamiania z trwałością danych. Weryfikacja ZIP i czysty build po rozpakowaniu.

## AN-94: równoważność aktualnego modelu analityki

Porównanie projekcji potrzebnych danych z rzeczywistym silnikiem v2.2.93 na FENIKS, pustych modelach i 512 powtarzalnych strukturach. Zachować niezależne testy budżetów, stanów i walidacji. Testy historycznych miar wyłącznie w archiwum. Sprawdzić 10 obecnych modułów w Chromium, edycję celów i nadpisania, procent ponad 100, jednostki, filtr etykiet, widoczność/kolejność i przywracanie. Oddzielić benchmark czystego silnika od renderowania i testów trwałości.

## CSS-92: regresja porządkowania arkusza

Analiza parserem CSS (tinycss2) zachowuje kolejność reguł i kontekst @media/@supports, uwzględnia !important, nie zmienia wartości ani specyficzności selektorów funkcjonalnych. Usuwanie starych klas wymaga przeglądu HTML, szablonów i generowania klas w JS oraz sprawdzenia w żywym DOM. Brak wystąpienia literalnego nie jest dowodem nieużywania. Przykład: dynamiczne `${key}-preview` (track-preview, label-preview) musi pozostać. Audyt JSON zawiera listę i lokalizacje usuniętych reguł i deklaracji. Nie usuwać tylko na podstawie braku pokrycia w pojedynczym przebiegu.

Regresja porównawcza: w tym samym DOM wersji kandydującej wymienić arkusz bazowy i nowy, wymusić obliczenie stylów, porównać geometrię, 89 właściwości i pseudoelementy wszystkich elementów poza script/style/template oraz obecność usuwanych klas. GRAF/SIATKA, kompaktowanie, etykiety, ustawienia, analityka, cele, notatki i encyklopedia; 2 motywy, szerokości 1440/1024/390 zależnie od scenariusza. Porównania pikseli z maską dynamicznych danych, wyłączone przejścia/animacje i kursor w polu edycji. Sprawdzić oddzielnie stopkę w 10 konfiguracjach. Nie utożsamiać tych porównań z pełnym pokryciem stanów, hover, drag/drop, eksportu, animacji, innych przeglądarek lub solvera po każdej zmianie.

## Dobór testów według ryzyka

Cel: wykrywanie defektów, nie realizacja arbitralnego licznika. Poziomy ryzyka P0 (utrata danych lub złamanie reguł grafu), P1 (blokada operacji, błędny interfejs), P2 (drobna prezentacja). Priorytety są propozycją QA, nie podpisaną specyfikacją produktu.

| Ryzyko | Technika | Zestaw | Kryterium |
|---|---|---|---|
| P0: uszkodzony import | klasy poprawne/niepoprawne, granice ±1 | V | poprawny projekt niezmieniony, błędny odrzucony z właściwą ścieżką |
| P0: referencje i cykle | klasy, tablica reguł | V, U | brak nieistniejących i zdublowanych umiejscowień, brak sprzecznych cykli |
| P0: utrata historii | przejścia, round-trip, granice, generator | H | odtworzenie dokładnego stanu po delcie, checkpointcie i kompakcji |
| P0: geometria i chronologia | niezależna wyrocznia, własności, topologie | S, U, B0a–B2b | minimalny obszar, odstępy, brak kolizji, ciągłość sekwencji |
| P1: przełączanie widoków | przejścia stanów | B10–B11 | pełny cykl przywraca stan |
| P1: wybór wątków | klasy, anulowanie, granice okna | B12–B15 | brak duplikatu, nowe dane tylko po zatwierdzeniu, przewijanie |
| P2: szyna rozdziałów | regresja geometrii | B16 | szerokość nie zmienia się |
| P0: demo nie nadpisuje danych | przejścia, izolacja | B17 | zmiany demo nie zostają po odświeżeniu (niepełny scenariusz, potrzebny test własnego projektu) |

## Bramy przed wydaniem (docelowo)

- 0 niezaliczonych wymaganych testów, pominięcia jawne i z uzasadnieniem; brak wyniku nie jest zaliczeniem.
- Każdy wymóg P0 powiązany z co najmniej jednym testem pozytywnym i negatywnym tam, gdzie ma to sens.
- Niezależne oczekiwania, brak kopiowania algorytmu produkcyjnego do wyroczni. Własności i scenariusze generowane raportowane oddzielnie od liczby testów.
- Kombinacje ustawień: najpierw model dozwolonych stanów; pokrycie par, następnie 3-way/4-way dla ryzykownych interakcji. Nie zakładamy, że pary wystarczają. Obecny B0a–B2b pokrywa pełny iloczyn dwóch wymiarów, nie pełny model kombinatoryczny UI.
- Testy wizualne: jawnie zatwierdzone obrazy bazowe dla stałego środowiska, metryki geometrii dla reguł pikselowych; nie automatyczne akceptowanie nowych obrazów.
- Docelowy pomiar pokrycia gałęzi i testy mutacyjne; nie deklarować ich przed wykonaniem.

## Luki (nie są zaimplementowanymi testami)

P0: rzeczywisty IndexedDB, transakcje, quota, konflikt dwóch kart, recovery, round-trip import/eksport, izolacja własnego projektu od demo, historia przez rzeczywisty UI, relacje po edycji i przenoszeniu, sanitizacja notatek w przeglądarce. P1: SIATKA, panel filtrów, zoom/minimapa, klawiatura, ustawienia, motywy, etykiety, encyklopedia, notatki, PDF, duże projekty. P2: zatwierdzane obrazy referencyjne. Dalsze narzędzia: Vitest, fast-check i StrykerJS oraz raporty HTML/coverage wymagają osobnego wdrożenia i weryfikacji.

## Testy bieżących kontraktów

- `--board-token-geometry`: 24 próby preferencji i geometrii czterech układów, 6 prób jednostki i rzeczywistych SVG/ram, 6 prób typografii edytora i produkcyjnego layout/draw sceny PDF notatek. Oba motywy, wartości początkowe, zmiana, powrót. Negatywna kopia HTML: zastąpić `const FULL_TRACK_WIDTH=()=>dmCssLength('--dm-track-width');` przez `const FULL_TRACK_WIDTH=()=>187;` i uruchomić `--board-token-geometry --board-token-geometry-html ścieżka`; musi odrzucić szerokość kafelka po zmianie preferencji, nie dowolny błąd.

- TOK-29–31: statyczna mieszanka z jedną wagą ze skali; przypadki negatywne calc, dodatkowa skala, alias, dwie wagi, brak wagi, bezprawne użycie ciągłej wagi. Zakaz późnej definicji bazowej skali, pełna zgodność nazw i wartości F01/F02 w centralnym CSS. Próby pełnego checkTokenPolicy(root) w kopii: dopisać `.qa-guard{color:color-mix(in srgb,var(--dm-base-blue) calc(97%),var(--dm-base-white))}` lub `.qa-guard{--dm-space-extra:var(--dm-space-tight)}` do `10-tokens-final-overrides.css`, albo `:root{--dm-base-extra:var(--dm-base-blue)}` do `00-design-tokens.css`. QA-2 akceptuje, QA-3 odrzuca właściwym kodem błędu.
- `--token-propagation`: sonda rzeczywistego mostu CSS–JS i wymiarów minimapy; 1 próba zestawu jednostek/snapshotu + 18 prób 3 układy × 2 motywy × 3 zestawy wymiarów. Porównuje rzeczywistą szerokość i wysokość DOM, lokalne pozycje, minimalne odstępy, brak nakładania i wyjścia poza diagram; model bez zmian poza licznikami czasu. W kopii HTML zastąpienie getterów `columnStepPx` i `rowStepPx` w `MINIMAP_LAYOUT` przez stałe 32/20 powoduje odrzucenie po zmianie parametrów; `--token-propagation-html` nie nadpisuje dowodu pozytywnego. Nie jest to próba rzeczywistej trwałości ani test pikselowy.


- TOK-26–28: dodatkowa rola literalna, nadpisanie, mieszanka poza skalą, duplikat; również poprawne przypadki.
- W50-01–03: przewijanie, zwolnienie URL, odmiana liczebników. W51-01–04: interpolacja, rozdzielone przewody, izolacja kopii wizualnych i usuwanie po końcu lub anulowaniu animacji.
- `scripts/browser-contracts.py`: scenariusze na Chromium z atrapą pamięci; rzeczywiste kliknięcia, minimapy, układ GRAFU i SIATKI, pomiar etykiet bilansu, pełne nazwy relacji, promień końcówek migracji, rzeczywisty gest DnD z anulowaniem, zoptymalizowana animacja przewodów i izolacja kopii. Tryb `--frame-only`: rzeczywista geometria krawędzi szyny, obrys podsumowania, złote strefy i wybór migracji, zawijanie narzędzi, zwijanie panelu i rozdziału, przeciąganie resizera oraz hover i menu szyny.
- Rzeczywista pamięć, konflikty kart, trwałość, pełna regresja i kryteria odbioru: aktywne testy `tests/browser.test.mjs`, `tests/pw/` oraz plan. Brak uruchomienia nie jest PASS.

### Widoczność migracji
Sonda `--migration-visibility` porównuje piksele wnętrza każdego nieosadzonego kafelka po ukryciu wyłącznie dekoracyjnych złotych zakresów; sprawdza oba motywy, orientacje i kompaktowanie oraz rzeczywisty wybór i osadzenie. W każdej konfiguracji sprawdza brak generowanych dopisków stanu w kafelkach. W61-01 i sonda `--zoom-geometry` sprawdzają przeliczanie współrzędnych oraz rzeczywistą kotwicę kamery i pozycje szyny przy trzech skalach CSS. Sama liczba elementów DOM, prostokąty i computed style nie dowodzą widoczności. Sonda `--summary-surface` sprawdza rzeczywiste piksele tła, zgodność z pasem rozdziału/przerwy, kontrast tekstu i obramowanie podsumowania w obu motywach, trzech konfiguracjach migracji, zwykłej SIATCE, po zwinięciu i po rzeczywistym wyborze stref GRAFU.

- Stopka: obowiązkowy `yarn test:footer` w `yarn test` / CI. W obu motywach sprawdza rzeczywiste paski demonstracji oraz 16 kombinacji czterech stanów dwóch niezależnych pasków w kopii stopki w tym samym kontekście DOM. Niezależny wzorzec RGB: pomarańczowy (227,136,102), czerwony (250,84,104), zielony (76,175,112); porównanie computed style i pikseli (tolerancja 2), kontrast ≥ 4,5:1. Nie zastępuje testu trwałości zapisu. Opcja `--footer-html ścieżka` pozwala sprawdzić poprzednie wydanie bez nadpisywania dowodu bieżącego.

- Regresja szyny GRAFU: `python scripts/browser-contracts.py --graph-rail-pixels` (część `test:board`); wybór rozdziału i przerwy, odczyt pikseli obu krawędzi w obu motywach. Wariant 3.2.61 musi nie przejść.

- `--shared-rail-actions`: cztery warianty plusów, oba motywy, wspólna rola CSS, dostępność, zachowanie fokusu i nakładek po layout, wstawienie Enter i podział kliknięciem. Opcjonalne porównanie stylu z poprzednim HTML. Obowiązkowy `test:board`; piksele krawędzi nadal bada `--graph-rail-pixels`.
