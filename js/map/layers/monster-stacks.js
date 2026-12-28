import { MAP_FLAG } from "../constants.js";
import { woodCardLayout } from "../wood-card-layout.js";
import { monsterFlagLayout } from "./round-flags.js";

function hexagonPath(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return `M${pts.join(" L")} Z`;
}

export function monsterLevelStacksSvg() {
  const { yTop } = MAP_FLAG;
  const { slotH } = woodCardLayout();
  const cardH = Math.max(slotH * 1.05, 7.2);
  /* proporcje skanu karty potwora (419×640) */
  const cardW = cardH * (419 / 640);
  const deckStep = cardH * 0.06;
  const tokenR = { 1: 2.4, 2: 2.4, 3: 2.4 };
  const layerStep = 2 * 2.4 * 0.1;

  const stacks = monsterFlagLayout().map((f, i) => {
    const cardX = f.cx - cardW / 2;
    const cardY = yTop - cardH - 0.35;
    const tokenCx = f.cx + cardW / 2 + tokenR[f.level] + 2.6;
    const tokenCy = cardY + cardH * 0.55;
    // znacznik poziomu zostaje pod talią (flaga), tekst wewnątrz nie jest potrzebny
    return `
      <g class="map-monster-stack" style="--i:${i}" data-monster-level="${f.level}" data-slot="monster-${f.level}" aria-label="Potwory ${f.roman}">
        <g class="map-card-slot map-monster-card-slot" data-slot="monster-card-${f.level}">
          ${[0, 1, 2, 3, 4]
            .map((k) => `<rect class="map-monster-deck-layer" x="${cardX}" y="${cardY - k * deckStep}" width="${cardW}" height="${cardH}" rx="0.45"/>`)
            .join("")}
          <rect class="map-card-slot-well map-monster-card-well" x="${cardX}" y="${cardY}" width="${cardW}" height="${cardH}" rx="0.45"/>
          <rect class="map-card-slot-lip" x="${cardX + 0.28}" y="${cardY + 0.28}" width="${cardW - 0.56}" height="${cardH - 0.56}" rx="0.3"/>
        </g>
        <g class="map-monster-token" data-slot="monster-token-${f.level}" data-token-level="${f.level}" data-card-hint="Stos zakrytych żetonów potworów poziomu ${f.roman}. Przy „Potworach na start” bierzesz z jego wierzchu żeton obszaru potwora; reszta zostaje na stole na całą rozgrywkę.">
          <path class="map-monster-token-shadow" d="${hexagonPath(tokenCx, tokenCy + 0.5, tokenR[f.level])}"/>
          ${[0, 1, 2, 3, 4]
            .map((k) => `<path class="map-monster-token-layer" d="${hexagonPath(tokenCx, tokenCy - k * layerStep, tokenR[f.level])}"/>`)
            .join("")}
          <path class="map-monster-token-well" d="${hexagonPath(tokenCx, tokenCy - 5 * layerStep, tokenR[f.level])}"/>
          <text class="map-monster-token-num" x="${tokenCx}" y="${tokenCy - 5 * layerStep + 0.15}" text-anchor="middle" dominant-baseline="middle">${f.roman}</text>
        </g>
      </g>`;
  });

  return `<g class="map-monster-stacks" data-map-layer="monster-stacks" aria-label="Stosy potworów I–III">${stacks.join("")}</g>`;
}
