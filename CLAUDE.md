# Wiedźmin Pomocnik — wskazówki dla agenta

**To jest poradnik do gry planszowej (Wiedźmin: Stary Świat), a nie gra.** Aplikacja uczy zasad i prowadzi przez przygotowanie i turę; nie implementuje rozgrywki. Zmiany oceniaj pod kątem zrozumiałości dla uczącego się gracza.

Vanilla JS SPA (polski UI), build esbuild. Struktura i plan: `docs/STRUCTURE.md`.

## Szybka nawigacja (oszczędzaj tokeny)
1. Zacznij od **`docs/REPO_MAP.md`** — lista plików, funkcji z numerami linii (`app.js`, `board.js`, …) i sekcji CSS.
2. Czytaj tylko potrzebny zakres (offset/limit) albo `grep -n`. Nie czytaj całych `js/app.js` (~4900 linii) ani `css/styles.css` (~7200).
3. Nigdy nie czytaj/edytuj `js/app.bundle.js` (artefakt) ani `img/`, `backup/`.
4. Po zmianie JS: `npm install` (raz) i `npm run build`.
5. Po dodaniu/przeniesieniu plików lub dużych zmianach: `node scripts/gen-repo-map.mjs` i zacommituj mapę.

## Oszczędność tokenów i modele
- Model wybieraj na początku sesji i nie przełączaj w trakcie (psuje cache).
- Koordynacja i końcowa spójność zasad: Opus. Treści: subagent `writer` (Sonnet). Research i testy: `researcher`, `tester` (Haiku) — `.claude/agents/`.
- Długie pliki (`research/`) czytaj przez `researcher`, nie w głównym kontekście.
- `/clear` między niezwiązanymi zadaniami, `/compact` po skończonym podzadaniu, `/context` na starcie.
- Wskazuj pliki przez `@`; nie wczytuj `backup/` ani `package-lock.json`.
- Wyłącz nieużywane serwery MCP (`/mcp`). Jeden wątek = jeden rozdział/temat.
- Build: `npm run build`; strukturę opisuje `docs/STRUCTURE.md`.
