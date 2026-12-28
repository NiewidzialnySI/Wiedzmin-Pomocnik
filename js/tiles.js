/** Duże kafelki do klikania w turze: obrazek + krótki podpis, zasady pod „?”. */

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * @param {{goto?:string, data?:string, title:string, cap?:string, img?:string, icon?:string,
 *   disabled?:boolean, ready?:boolean, active?:boolean, num?:number}} t
 */
export function tileHtml(t) {
  const cls = ["choice", "tile"];
  if (t.disabled) cls.push("choice-disabled");
  if (t.ready) cls.push("choice-meditate-ready");
  if (t.active) cls.push("active");
  if (t.hero) cls.push("tile--hero");
  if (t.fx) cls.push("tile--fx");
  if (t.done) cls.push("is-done");
  const attrs = [t.goto ? `data-goto="${t.goto}"` : "", t.data || "", t.disabled ? "disabled" : ""]
    .filter(Boolean)
    .join(" ");
  const art = t.img
    ? `<span class="tile-art"><img src="${t.img}" alt="" draggable="false" decoding="async"${t.anim ? ` data-anim="${t.anim}"` : ""} /></span>`
    : t.icon
      ? `<span class="tile-art tile-art--icon">${t.icon}</span>`
      : "";
  return `<button type="button" class="${cls.join(" ")}" ${attrs}>
    ${t.num ? `<span class="tile-num">${t.num}</span>` : ""}
    ${art}
    <strong class="tile-title">${t.title}</strong>
    ${t.cap ? `<span class="tile-cap">${t.cap}</span>` : ""}
  </button>`;
}

export function tileGridHtml(tiles, { dataChoices = "" } = {}) {
  return `<div class="tile-grid tile-grid--${tiles.length}" ${dataChoices ? `data-choices="${dataChoices}"` : ""}>${tiles
    .map(tileHtml)
    .join("")}</div>`;
}

/** Podmienia nieruchomy obrazek na animowany dopiero po pobraniu (lazy); przy „mniej ruchu” zostaje nieruchomy. */
export function startTileAnims(root) {
  if (!root || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  root.querySelectorAll("img[data-anim]").forEach((img) => {
    const src = img.dataset.anim;
    const pre = new Image();
    pre.onload = () => {
      if (!img.isConnected) return;
      img.src = src;
      img.classList.add("is-anim");
    };
    pre.src = src;
  });
}

/** Zasady schowane pod kliknięciem — krótki napis zamiast ściany tekstu. */
export function moreHtml(summary, inner) {
  return `<details class="tile-more"><summary>${summary}</summary><div class="tile-more-body">${inner}</div></details>`;
}

export { esc as tileEsc };
