import { MAP_FLAG } from "../constants.js";
import { MAP_SLOT } from "../slot-registry.js";
import { dieFaceSvgInner, DEMO_DIE_FACES } from "../../die-faces.js";

/**
 * Bank złota i kości — u dołu po prawej, pod drewnianą częścią stołu
 * (tak jak na rysunku z instrukcji, s. 7). Kości leżą luźno, obok kupka monet.
 */
export function goldBankAndDiceSvg() {
  const { woodX, woodW } = MAP_FLAG;
  const dieSize = 5;
  const baseY = 92.4;
  const x0 = woodX + 4;
  /* [x, y, obrót] — luźno rzucone, ale bez nakładania */
  const spots = [
    [0, 0.8, -9],
    [6.1, -0.2, 7],
    [12.3, 1, -4],
    [18.6, 0, 11],
    [24.8, 0.9, -7],
  ];
  const dice = spots
    .map(([dx, dy, rot], i) => {
      const x = x0 + dx;
      const y = baseY + dy;
      return `
      <g class="map-die-slot" data-slot="die-${i}" data-die="${i}" style="--i:${i}">
        <g transform="rotate(${rot} ${x + dieSize / 2} ${y + dieSize / 2})">
          <rect class="map-die-well" x="${x - 0.25}" y="${y - 0.25}" width="${dieSize + 0.5}" height="${dieSize + 0.5}" rx="0.7"/>
          <svg class="map-die-face" x="${x}" y="${y}" width="${dieSize}" height="${dieSize}" viewBox="0 0 100 100">${dieFaceSvgInner(DEMO_DIE_FACES[i])}</svg>
        </g>
      </g>`;
    })
    .join("");

  const goldR = 2.15;
  const cx = woodX + woodW - 14;
  const cy = baseY + 5.2;
  /* 5 monet „rozdawanych” w krokach przygotowania + dodatkowe, tylko dla wyglądu kupki */
  const coinSpots = [
    [-4.8, 1.0, 0, 1],
    [-0.6, 1.7, 1, 1],
    [3.8, 0.7, 0, 1],
    [7.6, 1.5, 1, 1],
    [-2.5, -2.2, 0, 1],
    [1.7, -2.7, 1, 1],
    [5.6, -2.0, 0, 1],
    [-0.3, -5.2, 0, 1],
    [3.4, -4.8, 1, 1],
  ];
  const golds = coinSpots
    .map(([dx, dy, silver], i) => {
      const data = i < 5 ? ` data-gold="${i}"` : "";
      return `
      <g class="map-gold-coin${silver ? " map-gold-coin--silver" : ""}"${data} style="--i:${i}" transform="translate(${cx + dx}, ${cy + dy})">
        <circle class="map-gold-coin-outer" r="${goldR}"/>
        <circle class="map-gold-coin-inner" r="${goldR * 0.62}"/>
        <text class="map-gold-coin-mark" text-anchor="middle" dominant-baseline="central">zł</text>
      </g>`;
    })
    .join("");

  return `
    <g class="map-gold-dice-setup" data-map-layer="gold-dice" aria-label="Bank złota i kości">
      <g class="map-dice-tray" data-slot="dice-tray" data-map-slot="${MAP_SLOT.DICE_TRAY}" aria-label="Kości do gry">${dice}</g>
      <g class="map-gold-bank" data-slot="gold-bank" data-map-slot="${MAP_SLOT.GOLD_BANK}" aria-label="Bank złota">${golds}</g>
    </g>`;
}
