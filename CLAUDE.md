# Wiedźmin Pomocnik — wskazówki dla agenta

Vanilla JS SPA (polski UI), build esbuild. Struktura i plan: `docs/STRUCTURE.md`.

## Szybka nawigacja (oszczędzaj tokeny)
1. Zacznij od **`docs/REPO_MAP.md`** — lista plików, funkcji z numerami linii (`app.js`, `board.js`, …) i sekcji CSS.
2. Czytaj tylko potrzebny zakres (offset/limit) albo `grep -n`. Nie czytaj całych `js/app.js` (~4900 linii) ani `css/styles.css` (~7200).
3. Nigdy nie czytaj/edytuj `js/app.bundle.js` (artefakt) ani `img/`, `backup/`.
4. Po zmianie JS: `npm install` (raz) i `npm run build`.
5. Po dodaniu/przeniesieniu plików lub dużych zmianach: `node scripts/gen-repo-map.mjs` i zacommituj mapę.
