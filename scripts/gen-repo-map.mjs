// Generuje docs/REPO_MAP.md: indeks plików, funkcji (z numerami linii) i sekcji CSS.
// Uruchom: node scripts/gen-repo-map.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const jsFiles = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".js") && !p.endsWith("app.bundle.js")) jsFiles.push(p);
  }
})("js");
jsFiles.push("src/main.js");
jsFiles.sort();

const fnRe = /^(?:export\s+)?(?:async\s+)?function\s+([A-Za-z0-9_$]+)/;
const out = [];
out.push("# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)\n");
out.push("Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.");
out.push("`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.\n");
out.push("## Pliki JS\n\n| Plik | Linie | Opis (pierwszy komentarz) |\n|---|--:|---|");
const detail = [];
for (const f of jsFiles) {
  const lines = readFileSync(f, "utf8").split("\n");
  const c = lines.slice(0, 6).find((l) => /^\s*(\/\/|\/\*\*?)\s*\S/.test(l));
  const desc = c ? c.replace(/^\s*(\/\/|\/\*\*?)\s*/, "").replace(/\*\/\s*$/, "").trim() : "";
  out.push(`| \`${f}\` | ${lines.length} | ${desc.replace(/\|/g, "/")} |`);
  if (lines.length > 300) {
    const fns = [];
    lines.forEach((l, i) => {
      const m = l.match(fnRe);
      if (m) fns.push(`${m[1]}:${i + 1}`);
    });
    detail.push(`### ${f}\n${fns.join(", ")}\n`);
  }
}
out.push("\n## Indeks funkcji (nazwa:linia) — pliki >300 linii\n");
out.push(...detail);

const css = readFileSync("css/styles.css", "utf8").split("\n");
out.push(`## css/styles.css (${css.length} linii) — sekcje\n`);
css.forEach((l, i) => {
  const m = l.match(/^\/\*\s*(.{6,100}?)\s*\*\/\s*$/);
  if (m) out.push(`- ${i + 1}: ${m[1]}`);
});
out.push("\n## Inne\n\n- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).");
out.push("- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.");
writeFileSync("docs/REPO_MAP.md", out.join("\n") + "\n");
console.log("docs/REPO_MAP.md", out.length, "linii");
