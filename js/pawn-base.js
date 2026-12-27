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

/** Fragment SVG (bez <svg>) — podstawka o środku (0,0); kolor w #rrggbb. */
export function pawnBaseSvg(color, rx = 3) {
  const ry = rx * 0.38;
  const t = rx * 0.2; // grubość krążka
  const side = shade(color, -0.45);
  const rim = shade(color, 0.12);
  const rimHi = shade(color, 0.5);
  const well = shade(color, -0.22);
  const sw = (rx * 0.04).toFixed(3);
  return `<g class="pawn-base">
    <ellipse cx="0" cy="${(t + ry * 0.2).toFixed(2)}" rx="${(rx * 1.08).toFixed(2)}" ry="${(ry * 1.1).toFixed(2)}" fill="rgba(0,0,0,.38)"/>
    <path d="M${-rx} 0 V${t.toFixed(2)} A${rx} ${ry.toFixed(2)} 0 0 0 ${rx} ${t.toFixed(2)} V0 Z" fill="${side}"/>
    <ellipse cx="0" cy="${t.toFixed(2)}" rx="${rx}" ry="${ry.toFixed(2)}" fill="${side}"/>
    <path d="M${-rx} ${(t * 0.45).toFixed(2)} A${rx} ${ry.toFixed(2)} 0 0 0 ${rx} ${(t * 0.45).toFixed(2)}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="${sw}"/>
    <ellipse cx="0" cy="0" rx="${rx}" ry="${ry.toFixed(2)}" fill="${rim}" stroke="${shade(color, -0.55)}" stroke-width="${sw}"/>
    <ellipse cx="0" cy="${(rx * 0.01).toFixed(2)}" rx="${(rx * 0.78).toFixed(2)}" ry="${(ry * 0.78).toFixed(2)}" fill="${well}" stroke="${rimHi}" stroke-opacity=".55" stroke-width="${sw}"/>
    <path d="M${(-rx * 0.86).toFixed(2)} ${(-ry * 0.2).toFixed(2)} A${(rx * 0.9).toFixed(2)} ${(ry * 0.85).toFixed(2)} 0 0 1 ${(rx * 0.1).toFixed(2)} ${(-ry * 0.93).toFixed(2)}" fill="none" stroke="${rimHi}" stroke-opacity=".7" stroke-width="${(rx * 0.05).toFixed(3)}" stroke-linecap="round"/>
  </g>`;
}

/** Samodzielny <svg> — sam krążek (ekran wyboru podstawki). */
export function pawnBaseStandalone(color, cls = "") {
  return `<svg class="pawn-base-svg ${cls}" viewBox="-3.4 -1.6 6.8 3.6" aria-hidden="true" focusable="false">${pawnBaseSvg(color, 3)}</svg>`;
}
