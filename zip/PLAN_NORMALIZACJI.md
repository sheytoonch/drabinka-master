# Drabinka Master — audyt i plan normalizacji GRAFU i SIATKI

**Baza historyczna 3.2.30. Bieżące wydanie 3.2.95.** B0/B1 zamknięte w 3.2.49. Pełny przebieg techniczny B6 znajduje się w pakiecie 3.2.83. Użytkownik sprawdza aplikację wizualnie i zgłasza uwagi w toku pracy.

3.2.77: Wspólny `graphDropIsSequence` rozróżnia czystą sekwencję od grupy mieszanej w rozpoczęciu gestu, podglądzie i wykonaniu. Dla grupy mieszanej oznacza wszystkie wydarzenia, także automatycznie dołączonych członków sekwencji, bez prowadnicy wstawiania i bez mylącej kopii samej sekwencji (natywny obraz przeciąganego kafelka pozostaje). Przeniesienie między strefami nie jest wstawianiem do wątku: kontrola wnętrza innej sekwencji dotyczy rzeczywistej zmiany kolejności, nie przypisania rozdziału. Ruch grupy w tej samej strefie nadal odrzucony. CSS, solver, dane i format zapisu bez zmian. Numer PATCH zgodnie z regułami.

## 0. Cel i zasady

GRAF i SIATKA pozostają odrębnymi modelami organizacji fabuły, ale powinny korzystać z jednego systemu interfejsu, komponentów, stylów i interakcji. Nie należy utrzymywać dwóch implementacji tej samej funkcji tylko dlatego, że są używane na różnych planszach.

- Jeśli dwa elementy pełnią tę samą funkcję, powinny w miarę możliwości korzystać z tego samego komponentu HTML, CSS i mechanizmu JavaScript. Odrębna implementacja wymaga konkretnego uzasadnienia wynikającego z modelu projektu.
- Nie ograniczać normalizacji do wizualnego maskowania różnic kolejnymi nadpisaniami CSS. Usuwać przyczyny dublowania i niepotrzebne stare ścieżki wykonania.
- Nie łączyć algorytmów chronologii i nie przebudowywać solvera GRAFU bez uzasadnionej potrzeby.
- Przyjąć obecną szynę SIATKI i zaakceptowany w 3.2.30 pas wstawiania jako wzorzec obu plansz. Plusy mają być pozornie luźno rozmieszczone na szynie, bez poziomych linii wokół każdego przycisku. Podgląd to ciemny, ciągły, pełnoszeroki pas z przerywanymi krawędziami górną i dolną, także nad tłem szyny, bez dodatkowego plusa i tekstu.
- Zachować zasadę kamery: po dodaniu, upuszczeniu lub edycji element docelowy pozostaje nieruchomy względem ekranu w granicach technicznych możliwości; otoczenie dostosowuje położenie z animacją. Ograniczony ruch nie wyłącza kotwiczenia.
- Zachować wcześniejsze poprawki, dane, historię, motywy, tryby kompaktowe i migracje. Nie wprowadzać niezamówionych zmian.
- Przed rozpoczęciem kolejnego etapu przeczytać aktualne PROJECT_RULES.md, QA_REPORT.md, TEST_DESIGN.md i README.md. Najnowszy kod i dokumentacja są nadrzędnym źródłem stanu faktycznego.
- Pracować pakietami wdrożeniowymi; nie wymagać osobnego wydania dla każdej bramy. Zachować bramy regresji. Nie traktować liczby usuniętych linii jako celu samego w sobie.

## 0A. Obowiązkowy fundament: Design Tokens i wspólna geometria CSS/JS

Etap 0 ma pierwszeństwo przed właściwą normalizacją. Jego celem jest centralizacja parametrów stylistycznych i matematycznych całej aplikacji, nie tylko plansz GRAFU i SIATKI. Nie wystarczy zastąpić kilku literałów zmiennymi: wspólne wartości mają być rzeczywistym źródłem zależności geometrycznych dla CSS, JavaScript i obliczeń układu.

### Zasady projektowe i zakres

Obowiązują aktualne reguły z `PROJECT_RULES.md` oraz kontrakty F01–F20 z `DESIGN_TOKENS.md`. Trzy poziomy: skale podstawowe, role semantyczne i rzeczywiste zależności pochodne. Wartości CSS/JS/SVG/HTML/runtime mają jedno źródło według znaczenia, nie według równości liczbowej. Najmniejszy dodatni literał długości projektowej to 1 px; ułamki z obliczeń, pomiarów, interpolacji i solvera pozostają dozwolone. Nie obchodzić zakazu przez zmianę jednostki. Stosować `calc`, `min`, `max`, `clamp`, bez zbędnych aliasów; nie powielać kaskady ani sztucznie łączyć niezależnych funkcji. Zachować neutralne nazwy, oba motywy i dane użytkownika. Wspólna skala obejmuje wszystkie elementy aplikacji, także dokumenty, PDF, panele, kontrolki, statystyki, ikony, warstwy, cienie, animacje, viewport, gesty i geometrię plansz. Matematyka modelu, indeksy i tolerancje techniczne pozostają odrębne. Brama 0B i T01–T09 poniżej są obowiązkowe.

### Most CSS–JavaScript

- Stworzyć lub rozbudować jeden kontrolowany mechanizm odczytu parametrów geometrycznych CSS i ich wartości pochodnych. CSS definiuje parametry prezentacyjne; JS korzysta z ich obliczonej postaci numerycznej, nie z równoległych kopii wartości.
- Odczytywać wartości w kontekście właściwego elementu, motywu i trybu. Samo `parseFloat(getComputedStyle(el).getPropertyValue(name))` nie jest wystarczające dla `calc()`, `rem`, procentów ani innych nierozwiązanych wyrażeń. Stosować odpowiednio zweryfikowany odczyt wartości obliczonej właściwości CSS, Typed OM tam, gdzie wspierany, lub kontrolowany element pomiarowy w odpowiednim kontekście. Rozróżniać długości w CSS px, liczby bez jednostki i czasy w ms.
- Walidować jednostki, zakresy i skończoność wartości. Brak tokenu lub nieprawidłowy wynik nie może prowadzić do NaN w solverze ani cichego powrotu do rozproszonych magicznych liczb. Obsługa błędów musi być jawna i bezpieczna.
- Buforować spójny zestaw parametrów na cykl renderowania/obliczeń. Unieważniać bufor po zmianie ustawień, motywu, skali, trybu kompaktowania, rozmiaru kontenera, orientacji lub innych zależności. Unikać wymuszonych odczytów layoutu w pętlach solvera i w każdej klatce animacji.
- Algorytmy powinny otrzymywać gotowy zestaw parametrów jako dane wejściowe, dzięki czemu można je testować bez DOM. Nie uzależniać czystej logiki chronologii od przeglądarki.
- Rzeczywiste wysokości tekstu, aktualne położenia ekranowe, szerokości viewportu i inne dynamiczne wymiary mierzyć w DOM. Uwzględniać układ współrzędnych, transformacje, przewijanie i zaokrąglenia subpikselowe. Nie zastępować pomiarów nieuzasadnionymi wzorami.

### Wykorzystanie wspólnych parametrów w obliczeniach

- Pozycje, rozmiary i skok kolumn kafelków; wykrywanie kolizji; odstępy bezpieczeństwa i prowadzenie linii równoczesności.
- Geometria komórek, rozdziałów, przestrzeni międzyrozdziałowych, szyny, separatorów, paneli i nagłówków.
- Hit testing, miejsca upuszczania, podglądy wstawiania, progi gestów zależne od geometrii.
- Kotwiczenie kamery, zakresy przewijania, rezerwy przestrzeni i przeliczanie współrzędnych.
- Skalowanie minimapy, pozycje mini-kafelków i nawigacja.
- Animacje strukturalne, interpolacja i synchronizacja przewodów, tryby kompaktowe i skalowanie.

Parametry wynikające z niezmienników solvera, np. wymagane minimalne odległości, mogą zostać wystawione jako współdzielone parametry tylko z zachowaniem ich ograniczeń. Nie zmieniać zasad solvera przy tokenizacji.

### Etap 0: zadania wykonawcze i kryteria ukończenia

| ID | Zadanie | Status |
|---|---|---|
| T01 | Inwentaryzacja i klasyfikacja WSZYSTKICH wartości CSS, JS, SVG, HTML i runtime. | B1 rozstrzygnięty na bazie 3.2.49; weryfikacja bieżących zmian i pełny odbiór pozostają. |
| T02 | Katalog tokenów, aliasów, nadpisań i zależności, konsumentów i decyzji. | Rejestr B1 zachowany; bieżące zmiany w dowodach wydania. |
| T03 | Centralna hierarchia tokenów i faktyczna konsolidacja każdej rodziny F01–F20. | Wdrożenia częściowe; pełny odbiór otwarty. |
| T04 | Usunięcie nieuzasadnionych literałów i duplikatów poza rejestrem i wewnątrz niego. | Konsolidacje wdrożone częściowo; pełny odbiór otwarty. |
| T05 | Wspólny most CSS–JS, jednostki, zakresy, bufor, rebase zależności i wydajność. | Próby kontekstu minimapy, przewodów, lokalnego układu GRAFU i gestów. Pomiar reflow na 553 kafelkach. |
| T06 | Jedno źródło geometrii i prawdziwe wzory zamiast ręcznych korekt. | Wdrożenia częściowe; pełny odbiór otwarty. |
| T07 | Brama polityki: budżety, zakresy, zależności, brak nieuzasadnionych wartości oraz negatywne próby. | Polityka tokenów i AST w głównym QA, z negatywnymi próbami jednostek, cykli, literałów i brakujących ról. Zakres runtime opisany w `QA_REPORT.md`. |
| T08 | Końcowa regresja, propagacja, kontrast, ruch, wydajność, oba motywy, wszystkie tryby i ekrany. | Wyniki bieżącego SHA i pozostałe ograniczenia w `QA_REPORT.md`. |
| T09 | Dokumentacja, rejestr wyjątków, protokół zamknięcia i przegląd przez użytkownika. | Protokół w `QA_REPORT.md`. Odbiór wymaga decyzji użytkownika po spełnieniu B6. |

**Zakaz przenoszenia nierozstrzygniętych parametrów do etapów 1–7 w celu zamknięcia etapu 0.** Późniejsze etapy mogą zmieniać implementację komponentów, ale nie mogą służyć za miejsce ukrycia niezakończonej konsolidacji wartości. Zmiana uzgodnionych kryteriów wymaga zgody użytkownika. Zmiany wyglądu świadomie testować; nie utożsamiać równoważności technicznej z konsolidacją.

## 0B. Obowiązujący protokół wykonania i odbioru r14

Źródła historyczne: pełne archiwum 3.2.49 (`reports/POSTMORTEM-STAGE0.md`, `reports/REAUDYT-STAGE0-r14.md`, `reports/reaudit-stage0-r14/`). Bieżący kontrakt rodzin: `DESIGN_TOKENS.md`; rejestr zamknięcia B1: archiwum 3.2.49, `reports/release-v3.2.49/`. Raport F01–F20 jest integralną częścią tego planu; nie ograniczać prac do przykładów użytkownika ani do pojedynczych rodzin. Pierwotny katalog 109 pozostaje nienaruszony.

### Kolejność prac (bramy, nie deklarowana liczba wydań)

| Brama | Działanie | Warunek przejścia |
|---|---|---|
| B0 | Postmortem, zamrożenie bazy 3.2.40 i pełna inwentaryzacja | SHA-256 źródeł, katalog, zakres i ograniczenia zapisane. Wykonano w r14 w granicach skanerów. |
| B1 | Rozstrzygnięcie całego katalogu F01–F20, także JS/SVG/HTML i runtime | Każdy przypadek ma semantyczną rolę, decyzję i uzasadnienie. Zależności i kaskada rozpoznane. Zgoda użytkownika na docelowe skale, nie tylko wybrane rodziny. |
| B2 | Wdrożenie spójnych skal i ról we wszystkich obszarach | Proporcje/alfa, kolory bazowe i pochodne, typografia, odstępy, długości, obrysy, narożniki, cienie, warstwy, czas, ikony, responsywność, dokumenty. Budżety F01–F20 z raportu, uzasadnione wyjątki. |
| B3 | Wspólna matematyka CSS/JS/SVG i eliminacja pozostałych niezależnych parametrów | Przejrzeć wszystkie obszary geometrii oraz dane i algorytmy. Parametry pochodne muszą mieć realną zależność; nie zastępować 19px przez 18px+1px bez uzasadnienia. Dynamiczne wartości i rejestr wyjątków sprawdzone. |
| B4 | Konsolidacja aliasów, kaskady i kontraktów runtime | Każdy alias ma konkretny kontrakt lub usunięty; brak nieuzasadnionych duplikatów i martwych definicji. Nie usuwać publicznych ról wyłącznie dla zmniejszenia liczby nazw. |
| B5 | Egzekwowalna brama techniczna | Testy polityki wykrywają dodatkowe niezależne stopnie, mieszanie poza skalą, duplikaty, błędne jednostki, niedozwolone literały, nieudokumentowane wyjątki i braki dynamicznych rodzin. Próby negatywne muszą FAIL, prawidłowe PASS. |
| B6 | Finalna regresja i formalny odbiór | Wszystkie kryteria T01–T09, brak OPEN w katalogu, raporty z końcowego SHA-256, wyraźna akceptacja użytkownika. Brak wymaganego środowiska lub testu oznacza BLOCKED, nie PASS. |

B1 zakończone na bazie 3.2.49. Dalsze wdrożenia realizować całymi pakietami funkcjonalnymi. Nie powtarzać klasyfikacji już rozstrzygniętych mechanizmów; aktualizować tylko zmienione kontrakty. Nie mnożyć raportów i wydań pośrednich. Wszystkie warunki bram pozostają obowiązujące; nie utożsamiać pomyślnego testu celowanego z pełnym odbiorem.

### Rejestr decyzji i wyjątki

Dla każdego tokenu i pozostałego literału: identyfikator, lokalizacja, znaczenie, rodzina, zakres/motyw, źródło, jednostka, konsumenci, zależności, docelowy token/wzór lub usunięcie, powód, dowód i status. Decyzje grupowe są dozwolone tylko przy jawnej liście identyfikatorów i wspólnym uzasadnieniu. Statusy: OPEN, BLOCKED, MERGED, DERIVED, REMOVED, RETAINED, EXCEPTION, każda ostatnia piątka wymaga dowodu. Nowy audit snapshot nie usuwa starych rozstrzygnięć; mapować po lokalizacji i treści oraz weryfikować zmiany. Nie traktować ogólnych kategorii „SVG”, „JS” czy „dane” jako blanketowego wyjątku. Wartości pochodne również podlegają minimalizacji.

### Brama końcowa (wszystkie obowiązkowe)

- Pełna, aktualna klasyfikacja katalogu i dynamicznych miejsc powstawania wartości; liczba otwartych/nierozstrzygniętych = 0. Lista wyjątków z konkretnymi dowodami; nie przenosić do etapów 1–7.
- Każda rodzina F01–F20 ma uzgodniony i spełniony cel. Raportować osobno niezależne wartości, role, aliasy, wyrażenia pochodne, kandydatów i wyjątki. Nie liczyć wyłącznie tokenów CSS.
- Brama AST/CSS/SVG/HTML i runtime (w zakresie prezentacji); brak nieuzasadnionych bezpośrednich wymiarów; 1 px najmniejsza dodatnia literałowa jednostka projektowa, ułamki z obliczeń dopuszczalne. Kontrola budżetów także wewnątrz rejestru; dynamiczne nazwy, cykle, jednostki, duplikaty, kaskada. Testy negatywne obejmują przypadki z postmortem (97%, 197px, dodatkowe alfy, nowe bliskie odcienie, nieudokumentowane role, alias, czasy i z-index).
- Pełna regresja uzgodnionych konfiguracji finalnego buildu: GRAF/SIATKA, migracja i brak, kompaktowanie, orientacja pozioma, motywy, puste/małe/FENIKS, wszystkie skale tekstu, breakpointy, panele, ustawienia, analityka, cele, notatnik, wiki, samouczek, wyszukiwanie, etykiety, PDF, hover/fokus/disabled/drag/zaznaczenia, reduced motion i kotwica. Propagacja parametrów do CSS, JS, SVG, Canvas/PDF; testy solvera i danych, kontrast, wydajność, przewijanie i stacking contexts. Testy obowiązkowe i środowisko zapisać przed wdrożeniem; nie zawężać w toku prac. Weryfikować realny zapis jeśli dotyczy regresji zapisu, nie mylić atrap z rzeczywistością.
- Build/check, testy natywne i uzgodnione testy przeglądarkowe na końcowym kodzie. Każdy wynik posiada SHA-256, datę, komendę, wynik, ograniczenia. Po zmianie kodu ponowić bramę; nie pożyczać PASS ze starszego buildu. Weryfikacja ZIP oraz byte-for-byte HTML.
- Użytkownik dostaje protokół odbioru z każdą pozycją T01–T09 i F01–F20, rzeczywistymi licznikami OPEN/BLOCKED i wynikami. Dopiero po jego akceptacji etap 0 może otrzymać status CLOSED. Nie deklarować procentowego postępu bez mianownika, nie przewidywać arbitralnej liczby wydań.

## 1. Katalog 109 obszarów normalizacji

Katalog obejmuje potwierdzone w poprzednim audycie rozbieżności oraz kandydatów do refaktoringu. Nie jest listą 109 potwierdzonych usterek ani deklaracją, że każda pozycja ma całkowicie odrębny kod. Przed wdrożeniem każdej pozycji zweryfikować aktualną implementację i uzasadnione różnice. Numery są trwałymi identyfikatorami planu.

### 1.1. Rozdziały, przestrzenie międzyrozdziałowe i szyna

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 1 | Szyna rozdziałów | Przyjąć wygląd SIATKI jako standard. |
| 2 | Plusy na szynie | Luźno rozmieszczone, bez dodatkowych poziomych obramowań. |
| 3 | Tło szyny | Jeden komponent i jedna definicja kolorów. |
| 4 | Krawędzie szyny | Identyczna grubość, kolor i sposób rysowania separatorów. |
| 5 | Hover plusa | Wariant zaakceptowany w 3.2.30 w obu trybach. |
| 6 | Podgląd wstawiania | Ciemny, pełnoszeroki pas z przerywanymi krawędziami, bez dodatkowego tekstu i ikon. |
| 7 | Podgląd tworzenia rozdziału z grupy wydarzeń | Rozszerzenie tego samego komponentu podglądu o zaznaczony zakres. |
| 8 | Granice rozdziałów | Jedna reguła rysowania granic, bez podwójnych linii. |
| 9 | Tło rozdziałów | Jedna definicja kolorystyczna dla wszystkich części sekcji. |
| 10 | Tło przestrzeni międzyrozdziałowych | Jeden wspólny styl. |
| 11 | Puste przestrzenie | Minimalna wysokość i jednolity wygląd. |
| 12 | Rozwinięte przestrzenie | Spójna prezentacja nazwy, opisu i zawartości. |
| 13 | Aktywny rozdział | Jeden sposób wyróżniania zaznaczonej sekcji. |
| 14 | Nagłówki rozdziałów | Wspólny komponent. |
| 15 | Numeracja rozdziałów | Wspólny generator numerów i ich prezentacji. |
| 16 | Nazwy przestrzeni międzyrozdziałowych | Jednolite nazewnictwo i sposób wyświetlania. |
| 17 | Menu rozdziału | Wspólne menu z poleceniami zależnymi od możliwości modelu. |
| 18 | Edycja nazwy rozdziału | Jeden mechanizm rozpoczęcia, zatwierdzenia i anulowania edycji. |

Wspólny komponent szyny generuje komórki nagłówka, planszy i stopki w obu układach oraz korzysta z jednej ramy i jednego stylu plusów. Podgląd wstawiania tworzy wspólny pas przez szynę i panele. Rozmieszczenie przycisków wynika z geometrii rozdziałów i przerw danego układu. Historyczne pomiary są w archiwum 3.2.49.

### 1.2. Panele OPIS i PODSUMOWANIE

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 19 | Nagłówek panelu OPIS | Wspólna typografia i geometria. |
| 20 | Pole opisu | Jeden komponent edytowalnego pola. |
| 21 | Obramowanie opisu | Identyczny wygląd w spoczynku, podczas hover i edycji. |
| 22 | Wewnętrzne marginesy | Wspólne wartości dla obu paneli. |
| 23 | Przewijanie opisu | Jeden standard przewijania długiej zawartości. |
| 24 | Podsumowanie rozdziału | Wspólny generator statystyk. |
| 25 | Podsumowanie przestrzeni | Ten sam komponent co podsumowanie rozdziału. |
| 26 | Brak wydarzeń | Jednolita prezentacja pustego podsumowania. |
| 27 | Liczniki wydarzeń | Identyczne nazewnictwo, pozycja i format. |
| 28 | Zwijanie paneli | Wspólny mechanizm prezentacji zwiniętego panelu. |
| 29 | Zmiana szerokości paneli | Wspólne obliczanie położenia uchwytów i separatorów. |
| 30 | Przewijanie podsumowań | Identyczny bufor od granic sekcji i scrollbara. |

GRAF i SIATKA mają osobne panele OPIS i PODSUMOWANIE dla każdej sekcji. W GRAFIE ich górna i dolna krawędź wynikają z geometrii pasa rozdziału lub przerwy. W 3.2.89 wspólny generator paneli i nagłówków obejmuje oba układy. Zawartość podsumowania korzysta z jednego licznika, odmiany słowa „wydarzenie” i obsługi pustego rozdziału. Pusta przerwa zachowuje pusty panel.

### 1.3. Kafelki wydarzeń

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 31 | Obrys kafelka | Jeden system rysowania obrysu, z obsługą połączeń GRAFU. |
| 32 | Kolorystyka kafelka | Jedna funkcja wyznaczająca kolor i intensywność. |
| 33 | Identyfikatory A1, B2 itd. | Jeden generator identyfikatorów na podstawie kolejności właściwej dla modelu. |
| 34 | Położenie identyfikatora | Wspólny element `.tile-index` w obrębie kafelka. |
| 35 | Zaznaczenie kafelka | Jeden styl zaznaczenia. |
| 36 | Zaznaczenie wielu kafelków | Wspólna prezentacja przy zachowaniu odmiennych zasad grupowania. |
| 37 | Hover kafelka | Jednolita reakcja wizualna. |
| 38 | Podświetlenie po nawigacji | Jedna animacja odnalezionego kafelka. |
| 39 | Ocena położenia | Wspólne warstwy prezentacji i priorytety kolorów. |
| 40 | Zmiana wysokości | Jeden cykl pomiaru, przeliczenia układu i animacji. |
| 41 | Pojawianie się kafelka | Wspólna animacja. |
| 42 | Znikanie kafelka | Wspólna animacja. |
| 43 | Przenoszenie kafelka | Wspólna warstwa animacji ekranowej. |

Podstawowy generator `tileMarkup()` już jest wspólny. Rozwijać go zamiast tworzyć trzecią implementację. Ustalić priorytety nakładających się stanów: zaznaczenie, wynik wyszukiwania, ocena położenia, podświetlenie etykiety, hover i nawigacja.

### 1.4. Wątki i kolumny

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 44 | Nagłówki wątków | Jeden komponent dla odpowiedniego trybu szerokości. |
| 45 | Szerokości kolumn | Jedno źródło parametrów geometrycznych. |
| 46 | Odstępy między kolumnami | Wspólne wartości zależne od trybu kompaktowania. |
| 47 | Pionowe prowadnice | Jeden generator prowadnic. |
| 48 | Puste wątki | Jeden komponent ciągłego kolorowego pasa. |
| 49 | Podpisy pustych wątków | Jedna warstwa przewijanego podpisu. |
| 50 | Granice pustych wątków | Identyczne narożniki i sposób przechodzenia przez granice sekcji. |
| 51 | Upuszczanie do pustego wątku | Wspólna prezentacja celu i podglądu kafelka. |
| 52 | Zmiana kolejności wątków | Wspólna obsługa gestu i animacja. |
| 53 | Prowadnica przenoszenia wątku | Jeden styl wskazania miejsca docelowego. |
| 54 | Rozwijanie pustego wątku | Wspólna animacja zmiany szerokości. |
| 55 | Lokalne nagłówki wątków w widokach kompaktowych | Wspólne komponenty przy zachowaniu odrębnej geometrii. |
| 56 | Przycisk dodawania wątku | Jednolity wygląd i obsługa. |

Geometrię kolumn i szyn określają aktualne role CSS; nie przywracać historycznych wymiarów.

### 1.5. Kamera i animacje

Najważniejszy obszar funkcjonalny; wysokie ryzyko regresji.

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 57 | Czas animacji | Jeden standard czasu animacji strukturalnej. |
| 58 | Krzywa animacji | Zachować istniejącą wspólną krzywą. |
| 59 | Stan kamery | Jeden kontroler kamery planszy. |
| 60 | Kotwiczenie nowego kafelka | Wspólna implementacja. |
| 61 | Kotwiczenie upuszczanego kafelka | Wspólna implementacja. |
| 62 | Kotwiczenie podczas pisania | Wspólna implementacja. |
| 63 | Kotwiczenie rozdziału | Wspólna implementacja dla operacji na sekcjach. |
| 64 | Kotwiczenie wątku | Wspólny mechanizm zachowania położenia. |
| 65 | Zapas przewijania u góry | Jeden mechanizm. |
| 66 | Zapas przewijania u dołu | Jeden mechanizm. |
| 67 | Zapas przewijania po bokach | Jeden mechanizm. |
| 68 | Rejestrowanie geometrii przed zmianą | Wspólny rejestr pozycji ekranowych. |
| 69 | Porównywanie geometrii po zmianie | Wspólny algorytm. |
| 70 | Przerywanie rozpoczętych animacji | Jedna polityka dla kolejnych szybkich operacji. |
| 71 | Ograniczony ruch | Wspólna obsługa preferencji systemowej, bez wyłączania kotwiczenia. |
| 72 | Synchronizacja ruchu połączeń | Rozszerzenie wspólnego silnika o przewody GRAFU i migracji. |

Czas strukturalny i krzywa pochodzą z CSS. Kontroler w 3.2.90 przechowuje stan widoku i zakotwiczenia, odczytuje pozycje ekranowe i przelicza je na przewijanie w lokalnych pikselach CSS. Adaptery układów dostarczają cel oraz rezerwę przewijania. Wspólny rejestr animacji zastępuje efekt z tej samej klatki ekranu, a ograniczony ruch zachowuje działanie kamery.

### 1.6. Przeciąganie i upuszczanie

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 73 | Rozpoczęcie przeciągania | Jeden kontroler gestu. |
| 74 | Próg rozpoczęcia przeciągania | Wspólna wartość. |
| 75 | Punkt chwytu kafelka | Zachowanie miejsca złapanego przez użytkownika. |
| 76 | Miniatura przeciąganego elementu | Jeden generator podglądu. |
| 77 | Przeciąganie wielu elementów | Wspólna warstwa gestu z różnymi zasadami grupowania. |
| 78 | Prowadnica upuszczania | Wspólny styl wizualny. |
| 79 | Podświetlenie miejsca docelowego | Jeden komponent podglądu. |
| 80 | Niedozwolone upuszczenie | Wspólny sposób komunikowania odmowy. |
| 81 | Automatyczne przewijanie przy krawędzi | Dokończenie normalizacji istniejącego mechanizmu. |
| 82 | Przewijanie kółkiem podczas przeciągania | Identyczne zachowanie w obu trybach. |
| 83 | Anulowanie przeciągania | Jeden mechanizm czyszczenia stanu i podglądów. |
| 84 | Zakończenie przeciągania | Jeden cykl zatwierdzenia, kotwiczenia i animacji. |

Pozycje 73–77 wdrożono w 3.2.91. Wspólny kontroler Pointer Events ustala próg startu, zapamiętuje punkt chwytu i generuje podgląd. GRAF zamraża skład grupy w chwili rozpoczęcia ruchu. Podgląd sekwencji zawiera jej kafelki w kolejności, a w grupie mieszanej podświetlone są wszystkie przenoszone kafelki. Cele upuszczenia są walidowane zgodnie z regułami każdego modelu.

W 3.2.92 wskaźnik, przewijanie i zwolnienie gestu korzystają z tego samego resolvera celu. Prowadnice i oznaczenia odmowy czerpią ze wspólnych ról CSS. Po zwolnieniu wskaźnika kontroler czyści podgląd i przekazuje zatwierdzony cel do właściwej operacji. Kamera GRAFU przyjmuje ułamek wysokości chwyconego kafelka. SIATKA używa tego samego punktu chwytu i zachowuje granicę wybranego wiersza.

### 1.7. Minimapa i nawigacja

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 85 | Generator mini-kafelka | Jeden komponent. |
| 86 | Kolorystyka minimapy | Jedna definicja kolorów. |
| 87 | Odstępy mini-kafelków | Wspólne parametry tam, gdzie geometria pozwala. |
| 88 | Główny kafelek minimapy | Jeden sposób wyróżniania. |
| 89 | Aktualnie oglądany kafelek | Jednolity stan wizualny. |
| 90 | Kliknięcie mini-kafelka | Wspólny mechanizm nawigacji. |
| 91 | Dojazd kamery do wydarzenia | Jeden kontroler kamery. |
| 92 | Animacja dotarcia | Wspólny efekt podświetlenia. |
| 93 | Nawigacja z wyszukiwarki | Ten sam mechanizm co z minimapy. |
| 94 | Odsłanianie ukrytego wydarzenia | Wspólna obsługa filtrów i widoczności przed nawigacją. |

W 3.2.93 modele dostarczają sąsiedztwo i współrzędne, a wspólny renderer tworzy mini-kafelki i oznacza aktualny cel. GRAF i SIATKA korzystają z tych samych ról rozmiaru, koloru i odstępu. Wyszukiwarka i minimapa korzystają z jednego odsłonięcia kafelka oraz pomiaru dla obu osi. Minimapę można obsłużyć klawiaturą również po odsłonięciu ukrytego kafelka. Nowe zaznaczenie przerywa trwający dojazd, a efekt dotarcia jest przypisany bezpośrednio do kafelka.

### 1.8. Wspólna obsługa interakcji

| Nr | Element | Docelowe ujednolicenie |
|---:|---|---|
| 95 | Dodawanie wydarzenia | Wspólny cykl tworzenia, zaznaczania i edycji. |
| 96 | Usuwanie wydarzenia | Wspólny cykl usuwania i animacji. |
| 97 | Kopiowanie | Wspólna reprezentacja schowka. |
| 98 | Wycinanie | Wspólna obsługa stanu schowka. |
| 99 | Wklejanie | Wspólny cykl operacji, odrębny wybór miejsca zgodnie z modelem. |
| 100 | Dwuklik | Wspólny mechanizm rozpoznawania intencji użytkownika. |
| 101 | Menu kontekstowe | Jeden generator wspólnych poleceń i rozszerzeń właściwych dla modelu. |
| 102 | Zaznaczanie | Wspólny kontroler stanu zaznaczenia. |
| 103 | Wielokrotne zaznaczanie | Wspólna obsługa kolekcji zaznaczonych identyfikatorów. |
| 104 | Przywracanie fokusu | Jeden mechanizm po przebudowie DOM. |
| 105 | Obsługa klawiatury | Wspólny kontrakt nawigacji, Escape, Enter i skrótów. |
| 106 | Podpowiedzi | Wspólne nazwy operacji, bez zbędnych objaśnień. |
| 107 | Przeliczanie planszy | Wspólny harmonogram pomiarów i renderowania. |
| 108 | Zmiana rozmiaru okna | Wspólny cykl aktualizacji układu. |
| 109 | Zmiany ustawień wyglądu | Jeden mechanizm odświeżania geometrii po zmianie prezentacji. |

W 3.2.92 kolejność zaznaczonych wydarzeń, wybór podstawowy, schowek i skróty są wspólne. Dodawanie i wklejanie korzystają ze wspólnego zakończenia operacji, a zaznaczoną grupę usuwa jedna operacja historii. Wklejanie wybiera miejsce przez reguły danego modelu. Menu i powrót fokusu używają trwałych identyfikatorów. Rozmiar okna i ustawienia geometrii przechodzą przez ten sam cykl przeliczenia widoku.

## 2. Co już jest wspólne

Zachować istniejącą infrastrukturę zamiast przepisywać ją od podstaw:

| Element | Stan według audytu |
|---|---|
| Podstawowa zawartość kafelków | `tileMarkup()` |
| Etykiety przypięte do kafelków | `tagMarkup()` |
| Biblioteka etykiet | Wspólna |
| Podświetlanie etykiet | `styleSelected()` |
| Ikony SVG plus, minus, zamknięcie | Wspólny generator |
| Pasek ocen położenia | `placementProgressMarkup()` |
| Pastylki etykiet w podsumowaniach | `summaryTagMarkup()` |
| Podstawowe ustawienia kolorów | Wspólne zmienne CSS |
| Obudowa minimapy | W znacznej części wspólna |
| Wyszukiwarka | Wspólna |
| Notatnik | Wspólny |
| Wiki projektu | Wspólna |
| Analityka | Wspólny interfejs |
| Cele i postęp pisarski | Wspólne |
| Zapis i odczyt projektu | Wspólna infrastruktura |
| Historia cofania i ponawiania | Wspólna infrastruktura |
| Synchronizacja wielokartowa | Wspólna infrastruktura |
| Liczniki czasu | Wspólne |
| Nagłówek i stopka | Wspólne |

## 3. Różnice, których nie należy usuwać na siłę

| SIATKA | GRAF |
|---|---|
| Chronologia wynikająca z wierszy | Chronologia wynikająca z relacji |
| Równoczesność wynikająca ze wspólnego wiersza | Jawne wiązania równoczesności |
| Przenoszenie między komórkami | Przenoszenie z walidacją relacji |
| Podział rozdziału na granicy wiersza | Tworzenie rozdziału z zakresu wydarzeń |
| Układ oparty na siatce | Układ obliczany przez solver |
| Pionowa i pozioma orientacja | Układ grafowy |
| Brak konieczności prowadzenia przewodów w zwykłej SIATCE | Przewody reprezentujące relacje |

Nie utożsamiać złotych stref migracji ze zwykłymi przestrzeniami międzyrozdziałowymi. Mają inne znaczenie. Nie naruszać reguł równoczesności, ciągłości sekwencji, braku kolizji i odstępów wymaganych przez solver.

## 4. Docelowa architektura

```text
Drabinka Master
  Wspólne komponenty UI
  Wspólny system stylistyczny i Design Tokens
  Wspólne parametry matematyczne CSS/JS
  Wspólna kamera i animacje
  Wspólny kontroler interakcji
  Wspólna infrastruktura danych
       |                       |
       SIATKA                  GRAF
       Wiersze i komórki       Relacje i solver
```

Wspólny komponent otrzymuje dane i geometrię, których potrzebuje do wykonania swojej funkcji. Przykładowo pas wstawiania otrzymuje współrzędne i wysokość, niezależnie od tego, czy obliczył je solver GRAFU, czy mechanizm wierszy SIATKI. Nie tworzyć wspólnych komponentów, które jedynie opakowują dwie pełne, nadal powielone implementacje. Rozdzielać warstwę gestów, prezentacji i animacji od reguł modelu.

## 5. Osiem etapów wdrożenia (0–7)

| Etap | Zakres | Ryzyko | Status |
|---:|---|---|---|
| 0 | Centralizacja wartości CSS i wspólnych parametrów matematycznych CSS/JS: T01–T09, tokeny, zależności, most odczytu i audyt. Początkowo neutralna wizualnie. | Umiarkowane do wysokiego przy integracji geometrii | Regresja techniczna B6 zaliczona w 3.2.83 |
| 1 | System stylistyczny planszy: kolory, tła, obrysy, odstępy, geometria, hierarchia warstw CSS. | Niskie | Zakończony w 3.2.85 |
| 2 | Rozdziały i szyna: plusy, podgląd wstawiania, granice, tła rozdziałów i przestrzeni. | Niskie do umiarkowanego | Zakończony po weryfikacji w 3.2.89 |
| 3 | Panele, wątki i kafelki: wspólne komponenty HTML, generatory i stany wizualne. | Umiarkowane | Zakończony w 3.2.89 |
| 4 | Kamera i animacje: jeden kontroler, polityka kotwiczenia, wspólny cykl animacji. | Wysokie | Zakończony w 3.2.90 |
| 5 | Przeciąganie i interakcje: gesty, upuszczanie, schowek, zaznaczanie, klawiatura. | Wysokie | Zakończony w 3.2.92 |
| 6 | Minimapa i nawigacja: wykorzystanie wspólnej kamery i komponentów. | Umiarkowane | Zakończony w 3.2.93 |
| 7 | Usunięcie pozostałości starych implementacji: zbędnych selektorów, nadpisań CSS, funkcji, zmiennych i nieaktualnych ścieżek wykonania. | Zależne od zakresu | Zakończony w 3.2.94 |

Etap 1 wykorzystuje wspólne reguły tła, ramy i początku sekcji, wzoru prowadnic, stylu pola OPIS, aplikacji odstępów oraz warstwy szyny. Kontrakt lokalnych parametrów sprawdza `--board-design-tokens`. W etapie 2 wspólny styl sekcji określa tło rozdziału lub przerwy oraz linię jej początku w obu planszach. Zachowuje geometrię sekcji po zwinięciu rozdziału w SIATCE lub panelu bocznego w GRAFIE.

Etap 3 rozwija wspólny generator kafelka i nagłówka wątku. Prowadnice korzystają z jednego generatora i wzoru, a podsumowania z jednego układu treści, liczników i obsługi pustej sekcji. Kolejność wydarzeń w oznaczeniu kafelka dostarcza dany model.

## 6. Standard QA i kryteria odbioru

Do obecnych testów dodać testy równoważności GRAFU i SIATKI. Samo potwierdzenie, że element istnieje lub operacja działa, nie wystarcza. Testować rzeczywisty wygląd, zachowanie oraz współdzielenie implementacji.

- Rzeczywiste kolory i piksele, również w obrębie szyny; brak przerw w pasie podglądu.
- Obliczone właściwości CSS i geometrię komponentów, w tym marginesy, obrysy, promienie, odstępy i separatory.
- Kolejne klatki animacji, nie tylko stan końcowy. Sprawdzić rzeczywisty ruch otoczenia i odchylenie kotwicy w pikselach.
- Kolejne szybkie operacje, przerwanie animacji, zachowanie fokusu i ruch ograniczony przez ustawienia systemowe.
- Kombinacje stanów wizualnych, oba motywy, tryby kompaktowe i orientacje SIATKI, różne szerokości okna.
- Puste, małe i rozbudowane projekty, w tym FENIKS, puste wątki i przestrzenie międzyrozdziałowe.
- SIATKĘ podczas migracji i poza nią; zachowanie złotych stref i przewodów.
- Dodawanie, usuwanie, edycję, wklejanie, przeciąganie, podział rozdziału, nawigację i odtwarzanie historii.
- Zachowanie danych, integralność relacji i historii operacji; brak niezamierzonych zmian w solverze.
- Brak ponownego dublowania wspólnych komponentów; kontrola wszystkich odwołań przed usunięciem starych funkcji i klas.

Dodatkowe obowiązkowe testy etapu 0 i dalszych etapów:

- Porównanie bazowych zrzutów i obliczonych właściwości CSS przed i po tokenizacji, przy identycznych danych, motywach, ustawieniach, szerokościach i trybach. Różnice dokumentować; nie uznawać niezamierzonej zmiany wyglądu za normalizację.
- Kontrolowane zmiany pojedynczych tokenów (np. grubość obramowania, padding, szerokość kolumny, odstęp, rozmiar ikony, czas animacji). Sprawdzić oczekiwaną propagację do wszystkich zależnych elementów oraz brak wpływu na niezależne elementy.
- Porównać wartości używane przez JS z obliczoną geometrią DOM, z uwzględnieniem kontekstu, jednostek i subpikseli. Testować `calc()`, aliasy, skalowanie, motywy, zmianę rozmiaru, tryby kompaktowe i unieważnianie bufora.
- Testy jednostkowe wzorów i czystych algorytmów z wstrzykiwanymi parametrami, w tym przypadki graniczne, nieprawidłowe wartości oraz minimalne odstępy solvera. Sprawdzać zgodność układu kafelków, przewodów, minimapy, hit testingu i kotwiczenia.
- Kontrola wydajności: nie wprowadzać seryjnych synchronicznych pomiarów DOM, nadmiernych przeliczeń layoutu ani regresji płynności. Porównać przed/po na tym samym projekcie testowym.
- Statyczna kontrola nowych powielonych wartości, niedozwolonych literałów, niezdefiniowanych tokenów i cykli zależności. Każdy wyjątek opisać znaczeniem i powodem; nie wymuszać sztucznej tokenizacji wszystkich liczb.

Bramy każdego wydania zgodne z dotychczasowymi zasadami projektu: kompletność HTML, składnia JavaScript, faktyczne uruchomienie aplikacji, testy zmienianych funkcji i regresji, integralność ZIP, identyczność bajtowa samodzielnego HTML oraz HTML w ZIP-ie. Wydanie zawiera dwa standardowe pliki (HTML i ZIP bez node_modules). Plan aktualizuje się wewnątrz ZIP-a, bez osobnego raportu do pobrania.

Nie deklarować testów, których nie wykonano. Wyraźnie odróżniać testy z symulowaną pamięcią od rzeczywistego IndexedDB. Nie poświęcać bezpieczeństwa danych na rzecz normalizacji UI.

