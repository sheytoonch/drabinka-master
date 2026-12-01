# Źródła Drabinka Master

Od v2.2.97 jedynym miejscem edycji aplikacji jest `src/`:

- `index.html`: szkielet i trzy znaczniki wstawiania (CSS, FENIKS, JS).
- `css/`: 10 ciągłych stref istniejącej kaskady B01–B10. Nazwy są orientacyjne, strefy nie są niezależnymi arkuszami.
- `js/`: preambuła, 12 istniejących fabryk komponentów i bootstrap. Są to fragmenty jednego klasycznego skryptu, nie osobne moduły ESM; nie uruchamiać ich oddzielnie. Zachować kolejność inicjalizacji i wspólny zakres leksykalny.
- `fixtures/feniks.json`: oryginalny JSON demonstracji. Nie formatować przy budowaniu.
- `manifest.json`: jawna kolejność wszystkich fragmentów. Zmiana kolejności jest zmianą funkcjonalną i wymaga regresji.

Z katalogu głównego QA:

```sh
node scripts/build.mjs
node scripts/build.mjs --check
node scripts/generate.mjs
node scripts/native.mjs
```

Budowanie wymaga Node 22+, nie wymaga Yarn ani instalacji zależności. Odpowiedniki: `yarn build`, `yarn build:check`, `yarn generate`, `yarn test:native`. Wynik `app/Drabinka_Master.html` należy dystrybuować jako pojedynczy HTML; nie ładuje plików `src/` w przeglądarce. Adaptery `generated/` są pochodne od tego właśnie HTML. Nie edytować ich ręcznie.

Build nie dodaje separatorów, nie normalizuje spacji, nie minifikuje i nie zmienia kolejności. Kontroluje UTF-8, kompletność szablonu, ścieżki manifestu, brak duplikatów, uwzględnienie wszystkich plików CSS/JS, poprawność JSON, składnię skryptu i zgodność wersji z `package.json`. Zapis przez tymczasowy plik i zmianę nazwy. `--check` niczego nie modyfikuje. Nie przenosić danych użytkownika do źródeł ani nie uruchamiać automatycznego eksportu JSON. Sam build nie sprawdza semantyki CSS ani wszystkich stanów aplikacji; wymagana jest odpowiednia regresja.
