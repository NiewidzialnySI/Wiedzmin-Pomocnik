/** Kościany poker — czysta logika (bez DOM): układy, porównanie, nagrody, bot. Zasady: instrukcja s. 13–15, 33, 35. */

export const HANDS = [
  { id: "none", name: "Brak układu" },
  { id: "pair", name: "Para" },
  { id: "twoPairs", name: "Dwie pary" },
  { id: "three", name: "Trójka" },
  { id: "smallStraight", name: "Mały strit" },
  { id: "bigStraight", name: "Duży strit" },
  { id: "full", name: "Full" },
  { id: "four", name: "Kareta" },
  { id: "poker", name: "Poker" },
];

/** Nagroda z banku w pokerze solo (karta pomocy, s. 33). */
export const SOLO_REWARD = { none: 0, pair: 0, twoPairs: 1, three: 2, smallStraight: 3, bigStraight: 3, full: 4, four: 5, poker: 6 };

/**
 * Ocena 5 kości (1–6). Zwraca { rank, id, name, key } — key to krotka do porównań:
 * [ranga, ...grupy od największej liczności, przy równej — od najwyższej ściany].
 * Założenia spoza instrukcji: reszta kości od najwyższej; dwie pary — najpierw wyższa para;
 * bez układu — kości od najwyższej.
 */
export function evaluateHand(dice) {
  if (!Array.isArray(dice) || dice.length !== 5) throw new Error("Potrzeba 5 kości");
  const counts = new Map();
  for (const d of dice) counts.set(d, (counts.get(d) || 0) + 1);
  const groups = [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const sorted = [...dice].sort((a, b) => a - b).join("");
  const shape = groups.map((g) => g[1]).join("");
  let id = "none";
  if (shape === "5") id = "poker";
  else if (shape === "41") id = "four";
  else if (shape === "32") id = "full";
  else if (sorted === "23456") id = "bigStraight";
  else if (sorted === "12345") id = "smallStraight";
  else if (shape === "311") id = "three";
  else if (shape === "221") id = "twoPairs";
  else if (shape === "2111") id = "pair";
  const rank = HANDS.findIndex((h) => h.id === id);
  let faces = groups.map((g) => g[0]);
  if (id === "none") faces = [...dice].sort((a, b) => b - a);
  return { id, rank, name: HANDS[rank].name, key: [rank, ...faces] };
}

/** >0 gdy a wygrywa, <0 gdy b, 0 przy pełnej równości (wtedy wygrywa aktywny). */
export function compareHands(a, b) {
  const ka = a.key, kb = b.key;
  for (let i = 0; i < Math.max(ka.length, kb.length); i++) {
    const d = (ka[i] || 0) - (kb[i] || 0);
    if (d) return d;
  }
  return 0;
}

/** Zwycięzca pojedynku: "active" | "inactive". Pełny remis → aktywny. */
export function duelWinner(activeDice, inactiveDice) {
  const c = compareHands(evaluateHand(activeDice), evaluateHand(inactiveDice));
  return c >= 0 ? "active" : "inactive";
}

export function rollDice(n = 5, rng = Math.random) {
  return Array.from({ length: n }, () => 1 + Math.floor(rng() * 6));
}

/** Przerzut wybranych kości (maska true = przerzuć). Tylko raz — pilnuje sesja. */
export function rerollDice(dice, mask, rng = Math.random) {
  return dice.map((d, i) => (mask[i] ? 1 + Math.floor(rng() * 6) : d));
}

// ---- Bot: widzi tylko własne kości. Maksymalizuje szansę pobicia losowej ręki. ----
const keyValue = (key) => key.reduce((acc, v, i) => acc + v * 7 ** (5 - i), 0);
let _cdf = null;
function cdf() {
  if (_cdf) return _cdf;
  const vals = [];
  for (let n = 0; n < 7776; n++) {
    const d = [0, 1, 2, 3, 4].map((i) => 1 + (Math.floor(n / 6 ** i) % 6));
    vals.push(keyValue(evaluateHand(d).key));
  }
  vals.sort((a, b) => a - b);
  _cdf = vals;
  return vals;
}
function percentile(v) {
  const a = cdf();
  let lo = 0, hi = a.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] <= v) lo = m + 1; else hi = m; }
  return lo / a.length;
}

/** Maska kości do przerzucenia (true = przerzuć) dla bota. */
export function botChooseReroll(dice) {
  let best = { score: -1, mask: [false, false, false, false, false], rerolls: 0 };
  for (let m = 0; m < 32; m++) {
    const mask = [0, 1, 2, 3, 4].map((i) => !!(m & (1 << i)));
    const idx = mask.map((x, i) => (x ? i : -1)).filter((i) => i >= 0);
    const total = 6 ** idx.length;
    let sum = 0;
    for (let n = 0; n < total; n++) {
      const d = [...dice];
      idx.forEach((di, j) => { d[di] = 1 + (Math.floor(n / 6 ** j) % 6); });
      sum += percentile(keyValue(evaluateHand(d).key));
    }
    const score = sum / total;
    if (score > best.score + 1e-9 || (Math.abs(score - best.score) < 1e-9 && idx.length < best.rerolls)) {
      best = { score, mask, rerolls: idx.length };
    }
  }
  return best.mask;
}

// ---- Opisy do wyświetlania (wynik układu, suma oczek, uzasadnienie wygranej) ----
const ROMAN = ["", "I", "II", "III", "IV", "V", "VI"];
export const roman = (n) => ROMAN[n] || String(n);
export const pipSum = (dice) => dice.reduce((a, b) => a + b, 0);
/** Ile stopni drabinki (0–8) zajmuje układ: para = 1 … poker = 8. */
export const ladderStep = (hand) => hand.rank;

/** Krótki opis układu z wartościami kości, np. „VI i II”, „III na II”, „V”. */
export function handDetail(hand) {
  const f = hand.key.slice(1);
  switch (hand.id) {
    case "pair": case "three": case "four": case "poker": return roman(f[0]);
    case "twoPairs": return `${roman(f[0])} i ${roman(f[1])}`;
    case "full": return `${roman(f[0])} na ${roman(f[1])}`;
    case "none": return `najwyższa ${roman(f[0])}`;
    default: return "";
  }
}

/** Jedno zdanie: dlaczego wygrał dany układ. Pełny remis → wygrywa aktywny. */
export function explainDuel(activeDice, inactiveDice, names = { active: "aktywny", inactive: "nieaktywny" }) {
  const a = evaluateHand(activeDice), b = evaluateHand(inactiveDice);
  const c = compareHands(a, b);
  if (c === 0) return "Pełny remis układów — wygrywa gracz aktywny.";
  const [w, l] = c > 0 ? [a, b] : [b, a];
  if (a.rank !== b.rank) return `„${w.name}” jest wyższym układem niż „${l.name}”.`;
  for (let i = 1; i < w.key.length; i++) {
    if (w.key[i] !== l.key[i]) {
      const kind = i === 1 ? "wyższa wartość układu" : "wyższa kość dodatkowa";
      return `Ten sam układ „${w.name}” — decyduje ${kind}: ${roman(w.key[i])} przeciw ${roman(l.key[i])}.`;
    }
  }
  return "";
}
