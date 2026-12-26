/** Małe rysunki do węzłów mapy: znaki terenu na medalionie i sześciokąt żetonu potwora. */

export function hexPath(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}

const LIGHT = "#f4ecd8";

const TREE = (x, y, s = 1) =>
  `<path d="M${x} ${y - 2.1 * s} L${x + 1.05 * s} ${y - 0.3 * s} H${x + 0.55 * s} L${x + 1.35 * s} ${y + 1.0 * s} H${x - 1.35 * s} L${x - 0.55 * s} ${y - 0.3 * s} H${x - 1.05 * s} Z" fill="${LIGHT}"/><rect x="${x - 0.2 * s}" y="${y + 1.0 * s}" width="${0.4 * s}" height="${0.5 * s}" fill="${LIGHT}"/>`;

const MOUNTAIN = (x, y, s = 1) =>
  `<path d="M${x - 2.2 * s} ${y + 1.4 * s} L${x - 0.5 * s} ${y - 1.5 * s} L${x + 0.5 * s} ${y + 0.1 * s} L${x + 1.2 * s} ${y - 0.8 * s} L${x + 2.3 * s} ${y + 1.4 * s} Z" fill="${LIGHT}"/>`;

const WAVE = (x, y, s = 1) =>
  `<path d="M${x - 2.1 * s} ${y + 0.2 * s} q0.7 -1.3 1.4 0 t1.4 0 t1.4 0" fill="none" stroke="${LIGHT}" stroke-width="${0.5 * s}" stroke-linecap="round"/>` +
  `<path d="M${x - 1.8 * s} ${y + 1.5 * s} q0.7 -1.2 1.4 0 t1.4 0 t1.2 0" fill="none" stroke="${LIGHT}" stroke-width="${0.45 * s}" stroke-linecap="round"/>` +
  `<path d="M${x - 1.2 * s} ${y - 1.2 * s} q0.6 -1.1 1.2 0 t1.2 0" fill="none" stroke="${LIGHT}" stroke-width="${0.4 * s}" stroke-linecap="round"/>`;

/** Znak terenu (jak na medalionach planszy) wyśrodkowany w (cx, cy). `wild` = wszystkie trzy. */
export function terrainGlyphSvg(terrain, cx, cy) {
  let inner;
  if (terrain === "forest") inner = TREE(0, 0.2, 1.05);
  else if (terrain === "mountain") inner = MOUNTAIN(0, 0, 1.05);
  else if (terrain === "water") inner = WAVE(0, 0, 1.0);
  else inner = WAVE(0, 0.5, 0.75) + MOUNTAIN(-0.3, -0.4, 0.62) + TREE(0.9, -0.2, 0.7);
  return `<g class="map-node-glyph" transform="translate(${cx},${cy})" pointer-events="none">${inner}</g>`;
}
