/**
 * Schemat mapy wg zdjęć planszy (podstawka) — nie kopia grafiki z pudełka.
 * Numery, tereny i drogi zbliżone do fizycznej planszy; pozycje % pod SVG.
 */

export const TERRAIN = {
  /* Kolory zbliżone do żetonów na fizycznej planszy (las / góry / woda). */
  forest: { id: "forest", label: "Las", color: "#3f6f3a", ink: "#f3efe4" },
  mountain: { id: "mountain", label: "Góry", color: "#6e737c", ink: "#f3efe4" },
  water: { id: "water", label: "Woda", color: "#3a6ea0", ink: "#f3efe4" },
  wild: { id: "wild", label: "Uniwersalny", color: "#7a6b4a", ink: "#f3efe4" },
  school: { id: "school", label: "Szkoła", color: "#c4a14a", ink: "#1a1814" },
};

/**
 * Akcje obszarów — skróty ze znaków na planszy (pomoc przy stole).
 * Szkoły: trening atrybutu za złoto (−2/−3/−4/−5 = koszt poziomu docelowego).
 */
/**
 * Znaki pod nazwami lokacji — skróty z instrukcji (Akcje obszarów).
 * Akcja jest opcjonalna, w fazie I, każdy konkretny znak najwyżej raz na turę.
 */
export const LOCATION_ACTION_HINTS = {
  schoolTrain:
    "Szkoła: zapłać złoto = poziom docelowy (aktualny+1, zwykle 2–5) → +1 atak / obrona / alchemia. Specjalność tylko we własnej szkole.",
  trailGold:
    "Akcja tropienia (opcjonalna): bierzesz +1 złoto z banku, wybierasz potwora i kładziesz żeton obszaru jego terenu z 1 złotem z banku. Samo wejście nie daje złota.",
  dicePoker: "Kościany poker z miejscowymi: 1 złoto do puli (+2 z banku); gracz po prawej rzuca za miejscowych.",
  cleanPool: "Jeśli masz 0 złota → weź +1 złoto. Możesz też spalić (usunąć z gry) 1–2 karty z puli na polach z płomieniem.",
  trashDraw:
    "Usuń 1 kartę z ręki z gry → kup 1 kartę z odkrytej puli (koszt nowej: ≤, = albo o 1 wyższy od usuniętej).",
  defenseLevel: "Darmowy trening: obrona ≤ poziom wiedźmina → +1 obrona (i +1 tarcza).",
  alchemyLevel:
    "Darmowy trening: alchemia ≤ poziom wiedźmina → +1 alchemia (przy podniesieniu alchemii zawsze dobierasz 1 eliksir).",
  specialtyLevel: "Darmowy trening: zdolność specjalna ≤ poziom wiedźmina → +1 specjalność.",
  attackLevel: "Darmowy trening: atak ≤ poziom wiedźmina → +1 atak.",
  gainElixir: "Dobierz 1 kartę eliksiru (limit 4 przy sobie).",
  cintraElixir: "Dobierz 1 kartę eliksiru (limit 4 przy sobie).",
};

/** id → lokacja. `number` = numer na planszy; `terrain` = ikona terenu do ruchu. */
export const LOCATIONS = [
  {
    id: "kaer-seren",
    name: "Kaer Seren",
    number: 1,
    terrain: "water",
    school: "gryf",
    x: 18.1,
    y: 12.2,
    actionKey: "schoolTrain",
  },
  {
    id: "hengfors",
    name: "Hengfors",
    number: 2,
    terrain: "mountain",
    x: 46.8,
    y: 12.9,
    actionKey: "trailGold",
  },
  {
    id: "kaer-morhen",
    name: "Kaer Morhen",
    number: 3,
    terrain: "mountain",
    school: "wilk",
    x: 84.3,
    y: 8.3,
    actionKey: "schoolTrain",
  },
  {
    id: "ban-ard",
    name: "Ban Ard",
    number: 4,
    terrain: "water",
    x: 84.3,
    y: 23,
    actionKey: "alchemyLevel",
  },
  {
    id: "cidaris",
    name: "Cidaris",
    number: 5,
    terrain: "water",
    x: 14.0,
    y: 29,
    actionKey: "defenseLevel",
  },
  {
    id: "novigrad",
    name: "Novigrad",
    number: 6,
    terrain: "forest",
    x: 28.3,
    y: 24.8,
    actionKey: "dicePoker",
  },
  {
    id: "wyzima",
    name: "Wyzima",
    number: 7,
    terrain: "forest",
    x: 44.7,
    y: 27.4,
    actionKey: "cleanPool",
  },
  {
    id: "vengerberg",
    name: "Vengerberg",
    number: 8,
    terrain: "forest",
    x: 74,
    y: 34,
    actionKey: "trashDraw",
  },
  {
    id: "cintra",
    name: "Cintra",
    number: 9,
    terrain: "mountain",
    x: 18.1,
    y: 43.0,
    actionKey: "cintraElixir",
  },
  {
    id: "haern-caduch",
    name: "Haern Caduch",
    number: 10,
    terrain: "forest",
    school: "niedzwiedz",
    x: 44.7,
    y: 48.6,
    actionKey: "schoolTrain",
  },
  {
    id: "beauclair",
    name: "Beauclair",
    number: 11,
    terrain: "mountain",
    x: 76.1,
    y: 49.4,
    actionKey: "gainElixir",
  },
  {
    id: "glenmore",
    name: "Glenmore",
    number: 12,
    terrain: "water",
    x: 24.2,
    y: 57.3,
    actionKey: "specialtyLevel",
  },
  {
    id: "doldeth",
    name: "Doldeth",
    number: 13,
    terrain: "mountain",
    x: 25.6,
    y: 71.5,
    actionKey: "trailGold",
  },
  {
    id: "loc-ichaer",
    name: "Loc Ichaer",
    number: 14,
    terrain: "water",
    x: 53.6,
    y: 66.7,
    actionKey: "dicePoker",
  },
  {
    id: "gorthur-gvaed",
    name: "Gorthur Gvaed",
    number: 15,
    terrain: "water",
    school: "zmija",
    x: 91.1,
    y: 59.5,
    actionKey: "schoolTrain",
  },
  {
    id: "dhuwod",
    name: "Dhuwod",
    number: 16,
    terrain: "forest",
    x: 38,
    y: 74.5,
    actionKey: "gainElixir",
  },
  {
    id: "stygga",
    name: "Stygga",
    number: 17,
    terrain: "forest",
    school: "kot",
    x: 69,
    y: 73.5,
    actionKey: "schoolTrain",
  },
  {
    id: "ard-modron",
    name: "Ard Modron",
    number: 18,
    terrain: "mountain",
    x: 87.7,
    y: 74.5,
    actionKey: "attackLevel",
  },
  {
    id: "behelt-nar",
    name: "Behelt Nar",
    number: 0,
    terrain: "wild",
    school: "mantikora",
    x: 91.5,
    y: 43.8,
    actionKey: "schoolTrain",
  },
];

/**
 * Połączenia (drogi + trasy morskie) — ruch tylko do sąsiada po ścieżce.
 * Graf od użytkownika (lokacje 0–18), sprawdzony ze zdjęciami planszy. Rozwidlenie dróg bez lokacji
 * łączy bezpośrednio wszystkie lokacje, do których prowadzą jego drogi (instrukcja: sąsiaduje obszar
 * „bezpośrednio połączony drogą”), stąd pary typu Kaer Seren–Hengfors–Novigrad.
 */
export const ROADS = (() => {
  const pairs = [
    // 0 Behelt Nar
    ["behelt-nar", "vengerberg"],
    ["behelt-nar", "ban-ard"],
    ["behelt-nar", "beauclair"],
    ["behelt-nar", "gorthur-gvaed"],
    // 1 Kaer Seren
    ["kaer-seren", "cintra"],
    ["kaer-seren", "cidaris"],
    ["kaer-seren", "novigrad"],
    ["kaer-seren", "hengfors"],
    // 2 Hengfors
    ["hengfors", "novigrad"],
    ["hengfors", "wyzima"],
    ["hengfors", "kaer-morhen"],
    // 3 Kaer Morhen
    ["kaer-morhen", "wyzima"],
    ["kaer-morhen", "ban-ard"],
    // 4 Ban Ard
    ["ban-ard", "vengerberg"],
    ["ban-ard", "wyzima"],
    // 5 Cidaris
    ["cidaris", "cintra"],
    ["cidaris", "novigrad"],
    // 6 Novigrad
    ["novigrad", "cintra"],
    ["novigrad", "wyzima"],
    // 7 Wyzima
    ["wyzima", "cintra"],
    ["wyzima", "vengerberg"],
    ["wyzima", "beauclair"],
    ["wyzima", "haern-caduch"],
    // 8 Vengerberg
    ["vengerberg", "beauclair"],
    // 9 Cintra
    ["cintra", "glenmore"],
    ["cintra", "haern-caduch"],
    // 10 Haern Caduch
    ["haern-caduch", "glenmore"],
    ["haern-caduch", "loc-ichaer"],
    ["haern-caduch", "beauclair"],
    // 11 Beauclair
    ["beauclair", "loc-ichaer"],
    ["beauclair", "ard-modron"],
    ["beauclair", "gorthur-gvaed"],
    // 12 Glenmore
    ["glenmore", "doldeth"],
    ["glenmore", "loc-ichaer"],
    // 13 Doldeth
    ["doldeth", "loc-ichaer"],
    ["doldeth", "dhuwod"],
    // 14 Loc Ichaer
    ["loc-ichaer", "dhuwod"],
    ["loc-ichaer", "stygga"],
    ["loc-ichaer", "ard-modron"],
    ["loc-ichaer", "gorthur-gvaed"],
    // 15 Gorthur Gvaed
    ["gorthur-gvaed", "ard-modron"],
    // 16 Dhuwod
    ["dhuwod", "stygga"],
    // 17 Stygga
    ["stygga", "ard-modron"],
  ];
  const seen = new Set();
  const out = [];
  for (const [a, b] of pairs) {
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push([a, b]);
  }
  return out;
})();

/**
 * Rozwidlenia dróg bez lokacji (wg zdjęć planszy). Tylko do RYSOWANIA — graf ruchu to ROADS wyżej.
 * `w` = wagi lokacji, z których liczymy położenie rozwidlenia (suma dowolna).
 */
export const ROAD_FORKS = [
  { id: "f-jezioro", members: ["kaer-seren", "hengfors", "novigrad"], w: [0.34, 0.4, 0.26] },
  { id: "f-novigrad", members: ["novigrad", "wyzima", "cintra"], w: [0.42, 0.33, 0.25] },
  { id: "f-morhen", members: ["wyzima", "kaer-morhen", "ban-ard"], w: [0.2, 0.38, 0.42] },
  { id: "f-vengerberg-e", members: ["vengerberg", "ban-ard", "behelt-nar"], w: [0.3, 0.35, 0.35] },
  { id: "f-vengerberg-s", members: ["vengerberg", "beauclair", "behelt-nar"], w: [0.3, 0.3, 0.4] },
  { id: "f-glenmore", members: ["cintra", "glenmore", "haern-caduch"], w: [0.35, 0.25, 0.4] },
  { id: "f-stygga", members: ["dhuwod", "loc-ichaer", "stygga"], w: [0.18, 0.42, 0.4] },
  { id: "f-skrzyzowanie", members: ["beauclair", "loc-ichaer", "gorthur-gvaed"], w: [0.42, 0.28, 0.3] },
];

/** Rozwidlenie tuż przed Ard Modron (dochodzą tu drogi z Gorthur Gvaed, Loc Ichaer i skrzyżowania). */
export const ARD_FORK = { id: "f-ard", from: "f-skrzyzowanie", to: "ard-modron", t: 0.78 };

/** Trasy morskie (linie przerywane) — rysowane osobno od dróg. */
export const SEA_ROUTES = [
  ["kaer-seren", "novigrad"],
  ["kaer-seren", "cidaris"],
  ["kaer-seren", "cintra"],
  ["cidaris", "cintra"],
];

/** Trasy morskie bez drogi lądowej (nie rysujemy ich jako drogi). */
export const SEA_ONLY = [
  ["kaer-seren", "cidaris"],
  ["kaer-seren", "cintra"],
];

/** Szkoła gracza → lokacja startowa na planszy (podstawka). */
export const SCHOOL_START = {
  wilk: "kaer-morhen",
  gryf: "kaer-seren",
  niedzwiedz: "haern-caduch",
  kot: "stygga",
  zmija: "gorthur-gvaed",
  mantikora: "behelt-nar",
};

export function locById(id) {
  return LOCATIONS.find((l) => l.id === id);
}

export function schoolStartId(schoolId) {
  return SCHOOL_START[schoolId] || null;
}

export function isSchoolLocationId(locId) {
  const loc = locById(locId);
  return Boolean(loc?.school && loc.school !== "mantikora");
}

/** Ustaw pionek na szkole startowej. `force` — zawsze (np. zmiana szkoły w składzie). */
export function placeAtSchool(player, { force = false } = {}) {
  if (!player) return null;
  const start = schoolStartId(player.schoolId);
  if (!start) return null;
  if (
    force ||
    !player.locationId ||
    isSchoolLocationId(player.locationId) ||
    player.locationId === schoolStartId(player._prevSchoolId)
  ) {
    player.locationId = start;
  }
  return start;
}

export function neighborsOf(id) {
  const out = [];
  for (const [a, b] of ROADS) {
    if (a === id) out.push(b);
    else if (b === id) out.push(a);
  }
  return out;
}

export function actionHintFor(loc) {
  if (!loc?.actionKey) return "";
  return LOCATION_ACTION_HINTS[loc.actionKey] || "";
}

/**
 * Zmęczenie przy wejściu na pole reputacji N (symbol po lewej stronie toru, między
 * poprzednim a nowym polem; potwierdzone na skanie planszy: 1, 2, 3 karty).
 * Wejście na 4. pole = natychmiastowa wygrana, więc zmęczenia już nie ma (0).
 */
export const FATIGUE_ON_REP = { 1: 1, 2: 2, 3: 3, 4: 0 };

/**
 * Złoto za wygraną walkę z wiedźminem wg reputacji PRZECIWNIKA (liczba przy polu toru
 * na planszy, obok skrzyżowanych mieczy): 1, 2, 3, 3 dla reputacji 0, 1, 2, 3.
 */
export const GOLD_VS_WITCHER_BY_REP = { 0: 1, 1: 2, 2: 3, 3: 3 };


export function fatigueForReputation(rep) {
  return FATIGUE_ON_REP[rep] ?? 0;
}
