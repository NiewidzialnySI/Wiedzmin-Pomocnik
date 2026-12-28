/** Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. */
const SELECTOR = ".school-board-scan img, .player-board-scan img";

let overlay = null;

function close() {
  if (!overlay) return;
  overlay._cleanup?.();
  overlay.remove();
  overlay = null;
  document.removeEventListener("keydown", onKey);
}

function onKey(e) {
  if (e.key === "Escape") close();
}

/** Powiększona mapa: cały stół (mapa + karty na planszy) w oknie, które dopasowuje się do ekranu;
 *  przybliżanie/oddalanie przyciskami, szczypaniem, kółkiem myszy; przesuwanie palcem lub myszą.
 *  Dotknięcie karty pokazuje krótką podpowiedź (data-card-hint, obsługuje initCardHints). */
function openMap() {
  const stageSrc = document.querySelector(".map-stage");
  if (!stageSrc) return;
  const host = stageSrc.parentElement;
  const full = (host || stageSrc).getBoundingClientRect();
  if (!full.width || !full.height) return;
  /* okno dopasowujemy do tego, co faktycznie widać (mapa + karty), a nie do pustego tła wokół */
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  stageSrc.querySelectorAll("svg.map-svg, .setup-deal-card, .map-layer--overlay img, [data-card-hint]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.width > full.width * 1.5) return;
    x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom);
  });
  if (!(x1 > x0)) { x0 = full.left; y0 = full.top; x1 = full.right; y1 = full.bottom; }
  const pad = 8;
  const crop = { x: Math.max(full.left, x0 - pad) - full.left, y: Math.max(full.top, y0 - pad) - full.top };
  crop.w = Math.min(full.right, x1 + pad) - full.left - crop.x;
  crop.h = Math.min(full.bottom, y1 + pad) - full.top - crop.y;
  const rect = { width: full.width, height: full.height };
  close();
  overlay = document.createElement("div");
  overlay.className = "wp-zoom wp-zoom--map";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Powiększona mapa");
  overlay.innerHTML = `
    <div class="wp-zoom__bar">
      <p class="wp-zoom__hint">Szczypnij lub użyj przycisków, by przybliżyć. Dotknij karty, by zobaczyć, co to jest.</p>
      <button type="button" class="wp-zoom__close" aria-label="Zamknij">Zamknij ✕</button>
    </div>
    <div class="wp-zoom__view"><div class="wp-zoom__stage"></div></div>
    <div class="wp-zoom__ctl">
      <button type="button" data-z="out" aria-label="Oddal">−</button>
      <button type="button" data-z="fit" aria-label="Dopasuj do ekranu">Dopasuj</button>
      <button type="button" data-z="in" aria-label="Przybliż">+</button>
    </div>`;
  const view = overlay.querySelector(".wp-zoom__view");
  const stage = overlay.querySelector(".wp-zoom__stage");
  /* kopia ma te same klasy rodzica i ten sam rozmiar w pikselach, więc układ kart i mapy jest identyczny */
  const frame = document.createElement("div");
  frame.className = host.className;
  frame.style.cssText = `position:relative;width:${rect.width}px;height:${rect.height}px;margin:0;padding:0;max-width:none;max-height:none;`;
  const copy = stageSrc.cloneNode(true);
  const art = copy.querySelector(".map-board-art");
  if (art && !host.closest(".setup-board-preview") && !host.classList.contains("setup-board-preview")) art.setAttribute("href", "img/map/mapa-powiekszona.webp");
  frame.appendChild(copy);
  stage.style.width = `${rect.width}px`;
  stage.style.height = `${rect.height}px`;
  frame.style.left = `${-crop.x}px`;
  frame.style.top = `${-crop.y}px`;
  stage.style.width = `${crop.w}px`;
  stage.style.height = `${crop.h}px`;
  stage.style.overflow = "hidden";
  rect.width = crop.w; rect.height = crop.h;
  stage.appendChild(frame);
  document.body.appendChild(overlay);

  let scale = 1, tx = 0, ty = 0, fit = 1;
  const MAXZ = 8;
  const apply = () => {
    const vw = view.clientWidth, vh = view.clientHeight;
    const w = rect.width * scale, h = rect.height * scale;
    /* nie pozwól zgubić mapy: co najmniej 25% musi zostać w oknie */
    tx = w <= vw ? (vw - w) / 2 : Math.min(vw * 0.75, Math.max(vw * 0.25 - w, tx));
    ty = h <= vh ? (vh - h) / 2 : Math.min(vh * 0.75, Math.max(vh * 0.25 - h, ty));
    stage.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`;
  };
  const doFit = () => {
    fit = Math.min(view.clientWidth / rect.width, view.clientHeight / rect.height);
    scale = fit; tx = 0; ty = 0; apply();
  };
  const zoomAt = (factor, cx, cy) => {
    const next = Math.min(fit * MAXZ, Math.max(fit * 0.9, scale * factor));
    const k = next / scale;
    tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; scale = next; apply();
  };
  const center = () => ({ x: view.clientWidth / 2, y: view.clientHeight / 2 });
  overlay.querySelector(".wp-zoom__ctl").addEventListener("click", (e) => {
    const z = e.target.closest("[data-z]")?.dataset.z;
    if (!z) return;
    const c = center();
    if (z === "fit") doFit(); else zoomAt(z === "in" ? 1.5 : 1 / 1.5, c.x, c.y);
  });
  view.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = view.getBoundingClientRect();
    zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });

  const ptrs = new Map();
  let moved = false, last = null;
  const dist = () => { const [a, b] = [...ptrs.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const mid = () => { const [a, b] = [...ptrs.values()]; const r = view.getBoundingClientRect(); return { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top }; };
  view.addEventListener("pointerdown", (e) => {
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
    if (ptrs.size === 1) moved = false;
    last = ptrs.size === 2 ? { d: dist(), m: mid() } : null;
  });
  const onMove = (e) => {
    const p = ptrs.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 6) moved = true;
    if (ptrs.size === 1 && moved) { tx += dx; ty += dy; apply(); }
    else if (ptrs.size === 2 && last) {
      const d = dist(), m = mid();
      zoomAt(d / last.d, m.x, m.y);
      tx += m.x - last.m.x; ty += m.y - last.m.y; apply();
      last = { d, m }; moved = true;
    }
  };
  const onUp = (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    last = null;
    /* przesunięcie palcem nie ma otwierać podpowiedzi karty */
    if (moved && e.type === "pointerup") e.stopImmediatePropagation();
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp, true);
  window.addEventListener("pointercancel", onUp, true);
  const onResize = () => { const keep = scale / fit; fit = Math.min(view.clientWidth / rect.width, view.clientHeight / rect.height); scale = fit * keep; apply(); };
  window.addEventListener("resize", onResize);
  overlay._cleanup = () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp, true);
    window.removeEventListener("pointercancel", onUp, true);
    window.removeEventListener("resize", onResize);
  };
  overlay.querySelector(".wp-zoom__close").addEventListener("click", close);
  doFit();
  overlay.querySelector(".wp-zoom__close").focus();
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
    /* Poziomo (telefon): dotknięcie mapy w krokach przygotowania powiększa ją, żeby dało się przeczytać nazwy miejsc. */
    if (
      e.target instanceof Element &&
      window.matchMedia("(orientation: landscape) and (max-height: 520px)").matches &&
      e.target.closest(".setup-board-preview--coach .map-svg") &&
      !e.target.closest(".board-panel, .stol-hud, .setup-screen--monsters .map-node, [data-card-hint], .setup-deal, button, input, a, .wp-zoom")
    ) {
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

/** Zaślepka grafiki karty: gdy skan nie istnieje, podmień na plik z data-art-fallback (raz). */
export function initCardArtFallback() {
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      const fb = img.getAttribute("data-art-fallback");
      if (!fb || img.dataset.artFallbackUsed === "1") return;
      img.dataset.artFallbackUsed = "1";
      img.src = fb;
    },
    true
  );
}

/** Podpowiedzi kart: myszka = po najechaniu, telefon = po dotknięciu (znika po chwili lub po dotknięciu gdzie indziej). */
/** Podpowiedzi dla elementów bez własnego data-card-hint: [selektor, tekst]. */
const AUTO_HINTS = [
  [".th-res__i:has(img[src*='common-back'])", "Karty na ręce. W fazie III dobierasz do 3 kart (po przegranej walce w tej turze — do 2)."],
  [".th-res__i:has(img[src*='coin-gold'])", "Twoje złoto. Wydajesz je w fazie III na kartę z puli oraz na koszty z kart."],
  [".th-phase[data-phase='hub']", "Start tury: przegląd trzech faz i wybór aktywnego gracza."],
  [".th-phase[data-phase='I']", "Faza I — ruch: płacisz kartami, idziesz na sąsiednie pole, potem opcjonalnie tropienie."],
  [".th-phase[data-phase='II']", "Faza II — akcja: dokładnie jedna z trzech: walka, medytacja albo eksploracja."],
  [".th-phase[data-phase='III']", "Faza III — karty: odrzuć, dobierz do 3 i kup 1 kartę z puli."],
  [".map-rep-track", "Tor reputacji 0–4. Każda szkoła ma tu swój żeton; zaczynacie na polu 0. Najedź na żeton (dotknij), by zobaczyć, czyj to."],
  [".pb-up:not(.pb-up--lvl)", "Dotknij, by przesunąć klocek atrybutu o 1 w górę na Twojej planszetce."],
  [".pb-up--lvl", "Dotknij, by awansować poziom wiedźmina (klocek poziomu o 1 w górę)."],
  [".p3-step .tile-num", "Numer fazy tury."],
  [".th-chip--to", "Pole docelowe ruchu i jego teren — od niego zależy, jakich kart użyjesz do zapłaty."],
];
const AUTO_SEL = AUTO_HINTS.map((h) => h[0]).join(", ");
const CARD_HINT_SEL = `[data-card-hint], .action-card-img, .action-cards, ${AUTO_SEL}`;
const ACTION_HINT = "Karta akcji — z nich składa się talia Twojej szkoły. Co robi konkretna karta, sprawdź na jej skanie (dotknij, by powiększyć).";

export function initCardHints() {
  let tip = null;
  let timer = 0;
  let watch = 0;
  const textFor = (el) => {
    const own = el.getAttribute("data-card-hint");
    if (own) return own;
    if (el.matches(".action-card-img, .action-cards")) return ACTION_HINT;
    const hit = AUTO_HINTS.find(([sel]) => el.matches(sel));
    return hit ? hit[1] : "";
  };
  const hide = () => {
    clearTimeout(timer);
    clearInterval(watch);
    if (tip) tip.remove();
    tip = null;
  };
  const show = (el) => {
    const text = textFor(el);
    if (!text) return;
    hide();
    tip = document.createElement("div");
    tip.className = "wp-card-hint";
    tip.setAttribute("role", "tooltip");
    tip.textContent = text;
    document.body.appendChild(tip);
    const r = el.getBoundingClientRect();
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let left = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 8);
    let top = r.top - th - 8;
    if (top < 8) top = Math.min(r.bottom + 8, window.innerHeight - th - 8);
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    /* zmiana kroku przerysowuje ekran — podpowiedź znika razem z kartą, którą opisywała */
    watch = setInterval(() => {
      if (!el.isConnected) hide();
    }, 150);
  };
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.target.closest?.(CARD_HINT_SEL);
    if (el) show(el);
  });
  document.addEventListener("pointerout", (e) => {
    if (e.pointerType !== "mouse") return;
    if (e.target.closest?.(CARD_HINT_SEL)) hide();
  });
  // dotyk: nie blokujemy zdarzeń — podpowiedź dochodzi obok obracania/powiększania karty
  document.addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    const el = e.target.closest?.(CARD_HINT_SEL);
    if (!el) return hide();
    show(el);
    timer = setTimeout(hide, 3500);
  });
  /* kliknięcie gdziekolwiek poza kartą (np. „Dalej”) zamyka podpowiedź — także gdy krok zmienia się bez przerysowania */
  document.addEventListener("click", (e) => {
    if (!e.target.closest?.(CARD_HINT_SEL)) hide();
  });
  window.addEventListener("scroll", hide, { passive: true });
}
