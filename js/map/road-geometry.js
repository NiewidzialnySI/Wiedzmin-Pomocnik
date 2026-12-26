import { LOCATIONS, ROADS, ROAD_FORKS, ARD_FORK, SEA_ROUTES, SEA_ONLY } from "../map-data.js";

const locMap = Object.fromEntries(LOCATIONS.map((l) => [l.id, l]));

function forkPoints() {
  const pts = {};
  for (const f of ROAD_FORKS) {
    const sum = f.w.reduce((a, b) => a + b, 0);
    let x = 0;
    let y = 0;
    f.members.forEach((id, i) => {
      x += locMap[id].x * (f.w[i] / sum);
      y += locMap[id].y * (f.w[i] / sum);
    });
    pts[f.id] = { x, y };
  }
  const a = pts[ARD_FORK.from];
  const b = locMap[ARD_FORK.to];
  pts[ARD_FORK.id] = { x: a.x + (b.x - a.x) * ARD_FORK.t, y: a.y + (b.y - a.y) * ARD_FORK.t };
  return pts;
}

export const FORK_POINTS = forkPoints();

/** Punkty trasy dla krawędzi grafu: lokacja → (rozwidlenia) → lokacja. */
export function roadWaypoints(a, b) {
  const pair = new Set([a, b]);
  const has = (x, y) => pair.has(x) && pair.has(y);
  let via = null;
  if (has("ard-modron", "beauclair")) via = ["f-skrzyzowanie", ARD_FORK.id];
  else if (has("ard-modron", "gorthur-gvaed")) via = ["f-skrzyzowanie", ARD_FORK.id];
  else if (has("ard-modron", "loc-ichaer")) via = [ARD_FORK.id];
  else {
    const f = ROAD_FORKS.find((g) => g.members.includes(a) && g.members.includes(b));
    if (f) via = [f.id];
  }
  const A = locMap[a];
  const B = locMap[b];
  if (!A || !B) return null;
  const pts = [{ x: A.x, y: A.y }];
  for (const id of via || []) pts.push(FORK_POINTS[id]);
  pts.push({ x: B.x, y: B.y });
  // zawsze rysuj od pierwszego w kolejności grafu (stabilny kształt niezależnie od kierunku)
  return pts;
}

const isSeaOnlyPair = (a, b) => SEA_ONLY.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

const f1 = (n) => Math.round(n * 10) / 10;

/** Gładka krzywa (Catmull-Rom → Béziery) przez punkty; dla 2 punktów — łagodny łuk. */
export function smoothPath(pts, seed = "", bend = 0.07) {
  if (pts.length === 2) {
    const [p, q] = pts;
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const sign = hash(seed) % 2 ? 1 : -1;
    const k = bend * (0.6 + ((hash(seed + "k") % 100) / 100) * 0.8) * sign;
    const cx = (p.x + q.x) / 2 - dy * k;
    const cy = (p.y + q.y) / 2 + dx * k;
    return `M${f1(p.x)} ${f1(p.y)} Q${f1(cx)} ${f1(cy)} ${f1(q.x)} ${f1(q.y)}`;
  }
  let d = `M${f1(pts[0].x)} ${f1(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${f1(c1x)} ${f1(c1y)} ${f1(c2x)} ${f1(c2y)} ${f1(p2.x)} ${f1(p2.y)}`;
  }
  return d;
}

/**
 * Sieć dróg z jednych, wspólnych odcinków: każdy odcinek lokacja–rozwidlenie, rozwidlenie–rozwidlenie
 * i rozwidlenie–lokacja jest jedną krzywą, której używają wszystkie połączenia przechodzące tamtędy.
 * Dzięki temu drogi malowane na tle i podświetlenie ruchu nakładają się dokładnie, a przy rozwidleniach nie ma podwójnych linii.
 */
const nodeKey = (p) => `${f1(p.x)},${f1(p.y)}`;
const edgeKey = (p, q) => [nodeKey(p), nodeKey(q)].sort().join("|");

/** Krzywa odcinka (sześcienna, lekki zakręt „S”) — taka sama dla obu kierunków. */
function edgeCurve(p, q) {
  const key = edgeKey(p, q);
  const flip = nodeKey(p) > nodeKey(q);
  const lo = flip ? q : p;
  const hi = flip ? p : q;
  const dx = hi.x - lo.x;
  const dy = hi.y - lo.y;
  const r1 = ((hash(`${key}a`) % 200) - 100) / 100;
  const r2 = ((hash(`${key}b`) % 200) - 100) / 100;
  const k1 = 0.09 * r1;
  const k2 = 0.09 * r2;
  const nx = -dy;
  const ny = dx;
  let c1 = { x: lo.x + dx / 3 + nx * k1, y: lo.y + dy / 3 + ny * k1 };
  let c2 = { x: lo.x + (dx * 2) / 3 + nx * k2, y: lo.y + (dy * 2) / 3 + ny * k2 };
  if (flip) [c1, c2] = [c2, c1];
  return ` C${f1(c1.x)} ${f1(c1.y)} ${f1(c2.x)} ${f1(c2.y)} ${f1(q.x)} ${f1(q.y)}`;
}

export function roadPathD([a, b]) {
  const pts = roadWaypoints(a, b);
  if (!pts) return "";
  let d = `M${f1(pts[0].x)} ${f1(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    d += edgeCurve(pts[i], pts[i + 1]);
  }
  return d;
}

/** Wszystkie unikalne odcinki dróg (bez powtórzeń), jako ścieżki SVG — do malowania tła. */
export function roadEdgePaths() {
  const seen = new Map();
  for (const [a, b] of ROADS) {
    if (SEA_ROUTES.some(([x, y]) => (x === a && y === b) || (x === b && y === a)) && isSeaOnlyPair(a, b)) continue;
    const pts = roadWaypoints(a, b);
    if (!pts) continue;
    for (let i = 0; i < pts.length - 1; i++) {
      const key = edgeKey(pts[i], pts[i + 1]);
      if (seen.has(key)) continue;
      seen.set(key, `M${f1(pts[i].x)} ${f1(pts[i].y)}${edgeCurve(pts[i], pts[i + 1])}`);
    }
  }
  return [...seen.values()];
}

/** Punkt na morzu, w którym rozwidla się trasa Kaer Seren – Cidaris – Cintra. */
export const SEA_FORK = { x: 6.5, y: 28 };

export function seaRoutePaths() {
  const SEA_START = { x: 7.5, y: 14 };
  return SEA_ROUTES.map(([a, b]) => {
    const A = locMap[a];
    const B = locMap[b];
    if (a === "kaer-seren" && b === "novigrad") {
      return smoothPath([A, { x: 14.5, y: 21 }, { x: 19.5, y: 25 }, B].map((p) => ({ x: p.x, y: p.y })), `${a}~${b}`);
    }
    if (a === "kaer-seren") {
      /* Wspólny początek (Kaer Seren → rozwidlenie na morzu) jest jedną krzywą dla obu tras; potem każda osobno do celu. */
      const shared = smoothPath([A, SEA_START, SEA_FORK].map((p) => ({ x: p.x, y: p.y })), "kaer-seren~fork");
      return `${shared}${edgeCurve(SEA_FORK, B)}`;
    }
    return smoothPath([A, { x: 8.5, y: 33.5 }, B].map((p) => ({ x: p.x, y: p.y })), `${a}~${b}`);
  });
}
