# Reguły projektu

## Polityka wersjonowania i odpowiedzialność za wydania

- Numer kolejnego wydania wybiera samodzielnie agent AI odpowiedzialny za rozwój aplikacji. Użytkownik deleguje tę decyzję i nie musi zatwierdzać numeracji. Reguła obowiązuje także kolejnych agentów.
- Stosować wyłącznie trzy nieujemne liczby całkowite w formacie `MAJOR.MINOR.PATCH` (np. `1.0.0`), zgodnie z zasadami wersjonowania semantycznego (SemVer) dostosowanymi do aplikacji. Bez czwartego członu, oznaczeń alfa/beta/RC, metadanych build i zer wiodących. Prefiks `v` w nazwie pliku lub etykiecie jest dopuszczalny, nie stanowi członu numeru.
- `PATCH`: poprawki błędów, bezpieczeństwa, wydajności i refaktoring zachowujące dotychczasowe zachowanie oraz kompatybilność. `MINOR`: nowe funkcje zgodne wstecz; wyzerować PATCH. `MAJOR`: zmiany niekompatybilne (np. w obsługiwanym formacie danych lub kontrakcie działania); wyzerować MINOR i PATCH. Oceniać rzeczywisty wpływ zmian, w tym możliwość odczytu danych i migracji, a nie liczbę zmian lub ich rozmiar.
- Nie ma limitu 99 dla żadnego członu: po `2.2.99` poprawkowe wydanie może mieć numer `2.2.100`. Nie zwiększać MINOR ani MAJOR wyłącznie z powodu przekroczenia progu liczbowego lub zakończenia etapu prac. Numer wersji nie zastępuje bramy jakości ani nie jest dowodem stabilności.
- Nie zmieniać numeru opublikowanego wydania ani jego kodu pod tym samym numerem. Aktualizacja samych reguł lub notatek, bez zmiany aplikacji, może być przekazana jako osobno oznaczony pakiet dokumentacyjny z zachowaniem bieżącego numeru aplikacji.
- Przy każdym nowym wydaniu uzgodnić numer w źródłach, metadanych pakietu, wygenerowanym HTML i nazwach plików wydania. Zachować historyczne numery w raportach i materiałach dowodowych. Sprawdzić zgodność podczas bramy wydania i odnotować wybór numeru w dokumentacji. Wcześniej zaproponowane numery przyszłych wydań są orientacyjne i nie wiążą agenta.

## Pozostałe reguły projektu

- Ujednolicać style elementów pełniących tę samą funkcję w całym projekcie. Przed dodaniem stylu sprawdzić istniejące komponenty, klasy i tokeny. Jeżeli odpowiedni styl już istnieje, użyć go ponownie lub rozszerzyć u źródła. Wszystkie menu korzystają ze wspólnej typografii nagłówków, stylu wierszy i poziomych separatorów między grupami.

- Wizualizacje GRAFU i SIATKI nie mają zewnętrznych obramowań. Zasada obejmuje także podglądy migracji, tworzenia projektu, relacji, minimapy i ilustracje samouczka. Linie siatki, połączenia i oznaczenia wewnątrz wizualizacji pozostają częścią diagramu.

- F09: komunikaty tekstowe bez akcji i podpowiedzi nie przechwytują wskaźnika, także przy nakładaniu na minimapę. Menu zachowuje interaktywną warstwę nad minimapą. `--floating-layer-hits` obowiązkowe w `test:board`: kontrolowane nakładanie istniejących elementów, rzeczywisty hit-test, kliknięcie zamykające minimapę i zachowanie czasu życia komunikatu. Nie obniżać rangi malowania komunikatów dla naprawy hit-testu.

- T05/T06/F16: `dmCssText`, `dmCssLength`, `dmCssNumber`, `dmCssTime` akceptują opcjonalny element. `dmWithCssSnapshot(run,element)` zachowuje synchroniczny bufor leniwy dla aktywnego kontekstu: zagnieżdżenie w tym samym elemencie współdzieli odczyty, inny element otrzymuje osobny bufor, powrót i wyjątek przywracają poprzedni; jawny odczyt poza aktywnym kontekstem odczytuje bieżącą wartość. Kontekst domyślny bez snapshotu to dokument. Most długości obsługuje wyłącznie bezwzględne CSS px, w tym obliczone wyrażenia; sondę absolutnych wyrażeń i jej techniczną bazę pozostawiono na korzeniu. W minimapie pozycje i rozmiary diagramu czytać w kontekście istniejącego canvasu, a rozmiar, margines i uchwyt okna w kontekście panelu. Lokalne role pochodne muszą mieć deklaracje w tym samym kontekście, ponieważ odziedziczone custom properties zachowują wcześniej rozwiązane aliasy. Nie dodawać ustawień użytkownika ani nowej skali dla samej próby. Obowiązkowy `--contextual-tokens` w `test:board`.

- F09/F11/F20: animacje GRAFU przeliczają pozycje i rozmiary z viewportu na lokalne CSS px przez faktyczny CSS zoom; również przejścia paneli, ścieżki SVG, zakres widoczności i przesunięcie zanikającej warstwy. Porównanie wysokości dla reflow używa zapisanej wysokości layoutu, nie DOMRect w pikselach ekranowych. Zanikające SVG korzysta z `dmMakeVisualOnly`, bez kluczy aktywnych przewodów; aktywna warstwa jest jednoznaczna. Obowiązkowy `--structural-motion-zoom` w `test:board`: 80/100/125%, oba motywy, rzeczywiste animacje i końce ścieżek, filtr widoczności, anulowanie, reduced-motion.

- F09–F12: menu notatek w powiększonym notatniku montować w kontekście modala, ponad panelem (lokalna ranga 4), nie pod globalną warstwą dialogu. Zwykłe menu pozostaje na globalnej warstwie menu. Obowiązkowy `--layer-motion-icons` w `test:board`: rzeczywisty hit-test, kliknięcie edycji, Escape, tło modalne, dwa cienie, animacja notatnika i ikony SVG w obu motywach. Nie uznawać samego DOM ani z-index za dowód klikalności.

- F06/F08/F13/F14/F17: obowiązkowy `--board-token-geometry` w `test:board`. Sprawdzić rzeczywiste szerokości wątków i fonty przy zmianie preferencji oraz powrocie, odrębną szerokość komórki czasu SIATKI poziomej, obrysy i przewody SVG oraz typografię produkcyjnej sceny PDF notatek. Sonda nie zastępuje testu eksportu ani pikseli.

- B5: statyczne mieszanki kolorów CSS mają jedną wagę z zatwierdzonej skali, drugą jako dopełnienie. Nie obchodzić przez calc z literałem, nowe aliasy ani domyślne 50%. Istniejące ciągłe wagi danych i preferencji są odrębne. Nie definiować ani nadpisywać bazowych skal w późniejszych arkuszach, nie dodawać aliasów w rodzinach baz palety i intensywności. `--token-propagation` obowiązkowe w `test:board`: rzeczywisty most CSS–JS, zmiana parametrów i powrót, geometria minimapy obu modeli; negatywna kopia ze stałymi krokami musi FAIL.


- Test dymny mutacji jest obowiązkową fazą `yarn test`, obok pełnej mutacji Strykera. Adaptery regenerować z aktualnego HTML; każda mutacja wymaga zaliczonej próby bazowej i wskazanego niezaliczonego testu, nie dowolnego błędu procesu. Brak mutacji lub dopasowanego testu jest błędem QA, nie podstawą do zmniejszenia mianownika.

- W GRAFIE podgląd wstawiania sekwencji dotyczy tylko czystej sekwencji. Grupa mieszana oznacza wszystkie przenoszone kafelki, bez prowadnicy wstawiania; zmiana strefy nie zmienia kolejności i nie jest blokowana przez położenie wskaźnika wewnątrz innej sekwencji. Anulowanie lub odrzucenie ruchu pozostawia model bez zmian. `--graph-mixed-groups` oraz `--navigation-contract --smooth` obowiązkowe w `test:board`; płynny skok mierzyć do stabilnego zakończenia, również po przebudowie DOM.

- Sekcje ustawień, analityki, celów, notatek i wiki mają wspólną recepturę powierzchni i ram, podsekcje wspólne tło; zachować uzasadnione lokalne wcięcia. Obowiązkowy `--shared-surfaces` w `test:board` sprawdza niezależne kolory, geometrię i rzeczywiste piksele, także przy fokusie pola celów.

- Nagłówki ustawień, analityki, notatek i encyklopedii korzystają ze wspólnej geometrii, z zachowaniem lokalnych obramowań i wyrównania. Obowiązkowy `--shared-headers` w `test:board` sprawdza oba motywy, trzy szerokości, tryby notatnika oraz widoczność ikon.

- Wyszukiwarka i minimapa korzystają ze wspólnego odsłonięcia i kamery. Wyszukiwarka wybiera wydarzenie i kotwiczy jego początek na 34% wysokości/40% szerokości widoku; minimapa centruje bez zmiany wyboru. GRAF mierzy po zakończeniu layoutu, oczekujący skok nie może nadpisać nowszego wyboru lub renderu. Zachować granice scrolla, CSS zoom i reduced-motion. Obowiązkowy `--navigation-contract` w `test:board`.

- Zwykły wybór Ctrl/Meta zachowuje kolejność zaznaczeń; centrum minimapy odpowiada ostatniemu pozostającemu w wyborze kafelkowi, a odznaczenie ostatniego zachowuje ostatni punkt odniesienia. Wybór pary do relacji GRAFU zachowuje odrębne reguły. Odczyt wyszukiwarki i minimapy nie dopisuje pustych komórek. Obowiązkowy `--selection-contract` w `test:board`.

- Podgląd wstawiania pustego rozdziału: wspólny pas przez całą planszę i szynę, istniejąca receptura tła SIATKI, przerywane krawędzie 1 px, bez dodatkowego tekstu lub symbolu, nie modyfikuje modelu. `--insertion-preview` obowiązkowy w `test:board`; geometria celu oraz podgląd grupy pozostają właściwe danemu modelowi.

- Wspólny kontroler gestu planszy i resolver celu dla podglądu, przewijania i upuszczenia. Czyszczenie po anulowaniu i odrzuceniu jest wspólne, a reguły ruchu zależą od modelu. Podgląd nie może zapisywać pustych komórek w modelu. Test `--dnd-contract` jest obowiązkowy w `test:board`. Docelowe granice paneli wynikają z geometrii układu. Ponowne przeliczenie w ruchu musi zachować wyrównanie.
- Neutralne granice rozdziałów i przerw: 1 px tylko na początku sekcji, wspólny kolor ramy; opis, plansza i podsumowanie wyrównane. Krawędzie szyn i paneli 2 px, bez nawarstwiania obrysów. Przewody relacji zachowują funkcjonalną geometrię (kierunkowe 4→1 px, równoczesność 2 px). Obowiązkowy test pikselowy `--section-divider-pixels` w `test:board`.

- OPIS i PODSUMOWANIE GRAFU oraz SIATKI przynależą wizualnie do konkretnego rozdziału lub przerwy: jednakowe granice pionowe i tło sekcji. Pole opisu wypełnia dostępną wysokość własnego rozdziału, nie viewportu. Zaznaczenie rozdziału nie zastępuje paneli innych sekcji. Nie dodawać danych opisu przerwy GRAFU bez osobnej decyzji. Obowiązkowy test `test:board` sprawdza każdą parę paneli, ich granice i edycję opisu.

- Interfejs nie generuje znaku U+00B7 ani U+2014. Nie używać ich jako separatorów, zastępników ani dekoracji. Treści wprowadzane przez użytkownika nie są modyfikowane.
- W tabelach i listach oznaczenie wątku lub numer rozdziału oraz jego nazwa mają osobne kolumny.
- Legenda kolorystyczna musi zawierać znacznik odpowiadający dokładnie kolorowi na wykresie.
- Pole edytowalne ma tło identyczne z paskiem wyszukiwania, bez widocznego obramowania poza edycją. Każdy wybór z listy ma stale widoczną ikonę rozwijania.
- Cele i postęp zapisują się automatycznie, bez dodatkowego przycisku. Nie odświeżać formularza podczas wpisywania. Nie zapisywać niepoprawnych wartości.
- Stosować istniejące komponenty, odstępy, ikonografię SVG i style. Minimalna ilość tekstu, jednoznaczne tytuły i jednostki.
- Każde przekazanie projektu: trzy aktualne pliki z linkami na końcu odpowiedzi: samodzielny HTML, ZIP developerski/QA bez zainstalowanych zależności (HTML identyczny bajtowo) i aktualne PRZEKAZANIE.md z zasadami, decyzjami, stanem etapów, dowodami i następnym krokiem. Ten sam dokument przekazania w ZIP. Aktualizować go w miejscu, bez przyrostu historii. Odpowiedź krótka: etap i brama spośród wszystkich etapów, co faktycznie wdrożono, istotne ograniczenia, trzy linki. Nie wypisywać zbędnych raportów w czacie. Główny plik dla użytkownika to `PRZEKAZANIE.md` bez numeru wersji w nazwie, w katalogu głównym repozytorium obok `index.html`. Przy każdej aktualizacji przekazania odświeżyć tę kopię i sprawdzić jej zgodność bajtową z bieżącym dokumentem. W odpowiedzi linkować do kopii obok `index.html`.

- Tytuł osi pionowej obrócony o 90 stopni, po lewej stronie podziałki, bez kolizji z liczbami.
- Paski rankingowe mają wspólny początek i szerokość szarego tła pełnej skali; wypełnienie proporcjonalne do wartości.

- Zakaz tekstów instruktażowych i objaśniających w normalnym interfejsie, w tym na pasku migracji. Nie powtarzać oczywistego działania kontrolek ani zasad obsługi planszy. Jeśli wyjaśnienie jest naprawdę potrzebne, użyć ikony informacji z krótkim dymkiem przy właściwej etykiecie. Wyjątek: niezbędne komunikaty błędów, bezpieczeństwa danych i potwierdzenia operacji destrukcyjnych oraz samouczek.
- Wspólne rozmiary przycisków ikonowych i ikon: 34 × 34 px oraz 18 × 18 px, spójne odstępy i wcięcia nagłówków. Ikony są SVG, nie literami. Przełączniki binarne w ustawieniach mają formę toggle. Nagłówki grup są wyraźne, nie udają podpisów pomocniczych.
- Intensywność ocen, wątków i kafelków oraz etykiet jest niezależnym ustawieniem wyglądu. Nie zmieniać zapisanych kolorów projektu.
- Import JSON jest dostępny także w demonstracji. Przed zastąpieniem własnego projektu z niezapisanymi zmianami zaoferować eksport kopii JSON, import bez zapisu i anulowanie. Nie nadpisywać projektu przed potwierdzeniem. Nie eksportować danych demonstracji zamiast własnych danych.

- Geometria nagłówka desktop: wysokość 55 px, przyciski 34 × 34 px, ikony 18 × 18 px, odstęp 7 px, prawy margines 12 px, górny 10 px. W szerokościach do 620 px: przyciski 29 × 29 px.
- Kliknięcia wskaźnikiem nie mogą tworzyć obwódki focus, także przy automatycznym przeniesieniu fokusu. Zachować czytelny neutralny wskaźnik nawigacji klawiaturą i rzeczywiste stany przełączników.

- Lista kategorii w statystyce etykiet: wysokość, font, obramowanie, padding i kolory takie jak pole wyszukiwania etykiet. Lista wyrównana do prawej krawędzi, szerokość do 240 px i nie więcej niż 48% nagłówka. Paski rankingu zajmują pozostałą część wiersza; kolumna nazw maksymalnie 260 px na desktopie.

- Ikona przełącznika o co najmniej trzech stanach ma mały numer aktualnego stanu (od 1), aktualizowany na podstawie rzeczywistego stanu, bez zmiany geometrii przycisku. Przełączniki dwustanowe bez numeracji.
- Każda sekcja ma tło odróżniające ją od powierzchni nadrzędnej; podsekcje mają kolejny poziom tła. Używać wspólnych zmiennych kolorystycznych obu motywów, bez losowych kolorów.

- Numer aktualnego stanu przylega do prawej i dolnej krawędzi przycisku, z promieniem narożnika zgodnym z przyciskiem. Nie wystaje poza obrys.

- W tabelach celów i postępu stosować nagłówki „Cel”, „Aktualnie” i „%” (bez dopisku przy znaku procentu).

- W rankingu etykiet liczby wyrównane do lewej w osobnej kolumnie; odstęp od scrollbara minimum 8 px.

- Etykiety w podsumowaniu korzystają z tego samego wyboru i podświetlenia kafelków co biblioteka etykiet. Zliczanie wątków i etykiet jest wspólne dla obu plansz; PDF korzysta z tej samej agregacji, lecz zachowuje własny wybór zakresu i układ.

- Wszystkie tabelaryczne rankingi i listy statystyk mają wspólne poziome separatory wierszy, odstępy i wyrównanie. W nagłówku analityki nie powtarzać nazwy projektu. Nagłówki procentowe wyłącznie „%”.

- Obramowane neutralne przyciski na ciemnej powierzchni mają stonowane granatowe tło i obrys według wzorca 3.0.0, bez silnego rozjaśniania bielą. Dotyczy wszystkich neutralnych przycisków z otoczką, w tym dialogów, narzędzi, ustawień i notatnika; w jasnym motywie używać jasnego odpowiednika, a na ciemnym toolbarze tego samego granatu. Zachować odrębność aktywnego wyboru, sygnałów błędu, kolorów danych, kontrolek bez otoczki i stanów niedostępnych. Obowiązkowy `test:buttons` sprawdza niezależny wzorzec RGB, piksele i hover.

- Oba paski statusu zapisu mają niezależne stany i zawsze czytelne kolory: pending/dirty pomarańczowy, error czerwony, clean zielony, w obu motywach. Obowiązkowa regresja QA porównuje obliczone kolory, rzeczywiste piksele i kontrast tekstu (minimum 4,5:1), także przy różnych stanach obu pasków. Wzorzec RGB jest niezależny od testowanych tokenów CSS; świadoma zmiana palety wymaga aktualizacji wzorca, nie automatycznej akceptacji.

- Liczniki stopki: Łącznie = czas aktywnej karty (także bezczynność), Czas pracy = dotychczasowy czas aktywności, Sesja = czas pracy bieżącej sesji. Zatrzymanie po utracie fokusu; metadane zegara nie oznaczają zmiany fabuły.

- Tabele statystyk: wspólne zmienne CSS dla linii wiersza, paddingu, fontu, wysokości linii i paska. Nagłówki i przyklejone kolumny mają tło sekcji; tylko dane mapy aktywności otrzymują kolor zależny od wartości.

- Nagłówki sekcji ustawień, statystyk i celów mają wspólny styl CSS: wielkie litery, 14 px, grubość 700, jednakowe wcięcia, bez poziomej linii między tytułem a treścią. Separatory rekordów pozostają.

- Ustawienia i analityka korzystają ze wspólnych odstępów poziomych: zewnętrzny 22 px, wewnętrzny 19 px (plus obramowanie 1 px); na małych ekranach oba po 10 px. Tytuły i treść na wspólnej linii. Rezerwa na scrollbar nie jest częścią wcięcia sekcji.

- FENIKS jest odrębną sesją w pamięci. Wejście bez potwierdzenia, bez wymuszonego zapisu lub odczytu projektu roboczego; rozpoczęte normalne zapisy mogą się dokończyć. Powrót bez przeładowania odtwarza model i historię projektu roboczego; odświeżenie otwiera zapisany projekt roboczy. Import pozostaje jawną operacją zastąpienia.
- Podsumowanie liczby wydarzeń, wątków i rozdziałów to osobna pełnowymiarowa sekcja w przewijanej siatce analityki, ze wspólnym stylem sekcji.

- Brama wydania: sprawdzić końcówkę HTML, składnię JS, uruchomienie aplikacji oraz zgodność bajtową samodzielnego HTML i kopii w ZIP. Obowiązkowe `test:board` i `test:footer` w głównym QA: sprawdzać geometrię i kolory w rzeczywistym DOM, widoczność kafelków na pikselach, dane podsumowań względem modelu oraz eksport PDF.

- Integralność zapisu: każda nowa migawka i jej kopie historyczne mają sumę kontrolną całego projektu (nie podpis kryptograficzny). Rekordy starszego formatu bez sumy są odczytywane; niepoprawna suma wyklucza automatyczne przyjęcie danych. Wybierać poprawną kopię; archiwizować uszkodzony oryginał przed zastąpieniem.
- Odczyt poprawnego zapisu nie tworzy nowej rewizji fabuły. Liczniki czasu są zapisywane osobno, z identyfikatorem projektu; czas nie może promować starszej migawki. Synchronizować brakujące i starsze kopie tylko na podstawie zweryfikowanych danych.
- Zachowywać poprzednią migawkę przy błędzie zapisu lub braku miejsca. Zgłaszać błąd IndexedDB nawet przy udanej kopii awaryjnej; bez Web Locks tworzyć kopię lokalną dopiero po zatwierdzeniu transakcji IndexedDB. Stosować ścisłą trwałość transakcji, jeśli przeglądarka ją obsługuje.
- Zatwierdzić aktywną edycję przed opuszczeniem strony; ostrzeżenia o realnym zagrożeniu utraty danych pozostają aktywne. Nie zastępować treści z innej rewizji bez wykrycia konfliktu. Nie obiecywać trwałości pamięci przeglądarki ani potwierdzenia zapisu pliku wyłącznie na podstawie zlecenia pobrania.

- Jedna migawka jednej zatwierdzonej zmiany ma jeden znacznik rewizji, wspólny dla IDB i localStorage. Bez IDB nie powtarzać udanego synchronicznego zapisu.
- Sanitizer odrzuca całe poddrzewa spoza przestrzeni nazw HTML, nie przenosi ich tekstu ani potomków HTML. Zwykły tekst zachować.
- Zmiana wysokości kafelka wskutek ustawień widoku wymaga ponownego przeliczenia istniejącego układu grafu i przewodów, bez zmiany danych ani solvera.
- Nie zakładać współdzielenia storage między odrębnymi adresami file://. Przed zmianą wersji zachować sprawdzony eksport JSON.

- Eksport i pobieranie plików JSON wyłącznie na wyraźne polecenie użytkownika. Nie tworzyć automatycznych plików, nie wybierać folderu za użytkownika, nie usuwać jego kopii. Wewnętrzny autozapis i migawki pamięci przeglądarki pozostają niezależne od ręcznego eksportu.
- Wszystkie ścieżki zapisu projektu (edycja, import/reset, zmiana typu, metadane ręcznego eksportu) korzystają ze wspólnej rewizji dla obu magazynów. Potwierdzenie starszej rewizji nie potwierdza najnowszej.
- Przy synchronizacji z inną kartą nie zastępować lokalnej nieutrwalonej rewizji. Ostrzegać o konflikcie i pozostawić obie wersje bez nadpisania. Po utracie istniejącego połączenia IDB w zdarzeniu versionchange nie tworzyć rewizji ze starego modelu i blokować dalszy autozapis do ponownego otwarcia.

- Wszystkie widoczne teksty stopki są wielkimi literami, również prefiks wersji, nazwisko autora, prawa licencyjne, etykiety liczników i statusy zapisu. Zmiana wyłącznie prezentacyjna; nie modyfikować treści licencji ani danych. Cztery niezależne przełączniki w Ustawieniach / Liczniki stopki ukrywają prezentację czasu (łącznie, praca, sesja, czas od zmiany JSON), nie zatrzymują zegarów, nie tworzą rewizji fabuły. Wskaźniki zapisu i ostrzeżenia pozostają widoczne; preferencje są globalne dla obu typów, także z demonstracji.
- Kopie awaryjne: pokazywać odrębne rewizje i źródła danych, status sumy kontrolnej, odrzucone kopie historyczne oraz różne dane o równym stemplu. Scalać tylko identyczną treść z równym znacznikiem, nie ukrywać różniących się kopii. Odczyt diagnostyczny nie zastępuje projektu. Pobranie JSON wyłącznie ręcznie; przywrócenie przez istniejący potwierdzany import.

- Porządkowanie CSS: nie zmieniać wyglądu przez przypadek. Zachować kolejność kaskady, specyficzność, fallbacki, pseudoklasy i warunki @media/@supports. Nie usuwać na podstawie samego wyszukania klasy w źródle lub braku pokrycia; uwzględniać szablony i dynamiczne klasy JS (np. track-preview i label-preview). Powtórzony selektor z innymi wartościami nie oznacza automatycznie duplikatu. Porównywać obliczone style i geometrię w obu motywach oraz różnych szerokościach i stanach.

- Porządkowanie JS: usuwać wyłącznie wiązania bez odwołań po analizie zakresów, eksportów, szablonów i dynamicznych wywołań; inicjalizator nie może mieć potrzebnych skutków ubocznych. Nie usuwać aktywnej logiki ani testów wyłącznie na podstawie braku pokrycia. Oddzielić porządki od refaktoringu funkcjonalnego i analityki.

- Silnik analityki oblicza tylko dane używane przez aktualne moduły. Nie przywracać usuniętych miar i kontrolek dla utrzymania historycznej liczby testów. Wycofane testy dokumentować i archiwizować, zachowując niezależne testy aktualnej funkcjonalności i porównanie z poprzednim kodem.

- Normalizacja HTML/SVG: wspólne generatory dla identycznego znacznika i tych samych atrybutów, bez wymuszania wspólnej geometrii odmiennych ikon. Generatory dmMenuIcon/dmToolIcon przyjmują tylko statyczne ścieżki z kodu, nigdy niezweryfikowane dane projektu. Zachować klasy, atrybuty dostępności, selektory zdarzeń i istniejące funkcje. Weryfikować pełny DOM ikon w obu motywach; dynamiczne style i SVG wykresów nie są kandydatami do mechanicznego łączenia.

- Architektura CSS: oznaczenia B01–B10 opisują istniejące ciągłe strefy kaskady, a nie niezależne moduły. Zachować kolejność reguł i warunków. Usuwanie wcześniejszych deklaracji tylko dla identycznego selektora/warunku i nazwy właściwości, z udowodnionym późniejszym nadpisaniem o wystarczającym priorytecie; nie naruszać fallbacków, zmiennych zależnych od motywu ani warunków. Własne właściwości niezarejestrowane rozpatrywać jako strumienie tokenów. Nie usuwać `!important` z aktywnej deklaracji tylko w celu obniżenia licznika. Zachować rejestr usuniętych deklaracji i porównywać geometrię, computed style i zrzuty.

- Od v2.2.97 źródłem aplikacji jest `src/`, nie dystrybucja `app/Drabinka_Master.html` ani adaptery `generated/`. Manifest określa kolejność stref CSS i fabryk JS; fragmenty pozostają częścią jednego klasycznego skryptu, nie są oddzielnymi ESM. Build musi być deterministyczny, bez minifikacji i bez zewnętrznych zależności; chronić wcześniejszy HTML przed nieudanym składaniem, sprawdzać kompletność i składnię. `--check` nie zapisuje plików i ma blokować QA przy rozbieżności. Każde wydanie trzy pliki, w tym aktualne przekazanie; kopia HTML w ZIP i samodzielny HTML muszą być bajtowo identyczne. Testy budowania z usterkami źródeł prowadzić w katalogach tymczasowych. Build nie jest operacją na projekcie użytkownika.

- Od v2.2.98: rozliczaj każde zdarzenie aktywności, ale nie przebudowuj stopki dla każdego pointermove/wheel/scroll; istniejący zegar 1 s odświeża wyświetlanie, edycje i statusy zapisu nadal aktualizują się bezpośrednio. Nie zmieniaj limitu bezczynności i okresu utrwalania. Nie zapisuj identycznego tekstu/atrybutów ponownie. Wydajność oceniaj przez pomiary, nie samą liczbę linii. Krótki pomiar pamięci nie dowodzi braku wycieków.

- Nie uznawać pakietu za pełną regresję ani stabilne wydanie na podstawie samych testów natywnych i atrap magazynów. Wersja stabilna wymaga weryfikacji krytycznych ścieżek rzeczywistego storage. Zachowywać również nieudane przebiegi QA i przyczynę korekty testów.

## Synchronizacja wielokartowa

- Docelowo jeden wspólny stan każdego projektu (GRAF i SIATKA pozostają osobnymi projektami) oraz niezależne widoki w kartach. Zatwierdzone zmiany mają aktualizować pozostałe karty bez przeładowania dokumentu. Nie synchronizować przewijania, powiększenia, zaznaczenia ani filtrów; demonstracja FENIKS pozostaje odizolowana.
- Od 2.3.0: pasywny odbiorca odczytuje zweryfikowane rekordy po komunikacie BroadcastChannel lub zdarzeniu storage. Komunikat jest wyłącznie sygnałem odczytu, a nie źródłem treści. Nie przejmować blokady zapisu, nie tworzyć rewizji ani nie publikować ustawień widoku przy takim odczycie. Aktywny slot zastosować na końcu, bez await pomiędzy zmianą jego modelu i renderem. Koordynować odczyt z przekazaniem fokusu, ponownie sprawdzać możliwość zastosowania po operacjach asynchronicznych. Odbiorca nie nadpisuje niezakończonej edycji, dialogu lub gestu; odroczyć odczyt i ponowić, gdy to bezpieczne. Podgląd analityki odświeża referencję modelu i wyniki bez zamykania dialogu.
- Na pierwszym etapie pozostaje istniejące przejmowanie prawa zapisu przez aktywną kartę oraz istniejące wykrywanie konfliktów; nie utożsamiać tego z bezpieczną równoczesną edycją. Następnie opracować ochronę i rozwiązywanie konfliktów na poziomie operacji, historię cofania/ponawiania wspólną dla kart, liczniki bez podwójnego naliczania, statusy zapisu i rzeczywiste testy dwóch kart, awarii i migracji. Nigdy ciche nadpisywanie lokalnych zmian, nigdy automatyczny eksport JSON.
- Nie obiecywać synchronizacji między plikami/adresami, profilami i przeglądarkami bez wspólnej przestrzeni storage. Nie deklarować stabilności na podstawie testów z atrapami; wersja 2.3.0 oznacza nową funkcjonalność, a nie przejście bramy rzeczywistego zapisu.

- Od 2.3.1: identyfikacja rewizji obejmuje rzeczywistą sumę kontrolną treści również w starszym zapisie bez sumy. Nie omijać kontroli rewizji tylko dlatego, że identyfikator pisarza jest własny. Dwie poprawne bieżące migawki o tym samym znaczniku i różnej treści blokują zapis danego projektu przy starcie i synchronizacji; zachować oba rekordy, pokazać istniejące kopie awaryjne, nie wybierać automatycznie zwycięzcy. Przy szybkim przełączaniu fokusu grant i odczyt muszą odpowiadać aktualnej generacji przejęcia. Sprawdzać aktualność po await i zwalniać nieaktualną blokadę. Zachować aktywny model jednego pisarza do czasu wdrożenia i przetestowania bezpiecznego scalania operacji.


- Od 2.4.0: pierwsza, ograniczona funkcja automatycznego scalania trójstronnego (wspólna zweryfikowana baza, lokalny model, zatwierdzona obca migawka). Tylko aktywny slot i po przejęciu blokady Web Locks, bez otwartych edytorów/dialogów/gestów, oczekujących zapisów lub napraw. Pasywny odbiorca zachowuje lokalną edycję i nigdy nie zapisuje scalenia. Wymagane zgodne, poprawne bieżące rekordy IDB i localStorage oraz dowód bazy w aktualnym rekordzie lub historii IDB. Obca rewizja inna niż baza musi być bezpośrednią zwykłą edycją z oznaczeniem `textMergeParent` (wewnętrzne metadane IDB, nie format JSON projektu). Starsze lub dalsze rewizje bez dowodu nie są automatycznie scalane. Przechowywać zamrożoną bazę sprzed pierwszej nieutrwalonej edycji w karcie bez blokady.
- Dozwolone pola: nazwa projektu, opis grafu, nazwy wątków, nazwy i opisy istniejących rozdziałów GRAFU/SIATKI, tekst istniejącego wydarzenia. Poza tymi polami kształt treści obu projektów musi odpowiadać bazie; różne wartości tego samego pola, zmiana identyfikatora projektu, elementów, relacji, kolejności, celów, notatek, etykiet, import/reset, brak blokady lub nieudana walidacja wykluczają scalenie. Metadane widoku i zegara nie są treścią, zachować dotychczasowe reguły widoku i maksimum liczników, oznaczyć JSON jako niezapisany. Nie scalamy ręcznego eksportu jako edycji. Walidować całą wynikową migawkę. Po scaleniu zresetować wcześniejszą lokalną historię undo/redo do nowej wspólnej bazy, z wyjątkiem bezpiecznego kroku wprowadzonego w v2.8.0.
- Scaloną rewizję zapisać przez istniejącą kontrolę CAS najpierw w IDB; kopia localStorage dopiero po zatwierdzeniu transakcji, bez fallbacku nowej scalonej treści przy niepowodzeniu IDB. W razie awarii obie edycje pozostają w modelu sesji i status ostrzega o braku utrwalenia, zachować poprzednie trwałe kopie. W razie niejednoznaczności przed scaleniem zachować odrębną lokalną treść i wspólną migawkę bez nadpisania. Nie jest to mechanizm dowolnego równoległego edytowania ani rozwiązanie konfliktów przez użytkownika. Żadnego automatycznego eksportu JSON.

- Od 2.5.0: automatyczne scalanie może przejść przez najwyżej pięć obcych rewizji od wspólnej bazy, tylko jeśli bieżący rekord IDB i jego uporządkowana historia zawierają pełny nieprzerwany łańcuch `textMergeParent`. Zachować to opcjonalne pole podczas przenoszenia migawki do historii. Każde ogniwo musi mieć poprawną sumę, identyczny identyfikator projektu, wcześniejszy znacznik zapisu i dokładne wskazanie rodzica przez rewizję dziecka. Nie korzystać z naprawionych migawek ani domniemanego pochodzenia. Brak ogniwa (także w wyniku deduplikacji lub retencji), brak metadanych starszej wersji, import/reset/eksport, zmiana struktury lub konflikt tekstu w dowolnej pośredniej rewizji oznacza odmowę scalenia, nawet jeśli końcowe wartości są zgodne. Limit historii pozostaje 5; nie zmieniać formatu JSON projektu ani polityki ręcznego eksportu. Metadane pochodzenia i suma nie stanowią kryptograficznego dowodu. W v2.5.0 nadal jeden aktywny pisarz, brak wspólnej historii undo/redo i dedykowanego interfejsu rozwiązywania konfliktów; ten ostatni rozszerzono w v2.6.0.

- Rozstrzyganie konfliktu tekstowego (v2.6.0): w Kopiach awaryjnych pokazać wspólną, lokalną i obcą wartość każdego sprzecznego pola bez interpretacji HTML. Nie wybierać domyślnie żadnej strony. Dopuścić decyzję dla jednej potwierdzonej obcej rewizji zwykłej edycji (od v2.7.0 do pięciu, zgodnie z poniższą regułą), z pełną wspólną bazą, zgodnymi głowami, aktywnym slotem i blokadą Web Locks. Nie rozstrzygać struktury, importu, resetu ani niepełnej historii. Weryfikować ponownie dokładny lokalny stan, głowę IDB, kopię localStorage i generację fokusu w transakcji; zapis IDB przed zmianą modelu i kopii awaryjnej. Przy anulowaniu, zmianie podstawy lub przerwaniu transakcji nie nadpisywać żadnej kopii. Użytkownik może ręcznie pobrać lokalną migawkę przed odrzuceniem pól; bez automatycznych pobrań. Decyzja jest granicą automatycznego scalania historii i resetuje wcześniejsze undo/redo, z wyjątkiem kroku wprowadzonego w v2.8.0. Jeżeli po zatwierdzeniu IDB zawiedzie kopia awaryjna, zgłosić błąd, zachować trwały wynik i umożliwić naprawę.

## v2.7.0 – ręczne rozstrzyganie wielu rewizji
- Ręczny wybór może objąć do pięciu kolejnych obcych rewizji, wyłącznie z pełnym zweryfikowanym łańcuchem IDB i dokładną wspólną bazą. Każda pośrednia migawka musi zachować strukturę i identyfikator projektu. Jeżeli choć jeden konflikt pośredni nie występuje w końcowych sprzecznych polach, odmówić rozstrzygnięcia (nie ukrywać konfliktu, który zniknął lub został odwrócony). Pokazać wspólną, lokalną i najnowszą obcą wartość. Porównać dokładny token całego łańcucha przed zatwierdzeniem i w transakcji zapisu; nie wystarczy porównanie samej głowy. Bez zwiększania retencji, zmiany schematu JSON ani resetowania ograniczeń wcześniejszych zabezpieczeń. Bez automatycznych pobrań. Wspólna historia undo/redo pozostaje otwarta.

## v2.8.0 – odwracanie zastosowanych zmian po scaleniu
- Po potwierdzonym automatycznym scaleniu lub ręcznej decyzji zbudować co najwyżej jeden lokalny krok undo/redo: poprzedni stan to wynik z odwróconymi wyłącznie zastosowanymi zmianami tekstowymi względem ostatniej obcej migawki. Nie odtwarzać wspólnej starej bazy, odrzuconego szkicu ani innych obcych zmian. Zachować bieżące metadane widoku i licznika. Nie tworzyć pustego kroku. Wymagać zgodności obu zapisanych głów, braku błędów i oczekujących zapisów, identyczności potwierdzonej migawki i niezmienionej lokalnej historii/modelu. Walidować stan cofnięcia. Undo/redo przechodzi zwykłą ścieżką zapisu z kontrolą rewizji; późniejsza obca zmiana treści nadal resetuje lokalną historię. Wspólny stos i synchronizacja kursora historii pozostają do wdrożenia. Bez zmiany formatu JSON i bez automatycznych pobrań.


## v2.9.0 – ograniczony współdzielony stos Undo/Redo
- Synchronizować zatwierdzoną historię i jej kursor razem z konkretną rewizją projektu; nie rekonstruować Undo/Redo z kopii awaryjnych. Opcjonalne `sharedUndo` w rekordzie IndexedDB, maks. 5 kroków wstecz i 5 naprzód oraz 2 MiB ciągów UTF-16. Bez powiększania localStorage ani zmiany schematu eksportowanego projektu. Utrzymać osobne historie slotów SIATKA/GRAF i izolację FENIKSA. Lokalna historia zachowuje dotychczasowe ograniczenia przed synchronizacją.
- Weryfikować zgodność głów, tożsamość projektu, sumę wiążącą historię z rewizją, indeks, walidację wszystkich stanów i zgodność treści pod kursorem. Gdy historia jest niedostępna lub niepoprawna, nie odrzucać poprawnego projektu i nie przyjmować nieaktualnej historii. Import/reset tworzą nową historię. Po scaleniu zachować jeden bezpieczny krok z v2.8.0, także dla odbiorcy. Cofanie/ponawianie dozwolone przy prawie zapisu; demo niezależnie. Zachować lokalny widok, zegar i metadane poza historią. Przy QuotaExceededError opcjonalnej historii ponowić transakcję bez niej, ale nie omijać kontroli rewizji. Nie wykonywać automatycznego eksportu JSON.
- Wspólny stos nie jest selektywnym cofnięciem per autor. Najpierw cofa najnowszą operację wspólnego projektu. Starsze wpisy po scaleniu nadal nie są przenoszone; historia synchronizowana w zakresie powyższych limitów, nie pełny stos. Testy z atrapami nie zastępują rzeczywistego IDB/Web Locks.

- Od 2.10.0: synchronizować skumulowany czas łącznie i pracy dla zgodnego projectId osobnymi sygnałami `timer` i zdarzeniami storage, bez podmieniania modelu, renderowania planszy, tworzenia rewizji lub zmiany historii. Sygnał nie jest źródłem danych. Walidować całkowite nieujemne bezpieczne liczby i relację active <= total; scalać przez maksimum, nie sumę; transakcja IDB odczytuje poprzedni licznik przed zapisem. Pasywny odbiorca nie nalicza ani nie zapisuje czasu i może aktualizować licznik podczas otwartej edycji. Sesja jest lokalna dla karty; nie synchronizować jej. Zachować interwał 5 s i limit 15 s. W trakcie oczekiwania na obcą rewizję pokazywać stan oczekiwania, a błąd transakcji czasu sygnalizować w stopce do potwierdzonego ponowienia. Nie deklarować bezwzględnie braku podwójnego naliczania bez realnych Web Locks; tryb awaryjny jest konserwatywny. Eksport JSON pozostaje wyłącznie ręczny; jego metadane synchronizują się wraz z rewizją projektu.

## v2.11.0 – automatyczne scalanie dodawania wydarzeń
- Dopuszczać automatyczne scalenie dodawania nowych wydarzeń w odrębnych wątkach oraz dodawania i dozwolonych edycji tekstu. Nie zmieniać tożsamości istniejących wydarzeń, relacji, rozdziałów, wątków, etykiet ani kolejności bazowych wierszy. Po odjęciu nowych wydarzeń każda gałąź musi odpowiadać strukturze wspólnej bazy i przejść dotychczasowy algorytm tekstowy. Kolizje ID wydarzeń lub wierszy i równoczesne dodatki w tym samym wątku blokują scalenie. W GRAFIE nowe wiersze wyłącznie dopisywane; w SIATCE nie scalać równoczesnych nowych wierszy w tym samym rozdziale ani nowych wydarzeń w zajętej komórce. Nie zgadywać kolejności. Zachować istniejące przypisania, wskazówki przerw i kolejność wątków; sprawdzić pełną walidację każdej pośredniej i końcowej scalonej migawki.
- Cofanie scalenia dodatków odtwarza potwierdzoną zdalną głowę sprzed zastosowania lokalnych dodatków i tekstu, z bieżącymi metadanymi lokalnymi. Nie przywraca wspólnej starej bazy. Zapis nadal IDB przed kopią, po blokadzie i kontroli rewizji. Nie zmieniać ręcznego rozstrzygania konfliktów tekstowych. Usuwanie, przenoszenie, zmiany powiązań oraz kategorii, wątków i rozdziałów pozostają poza scalaniem strukturalnym. Bez automatycznego eksportu JSON.

## v2.12.0 – scalanie usuwania wydarzeń
- MINOR: automatycznie scalać usunięcia istniejących wydarzeń bez bezpośrednich relacji grafu w rozłącznych wątkach oraz usunięcia z dozwolonymi zmianami tekstu innych elementów. Usunięcie kontra edycja tego samego wydarzenia, równoległe usunięcia w jednym wątku, relacja do usuwanego wydarzenia, dodawanie wraz z usuwaniem i inne zmiany strukturalne blokują scalenie.
- Porównać każdą gałąź ze wspólną bazą po deterministycznym usunięciu wydarzeń, ich wystąpień w komórkach, przypisań, podpowiedzi przerw i pozycji w kolejności. Nie tworzyć nowych ID wierszy ani mostów sekwencji podczas scalania. Gdy potrzebny jest nowy pusty wiersz, odmówić scalenia. Sprawdzić pełną walidację każdej scalonej migawki. Cofanie po scaleniu odtwarza potwierdzoną zdalną głowę, nie przywraca zdalnie usuniętych wydarzeń. Pozostałe zabezpieczenia zapisu i ręczny eksport JSON bez zmian.

## v2.13.0 – zakres synchronizacji wielokartowej
- Wspólne scalanie zmian strukturalnych wyłącznie przy potwierdzonej wspólnej rewizji, aktualnej blokadzie pisarza i poprawnych głowach obu magazynów. Stabilne ID dla kolekcji; tablice kolejności nie są scalane indeksowo. Niezależne zmiany można połączyć, lecz nie zgadywać kolejności, nie usuwać cudzych zmian ani nie naprawiać automatycznie niespójności. Dwie zmiany struktury jednego wątku, nakładające się zmiany relacji, niejednoznaczne wstawienia i niespójne referencje blokują automatyczne scalenie. Pełna walidacja każdego wyniku. Notatki HTML/tekst traktować atomowo. Wspólny mechanizm obejmuje również zmiany etykiet, celów, rozdziałów i wątków.
- Jeśli nie można automatycznie scalić struktury, a cała historia jest zweryfikowana, w Kopiach awaryjnych umożliwić świadomy wybór pełnej wersji lokalnej lub zapisanej. Ostrzec, że niescalone zmiany drugiej wersji zostaną odrzucone. Bez domyślnego wyboru i bez automatycznych pobrań; użytkownik może pobrać obie wersje JSON. Nie omijać dotychczasowej ochrony przy uszkodzonej, brakującej lub obcej historii. Zatwierdzenie wyłącznie po ponownej kontroli CAS i łańcucha w transakcji, IDB przed kopią awaryjną; anulowanie/abort nie zapisuje niczego. Cofnięcie zatwierdzonego rozstrzygnięcia wraca do ostatniej zdalnej głowy, nie do starej bazy; nadal obowiązują limity historii.
- Utrzymać jeden aktywny zapisujący dokument; celem jest synchronizacja wielu widoków tego samego projektu, nie edytor zespołowy z dowolną współbieżnością. Nie rozbijać każdej kombinacji operacji na odrębne wydanie ani nie rozszerzać zakresu bez potrzeby. Brak rzeczywistej weryfikacji trwałości/awarii nie jest pozytywnym wynikiem QA.

## Zasada nadrzędna HTML-first (od 2.13.1, decyzja użytkownika)
- Jeżeli funkcję da się uzyskać standardowym elementem HTML, użycie tego elementu ma pierwszeństwo przed odtwarzaniem tej samej funkcji przez CSS lub JavaScript. Dotyczy całej aplikacji i wszystkich kolejnych agentów. Najpierw semantyka, natywny stan, obsługa klawiatury i dostępność przeglądarki; CSS do wyglądu i układu, JS tylko do logiki domenowej, utrwalania, synchronizacji oraz zachowań niedostępnych natywnie. Nie emulować działania kontrolki przez pseudoelementy lub div/span i obsługę Enter/Space, gdy istnieje równoważny natywny element. Nie duplikować stanu checked przez aria-pressed. Nie ukrywać natywnego wskaźnika rozwijania select, by odtwarzać go grafiką.
- Stosować button dla akcji, label + input[type=checkbox] dla ustawień dwustanowych (role=switch i CSS wyglądu, gdy wymagany suwak), radio dla wzajemnie wykluczających się wartości, select dla list, range dla suwaków, odpowiednie typy input oraz textarea, progress dla pojedynczej wartości postępu, dialog dla modalności i details/summary dla prostych rozwijanych sekcji, jeśli spełniają rzeczywiste wymagania. Natywny focus i aktywacja nie mogą być zastępowane powielonymi handlerami.
- Własny komponent tylko wtedy, gdy natywny nie pokrywa wymaganego zachowania. Dotyczy np. grafu, minimapy, przeciągania, rich text i wielowymiarowych wykresów. Istniejące złożone okna (ustawienia z samouczkiem poza panelem, picker grafu, PDF, potwierdzenia importu i relacji) wymagają odrębnej weryfikacji zachowania przed migracją, nie zastępować mechanicznie na podstawie nazwy ARIA. Zasada HTML-first nie uprawnia do utraty istniejących funkcji, zabezpieczeń lub dostępności.
- Jedna geometria zwykłych wierszy ustawień: 12 px padding z obu stron, min. 38 px wysokości, 10 px między ikoną i tekstem, ikona 18 px, promień 5 px, 6 px między wierszami. Przełącznik 42 × 24 px, uchwyt 18 px, zawsze w obudowie; lewy WYŁ., prawy WŁ. Zastosować wspólne tokeny `--dm-control-*` zamiast lokalnego zerowania paddingu. Zachować odrębne wymiary przycisków ikonowych, tabel, nagłówków i innych komponentów o odmiennej funkcji. Oba motywy i małe ekrany obowiązkowo testować; przy zawijaniu tekstu wysokość może wzrosnąć.
- Wersja 2.13.1: poprawki geometrii i refaktoring istniejących kontrolek (PATCH); bez zmian formatu projektu, zapisu JSON, grafu i synchronizacji. Nie stosować automatycznych eksportów. Historyczne skrypty sprawdzające aria-pressed pozostają jako zapis poprzednich wydań, aktywne regresje sprawdzają natywny checked.


## Od v3.0.0 – świadoma migracja typu projektu (nadrzędne wobec wcześniejszej zasady niezmienności typu)
- Użytkownik wybiera typ nowego projektu; istniejący projekt zmienia typ wyłącznie przez jawnie zatwierdzoną migrację. Otwieranie osobnego slotu nie jest migracją. Zachować GRAF, SIATKĘ i ich specyfikę, bez automatycznej hybrydyzacji i bez automatycznego usuwania relacji.
- GRAF → SIATKA: najpierw robocza pula nieosadzonych grup wydarzeń, jawne ręczne lub automatyczne proponowane rozmieszczenie. Kontrolować równoległość, kolejność wątków i relacje przed/po. Nie ustanawiać przypadkowej równoczesności; świadome umieszczenie w jednym wierszu ją zatwierdza. Nie zatwierdzać niekompletnego lub sprzecznego układu.
- SIATKA → GRAF: zachować kolejność w wątkach, równoległość jednoznacznych wierszy i dane rozdziałowe; nie odtwarzać globalnych ograniczeń przed/po. Archiwalne zgodne sekwencje można przywrócić po decyzji; nie zgadywać sekwencji. Dane nieaktywne oznaczać jako archiwum, nie stosować jako aktywnych więzów.
- Przestrzeń międzyrozdziałowa nie jest rozdziałem; może istnieć przed/po rozdziałach, wypełnić się wydarzeniami, zostać pusta lub stać się rozdziałem na decyzję autora. W analityce jej wydarzenia liczą się do projektu i wątków, nie do rozdziałów.
- Szkic migracji oddzielony od źródła, bez automatycznych eksportów JSON. Zatwierdzenie po kontroli praw zapisu, rewizji, walidacji i jawnej zgodzie na zastąpienie docelowego slotu. Zachować oryginał w źródłowym slocie, nie obiecywać nieograniczonych kopii awaryjnych. Natywne dialog, table, button, radio i checkbox zgodnie z HTML-first.


## Migracja – zachowanie istniejących decyzji (v3.0.1)
Migracja uzupełnia brakujące decyzje, nie wymusza ponownego przydzielania rozdziałów. Nieosadzone wydarzenia są widoczne we własnych sekcjach i wątkach, a dopuszczalne pozycje są złotymi celami. Podgląd nie tworzy nowych relacji. Zmianę sekcji należy wykonać jawnie w projekcie źródłowym. Nie wolno po cichu zmieniać przypisań. Automatyczne uzupełnienie zachowuje istniejące wiersze.

## v3.0.2 – migracja nie jest osobnym widokiem
GRAF → SIATKA używa wspólnego renderera SIATKI, tych samych kafelków, komórek i przerw. Złota nakładka pokazuje obwiednię dopuszczalnych pozycji; wiersz podglądu nie jest automatycznie równoczesnością. Projekcja jest robocza i nie może uruchamiać zapisu projektu ani preferencji. Normalne edycje są zablokowane, a operacje migracyjne przechodzą walidację grup i sekcji. Anulowanie przywraca źródło; zatwierdzenie zachowuje źródłowy slot i wymaga zgody na zastąpienie docelowego.

## v3.0.4 – rozstrzyganie wyłącznie przez autora
Automatycznie osadzić można wyłącznie grupę o wymuszonej kolejności względem wszystkich grup swojej sekcji. Nie wybierać arbitralnego łańcucha odniesienia i nie zatwierdzać niejednoznaczności automatycznie. Wszystkie początkowo niejednoznaczne grupy osadza autor ręcznie. Synchronizacja środków dwóch sekwencji nie oznacza synchronizacji pozostałych elementów. Podczas migracji pokazywać istniejące poziome relacje równoległe; nie wyprowadzać nowych z geometrii podglądu. Nie dodawać zbędnych instrukcji do interfejsu.


## v3.1.0 – migracja jako trwały stan projektu (nadrzędne wobec wcześniejszych reguł izolowanego szkicu)
Po świadomej zgodzie „Migruj” zapisuje projekt docelowy, nawet gdy są nieosadzone wydarzenia. Nie blokować normalnego ręcznego eksportu JSON, tworzenia i edycji projektu do końca migracji. Zachować złote strefy i istniejące poziome wiązania; nieosadzone wiersze są wyłącznie pozycjami podglądowymi, nie decyzjami. Chronić źródłowe zależności i odrzucać sprzeczne operacje, nie zgadywać położeń. Stan migracji zapisywać i odtwarzać w JSON, magazynach i historii. Schemat 4 tylko dla aktywnej migracji, nie otwierać go jako zwykłej SIATKI w starszej aplikacji; po zakończeniu schemat 3. Migracja odwrotna wymaga osadzenia wszystkich, otwarcie osobnego slotu nadal możliwe. Puste przestrzenie pozostają przestrzeniami, także gdy później zawierają wydarzenia. Nie tworzyć z nich rozdziałów automatycznie. Jawnie utworzone puste rozdziały zachować. Eksport wyłącznie ręczny.

## Geometria podczas migracji (v3.1.1)
Panel podsumowania nie może zwiększać wysokości planszy migracyjnej; nadmiar treści przewijany natywnie. Nie tworzyć sztucznego miejsca chronologicznego.


## v3.2.0 – migracja nie ogranicza zwykłej SIATKI (nadrzędne)
Po zaakceptowaniu migracji projekt jest normalną SIATKĄ. Nieosadzenie to dodatkowa cecha wydarzenia, nie osobny tryb edytora. Nie wymuszać wyłączenia kompaktowania, lokalnego renderu, normalnych operacji przenoszenia ani migracji powrotnej. Zwykłe przenoszenie może zmienić rozdział i wątek. Równoległość pozostaje aktywna, dopóki użytkownik świadomie nie rozdzieli grupy; sprzeczny ruch wymaga zgody na zwolnienie odziedziczonych ograniczeń przenoszonych wydarzeń. Oryginalne metadane pozostają w archiwum i źródłowym slocie; Undo/Redo obejmuje również decyzje o powiązaniach. Bez zgody nie modyfikować ograniczeń. W migracji powrotnej zachować aktywne relacje źródłowe i kolejność wątków, ale nie tworzyć równoczesności z roboczych wierszy. Nie wymagać wcześniejszego zakończenia osadzania. Złote strefy, przestrzenie międzyrozdziałowe i ręczny eksport bez zmian; żadnych nowych instrukcji na planszy.


## Wejście do migracji, aktualizacja v3.4.0
Migracja jest dostępna wyłącznie jako jawna operacja w menu Opcje → MIGRACJA. Po zatwierdzeniu działa normalny projekt. Okno pokazuje liczbę wydarzeń przenoszonych automatycznie, informację o pozostałych oraz zalecenie wcześniejszego zapisu do pliku. Udostępnia „Anuluj”, „Migruj” i „Zapisz i migruj”. Zapis do pliku jest zalecany także dla projektu z niezapisanymi zmianami. „Zapisz i migruj” uruchamia ręczny eksport projektu źródłowego przed zatwierdzeniem migracji. Zachować kontrolę zgodności źródła i zgody na zastąpienie docelowego slotu. Osobny zapis jest dostępny jako odrębna opcja w menu.


## v3.2.3 – domykanie jednoznaczności po decyzji autora
Po ręcznym osadzeniu ponownie wnioskuj w dotkniętych sekcjach. Ustalaj automatycznie tylko pozycje wymuszone przez relacje źródłowe i już zatwierdzone wiersze. Nie wyprowadzaj równoczesności z pozycji podglądowych. Zachowaj możliwość jawnego zwolnienia osadzenia; nie osadzaj ponownie podczas renderu lub importu. Ręczny ruch i wynik wnioskowania to jeden krok Undo/Redo. Poziome wiązania omijają obce kafelki z czytelnym odstępem, także po lokalnej edycji i zmianie geometrii.


## v3.2.4 – wybór typu projektu
Na jawne życzenie użytkownika okno NOWY PROJEKT zawiera krótkie porównanie wizualne GRAFU i SIATKI oraz informację o późniejszej migracji i zalecanym zapisie projektu do pliku. Wyjaśnienie wyłącznie w miejscu podejmowania decyzji, nie na planszy. Natywne radio i etykiety.

## Język interfejsu – obowiązuje od v3.2.6
Interfejs jest przeznaczony dla użytkowników nietechnicznych. Nazwa formatu JSON, jego składnia i techniczne kody błędów nie są komunikatami dla użytkownika. Używamy określeń „projekt”, „plik projektu”, „zapis projektu do pliku”, „wczytanie projektu z pliku”, „kopia projektu”. Nazwę formatu zachowujemy w kodzie i dokumentacji technicznej. Rozszerzenie i zawartość pliku bez zmian. Zasada obejmuje menu, alerty, podpowiedzi, stopkę, samouczek, migrację, odzyskiwanie i błędy. Nie zmieniamy ręcznego charakteru zapisu ani kryteriów istotności zmian.

- Ilustracje porównujące typy projektu pokazują te same wydarzenia (A: 3, B: 2, C: 4), bez sugerowania nieistniejących powiązań GRAFU; SIATKA pokazuje przykład ich świadomego uporządkowania.

- Połączenia równoległe podczas migracji są prostymi, ciągłymi liniami jak w GRAFIE. Nie wyginać i nie rozcinać ich przy obcym kafelku; zamiast tego rozsuwać kolidujące kafelki wizualnie, bez zmiany danych, przypisań lub ustalonej chronologii. Nieosadzone grupy mogą zmieniać położenie robocze. Końcówki wskazują wyłącznie członków relacji. Złote strefy muszą odpowiadać aktualnej geometrii.


Wiązania równoległe w SIATCE podczas migracji rysujemy tylko dla grup nieosadzonych. Osadzenie ukrywa przewód i końcówki oraz zwalnia jego pasmo prezentacyjne, bez usuwania relacji. Zwolnienie osadzenia lub cofnięcie przywraca przewód.

## v3.2.12 – punkty synchronizacji
Przy rozpoczęciu migracji uporządkowane grupy równoległe tworzą osadzone wiersze nawet przy nieokreślonych pojedynczych wydarzeniach. Nie ustalaj kolejności niezależnych grup równoległych. Nie zmieniaj statusu zapisanej migracji przy imporcie ani renderowaniu.

### Kotwice migracji (v3.2.13)
Każda sekcja z równoległymi grupami otrzymuje co najmniej jedną kotwicę. Preferujemy najdłuższy łańcuch grup o dowiedzionym porządku; w remisie stabilny wybór, bez nadawania kolejności grupom niezależnym. Nie zmieniamy już zapisanych migracji.

## Rozdziały w SIATCE (v3.2.14)
Rozdziały prezentować jako pasma tła zgodne z paletą GRAFU; przestrzenie międzyrozdziałowe jako neutralne tło. Złote strefy migracji mają niezależną semantykę. Nazwy i standardowe kontrolki rozdziału w panelu OPIS, nie w poziomym nagłówku przecinającym planszę. Zachować funkcje rozdziałów i dane projektu.

### Czytelność sekcji SIATKI (v3.2.15)
Granice sekcji mają być widoczne bez nagłówków nad planszą. Rzadkie polecenia (np. przekształcenie przerwy w rozdział) należą do menu kontekstowego; nie powielać etykiet i nie wyświetlać pustych pól opisu przerw. Dostęp do funkcji musi pozostać zachowany.

### Puste przestrzenie (v3.2.16)
Pusta przestrzeń bez opisu i wydarzeń nie tworzy dodatkowej widocznej sekcji SIATKI. Pozostaje tylko przycisk + na granicy. Rozwinięcie na żądanie i utworzenie rozdziału dostępne przez menu. Nie usuwać danych przerw.

- v3.2.18: Pusty wątek w pełnej SIATCE zachowuje ciągły pas i pojedynczy przewijany podpis jak w GRAFIE. Zwinięta przerwa przyjmuje przeciągnięte wydarzenie, pozostając przestrzenią międzyrozdziałową. Plus nie zmienia wątku; na planszy wskazana kolumna jest celem. Utworzenie rozdziału nie usuwa możliwości korzystania z przerw po obu stronach.

- Przesuwanie rozdziałów SIATKI nie przenosi pustych granic jak rozdziałów. Przerwy mają pozycję między rozdziałami; nie wolno usuwać ich zawartości podczas reorganizacji.

## v3.2.21
W pełnej pionowej SIATCE położenie + i podglądu granicy wynika z rzeczywistego pola wstawiania. Ostatnie pole kończy się na granicy sekcji; panele boczne nie tworzą sztucznej przestrzeni chronologicznej. Nie zmieniać poziomej geometrii w ramach naprawy pionowej.

- Podsumowania rozdziałów w pełnej pionowej SIATCE zachowują stały bufor wizualny od granic, niezależnie od przewijania, bez rozciągania planszy.

## v3.2.23 – równoczesność na poziomie wiersza
Po osadzeniu równoległej grupy w SIATCE jej wiązanie grafowe przestaje być aktywne. Wspólny wiersz jest jedynym źródłem równoczesności osadzonych wydarzeń. Nie grupować ich zaznaczania, przesuwania ani zwalniania osadzenia; nie odtwarzać dawnych więzów z archiwum. Nieosadzone grupy zachowują wiązania. Migracja do GRAFU tworzy relacje z aktualnych wspólnych wierszy i nadal nieosadzonych grup. Ta zasada zastępuje wcześniejszą regułę przywracania przewodu po zwolnieniu osadzenia grupy.


Ikony akcji +, −, × korzystają ze wspólnego szablonu SVG, nie z glifów tekstowych. Wszystkie plusy szyn rozdziałowych mają identyczną geometrię i kolor; rozmiary pozostałych kontrolek respektują ich kontekst.

- Pusty wątek w pełnej pionowej SIATCE zachowuje jednolity pas przez wszystkie granice sekcji; granice są widoczne poza pasem, a przewody i miejsca upuszczania zachowują działanie.

- Obrys złotej strefy migracji pozostaje czytelny na granicach rozdziału, bez zmiany zakresu osadzenia.

## Kotwiczenie i ciągłość ruchu (3.2.28)

- Operacja bezpośrednia nie może przesuwać wskazanego punktu elementu docelowego w układzie ekranu. Przy dodawaniu i upuszczaniu zachować punkt gestu, przy zmianie wysokości edytowanego kafelka jego górną krawędź, przy dzieleniu rozdziału pozycję miejsca podziału. Najpierw przeliczenie układu i korekta kamery, następnie animacja reszty planszy. Ewentualny zapas przewijania jest wyłącznie prezentacyjny.
- Zachowane elementy zmieniają położenie płynnie od rzeczywistych poprzednich współrzędnych ekranowych, nowe pojawiają się, usuwane zanikają. Nie animować translacji kotwicy. Nie dublować przemieszczeń rodzica i dziecka. Ograniczony ruch wyłącza animacje, ale nie kotwiczenie.
- Testy regresji dynamicznej mają mierzyć współrzędne w kolejnych klatkach, a nie jedynie końcowy DOM ani obecność deklaracji CSS/WAAPI. Testować odrębnie punkt kotwicy i rzeczywistą zmianę pozycji otoczenia.

## Podgląd wstawiania rozdziału (3.2.29)
- W pełnej pionowej SIATCE plusy szyny w rozdziałach, rozwiniętych przerwach i zwiniętych pustych przestrzeniach używają tego samego pasa podglądu. Pas obejmuje OPIS, szynę, planszę i PODSUMOWANIE, dokładnie na wysokości aktywnego przycisku. Hover nie zmienia układu ani danych; po opuszczeniu przycisku podgląd znika. Zachować menu pustej przerwy i jego operacje.

## Podgląd wstawiania rozdziału (3.2.30)
- Eksperymentalny wariant zaakceptowany do próby przez użytkownika: nieprzezroczyste tło z palety przerwy międzyrozdziałowej, cienkie przerywane krawędzie górna i dolna. Pas rysowany ponad tłem szyny i pionowymi separatorami, bez dodatkowej ikony ani tekstu na środku. Dotychczasowy plus pozostaje widoczny i klikalny także na hover. Obie operacje korzystają z jednego komponentu. Nie zmieniać geometrii ani działania kamery.

## v3.2.31 – reguły etapu 0
- Parametry wspólne dla CSS i JS mają jedno źródło, nazwane według znaczenia. Wartości pochodne wyprowadzać matematycznie, nie kopiować liczb. Nie wymuszać wspólnej zmiennej dla niezależnych parametrów.
- Przy neutralnej tokenizacji zachować wartości, kolejność kaskady i geometrię. `src/css/00-design-tokens.css` jest pierwszym arkuszem manifestu. Długości absolutne czytać przez `dmCssLength()`, nie przez `parseFloat()` na wyrażeniach. Nie zakładać dynamicznej propagacji wartości pobieranych przy starcie.
- Katalog i status: DESIGN_TOKENS.md i PLAN_NORMALIZACJI.md. Nowe wartości liczbowe mają mieć uzasadnienie; testy TOK-01/02 kontrolują pierwszą rodzinę parametrów.

## v3.2.32 – wspólny system stylistyczny planszy (etap 1)
- Obie plansze korzystają z neutralnej palety i wspólnej reguły powierzchni sekcji, ramy pionowej i wzoru prowadnic. Szyna korzysta z tej samej palety i grubości separatorów; plusy bez dodatkowych poziomych kresek GRAFU. Nie odtwarzać osobnych reguł ramy według trybu. Obie krawędzie należą do komórek szyny; separator podsumowania jest obrysem jego rzeczywistej lewej krawędzi, nie gradientem ani niezależną nakładką. Zachować krawędzie także w zwiniętych sekcjach. Narzędzia planszy zawijają się w dostępnej szerokości bez nachodzenia na podsumowanie.
- Pole OPIS korzysta ze wspólnej palety, promienia, paddingu i stanów hover/focus. Wysokość i geometria panelu pozostają zależne od modelu. Zachować semantykę migracji oraz odrębne stany interakcji.
- Pochodne grubości, odstępy i warstwy obliczać z tokenów. Przy zmianie wspólnego tokenu testować jego propagację w rzeczywistym DOM i odpowiednich konsumentach JS. Nie zamykać etapu 0 przez samo rozpoczęcie etapu 1.
- Od 3.2.85 `--board-design-tokens` w `test:board` sprawdza wspólne style prowadnic, pól OPIS i szyn w obu trybach i motywach. Wzór prowadnicy rozwiązuje role na elemencie, żeby uwzględniać wartości zadane w obrębie planszy. Statyczny separator PODSUMOWANIA oraz krawędzie szyny korzystają ze wspólnej grubości i koloru ramy.


## Obowiązkowy system parametrów (etap 0, aktualizacja 3.2.33)

- Jeden centralny rejestr parametrów projektu: `src/css/00-design-tokens.css`. Wymiary wpisane na sztywno w px są całkowite; jednostka bazowa 1 px, zero dopuszczalne. Subpiksele wyłącznie jako wynik obliczeń, bez kwantyzacji wyników solvera.
- Zakaz niezerowych literałów px, statycznych kolorów, czasów i bezpośrednich skal typograficznych w komponentach objętych bramą 0A. Stosować semantyczne tokeny lub aliasy wartości bazowych, zależności `calc()` i kontrolowany odczyt CSS/JS. Nie mnożyć ról tylko ze względu na równość liczb.
- Wyjątki: wartości strukturalne (0, 100%, none, transparent, currentColor, inherit), warunki @media/@supports, względne jednostki i współczynniki algorytmiczne, dane użytkownika. Wyjątki w generowanym CSS/JS/SVG wymagają odrębnego audytu.
- `node scripts/check.mjs` ma zatrzymać wydanie z niedozwolonymi literałami objętymi aktualną bramą. Nie wyłączać kontroli dla wygody. W QA utrzymywać aktualne kontrakty, testy i dowody; pełną historię przechowywać w oddzielnym archiwum.
- Rejestr dokładnych wartości 0A jest przejściowy; 0B ma ograniczyć liczbę kolorów, rozmiarów, interlinii, grubości, odstępów, promieni i pozostałych parametrów według znaczenia. Etap 1 wstrzymany do spełnienia pełnych kryteriów etapu 0.

## 3.2.34 – reguły konsolidacji 0B

- Nowe komponenty wykorzystują istniejące role skali typografii, narożników oraz neutralnych obramowań i kontrolek w `src/css/00-design-tokens.css`. Nie wprowadzać ponownie usuniętych rodzin `--dm-scale-font-*`, `--dm-scale-weight-*`, `--dm-scale-line-ratio-*`, `--dm-scale-radius-*` ani odrębnych kolorów tego samego neutralnego obrysu. Uzasadniony nowy parametr wymaga dokumentacji roli i testu. Współdzielenie promienia kafelka z obrysem SVG jest obowiązkowe. Zmiany konsolidacji są świadomymi zmianami wyglądu, więc QA ma badać geometrię i zachowanie, a nie wymuszać identyczność ze starą paletą. Nie skalować bez analizy parametrów solvera ani kolorów użytkownika. Etap 0 pozostaje otwarty, etap 1 wstrzymany.


## Obowiązujące uzupełnienie normalizacji

- Wąskie kolumny GRAFU i SIATKI korzystają z tej samej geometrii nagłówków i planszy. Lokalne kolumny GRAFU odczytują role w kontekście planszy i mierzą tekst przy docelowej szerokości kafelka. Próg rozpoczęcia przeciągania pochodzi z elementu źródłowego. `--contextual-board`, `--stage0-runtime` i `test:token-ast` wchodzą do głównego QA.

- Aktualne skale i wyjątki F01–F20 określa `DESIGN_TOKENS.md`, nie stare wartości historyczne. Zasady i bramy r14 pozostają w `PLAN_NORMALIZACJI.md`. B1 zamknięty na bazie 3.2.49, wybór skal delegowany przez użytkownika. B2–B6 nie mają potwierdzonej pełnej bramy.
- Stosować minimalną rozróżnialną skalę intensywności 0/20/40/60/80/100%; ustawienia ciągłe, interpolacja, dane użytkownika, pomiary i geometria względna nie podlegają kwantyzacji. Dodatkowe poziomy wymagają uzasadnienia. Nie przeliczać solvera na siłę. Nie traktować równości liczb jako wspólnego kontraktu.
- Paleta UI: 11 baz; dane użytkownika, domyślne kolory danych i historyczny fallback walidacji są odrębne. Nie rozszerzać gramatyki importu o CSS var()/color-mix(). PDF korzysta ze wspólnej palety we własnym wybranym motywie. Wspólne receptury muszą zachować semantykę. mix(A,B,p) oznacza wagę B, alpha(A,p) wagę A.
- Rozróżniać rozmiary ikony, kontrolki, hit-test, rysunku, strony PDF, danych i parametrów algorytmicznych. Pomiar i rysowanie PDF konsumują jeden wynik układu i font; limity rastra, tolerancje solvera i zapisane preferencje nie są skalą stylistyczną. Nie wprowadzać drugiej palety ani katalogu długości w JS.
- Most CSS/JS z buforem wyłącznie w synchronicznym cyklu obliczeń; uwzględnić zmianę motywu i ustawień. Dynamiczne rodziny i generatory sprawdzać, nie usuwać przez brak literalnego odwołania.
- Dwie zwykłe elewacje cieni; pierścienie i cienie stanów odrębne. Warstwy badać w kontekście rodziców, odrębnie kolejność malowania i hit-test. Ramka < pas wstawienia < aktywny plus; uchwyty nad planszą, pod chrome; natywny top layer odrębnie.
- Decyzje grupować według funkcji; zachować identyfikatory, wyjątki i dowody. Brak obserwowanego efektu, samo dopasowanie selektora i izolowana sonda nie dowodzą martwości kodu ani pełnego odbioru. Nie wymuszać sztucznego usunięcia aliasów.
- Nie powielać dokumentacji historycznej w nowych pakietach. Aktualizować istniejące dokumenty zamiast dopisywać kolejne raporty; aktywne źródła, testy, kontrakty i aktualne dowody są obowiązkowe. Pełna historia pozostaje w niezmienionym archiwum 3.2.49.


- Kafelki migracji sygnalizują stan kolorami i istniejącymi połączeniami; nie generować napisów „Nieosadzone” ani „równoległe” wewnątrz kafelków. Nie usuwać tekstu użytkownika, licznika migracji ani ostrzeżeń dotyczących relacji. Obowiązkowy test widoczności migracji sprawdza również brak tych dopisków.

- Obie krawędzie szyny GRAFU muszą pozostać widoczne również na tle zaznaczonego rozdziału i przerwy; zaznaczenie nie rysuje własnego separatora. Obowiązkowy test planszy sprawdza rzeczywiste piksele obu krawędzi w obu motywach.
