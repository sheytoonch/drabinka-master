# QA 3.4.1

- Chrome 158 na Windows. Cztery celowane próby obejmują piksele wspólnego tła w GRAFIE i SIATCE w obu motywach, zmianę rozmiaru notatnika, nagłówki i separatory menu oraz przełączanie trybów SIATKI. Wzorce pikselowe to granat `#1B2A3D` i jasnoszare tło nagłówków, szyn oraz etykiet `#D9DDE2`. Wyniki są w `reports/board-chrome-3.4.1.txt`.
- Zaliczone 823 testy natywne Node, kontrola składni JavaScript oraz polityki tokenów. HTML ma 1 348 276 bajtów. SHA-256 to `7c140481d3ac8fab7f8971b814e8a2d4fd36e6eb2513b36019b8d3d0309ed3b0`.
- Pełne `yarn test` pozostaje do uruchomienia. Celowane testy wykonano przy użyciu Playwrighta dla Node. Lokalne środowisko Python wymaga instalacji Playwrighta do uruchomienia `test:board` i `test:footer`.

## Poprzednia pełna brama opisana w tym dokumencie, 3.2.95

Porządki po etapie 7. HTML ma 1 343 088 bajtów, o 3 629 mniej niż 3.2.94. SHA-256 to `c1b08d27e3f631307861b68974732b70b0888b39911ea56896e0f30017eca762`.

Pierwsze porównanie i próba planszy wykryły utratę warstwy szyny rozdziałów z klasą generowaną przez JS. Przywrócono odpowiadającą regułę CSS. Po korekcie 28 prób na Windows dało zgodne style obliczone i geometrię w GRAFIE, notatkach, analityce i obu układach SIATKI w trakcie migracji. Próby objęły oba motywy oraz okna o szerokości 1280 i 1800 px.

Na Ubuntu pełne `yarn test` zaliczyło 13 z 13 faz, w tym 102 próby w Chromium z rzeczywistym zapisem, regresję planszy i mutacje. Po siedem porównań z istniejącymi wzorcami wizualnymi przeszło na Ubuntu i Windows.

Wyniki finalnego przebiegu są w `reports/cleanup-3.2.95/final/`. Porównanie stylów znajduje się w `reports/cleanup-3.2.95/windows-style-equivalence.json`.
