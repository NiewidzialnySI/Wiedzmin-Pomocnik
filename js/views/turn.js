/** Widoki wydzielone z app.js. Zależności przez registerViewContext(). */
import { phase1AfterMove, phase2Choices, fightBranchHtml, fightMonster, FIGHT_WITCHER, meditate, phase3, LOCATION_ACTIONS } from "../content.js";
import { noteReputationClaim, mapSvgHtml, bindMapLocPopup, phase3DrawHint, locById, neighborsOf, placeAtSchool, monsterAt, monsterEncounterHtml, monsterSpawnSlotHtml, monsterFightOutcomePlan, spareLevelOneCount, normalizeMonsterLevel, cycleMonsterTerrain, setMonsterTerrainByNumber, setMonsterTerrainLevel } from "../board.js";
import { moveCostChooserHtml, locationActionGuideHtml, destinationPreviewHtml, mapLocPopupHtml } from "../guide.js";
import { exploreDeckChooserHtml, exploreResolveHtml, resourceAdjustHtml, questArrivalHtml, turnSummaryHtml } from "../quests.js";
import { ICO, actionIconHtml } from "../icons.js";
import { pl, fightGuideHtml, fightUseHtml, bindFightUse, monsterResultHtml, witcherResultHtml, bindSteps } from "./fight-ui.js";
import { renderPhase3, renderTurnSummary } from "./phase3.js";
import { renderPoker, registerPokerContext, pokerOptions, closePokerOverlay } from "./poker.js";
import { dieFaceSvgHtml } from "../die-faces.js";
import { tileGridHtml, tileHtml, moreHtml, startTileAnims } from "../tiles.js";
import { schoolFigureSrc, schoolFigureAnimSrc, SCHOOL_FIGURE_ANIMS_FX } from "../pawn-base.js";
import { playerBoardHtml, bindPlayerBoard, PB_MODES, snapshotAttrs } from "../player-board.js";
import { MOVE_HELP } from "../content.js";
import { GOLD_VS_WITCHER_BY_REP, fatigueForReputation, LOCATIONS, TERRAIN } from "../map-data.js";
import { ensureQuests, newQuestId } from "../quests.js";
import { monstersForTrails, ensureCombatTrack, meditationStatus, trailsHtml, attrsAdjustHtml, hasTrailForMonster, fieldChangeModalHtml, trainDone, markTrain, unmarkTrain, ATTR_KEYS } from "../player-state.js";


// ---- Nagrody za walkę: jednorazowo dopisane w trackerze, z możliwością cofnięcia ----
function buildLedger({ goldIdx, gold, repIdx, trophyIdx, trophySchool }) {
  const ledger = { applied: false };
  if (goldIdx != null && gold) ledger.gold = { idx: goldIdx, amount: gold };
  if (repIdx != null) {
    const rp = state.roster[repIdx];
    if (rp && (rp.reputation || 0) < 4) {
      const before = rp.reputation || 0;
      ledger.rep = { idx: repIdx, before, after: before + 1, claimBefore: state.board?.repClaim?.[before + 1] ?? null };
    }
  }
  if (trophyIdx != null && trophySchool) ledger.trophy = { idx: trophyIdx, school: trophySchool };
  return ledger;
}

function ledgerApply(l) {
  if (!l || l.applied) return;
  if (l.gold) state.roster[l.gold.idx].gold = (state.roster[l.gold.idx].gold || 0) + l.gold.amount;
  if (l.rep) {
    const rp = state.roster[l.rep.idx];
    rp.reputation = l.rep.after;
    noteReputationClaim(state.board, rp.schoolId, l.rep.after);
  }
  if (l.trophy) {
    const tp = state.roster[l.trophy.idx];
    if (!tp.schoolTrophies.includes(l.trophy.school)) tp.schoolTrophies.push(l.trophy.school);
  }
  l.applied = true;
}

function ledgerUndo(l) {
  if (!l || !l.applied) return;
  if (l.gold) {
    const gp = state.roster[l.gold.idx];
    gp.gold = Math.max(0, (gp.gold || 0) - l.gold.amount);
  }
  if (l.rep) {
    const rp = state.roster[l.rep.idx];
    rp.reputation = l.rep.before;
    if (state.board?.repClaim) state.board.repClaim[l.rep.after] = l.rep.claimBefore;
  }
  if (l.trophy) {
    const tp = state.roster[l.trophy.idx];
    tp.schoolTrophies = tp.schoolTrophies.filter((x) => x !== l.trophy.school);
  }
  l.applied = false;
}

function bindLedger(ledger) {
  appEl.querySelector("#ledger-toggle")?.addEventListener("click", () => {
    if (ledger.applied) ledgerUndo(ledger);
    else ledgerApply(ledger);
    saveState();
    render();
  });
}

// Obrazki kart akcji: prawdziwe skany (wspólna pula, talia szkoły, rewers wspólnej talii).
const CARD = "./img/cards/action/";
const POOL_FACES = ["koszt-0-1", "koszt-0-2", "koszt-1-1", "koszt-2-1", "koszt-2-2", "koszt-0-3"].map((n) => `${CARD}by-cost/${n}.webp`);
const SCHOOL_FACES = { niedzwiedz: [1, 2, 3, 4, 5, 6, 7].map((n) => `${CARD}niedzwiedz/card-0${n}.webp`) };
const SCHOOL_BACKS = { niedzwiedz: `${CARD}niedzwiedz-back.webp` };
function handFaces(sid, n) {
  const src = SCHOOL_FACES[sid] || POOL_FACES;
  return Array.from({ length: n }, (_, i) => src[i % src.length]);
}
function fanHtml(faces, { lift = -1 } = {}) {
  const n = faces.length;
  return `<span class="p3-fan">${faces
    .map((f, i) => `<img class="${i === lift ? "is-lifted" : ""}" style="--i:${i};--n:${n}" src="${f}" alt="" />`)
    .join("")}</span>`;
}
function deckHtml(back, layers = 5) {
  return `<span class="p3-deck">${Array.from({ length: layers }, (_, i) => `<img style="--i:${i}" src="${back}" alt="" />`).join("")}</span>`;
}
function p3SceneDiscard(sid) {
  return `${fanHtml(handFaces(sid, 5))}<span class="p3-arrow">→</span><span class="p3-pile">${handFaces(sid, 3)
    .map((f, i) => `<img style="--i:${i}" src="${f}" alt="" />`)
    .join("")}</span>`;
}
function p3SceneDraw(sid) {
  const back = SCHOOL_BACKS[sid] || `${CARD}common-back.webp`;
  return `${deckHtml(back)}<span class="p3-arrow">→</span>${fanHtml(handFaces(sid, 3), { lift: 2 })}`;
}
function p3SceneBuy() {
  const costs = ["+1", "+1", "", "", "", "−1"];
  return `${deckHtml(`${CARD}common-back.webp`, 4)}<span class="p3-pool">${POOL_FACES.map(
    (f, i) => `<span class="p3-pool__c"><img src="${f}" alt="" /><b class="${costs[i] === "−1" ? "is-minus" : costs[i] ? "is-plus" : ""}">${costs[i]}</b></span>`
  ).join("")}</span>`;
}

// Zależności z app.js (ustawiane raz przez registerViewContext).
let activePlayer, addTurnButtons, appEl, bindAttrAdjust, bindChoices, bindFieldChangeModal, bindMoveCostTurn, bindQuestForms, bindResourceAdjust, bindTrailForms, escapeHtml, fightOptionsFor, go, isSolo, nextPlayer, render, resourcesTable, saveState, schoolById, setTurn, state, turnShell;
export function registerViewContext(ctx) {
  registerPokerContext(ctx);
  ({ activePlayer, addTurnButtons, appEl, bindAttrAdjust, bindChoices, bindFieldChangeModal, bindMoveCostTurn, bindQuestForms, bindResourceAdjust, bindTrailForms, escapeHtml, fightOptionsFor, go, isSolo, nextPlayer, render, resourcesTable, saveState, schoolById, setTurn, state, turnShell } = ctx);
}

function stayIcon() {
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 54L32 10l26 44z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M32 54V36l-9 18M32 36l9 18" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
}

function backIcon() {
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M40 10L16 24l24 14zM12 10v28" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`;
}

function skipIcon() {
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 10l16 14L8 38zM26 10l16 14-16 14z" fill="currentColor"/></svg>`;
}

const ORD = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/** Kto steruje potworem w danej jego turze: pierwszy gracz po prawej, potem kolejni przeciwnie do ruchu wskazówek. */
function monsterController(p, k) {
  const n = state.roster.length;
  const me = state.roster.indexOf(p);
  if (n < 2) return null;
  const idx = (((me - 1 - (k % (n - 1))) % n) + n) % n;
  return state.roster[idx]?.name || null;
}

function fightRoundHtml(p, { hasTrail, solo }) {
  const fr = (p.fightRound = p.fightRound || { n: 1, side: hasTrail ? "you" : "monster", mt: 0, pick: null });
  const you = fr.side === "you";
  const atk = p.attrs?.attack || 1;
  const steps = you
    ? [
        "Opcjonalnie: wypij eliksir (łącznie ≤ alchemia) lub użyj zdolności",
        "Zagraj kombinację kart z ręki (min. 1, jeśli masz karty)",
        "Policz miecze: potwór zrzuca tyle kart z talii walki",
        `Dobierz ${pl(atk, "kartę", "karty", "kart")} (Twój atak) z talii wytrzymałości`,
      ]
    : solo
      ? ["Rzuć kością: 1–3 szarża, 4–6 ugryzienie", "Odkryj 1 kartę z talii walki potwora", `Obrażenia: najpierw tarcza (${p.shield ?? p.attrs?.defense ?? 1}), potem karty z Twojej talii`]
      : [`Wybiera: ${monsterController(p, fr.mt) || "gracz po prawej"} (szarża albo ugryzienie)`, "Odkryj 1 kartę z talii walki potwora i rozpatrz wybrany atak", `Obrażenia: najpierw tarcza (${p.shield ?? p.attrs?.defense ?? 1}), potem karty z Twojej talii`];
  const choice = !you
    ? `<div class="fr-choice"><button type="button" class="fr-pick${fr.pick === "charge" ? " on" : ""}" data-fr-pick="charge">Szarża</button><button type="button" class="fr-pick${fr.pick === "bite" ? " on" : ""}" data-fr-pick="bite">Ugryzienie</button></div>`
    : "";
  return `
    <div class="fr ${you ? "fr--you" : "fr--mon"}" role="status">
      <div class="fr-head"><span class="fr-round">Runda ${fr.n}</span><strong class="fr-turn">${you ? "TWOJA TURA" : "TURA POTWORA"}</strong>${!you && !solo ? `<span class="fr-ctl">wybiera: ${escapeHtml(monsterController(p, fr.mt) || "—")}</span>` : ""}<button type="button" class="btn btn-primary fr-next" data-fr-next>${you ? "Koniec mojej tury → potwór" : "Koniec tury potwora → ja"}</button></div>
      ${choice}
      <ol class="fr-steps">${steps.map((t) => `<li>${t}</li>`).join("")}</ol>
    </div>`;
}

export function renderTurn() {
  const { screen } = state.turn;
  if (screen !== "poker") closePokerOverlay();
  const solo = isSolo();
  const p = activePlayer();

  if (screen === "hub") {
    const picker = solo
      ? ""
      : `<h3>Aktywny gracz</h3>
         <div class="choice-grid">
           ${state.roster
             .map(
               (r, i) => `
             <button class="choice tile ${i === state.activeIndex ? "active" : ""}" data-active="${i}">
               <strong class="tile-title">${escapeHtml(r.name)}</strong>
               <span class="tile-cap">${schoolById(r.schoolId).name}${i === 0 ? " · pierwszy" : ""}</span>
             </button>`
             )
             .join("")}
         </div>`;

    turnShell(
      solo ? `Twoja tura · nr ${state.turnNumber || 1}` : `Tura: ${escapeHtml(p.name)}`,
      `
        ${picker}
        <ol class="p3-steps p3-steps--phases">
          <li class="p3-step"><span class="tile-num">I</span><span class="tile-art tile-art--icon">${ICO.move()}</span><strong>Ruch i akcje</strong></li>
          <li class="p3-step"><span class="tile-num">II</span><span class="tile-art p2-fan"><img class="p2-fan__c p2-fan__c--l" src="./img/cards/monster-back.webp" alt="" data-card-hint="Walka: karta potwora — walczysz z potworem na swoim polu albo z innym wiedźminem." /><img class="p2-fan__c p2-fan__c--m" src="./img/explore/wilds.webp" alt="" data-card-hint="Eksploracja: dobierasz kartę z talii miasta lub dziczy." /><img class="p2-fan__c p2-fan__c--r" src="./img/cards/trophy-back.webp" alt="" data-card-hint="Medytacja: gdy atrybut dojdzie do V, bierzesz trofeum." /></span><strong>Walka, eksploracja <em>albo</em> medytacja</strong><span class="tile-cap">Wybierasz jedno</span></li>
          <li class="p3-step"><span class="tile-num">III</span><span class="tile-art p3-scene">${fanHtml(handFaces(p.schoolId, 3))}</span><strong>Dobierz i kup kartę</strong></li>
        </ol>
      `
    );

    if (!solo) {
      appEl.querySelectorAll("[data-active]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeIndex = Number(btn.dataset.active);
          saveState();
          render();
        });
      });
    }

    addTurnButtons([
      {
        id: "go-i",
        label: `Zaczynam fazę I (${escapeHtml(p.name)})`,
        primary: true,
        onClick: () => {
          p.nowDoing = "faza1";
          saveState();
          setTurn("I", "phase1-start");
        },
      },
      {
        id: "to-board",
        label: "Stół — mapa / reputacja / karty",
        onClick: () => go("board"),
      },
    ]);
    return;
  }

  if (screen === "poker") {
    renderPoker();
    return;
  }

  if (screen === "phase1-start") {
    turnShell(
      "Faza I — ruch",
      `
        ${tileGridHtml([
          { goto: "move", title: "Ruszam się", cap: "Wybierz sąsiednie pole", img: schoolFigureSrc(p.schoolId), anim: schoolFigureAnimSrc(p.schoolId), hero: true, fx: SCHOOL_FIGURE_ANIMS_FX.includes(p.schoolId) },
          { goto: "phase2", title: "Zostaję", cap: "Bez ruchu, idę do fazy II", icon: stayIcon() },
        ])}
        ${moreHtml("Jak się ruszyć i zasady", `<p>Ruch jest obowiązkowy albo od razu faza II. Nie zaczynasz akcją na polu, na którym już stoisz. Do fazy II możesz przejść w każdej chwili; bez kart na ręce musisz.</p>${MOVE_HELP}`)}
      `
    );
    bindChoices();
    startTileAnims(appEl);
    return;
  }

  if (screen === "move-pick") {
    if (!p.locationId) {
      placeAtSchool(p, { force: true });
      p._prevSchoolId = p.schoolId;
    }
    const fromId = p.locationId;
    state.board.highlightFrom = fromId;
    if (!state.turn.moveTo) state.board.selectedLoc = fromId;
    const destOk =
      state.turn.moveTo && neighborsOf(fromId).includes(state.turn.moveTo);
    if (destOk) state.board.selectedLoc = state.turn.moveTo;
    const popupInner = destOk
      ? mapLocPopupHtml(state.turn.moveTo, {
          player: p,
          roster: state.roster,
          monsters: state.board.monsters,
        })
      : null;
    turnShell(
      "Faza I — ruch na mapie",
      `
        <div class="th-split th-split--map">
          <div class="th-split__main">
            ${mapSvgHtml(state.board, state.roster, {
              schoolById,
              highlightFromId: fromId,
              popupHtml: popupInner,
              mapOnly: true,
              activeIdx: state.roster.indexOf(p),
            })}
          </div>
          <aside class="th-split__side">
            <p class="th-hint">Kliknij <strong>podświetlone pole</strong> na mapie.</p>
            <div id="th-loc-card" class="th-loc-card">${popupInner || ""}</div>
            <div id="move-pick-footer">
              ${
                destOk
                  ? `<button type="button" class="btn btn-primary th-go" id="confirm-dest">Idę tutaj</button>`
                  : `<p class="th-chosen th-chosen--none">Nie wybrano pola</p>`
              }
            </div>
          </aside>
        </div>
      `
    );
    if (destOk) bindMapLocPopup(appEl);

    const updateMovePickSelection = (toId) => {
      if (!neighborsOf(fromId).includes(toId)) return;
      state.board.selectedLoc = toId;
      state.turn = {
        ...(state.turn || {}),
        phase: "I",
        screen: "move-pick",
        moveTo: toId,
        moveCost: null,
        exploreDeck: state.turn?.exploreDeck || null,
      };
      saveState();

      appEl.querySelectorAll(".map-node").forEach((g) => {
        g.classList.toggle("map-node-selected", g.getAttribute("data-loc") === toId);
      });

      const stage = appEl.querySelector(".map-stage");
      if (stage) {
        stage.classList.add("map-stage--has-popup");
        let popup = stage.querySelector("#map-loc-popup");
        if (!popup) {
          popup = document.createElement("div");
          popup.id = "map-loc-popup";
          popup.className = "map-loc-popup";
          popup.setAttribute("role", "dialog");
          popup.setAttribute("aria-live", "polite");
          stage.appendChild(popup);
        }
        popup.classList.remove("map-loc-popup--gone");
        popup.innerHTML = mapLocPopupHtml(toId, {
          player: p,
          roster: state.roster,
          monsters: state.board.monsters,
        });
        const locCard = appEl.querySelector("#th-loc-card");
        if (locCard) locCard.innerHTML = popup.innerHTML;
        bindMapLocPopup(appEl);
      }

      const footer = appEl.querySelector("#move-pick-footer");
      if (footer) {
        footer.innerHTML = `
          <button type="button" class="btn btn-primary th-go" id="confirm-dest">Idę tutaj</button>`;
        footer.querySelector("#confirm-dest")?.addEventListener("click", () => {
          if (!state.turn.moveTo) return;
          setTurn("I", "move-cost", { moveTo: state.turn.moveTo, moveCost: null });
        });
      }
    };

    appEl.querySelectorAll(".map-node-reach").forEach((g) => {
      g.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const toId = g.getAttribute("data-loc");
        if (toId) updateMovePickSelection(toId);
      });
    });
    appEl.querySelector("#confirm-dest")?.addEventListener("click", () => {
      if (!state.turn.moveTo) return;
      setTurn("I", "move-cost", { moveTo: state.turn.moveTo, moveCost: null });
    });
    addTurnButtons([
      {
        id: "back",
        label: "Wróć",
        onClick: () => {
          state.board.highlightFrom = null;
          setTurn("I", "phase1-start", { clearMove: true });
        },
      },
    ]);
    const sideEl = appEl.querySelector(".th-split--map .th-split__side");
    const actEl = appEl.querySelector("#turn-actions");
    if (sideEl && actEl) sideEl.appendChild(actEl);
    return;
  }

  if (screen === "move-cost") {
    const to = locById(state.turn.moveTo);
    const from = locById(p.locationId);
    if (!to) {
      setTurn("I", "move-pick", { clearMove: true });
      return;
    }
    turnShell(
      "Faza I — koszt ruchu",
      `
        ${moveCostChooserHtml({
          fromLoc: from,
          toLoc: to,
          playerName: p.name,
          selectedCostId: state.turn.moveCost,
          player: p,
          hud: true,
          extraMore: moreHtml("Co jest na tym polu?", destinationPreviewHtml(to.id, {
            player: p,
            roster: state.roster,
            monsters: state.board.monsters,
          })),
        })}
      `
    );
    bindMoveCostTurn();
    bindChoices();
    addTurnButtons([
      { id: "back", label: "Inny cel", onClick: () => setTurn("I", "move-pick", { clearMove: true }) },
    ]);
    return;
  }

  if (screen === "field-confirm") {
    const here = locById(p.locationId) || locById(state.turn.moveTo);
    if (!here) {
      setTurn("I", "move-pick", { clearMove: true });
      return;
    }
    ensureCombatTrack(p);
    turnShell(
      "Faza I — zmiany na planszetce",
      `
        ${questArrivalHtml(p, here.id)}
        <p class="lead">Weszłeś na <strong>${escapeHtml(here.name)}</strong>. Potwierdź, co zmieniasz (atrybuty / złoto / eliksir / poziom).</p>
        ${fieldChangeModalHtml(p, here)}
      `
    );
    bindQuestForms(p);
    bindFieldChangeModal(p);
    return;
  }

  if (screen === "tracking") {
    const tr = state.turn.tracking || { step: 1 };
    const mons = monstersForTrails(state.board);
    const stepsBar = (n) => `<ol class="th-steps">${["Złoto z banku", "Wybierz potwora", "Żeton obszaru", "Połóż złoto"].map((t, i) => `<li class="${i + 1 < n ? "done" : i + 1 === n ? "now" : ""}"><b>${i + 1}</b> ${t}</li>`).join("")}</ol>`;
    if (tr.step === 1 || !tr.terrain) {
      const tiles = ["forest", "mountain", "water"].flatMap((t) => (mons[t] || []).slice(0, 1).map((m) => ({ data: `data-track-pick="${t}" data-monster="${m.locId}"`, title: escapeHtml(m.loc.name), cap: `${TERRAIN[t]?.label || t}${m.level ? ` · poz. ${escapeHtml(String(m.level))}` : ""}`, img: "./img/cards/monster-back.webp" })));
      turnShell(
        "Tropienie — wybierz potwora",
        `${stepsBar(2)}
         <p class="tile-lead">Pierwszy krok akcji: <strong>+1 złoto z banku</strong> (dopiszę je po wyborze potwora). Wskaż potwora, na którego tropisz:</p>
         ${tiles.length ? tileGridHtml(tiles) : `<p class="warn">Na stole nie ma potwora, którego można tropić (zaznacz potwory na planszy).</p>`}`
      );
      appEl.querySelectorAll("[data-track-pick]").forEach((b) =>
        b.addEventListener("click", () => { if (!p.done?.trackGold) { p.gold = (p.gold || 0) + 1; p.done = { ...(p.done || {}), trackGold: true }; saveState(); } setTurn("I", "tracking", { tracking: { step: 3, terrain: b.getAttribute("data-track-pick"), monsterLocId: b.getAttribute("data-monster") } }); })
      );
      addTurnButtons([{ id: "back", label: "Wróć", onClick: () => setTurn("I", "after-move") }]);
      return;
    }
    // krok 3: który obszar jest na dobranym żetonie
    const areas = LOCATIONS.filter((l) => l.terrain === tr.terrain && l.id !== p.locationId);
    turnShell(
      "Tropienie — żeton obszaru",
      `${stepsBar(3)}
       <p class="tile-lead">Dobierz żeton obszaru <strong>tego terenu (${TERRAIN[tr.terrain]?.label || tr.terrain})</strong>. Jeśli to Twoje obecne pole, odłóż go i dobierz inny. Jaki obszar jest na żetonie?</p>
       ${tileGridHtml(areas.map((l) => ({ data: `data-track-area="${l.id}"`, title: escapeHtml(l.name), cap: `#${l.number}` })))}`
    );
    appEl.querySelectorAll("[data-track-area]").forEach((b) =>
      b.addEventListener("click", () => {
        const areaId = b.getAttribute("data-track-area");
        ensureQuests(p).push({ id: newQuestId(), title: `Tropienie: ${locById(tr.monsterLocId)?.name || "potwór"}`, locationId: areaId, eventCard: "", trackTerrain: tr.terrain, monsterLocId: tr.monsterLocId, note: "Połóż żeton nazwą do góry z 1 złotem. Gdy tu dojdziesz: weź złoto i odwróć żeton w trop — pozwoli Ci zacząć walkę z tym potworem." });
        saveState();
        setTurn("I", "tracking-done", { tracking: { areaId } });
      })
    );
    addTurnButtons([{ id: "back", label: "Wróć", onClick: () => setTurn("I", "tracking", { tracking: { step: 1 } }) }]);
    return;
  }

  if (screen === "tracking-done") {
    const area = locById(state.turn.tracking?.areaId);
    p.done = { ...(p.done || {}), track: true };
    turnShell(
      "Tropienie — gotowe",
      `${`<ol class="th-steps"><li class="done"><b>1</b> Złoto z banku</li><li class="done"><b>2</b> Potwór</li><li class="done"><b>3</b> Żeton obszaru</li><li class="now"><b>4</b> Połóż złoto</li></ol>`}
       <p class="tile-lead">Połóż żeton <strong>nazwą do góry</strong> z <strong>1 złotem z banku</strong> na nim${area ? ` (obszar <strong>${escapeHtml(area.name)}</strong>)` : ""}. Gdy tam dojdziesz, poradnik przypomni, żeby wziąć złoto i odwrócić żeton w trop.</p>
       ${tileGridHtml([{ goto: "phase2", title: "Dalej do fazy II", cap: "Tropienie zapisane", icon: skipIcon(), ready: true }])}`
    );
    bindChoices();
    return;
  }

  if (screen === "area-action") {
    const here = locById(p.locationId);
    turnShell("Akcja pola", locationActionGuideHtml(here));
    addTurnButtons([{ id: "back", label: "Wróć", onClick: () => setTurn("I", "after-move") }]);
    return;
  }

  if (screen === "after-move") {
    const here = locById(p.locationId);
    const mon = monsterAt(state.board, p.locationId);
    const pokerHere = pokerOptions().some((o) => o.mode !== "practice");
    const key = here?.actionKey || "";
    const isSchool = key === "schoolTrain";
    const isLevelFree = /Level$/.test(key);
    const monLvl = mon ? normalizeMonsterLevel(mon.level) : "";
    const others = state.roster.filter((r) => r && r !== p && r.locationId === p.locationId);
    const attrIcon = { attackLevel: ICO.attack, defenseLevel: ICO.defense, alchemyLevel: ICO.alchemy, specialtyLevel: ICO.specialty }[key];
    const tiles = [];
    if (isSchool) tiles.push({ goto: "attrs-school", title: "Trening w szkole", cap: "Za złoto +1 atrybut", icon: ICO.trophy(), opt: true });
    else if (isLevelFree) tiles.push({ goto: "attrs-free", title: "Darmowy trening", cap: "+1 atrybut do poziomu", icon: attrIcon ? attrIcon() : ICO.attack(), opt: true });
    else if (key === "trailGold") tiles.push({ goto: "tracking", title: "Tropienie", cap: "Żeton obszaru i 1 złoto", icon: ICO.monster(), opt: true });
    else if (key) tiles.push({ goto: "area-action", title: "Akcja pola", cap: "Raz na turę", icon: key === "gainElixir" || key === "cintraElixir" ? ICO.elixir() : ICO.quest(), opt: true });
    if (pokerHere) tiles.push({ goto: "poker", title: "Kościany poker", cap: others.length ? `Z: ${others.map((o) => escapeHtml(o.name)).join(", ")}` : "Z miejscowymi", icon: dieFaceSvgHtml(5), opt: true });
    const dn = p.done || {};
    const doneKey = { "attrs-school": trainDone(p), "attrs-free": trainDone(p), tracking: dn.track, poker: (p.pokerWithTurn || []).length > 0 };
    const qHere = ensureQuests(p).filter((q) => q.locationId === p.locationId);
    qHere.forEach((q) => tiles.push({
      data: q.trackTerrain ? `data-track-claim="${escapeHtml(q.id)}"` : `data-quest-done="${escapeHtml(q.id)}"`,
      title: q.trackTerrain ? "Weź złoto z żetonu" : "Zadanie na tym polu", cap: q.trackTerrain ? "Odwróć w trop" : "Wypełnione — kliknij", icon: ICO.quest(), opt: true, quest: true,
    }));
    const tileHtmlList = tiles.map((t) => {
      const done = !t.quest && doneKey[t.goto];
      return { ...t, done, cap: done ? "✓ zrobione" : t.quest ? `<em class="th-opt">do zrobienia</em> ${t.cap}` : `<em class="th-opt">opcjonalne</em> ${t.cap}`, ready: false };
    });
    const crop = (() => {
      if (!here) return "";
      let svg = mapSvgHtml(state.board, state.roster, { schoolById });
      svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${Math.max(here.x - 17, -2).toFixed(1)} ${Math.max(here.y - 11, 0).toFixed(1)} 34 22"`);
      const m = svg.match(/<svg[\s\S]*<\/svg>/);
      return m ? m[0].replace(/<svg /, '<svg preserveAspectRatio="xMidYMid slice" ') : "";
    })();
    const sch = schoolById(p.schoolId);
    turnShell(
      "Faza I — po ruchu",
      `
        <div class="th-where">
          <div class="th-where__map">${crop}</div>
          <div class="th-where__info">
            <p class="th-where__kicker">Jesteś na polu</p>
            <h3 class="th-where__name">${here ? escapeHtml(here.name) : "—"}${here ? ` <small>#${here.number}</small>` : ""}</h3>
            <div class="th-where__who">
              <span class="th-who th-who--me"><img src="${schoolFigureSrc(p.schoolId)}" alt="" /><b>${escapeHtml(p.name)}</b></span>
              ${others.map((o) => `<span class="th-who">${ICO[`school${(o.schoolId || "wilk").charAt(0).toUpperCase()}${(o.schoolId || "wilk").slice(1)}`]?.() || ""}<b>${escapeHtml(o.name)}</b></span>`).join("")}
              ${mon ? `<span class="th-who th-who--mon"><img src="./img/cards/monster-back.webp" alt="" /><b>Potwór · poziom ${escapeHtml(monLvl)}</b></span>` : ""}
            </div>
          </div>
        </div>
        <div class="th-aftergrid th-aftergrid--${Math.min(tileHtmlList.length, 4)}">
          ${tileHtmlList.map(tileHtml).join("")}
          <div class="th-go">
            <button type="button" class="choice th-go__main" data-goto="phase2"><span class="tile-art tile-art--icon">${skipIcon()}</span><strong class="tile-title">Dalej do fazy II</strong></button>
            <button type="button" class="choice th-go__again" data-goto="move">Ruszam się dalej</button>
          </div>
        </div>
        <div class="th-mores">
          ${moreHtml("Zasady", `${phase1AfterMove(solo)}${mon && here ? monsterEncounterHtml(here, mon) : ""}${LOCATION_ACTIONS}`)}
        </div>
      `
    );
    bindChoices();
    bindQuestForms(p);
    return;
  }

  if (screen === "phase2") {
    ensureCombatTrack(p);
    const med = meditationStatus(p, { isSolo: solo, roster: state.roster, soloAttr: state.board?.soloAttrTrophy || null });
    const fight = fightOptionsFor(p);
    turnShell(
      "Faza II — wybór",
      `
        ${phase2Choices(solo, {
          meditateEnabled: med.can,
          meditateHint: med.reason,
          fightEnabled: fight.can,
          fightHint: fight.can
            ? solo
              ? "Na Twoim obszarze"
              : "Z potworem lub wiedźminem"
            : fight.reason,
        })}
      `
    );
    bindChoices();
    return;
  }

  if (screen === "fight") {
    const fight = fightOptionsFor(p);
    if (!fight.can) {
      setTurn("II", "phase2");
      return;
    }
    if (solo) {
      setTurn("II", fight.canMonster ? "fight-monster" : "phase2");
      return;
    }
    // Multi: jeden możliwy typ → od razu tam
    if (fight.canMonster && !fight.canWitcher) {
      setTurn("II", "fight-monster");
      return;
    }
    if (!fight.canMonster && fight.canWitcher) {
      setTurn("II", "fight-witcher");
      return;
    }
    turnShell(
      "Walka — typ",
      fightBranchHtml({
        monsterEnabled: fight.canMonster,
        witcherEnabled: fight.canWitcher,
        onSchool: fight.onSchool,
        witcherReason: fight.witcherReason,
        hint: fight.reason,
      })
    );
    bindChoices();
    addTurnButtons([
      { id: "back", label: "Wróć", onClick: () => setTurn("II", "phase2") },
    ]);
    return;
  }

  if (screen === "fight-monster") {
    const here = locById(p.locationId);
    const mon = monsterAt(state.board, p.locationId);
    if (!here || !mon) {
      // Nie skacz do eksploracji — po walce jest faza III (albo wynik).
      if (state.turn?.fightResult) {
        setTurn("II", "fight-monster-result");
        return;
      }
      setTurn("III", "phase3", { clearFightResult: true });
      return;
    }
    ensureCombatTrack(p);
    const hasTrail = hasTrailForMonster(p, here);
    turnShell(
      "Walka z potworem — co teraz?",
      `
        <div class="th-split th-split--fight">
          <div class="th-split__main">
            ${fightRoundHtml(p, { hasTrail, solo })}
            ${questArrivalHtml(p, p.locationId)}
            ${fightUseHtml(p, { hasTrail, terrainLabel: TERRAIN[here?.terrain]?.label || here?.terrain || "?", trailIco: ICO[here?.terrain] ? ICO[here.terrain]() : "" })}
            ${moreHtml("Tracker: atrybuty, tropy, karty i złoto", `${attrsAdjustHtml(p)}${trailsHtml(p, { editable: true, board: state.board })}${resourceAdjustHtml(p, { title: "Karty / złoto / eliksiry w walce" })}`)}
          </div>
          <aside class="th-split__side" id="fight-result">
            <p class="th-hint"><strong>Jak się skończyła walka?</strong></p>
            ${tileGridHtml([
              { data: 'data-fight-outcome="defeat"', title: "Pokonany", cap: "Talia potwora = 0", icon: ICO.trophy() },
              { data: 'data-fight-outcome="drive"', title: "Odpędzony", cap: "Padłeś, potworowi &lt; 2 kart", icon: ICO.monster() },
              { data: 'data-fight-outcome="loss"', title: "Klęska", cap: "Padłeś, potworowi ≥ 2 kart", icon: ICO.shield() },
            ])}
            ${fightGuideHtml({ open: false })}
          </aside>
        </div>
      `
    );
    appEl.querySelector("#jump-fight-result")?.addEventListener("click", () =>
      appEl.querySelector("#fight-result")?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
    bindQuestForms(p);
    bindResourceAdjust(p);
    bindAttrAdjust(p);
    bindTrailForms(p);
    bindFightUse(appEl);
    appEl.querySelectorAll("[data-fr-pick]").forEach((b) =>
      b.addEventListener("click", () => {
        p.fightRound.pick = b.getAttribute("data-fr-pick");
        saveState();
        render();
      })
    );
    appEl.querySelector("[data-fr-next]")?.addEventListener("click", () => {
      const fr = p.fightRound;
      if (fr.side === "you") fr.side = "monster";
      else {
        fr.side = "you";
        fr.n += 1;
        fr.mt += 1;
        fr.pick = null;
      }
      saveState();
      render();
    });
    appEl.querySelectorAll("[data-fight-outcome]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-fight-outcome");
        delete p.fightRound;
        state.fightsSeen = true;
        if (kind === "loss") p.phase3Target = 2;
        const plan = monsterFightOutcomePlan({
          kind,
          isSolo: solo,
          loc: here,
          monster: mon,
          spare: kind === "defeat" ? spareLevelOneCount(state.board, state.roster.length) : 0,
        });
        if (plan.usesSpare) state.board.spareI = spareLevelOneCount(state.board, state.roster.length) - 1;
        if (plan.removeMonster && p.locationId) {
          delete state.board.monsters[p.locationId];
        }
        const pIdx = state.roster.indexOf(p);
        plan.ledger = buildLedger({
          goldIdx: kind === "defeat" || kind === "drive" ? pIdx : null,
          gold: 2,
          repIdx: kind === "defeat" ? pIdx : null,
        });
        ledgerApply(plan.ledger);
        saveState();
        state.board.placeError = null;
        setTurn("II", "fight-monster-result", { fightResult: plan });
      });
    });
    const fight2 = fightOptionsFor(p);
    addTurnButtons([
      { id: "back", label: "Wróć", onClick: () => setTurn("II", solo || !(fight2.canMonster && fight2.canWitcher) ? "phase2" : "fight") },
    ]);
    return;
  }

  if (screen === "fight-monster-result") {
    const plan = state.turn?.fightResult;
    if (!plan) {
      setTurn("III", "phase3");
      return;
    }
    const won = Boolean(plan.ledger?.applied && plan.ledger.rep && plan.ledger.rep.after >= 4);
    const needsSpawn = plan.needsSpawn && !won;
    if (needsSpawn && plan.terrain && plan.spawnLevel) {
      // Utrzymaj wymagany poziom na slocie, jeśli już wybrano numer
      const cur = state.board.monsters
        ? Object.entries(state.board.monsters).find(([id, m]) => {
            if (!m || !(m.count > 0)) return false;
            const loc = locById(id);
            return loc?.terrain === plan.terrain;
          })
        : null;
      if (cur) {
        const [id] = cur;
        state.board.monsters[id] = {
          count: 1,
          level: normalizeMonsterLevel(plan.spawnLevel),
          label: `Poz. ${normalizeMonsterLevel(plan.spawnLevel)}`,
        };
      }
    }
    const spawnReady =
      !needsSpawn ||
      Boolean(
        plan.terrain &&
          Object.entries(state.board.monsters || {}).some(([id, m]) => {
            if (!m || !(m.count > 0)) return false;
            return locById(id)?.terrain === plan.terrain;
          })
      );
    const terrainIco = ICO[plan.terrain] ? ICO[plan.terrain]() : ICO.wild();
    turnShell(
      `Po walce — ${plan.title}`,
      monsterResultHtml(
        { ...plan, solo, needsSpawn, won },
        {
          roster: state.roster,
          locName: locById(p.locationId)?.name || "?",
          terrainIco,
          spawnPickerHtml: needsSpawn && plan.terrain ? monsterSpawnSlotHtml(state.board, { terrain: plan.terrain, level: plan.spawnLevel }) : "",
          spawnReady,
          exception45: Boolean(plan.usesSpare),
        }
      )
    );
    bindSteps(appEl, plan.done || (plan.done = {}), saveState);
    bindLedger(plan.ledger || {});
    if (needsSpawn) {
      // cycle/num with locked level
      appEl.querySelectorAll("[data-monster-cycle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const terrain = btn.getAttribute("data-monster-cycle");
          const delta = Number(btn.getAttribute("data-delta") || 1);
          const result = cycleMonsterTerrain(state.board, terrain, delta);
          if (result.ok && plan.spawnLevel) {
            setMonsterTerrainLevel(state.board, terrain, normalizeMonsterLevel(plan.spawnLevel));
          }
          if (!result.ok) state.board.placeError = result.reason;
          saveState();
          render();
        });
      });
      appEl.querySelectorAll("[data-monster-num]").forEach((input) => {
        const apply = () => {
          const terrain = input.getAttribute("data-monster-num");
          const raw = String(input.value || "").trim();
          if (raw === "") return;
          const result = setMonsterTerrainByNumber(state.board, terrain, raw, {
            level: normalizeMonsterLevel(plan.spawnLevel),
          });
          if (!result.ok) state.board.placeError = result.reason;
          saveState();
          render();
        };
        input.addEventListener("change", apply);
        input.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") {
            ev.preventDefault();
            apply();
          }
        });
      });
    }
    addTurnButtons([
      won
        ? { id: "end-game", label: "Koniec gry — do stołu", primary: true, onClick: () => go("board") }
        : {
            id: "to3",
            label: "Dalej do fazy III",
            primary: true,
            disabled: !spawnReady,
            onClick: () => {
              p.nowDoing = "faza3";
              setTurn("III", "phase3", { clearFightResult: true });
            },
          },
    ]);
    appEl.querySelector("[data-fx-skip]")?.addEventListener("click", () => {
      p.nowDoing = "faza3";
      setTurn("III", "phase3", { clearFightResult: true });
    });
    return;
  }

  if (screen === "fight-witcher") {
    const fight = fightOptionsFor(p);
    if (state.turn?.witcherResult) {
      setTurn("II", "fight-witcher-result");
      return;
    }
    if (!fight.canWitcher) {
      setTurn("II", "phase2");
      return;
    }
    ensureCombatTrack(p);
    const duelBoxes = fight.others
      .map((o) => {
        const idx = state.roster.indexOf(o);
        const sch = schoolById(o.schoolId);
        return `
        <div class="guide-box" style="margin-top:0.6rem">
          <p class="step-kicker" style="margin:0">Przeciwnik</p>
          <h3 style="margin:0.2rem 0 0.5rem">${escapeHtml(o.name)} · ${escapeHtml(sch.name || "")}</h3>
          <div class="choice-grid">
            <button type="button" class="choice" data-duel="win" data-opp="${idx}"><strong>Wygrałem (atakujący)</strong><span>${escapeHtml(p.name)} pokonuje ${escapeHtml(o.name)}</span></button>
            <button type="button" class="choice" data-duel="lose" data-opp="${idx}"><strong>Wygrał obrońca</strong><span>${escapeHtml(o.name)} wygrywa tę walkę</span></button>
          </div>
        </div>`;
      })
      .join("");
    turnShell(
      "Walka z wiedźminem",
      `
        ${attrsAdjustHtml(p)}
        ${resourceAdjustHtml(p, { title: "Karty / złoto" })}
        ${FIGHT_WITCHER}
        <h3>Kto wygrał?</h3>
        <p class="note" style="margin:0">Po rozegraniu walki wybierz wynik — pokażę, co dostaje zwycięzca i przegrany.</p>
        ${duelBoxes}
      `
    );
    bindResourceAdjust(p);
    bindAttrAdjust(p);
    appEl.querySelectorAll("[data-duel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-duel");
        const opp = state.roster[Number(btn.getAttribute("data-opp"))];
        if (!opp) return;
        ensureCombatTrack(opp);
        const attackerWins = kind === "win";
        if (!attackerWins) p.phase3Target = 2;
        const winner = attackerWins ? p : opp;
        const loser = attackerWins ? opp : p;
        const gold = GOLD_VS_WITCHER_BY_REP[Math.min(3, loser.reputation || 0)] ?? 1;
        const plan = { kind, opponent: opp.name, opponentSchool: opp.schoolId, gold, winnerName: winner.name, loserName: loser.name };
        const winnerIdx = state.roster.indexOf(winner);
        const pIdx = state.roster.indexOf(p);
        const hasTrophy = (p.schoolTrophies || []).includes(opp.schoolId);
        if (attackerWins) plan.trophy = hasTrophy ? "duplicate" : "new";
        plan.ledger = buildLedger({
          goldIdx: winnerIdx,
          gold,
          repIdx: attackerWins && !hasTrophy ? pIdx : null,
          trophyIdx: attackerWins && !hasTrophy ? pIdx : null,
          trophySchool: opp.schoolId,
        });
        ledgerApply(plan.ledger);
        /* Zamknięta karczma: żeton zostaje na polu do następnej walki z wiedźminem gdzie indziej (s. 28). */
        state.board.closedTaverns = { [p.locationId]: true };
        saveState();
        setTurn("II", "fight-witcher-result", { witcherResult: plan });
      });
    });
    addTurnButtons([
      { id: "back", label: "Wróć", onClick: () => setTurn("II", fightOptionsFor(p).canMonster && fightOptionsFor(p).canWitcher ? "fight" : "phase2") },
    ]);
    return;
  }

  if (screen === "fight-witcher-result") {
    const plan = state.turn?.witcherResult;
    if (!plan) {
      setTurn("III", "phase3");
      return;
    }
    const oppSchool = schoolById(plan.opponentSchool);
    turnShell("Po walce z wiedźminem", witcherResultHtml(plan, { roster: state.roster, oppSchoolName: oppSchool.name || "" }));
    bindSteps(appEl, plan.done || (plan.done = {}), saveState);
    bindLedger(plan.ledger || {});
    addTurnButtons([
      {
        id: "to3",
        label: "Dalej do fazy III",
        primary: true,
        onClick: () => setTurn("III", "phase3", { witcherResult: null }),
      },
    ]);
    return;
  }

  if (screen === "meditate") {
    ensureCombatTrack(p);
    const med = meditationStatus(p, { isSolo: solo, roster: state.roster, soloAttr: state.board?.soloAttrTrophy || null });
    if (solo && !state.board?.soloAttrTrophy && !state.turn?.meditated) {
      /* Solo (s. 33): wolno wziąć tylko to trofeum atrybutu, które leży odkryte obok planszy — pytamy raz i zapamiętujemy. */
      const imgOf = { attack: "atak", defense: "obrona", alchemy: "alchemia", specialty: "zdolnosc" };
      turnShell(
        "Medytacja — które trofeum?",
        `<p class="lead">Które trofeum atrybutu leży <strong>odkryte obok planszy</strong>? (Zapamiętam — w solo wolno wziąć tylko to jedno.)</p>${tileGridHtml(
          ATTR_KEYS.map((a) => ({ data: `data-solo-trophy="${a.id}"`, title: a.label, cap: "To leży obok planszy", img: `./img/trophy-cards/${imgOf[a.id] || a.id}.jpg` }))
        )}`
      );
      appEl.querySelectorAll("[data-solo-trophy]").forEach((btn) =>
        btn.addEventListener("click", () => {
          state.board.soloAttrTrophy = btn.getAttribute("data-solo-trophy");
          saveState();
          render();
        })
      );
      addTurnButtons([{ id: "back", label: "Wróć", onClick: () => setTurn("II", "phase2") }]);
      return;
    }
    if (!med.can && state.turn?.meditated) {
      turnShell(
        "Medytacja — gotowe",
        `
          <p class="tip"><strong>Trofeum wzięte.</strong> Wsuń kartę odkrytą pod dolną krawędź planszetki${
            state.turn?.medGain
              ? `, przesuń żeton reputacji na ${state.turn.medGain.rep} i usuń z gry ${pl(state.turn.medGain.fat, "kartę", "karty", "kart")} (zmęczenie z toru reputacji)`
              : ". Masz już 3 reputacji: bez +reputacji i bez zmęczenia, gra trwa dalej"
          }. Potem faza III.</p>
        `
      );
      addTurnButtons([
        { id: "attrs", label: "Planszetka (atrybuty)", onClick: () => setTurn("II", "attrs", { attrs: { mode: "manual", back: { phase: "II", screen: "meditate" } } }) },
        { id: "to3", label: "Dalej → faza III", primary: true, onClick: () => setTurn("III", "phase3") },
      ]);
      return;
    }
    if (!med.can) {
      turnShell(
        "Medytacja — niedostępna",
        `
          <p class="warn">${escapeHtml(med.reason)}</p>
          ${meditate(solo)}
          ${attrsAdjustHtml(p)}
          <p class="note">${escapeHtml(med.soloNote)}</p>
        `
      );
      bindAttrAdjust(p);
      addTurnButtons([{ id: "back", label: "Wróć", onClick: () => setTurn("II", "phase2") }]);
      return;
    }
    turnShell(
      "Medytacja",
      `
        <p class="tip"><strong>OK — możesz medytować.</strong> ${escapeHtml(med.reason)}</p>
        <p class="note">${
          (p.reputation || 0) < 3
            ? "Po wzięciu trofeum: +1 reputacji i zmęczenie (wg toru reputacji), potem faza III."
            : "Masz już 3 reputacji: dostajesz kartę trofeum i jej zdolność, ale bez +reputacji i bez zmęczenia. To nie kończy gry."
        }</p>
        ${tileGridHtml(
          med.available.map((id) => ({
            data: `data-take-trophy="${id}"`,
            title: ATTR_KEYS.find((a) => a.id === id)?.label || id,
            cap: "Weź trofeum",
            img: `./img/trophy-cards/${{ attack: "atak", defense: "obrona", alchemy: "alchemia", specialty: "zdolnosc" }[id] || id}.jpg`,
          }))
        )}
        ${moreHtml("Zasady medytacji", meditate(solo))}
        ${attrsAdjustHtml(p)}
        <p class="note">${escapeHtml(med.soloNote)}</p>
      `
    );
    bindAttrAdjust(p);
    appEl.querySelectorAll("[data-take-trophy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-take-trophy");
        ensureCombatTrack(p);
        if (!p.attrTrophies.includes(id)) p.attrTrophies.push(id);
        if (state.turn) state.turn.meditated = true;
        if (state.turn) state.turn.medGain = null;
        if ((p.reputation || 0) < 3) {
          p.reputation = Math.min(4, (p.reputation || 0) + 1);
          noteReputationClaim(state.board, p.schoolId, p.reputation);
          if (state.turn) state.turn.medGain = { rep: p.reputation, fat: fatigueForReputation(p.reputation) };
        }
        saveState();
        render();
      });
    });
    addTurnButtons([
      { id: "to3", label: "Dalej → faza III", primary: true, onClick: () => setTurn("III", "phase3") },
      { id: "back", label: "Wróć", onClick: () => setTurn("II", "phase2") },
    ]);
    return;
  }

  if (screen === "explore") {
    // nic nie zaznaczone na starcie — dopiero klik w kartę
    if (state.turn) state.turn.exploreDeck = null;
    turnShell(
      "Eksploracja",
      exploreDeckChooserHtml({ selected: null })
    );
    appEl.querySelectorAll("[data-explore-deck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const deck = btn.getAttribute("data-explore-deck");
        setTurn("II", "explore-resolve", { exploreDeck: deck });
      });
    });
    addTurnButtons([
      { id: "back", label: "Wróć", onClick: () => setTurn("II", "phase2", { clearExplore: true }) },
    ]);
    return;
  }

  if (screen === "explore-resolve") {
    const deck = state.turn.exploreDeck || "city";
    turnShell(
      "Eksploracja — po karcie",
      `
        ${exploreResolveHtml({ deck, isSolo: solo, player: p, mode: state.turn.exploreQuest, terrain: state.turn.questTerrain })}
      `
    );
    bindResourceAdjust(p);
    bindQuestForms(p);
    bindTrailForms(p);
    addTurnButtons([
      {
        id: "attrs",
        label: "Planszetka: nagroda +1 atrybut",
        onClick: () => setTurn("II", "attrs", { attrs: { mode: "reward", back: { phase: "II", screen: "explore-resolve" } } }),
      },
      {
        id: "to3",
        label: "Dalej → faza III",
        primary: true,
        onClick: () => setTurn("III", "phase3", { clearExplore: true }),
      },
      {
        id: "back-deck",
        label: "Inna talia",
        onClick: () => setTurn("II", "explore", { clearExplore: true }),
      },
    ]);
    return;
  }

  if (screen === "attrs") {
    const cfg = state.turn.attrs || {};
    const mode = cfg.mode || "manual";
    const back = cfg.back || { phase: "I", screen: "after-move" };
    const here = locById(p.locationId);
    ensureCombatTrack(p);
    const ownSchool = !here?.school || here.school === p.schoolId;
    const fk = { attackLevel: "attack", defenseLevel: "defense", alchemyLevel: "alchemy", specialtyLevel: "specialty" }[here?.actionKey || ""];
    const focus = cfg.focus || (mode === "free" ? fk : null) || null;
    // Historia zmian na tym ekranie (także ręczne poprawki): Cofnij = o jeden krok, Przywróć = stan z wejścia na ekran.
    const snapNow = snapshotAttrs(p);
    if (!cfg.initial) { cfg.initial = snapNow; cfg.last = snapNow; cfg.hist = []; }
    if (JSON.stringify(snapNow) !== JSON.stringify(cfg.last)) { cfg.hist.push(cfg.last); cfg.last = snapNow; }
    state.turn.attrs = cfg;
    const restoreSnap = (u) => {
      p.attrs = { ...u.attrs }; p.shield = u.shield; p.gold = u.gold; p.elixirs = u.elixirs;
      cfg.last = u; cfg.gain = null;
      if (flag && !cfg.hist.length) { if (flag === "train") unmarkTrain(p); else { p.done = { ...(p.done || {}) }; delete p.done[flag]; } }
      saveState();
      render();
    };
    const undo = cfg.hist.length ? true : null;
    // Jedna nagroda / jeden trening na turę — zapisane w stanie gracza (przeżywa F5 i ponowne wejście na ekran).
    const flag = mode === "reward" ? "reward" : mode === "school" || mode === "free" ? "train" : null;
    const usedNow = flag === "train" ? trainDone(p) : !!(flag && p.done?.[flag]);
    turnShell(
      `Planszetka — ${(PB_MODES[mode] || PB_MODES.manual).title}`,
      `${playerBoardHtml(p, { mode, ownSchool, focus, undo, reset: cfg.hist.length > 0, gain: cfg.gain || null, used: usedNow })}
       <p class="pb-msg warn" id="pb-msg" hidden></p>
       ${moreHtml("Popraw ręcznie (bez kosztu)", attrsAdjustHtml(p))}`
    );
    bindAttrAdjust(p);
    bindPlayerBoard(appEl, p, {
      mode,
      ownSchool,
      used: usedNow,
      onRaised: () => { if (flag === "train") markTrain(p); else if (flag) p.done = { ...(p.done || {}), [flag]: true }; },
      onGain: (g) => { cfg.gain = g; state.turn.attrs = cfg; },
      onUndo: () => { const u = cfg.hist.pop(); if (u) restoreSnap(u); },
      onReset: () => { cfg.hist = []; restoreSnap(cfg.initial); },
      onChange: () => {
        saveState();
        render();
      },
      onMessage: (m) => {
        const el = appEl.querySelector("#pb-msg");
        if (el) {
          el.textContent = m;
          el.hidden = false;
        }
      },
    });
    addTurnButtons([{ id: "back", label: "Gotowe", primary: true, onClick: () => { if (state.turn.attrs) { state.turn.attrs.gain = null; state.turn.attrs.hist = null; state.turn.attrs.initial = null; state.turn.attrs.last = null; } setTurn(back.phase, back.screen); } }]);
    return;
  }

  if (screen === "skip-confirm") {
    turnShell(
      "Pominąć fazę II?",
      `<p class="tile-lead">Faza II (walka, medytacja <em>albo</em> eksploracja) jest częścią każdej tury. Pomiń ją tylko wtedy, gdy naprawdę nic z tego nie robisz.</p>
       ${tileGridHtml(
         [
           { goto: "phase2", title: "Wracam do fazy II", cap: "Wybiorę walkę, medytację lub eksplorację", icon: backIcon() },
           { goto: "phase3", title: "Pomijam fazę II", cap: "Przechodzę do dobierania kart", icon: skipIcon() },
         ],
         { dataChoices: "skip" }
       )}`
    );
    bindChoices();
    return;
  }

  if (screen === "phase3" || screen === "phase3-draw" || screen === "phase3-buy") {
    renderPhase3({ screen, p, solo, turnShell, addTurnButtons, setTurn, saveState, render, appEl });
    return;
  }

  if (screen === "turn-fix") {
    turnShell("Popraw liczby", resourceAdjustHtml(p, { title: "Co się zmieniło?" }));
    bindResourceAdjust(p);
    addTurnButtons([{ id: "fix-done", label: "Gotowe", primary: true, onClick: () => setTurn("III", "turn-summary") }]);
    return;
  }

  if (screen === "turn-summary") {
    renderTurnSummary({ p, solo, state, schoolById, escapeHtml, turnShell, addTurnButtons, setTurn, nextPlayer, ICO });
  }
}
