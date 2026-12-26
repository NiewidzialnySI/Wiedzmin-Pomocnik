/** Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. */
const SELECTOR = ".school-board-scan img, .player-board-scan img";

let overlay = null;

function close() {
  if (!overlay) return;
  overlay.remove();
  overlay = null;
  document.removeEventListener("keydown", onKey);
}

function onKey(e) {
  if (e.key === "Escape") close();
}

function openMap() {
  const svg = document.querySelector(".map-svg");
  if (!svg) return;
  close();
  overlay = document.createElement("div");
  overlay.className = "wp-zoom";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Powiększona mapa");
  overlay.innerHTML = `
    <button type="button" class="wp-zoom__close" aria-label="Zamknij">Zamknij ✕</button>
    <div class="wp-zoom__scroll"><div class="wp-zoom__map"></div></div>
    <p class="wp-zoom__hint">Przesuwaj palcem, by obejrzeć całą mapę</p>`;
  const copy = svg.cloneNode(true);
  copy.removeAttribute("style");
  copy.style.width = "220vw";
  copy.style.maxWidth = "none";
  copy.style.height = "auto";
  overlay.querySelector(".wp-zoom__map").appendChild(copy);
  overlay.querySelector(".wp-zoom__scroll").addEventListener("click", (e) => e.stopPropagation());
  overlay.addEventListener("click", close);
  document.body.appendChild(overlay);
  overlay.querySelector("button").focus();
  document.addEventListener("keydown", onKey);
}

function open(src, alt) {
  close();
  overlay = document.createElement("div");
  overlay.className = "wp-zoom";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", alt || "Powiększony skan");
  overlay.innerHTML = `
    <button type="button" class="wp-zoom__close" aria-label="Zamknij">Zamknij ✕</button>
    <div class="wp-zoom__scroll"><img class="wp-zoom__img" alt="" /></div>
    <p class="wp-zoom__hint">Dotknij skan, by przybliżyć lub oddalić</p>`;
  const img = overlay.querySelector("img");
  img.src = src;
  img.alt = alt || "";
  img.addEventListener("click", (e) => {
    e.stopPropagation();
    img.classList.toggle("is-large");
  });
  overlay.addEventListener("click", close);
  document.body.appendChild(overlay);
  overlay.querySelector("button").focus();
  document.addEventListener("keydown", onKey);
}

export function initScanZoom() {
  document.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("[data-zoom-map]")) {
      openMap();
      return;
    }
    const img = e.target instanceof Element ? e.target.closest(SELECTOR) : null;
    if (!img || img.closest(".wp-zoom")) return;
    const src = img.currentSrc || img.src;
    if (!src) return;
    open(src, img.alt);
  });
}
