/**
 * Zadania z eksploracji + podsumowanie tury / korekta zasobów po karcie.
 */
import { ICO } from "./icons.js";
import { locById, LOCATIONS } from "./map-data.js";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function ensureQuests(player) {
  if (!player) return;
  if (!Array.isArray(player.quests)) player.quests = [];
  return player.quests;
}

export function newQuestId() {
  return `q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/** Wybór talii eksploracji: miasto / dzikie ostępy — karty Gemini. */
export function exploreDeckChooserHtml({ selected = null } = {}) {
  return `
    <div class="explore-chooser">
      <h2 class="explore-chooser-title">Co eksplorujesz?</h2>
      <p class="lead" style="margin:0">Kliknij kartę: <strong>dzikie ostępy</strong> albo <strong>miasto</strong>.</p>
      <div class="explore-card-grid" role="group" aria-label="Talia eksploracji">
        <div class="explore-card-slot">
          <button type="button" class="explore-card ${selected === "wilds" ? "active" : ""}" data-explore-deck="wilds" aria-label="Dzikie ostępy" aria-pressed="${
            selected === "wilds" ? "true" : "false"
          }">
            <img src="./img/explore/wilds.webp" alt="" width="180" height="272" decoding="async" draggable="false" />
            <span class="explore-card-label"><strong>Dzikie ostępy</strong></span>
          </button>
        </div>
        <div class="explore-card-slot">
          <button type="button" class="explore-card ${selected === "city" ? "active" : ""}" data-explore-deck="city" aria-label="Miasto" aria-pressed="${
            selected === "city" ? "true" : "false"
          }">
            <img src="./img/explore/city.webp" alt="" width="180" height="272" decoding="async" draggable="false" />
            <span class="explore-card-label"><strong>Miasto</strong></span>
          </button>
        </div>
      </div>
    </div>
  `;
}

const QTERR = ["forest", "mountain", "water"];
const QTERR_LABEL = { forest: "Las", mountain: "Góry", water: "Woda" };
const plw = (n, one, few, many) => {
  const m10 = n % 10, m100 = n % 100;
  return n === 1 ? one : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? few : many;
};

/** Ekran po karcie eksploracji: 2 kafle wyboru, (opcjonalnie) formularz zadania, sekcje i „Co się zmieniło?”. */
export function exploreResolveHtml({ deck, isSolo, player, mode = null, terrain = null }) {
  const deckLabel = deck === "wilds" ? "dzikie ostępy" : "miasto";
  const who = isSolo ? "Dobierz kartę (sam)" : "Gracz po prawej czyta kartę";
  const pick = mode === "quest"
    ? questPickHtml(terrain)
    : `<div class="xq-pick">
        <button type="button" class="xq-tile${mode === "now" ? " is-on" : ""}" data-xq="now">
          <span class="xq-ico"><img src="./img/gold/coin-gold.webp" alt="" /></span><strong>Efekt od razu</strong><small>złoto, karty, eliksir — popraw niżej</small>
        </button>
        <button type="button" class="xq-tile" data-xq="quest">
          <span class="xq-ico"><img src="./img/actions/quest-mark.webp" alt="" /></span><strong>Karta mówi: zadanie</strong><small>wybierz obszar z żetonu</small>
        </button>
      </div>`;
  return `
    ${pick}
    <div class="xq-secs">${questsSectionHtml(player)}${trailsSectionHtml(player)}</div>
    ${resourceAdjustHtml(player)}
    <details class="fx-more"><summary>Zasady · ${escapeHtml(who)} · talia: ${escapeHtml(deckLabel)}</summary>
      <p>Czytasz wstęp i 2 opcje bez rezultatów, wybierasz jedną i słyszysz tylko jej rezultat. Brak złota na opcję = nie możesz jej wybrać.</p>
      <p><strong>Zadanie</strong> jest tylko wtedy, gdy rezultat tak mówi: dobierasz z wierzchu żeton obszaru wskazanego terenu i kładziesz go na karcie, a karta leży po prawej od Twojej planszetki. Wejście na ten obszar je wypełnia. Nie wypełnisz — bez kary.</p>
    </details>`;
}

function questPickHtml(terrain) {
  if (!terrain) {
    return `<div class="xq-step"><p class="xq-kicker">Jaki teren ma żeton obszaru z karty?</p>
      <div class="xq-pick xq-pick--3">${QTERR.map((t) => `<button type="button" class="xq-tile" data-xq-terrain="${t}"><span class="xq-ico">${ICO[t]()}</span><strong>${QTERR_LABEL[t]}</strong></button>`).join("")}
      <button type="button" class="xq-tile xq-tile--back" data-xq="cancel"><strong>Anuluj</strong></button></div></div>`;
  }
  const locs = LOCATIONS.filter((l) => l.terrain === terrain);
  return `<div class="xq-step"><p class="xq-kicker">${QTERR_LABEL[terrain]} — numer obszaru z żetonu</p>
    <div class="xq-nums">${locs.map((l) => `<button type="button" class="xq-num" data-xq-area="${escapeHtml(l.id)}"><b>${l.number}</b><small>${escapeHtml(l.name)}</small></button>`).join("")}
    <button type="button" class="xq-num xq-num--back" data-xq="cancel"><b>←</b><small>wróć</small></button></div></div>`;
}

export function questsSectionHtml(player) {
  const list = ensureQuests(player).filter((q) => !q.trackTerrain);
  if (!list.length) return "";
  return `<div class="xq-sec"><h3>${ICO.quest()} Zadania</h3><ul>${list.map((q) => {
    const loc = locById(q.locationId);
    return `<li>${loc ? `<b class="xq-badge">${loc.number}</b> ${escapeHtml(loc.name)}` : escapeHtml(q.title || "Zadanie")}
      <button type="button" class="xq-x" data-quest-done="${escapeHtml(q.id)}" title="Usuń zadanie" aria-label="Usuń zadanie">✕</button></li>`;
  }).join("")}</ul></div>`;
}

export function trailsSectionHtml(player) {
  const tr = player?.trails || {};
  const rows = QTERR.filter((t) => tr[t]?.kind === "trail");
  const pend = ensureQuests(player).filter((q) => q.trackTerrain);
  if (!rows.length && !pend.length) return "";
  return `<div class="xq-sec"><h3>${ICO.monster()} Żetony tropu</h3><ul>${pend.map((q) => {
    const loc = locById(q.locationId);
    return `<li>${ICO[q.trackTerrain]?.() || ""} żeton z 1 złotem${loc ? ` → ${escapeHtml(loc.name)}` : ""}</li>`;
  }).join("")}${rows.map((t) => {
    const loc = tr[t].locId ? locById(tr[t].locId) : null;
    return `<li>${ICO[t]()} ${QTERR_LABEL[t]}${loc ? ` → ${escapeHtml(loc.name)}` : ""}</li>`;
  }).join("")}</ul></div>`;
}

/** „Co się zmieniło?” — obrazek, duże −/+ i liczba; atrybuty otwierają planszetkę. */
export function resourceAdjustHtml(player, { title = "Co się zmieniło?" } = {}) {
  if (!player) return "";
  const c = player.cards ?? 0, g = player.gold ?? 0, e = player.elixirs ?? 0;
  /** Obrazek pokazuje faktyczną liczbę (z limitem czytelności; reszta w plakietce ×N). */
  const stackArt = (field, n, src, max, cls) => {
    if (n <= 0) return `<span class="xq-art xq-art--${cls} xq-art--empty"><i>brak</i></span>`;
    const shown = Math.min(n, max);
    const imgs = Array.from({ length: shown }, (_, i) => `<img src="${src}" alt="" style="--i:${i};--n:${shown}" />`).join("");
    return `<span class="xq-art xq-art--${cls}" data-n="${n}">${imgs}${n > max ? `<b class="xq-more">×${n}</b>` : ""}</span>`;
  };
  const ART = {
    cards: (n) => stackArt("cards", n, "./img/cards/action/common-back.webp", 8, "cards"),
    gold: (n) => stackArt("gold", n, "./img/gold/coin-gold.webp", 10, "gold"),
    elixirs: (n) => stackArt("elixirs", n, "./img/cards/elixir-back.webp", 4, "elixir"),
  };
  const row = (field, label, val, name) => `
    <div class="xq-res xq-res--${field}" title="${label}">
      ${ART[field](val)}
      <div class="xq-res__ctl">
        <button type="button" class="xq-pm" data-adj="${field}" data-delta="-1" aria-label="mniej: ${label}">−</button>
        <strong class="xq-res__n">${val}</strong>
        <button type="button" class="xq-pm xq-pm--plus" data-adj="${field}" data-delta="1" aria-label="więcej: ${label}">+</button>
      </div>
      <small>${name}</small>
    </div>`;
  const attrImgs = ["attack", "defense", "alchemy", "specialty"].map((a) => `<img src="./img/actions/attr-${a}.webp" alt="" />`).join("");
  return `
    <div class="xq-changed">
      <h3>${escapeHtml(title)}</h3>
      <div class="xq-res-row">
        ${row("cards", "karty", c, plw(c, "karta", "karty", "kart"))}
        ${row("gold", "złoto", g, "złota")}
        ${row("elixirs", "eliksiry", e, plw(e, "eliksir", "eliksiry", "eliksirów"))}
        <button type="button" class="xq-attrs" data-open-attrs="1"><span class="xq-attrs__art">${attrImgs}</span><strong>Atrybuty</strong><small>otwórz planszetkę</small></button>
      </div>
    </div>`;
}

export function questAddFormHtml() {
  const opts = LOCATIONS.map(
    (l) =>
      `<option value="${escapeHtml(l.id)}">${escapeHtml(l.name)} (#${l.number})</option>`
  ).join("");
  return `
    <div class="guide-box quest-add">
      <p class="step-kicker" style="margin:0">${ICO.quest()} Zadania (u góry)</p>
      <p class="lead" style="margin:0.3rem 0 0">Tu zapisujesz zadania z kart (lokacja + nr Event) oraz dojście z żetonu tropienia. Po wejściu na pole poradnik przypomni o karcie zdarzenia.</p>
      <label>Tytuł / skrót z karty
        <input type="text" id="quest-title" maxlength="80" placeholder="np. Quest: Kaer Seren / trop" />
      </label>
      <label>Lokacja do dojścia
        <select id="quest-loc">${opts}</select>
      </label>
      <label>Nr karty zdarzenia (Event) do przeczytania na miejscu
        <input type="text" id="quest-event" maxlength="12" placeholder="np. 33" />
      </label>
      <label>Notatka (opcjonalnie)
        <input type="text" id="quest-note" maxlength="120" placeholder="koszt wejścia, teren żetonu…" />
      </label>
      <div class="actions" style="margin-top:0.55rem">
        <button type="button" class="btn btn-primary" id="quest-add-btn">Dodaj zadanie</button>
      </div>
    </div>
  `;
}

export function questsListHtml(player) {
  const list = ensureQuests(player);
  if (!list.length) {
    return `<p class="note">Brak aktywnych zadań.</p>`;
  }
  return `
    <div class="quests-list">
      <h3>${ICO.quest()} Twoje zadania</h3>
      <ul class="checklist">
        ${list
          .map((q) => {
            const loc = locById(q.locationId);
            return `<li data-quest-id="${escapeHtml(q.id)}">
              <strong>${escapeHtml(q.title || "Zadanie")}</strong>
              → ${loc ? escapeHtml(loc.name) : "?"}
              ${q.eventCard ? ` · Event <strong>#${escapeHtml(String(q.eventCard))}</strong>` : ""}
              ${q.note ? `<div class="note">${escapeHtml(q.note)}</div>` : ""}
              <button type="button" class="btn btn-secondary" data-quest-done="${escapeHtml(q.id)}">Rozwiązane / usuń</button>
            </li>`;
          })
          .join("")}
      </ul>
    </div>
  `;
}

/** Baner gdy gracz wszedł na lokację zadania. */
export function questArrivalHtml(player, locId) {
  const list = ensureQuests(player).filter((q) => q.locationId === locId);
  if (!list.length) return "";
  const loc = locById(locId);
  return `
    <div class="guide-box guide-quest-hit" role="alert">
      <p class="step-kicker" style="margin:0">${ICO.quest()} Zadanie na tym polu</p>
      <h3 style="margin:0.25rem 0 0.4rem">Jesteś na <strong>${escapeHtml(loc?.name || "?")}</strong></h3>
      <p class="lead" style="margin:0"><strong>Faza I</strong> — możesz <em>opcjonalnie</em> rozwiązać zadanie teraz (Event z nr poniżej). To <strong>nie</strong> jest faza II.</p>
      <p class="note" style="margin:0.35rem 0 0">Jeśli na polu jest też potwór: zadanie rozwiązujesz w fazie I (opcjonalnie). W fazie II wybierasz <strong>tylko 1</strong> — walka jest <em>opcjonalna</em> (możesz zamiast niej medytować albo eksplorować).</p>
      <ul class="checklist">
        ${list
          .map(
            (q) => `
          <li>
            <strong>${escapeHtml(q.title || "Zadanie")}</strong>
            ${
              q.eventCard
                ? ` — gracz po prawej bierze kartę zdarzenia <strong>#${escapeHtml(String(q.eventCard))}</strong> i czyta.`
                : " — sprawdź kartę zadania (nr zdarzenia)."
            }
            ${q.note ? `<div class="note">${escapeHtml(q.note)}</div>` : ""}
            ${
              q.trackTerrain
                ? `<button type="button" class="btn btn-primary" data-track-claim="${escapeHtml(q.id)}">Weź 1 złoto z żetonu i odwróć go w trop</button>`
                : `<button type="button" class="btn btn-primary" data-quest-done="${escapeHtml(q.id)}">Rozwiązane — usuń zadanie</button>`
            }
          </li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}

/** Podsumowanie po fazie III. */
export function turnSummaryHtml(player, { phase3Hint, schoolName, turnNumber, isSolo } = {}) {
  if (!player) return "";
  const loc = player.locationId ? locById(player.locationId) : null;
  const quests = ensureQuests(player);
  const cards = player.cards ?? 0;
  const gold = player.gold ?? 0;
  const elixirs = player.elixirs ?? 0;
  const hint = phase3Hint || {};
  const turnLine =
    turnNumber != null
      ? `<li><strong>Tura:</strong> ${Number(turnNumber)}${isSolo ? " <span class=\"note\">(poradnik liczy automatycznie)</span>" : ""}</li>`
      : "";
  return `
    <div class="guide-box turn-summary">
      <p class="step-kicker" style="margin:0">Koniec tury — podsumowanie</p>
      <h3 style="margin:0.25rem 0 0.45rem">${escapeHtml(player.name)}${schoolName ? ` · ${escapeHtml(schoolName)}` : ""}</h3>
      <ul class="checklist">
        ${turnLine}
        <li><strong>Lokalizacja:</strong> ${loc ? `${escapeHtml(loc.name)} (#${loc.number})` : "—"}</li>
        <li><strong>Karty na ręce:</strong> ${cards} <span class="note">(po fazie III zwykle 3 przed/po kupnie — limit 7)</span></li>
        <li><strong>Złoto:</strong> ${gold}</li>
        <li><strong>Eliksiry:</strong> ${elixirs} / 4</li>
        <li><strong>Reputacja:</strong> ${player.reputation ?? 0}</li>
        <li><strong>Zadania otwarte:</strong> ${quests.length}${
          quests.length
            ? ` — ${quests
                .map((q) => {
                  const L = locById(q.locationId);
                  return `${escapeHtml(q.title || "zadanie")}@${L ? escapeHtml(L.name) : "?"}`;
                })
                .join("; ")}`
            : ""
        }</li>
      </ul>
      ${
        hint.note
          ? `<p class="tip"><strong>Faza III (przypomnienie):</strong> ${escapeHtml(hint.note)}</p>`
          : ""
      }
      <p class="note">Jeśli coś nie gra po efekcie karty — wróć do Stołu / trackerów i popraw −/+.</p>
      ${questsListHtml(player)}
    </div>
  `;
}
