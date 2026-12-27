import { COMMON_ACTION_DECK_STACK_SIZE } from "./school-action-deck-prep.js";

export const EXPLORE_DECK_ASSET_V = "1";

export const EXPLORE_DECK_ART = {
  city: "./img/explore/city.webp",
  wilds: "./img/explore/wilds.webp",
  events: "./img/explore/events.webp",
};

/** Stos przy tasowaniu — okładka danej talii (miasta / ostępy / zdarzenia), nie talia akcji. */
function exploreShuffleStackHtml(artSrc, stackSize = COMMON_ACTION_DECK_STACK_SIZE) {
  const v = EXPLORE_DECK_ASSET_V;
  return Array.from(
    { length: stackSize },
    (_, i) => `
      <div class="setup-deal-explore-stack-card setup-deal-explore-stack-card--deck-cover" data-stack="${i}" style="--stack-i: ${i}">
        <div class="setup-deal-explore-stack-card__inner">
          <img src="${artSrc}?v=${v}" alt="" decoding="async" />
        </div>
      </div>`
  ).join("");
}

function exploreDeckFaceHtml(artSrc, name) {
  const v = EXPLORE_DECK_ASSET_V;
  return `
    <div class="setup-deal-card__inner setup-deal-card__inner--explore">
      <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--explore-scan">
        <img src="${artSrc}?v=${v}" alt="" decoding="async" />
        <span class="setup-deal-card__deck-name">${name}</span>
      </div>
    </div>`;
}

/**
 * Trzy talie eksploracji na lewej kolumnie (miasta, ostępy, stos zdarzeń).
 */
export function setupExploreDecksHtml({ settled = false } = {}) {
  const done = settled ? " is-dealt is-revealed is-settled is-slot-horizontal" : "";
  const decks = [
    { deal: 0, id: "city", slot: 3, name: "Miasta", art: EXPLORE_DECK_ART.city, kind: "deck" },
    { deal: 1, id: "wilds", slot: 4, name: "Dzikie ostępy", art: EXPLORE_DECK_ART.wilds, kind: "deck" },
    { deal: 2, id: "events", slot: 5, name: "Zdarzenia", art: EXPLORE_DECK_ART.events, kind: "deck" },
  ];
  return `
    <div class="setup-deal setup-deal--explore${settled ? " is-ready is-settled-layer is-positioned" : ""}" id="setup-deal-explore" aria-hidden="true">
      ${decks
        .map((d) => {
          const stackSize = COMMON_ACTION_DECK_STACK_SIZE;
          return `
        <div class="setup-deal-card setup-deal-card--explore setup-deal-card--explore-deck${done}" data-deal="${d.deal}" data-deck="${d.id}" data-slot-target="${d.slot}" data-card-hint="${d.name} — talia eksploracji. Karty z niej dociągasz podczas eksploracji w turze.">
          <div class="setup-deal-explore-unit">
            <div class="setup-deal-explore-shuffle" aria-hidden="true">${exploreShuffleStackHtml(d.art, stackSize)}</div>
            ${exploreDeckFaceHtml(d.art, d.name)}
          </div>
        </div>`;
        })
        .join("")}
    </div>`;
}

/**
 * Eliksiry i trofea: te same karty co przy eksploracji (ten sam rozmiar, tasowanie, lot na pole),
 * pokazywane jedna po drugiej w jednym kroku.
 */
export function setupPotionTrophyDecksHtml({ settled = false, elixirArt, trophyArt, elixirHint, trophyHint } = {}) {
  const done = settled ? " is-dealt is-revealed is-settled is-slot-horizontal" : "";
  const esc = (t) => String(t || "").replace(/"/g, "&quot;");
  const decks = [
    { deal: 0, id: "elixir", slot: "elixir", name: "Eliksiry", art: elixirArt, hint: elixirHint },
    { deal: 1, id: "trophy", slot: "trophy", name: "Trofea", art: trophyArt, hint: trophyHint },
  ];
  return `
    <div class="setup-deal setup-deal--explore setup-deal--potions${settled ? " is-ready is-settled-layer is-positioned" : ""}" id="setup-deal-potions" aria-hidden="true">
      ${decks
        .map(
          (d) => `
        <div class="setup-deal-card setup-deal-card--explore setup-deal-card--explore-deck${done}" data-deal="${d.deal}" data-deck="${d.id}" data-slot-target="${d.slot}" data-card-hint="${esc(d.hint)}">
          <div class="setup-deal-explore-unit">
            <div class="setup-deal-explore-shuffle" aria-hidden="true">${Array.from(
              { length: COMMON_ACTION_DECK_STACK_SIZE },
              (_, i) => `
              <div class="setup-deal-explore-stack-card setup-deal-explore-stack-card--deck-cover" data-stack="${i}" style="--stack-i: ${i}">
                <div class="setup-deal-explore-stack-card__inner"><img src="${d.art}" alt="" decoding="async" /></div>
              </div>`
            ).join("")}</div>
            <div class="setup-deal-card__inner setup-deal-card__inner--explore">
              <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--explore-scan">
                <img src="${d.art}" alt="" decoding="async" />
                <span class="setup-deal-card__deck-name">${d.name}</span>
              </div>
            </div>
          </div>
        </div>`
        )
        .join("")}
    </div>`;
}

/** Okładki talii są małe (WebP), ale i tak ładujemy je z wyprzedzeniem, żeby animacja nie startowała z pustymi kartami. */
if (typeof Image !== "undefined") {
  Object.values(EXPLORE_DECK_ART).forEach((src) => {
    const img = new Image();
    img.src = `${src}?v=${EXPLORE_DECK_ASSET_V}`;
    img.decode?.().catch(() => {});
  });
}
