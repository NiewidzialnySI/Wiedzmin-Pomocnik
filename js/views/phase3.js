// Faza III (Odrzuć → Dobierz → Kup) i podsumowanie tury — ekrany w ciemnym stylu tur.
import { phase3 } from "../content.js";
import { moreHtml } from "../tiles.js";
import { locById } from "../board.js";
import { ATTR_KEYS } from "../player-state.js";
import { pawnBaseSvg, pawnFigureSvg } from "../pawn-base.js";
import { SCHOOL_COLOR } from "../player-console.js";

const CARD = "./img/cards/action/";
const POOL = ["koszt-0-1", "koszt-0-2", "koszt-1-1", "koszt-2-1", "koszt-2-2", "koszt-0-3"].map((n) => `${CARD}by-cost/${n}.webp`);
const SCHOOL_FACES = { niedzwiedz: [1, 2, 3, 4, 5, 6, 7].map((n) => `${CARD}niedzwiedz/card-0${n}.webp`) };
const SCHOOL_BACKS = { niedzwiedz: `${CARD}niedzwiedz-back.webp` };
// Pola puli: modyfikator kosztu (jak na planszy: +1 po lewej, −1 po prawej).
const POOL_MOD = [1, 1, 0, 0, 0, -1];
// Odmiana "karta" (biernik): 1 kartę, 2-4 karty, 5+ kart (także 12-14, 0).
export function kartWord(n) {
  const m10 = n % 10, m100 = n % 100;
  if (n === 1) return "kartę";
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return "karty";
  return "kart";
}
export const plKart = (n) => `${n} ${kartWord(n)}`;
const BUY = { place: null, cost: null };
const medal = (id) => `./img/schools/${id}.webp?v=11`;

function faces(sid, n) {
  const src = SCHOOL_FACES[sid] || POOL;
  return Array.from({ length: n }, (_, i) => src[i % src.length]);
}
const back = (sid) => SCHOOL_BACKS[sid] || `${CARD}common-back.webp`;

function fan(list, extraCls = "") {
  const n = list.length;
  return `<span class="p3v-fan ${extraCls}" style="--n:${n}">${list
    .map((f, i) => `<img style="--i:${i};--d:${i * 0.12}s" src="${f}" alt="" />`)
    .join("")}</span>`;
}
function pile(src, count, label) {
  const layers = Math.max(1, Math.min(5, count));
  return `<span class="p3v-pile"><span class="p3v-pile__cards">${Array.from({ length: layers }, (_, i) => `<img style="--i:${i}" src="${src}" alt="" />`).join("")}</span><b class="p3v-pile__n">${label}</b></span>`;
}
function bar(step) {
  const names = ["Odrzuć", "Dobierz", "Kup"];
  return `<ol class="p3v-bar">${names
    .map((n, i) => `<li class="${i + 1 < step ? "is-done" : i + 1 === step ? "is-cur" : ""}"><span>${i + 1 < step ? "✓" : i + 1}</span>${n}</li>`)
    .join("")}</ol>`;
}
const exampleNote = `<p class="p3v-note">Obrazki kart to przykłady — Twoje karty wyglądają inaczej.</p>`;

export function renderPhase3(ctx) {
  const { screen, p, solo, turnShell, addTurnButtons, setTurn, saveState, render, appEl } = ctx;
  const sid = p.schoolId;
  const cards = p.cards || 0;
  const target = p.phase3Target || 3;
  const rules = moreHtml("Zasady fazy III", phase3(solo));

  if (screen === "phase3") {
    const drop = Math.max(0, cards - 3);
    turnShell(
      "Faza III — dobór i zakup",
      `<div class="p3v">${bar(1)}
        <div class="p3v-stage">
          <div class="p3v-big">${drop ? `Odrzuć <b>${drop}</b>` : `Nic nie odrzucasz`}<small>${drop ? `Na ręce zostają 3 z ${plKart(cards)}` : `Masz ${plKart(cards)} — limit 3 nie jest przekroczony`}</small></div>
          <div class="p3v-row">
            ${cards ? fan(faces(sid, Math.min(cards, 7))) : `<span class="p3v-empty">Pusta ręka</span>`}
            ${drop ? `<span class="p3v-arrow">→</span>${pile(`${CARD}common-back.webp`, drop, `+${drop}`)}` : ""}
          </div>
          <p class="p3v-sub">Możesz odrzucić też więcej niż trzeba.</p>
          ${exampleNote}
        </div>${rules}</div>`
    );
    addTurnButtons([
      {
        id: "p3-next",
        label: drop ? "Odrzuciłem → Dobierz" : "Dalej → Dobierz",
        primary: true,
        onClick: () => {
          p.cards = Math.min(cards, 3);
          saveState();
          setTurn("III", "phase3-draw");
        },
      },
    ]);
    return;
  }

  if (screen === "phase3-draw") {
    const have = Math.min(cards, 3);
    const draw = Math.max(0, target - have);
    turnShell(
      "Faza III — dobór i zakup",
      `<div class="p3v">${bar(2)}
        <div class="p3v-stage">
          <div class="p3v-big">${draw ? `Dobierz <b>${draw}</b>` : `Nic nie dobierasz`}<small>${
            draw ? `Z własnej talii do ${target} na ręce${target === 2 ? " (przegrana walka)" : ""}` : `Masz już ${plKart(have)} — wystarczy`
          }</small></div>
          <div class="p3v-row">
            ${pile(back(sid), 5, "talia")}
            <span class="p3v-arrow">→</span>
            ${fan(faces(sid, Math.max(have, 1) + draw).slice(0, have + draw), "p3v-fan--draw")}
          </div>
          <p class="p3v-sub">Talia pusta? Potasuj odrzucone karty i dobieraj dalej.</p>
          ${exampleNote}
        </div>${rules}</div>`
    );
    // pierwsze `have` kart stoi, nowe wlatują
    appEl.querySelectorAll(".p3v-fan--draw img").forEach((im, i) => {
      if (i < have) im.classList.add("is-held");
    });
    addTurnButtons([
      {
        id: "p3-drew",
        label: draw ? "Dobrałem → Kup" : "Dalej → Kup",
        primary: true,
        onClick: () => {
          p.cards = Math.max(have, target);
          BUY.place = null;
          BUY.cost = null;
          saveState();
          setTurn("III", "phase3-buy");
        },
      },
      { id: "p3-back", label: "Wstecz", onClick: () => setTurn("III", "phase3") },
    ]);
    return;
  }

  if (screen === "phase3-buy") {
    const mod = BUY.place == null ? 0 : POOL_MOD[BUY.place];
    const pay = BUY.cost == null || BUY.place == null ? null : Math.max(0, BUY.cost + mod);
    const ok = pay != null && pay <= cards;
    const mark = (m) => (m > 0 ? `<b class="is-plus">+1</b>` : m < 0 ? `<b class="is-minus">−1</b>` : "");
    let info;
    if (BUY.place == null) info = `<div class="p3v-big">Którą kartę kupujesz?<small>Dotknij miejsca w puli</small></div>`;
    else if (BUY.cost == null) info = `<div class="p3v-big">Jaki koszt jest na karcie?<small>Wybierz koszt wydrukowany na karcie${mod ? ` (pole ${mod > 0 ? "+1" : "−1"} zmieni go)` : ""}</small></div>`;
    else if (!ok) info = `<div class="p3v-big is-bad">Brakuje kart<small>Koszt ${pay}, a masz ${cards} — wybierz tańszą</small></div>`;
    else info = `<div class="p3v-big">${pay ? `Odrzuć <b>${pay}</b>` : `Za darmo`}<small>${pay ? `${kartWord(pay)} z ręki` : "nic nie odrzucasz"} · na ręce zostanie ${plKart(cards - pay + 1)}</small></div>`;
    const costs = [0, 1, 2, 3, 4];
    turnShell(
      "Faza III — dobór i zakup",
      `<div class="p3v">${bar(3)}
        <div class="p3v-stage p3v-stage--buy">
          ${info}
          <div class="p3v-pool">
            <span class="p3v-pool__deck">${pile(`${CARD}common-back.webp`, 4, "talia")}</span>
            ${POOL.map(
              (f, i) =>
                `<button type="button" class="p3v-slot ${BUY.place === i ? "is-sel" : ""}" data-place="${i}"><img src="${f}" alt="Pole ${i + 1}" />${mark(POOL_MOD[i])}</button>`
            ).join("")}
          </div>
          <div class="p3v-costs" role="group" aria-label="Koszt na karcie">
            <span>Koszt na karcie</span>
            ${costs.map((c) => `<button type="button" class="p3v-cost ${BUY.cost === c ? "is-sel" : ""}" data-cost="${c}">${c}</button>`).join("")}
          </div>
          ${ok && pay ? `<div class="p3v-row p3v-row--pay">${fan(faces(sid, Math.min(pay, 5)), "p3v-fan--pay")}<span class="p3v-arrow">→</span>${pile(`${CARD}common-back.webp`, pay, `−${pay}`)}</div>` : ""}
          ${exampleNote}
        </div>${rules}</div>`
    );
    appEl.querySelectorAll("[data-place]").forEach((b) =>
      b.addEventListener("click", () => {
        BUY.place = Number(b.getAttribute("data-place"));
        render();
      })
    );
    appEl.querySelectorAll("[data-cost]").forEach((b) =>
      b.addEventListener("click", () => {
        BUY.cost = Number(b.getAttribute("data-cost"));
        render();
      })
    );
    addTurnButtons([
      {
        id: "p3-bought",
        label: ok ? `Kupiłem${pay ? ` (odrzuć ${pay})` : ""}` : "Kupiłem",
        primary: true,
        onClick: () => {
          if (!ok) return;
          p.cards = cards - pay + 1;
          BUY.place = null;
          BUY.cost = null;
          saveState();
          setTurn("III", "turn-summary");
        },
      },
      { id: "p3-nobuy", label: "Nie stać mnie na żadną", onClick: () => setTurn("III", "turn-summary") },
      { id: "p3-back", label: "Wstecz", onClick: () => setTurn("III", "phase3-draw") },
    ]);
    const main = appEl.querySelector('[data-act="p3-bought"]');
    if (main && !ok) main.disabled = true;
  }
}

// ---------- Podsumowanie tury ----------
const ATTR_LABEL = Object.fromEntries(ATTR_KEYS.map((a) => [a.id, a.label]));

export function snapshotPlayer(p) {
  return {
    gold: p.gold ?? 0,
    cards: p.cards ?? 0,
    elixirs: p.elixirs ?? 0,
    reputation: p.reputation ?? 0,
    locationId: p.locationId || null,
    attrs: { ...(p.attrs || {}) },
    quests: (p.quests || []).length,
    trails: Object.fromEntries(Object.entries(p.trails || {}).map(([k, v]) => [k, v ? 1 : 0])),
    trophies: Array.isArray(p.trophies) ? p.trophies.length : p.trophies || 0,
  };
}

const ROMAN_LV = ["", "I", "II", "III", "IV", "V"];
const ART = "./img/actions/";
const REP_TOKENS = ["wilk", "gryf", "niedzwiedz", "kot", "zmija"];

function tile(icon, label, a, b, cls = "", fmt = (n) => n) {
  const d = typeof a === "number" && typeof b === "number" ? b - a : 0;
  const delta = d ? `<small class="p3s-d ${d > 0 ? "is-up" : "is-down"}">${d > 0 ? "+" : "−"}${Math.abs(d)}</small>` : "";
  return `<li class="p3s-tile ${cls}"><span class="p3s-ico">${icon}</span><span class="p3s-txt"><span class="p3s-lab">${label}</span><span class="p3s-ch"><i>${fmt(a)}</i><em>→</em><b>${fmt(b)}</b>${delta}</span></span></li>`;
}

const img = (src) => `<img src="${src}" alt="" />`;

/** Figurka szkoły gracza na podstawce (jak na mapie i planszetce). */
function figureHtml(schoolId) {
  const col = SCHOOL_COLOR[schoolId] || "#b8923e";
  return `<svg class="p3s-fig" viewBox="-3.7 -6.9 7.4 9.7" aria-hidden="true" focusable="false">${pawnBaseSvg(col, 3)}${pawnFigureSvg(schoolId, 3)}</svg>`;
}

export function renderTurnSummary(ctx) {
  const { p, solo, state, schoolById, escapeHtml, turnShell, addTurnButtons, setTurn, nextPlayer, ICO } = ctx;
  const start = p.turnStart || snapshotPlayer(p);
  const now = snapshotPlayer(p);
  const tiles = [];
  const sid = p.schoolId;
  if (now.gold !== start.gold) tiles.push(tile(img("./img/gold/coin-gold.webp"), "Złoto", start.gold, now.gold));
  if (now.cards !== start.cards) tiles.push(tile(img(`${CARD}common-back.webp`), "Karty", start.cards, now.cards, "is-card"));
  if (now.elixirs !== start.elixirs) tiles.push(tile(img("./img/cards/elixir-back.webp"), "Eliksiry", start.elixirs, now.elixirs, "is-card"));
  if (now.reputation !== start.reputation) {
    const rep = REP_TOKENS.includes(sid) ? img(`./img/tokens/reputation/${sid}.webp`) : ICO && ICO.reputation ? ICO.reputation() : "★";
    tiles.push(tile(rep, "Reputacja", start.reputation, now.reputation));
  }
  for (const k of ["attack", "defense", "alchemy", "specialty"]) {
    if (now.attrs[k] !== (start.attrs[k] ?? now.attrs[k])) tiles.push(tile(img(`${ART}attr-${k}.webp`), ATTR_LABEL[k] || k, start.attrs[k], now.attrs[k], "is-art"));
  }
  if (now.attrs.level !== (start.attrs.level ?? now.attrs.level)) {
    tiles.push(tile(`<span class="p3s-lvl">${ROMAN_LV[now.attrs.level] || now.attrs.level}</span>`, "Poziom", start.attrs.level, now.attrs.level, "", (n) => ROMAN_LV[n] || n));
  }
  if (now.quests !== start.quests) tiles.push(tile(img(`${ART}quest-mark.webp`), "Zadania", start.quests, now.quests, "is-art"));
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  if (sum(now.trails) !== sum(start.trails || {})) tiles.push(tile(ICO && ICO.wild ? ICO.wild() : "👣", "Tropy", sum(start.trails || {}), sum(now.trails)));
  if (now.trophies !== start.trophies) tiles.push(tile(img("./img/cards/trophy-back.webp"), "Trofea", start.trophies, now.trophies, "is-card"));

  const from = start.locationId ? locById(start.locationId) : null;
  const to = now.locationId ? locById(now.locationId) : null;
  const fig = figureHtml(sid);
  const route = to && from && from.id !== to.id
    ? `<div class="p3s-route"><span class="p3s-chip">${escapeHtml(from.name)}</span><i class="p3s-line"></i>${fig}<i class="p3s-line p3s-line--s"></i><span class="p3s-chip is-end">${escapeHtml(to.name)}</span></div>`
    : to
    ? `<div class="p3s-route">${fig}<span class="p3s-chip is-end">Zostałeś: ${escapeHtml(to.name)}</span></div>`
    : "";
  const school = schoolById(sid);
  const nextIdx = (state.activeIndex + 1) % state.players;
  const nxt = state.roster[nextIdx];
  const turnNo = state.turnNumber || 1;
  const nextLabel = solo ? `Tura ${turnNo + 1}` : `Tura: ${nxt ? escapeHtml(nxt.name) : `Gracz ${nextIdx + 1}`}`;
  turnShell(
    "Podsumowanie tury",
    `<div class="p3s" data-n="${tiles.length}">
      <header class="p3s-who"><img src="${medal(sid)}" alt="" /><span class="p3s-name"><strong>${escapeHtml(p.name)}</strong><small>${school.name}${solo ? ` · tura ${turnNo}` : ""}</small></span><span class="p3s-kick">Koniec tury</span></header>
      <div class="p3s-mid">${tiles.length ? `<ul class="p3s-tiles">${tiles.join("")}</ul>` : `<p class="p3s-none">W tej turze nic się nie zmieniło.</p>`}</div>
      <footer class="p3s-foot">
        ${route}
        ${
          solo
            ? ""
            : `<div class="p3s-next">${nxt ? `<img src="${medal(nxt.schoolId)}" alt="" />` : ""}<span>Następny gracz<strong>${nxt ? escapeHtml(nxt.name) : ""}</strong></span></div>`
        }
      </footer>
    </div>`
  );
  addTurnButtons([
    { id: "next", label: nextLabel, primary: true, onClick: () => nextPlayer() },
    { id: "fix", label: "Popraw", onClick: () => setTurn("III", "turn-fix") },
    { id: "back-p3", label: "Wstecz", onClick: () => setTurn("III", "phase3-buy") },
  ]);
}
