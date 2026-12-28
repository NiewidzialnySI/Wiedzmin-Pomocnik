import { woodCardLayout, LIP_INSET } from "../wood-card-layout.js";
import { cardFitInLipRect } from "../card-field-spec.js";

/** Wzory kart (skany w repo są tylko po jednym na poziom). */
export const MONSTER_LEVEL_ART = {
  I: { src: "./img/cards/monster-barghest.webp?v=1", name: "Barghest" },
  II: { src: "./img/cards/monster-bies.webp?v=1", name: "Bies" },
  III: { src: "./img/cards/monster-strzyga.webp?v=1", name: "Strzyga" },
};
const TERRAIN_ORDER = ["forest", "mountain", "water"];
const TERRAIN_LABEL = { forest: "Las", mountain: "Góry", water: "Woda" };

/**
 * Odkryte karty potworów w trzech polach po lewej stronie desek (las / góry / woda)
 * razem z żetonem obszaru w okrągłym gnieździe. Rysowane nad polami kart (tylko widok Stół).
 */
export function monsterBoardSlotsSvg(monsterRows, uid) {
  const { yTop, flagH, tokenR, leftSlotX, leftSlotW, slotH, slotGap } = woodCardLayout();
  const topStart = yTop + flagH + 1.4;
  const items = TERRAIN_ORDER.map((terrain, i) => {
    const row = monsterRows.find((r) => r.loc.terrain === terrain);
    if (!row) return "";
    const art = MONSTER_LEVEL_ART[row.level] || MONSTER_LEVEL_ART.I;
    const x = leftSlotX;
    const y = topStart + i * (slotH + slotGap);
    const lip = { x: x + LIP_INSET, y: y + LIP_INSET, w: leftSlotW - 2 * LIP_INSET, h: slotH - 2 * LIP_INSET };
    const { unrotated, center } = cardFitInLipRect(lip);
    const tx = x + leftSlotW;
    const ty = y + slotH / 2;
    const r = tokenR - 0.45;
    const clip = `${uid}-mtok-${terrain}`;
    const title = `${art.name} (poziom ${row.level}) — ${TERRAIN_LABEL[terrain]}, obszar #${row.loc.number} ${row.loc.name}`;
    return `
      <g class="map-board-monster" data-terrain="${terrain}" data-loc="${row.id}">
        <title>${title}</title>
        <g transform="rotate(-90 ${center.cx} ${center.cy})">
          <image class="map-board-monster-card" href="${art.src}" x="${unrotated.x}" y="${unrotated.y}" width="${unrotated.w}" height="${unrotated.h}" preserveAspectRatio="xMidYMid slice"/>
        </g>
        <clipPath id="${clip}"><circle cx="${tx}" cy="${ty}" r="${r}"/></clipPath>
        <circle class="map-board-monster-token-bg" cx="${tx}" cy="${ty}" r="${r}"/>
        <image href="./img/terrain/${terrain}.webp" x="${tx - r}" y="${ty - r}" width="${2 * r}" height="${2 * r}" clip-path="url(#${clip})" preserveAspectRatio="xMidYMid slice"/>
        <circle class="map-board-monster-token-ring" cx="${tx}" cy="${ty}" r="${r}"/>
        <text class="map-board-monster-token-num" x="${tx}" y="${ty + 0.1}" text-anchor="middle" dominant-baseline="middle">${row.loc.number}</text>
        <text class="map-board-monster-lvl" x="${x + 1.1}" y="${y + 2}" >${row.level}</text>
      </g>`;
  });
  return `<g class="map-board-monsters" data-map-layer="board-monsters">${items.join("")}</g>`;
}
