# Wiedźmin: Pomocnik — zasady pracy (oszczędność tokenów)

- Model wybieraj na początku sesji i nie przełączaj w trakcie (psuje cache).
- Koordynacja i końcowa spójność zasad: Opus. Treści: subagent `writer` (Sonnet). Research i testy: `researcher`, `tester` (Haiku) — `.claude/agents/`.
- Długie pliki (`research/`) czytaj przez `researcher`, nie w głównym kontekście.
- `/clear` między niezwiązanymi zadaniami, `/compact` po skończonym podzadaniu, `/context` na starcie.
- Wskazuj pliki przez `@`; nie wczytuj `backup/` ani `package-lock.json`.
- Wyłącz nieużywane serwery MCP (`/mcp`). Jeden wątek = jeden rozdział/temat.
- Struktura: `docs/STRUCTURE.md`. Build: `npm run build`.
