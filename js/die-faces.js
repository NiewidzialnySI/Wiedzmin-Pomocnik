/** Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I–VI). */
const STAR = "50.0,15.0 72.3,83.7 13.9,41.3 86.1,41.3 27.7,83.7 50.0,15.0";

const SYMBOLS = {
  1: `<circle cx="50" cy="50" r="30"/><text x="50" y="60" text-anchor="middle" class="d-num">I</text>`,
  2: `<circle cx="42" cy="50" r="26"/><circle cx="58" cy="50" r="26"/><circle cx="50" cy="50" r="19"/><text x="50" y="60" text-anchor="middle" class="d-num">II</text>`,
  3: `<polygon points="50,16 85,80 15,80"/><text x="50" y="72" text-anchor="middle" class="d-num">III</text>`,
  4: `<rect x="18" y="18" width="64" height="64" rx="3"/><rect x="28" y="28" width="44" height="44" rx="2"/><text x="50" y="62" text-anchor="middle" class="d-num">IV</text>`,
  5: `<polygon points="${STAR}"/><text x="50" y="63" text-anchor="middle" class="d-num d-num--sm">V</text>`,
  /* VI — sześcioramienna gwiazda (dwa trójkąty) */
  6: `<polygon points="50,12 83,69 17,69"/><polygon points="50,88 17,31 83,31"/><text x="50" y="57" text-anchor="middle" class="d-num d-num--sm">VI</text>`,
};

/** Ściany pokazywane na kościach przy stole (luźno rzucone, widać wszystkie symbole). */
export const DEMO_DIE_FACES = [2, 4, 6, 3, 5];

/** Zawartość SVG (viewBox 0 0 100 100) jednej ściany kostki. */
export function dieFaceSvgInner(n) {
  const k = Math.max(1, Math.min(6, n));
  return `<rect x="1" y="1" width="98" height="98" rx="16" fill="#15130f"/>
    <rect x="7" y="7" width="86" height="86" rx="11" fill="#e8e1cc" stroke="#f6f1e2" stroke-width="1.5"/>
    <g fill="none" stroke="#15130f" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round">${SYMBOLS[k]}</g>`;
}

export function dieFaceSvgHtml(n, cls = "") {
  return `<svg class="die-face-svg ${cls}" viewBox="0 0 100 100" aria-hidden="true">${dieFaceSvgInner(n)}</svg>`;
}
