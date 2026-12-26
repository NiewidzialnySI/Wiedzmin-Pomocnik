import { boardShellPath } from "./shell-geometry.js";

/** Gradienty i clipPath planszy. */
export function mapSvgDefsHtml(uid) {
  return `
          <defs>
            <linearGradient id="${uid}-land" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#8e9b6c"/>
              <stop offset="35%" stop-color="#a39a6e"/>
              <stop offset="70%" stop-color="#8a9a68"/>
              <stop offset="100%" stop-color="#76895e"/>
            </linearGradient>
            <linearGradient id="${uid}-sea" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#3f5963"/>
              <stop offset="100%" stop-color="#5f7f88"/>
            </linearGradient>
            <radialGradient id="${uid}-mist" cx="50%" cy="42%" r="62%">
              <stop offset="0%" stop-color="rgba(255,248,230,0.28)"/>
              <stop offset="100%" stop-color="rgba(70,90,55,0.12)"/>
            </radialGradient>
            <radialGradient id="${uid}-water" cx="12%" cy="18%" r="28%">
              <stop offset="0%" stop-color="rgba(70,120,150,0.28)"/>
              <stop offset="100%" stop-color="rgba(70,120,150,0)"/>
            </radialGradient>
            <radialGradient id="${uid}-peak" cx="88%" cy="14%" r="24%">
              <stop offset="0%" stop-color="rgba(210,215,220,0.35)"/>
              <stop offset="100%" stop-color="rgba(210,215,220,0)"/>
            </radialGradient>
            <linearGradient id="${uid}-wood" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#6b4a2e"/>
              <stop offset="35%" stop-color="#8a623c"/>
              <stop offset="70%" stop-color="#734f30"/>
              <stop offset="100%" stop-color="#5c3f28"/>
            </linearGradient>
            <linearGradient id="${uid}-wood-shine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="rgba(255,230,190,0.14)"/>
              <stop offset="45%" stop-color="rgba(255,230,190,0)"/>
              <stop offset="100%" stop-color="rgba(30,18,8,0.18)"/>
            </linearGradient>
            <filter id="${uid}-grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.03 0.55" numOctaves="3" seed="7" result="n"/>
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.09  0 0 0 0 0.04  1.5 0 0 0 -0.55"/>
            </filter>
            <filter id="${uid}-grain2" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.01 0.16" numOctaves="2" seed="21" result="n"/>
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.9  0 0 0 0 0.68  0 0 0 0 0.4  1.2 0 0 0 -0.55"/>
            </filter>
            <clipPath id="${uid}-shell">
              <path d="${boardShellPath()}"/>
            </clipPath>
          </defs>`;
}
