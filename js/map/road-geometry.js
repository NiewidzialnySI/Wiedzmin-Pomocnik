import { LOCATIONS, ROADS, ROAD_FORKS, ARD_FORK, SEA_ROUTES } from "../map-data.js";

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

export function roadPathD([a, b]) {
  const pts = roadWaypoints(a, b);
  if (!pts) return "";
  return smoothPath(pts, `${a}|${b}`);
}

/** Punkt na morzu, w którym rozwidla się trasa Kaer Seren – Cidaris – Cintra. */
export const SEA_FORK = { x: 6.5, y: 28 };

export function seaRoutePaths() {
  return SEA_ROUTES.map(([a, b]) => {
    const A = locMap[a];
    const B = locMap[b];
    let pts;
    if (a === "kaer-seren" && b === "novigrad") {
      pts = [A, { x: 14.5, y: 21 }, { x: 19.5, y: 25 }, B];
    } else if (a === "kaer-seren") {
      pts = [A, { x: 7.5, y: 14 }, SEA_FORK, B];
    } else {
      pts = [A, { x: 8.5, y: 33.5 }, B];
    }
    return smoothPath(pts.map((p) => ({ x: p.x, y: p.y })), `${a}~${b}`);
  });
}
