import { COMMON_ACTION_DECK_STACK_SIZE } from "./school-action-deck-prep.js";

export const EXPLORE_DECK_ASSET_V = "1";
export const SETUP_EXPLORE_EVENTS_LAYERS = 3;

export const EXPLORE_DECK_ART = {
  city: "./img/explore/city.png",
  wilds: "./img/explore/wilds.png",
  events: "./img/explore/events.png",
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

function exploreEventsLayersHtml() {
  const src = EXPLORE_DECK_ART.events;
  const v = EXPLORE_DECK_ASSET_V;
  const layers = SETUP_EXPLORE_EVENTS_LAYERS;
  return Array.from(
    { length: layers },
    (_, i) => `
      <div class="setup-deal-events-layer" data-layer="${i}" style="--layer-i: ${i}">
        <div class="setup-deal-events-layer__inner">
          <img src="${src}?v=${v}" alt="" decoding="async" />
          <span class="setup-deal-events-layer__tag">${i + 1}</span>
        </div>
      </div>`
  ).join("");
}

/**
 * Trzy talie eksploracji na lewej kolumnie (miasta, ostępy, stos zdarzeń).
 */
export function setupExploreDecksHtml({ settled = false } = {}) {
  const done = settled ? " is-dealt is-revealed is-settled is-slot-horizontal" : "";
  const decks = [
    { deal: 0, id: "city", slot: 3, name: "Miasta", art: EXPLORE_DECK_ART.city, kind: "deck" },
    { deal: 1, id: "wilds", slot: 4, name: "Dzikie ostępy", art: EXPLORE_DECK_ART.wilds, kind: "deck" },
    { deal: 2, id: "events", slot: 5, name: "Zdarzenia", art: EXPLORE_DECK_ART.events, kind: "events" },
  ];
  return `
    <div class="setup-deal setup-deal--explore${settled ? " is-ready is-settled-layer is-positioned" : ""}" id="setup-deal-explore" aria-hidden="true">
      ${decks
        .map((d) => {
          const stackSize = d.kind === "events" ? 5 : COMMON_ACTION_DECK_STACK_SIZE;
          if (d.kind === "events") {
            return `
        <div class="setup-deal-card setup-deal-card--explore setup-deal-card--explore-events${done}" data-deal="${d.deal}" data-deck="${d.id}" data-slot-target="${d.slot}" data-card-hint="${d.name} — talia eksploracji. Karty z niej dociągasz podczas eksploracji w turze.">
          <div class="setup-deal-explore-unit setup-deal-explore-unit--events">
            <div class="setup-deal-explore-shuffle" aria-hidden="true">${exploreShuffleStackHtml(d.art, stackSize)}</div>
            <div class="setup-deal-events-pile">${exploreEventsLayersHtml()}</div>
          </div>
        </div>`;
          }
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
