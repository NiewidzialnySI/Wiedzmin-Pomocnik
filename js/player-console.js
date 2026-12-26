/** Ekran „Układa: Gracz N” w stylu interfejsu gry: planszetka szkoły (prawdziwy skan) jako środek,
 *  elementy lądują na niej dokładnie tam, gdzie leżą przy stole. */
import { goldCoinsHtml } from "./icons.js";

const SCHOOL_BACKS = { niedzwiedz: "./img/cards/action/niedzwiedz-back.png" };
const SCHOOL_FACES = { niedzwiedz: [1, 2, 3, 4, 5, 6, 7].map((n) => `./img/cards/action/niedzwiedz/card-0${n}.png`) };
const FALLBACK_FACES = ["koszt-0-1", "koszt-0-2", "koszt-0-3", "koszt-0-4", "koszt-1-1"].map((n) => `./img/cards/action/by-cost/${n}.png`);

// Współrzędne na skanie planszetki 1800×764 (wspólne dla wszystkich szkół).
const BOARD_W = 1800;
const BOARD_H = 764;
const CUBES = [
  { x: 750, y: 585, k: "attack" },
  { x: 918, y: 585, k: "defense" },
  { x: 1085, y: 585, k: "alchemy" },
  { x: 1250, y: 585, k: "specialty" },
  { x: 655, y: 598, k: "level" },
];
const SHIELD = { x: 82, y: 590 };
const SCHOOL_COLOR = { wilk: "#9aa3ad", gryf: "#d2a530", kot: "#3b3b46", niedzwiedz: "#9a5d2e", zmija: "#4c9a58" };

const pct = (v, total) => `${((v / total) * 100).toFixed(2)}%`;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function playerConsoleHtml({ who, sid, schoolName, prepNumber, playerCount, isFirst, gold, cards, schoolTrophies, solo = false }) {
  const col = SCHOOL_COLOR[sid] || "#b8923e";
  const steps = [
    { id: "board", ico: `<img src="./img/schools/${sid}.${sid === "mantikora" ? "png" : "webp"}" alt="" />`, label: "Planszetka" },
    { id: "cubes", ico: `<i class="pc-mini-cube"></i>`, label: "5 znaczników" },
    { id: "shield", ico: `<i class="pc-mini-shield">1</i>`, label: "Tarcza na 1" },
    ...(schoolTrophies > 0 ? [{ id: "trophies", ico: `<img src="./img/cards/trophy-back.webp" alt="" />`, label: `${schoolTrophies} trofea` }] : []),
    { id: "deck", ico: `<img src="${SCHOOL_BACKS[sid] || "./img/cards/action/common-back.png"}" alt="" />`, label: "Talia 10 kart" },
    { id: "hand", ico: `<img src="./img/gold/coin-gold.png" alt="" />`, label: "Złoto i ręka" },
    { id: "map", ico: `<img src="./img/pawns/witcher-figure.png" alt="" />`, label: "Na mapę" },
  ];
  const cubes = CUBES.map(
    (c) =>
      `<i class="pc-cube" data-pc-piece="cubes" style="left:${pct(c.x, BOARD_W)};top:${pct(c.y, BOARD_H)}"></i>`
  ).join("");
  const trophyCards = Array.from({ length: schoolTrophies }, (_, i) => `<img class="pc-trophy" data-pc-piece="trophies" style="--i:${i}" src="./img/cards/trophy-back.webp" alt="" />`).join("");
  const back = SCHOOL_BACKS[sid] || "./img/cards/action/common-back.png";
  const faces = SCHOOL_FACES[sid] || FALLBACK_FACES;
  const deckLayers = Array.from({ length: 6 }, (_, i) => `<img src="${back}" style="--i:${i}" alt="" />`).join("");
  const handCards = Array.from({ length: cards }, (_, i) => `<img src="${faces[i % faces.length]}" style="--i:${i};--n:${cards}" alt="" />`).join("");
  const chips = steps
    .map(
      (s, i) =>
        `<button type="button" class="pc-chip" data-pc-step="${s.id}"><span class="pc-chip__n">${i + 1}</span><span class="pc-chip__ico">${s.ico}</span><span class="pc-chip__t">${s.label}</span></button>`
    )
    .join("");
  return `
  <div class="pc" style="--pc-col:${col}" data-pc-steps="${steps.map((s) => s.id).join(",")}">
    <header class="pc-head">
      <img class="pc-head__medal" src="./img/schools/${sid}.${sid === "mantikora" ? "png" : "webp"}" alt="" />
      <div class="pc-head__who"><strong>Układa: ${who}</strong><span>${esc(schoolName)}${solo ? " · solo" : ` · ${prepNumber}. z ${playerCount}${isFirst ? " (pierwszy gracz ostatni)" : ""}`}</span></div>
      <span class="pc-head__count"><b data-pc-done>0</b>/${steps.length}</span>
      <button type="button" class="pc-help-btn" data-pc-help aria-label="Zasady">?</button>
    </header>
    <nav class="pc-chips" aria-label="Kolejność układania">${chips}</nav>
    <div class="pc-help" hidden>
      <p>Przygotowanie zaczyna osoba po prawej od pierwszego gracza i idzie przeciwnie do ruchu wskazówek zegara — pierwszy gracz układa ostatni.</p>
      <p>Planszetki: pozostałe tasujecie zakryte, losujecie 2, zatrzymujecie 1. Złoto i karty na ręce zależą od miejsca w kolejności (instrukcja, s. 8).</p>
    </div>
    <div class="pc-stage">
      <aside class="pc-rail pc-rail--l">
        <button type="button" class="pc-slot" data-pc-step="deck" data-pc-slot="deck"><span class="pc-slot__art"><span class="pc-deck">${deckLayers}</span></span><span class="pc-slot__cap">Talia <b>10</b> kart</span></button>
        <button type="button" class="pc-slot" data-pc-step="hand" data-pc-slot="hand"><span class="pc-slot__art"><span class="pc-gold">${goldCoinsHtml(gold, { size: 20 })}</span><span class="pc-hand">${handCards}</span></span><span class="pc-slot__cap">Złoto <b>${gold}</b> · ręka <b>${cards}</b></span></button>
      </aside>
      <div class="pc-center">
        <div class="pc-cwrap"><div class="pc-wrap">
          ${trophyCards}
          <div class="pc-board" data-pc-slot="board">
            <img class="pc-board__img" src="./img/planszetki/${sid}.jpg" alt="Planszetka szkoły" decoding="async" />
            <button type="button" class="pc-board__ghost" data-pc-step="board"><span>Połóż planszetkę szkoły</span></button>
            ${cubes}
            <i class="pc-shield" data-pc-piece="shield" style="left:${pct(SHIELD.x, BOARD_W)};top:${pct(SHIELD.y, BOARD_H)}"><b>1</b></i>
            <span class="pc-hotspot pc-hotspot--cubes" data-pc-step="cubes"></span>
            <span class="pc-hotspot pc-hotspot--shield" data-pc-step="shield"></span>
          </div>
        </div>
        </div>
        <p class="pc-hint" aria-live="polite"></p>
      </div>
      <aside class="pc-rail pc-rail--r">
        <button type="button" class="pc-slot pc-slot--map" data-pc-step="map" data-pc-slot="map"><span class="pc-slot__art pc-mapcue"><img class="pc-mapcue__bg" src="./img/map/mapa-telefon.webp" alt="" /><img class="pc-mapcue__fig" src="./img/pawns/witcher-figure.png" alt="" /><img class="pc-mapcue__rep" src="./img/tokens/reputation/${sid}.png" alt="" /></span><span class="pc-slot__cap">Na <b>mapie</b></span></button>
      </aside>
    </div>
  </div>`;
}

const HINTS = {
  board: "Weź planszetkę swojej szkoły i połóż przed sobą.",
  cubes: "5 znaczników: po 1 na najniższym polu każdego atrybutu i na poziomie wiedźmina.",
  shield: "Tarczę połóż na polu „1” po lewej stronie planszetki.",
  trophies: "Trofea szkoły — zakryte, wsunięte pod górną krawędź planszetki.",
  deck: "Potasuj 10 startowych kart szkoły i połóż zakrytą talię po lewej.",
  hand: "Weź złoto z banku obok planszetki i karty na rękę.",
  map: "Figurkę postaw na obszarze swojej szkoły, żeton reputacji połóż na 0 — to robisz na głównej planszy.",
};

export function bindPlayerConsole(root) {
  const pc = root.querySelector(".pc");
  if (!pc) return;
  const ids = pc.dataset.pcSteps.split(",");
  const done = new Set();
  const chips = [...pc.querySelectorAll(".pc-chip")];
  const hint = pc.querySelector(".pc-hint");
  const next = () => ids.find((id) => !done.has(id));
  const paint = () => {
    const n = next();
    pc.dataset.pcNext = n || "";
    pc.classList.toggle("pc--ready", !n);
    pc.querySelector("[data-pc-done]").textContent = String(done.size);
    chips.forEach((c) => {
      const id = c.dataset.pcStep;
      c.classList.toggle("is-done", done.has(id));
      c.classList.toggle("is-next", id === n);
    });
    ids.forEach((id) => pc.classList.toggle(`pc--has-${id}`, done.has(id)));
    pc.querySelectorAll("[data-pc-step]").forEach((el) => el.classList.toggle("is-next", el.dataset.pcStep === n));
    hint.textContent = n ? HINTS[n] : "Wszystko leży na swoim miejscu — możesz iść dalej.";
    const nextBtn = root.querySelector("#next, #to-turn");
    nextBtn?.classList.toggle("pc-go", !n);
  };
  pc.addEventListener("click", (e) => {
    if (e.target.closest("[data-pc-help]")) {
      const h = pc.querySelector(".pc-help");
      h.hidden = !h.hidden;
      return;
    }
    const el = e.target.closest("[data-pc-step]");
    if (!el) return;
    const id = el.dataset.pcStep;
    if (done.has(id)) done.delete(id);
    else done.add(id);
    paint();
  });
  paint();
}
