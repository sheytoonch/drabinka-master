# QA 3.2.95

Porządki po etapie 7. HTML ma 1 343 088 bajtów, o 3 629 mniej niż 3.2.94. SHA-256 to `c1b08d27e3f631307861b68974732b70b0888b39911ea56896e0f30017eca762`.

Pierwsze porównanie i próba planszy wykryły utratę warstwy szyny rozdziałów z klasą generowaną przez JS. Przywrócono odpowiadającą regułę CSS. Po korekcie 28 prób na Windows dało zgodne style obliczone i geometrię w GRAFIE, notatkach, analityce i obu układach SIATKI w trakcie migracji. Próby objęły oba motywy oraz okna o szerokości 1280 i 1800 px.

Na Ubuntu pełne `yarn test` zaliczyło 13 z 13 faz, w tym 102 próby w Chromium z rzeczywistym zapisem, regresję planszy i mutacje. Po siedem porównań z istniejącymi wzorcami wizualnymi przeszło na Ubuntu i Windows.

Wyniki finalnego przebiegu są w `reports/cleanup-3.2.95/final/`. Porównanie stylów znajduje się w `reports/cleanup-3.2.95/windows-style-equivalence.json`.
