/** Ekran „Układa: Gracz N” — stół gracza zgodnie z instrukcją (s. 5, 7, 8, 10, 33):
 *  planszetka poziomo, 5 znaczników, tarcza na „1”, trofea szkoły pod górną krawędzią,
 *  talia po lewej, ręka wachlarzem po prawej, złoto nad prawym górnym rogiem, karty pomocy za ręką.
 *  Pozycje pól zmierzone na skanie każdej szkoły (1800 px szerokości). */
import { LOCATIONS } from "./map-data.js";

const SCHOOL_BACKS = { niedzwiedz: "./img/cards/action/niedzwiedz-back.png" };
const SCHOOL_FACES = { niedzwiedz: [1, 2, 3, 4, 5, 6, 7].map((n) => `./img/cards/action/niedzwiedz/card-0${n}.png`) };
const FALLBACK_FACES = ["koszt-0-1", "koszt-0-2", "koszt-0-3", "koszt-0-4", "koszt-1-1"].map((n) => `./img/cards/action/by-cost/${n}.png`);
const COMMON_BACK = "./img/cards/action/common-back.png";

/** Kolory drewnianych elementów = kolor szkoły z nadruku na planszetce (rombów). */
const SCHOOL_COLOR = { wilk: "#a9b0b8", gryf: "#e0a82a", kot: "#4f6f93", niedzwiedz: "#c0392f", zmija: "#3f8f4c", mantikora: "#d9772b" };

/** Pola na skanie (po przycięciu białych pasków; środki zmierzone kodem, dopasowanie wzorca do pola): rząd I czterech atrybutów, poziom (romb), tarcza „1”. */
const BOARD = {
  wilk: { w: 1797, h: 761, slots: [[759,587],[925,588],[1093,587],[1262,586]], level: [655,588], shield: [84,588] },
  gryf: { w: 1776, h: 755, slots: [[748,584],[912,584],[1078,584],[1244,584]], level: [647,585], shield: [81,583] },
  kot: { w: 1784, h: 744, slots: [[739,586],[902,586],[1067,587],[1231,586]], level: [639,586], shield: [79,585] },
  zmija: { w: 1790, h: 755, slots: [[753,584],[918,583],[1085,583],[1252,582]], level: [651,584], shield: [82,585] },
  niedzwiedz: { w: 1797, h: 761, slots: [[751,595],[918,595],[1086,595],[1254,595]], level: [649,594], shield: [76,594] },
};
const ATTR = ["atak", "obrona", "alchemia", "specjalność"];

/** Obszar szkoły na mapie (jednostki mapy, plansza 100×85) i tor reputacji (x=4,4; y=80,6−5,05·n). */
const schoolLoc = (sid) => LOCATIONS.find((l) => l.school === sid) || LOCATIONS.find((l) => l.school === "wilk");
const MAP_IMG = "./img/map/mapa-komputer.webp";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const logo = (sid) => `./img/schools/${sid}.webp`;

function mapCrop(vb, inner) {
  return `<svg class="pc-mapsvg" viewBox="${vb.join(" ")}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><image href="${MAP_IMG}" x="0" y="0" width="100" height="85"/>${inner}</svg>`;
}

function repCropHtml(sid) {
  const cx = 4.4;
  const spots = [0, 1, 2, 3, 4]
    .map((n) => {
      const cy = 80.6 - n * 5.05;
      return `<circle cx="${cx}" cy="${cy}" r="2.1" class="pc-spot${n === 0 ? " is-zero" : ""}"/><text x="${cx + 3.4}" y="${cy + 0.9}" class="pc-spot-n">${n}</text>`;
    })
    .join("");
  return mapCrop([0, 56, 18, 29], `${spots}<g class="pc-piece pc-piece--rep"><image href="./img/tokens/reputation/${sid}.png" x="${cx - 2}" y="${80.6 - 2}" width="4" height="4"/></g>`);
}

function areaCropHtml(sid) {
  const loc = schoolLoc(sid);
  const { x, y } = loc;
  const w = 26, h = 20;
  const vx = Math.min(100 - w, Math.max(0, x - w / 2));
  const vy = Math.min(85 - h, Math.max(0, y - h / 2));
  const col = SCHOOL_COLOR[sid] || "#b8923e";
  const label = `${loc.name} ${loc.number}`;
  const lw = Math.max(9, label.length * 1.15 + 5);
  const W = 5.6;
  return mapCrop(
    [vx, vy, w, h],
    `<circle cx="${x}" cy="${y}" r="3.3" class="pc-area"/>
     <g transform="translate(${Math.min(vx + w - lw - 0.4, Math.max(vx + 0.4, x - lw / 2))} ${Math.min(vy + h - 3.7, y + 4.4)})"><rect width="${lw}" height="3.3" rx="1.6" fill="rgba(20,14,6,.88)" stroke="#e7cf88" stroke-width=".2"/><image href="${logo(sid)}" x=".35" y=".25" width="2.8" height="2.8"/><text x="3.6" y="2.3" class="pc-area-t">${esc(label)}</text></g>
     <g class="pc-piece pc-piece--fig"><ellipse cx="${x}" cy="${y + 0.55}" rx="${(W * 0.34).toFixed(2)}" ry="1.05" fill="${col}" stroke="rgba(0,0,0,.65)" stroke-width=".22"/><ellipse cx="${x}" cy="${y + 0.3}" rx="${(W * 0.34).toFixed(2)}" ry="1.0" fill="${col}" class="pc-base-top"/><image href="./img/pawns/witcher-figure.png" x="${(x - W * 0.58).toFixed(2)}" y="${(y - W * 1.072 + 0.35).toFixed(2)}" width="${W}" height="${(W * 1.072).toFixed(2)}" preserveAspectRatio="xMidYMid meet"/></g>`
  );
}

export function playerConsoleHtml({ who, sid, schoolName, prepNumber, playerCount, isFirst, gold, cards, schoolTrophies, solo = false }) {
  const g = BOARD[sid] || BOARD.niedzwiedz;
  const col = SCHOOL_COLOR[sid] || "#b8923e";
  const pct = (v, t) => `${((v / t) * 100).toFixed(2)}%`;
  const at = ([x, y]) => `left:${pct(x, g.w)};top:${pct(y, g.h)}`;
  const steps = [
    { id: "board", label: "Planszetka", hint: "Połóż planszetkę swojej szkoły poziomo przed sobą." },
    { id: "rep", label: "Reputacja", hint: "Na planszy głównej: żeton reputacji szkoły na najniższe pole toru (0), na dole po lewej." },
    { id: "fig", label: "Figurka", hint: "Figurkę z podstawką w kolorze szkoły postaw na obszarze swojej szkoły." },
    { id: "cubes", label: "Znaczniki", hint: "5 sześcianików w kolorze szkoły: po 1 na najniższym polu (I) każdego atrybutu i poziomu wiedźmina." },
    ...(schoolTrophies > 0 ? [{ id: "trophies", label: "Trofea", hint: `Trofea szkoły: ${schoolTrophies} (tylu masz przeciwników), zakryte, wsunięte pod górną krawędź planszetki.` }] : []),
    { id: "shield", label: "Tarcza", hint: "Sześciokątny znacznik tarczy połóż na „1” przy portrecie (jedno pole nad 0)." },
    { id: "deck", label: "Talia", hint: `Potasuj 10 kart szkoły, ${cards} weź na rękę, resztę (${10 - cards}) połóż zakrytą po lewej planszetki.` },
    { id: "cards", label: "Złoto i ręka", hint: `Weź ${gold} złota (nad prawym rogiem planszetki) i ${cards} kart na rękę (wachlarz po prawej).` },
  ];
  const deckN = 10 - cards;
  const back = SCHOOL_BACKS[sid] || COMMON_BACK;
  const faces = SCHOOL_FACES[sid] || FALLBACK_FACES;
  const cubeAt = (p, i, lvl) => `<i class="pc-cube${lvl ? " pc-cube--lvl" : ""}" title="${lvl ? "poziom" : ATTR[i]} I" style="${at(p)}"></i>`;
  const cubes = g.slots.map((p, i) => cubeAt(p, i, false)).join("") + cubeAt(g.level, 4, true);
  const trophies = Array.from({ length: schoolTrophies }, (_, i) => `<span class="pc-trophy" style="--i:${i};--n:${schoolTrophies}"><img src="./img/trophy-cards/back-${sid}.webp" alt="" /></span>`).join("");
  const hand = Array.from({ length: cards }, (_, i) => `<img src="${faces[i % faces.length]}" style="--i:${i};--n:${cards}" alt="" />`).join("");
  const coins = Array.from({ length: gold }, (_, i) => `<img src="./img/gold/coin-gold.png" style="--i:${i}" alt="" />`).join("");
  const chips = steps.map((s, i) => `<button type="button" class="pc-chip" data-pc-step="${s.id}" data-hint="${esc(s.hint)}" aria-label="${i + 1}. ${s.label}"><b>${i + 1}</b><span>${s.label}</span></button>`).join("");
  return `
  <div class="pc" style="--pc-col:${col};--ratio:${(g.w / g.h).toFixed(4)}" data-pc-steps="${steps.map((s) => s.id).join(",")}" data-view="table">
    <header class="pc-head">
      <img class="pc-head__medal" src="${logo(sid)}" alt="" />
      <div class="pc-head__who"><strong>Układa: ${who}</strong><span>${esc(schoolName)}${solo ? " · solo" : ` · ${prepNumber}. z ${playerCount}${isFirst ? " (pierwszy gracz ostatni)" : ""}`}</span></div>
      <nav class="pc-chips" aria-label="Kolejność układania">${chips}</nav>
      <button type="button" class="pc-viewbtn" data-pc-view aria-label="Przełącz stół / plansza główna">Mapa</button>
    </header>
    <div class="pc-stage">
      <div class="pc-table">
        <div class="pc-left">
          <div class="pc-pile pc-pile--discard"><span class="pc-pile__cap">Odrzucone<br><b>0</b></span></div>
          <div class="pc-pile pc-pile--deck" data-pc-piece="deck"><span class="pc-deck">${[0, 1, 2, 3].map((i) => `<img src="${back}" style="--i:${i}" alt="" />`).join("")}</span><span class="pc-pile__cap"><b>${deckN}</b> kart${solo ? "" : ""}</span></div>
        </div>
        <div class="pc-mid">
          <div class="pc-top">
            <div class="pc-trophies" data-pc-piece="trophies">${trophies}</div>
            <div class="pc-gold" data-pc-piece="cards">${coins}<b>${gold}</b></div>
          </div>
          <div class="pc-board" data-pc-piece="board">
            <img class="pc-board__img" src="./img/planszetki/${sid}.jpg" alt="Planszetka szkoły" decoding="async" />
            <div class="pc-board__pieces">
              <div class="pc-cubes" data-pc-piece="cubes">${cubes}</div>
              <i class="pc-shield" data-pc-piece="shield" style="${at(g.shield)}"></i>
            </div>
          </div>
        </div>
        <div class="pc-right">
          <div class="pc-hand" data-pc-piece="cards">${hand}<b>${cards}</b></div>
        </div>
      </div>
      <div class="pc-mapview">
        <figure class="pc-mapfig" data-pc-piece="rep"><div class="pc-mapfig__map pc-mapfig__map--rep">${repCropHtml(sid)}</div><figcaption>Tor reputacji: żeton na <b>0</b></figcaption></figure>
        <figure class="pc-mapfig" data-pc-piece="fig"><div class="pc-mapfig__map pc-mapfig__map--area">${areaCropHtml(sid)}</div><figcaption>Obszar szkoły: figurka na podstawce w kolorze szkoły</figcaption></figure>
      </div>
    </div>
    <footer class="pc-foot"><p class="pc-hint" aria-live="polite"></p><button type="button" class="pc-ok" data-pc-ok>Położone ✓</button></footer>
  </div>`;
}

export function bindPlayerConsole(root) {
  const pc = root.querySelector(".pc");
  if (!pc) return;
  const ids = pc.dataset.pcSteps.split(",");
  const hints = {};
  pc.querySelectorAll(".pc-chip").forEach((c) => (hints[c.dataset.pcStep] = c.dataset.hint));
  const done = new Set();
  const hint = pc.querySelector(".pc-hint");
  let manual = null;
  const next = () => ids.find((id) => !done.has(id));
  const paint = () => {
    const n = next();
    pc.classList.toggle("pc--ready", !n);
    pc.querySelectorAll(".pc-chip").forEach((c) => {
      const id = c.dataset.pcStep;
      c.classList.toggle("is-done", done.has(id));
      c.classList.toggle("is-next", id === n);
    });
    ids.forEach((id) => pc.classList.toggle(`pc--has-${id}`, done.has(id)));
    pc.dataset.pcNext = n || "";
    pc.querySelectorAll("[data-pc-piece]").forEach((el) => el.classList.toggle("is-next", el.dataset.pcPiece === n));
    pc.dataset.view = manual || (n === "rep" || n === "fig" ? "map" : "table");
    hint.textContent = n ? hints[n] : "Wszystko leży na swoim miejscu — możesz iść dalej.";
    pc.querySelector("[data-pc-ok]").hidden = !n;
    const nb = root.querySelector("#next, #to-turn");
    nb?.classList.toggle("pc-go", !n);
    nb?.classList.toggle("pc-wait", !!n);
  };
  pc.addEventListener("click", (e) => {
    if (e.target.closest("[data-pc-view]")) {
      manual = (manual || pc.dataset.view) === "map" ? "table" : "map";
      paint();
      return;
    }
    manual = null;
    if (e.target.closest("[data-pc-ok]")) {
      const n = next();
      if (n) done.add(n);
      paint();
      return;
    }
    const el = e.target.closest("[data-pc-step]");
    if (el) {
      const id = el.dataset.pcStep;
      if (done.has(id)) done.delete(id);
      else done.add(id);
      paint();
    }
  });
  paint();
}
