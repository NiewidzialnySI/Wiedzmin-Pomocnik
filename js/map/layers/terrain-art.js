/**
 * Własna ilustracja tła planszy (schemat inspirowany układem prawdziwej planszy:
 * morze po zachodniej stronie, góry na północy i wschodzie, lasy, rzeki).
 * To rysunek wektorowy, nie kopia grafiki z pudełka. Współrzędne = jednostki viewBox mapy (0–100 × 0–84).
 */

/* Skan (px) → jednostki mapy; punkty brzegu odczytane z planszy. */
const sx = (px) => Math.round(((px - 317) / 728 * 99.4 + 0.6) * 10) / 10;
const sy = (py) => Math.round(((py - 190) / 790 * 83.8 + 0.6) * 10) / 10;

const COAST_SCAN = [
  [317, 252], [372, 250], [404, 266], [414, 290], [440, 304], [452, 326], [462, 366], [468, 404],
  [452, 432], [430, 456], [408, 482], [402, 520], [412, 548], [404, 578], [396, 604], [406, 642],
  [420, 690], [440, 746], [456, 792], [470, 832], [482, 884], [502, 934], [522, 990],
];

function coastPath() {
  const pts = COAST_SCAN.map(([x, y]) => ({ x: sx(x), y: sy(y) }));
  let d = `M0 ${pts[0].y}`;
  d += ` L${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1];
    const q = pts[i];
    d += ` Q${p.x + (q.x - p.x) * 0.2} ${q.y - (q.y - p.y) * 0.2} ${q.x} ${q.y}`;
  }
  return { fill: `${d} L0 90 Z`, line: d.replace(`M0 ${pts[0].y} L`, "M") };
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const f1 = (n) => Math.round(n * 10) / 10;

/** Kępa gór: [środek x, y, promień x, promień y, liczba szczytów] */
const RANGES = [
  [30, 2.2, 22, 3.2, 11], [58, 2.4, 22, 3.2, 12], [86, 6, 14, 9, 14],
  [60, 15, 6, 5, 5], [66, 31, 8, 6, 7], [54, 46, 6, 4, 4], [30, 47, 5, 4, 3],
  [66, 56, 9, 5, 7], [86, 64, 12, 12, 14], [78, 80, 12, 3, 7], [50, 80, 6, 3, 5],
  [18, 77, 6, 4, 4], [30, 62, 3, 3, 3], [22, 38, 3, 3, 2],
];

function mountainsSvg() {
  const r = rng(7);
  const out = [];
  for (const [cx, cy, rx, ry, n] of RANGES) {
    const peaks = [];
    for (let i = 0; i < n; i++) {
      peaks.push({
        x: cx + (r() * 2 - 1) * rx,
        y: cy + (r() * 2 - 1) * ry,
        s: 2.2 + r() * 2.2,
      });
    }
    peaks.sort((a, b) => a.y - b.y);
    for (const p of peaks) {
      const w = p.s;
      const h = p.s * 1.15;
      const tip = { x: p.x + (r() - 0.5) * 0.4, y: p.y - h };
      out.push(
        `<path d="M${f1(p.x - w)} ${f1(p.y)} L${f1(tip.x)} ${f1(tip.y)} L${f1(p.x + w)} ${f1(p.y)} Z" fill="#7d7a74"/>` +
          `<path d="M${f1(tip.x)} ${f1(tip.y)} L${f1(p.x + w)} ${f1(p.y)} L${f1(p.x + w * 0.1)} ${f1(p.y)} Z" fill="#5d5a55"/>` +
          `<path d="M${f1(tip.x)} ${f1(tip.y)} L${f1(tip.x - w * 0.34)} ${f1(tip.y + h * 0.34)} L${f1(tip.x + w * 0.05)} ${f1(tip.y + h * 0.26)} L${f1(tip.x + w * 0.3)} ${f1(tip.y + h * 0.36)} Z" fill="#e9e6df" opacity="0.9"/>`
      );
    }
  }
  return `<g class="map-art-mountains" opacity="0.9">${out.join("")}</g>`;
}

/** Lasy: [środek x, y, promień x, promień y, liczba drzew] */
const FORESTS = [
  [32, 38, 10, 5, 34], [62, 22, 5, 5, 14], [72, 25, 5, 4, 12], [86, 22, 3, 5, 8], [64, 36, 4, 3, 8],
  [58, 66, 6, 3, 12], [44, 70, 7, 3, 14], [80, 66, 4, 3, 7], [34, 28, 4, 3, 8], [70, 48, 3, 3, 6],
  [12, 78, 6, 3, 8], [52, 33, 5, 3, 8],
];

function forestsSvg() {
  const r = rng(21);
  const out = [];
  for (const [cx, cy, rx, ry, n] of FORESTS) {
    const trees = [];
    for (let i = 0; i < n; i++) {
      trees.push({ x: cx + (r() * 2 - 1) * rx, y: cy + (r() * 2 - 1) * ry, s: 0.8 + r() * 0.5 });
    }
    trees.sort((a, b) => a.y - b.y);
    for (const t of trees) {
      const w = 0.85 * t.s;
      const h = 2.1 * t.s;
      out.push(
        `<path d="M${f1(t.x)} ${f1(t.y - h)} L${f1(t.x + w)} ${f1(t.y)} L${f1(t.x - w)} ${f1(t.y)} Z" fill="#355a36"/>` +
          `<path d="M${f1(t.x)} ${f1(t.y - h)} L${f1(t.x + w)} ${f1(t.y)} L${f1(t.x + w * 0.05)} ${f1(t.y)} Z" fill="#274a2c"/>`
      );
    }
  }
  return `<g class="map-art-forests" opacity="0.82">${out.join("")}</g>`;
}

const RIVERS = [
  "M52 3 C50 9 47 13 49 20 C51 26 46 31 38 36 C31 40 26 44 22 49",
  "M70 7 C68 14 72 20 66 26 C61 31 62 38 57 46 C55 52 55 58 53 62",
  "M24 62 C32 60 40 64 50 62 C60 60 68 62 78 58 C84 56 88 50 90 46",
  "M85 22 C80 28 82 36 76 44",
  "M40 75 C44 70 48 72 56 70 C62 68 66 70 72 66",
];

function riversSvg() {
  return `<g class="map-art-rivers" fill="none" stroke-linecap="round">
    ${RIVERS.map((d) => `<path d="${d}" stroke="#4d7d8c" stroke-width="0.9" opacity="0.55"/><path d="${d}" stroke="#9cc4cf" stroke-width="0.35" opacity="0.7"/>`).join("")}
  </g>`;
}

function wavesSvg() {
  const r = rng(99);
  const out = [];
  for (let i = 0; i < 26; i++) {
    const x = 1.5 + r() * 17;
    const y = 18 + r() * 64;
    if (y > 28 && y < 60 && x > 14) continue;
    out.push(`<path d="M${f1(x)} ${f1(y)} q0.9 -0.8 1.8 0 t1.8 0" fill="none" stroke="#a9c3c9" stroke-width="0.22" opacity="0.5"/>`);
  }
  return out.join("");
}

/** @param {string} uid */
export function terrainArtSvg(uid) {
  const coast = coastPath();
  return `
    <g class="map-art" pointer-events="none" aria-hidden="true">
      <ellipse cx="14" cy="4" rx="22" ry="9" fill="#e4dfd0" opacity="0.75"/>
      <path d="${coast.fill}" fill="url(#${uid}-sea)"/>
      ${wavesSvg()}
      <path d="${coast.line}" fill="none" stroke="#d8cfae" stroke-width="0.9" opacity="0.8"/>
      <path d="${coast.line}" fill="none" stroke="#5b6e5a" stroke-width="0.25" opacity="0.7"/>
      ${riversSvg()}
      ${forestsSvg()}
      ${mountainsSvg()}
    </g>`;
}
