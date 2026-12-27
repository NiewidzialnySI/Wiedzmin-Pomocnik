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

/**
 * Styczne w rozwidleniach: przez rozwidlenie przechodzą dwie „najbardziej przeciwne” drogi i one łączą się gładko,
 * trzecia dochodzi pod kątem (jak rozwidlenie w kształcie litery Y). W lokacjach styczna to kierunek odcinka.
 */
let tangentCache = null;
function forkTangents() {
  if (tangentCache) return tangentCache;
  const adj = new Map();
  const add = (node, other) => {
    const k = nodeKey(node);
    if (!adj.has(k)) adj.set(k, []);
    const list = adj.get(k);
    const ek = edgeKey(node, other);
    if (list.some((e) => e.ek === ek)) return;
    const dx = other.x - node.x;
    const dy = other.y - node.y;
    const len = Math.hypot(dx, dy) || 1;
    list.push({ ek, d: { x: dx / len, y: dy / len } });
  };
  for (const [a, b] of ROADS) {
    if (isSeaOnlyPair(a, b)) continue;
    const pts = roadWaypoints(a, b);
    if (!pts) continue;
    for (let i = 0; i < pts.length - 1; i++) {
      add(pts[i], pts[i + 1]);
      add(pts[i + 1], pts[i]);
    }
  }
  const forkKeys = new Set(Object.values(FORK_POINTS).map(nodeKey));
  const out = new Map();
  for (const [k, list] of adj) {
    if (!forkKeys.has(k) || list.length < 2) continue;
    let best = null;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const dot = list[i].d.x * list[j].d.x + list[i].d.y * list[j].d.y;
        if (!best || dot < best.dot) best = { dot, i, j };
      }
    }
    const A = list[best.i];
    const B = list[best.j];
    let tx = A.d.x - B.d.x;
    let ty = A.d.y - B.d.y;
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    out.set(`${k}#${A.ek}`, { x: tx, y: ty });
    out.set(`${k}#${B.ek}`, { x: -tx, y: -ty });
  }
  tangentCache = out;
  return out;
}

/** Krzywa odcinka (sześcienna, z gładkim przejściem przez rozwidlenia) — taka sama dla obu kierunków. */
function edgeCurve(p, q) {
  const key = edgeKey(p, q);
  const flip = nodeKey(p) > nodeKey(q);
  const lo = flip ? q : p;
  const hi = flip ? p : q;
  const dx = hi.x - lo.x;
  const dy = hi.y - lo.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const tans = forkTangents();
  const tLo = tans.get(`${nodeKey(lo)}#${key}`) || { x: ux, y: uy };
  const tHi = tans.get(`${nodeKey(hi)}#${key}`) || { x: -ux, y: -uy };
  const mag = (salt) => {
    const r = (hash(`${key}${salt}`) % 100) / 100;
    const sign = hash(`${key}s${salt}`) % 2 ? 1 : -1;
    return sign * (0.06 + 0.1 * r);
  };
  const k1 = mag("a");
  const k2 = mag("b");
  let c1 = { x: lo.x + tLo.x * len * 0.36 + nx * len * k1, y: lo.y + tLo.y * len * 0.36 + ny * len * k1 };
  let c2 = { x: hi.x + tHi.x * len * 0.36 + nx * len * k2, y: hi.y + tHi.y * len * 0.36 + ny * len * k2 };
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

/**
 * Trasy morskie: jedna gładka linia wzdłuż wybrzeża (pień) od Kaer Seren do Cintry, a do portów w Cidaris i Cintrze
 * odchodzą krótkie odnogi. Wspólne odcinki są tymi samymi krzywymi, więc trasy się nakładają, a nie krzyżują.
 */
const SEA_TRUNK = [
  null, // Kaer Seren (uzupełniane z LOCATIONS)
  { x: 11.5, y: 14.2 },
  { x: 7.4, y: 19 },
  { x: 6.3, y: 25 },
  SEA_FORK, // rozwidlenie przy Cidaris
  { x: 8.2, y: 35 },
  { x: 11.2, y: 40.2 },
  null, // Cintra
];
const SEA_FORK_IDX = 4;

export function seaRoutePaths() {
  const A = locMap["kaer-seren"];
  const trunk = SEA_TRUNK.map((p, i) => (i === 0 ? A : i === SEA_TRUNK.length - 1 ? locMap.cintra : p));
  const seg = (i) => {
    const p0 = trunk[i - 1] || trunk[i];
    const p1 = trunk[i];
    const p2 = trunk[i + 1];
    const p3 = trunk[i + 2] || trunk[i + 1];
    return {
      p1,
      p2,
      c1: { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      c2: { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
    };
  };
  const fwd = (i) => {
    const g = seg(i);
    return ` C${f1(g.c1.x)} ${f1(g.c1.y)} ${f1(g.c2.x)} ${f1(g.c2.y)} ${f1(g.p2.x)} ${f1(g.p2.y)}`;
  };
  const trunkFrom = (from, to) => {
    let d = "";
    for (let i = from; i < to; i++) d += fwd(i);
    return d;
  };
  const start = (p) => `M${f1(p.x)} ${f1(p.y)}`;
  const last = trunk.length - 1;
  return SEA_ROUTES.map(([a, b]) => {
    if (a === "kaer-seren" && b === "novigrad") {
      const B = locMap[b];
      return smoothPath([A, { x: 14.5, y: 21 }, { x: 19.5, y: 25 }, B].map((p) => ({ x: p.x, y: p.y })), `${a}~${b}`);
    }
    if (a === "kaer-seren" && b === "cidaris") {
      return `${start(A)}${trunkFrom(0, SEA_FORK_IDX)}${edgeCurve(SEA_FORK, locMap.cidaris)}`;
    }
    if (a === "kaer-seren" && b === "cintra") return `${start(A)}${trunkFrom(0, last)}`;
    /* Cidaris – Cintra: odnoga od rozwidlenia przy Cidaris w dół wspólnym pniem */
    return `${start(locMap.cidaris)}${edgeCurve(locMap.cidaris, SEA_FORK)}${trunkFrom(SEA_FORK_IDX, last)}`;
  });
}
