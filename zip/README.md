# Kopia robocza 3.4.1

Nagłówki planszy, szyny i panel etykiet korzystają ze wspólnego tła w obu motywach. Górny pasek i stopka mają identyczne granatowe tło.

Okno migracji podaje przewidywany wynik i proponuje zapis do pliku. Dostępne akcje to „Anuluj”, „Migruj” i „Zapisz i migruj”. Osobny projekt drugiego typu otwiera polecenie dostępne w menu Migracja.

Notatnik boczny można poszerzyć, przeciągając jego lewą krawędź. Uchwyt obsługuje też strzałki oraz klawisze Home i End. Szerokość jest wspólna dla Notatek i Encyklopedii. Wyniki weryfikacji zawiera `QA_REPORT.md`.

Przy pierwszym otwarciu nowej wersji wszystkie trzy suwaki kolorów wracają do 50%. Kolejne wybory zapisują się w ustawieniach jak dotąd.

Trzy suwaki intensywności korzystają ze wspólnej palety poglądowej.

Główne sekcje menu mają nagłówki pełnej szerokości.

Suwaki kolorów mają zakres 0–100% i krok 10 punktów procentowych. Punkt 50% odpowiada dotychczasowym kolorom domyślnym, a 100% maksymalnemu nasyceniu. Pomoc w ustawieniach otwiera dymek, a podglądy typów projektu są widoczne od pierwszego okna migracji.

Widoczność i kolejność statystyk można zmieniać bezpośrednio w ustawieniach. Okno analityki ma skrót do tej sekcji.

Każda opcja w ustawieniach ma po lewej osobny przycisk z wyjaśnieniem. Symbol przycisku ma krycie 50%.

Podglądy GRAFU i SIATKI są bez zewnętrznych obramowań, także w migracji, minimapie i samouczku. Menu kontekstowe oraz wybór relacji i wątków korzystają ze wspólnego stylu menu projektu.

Menu projektu i Więcej opcji korzystają ze wspólnego stylu nagłówków, wierszy akcji i poziomych separatorów między grupami.

Nowe identyfikatory projektu i sesji zapisu mają format UUIDv7. Aplikacja nadal odczytuje identyfikatory zapisane w starszych projektach.

# Drabinka Master 3.2.95

Samodzielna aplikacja HTML, źródła i aktywne QA. Otwórz `app/Drabinka_Master.html` w przeglądarce. Przed zmianą wersji wyeksportuj projekt do JSON i sprawdź kopię; pamięć przeglądarki może zależeć od adresu pliku.

W 3.2.95 usunięto style dawnych kontrolek i nieużywaną ścieżkę podglądu migracji. Procedury potrzebne wyłącznie do ustawienia scenariuszy testowych znajdują się w testach. Podsumowanie zakończonych etapów znajduje się w `PRZEKAZANIE.md`.

## Budowanie i testy

Node.js >=22. Bez dodatkowych zależności: `node scripts/build.mjs`, `node scripts/build.mjs --check`, `node scripts/check.mjs`, `node scripts/native.mjs`. Pełny pipeline: Corepack/Yarn zgodny z `package.json`, `yarn install --immutable`, `yarn setup:browsers`, `python -m pip install playwright==1.57.0 Pillow==12.3.0`, `yarn test`; testy poszczególnych rodzin opisane w skryptach pakietu. `node scripts/mutation-smoke.mjs` regeneruje adaptery i sprawdza sześć celowanych mutacji; włączony do `yarn test`, nie zastępuje Strykera. Obowiązkowe etapy `yarn test:footer` (kolory stopki), `yarn test:buttons` (kolory przycisków) i `yarn test:board` (nawigacja także płynna, grupy mieszane, przeciąganie, szyny, separator, złota migracja, widoczność kafelków, tła i dane podsumowań, PDF) korzystają z Chromium oraz atrap zapisu. Wybór przeglądarki: `QA_CHROMIUM_PATH`, systemowy `chromium` lub instalacja Python Playwright. Celowane testy: `python scripts/browser-contracts.py [poprzedni HTML]`; opcje `--floating-layer-hits` (kopia negatywna `--floating-layer-hits-html ścieżka`), `--contextual-wires` (kopia negatywna `--contextual-wires-html ścieżka`), `--contextual-tokens` (kopia negatywna `--contextual-tokens-html ścieżka`), `--structural-motion-zoom` (kopia negatywna `--structural-motion-zoom-html ścieżka`), `--layer-motion-icons` (kopia negatywna `--layer-motion-icons-html ścieżka`), `--board-token-geometry` (kopia negatywna `--board-token-geometry-html ścieżka`), `--token-propagation` (opcjonalna kopia do próby negatywnej `--token-propagation-html ścieżka`), `--shared-surfaces` (opcjonalny poprzedni HTML i `--surface-theme dark|light`), `--shared-headers` (opcjonalny poprzedni HTML i `--header-theme dark|light`), `--navigation-contract` (opcjonalne `--smooth`), `--selection-contract`, `--panel-menu-contract`, `--dnd-contract-head`, `--dnd-contract-tail`, `--insertion-preview`, `--shared-rail-actions`, `--shared-components`, `--dnd-contract`, `--graph-dnd-groups`, `--graph-mixed-groups`, `--section-divider-pixels`, `--frame-only`, `--graph-side-geometry`, `--graph-rail-pixels`, `--zoom-geometry`, `--migration-visibility`, `--summary-surface`, `--pdf-summary`, `--footer-states`, `--button-colors`.

## Jedno źródło informacji

Pełna brama używa dołączonego `yarn.lock`. Instalację sprawdza `yarn install --immutable`. Rzeczywisty fokus między kartami wymaga pełnego Chromium zainstalowanego przez `yarn setup:browsers`. Opcje `--contextual-board` i `--stage0-runtime` uruchamiają celowane próby, a `yarn test:token-ast` sprawdza statyczne kontrakty CSS i JS. Obrazy referencyjne z Windows znajdują się w `tests/pw/approved/win32/`.

- `PRZEKAZANIE.md` — aktualny skrót całego projektu dla kolejnego agenta; dostarczany również jako osobny trzeci plik.

- `PROJECT_RULES.md` — obowiązujące reguły. `PLAN_NORMALIZACJI.md` — zakres i bramy (nie historia wydań).
- `DESIGN_TOKENS.md` — kontrakty skal; `src/css/00-design-tokens.css` — wartości.
- `QA_REPORT.md` — bieżący wynik i ograniczenia; `TEST_DESIGN.md` — wymagania testowe. `tests/` zawiera aktywne testy; `reports/` dowody wyłącznie tego wydania, bez powielania logów.

Pełne poprzednie rewizje, rejestry r37, zrzuty, raporty i eksperymenty pozostają w odrębnym, niezmienionym `Drabinka_Master_QA_v3.2.49.zip`, SHA-256 `acc37f14c2a93712bf4dbc40460c3dd66c838c95e7f5decb3ce1ba2e23c0f029`. Nie przenosić ich do kolejnych wydań, nie ponawiać rozstrzygniętej klasyfikacji. Dokumenty aktualizować w miejscu.

Celowana próba etapu 1 to `python scripts/browser-contracts.py --board-design-tokens`. Wchodzi w skład `yarn test:board`. Użytkownik ocenia kolejne wydania wizualnie w aplikacji.
