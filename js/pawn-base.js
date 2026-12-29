/** Podstawka figurki wiedźmina: okrągły plastikowy krążek w kolorze szkoły (grubość, boczna ścianka,
 *  wgłębienie na figurkę, połysk). Rysowana w SVG, żeby wyglądała tak samo na mapie, na stole gracza
 *  i na ekranie „Figurka, podstawka i żeton”. Układ: środek krążka w (0,0), promień poziomy rx. */

function shade(hex, k) {
  const n = parseInt(String(hex).replace("#", ""), 16);
  const ch = (s) => {
    const v = (n >> s) & 255;
    const o = k < 0 ? v * (1 + k) : v + (255 - v) * k;
    return Math.round(Math.max(0, Math.min(255, o)));
  };
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

/** Szkoły, dla których jest już osobny obrazek figurki: img/pawns/figure/<id>.webp (reszta, wspólna figurka). */
export const SCHOOL_FIGURES_READY = ["wilk", "gryf", "niedzwiedz", "kot", "zmija", "mantikora"];
export function schoolFigureSrc(schoolId) {
  return SCHOOL_FIGURES_READY.includes(schoolId) ? `./img/pawns/figure/${schoolId}.webp` : "./img/pawns/witcher-figure.webp";
}

/** Animowana pętla figurki (przezroczysty WebP), tylko na ekranie Fazy I; null, gdy jej nie ma.
 *  Podmiana jednej figurki: `python3 scripts/make-figure-anim.py <id> film.mp4`. */
export const SCHOOL_FIGURE_ANIMS = ["wilk", "gryf", "niedzwiedz", "kot", "zmija", "mantikora"];
/** Animacje z efektami (dym, fala) w pełnym kadrze 16:9, pokazywane większe i wychodzą poza kafelek. */
export const SCHOOL_FIGURE_ANIMS_FX = ["gryf", "niedzwiedz", "kot", "zmija"];
export function schoolFigureAnimSrc(schoolId) {
  return SCHOOL_FIGURE_ANIMS.includes(schoolId) ? `./img/pawns/anim/${schoolId}.webp?v=6` : null;
}

/** Figurka stojąca na środku podstawki (środek podstawki w (0,0), stopy na środku wgłębienia).
 *  Obrazki figur mają stopy wyśrodkowane w poziomie, a dół obrazka = stopy. */
export function pawnFigureSvg(schoolId, rx = 3, extra = "") {
  const h = rx * 2.25;
  const w = h * 1.4;
  const feet = rx * 0.4 * 0.12;
  return `<image href="${schoolFigureSrc(schoolId)}" x="${(-w / 2).toFixed(2)}" y="${(feet - h).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" preserveAspectRatio="xMidYMax meet" ${extra}/>`;
}

let uid = 0;
/** Fragment SVG (bez <svg>), podstawka o środku (0,0); kolor w #rrggbb. Ciemny, mosiężny cokół
 *  z emaliowanym pierścieniem w kolorze szkoły; opcjonalnie numer gracza w monecie z przodu. */
export function pawnBaseSvg(color, rx = 3, label = "") {
  const ry = rx * 0.4;
  const t = rx * 0.26; // grubość cokołu
  const f = (v) => Number(v).toFixed(2);
  const id = `pbg${uid++}`;
  const metalTop = "#4a4033";
  const metalSide = "#1d1812";
  const sw = (rx * 0.035).toFixed(3);
  const enamel = shade(color, 0.05);
  const enamelHi = shade(color, 0.55);
  const enamelLo = shade(color, -0.4);
  const badge = label
    ? `<g transform="translate(0 ${f(ry * 0.98 + t * 0.55)})">
        <circle r="${f(rx * 0.34)}" fill="${shade(color, -0.25)}" stroke="#f6ecd0" stroke-width="${(rx * 0.06).toFixed(3)}"/>
        <text y="${f(rx * 0.11)}" text-anchor="middle" style="font:700 ${f(rx * 0.4)}px var(--font-display),serif;fill:#fff;stroke:rgba(0,0,0,.6);stroke-width:${f(rx * 0.05)}px;paint-order:stroke">${label}</text>
      </g>`
    : "";
  return `<g class="pawn-base">
    <defs><radialGradient id="${id}" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${shade(color, -0.1)}"/><stop offset="1" stop-color="#0d0b08"/></radialGradient></defs>
    <ellipse cx="0" cy="${f(t + ry * 0.3)}" rx="${f(rx * 1.18)}" ry="${f(ry * 1.25)}" fill="rgba(0,0,0,.45)"/>
    <path d="M${-rx} 0 V${f(t)} A${rx} ${f(ry)} 0 0 0 ${rx} ${f(t)} V0 Z" fill="${metalSide}"/>
    <path d="M${-rx} ${f(t * 0.5)} A${rx} ${f(ry)} 0 0 0 ${rx} ${f(t * 0.5)}" fill="none" stroke="${enamelLo}" stroke-width="${f(t * 0.28)}"/>
    <ellipse cx="0" cy="0" rx="${rx}" ry="${f(ry)}" fill="${metalTop}" stroke="#0d0b08" stroke-width="${sw}"/>
    <ellipse cx="0" cy="0" rx="${f(rx * 0.9)}" ry="${f(ry * 0.9)}" fill="none" stroke="${enamel}" stroke-width="${f(rx * 0.17)}"/>
    <ellipse cx="0" cy="0" rx="${f(rx * 0.9)}" ry="${f(ry * 0.9)}" fill="none" stroke="${enamelHi}" stroke-opacity=".45" stroke-width="${sw}" transform="translate(0 ${f(-rx * 0.05)})"/>
    <ellipse cx="0" cy="${f(rx * 0.01)}" rx="${f(rx * 0.7)}" ry="${f(ry * 0.7)}" fill="url(#${id})" stroke="#0d0b08" stroke-width="${sw}"/>
    <path d="M${f(-rx * 0.8)} ${f(-ry * 0.15)} A${f(rx * 0.82)} ${f(ry * 0.8)} 0 0 1 ${f(rx * 0.1)} ${f(-ry * 0.84)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${f(rx * 0.04)}" stroke-linecap="round"/>
    ${badge}
  </g>`;
}

/** Samodzielny <svg>, sam krążek (ekran wyboru podstawki). */
export function pawnBaseStandalone(color, cls = "") {
  return `<svg class="pawn-base-svg ${cls}" viewBox="-3.4 -1.6 6.8 3.6" aria-hidden="true" focusable="false">${pawnBaseSvg(color, 3)}</svg>`;
}
