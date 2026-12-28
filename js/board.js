/**
 * Uproszczona mapa-schemat + helpery trackera przy stole.
 * Nie jest kopią oficjalnej grafiki — tylko nazwy lokacji i przybliżone pozycje.
 */
import {
  LOCATIONS,
  ROADS,
  SEA_ROUTES,
  SEA_ONLY,
  TERRAIN,
  locById,
  neighborsOf,
  actionHintFor,
  fatigueForReputation,
  schoolStartId,
  placeAtSchool,
} from "./map-data.js";
import { ICO, SCHOOL_ICON, actionIconHtml, goldCoinsHtml, actionCardsHtml } from "./icons.js";
import { pawnBaseSvg, pawnFigureSvg } from "./pawn-base.js";
import { SCHOOL_COLOR } from "./player-console.js";
import { SCHOOLS } from "./sources.js";
import { schoolRepTokenSrc, MAP_PREP_PAWN_ASSET_V } from "./map-prep-pawns.js";
import { nowDoingGuideHtml, moveCostChooserHtml } from "./guide.js";
import { MAP_FLAG } from "./map/constants.js";
import { woodCardLayout } from "./map/wood-card-layout.js";
import { mapSvgDefsHtml } from "./map/svg-defs.js";
import { mapStageOpen, mapStageClose, mapWrapOpen, mapSvgOpen, mapSvgClose } from "./map/compose-stage.js";
import { woodCardPanelSvg } from "./map/layers/wood-panel.js";
import { woodCardSlotsSvg } from "./map/layers/card-slots.js";
import { roundFlagSvg } from "./map/layers/round-flags.js";
import { monsterBoardSlotsSvg } from "./map/layers/monster-board.js";
import { monsterLevelStacksSvg } from "./map/layers/monster-stacks.js";
import { locationTokensAndFightDeckSvg } from "./map/layers/location-fight.js";
import { goldBankAndDiceSvg } from "./map/layers/gold-dice.js";
/** Własna ilustracja planszy (100×85 jednostek mapy); mniejszy plik na telefonie. */
function mapArtHref() {
  const narrow = typeof window !== "undefined" && window.innerWidth <= 760;
  return narrow ? "img/map/mapa-telefon.webp" : "img/map/mapa-komputer.webp";
}
import { roadPathD, seaRoutePaths } from "./map/road-geometry.js";
import { terrainGlyphSvg, hexPath } from "./map/node-art.js";

export { woodCardPanelSvg, woodCardSlotsSvg, roundFlagSvg, monsterLevelStacksSvg, locationTokensAndFightDeckSvg, goldBankAndDiceSvg };

export const NOW_ACTIONS = [
  { id: "czekam", label: "Czeka" },
  { id: "faza1", label: "Faza I — ruch" },
  { id: "poker", label: "Poker / akcja obszaru" },
  { id: "walka", label: "Walka" },
  { id: "medytacja", label: "Medytacja" },
  { id: "eksploracja", label: "Eksploracja" },
  { id: "faza3", label: "Faza III — dobór/kupno" },
];

export function defaultBoard() {
  return {
    rotation: 0,
    tool: "select",
    selectedLoc: null,
    placePlayer: 0,
    /** locId → { count, label?, level? } */
    monsters: {},
    /** { playerIdx, fromId, toId, costId? } — komunikat po przesunięciu pionka */
    movePrompt: null,
    /** Podświetl sąsiadów z tej lokacji (ruch) */
    highlightFrom: null,
    /** Poziom ustawiany przyciskiem I/II/III przed oznaczeniem */
    pendingMonsterLevel: "I",
    /** Komunikat gdy kliknięcie nie może postawić potwora (ten sam teren itd.) */
    placeError: null,
    /** schoolId ostatniego gracza, który zdobył dany poziom reputacji (0–4) */
    repClaim: [null, null, null, null, null],
    /** Flaga poziomu na mapie (I / II / III) */
    roundFlag: "I",
  };
}

/** Zapisz, kto ostatnio zdobył dany poziom reputacji. */
export function noteReputationClaim(board, schoolId, level) {
  if (!board) return;
  if (!Array.isArray(board.repClaim) || board.repClaim.length !== 5) {
    board.repClaim = [null, null, null, null, null];
  }
  const n = Math.min(4, Math.max(0, Math.round(Number(level) || 0)));
  board.repClaim[n] = schoolId || null;
}

/**
 * Uzupełnia kolory na torze reputacji.
 * Poziom 0: wszyscy startują — losowy cech spośród obecnych (gdy brak / wyszedł).
 * Poziomy 1–4: tylko gdy brak claimu, a ktoś już stoi na poziomie.
 */
export function ensureReputationClaims(board, roster = []) {
  if (!board) return false;
  if (!Array.isArray(board.repClaim) || board.repClaim.length !== 5) {
    board.repClaim = [null, null, null, null, null];
  }
  const byRep = { 0: [], 1: [], 2: [], 3: [], 4: [] };
  for (const p of roster || []) {
    if (!p) continue;
    const r = Math.min(4, Math.max(0, Math.round(Number(p.reputation) || 0)));
    byRep[r].push(p.schoolId || "wilk");
  }
  let changed = false;
  for (let n = 0; n <= 4; n++) {
    const present = byRep[n];
    if (!present.length) continue;
    const cur = board.repClaim[n];
    const needFresh = n === 0 ? !cur || !present.includes(cur) : !cur;
    if (needFresh) {
      board.repClaim[n] = present[Math.floor(Math.random() * present.length)];
      changed = true;
    }
  }
  return changed;
}

export function monsterAt(board, locId) {
  const m = board?.monsters?.[locId];
  if (!m || !(m.count > 0)) return null;
  return m;
}

export function monstersList(board) {
  return Object.entries(board?.monsters || {})
    .filter(([, m]) => m && m.count > 0)
    .map(([id, m]) => ({ id, loc: locById(id), ...m }))
    .filter((row) => row.loc);
}

export const MONSTER_TERRAINS = ["forest", "mountain", "water"];

/**
 * Lokacje danego terenu z żetonem obszaru (do wyboru numeru potwora).
 * Behelt Nar (0, Szkoła Mantikory) nie ma żetonu obszaru — instrukcja str. 11.
 * Pozostałe szkoły (Kaer Seren itd.) mają żetony i potwór może tam stanąć
 * (nawet razem z wiedźminem; walka z potworem na szkole jest dozwolona).
 */
export function locationsForTerrain(terrain) {
  return LOCATIONS.filter(
    (l) =>
      l.terrain === terrain &&
      typeof l.number === "number" &&
      l.number !== 0 &&
      l.id !== "behelt-nar"
  ).sort((a, b) => a.number - b.number);
}

/** Inny potwór już zajmuje ten sam rodzaj terenu (las / góry / woda). */
export function monsterOccupyingTerrain(board, terrain, exceptLocId = null) {
  if (!terrain || !MONSTER_TERRAINS.includes(terrain)) return null;
  for (const row of monstersList(board)) {
    if (exceptLocId && row.id === exceptLocId) continue;
    if (row.loc.terrain === terrain) return row;
  }
  return null;
}

/**
 * Ustaw potwora dla slotu terenu (max 1 na las/góry/wodę).
 * locId = null → wyczyść slot. Zawsze jeden żeton na teren.
 */
export function setMonsterForTerrain(board, terrain, locId, { level } = {}) {
  if (!MONSTER_TERRAINS.includes(terrain)) {
    return { ok: false, reason: "Nieznany teren." };
  }
  for (const row of monstersList(board)) {
    if (row.loc.terrain === terrain) delete board.monsters[row.id];
  }
  if (!locId) {
    board.placeError = null;
    return { ok: true, cleared: true };
  }
  const loc = locById(locId);
  if (!loc) return { ok: false, reason: "Nieznana lokacja." };
  if (loc.terrain !== terrain) {
    return {
      ok: false,
      reason: `Lokacja ${loc.name} to ${TERRAIN[loc.terrain]?.label || loc.terrain}, nie ${
        TERRAIN[terrain]?.label || terrain
      }.`,
    };
  }
  if (loc.number === 0 || loc.id === "behelt-nar") {
    return {
      ok: false,
      reason: "Behelt Nar (0) nie ma żetonu obszaru — tu nie stawia się potworów.",
    };
  }
  const lv = level || "I";
  board.monsters[locId] = { count: 1, level: lv, label: `Poz. ${lv}` };
  board.placeError = null;
  board.selectedLoc = locId;
  return { ok: true, placed: true, level: lv, loc };
}

/** Przewiń numer obszaru w slocie terenu (mysz: ◀ ▶). */
export function cycleMonsterTerrain(board, terrain, delta) {
  const opts = locationsForTerrain(terrain);
  if (!opts.length) return { ok: false, reason: "Brak lokacji." };
  const cur = monsterOccupyingTerrain(board, terrain);
  let idx = cur ? opts.findIndex((l) => l.id === cur.id) : -1;
  if (idx < 0) idx = delta > 0 ? -1 : 0;
  const next = opts[(idx + delta + opts.length) % opts.length];
  const level = cur?.level || "I";
  return setMonsterForTerrain(board, terrain, next.id, { level });
}

/** Ustaw slot terenu po numerze z planszy (0–18). */
export function setMonsterTerrainByNumber(board, terrain, number, { level } = {}) {
  const n = Number(number);
  if (!Number.isFinite(n)) return { ok: false, reason: "Podaj numer obszaru." };
  const loc = locationsForTerrain(terrain).find((l) => l.number === n);
  if (!loc) {
    const nums = locationsForTerrain(terrain)
      .map((l) => l.number)
      .join(", ");
    return {
      ok: false,
      reason: `Numer ${n} nie należy do terenu „${TERRAIN[terrain]?.label || terrain}”. Dostępne: ${nums}.`,
    };
  }
  const cur = monsterOccupyingTerrain(board, terrain);
  return setMonsterForTerrain(board, terrain, loc.id, {
    level: level || cur?.level || "I",
  });
}

export function setMonsterTerrainLevel(board, terrain, level) {
  const cur = monsterOccupyingTerrain(board, terrain);
  if (!cur) {
    return { ok: false, reason: "Najpierw wybierz numer obszaru dla tego terenu." };
  }
  board.monsters[cur.id] = {
    count: 1,
    level,
    label: `Poz. ${level}`,
  };
  board.placeError = null;
  return { ok: true };
}

/** Poziomy startowych potworów wg liczby graczy (instrukcja podstawowa, s. 6 krok 8, s. 33). */
export function monsterLevelRule(players, firstName = "") {
  if (players <= 1) {
    return { kind: "solo", text: "Solo: po jednym żetonie z wierzchu stosów I, II i III — każdy poziom raz." };
  }
  if (players === 2) {
    return {
      kind: "two",
      text: `2 graczy: dwa potwory poziomu I i jeden poziomu II. ${firstName ? `Pierwszy gracz (${firstName})` : "Pierwszy gracz"} wybiera, na którym terenie stoi poziom II.`,
    };
  }
  return {
    kind: "many",
    text:
      players === 3
        ? "3 graczy: trzy potwory poziomu I, po jednym na teren."
        : `${players} graczy: trzy potwory poziomu I na planszy. ${
            players === 4 ? "Dodatkowy żeton I leży" : "Dwa dodatkowe żetony I leżą"
          } na osobnym stosie obok planszy (krok „Dodatki dla 4–5 graczy”).`,
  };
}

/** Wymusza poprawne poziomy wg liczby graczy (po zmianie numeru lub poziomu). */
export function normalizeMonsterLevels(board, players, { prefer = null } = {}) {
  const rule = monsterLevelRule(players).kind;
  const rows = MONSTER_TERRAINS.map((t) => ({ t, cur: monsterOccupyingTerrain(board, t) })).filter((r) => r.cur);
  const setLv = (r, level) => {
    board.monsters[r.cur.id] = { count: 1, level, label: `Poz. ${level}` };
  };
  if (rule === "many") {
    rows.forEach((r) => setLv(r, "I"));
  } else if (rule === "two") {
    let seenII = false;
    const ordered = prefer ? [...rows.filter((r) => r.t === prefer), ...rows.filter((r) => r.t !== prefer)] : rows;
    ordered.forEach((r) => {
      if (r.cur.level === "II" && !seenII) seenII = true;
      else setLv(r, "I");
    });
  } else {
    const used = new Set();
    const ordered = prefer ? [...rows.filter((r) => r.t === prefer), ...rows.filter((r) => r.t !== prefer)] : rows;
    ordered.forEach((r) => {
      let lv = r.cur.level;
      if (!lv || used.has(lv)) lv = ["I", "II", "III"].find((x) => !used.has(x)) || "I";
      used.add(lv);
      setLv(r, lv);
    });
  }
}

/** Wybór poziomu dla terenu z uwzględnieniem liczby graczy (zamiana poziomów w solo, jeden II przy 2 graczach). */
export function chooseMonsterLevel(board, terrain, level, players) {
  const cur = monsterOccupyingTerrain(board, terrain);
  if (!cur) return { ok: false, reason: "Najpierw wybierz numer obszaru dla tego terenu." };
  const rule = monsterLevelRule(players).kind;
  if (rule === "many") return { ok: true };
  const old = cur.level || "I";
  board.monsters[cur.id] = { count: 1, level, label: `Poz. ${level}` };
  if (rule === "solo") {
    MONSTER_TERRAINS.filter((t) => t !== terrain).forEach((t) => {
      const o = monsterOccupyingTerrain(board, t);
      if (o && o.level === level) board.monsters[o.id] = { count: 1, level: old, label: `Poz. ${old}` };
    });
  }
  normalizeMonsterLevels(board, players, { prefer: terrain });
  board.placeError = null;
  return { ok: true };
}

/** Stare zapisy: max 1 potwór na teren, count zawsze 1. */
export function sanitizeMonstersUniqueTerrain(board) {
  if (!board?.monsters) return board;
  const seen = Object.create(null);
  for (const id of Object.keys(board.monsters)) {
    const m = board.monsters[id];
    if (!m || !(m.count > 0)) {
      delete board.monsters[id];
      continue;
    }
    const loc = locById(id);
    if (
      !loc ||
      !MONSTER_TERRAINS.includes(loc.terrain) ||
      loc.number === 0 ||
      loc.id === "behelt-nar"
    ) {
      delete board.monsters[id];
      continue;
    }
    m.count = 1;
    if (seen[loc.terrain]) {
      delete board.monsters[id];
      continue;
    }
    seen[loc.terrain] = id;
  }
  return board;
}

export function monsterEncounterHtml(loc, monster, { inFight = false } = {}) {
  if (!loc || !monster) return "";
  const lvl = monster.level ? ` poziom ${escapeHtml(String(monster.level))}` : "";
  const label = monster.label ? ` — ${escapeHtml(monster.label)}` : "";
  return `
    <div class="guide-box guide-monster-hit" role="status">
      <p class="step-kicker" style="margin:0">${ICO.monster()} Potwór na polu</p>
      <h3 style="margin:0.25rem 0 0.4rem">Na <strong>${escapeHtml(loc.name)}</strong> stoi potwór${lvl}${label}</h3>
      ${
        inFight
          ? `<p class="lead" style="margin:0">Walczysz z potworem z <strong>tego samego obszaru</strong>, na którym stoisz. Ustaw poniżej swoje karty, a na końcu wybierz wynik walki.</p>`
          : `<p class="lead" style="margin:0"><strong>Nie musisz walczyć.</strong> Instrukcja: w fazie II <em>możesz</em> walczyć z potworem na tym samym obszarze — albo wybrać medytację albo eksplorację.</p>
      <p class="note" style="margin:0.45rem 0 0">Teraz jesteś w fazie I: akcje obszaru / zadanie / kolejny ruch. Walka dopiero gdy w fazie II wybierzesz „Walka”.</p>`
      }
    </div>
  `;
}

const LEVEL_ORDER = ["I", "II", "III"];

export function normalizeMonsterLevel(level) {
  const s = String(level || "I").toUpperCase();
  if (s === "1" || s === "I") return "I";
  if (s === "2" || s === "II") return "II";
  if (s === "3" || s === "III") return "III";
  return LEVEL_ORDER.includes(s) ? s : "I";
}

/** Po pokonaniu: I→II, II→III, III→III. */
export function nextMonsterLevelAfterDefeat(level) {
  const lv = normalizeMonsterLevel(level);
  if (lv === "I") return "II";
  return "III";
}

/**
 * Wynik walki z potworem → co zrobić z żetonem (instrukcja + solo).
 * kind: defeat | drive | loss
 */
export function spareLevelOneCount(board, players) {
  return board?.spareI ?? Math.max(0, (players || 1) - 3);
}

export function monsterFightOutcomePlan({ kind, isSolo, loc, monster, spare = 0 }) {
  const level = normalizeMonsterLevel(monster?.level);
  const terrain = loc?.terrain || null;
  const terrainLabel = terrain ? TERRAIN[terrain]?.label || terrain : "?";
  const locName = loc?.name || "?";

  if (kind === "loss") {
    return {
      kind,
      removeMonster: false,
      needsSpawn: false,
      spawnLevel: null,
      terrain,
      terrainLabel,
      oldLevel: level,
      title: "Klęska",
      summary: `Potwór zostaje na <strong>${escapeHtml(locName)}</strong> (poz. ${escapeHtml(
        level
      )}). Przy następnej walce ma pełną talię. Weź trop terenu „${escapeHtml(
        terrainLabel
      )}” (jeśli go nie masz) i 1 kartę kosztu 0 na odrzucone; w tej turze w fazie III dobierasz do 2 kart (zamiast 3). Bez złota, trofeum i reputacji.`,
      spawnHint: null,
    };
  }

  if (kind === "drive") {
    return {
      kind,
      removeMonster: true,
      needsSpawn: true,
      spawnLevel: level,
      terrain,
      terrainLabel,
      oldLevel: level,
      title: "Odpędzenie",
      summary: `Zdejmij żeton z <strong>${escapeHtml(locName)}</strong>. +2 złota; żeton na stos odpędzonych; karta potwora na wspólny stos odrzuconych potworów; 1 karta kosztu 0 z puli na odrzucone. Bez trofeum, reputacji i zmęczenia.`,
      spawnHint: `Nowy potwór: <strong>poziom ${escapeHtml(
        level
      )}</strong> (ten sam), teren <strong>${escapeHtml(
        terrainLabel
      )}</strong> — dobierz żeton obszaru tego terenu i wpisz jego numer poniżej. Gdy stos tego poziomu jest pusty, zrób nowy z żetonów odpędzonych.`,
    };
  }

  // defeat
  if (isSolo) {
    return {
      kind,
      removeMonster: true,
      needsSpawn: false,
      spawnLevel: null,
      terrain,
      terrainLabel,
      oldLevel: level,
      title: "Pokonanie (solo)",
      summary: `Zdejmij żeton z <strong>${escapeHtml(
        locName
      )}</strong>. +2 złota, trofeum, +reputacja, zmęczenie. <strong>Solo: nie dobierasz nowego potwora</strong> po pokonaniu.`,
      spawnHint: null,
    };
  }

  const useSpare = level === "I" && spare > 0;
  const nextLv = useSpare ? "I" : nextMonsterLevelAfterDefeat(level);
  return {
    usesSpare: useSpare,
    kind,
    removeMonster: true,
    needsSpawn: true,
    spawnLevel: nextLv,
    terrain,
    terrainLabel,
    oldLevel: level,
    title: "Pokonanie",
    summary: `Zdejmij żeton z <strong>${escapeHtml(
      locName
    )}</strong>. +2 złota, karta potwora pod planszetkę jako trofeum, +reputacja, zmęczenie. Żeton potwora do pudełka; jego żeton obszaru, powiązane tropy i zadania tropienia wracają zakryte do stosów i tasujesz je.`,
    spawnHint: `Nowy potwór: <strong>poziom ${escapeHtml(
      nextLv
    )}</strong> (${escapeHtml(level)}→${escapeHtml(
      nextLv
    )}), teren <strong>${escapeHtml(
      terrainLabel
    )}</strong> — dobierz żeton obszaru tego samego terenu i wpisz numer poniżej.${
      useSpare ? " Pokonałeś poziom I, a obok planszy leży dodatkowy żeton I — wchodzi on zamiast poziomu II." : ""
    } Gdy stos tego poziomu jest pusty, zrób nowy z żetonów odpędzonych.`,
  };
}

/** Jednoslotowy picker numeru dla nowego potwora po walce. */
export function monsterSpawnSlotHtml(board, { terrain, level }) {
  if (!terrain || !MONSTER_TERRAINS.includes(terrain)) return "";
  const t = TERRAIN[terrain];
  const opts = locationsForTerrain(terrain);
  const cur = monsterOccupyingTerrain(board, terrain);
  const num = cur?.loc?.number;
  const name = cur?.loc?.name || "— ustaw numer z żetonu —";
  const lv = normalizeMonsterLevel(level || cur?.level || "I");
  return `
    <div class="monster-terrain-slot is-filled monster-spawn-slot" data-terrain-slot="${terrain}">
      <div class="monster-terrain-head">
        <span class="monster-terrain-ico">${terrainIcon(terrain)}</span>
        <strong>${escapeHtml(t.label)}</strong>
        <span class="monster-terrain-meta">${escapeHtml(name)} · poz. ${escapeHtml(lv)}</span>
      </div>
      <div class="monster-terrain-pick" role="group" aria-label="Numer nowego obszaru">
        <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="-1" title="Poprzedni">◀</button>
        <input type="number" class="monster-num-input" data-monster-num="${terrain}" min="0" max="18" inputmode="numeric" value="${
          num != null ? escapeHtml(String(num)) : ""
        }" placeholder="#" aria-label="Numer obszaru" />
        <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="1" title="Następny">▶</button>
      </div>
      <p class="note monster-terrain-hint">Poziom ustawiony na <strong>${escapeHtml(
        lv
      )}</strong> · numery: ${opts.map((l) => l.number).join(", ")}</p>
    </div>
  `;
}

export function monstersPanelHtml(board, players = 1, firstName = "", { live = false } = {}) {
  const rule = monsterLevelRule(players, firstName);
  const levels = live ? ["I", "II", "III"] : rule.kind === "solo" ? ["I", "II", "III"] : rule.kind === "two" ? ["I", "II"] : [];
  const slots = MONSTER_TERRAINS.map((terrain) => {
    const t = TERRAIN[terrain];
    const opts = locationsForTerrain(terrain);
    const cur = monsterOccupyingTerrain(board, terrain);
    const num = cur?.loc?.number;
    const name = cur?.loc?.name || "— wybierz numer —";
    const level = cur?.level || "I";
    const filled = Boolean(cur);
    return `
      <details class="monster-terrain-slot ${filled ? "is-filled" : "is-empty"}" data-terrain-slot="${terrain}" open>
        <summary class="monster-terrain-head">
          <span class="monster-terrain-ico">${terrainIcon(terrain)}</span>
          <strong>${escapeHtml(t.label)}</strong>
          <span class="monster-terrain-meta">${filled ? escapeHtml(name) : "brak żetonu"}</span>
        </summary>
        <div class="monster-terrain-pick" role="group" aria-label="Numer obszaru: ${escapeHtml(t.label)}">
          <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="-1" title="Poprzedni obszar">◀</button>
          <input type="number" class="monster-num-input" data-monster-num="${terrain}" min="0" max="18" inputmode="numeric" value="${
            num != null ? escapeHtml(String(num)) : ""
          }" placeholder="#" aria-label="Numer obszaru ${escapeHtml(t.label)}" />
          <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="1" title="Następny obszar">▶</button>
          <button type="button" class="btn btn-secondary" data-monster-terrain-clear="${terrain}" ${
            filled ? "" : "disabled"
          }>Usuń</button>
        </div>
        <div class="monster-terrain-levels" role="group" aria-label="Poziom potwora ${escapeHtml(t.label)}">
          ${
            levels.length
              ? levels
                  .map(
                    (lv) =>
                      `<button type="button" class="btn ${
                        filled && level === lv ? "btn-primary" : "btn-secondary"
                      }" data-monster-terrain-level="${terrain}" data-level="${lv}" ${
                        filled ? "" : "disabled"
                      }>Poz. ${lv}</button>`
                  )
                  .join("")
              : `<span class="note">Poziom <strong>I</strong> (stały)</span>`
          }
        </div>
        <p class="note monster-terrain-hint">Numery ${opts
          .map((l) => l.number)
          .join(", ")}</p>
      </details>`;
  }).join("");

  return `
    <div class="monsters-panel">
      <h3>${ICO.monster()} Potwory na mapie</h3>
      ${live ? `<p class="note" style="margin:0">Podaj numer obszaru z żetonu (strzałki albo wpisz) i prawdziwy poziom potwora.</p>` : `<p class="lead" style="margin:0"><strong>${escapeHtml(rule.text)}</strong></p>
      <p class="lead" style="margin:0.35rem 0 0">Trzy żetony obszarów = <strong>3 różne tereny</strong>. Podaj <strong>numer</strong> z żetonu (strzałki albo wpisz) — drugi potwór na ten sam teren jest niemożliwy. Szkoła (np. Kaer Seren) jest OK, jeśli tak wyszło na żetonie; <strong>Behelt Nar (0)</strong> nie ma żetonu.</p>`}
      ${
        board.placeError
          ? `<p class="warn" style="margin:0.45rem 0 0" role="alert">${escapeHtml(board.placeError)}</p>`
          : ""
      }
      <div class="monster-terrain-grid">${slots}</div>
      ${live ? "" : `<p class="note" style="margin:0.45rem 0 0">Walka w fazie II jest <strong>opcjonalna</strong> — tylko gdy żeton stoi na Twoim polu.</p>`}
    </div>
  `;
}

export function ensurePlayerTrack(p, startCards = 5, startGold = 3) {
  if (typeof p.reputation !== "number") p.reputation = 0;
  if (typeof p.cards !== "number") p.cards = startCards;
  if (typeof p.gold !== "number") p.gold = startGold;
  if (!p.locationId) p.locationId = null;
  if (!p.nowDoing) p.nowDoing = "czekam";
  if (typeof p.elixirs !== "number") p.elixirs = 0;
  if (!Array.isArray(p.quests)) p.quests = [];
  if (!p.attrs || typeof p.attrs !== "object") {
    p.attrs = { attack: 1, defense: 1, alchemy: 1, specialty: 1, level: 1 };
  }
  if (typeof p.shield !== "number") p.shield = p.attrs.defense || 1;
  if (!Array.isArray(p.attrTrophies)) p.attrTrophies = [];
  if (!p.trails || typeof p.trails !== "object") {
    p.trails = { forest: null, mountain: null, water: null };
  }
  if (typeof p.resourcesApplied !== "boolean") p.resourcesApplied = false;
  return p;
}

export function handAfterFatigue(cards, rep) {
  const lose = fatigueForReputation(rep);
  const after = Math.max(0, cards - lose);
  return { lose, after, before: cards };
}

/** Faza III (instrukcja, s. 18 i karta pomocy solo s. 33): odrzuć do najwyżej 3 kart (możesz więcej), dobierz do 3 na ręce (nie „3 karty”), kup 1.
 *  Limit 7 to osobny sufit (FAQ #25), nie cel doboru w fazie III. */
export function phase3DrawHint(cardsInHand, target = 3) {
  const phase3Target = target;
  const discardTo = 3;
  const hardLimit = 7;
  const afterDiscardAssume = Math.min(cardsInHand, discardTo);
  const need = Math.max(0, phase3Target - afterDiscardAssume);
  return {
    limit: hardLimit,
    phase3Target,
    drawUpTo: need,
    afterDraw: Math.min(afterDiscardAssume, phase3Target) + need,
    note:
      cardsInHand > discardTo
        ? `Masz ${cardsInHand} → najpierw odrzucasz ${cardsInHand - discardTo} (zostaje ${discardTo}), ${need ? `dobierasz ${need}, ` : "nic nie dobierasz, "}potem kupujesz 1 (limit ręki 7). Możesz też odrzucić więcej, żeby wymienić karty.`
        : cardsInHand < phase3Target
          ? `Dobierz do ${phase3Target} na ręce: +${need} kart(y), potem kup 1 z puli (limit ręki 7).`
          : `Masz ${cardsInHand}${cardsInHand === phase3Target ? " — nie musisz nic odrzucać ani dobierać" : ""}. Możesz też odrzucić więcej kart (wymiana), potem dobierz do ${phase3Target} na ręce i kup 1.`,
  };
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Tła medalionów szkół (jak kolory na planszy). */
const SCHOOL_MEDAL_BG = {
  wilk: "#2b2b2b",
  gryf: "#c08a1c",
  niedzwiedz: "#b8362d",
  kot: "#1f2b4d",
  zmija: "#3f6d3a",
  mantikora: "#c8641f",
};

export function mapSvgHtml(
  board,
  roster,
  {
    schoolById,
    highlightFromId,
    showDisclaimer = false,
    popupHtml = null,
    setupCoachPhase = null,
    setupPreview = false,
    setupMapPawns = false,
    mapOnly = false,
    activeIdx = null,
    tableMonsters = false,
  } = {}
) {
  const setupLite = (setupPreview || setupCoachPhase != null) && !setupMapPawns;
  const setupFill = setupPreview || setupMapPawns || setupCoachPhase != null;
  const locMap = Object.fromEntries(LOCATIONS.map((l) => [l.id, l]));
  const fromId = highlightFromId || board.highlightFrom || null;
  const reachable = new Set(fromId ? neighborsOf(fromId) : []);

  const isSeaOnly = (a, b) => SEA_ONLY.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const roadSeg = ([a, b], cls) => {
    if (!locMap[a] || !locMap[b] || isSeaOnly(a, b)) return "";
    const lit =
      fromId && ((a === fromId && reachable.has(b)) || (b === fromId && reachable.has(a)));
    return `<path d="${roadPathD([a, b])}" fill="none" class="${cls}${lit ? " map-road-lit" : ""}" />`;
  };
  const roadsUnder = ROADS.map((pair) => roadSeg(pair, "map-road-under")).join("");
  const roads = ROADS.map((pair) => roadSeg(pair, "map-road")).join("");
  const seaD = seaRoutePaths();
  const seaRoutes = SEA_ROUTES.map(([a, b], i) => {
    const lit =
      fromId && ((a === fromId && reachable.has(b)) || (b === fromId && reachable.has(a)));
    return `<path d="${seaD[i]}" fill="none" class="map-sea-route${lit ? " map-sea-route-lit" : ""}" />`;
  }).join("");

  const rot = board.rotation || 0;
  const labelUpright = -rot;
  const uid = `m${Math.random().toString(36).slice(2, 9)}`;

  const numBadges = LOCATIONS.map((loc) => {
    if (typeof loc.number !== "number") return "";
    return `<g class="map-num-badge" transform="translate(${loc.x + 2.15},${loc.y + 2.15})"><g class="map-num-badge-in">
        <circle r="1.3" fill="#1e1a14" stroke="#d6be80" stroke-width="0.22"/>
        <text y="0.55" text-anchor="middle" class="map-num map-num--badge">${loc.number}</text>
      </g></g>`;
  }).join("");

  const nodes = LOCATIONS.map((loc) => {
    const t = TERRAIN[loc.terrain] || TERRAIN.forest;
    const fill = t.color;
    const selected = board.selectedLoc === loc.id ? " map-node-selected" : "";
    const here = fromId === loc.id ? " map-node-here" : "";
    const reach = reachable.has(loc.id) ? " map-node-reach" : "";
    const terrainClass = ` map-node--${loc.terrain || "forest"}`;
    const monsters = board.monsters[loc.id];
    const witches = roster
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => p.locationId === loc.id);
    const numLabel =
      typeof loc.number === "number" ? String(loc.number) : "";
    const name = String(loc.name || "");
    const nameLen = name.length;
    /* uppercase + letter-spacing w CSS → szerszy tekst niż surowa długość */
    const fontPx = nameLen >= 12 ? 1.2 : nameLen >= 9 ? 1.32 : 1.45;
    const sidePad = 1.7; /* zapas L/P, żeby tekst nie stykał z krawędzią kafelka */
    const labelW = Math.min(24, Math.max(7.2, nameLen * fontPx * 0.66 + sidePad * 2));
    const labelH = 2.15;
    const labelX = -labelW / 2;
    const labelY = -labelH / 2;
    const clipId = `${uid}-lbl-${loc.id}`;
    const clipPad = 0.55;
    const isWild = loc.terrain === "wild" || loc.id === "behelt-nar";

    /* Żeton potwora: sześciokąt z poziomem (I–III) obok lokacji, po stronie bez krawędzi planszy. */
    const flip = loc.x > 84;
    const monX = loc.x + (flip ? -6.2 : 6.2);
    const monsterBadge = monsters
      ? `<g class="map-monster-badge map-monster-badge--${loc.terrain}" transform="translate(${monX},${loc.y + 0.4}) rotate(${labelUpright})">
           <title>Potwór poziomu ${escapeXml(normalizeMonsterLevel(monsters.level))} — obszar #${escapeXml(String(loc.number))} ${escapeXml(String(loc.name || ""))}</title>
           <path d="${hexPath(0, 0, 3.15)}" fill="#6b3a2f" stroke="#f0e6d2" stroke-width="0.4"/>
           <path d="${hexPath(0, 0, 2.5)}" fill="none" stroke="rgba(240,230,210,0.35)" stroke-width="0.25"/>
           <text y="0.85" text-anchor="middle" class="map-badge-text map-monster-lvl">${escapeXml(normalizeMonsterLevel(monsters.level))}</text>
           ${
             (monsters.count || 1) > 1
               ? `<circle cx="2.4" cy="-2.4" r="1.25" fill="#f0e6d2" stroke="#6b3a2f" stroke-width="0.25"/><text x="2.4" y="-1.85" text-anchor="middle" class="map-monster-count">${escapeXml(String(monsters.count))}</text>`
               : ""
           }
         </g>`
      : "";

    const setupSchoolPawns =
      setupMapPawns && loc.school
        ? (() => {
            const here = (roster || [])
              .map((p, i) => ({ p, i }))
              .filter(({ p }) => schoolStartId(p.schoolId) === loc.id);
            return here
              .map(({ p, i }, idx) => {
                const sid = p.schoolId || "wilk";
                const dx = (idx - (here.length - 1) / 2) * 5.2;
                const num = (String(p.name || "").match(/(\d+)\s*$/) || [])[1] || String(i + 1);
                /* figurka na ciemnym cokole z pierścieniem w kolorze szkoły; numer gracza w monecie z przodu */
                return `<g class="map-setup-school-pawn" data-player="${i}" transform="translate(${loc.x + dx * 1.9},${Math.min(loc.y + 10.2, 79.6)}) scale(1.5)">
            ${pawnBaseSvg(SCHOOL_COLOR[sid] || "#888888", 2.7, escapeXml(num))}
            ${pawnFigureSvg(sid, 2.7, 'style="filter:drop-shadow(0 0 0.18px #000) drop-shadow(0 0.15px 0.2px rgba(0,0,0,.7))"')}
          </g>`;
              })
              .join("");
          })()
        : "";

    /* Na polach szkół bez żetonów graczy — pozycja i tak wynika ze startu cechu. */
    const witchBadges =
      setupSchoolPawns
        ? setupSchoolPawns
        : mapOnly || setupLite || loc.school
          ? ""
          : witches
              .map(({ i }, idx) => {
                const ox = flip ? -10.4 - idx * 2.5 : -6 - idx * 2.5;
                return `<g class="map-witch-pawn" transform="translate(${loc.x + ox},${loc.y + 0.6}) rotate(${labelUpright})">
          <circle r="1.7" fill="#244833" stroke="#d4b05a" stroke-width="0.35"/>
          <text y="0.7" text-anchor="middle" class="map-badge-text">${i + 1}</text>
        </g>`;
              })
              .join("");

    const schoolMedal = loc.school
      ? `<g class="map-school-medal" transform="translate(${loc.x + (loc.x > 84 ? 4.9 : -4.9)},${loc.y - 1.2})">
           <circle r="2.35" fill="${SCHOOL_MEDAL_BG[loc.school] || "#444"}" stroke="#f4ebd6" stroke-width="0.4"/>
           <image href="${schoolRepTokenSrc(loc.school)}?v=${MAP_PREP_PAWN_ASSET_V}" x="-1.75" y="-1.75" width="3.5" height="3.5" preserveAspectRatio="xMidYMid meet"/>
         </g>`
      : "";
    const disc = `<ellipse cx="${loc.x}" cy="${loc.y + 2.3}" rx="2.8" ry="0.85" fill="rgba(20,16,10,0.3)"/>
        <circle class="map-node-soft" cx="${loc.x}" cy="${loc.y}" r="3.5" fill="${isWild ? "#7a6b4a" : fill}" opacity="0.2"/>
        <circle class="map-node-disc" cx="${loc.x}" cy="${loc.y}" r="2.7" fill="${isWild ? "#6f6a4a" : fill}" stroke="#f4ebd6" stroke-width="0.45"/>
        <circle cx="${loc.x}" cy="${loc.y}" r="2.2" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="0.3"/>
        ${terrainGlyphSvg(isWild ? "wild" : loc.terrain, loc.x, loc.y)}
        ${schoolMedal}`;

    return `
      <g class="map-node${terrainClass}${selected}${here}${reach}" data-loc="${loc.id}" style="cursor:pointer">
        ${
          reach
            ? `<circle cx="${loc.x}" cy="${loc.y}" r="4.1" fill="none" stroke="#b8923e" stroke-width="0.5" stroke-dasharray="1.1 0.7" opacity="0.95"/>`
            : ""
        }
        ${disc}
        
        <g class="map-label-g" transform="translate(${loc.x}, ${loc.y - 4.0}) rotate(${labelUpright})">
          <clipPath id="${clipId}"><rect x="${labelX + clipPad}" y="${labelY}" width="${labelW - clipPad * 2}" height="${labelH}" rx="0.25"/></clipPath>
          <rect class="map-label-bg" x="${labelX}" y="${labelY}" width="${labelW}" height="${labelH}" rx="0.35"/>
          <text y="0" text-anchor="middle" dominant-baseline="central" class="map-label" style="font-size:${fontPx}px" clip-path="url(#${clipId})">${escapeXml(name)}</text>
        </g>
        ${monsterBadge}
        ${witchBadges}
      </g>`;
  }).join("");

  return `
    ${mapStageOpen({ setupFill, hasPopup: Boolean(popupHtml) })}
      ${mapWrapOpen({ setupFill, rot })}
      ${mapSvgOpen({ setupFill, uid, mapOnly })}
          ${mapSvgDefsHtml(uid)}
          <g class="map-board-united"${mapOnly ? "" : ` clip-path="url(#${uid}-shell)"`}>
            <g class="map-land" data-map-layer="land">
              <rect class="map-board-face" x="0.6" y="0.6" width="99.4" height="83.8" fill="#2d4a2e"/>
              <image class="map-board-art" href="${mapArtHref()}" x="0" y="0" width="100" height="85" preserveAspectRatio="none" pointer-events="none"/>
              <g class="map-sea-routes">${seaRoutes}</g>
              <g class="map-roads-under">${roadsUnder}</g>
              <g class="map-roads">${roads}</g>
              <g class="map-nodes">${nodes}</g>
              <g class="map-num-badges" pointer-events="none">${numBadges}</g>
              ${setupLite && !setupMapPawns ? "" : reputationTrackSvg(roster, board, { useTokenArt: setupMapPawns })}
            </g>
            ${mapOnly ? "" : `${woodCardPanelSvg(uid)}${woodCardSlotsSvg()}${tableMonsters ? monsterBoardSlotsSvg(monstersList(board), uid) : ""}${roundFlagSvg(board)}`}
          </g>
          ${mapOnly ? mapPawnsLayerSvg(roster, activeIdx) : ""}
          ${/* Stosy potworów i żetony leżą NAD planszą (y < 0) — poza maską kształtu planszy, inaczej są ucięte. */ ""}
          ${setupCoachPhase != null && setupCoachPhase >= 6 ? monsterLevelStacksSvg() : ""}
          ${setupCoachPhase != null && setupCoachPhase >= 7 ? locationTokensAndFightDeckSvg() : ""}
          ${setupCoachPhase != null && setupCoachPhase >= 8 ? goldBankAndDiceSvg() : ""}
      ${mapSvgClose({ mapOnly })}
      ${mapStageClose({ popupHtml })}
    ${
      showDisclaimer
        ? `<p class="note">Schemat: numery 0–18, tereny i drogi.</p>`
        : ""
    }
  `;
}

/** Figurki wszystkich wiedźminów na mapie (ekran ruchu): aktywny gracz ma złotą poświatę i znacznik „TY”. */
function mapPawnsLayerSvg(roster, activeIdx) {
  const byLoc = {};
  (roster || []).forEach((p, i) => {
    const id = p.locationId || schoolStartId(p.schoolId);
    if (!id) return;
    (byLoc[id] = byLoc[id] || []).push(i);
  });
  const out = [];
  Object.entries(byLoc).forEach(([id, list]) => {
    const loc = LOCATIONS.find((l) => l.id === id);
    if (!loc) return;
    /* aktywny na wierzch (rysowany ostatni) */
    list.sort((a, b) => (a === activeIdx) - (b === activeIdx));
    const n = list.length;
    list.forEach((i, k) => {
      const p = roster[i];
      const sid = p.schoolId || "wilk";
      const num = (String(p.name || "").match(/(\d+)\s*$/) || [])[1] || String(i + 1);
      const dx = (k - (n - 1) / 2) * 5.4;
      const x = Math.min(95, Math.max(5, loc.x + dx));
      const y = Math.min(81.5, loc.y + 5.6);
      const me = i === activeIdx;
      out.push(`<g class="map-pawn${me ? " map-pawn--me" : ""}" data-player="${i}" transform="translate(${x},${y}) scale(${me ? 1.45 : 1.25})" pointer-events="none">
        ${me ? `<ellipse cx="0" cy="0.3" rx="4.6" ry="2" fill="none" stroke="#f3d57a" stroke-width="0.5" class="map-pawn-glow"/>` : ""}
        ${pawnBaseSvg(SCHOOL_COLOR[sid] || "#888888", 2.7, escapeXml(num))}
        ${pawnFigureSvg(sid, 2.7, 'style="filter:drop-shadow(0 0 0.18px #000) drop-shadow(0 0.15px 0.2px rgba(0,0,0,.7))"')}
      </g>`);
    });
  });
  return `<g class="map-pawns">${out.join("")}</g>`;
}

/** Kolory cech na torze reputacji (jak medaliony). */
const SCHOOL_REP_COLOR = {
  wilk: "#3a2210",
  gryf: "#6e5410",
  niedzwiedz: "#541010",
  kot: "#142448",
  zmija: "#14341c",
  mantikora: "#5c2c0c",
};

function schoolRepFill(schoolId) {
  return SCHOOL_REP_COLOR[schoolId] || SCHOOL_REP_COLOR.wilk;
}

/**
 * Tor reputacji 0–4 w lewym dolnym rogu (pionowo).
 * Domyślnie: kolor ostatniego, kto zdobył poziom; hover: animacja pozostałych na poziomie.
 */
export function reputationTrackSvg(roster = [], board = null, { useTokenArt = false } = {}) {
  const cy0 = 79.6; /* 0 — dół */
  const edgePad = 85 - cy0; /* ten sam odstęp od lewej co od dołu */
  const cx = edgePad;
  const gap = 5.05;
  if (board) ensureReputationClaims(board, roster);
  const claims = Array.isArray(board?.repClaim) ? board.repClaim : [null, null, null, null, null];

  const byRep = { 0: [], 1: [], 2: [], 3: [], 4: [] };
  (roster || []).forEach((p, i) => {
    if (!p) return;
    const r = Math.min(4, Math.max(0, Math.round(Number(p.reputation) || 0)));
    byRep[r].push({ i, schoolId: p.schoolId || "wilk" });
  });

  const slots = [0, 1, 2, 3, 4]
    .map((n) => {
      const cy = cy0 - n * gap;
      const present = byRep[n];
      let leadSchool = claims[n] || null;
      const leadPlayer =
        present.find((p) => p.schoolId === leadSchool) || present[0] || null;
      if (leadPlayer) leadSchool = leadPlayer.schoolId;
      const others = leadPlayer
        ? present.filter((p) => p.i !== leadPlayer.i)
        : present;
      const tipOf = (pl) => {
        const nm = (roster[pl.i] && roster[pl.i].name) || `Gracz ${pl.i + 1}`;
        const sc = SCHOOLS.find((x) => x.id === pl.schoolId);
        return escapeHtml(`${nm} · ${sc ? sc.name : pl.schoolId} · reputacja ${n}`);
      };
      const disc = (schoolId, r) =>
        useTokenArt
          ? `<image class="map-rep-token-art" href="${schoolRepTokenSrc(schoolId)}?v=${MAP_PREP_PAWN_ASSET_V}" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" preserveAspectRatio="xMidYMid meet"/>`
          : `<circle class="map-rep-pawn-disc" r="${r - 0.05}" fill="${schoolRepFill(schoolId)}" cx="0" cy="0"/>`;
      const tokens = (leadPlayer ? [leadPlayer, ...others] : others)
        .map((pl, idx) => {
          const ox = idx === 0 ? 0 : 3.9 + (idx - 1) * 3.3;
          const r = idx === 0 ? 1.95 : 1.65;
          return `
        <g class="map-rep-tok${idx === 0 ? " map-rep-lead" : " map-rep-other"}" transform="translate(${cx + ox}, ${cy})" data-player="${pl.i}" data-card-hint="${tipOf(pl)}" tabindex="0">
          <circle class="map-rep-tok-hit" r="${r + 0.5}"/>
          ${disc(pl.schoolId, r)}
          <title>${tipOf(pl)}</title>
        </g>`;
        })
        .join("");
      const hasMore = others.length > 0;
      return `
      <g class="map-rep-slot${leadSchool ? " map-rep-slot--claimed" : ""}${hasMore ? " map-rep-slot--has-more" : ""}" data-rep="${n}">
        <circle class="map-rep-hit" cx="${cx}" cy="${cy}" r="3.1"/>
        <circle class="map-rep-ring" cx="${cx}" cy="${cy}" r="2.35"/>
        <text x="${cx}" y="${cy + 0.9}" text-anchor="middle" class="map-rep-num">${n}</text>
        ${tokens}
      </g>`;
    })
    .join("");

  return `
    <g class="map-rep-track" aria-label="Reputacja graczy 0–4">
      ${slots}
    </g>`;
}

let _mapPopupCleanup = null;

/** Dymek nad mapą: znika po 3 s albo kliku poza oknem (wybór celu zostaje). */
export function bindMapLocPopup(root, { timeoutMs = 3000 } = {}) {
  if (typeof _mapPopupCleanup === "function") {
    _mapPopupCleanup();
    _mapPopupCleanup = null;
  }
  const popup = root?.querySelector?.("#map-loc-popup");
  if (!popup) return () => {};

  let gone = false;
  let outsideTimer = null;
  const hide = () => {
    if (gone) return;
    gone = true;
    popup.classList.add("map-loc-popup--gone");
    window.clearTimeout(timer);
    if (outsideTimer) window.clearTimeout(outsideTimer);
    document.removeEventListener("pointerdown", onOutside, true);
    if (_mapPopupCleanup === hide) _mapPopupCleanup = null;
  };

  const onOutside = (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (popup.contains(t)) return;
    if (t.closest(".map-node-reach")) return;
    hide();
  };

  const timer = window.setTimeout(hide, timeoutMs);
  outsideTimer = window.setTimeout(() => {
    if (!gone) document.addEventListener("pointerdown", onOutside, true);
  }, 0);

  _mapPopupCleanup = hide;
  return hide;
}

/** Pasek narzędzi mapy usunięty — oznaczanie potworów jest w panelu Potwory. */
export function mapToolbarHtml() {
  return "";
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function terrainIcon(id) {
  if (id === "forest") return ICO.forest();
  if (id === "mountain") return ICO.mountain();
  if (id === "water") return ICO.water();
  return "";
}

export function selectedLocPanel(board, roster) {
  const loc = locById(board.selectedLoc);
  if (!loc) {
    return `<p class="lead">Kliknij lokację na mapie. Potwory ustawiasz numerami w panelu (1 na teren).</p>`;
  }
  const t = TERRAIN[loc.terrain];
  const m = monsterAt(board, loc.id);
  const here = roster
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => p.locationId === loc.id);
  const hint = actionHintFor(loc);
  const neigh = neighborsOf(loc.id)
    .map((id) => locById(id))
    .filter(Boolean)
    .map((n) => `${n.name}${typeof n.number === "number" ? ` (${n.number})` : ""}`)
    .join(", ");
  const otherSame =
    !m && MONSTER_TERRAINS.includes(loc.terrain)
      ? monsterOccupyingTerrain(board, loc.terrain)
      : null;

  return `
    <div class="loc-panel">
      <h3>${escapeHtml(loc.name)}${
        typeof loc.number === "number" ? ` <span class="loc-num">#${loc.number}</span>` : ""
      }</h3>
      <p class="lead" style="margin:0">${terrainIcon(loc.terrain)} Teren ruchu: <strong>${
        t.label
      }</strong>${loc.school ? ` · szkoła wiedźmińska` : ""}</p>
      ${
        loc.actionKey
          ? `<div class="loc-action-icon">${actionIconHtml(loc.actionKey, { width: 130, height: 40 })}</div>`
          : ""
      }
      ${hint ? `<p class="loc-action"><strong>Znak na planszy:</strong> ${escapeHtml(hint)}</p>` : ""}
      <p class="note" style="margin:0.4rem 0 0">Sąsiedzi (ścieżki): ${
        neigh ? escapeHtml(neigh) : "—"
      }</p>
      <p class="tip" style="margin:0.5rem 0 0">Po ruchu poradnik pokaże kroki tej akcji (faza I, opcjonalna).</p>
      ${
        m
          ? `<p class="warn" style="margin:0.45rem 0 0">${ICO.monster()} Potwór tu: poz. <strong>${escapeHtml(
              String(m.level || "?")
            )}</strong></p>`
          : otherSame
            ? `<p class="note" style="margin:0.45rem 0 0">${ICO.monster()} Slot „${escapeHtml(
                t.label
              )}” zajęty przez <strong>${escapeHtml(otherSame.loc.name)}</strong> (#${
                otherSame.loc.number
              }).</p>`
            : `<p class="note" style="margin:0.45rem 0 0">${ICO.monster()} Brak potwora na tym polu — ustaw numer w panelu poniżej.</p>`
      }
      <p>Wiedźmini:
        ${
          here.length
            ? here
                .map(
                  ({ p, i }) =>
                    `<span class="player-chip">${i + 1}. ${escapeHtml(p.name)}</span>`
                )
                .join(" ")
            : "—"
        }
      </p>
    </div>
  `;
}

export function movePromptHtml(board, roster) {
  const mp = board.movePrompt;
  if (!mp) return "";
  const p = roster[mp.playerIdx];
  if (!p) return "";
  return moveCostChooserHtml({
    fromLoc: locById(mp.fromId),
    toLoc: locById(mp.toId),
    playerName: p.name,
    selectedCostId: mp.costId || null,
  });
}

export function playerTrackerHtml(roster, { schoolById, activeIndex, START_RESOURCES, players, isSolo }) {
  return roster
    .map((p, i) => {
      const school = schoolById(p.schoolId);
      const iconFn = SCHOOL_ICON[p.schoolId] || ICO.specialty;
      const loc = p.locationId ? locById(p.locationId) : null;
      const fat = fatigueForReputation(Math.min(4, (p.reputation || 0) + 1));
      const nextRep = Math.min(4, (p.reputation || 0) + 1);
      const won = (p.reputation || 0) >= 4;
      const afterFat = handAfterFatigue(p.cards || 0, nextRep);
      const draw = phase3DrawHint(p.cards || 0);
      const start = START_RESOURCES[players]?.[i] || { cards: 5, gold: 3 };
      const guide = nowDoingGuideHtml(p, { isSolo: !!isSolo });

      return `
        <article class="tracker-card ${i === activeIndex ? "tracker-active" : ""}" data-track="${i}">
          <header>
            <span class="player-chip">${iconFn()}${escapeHtml(p.name)} <span>${school.short}</span></span>
            ${i === activeIndex ? `<span class="badge">Teraz gra</span>` : ""}
          </header>

          <div class="tracker-grid">
            <label>Reputacja (0–4)
              <div class="rep-row">
                ${[0, 1, 2, 3, 4]
                  .map(
                    (n) =>
                      `<button type="button" class="rep-btn ${(p.reputation || 0) === n ? "active" : ""}" data-rep="${n}" data-idx="${i}">${n}</button>`
                  )
                  .join("")}
              </div>
            </label>

            <label>Karty na ręce
              <div class="num-row num-row--cards">
                <button type="button" class="btn btn-secondary" data-cards-delta="-1" data-idx="${i}">−</button>
                <span class="num-val num-val--cards">${actionCardsHtml(p.cards ?? start.cards, { height: 22 })}</span>
                <button type="button" class="btn btn-secondary" data-cards-delta="1" data-idx="${i}">+</button>
              </div>
            </label>

            <label>Złoto
              <div class="num-row num-row--gold">
                <button type="button" class="btn btn-secondary" data-gold-delta="-1" data-idx="${i}">−</button>
                <span class="num-val num-val--coins">${goldCoinsHtml(p.gold ?? start.gold, { size: 24 })}</span>
                <button type="button" class="btn btn-secondary" data-gold-delta="1" data-idx="${i}">+</button>
              </div>
            </label>

            <label>Eliksiry (max 4)
              <div class="num-row">
                <button type="button" class="btn btn-secondary" data-elixir-delta="-1" data-idx="${i}">−</button>
                <strong class="num-val">${p.elixirs ?? 0}</strong>
                <button type="button" class="btn btn-secondary" data-elixir-delta="1" data-idx="${i}">+</button>
              </div>
            </label>
          </div>

          <p class="tip"><strong>Lokalizacja:</strong> ${
            loc ? escapeHtml(loc.name) : "szkoła startowa (ustawi się po wyborze szkoły)"
          }</p>

          ${
            (p.quests || []).length
              ? `<div class="tracker-quests">
                  <p class="step-kicker" style="margin:0.35rem 0 0.25rem">${ICO.quest()} Zadania (${p.quests.length})</p>
                  <ul class="checklist">
                    ${p.quests
                      .map((q) => {
                        const ql = q.locationId ? locById(q.locationId) : null;
                        return `<li>
                          <strong>${escapeHtml(q.title || "Zadanie")}</strong>
                          → ${ql ? escapeHtml(ql.name) : "?"}
                          ${q.eventCard ? ` · Event <strong>#${escapeHtml(String(q.eventCard))}</strong>` : ""}
                          <button type="button" class="btn btn-secondary" data-quest-done="${escapeHtml(q.id)}" data-idx="${i}">Usuń</button>
                        </li>`;
                      })
                      .join("")}
                  </ul>
                </div>`
              : ""
          }

          <div class="now-row">
            <span class="step-kicker" style="margin:0">Co robi teraz</span>
            <div class="choice-grid now-actions">
              ${NOW_ACTIONS.map(
                (a) => `
                <button type="button" class="choice ${(p.nowDoing || "czekam") === a.id ? "active" : ""}" data-now="${a.id}" data-idx="${i}">
                  <strong>${a.label}</strong>
                </button>`
              ).join("")}
            </div>
          </div>

          ${guide}

          <details class="tracker-math">
            <summary><strong>Ile kart: traci / zostaje / dobiera</strong></summary>
            <ul class="checklist">
              <li><strong>Teraz na ręce:</strong> ${p.cards ?? 0} (sufit 7; w fazie III cel doboru = <strong>3</strong>)</li>
              ${
                won
                  ? `<li><strong>Reputacja 4:</strong> ten wiedźmin wygrał grę.</li>`
                  : `<li><strong>Przy +1 reputacji (→ ${nextRep}):</strong> ${
                      nextRep >= 4
                        ? "to wygrana walką, bez zmęczenia"
                        : `zmęczenie usuwa z gry <strong>${afterFat.lose}</strong> kart(y) → ręka orientacyjnie <strong>${afterFat.after}</strong> (jeśli usuwasz z ręki)`
                    }
                <div>Instrukcja: możesz usuwać z ręki / talii / odrzuconych; potem tasujesz talię. Zmęczenie: 1, 2, 3 karty, przy 4. reputacji nie ma zmęczenia.</div>
              </li>`
              }
              <li><strong>Faza III (dobór do 3):</strong> ${escapeHtml(draw.note)}
                <div>Po kroku doboru orientacyjnie: ${draw.afterDraw} na ręce, potem kup 1 z puli.</div>
              </li>
              <li><strong>Start tej pozycji przy stole:</strong> ${actionCardsHtml(start.cards, { height: 20 })} ${goldCoinsHtml(start.gold, { size: 22 })}</li>
            </ul>
            <div class="actions" style="margin-top:0.6rem">
              ${
                won
                  ? ""
                  : `<button type="button" class="btn btn-primary" data-apply-fatigue data-idx="${i}">
                ${nextRep >= 4 ? "+1 reputacja (4. = wygrana)" : `+1 reputacja i odejmij zmęczenie z ręki (${fat} kart)`}
              </button>`
              }
              <button type="button" class="btn btn-secondary" data-apply-draw7 data-idx="${i}">
                Ustaw rękę jak po doborze fazy III (3)
              </button>
            </div>
          </details>
        </article>
      `;
    })
    .join("");
}

export {
  fatigueForReputation,
  locById,
  LOCATIONS,
  TERRAIN,
  neighborsOf,
  actionHintFor,
  schoolStartId,
  placeAtSchool,
};
