/** Kościany poker w poradniku: rzuty, przerzuty, układy, zwycięzca, złoto (z cofnięciem) i bot. Zasady: instrukcja s. 13–15, 33, 35. */
import { dieFaceSvgHtml } from "../die-faces.js";
import { moreHtml, tileEsc } from "../tiles.js";
import { evaluateHand, duelWinner, compareHands, rollDice, rerollDice, botChooseReroll, SOLO_REWARD, HANDS, handDetail, explainDuel, pipSum, ladderStep } from "../dice-poker.js";
import { SOLO_POKER_TABLE } from "../content.js";
import { locById } from "../board.js";

let ctx = {};
export function registerPokerContext(c) {
  ctx = c;
}

/** Sesja pokera trzymana w pamięci (nie w zapisie) — po odświeżeniu strony zaczynamy od wyboru rywala. */
let S = null;
/** Wynik serii w treningu — zostaje między rundami, dopóki gracz go nie wyzeruje. */
let series = { you: 0, bot: 0, rounds: 0, best: null };
let timer = 0;

const NO_MASK = () => [false, false, false, false, false];
const esc = (s) => tileEsc(s);
/** 1 złoto, 2–4 złota, 0 i 5+ złotych. */
const zlotych = (n) => `${n} ${n === 1 ? "złoto" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "złota" : "złotych"}`;

/** Pełnoekranowy stół (jak ekran w grze) — osobny element na <body>, nad zwykłym widokiem tury. */
let root = null;
function overlay(inner) {
  if (!root || !root.isConnected) {
    root = document.createElement("div");
    root.id = "pk-root";
    document.body.appendChild(root);
  }
  root.innerHTML = `<div class="pk-overlay" role="dialog" aria-label="Kościany poker"><button type="button" class="pk-close" id="pk-close" aria-label="Wróć do tury">✕</button>${inner}</div>`;
  document.body.classList.add("pk-open");
  root.querySelector("#pk-close").addEventListener("click", () => leave());
  return root;
}
export function closePokerOverlay() {
  clearTimeout(timer);
  root?.remove();
  root = null;
  document.body.classList.remove("pk-open");
}

// ---- Kto i z kim może grać ----
export function pokerOptions() {
  const { state, activePlayer, isSolo } = ctx;
  const p = activePlayer();
  const log = state.pokerLog || [];
  const loc = p?.locationId ? locById(p.locationId) : null;
  const gold = p?.gold || 0;
  const opts = [];
  if (isSolo()) {
    if (loc?.actionKey === "dicePoker") {
      const used = log.includes("solo");
      opts.push({ mode: "solo", title: "Poker z miejscowymi", cap: used ? "Już dziś grałeś" : gold < 1 ? "Brak złota (potrzeba 1)" : "Wpłacasz 1, nagroda z tabeli", disabled: used || gold < 1 });
    }
  } else {
    if (loc?.actionKey === "dicePoker") {
      const used = log.includes("locals:" + loc.id);
      opts.push({ mode: "locals", title: "Miejscowi", cap: used ? "Już dziś grałeś" : gold < 1 ? "Brak złota (potrzeba 1)" : "Wpłacasz 1, bank dokłada 2", disabled: used || gold < 1 });
    }
    state.roster.forEach((r, i) => {
      if (!r || r === p || !p?.locationId || r.locationId !== p.locationId) return;
      const used = log.includes("w:" + i);
      const poor = gold < 1 || (r.gold || 0) < 1;
      opts.push({ mode: "witcher", opp: i, title: r.name, cap: used ? "Już dziś grałeś" : poor ? "Ktoś nie ma złota" : "Każdy 1 + 1 z banku", disabled: used || poor });
    });
  }
  opts.push({ mode: "practice", title: "Trening z botem", cap: "Bez złota, do wyćwiczenia", disabled: false });
  return opts;
}

function logKey() {
  const loc = ctx.activePlayer()?.locationId;
  if (S.mode === "solo") return "solo";
  if (S.mode === "locals") return "locals:" + loc;
  if (S.mode === "witcher") return "w:" + S.opp;
  return null;
}

// ---- Sesja ----
function startSession(mode, opp) {
  clearTimeout(timer);
  S = { player: ctx.state.activeIndex, mode, opp: opp ?? null, stage: "ready", a: null, b: null, mask: NO_MASK(), fresh: NO_MASK(), token: Math.random(), result: null };
}

function oppIsBot() {
  return S.mode === "locals" || S.mode === "practice";
}
function oppName() {
  const { state } = ctx;
  if (S.mode === "locals") return "Miejscowi";
  if (S.mode === "practice") return "Bot";
  return state.roster[S.opp]?.name || "Rywal";
}

function doRoll() {
  S.a = rollDice();
  S.fresh = [true, true, true, true, true];
  S.freshWho = "both";
  if (S.mode === "solo") {
    S.stage = "active";
  } else {
    S.b = rollDice();
    S.stage = "opp";
  }
  S.mask = NO_MASK();
  next();
}

function finishReroll(side) {
  const mask = S.mask;
  if (side === "a") S.a = rerollDice(S.a, mask);
  else S.b = rerollDice(S.b, mask);
  S.fresh = [...mask];
  S.freshWho = side;
  S.mask = NO_MASK();
  if (side === "b") S.stage = "active";
  else finish();
  next();
}

function finish() {
  const { state } = ctx;
  S.stage = "result";
  const ha = evaluateHand(S.a);
  const res = { ha, hb: S.b ? evaluateHand(S.b) : null, changes: [], applied: false };
  const aIdx = state.activeIndex;
  if (S.mode === "solo") {
    res.reward = SOLO_REWARD[ha.id];
    res.changes.push({ idx: aIdx, delta: res.reward - 1 });
  } else {
    res.winner = duelWinner(S.a, S.b); // "active" | "inactive"
    res.tie = compareHands(ha, res.hb) === 0;
    if (S.mode === "witcher") {
      const w = res.winner === "active" ? aIdx : S.opp;
      const l = res.winner === "active" ? S.opp : aIdx;
      res.changes.push({ idx: w, delta: 2 }, { idx: l, delta: -1 });
    } else if (S.mode === "locals") {
      res.changes.push({ idx: aIdx, delta: res.winner === "active" ? 2 : -1 });
    }
  }
  S.result = res;
  if (S.mode === "practice") {
    series.rounds++;
    if (res.winner === "active") series.you++;
    else series.bot++;
    if (!series.best || compareHands(ha, series.best) > 0) series.best = ha;
  }
  if (S.mode === "witcher") {
    const me = ctx.activePlayer();
    if (me) me.pokerWithTurn = [...new Set([...(me.pokerWithTurn || []), S.opp])];
  }
  applyLedger(true);
  const k = logKey();
  if (k) {
    state.pokerLog = state.pokerLog || [];
    if (!state.pokerLog.includes(k)) state.pokerLog.push(k);
  }
}

function applyLedger(on) {
  const { state, saveState } = ctx;
  const r = S.result;
  if (!r || r.applied === on) return;
  for (const c of r.changes) {
    const rp = state.roster[c.idx];
    if (!rp) continue;
    rp.gold = Math.max(0, (rp.gold || 0) + (on ? c.delta : -c.delta));
  }
  r.applied = on;
  saveState();
}

function next() {
  ctx.render();
}

// ---- Widok ----
function diceRow(dice, { who, pick, show } = {}) {
  return `<div class="pk-dice">${dice
    .map(
      (d, i) => `<button type="button" class="pk-die ${S.fresh[i] && (S.freshWho === "both" || S.freshWho === who) ? "is-new" : ""} ${(pick || show) && S.mask[i] ? "is-picked" : ""}" data-die="${i}" ${pick ? "" : "disabled"} aria-label="Kość ${d}${pick && S.mask[i] ? ", do przerzutu" : ""}" style="--i:${i}">${dieFaceSvgHtml(d)}${(pick || show) && S.mask[i] ? '<span class="pk-die-tag">↻</span>' : ""}</button>`
    )
    .join("")}</div>`;
}

function handBadge(h, dice) {
  const detail = handDetail(h);
  const step = ladderStep(h);
  const bars = Array.from({ length: 8 }, (_, i) => `<i class="${i < step ? "on" : ""}"></i>`).join("");
  return `<span class="pk-hand pk-hand--${h.id}" title="Układ ${step} z 8. Suma oczek (${pipSum(dice)}) jest tylko ciekawostką — o wygranej decyduje układ.">
    <span class="pk-hand-top"><b>${h.name}</b>${detail ? `<span class="pk-hand-detail">${detail}</span>` : ""}</span>
    <span class="pk-ladder" aria-label="Układ ${step} z 8">${bars}</span>
    <small class="pk-sum">suma oczek ${pipSum(dice)}</small></span>`;
}

function seatHtml({ name, dice, pick, show, who, badge, hand, win, lose }) {
  const h = dice ? evaluateHand(dice) : null;
  return `<div class="pk-seat ${pick ? "is-turn" : ""} ${win ? "is-win" : ""} ${lose ? "is-lose" : ""}">
    <div class="pk-who"><strong>${esc(name)}</strong>${badge ? `<span class="pk-badge">${badge}</span>` : ""}
      ${dice && hand !== false ? handBadge(h, dice) : ""}
      ${win ? '<span class="pk-crown" aria-label="Zwycięzca">♛</span>' : ""}</div>
    ${dice ? diceRow(dice, { who, pick, show }) : `<div class="pk-dice pk-dice--empty">${"<span class=\"pk-die-ghost\"></span>".repeat(5)}</div>`}
  </div>`;
}

function potHtml() {
  const bank = S.mode === "locals" ? 2 : S.mode === "witcher" ? 1 : 0;
  const you = S.mode === "solo" ? 1 : 1;
  const coin = (k, n, lab) => `<span class="pk-coins" title="${lab}">${Array.from({ length: n }, (_, i) => `<img src="./img/gold/coin-${k}.webp" alt="" style="--i:${i}">`).join("")}</span>`;
  if (S.mode === "practice") {
    const best = series.best ? `${series.best.name} ${handDetail(series.best)}`.trim() : "—";
    return `<div class="pk-pot pk-series"><span class="pk-pot-n">Trening · bez złota</span>
      <span class="pk-score" aria-label="Wynik serii"><b>Ty ${series.you}</b> : <b>${series.bot} Bot</b></span>
      <small>rund: ${series.rounds} · Twój najlepszy układ: ${best}</small></div>`;
  }
  if (S.mode === "solo") return `<div class="pk-pot">${coin("gold", 1, "Twoje 1 złoto")}<small>wpłata 1 · nagroda z tabeli</small></div>`;
  const opp = S.mode === "witcher" ? 1 : 0;
  return `<div class="pk-pot">${coin("gold", you + opp, "wpłaty graczy")}${coin("silver", bank, "bank dokłada")}<span class="pk-pot-n">pula 3</span><small>wygrany bierze wszystko</small></div>`;
}

function resultHtml() {
  const { state, escapeHtml } = ctx;
  const r = S.result;
  const me = state.roster[state.activeIndex];
  const goldNote = r.changes
    .map((c) => `${escapeHtml(state.roster[c.idx]?.name || "")} ${c.delta > 0 ? `dostaje ${zlotych(c.delta)}` : `traci ${zlotych(-c.delta)}`}`)
    .join(" · ");
  let banner;
  if (S.mode === "solo") {
    banner = `<strong>${r.ha.name}</strong> — nagroda z banku: <strong>${zlotych(r.reward)}</strong> (wpłacone 1 złoto już odjęte)`;
  } else {
    const winName = r.winner === "active" ? me.name : oppName();
    banner = `${S.mode === "locals" && r.winner === "inactive" ? "Wygrywają" : "Wygrywa"} <strong>${escapeHtml(winName)}</strong>${r.tie ? " — pełny remis, wygrywa aktywny gracz" : ""}`;
    if (S.mode === "locals" && r.winner !== "active") banner += " · pula wraca do banku";
  }
  const why = S.mode === "solo"
    ? `Układ „${r.ha.name}” daje ${zlotych(r.reward)} z banku.`
    : explainDuel(S.a, S.b);
  return `<div class="pk-result ${S.mode !== "solo" && r.winner === "inactive" ? "is-lost" : "is-won"}">
    <p class="pk-banner">${banner}</p>
    <p class="pk-why">${why}</p>
    ${r.changes.length ? `<p class="pk-gold">${r.applied ? `${goldNote}` : "Cofnięto — złoto bez zmian"}</p>` : ""}
  </div>`;
}

export function renderPoker() {
  const { state, activePlayer, escapeHtml, isSolo } = ctx;
  const p = activePlayer();
  if (S && S.player !== state.activeIndex) S = null;

  if (!S) {
    const opts = pokerOptions();
    overlay(
      `<h2 class="pk-title">Kościany poker</h2><p class="pk-sub">Z kim grasz? Kości rzuca poradnik, układy liczy sam.</p> 
       <div class="tile-grid pk-pick">${opts
         .map(
           (o, i) => `<button type="button" class="choice tile ${o.disabled ? "choice-disabled" : ""}" data-pk-pick="${i}" ${o.disabled ? "disabled" : ""}>
             <span class="tile-art tile-art--icon pk-pick-art">${dieFaceSvgHtml([6, 4, 5, 3][i % 4])}${dieFaceSvgHtml([2, 5, 1, 6][i % 4])}</span>
             <strong class="tile-title">${escapeHtml(o.title)}</strong><span class="tile-cap">${o.cap}</span></button>`
         )
         .join("")}</div>
       <div class="pk-rules">${moreHtml("Zasady pokera", rulesHtml(isSolo()))}</div>`
    );
    root.querySelectorAll("[data-pk-pick]").forEach((b) =>
      b.addEventListener("click", () => {
        const o = opts[Number(b.getAttribute("data-pk-pick"))];
        startSession(o.mode, o.opp);
        ctx.render();
      })
    );
    return;
  }

  const solo = S.mode === "solo";
  const st = S.stage;
  const oppTurn = st === "opp";
  const meTurn = st === "active";
  const res = S.result;
  const hint = {
    ready: solo ? "Wpłać 1 złoto i rzuć 5 kośćmi." : "Każdy wpłaca złoto, bank dokłada. Oboje rzucacie naraz.",
    opp: oppIsBot() ? `${oppName()} wybierają kości do przerzutu…` : `${oppName()}: dotknij kości do przerzutu (raz), potem „Przerzuć”.`,
    active: solo ? "Dotknij kości do przerzutu (raz) albo zostaw." : `${p.name}: dotknij kości do przerzutu (raz) albo zostaw.`,
    "opp-show": `${oppName()} przerzucają zaznaczone kości…`,
    result: "",
  }[st];

  const picked = S.mask.filter(Boolean).length;
  let actions = "";
  if (st === "ready") actions = `<button type="button" class="btn btn-primary pk-go" id="pk-roll">Rzuć kośćmi</button>`;
  else if ((oppTurn && !oppIsBot()) || meTurn)
    actions = `<button type="button" class="btn btn-primary pk-go" id="pk-reroll" ${picked ? "" : "disabled"}>Przerzuć ${picked ? picked : ""}</button>
      <button type="button" class="btn btn-secondary" id="pk-keep">Zostaw</button>`;
  else if (st === "result")
    actions = `${res.changes.length ? `<button type="button" class="btn btn-secondary" id="pk-undo">${res.applied ? "Cofnij złoto" : "Dopisz złoto"}</button>` : ""}
      ${S.mode === "practice" ? `<button type="button" class="btn btn-secondary" id="pk-again">Jeszcze raz</button><button type="button" class="btn btn-secondary" id="pk-reset">Wyzeruj wynik</button>` : ""}
      <button type="button" class="btn btn-primary pk-go" id="pk-done">Wróć do tury</button>`;

  const topSeat = solo
    ? ""
    : seatHtml({
        name: oppName(),
        dice: S.b,
        pick: oppTurn && !oppIsBot(),
        show: st === "opp-show",
        who: "b",
        badge: S.mode === "practice" ? "" : oppIsBot() ? "bot" : "rywal",
        win: res && res.winner === "inactive",
        lose: res && res.winner === "active",
      });
  const meSeat = seatHtml({
    name: p.name,
    dice: S.a,
    pick: meTurn,
    who: "a",
    badge: solo ? "" : "aktywny",
    win: res && (solo || res.winner === "active"),
    lose: res && !solo && res.winner === "inactive",
  });

  overlay(
    `<div class="pk pk--${S.mode} pk--${st}">
      <div class="pk-side">${potHtml()}<p class="pk-hint">${hint}</p><div class="pk-rules">${moreHtml("Zasady i układy", rulesHtml(isSolo()))}</div></div>
      <div class="pk-table">${topSeat}${meSeat}</div>
      ${res ? resultHtml() : ""}
      <div class="pk-actions">${actions}</div>
    </div>`
  );

  S.fresh = NO_MASK();
  const $ = (s) => root.querySelector(s);
  const pickSide = oppTurn && !oppIsBot() ? "b" : meTurn ? "a" : null;
  if (pickSide) {
    root.querySelectorAll(".pk-die:not([disabled])").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-die"));
        S.mask[i] = !S.mask[i];
        ctx.render();
      })
    );
  }
  $("#pk-roll")?.addEventListener("click", () => doRoll());
  $("#pk-reroll")?.addEventListener("click", () => finishReroll(pickSide));
  $("#pk-keep")?.addEventListener("click", () => { S.mask = NO_MASK(); finishReroll(pickSide); });
  $("#pk-undo")?.addEventListener("click", () => { applyLedger(!S.result.applied); ctx.render(); });
  $("#pk-again")?.addEventListener("click", () => { startSession("practice"); ctx.render(); });
  $("#pk-reset")?.addEventListener("click", () => { series = { you: 0, bot: 0, rounds: 0, best: null }; ctx.render(); });
  $("#pk-done")?.addEventListener("click", () => leave());

  // Bot (miejscowi / trening) widzi tylko swoje kości i decyduje po chwili.
  if (oppTurn && oppIsBot()) {
    const tok = S.token;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!S || S.token !== tok || S.stage !== "opp") return;
      S.mask = botChooseReroll(S.b);
      S.stage = "opp-show";
      ctx.render();
    }, 900);
  }
  if (st === "opp-show") {
    const tok = S.token;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!S || S.token !== tok) return;
      finishReroll("b");
    }, 900);
  }
}

function leave() {
  closePokerOverlay();
  S = null;
  const { state, setTurn } = ctx;
  setTurn("I", "after-move");
}

export function pokerSessionActive() {
  return !!S;
}

function rulesHtml(solo) {
  return `<ul class="checklist">
    <li>Poker to <strong>opcjonalna akcja fazy I</strong>, raz na turę z każdym wiedźminem; potrzebujecie po min. 1 złocie.</li>
    <li><strong>Z wiedźminem:</strong> każdy wpłaca 1 złoto, bank dokłada 1 (pula 3). <strong>Z miejscowymi</strong> (Novigrad, Loc Ichaer): wpłacasz 1, bank dokłada 2; wygrana = 3 złota, przegrana = pula wraca do banku.</li>
    <li>Oboje rzucacie 5 kośćmi naraz. Potem <strong>nieaktywny</strong> raz przerzuca wybrane kości, potem <strong>aktywny</strong> (nowe wartości są wiążące).</li>
    <li>Układy od najniższego: ${HANDS.slice(1).map((h) => h.name).join(" → ")}. Mały strit = 1–5, duży = 2–6.</li>
    <li>Ten sam układ: wygrywa wyższa wartość (para piątek &gt; para trójek), potem kolejne kości. Full: najpierw trójka, potem para. Pełny remis: wygrywa <strong>aktywny</strong> gracz.</li>
    <li>Po pokerze z kimś nie walczysz z nim w fazie II tej tury.</li>
    <li class="note">Założenia spoza instrukcji: pozostałe kości porównujemy od najwyższej, dwie pary — najpierw wyższa para; bez układu — kości od najwyższej. Miejscowych prowadzi bot (instrukcja każe rzucać za nich graczowi po prawej).</li>
    ${solo ? `<li class="note">Solo: wpłacona 1 złoto jest tracona (to nasza interpretacja — instrukcja podaje tylko nagrodę z banku).</li>` : ""}
  </ul>
  ${solo ? SOLO_POKER_TABLE : ""}`;
}
