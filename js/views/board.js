/** Widoki wydzielone z app.js. Zależności przez registerViewContext(). */
import { START_RESOURCES } from "../content.js";
import { defaultBoard, noteReputationClaim, mapSvgHtml, mapToolbarHtml, selectedLocPanel, playerTrackerHtml, movePromptHtml, fatigueForReputation, phase3DrawHint, neighborsOf, placeAtSchool, monstersPanelHtml } from "../board.js";
import { neighborPickerHtml, applyMoveCost } from "../guide.js";
import { ensureQuests } from "../quests.js";
import { ICO } from "../icons.js";
import { MONSTER_TERRAINS, monsterOccupyingTerrain } from "../board.js";

// Zależności z app.js (ustawiane raz przez registerViewContext).
let tableOverlayHtml, bindTableOverlay, activePlayer, appEl, bindMonsterPanelControls, finishMoveTo, go, isSolo, render, saveState, schoolById, shell, state;
export function registerViewContext(ctx) {
  ({ tableOverlayHtml, bindTableOverlay, activePlayer, appEl, bindMonsterPanelControls, finishMoveTo, go, isSolo, render, saveState, schoolById, shell, state } = ctx);
}

const MON_ART = { I: "monster-barghest", II: "monster-bies", III: "monster-strzyga" };
const medal = (id) => `./img/schools/${id}.webp?v=11`;

function stolMonstersHtml(board) {
  return `<div class="stol-mons">${MONSTER_TERRAINS.map((terrain) => {
    const cur = monsterOccupyingTerrain(board, terrain);
    const lv = cur?.level || "I";
    const ico = ICO[terrain] ? ICO[terrain]() : "";
    return cur
      ? `<div class="stol-mon"><img class="stol-mon__art" src="./img/cards/${MON_ART[lv] || MON_ART.I}.webp" alt="" /><span class="stol-mon__ter">${ico}</span><b class="stol-mon__lv">${lv}</b><span class="stol-mon__txt"><strong>#${cur.loc.number}</strong> ${escapeHtmlLite(cur.loc.name)}</span></div>`
      : `<div class="stol-mon is-empty"><span class="stol-mon__ter">${ico}</span><span class="stol-mon__txt">brak potwora</span></div>`;
  }).join("")}</div>`;
}
const escapeHtmlLite = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function stolPlayersHtml(roster, activeIndex) {
  return `<div class="stol-pls">${roster
    .map((p, i) => {
      const rep = p.reputation || 0;
      const pips = [0, 1, 2, 3].map((n) => `<i class="${n < rep ? "is-on" : ""}"></i>`).join("");
      return `<div class="stol-pl ${i === activeIndex ? "is-active" : ""}"><img class="stol-pl__logo" src="${medal(p.schoolId)}" alt="" /><span class="stol-pl__who"><strong>${escapeHtmlLite(p.name)}</strong><small>${i === activeIndex ? "teraz gra" : "czeka"}</small></span><span class="stol-pl__n" title="Złoto"><img src="./img/gold/coin-gold.png" alt="" />${p.gold ?? 0}</span><span class="stol-pl__n" title="Karty na ręce"><img src="./img/cards/action/common-back.png" alt="" />${p.cards ?? 0}</span><span class="stol-pl__n" title="Eliksiry">${ICO.elixir()}${p.elixirs ?? 0}</span><span class="stol-pl__rep" title="Reputacja ${rep}/4"><span class="stol-pips">${pips}</span><b>${rep}/4</b></span></div>`;
    })
    .join("")}</div>`;
}

export function renderBoard() {
  const board = state.board;
  shell(`
    <section class="panel stol-hud">
      <div class="stol-table">
        <div class="setup-board-preview setup-board-preview--coach setup-board-preview--deal setup-board-preview--explore setup-board-preview--elixir setup-board-preview--monsters table-static setup-screen--deal-pool setup-screen--explore-decks setup-screen--elixir-deck setup-screen--monster-stacks setup-screen--main-deck-settled">
          ${mapSvgHtml(board, state.roster, {
            schoolById,
            setupPreview: true,
            setupMapPawns: true,
            setupCoachPhase: 9,
            highlightFromId:
              board.highlightFrom ||
              board.movePrompt?.fromId ||
              (activePlayer()?.nowDoing === "faza1" ? activePlayer()?.locationId : null),
          })}
          ${tableOverlayHtml()}
        </div>
      </div>
      <aside class="stol-side">
        <header class="stol-head"><h1>Stół</h1><button type="button" class="btn btn-secondary" data-zoom-map>🔍 Powiększ</button></header>
        <section class="stol-box"><h2>Gracze</h2>${stolPlayersHtml(state.roster, state.activeIndex)}
          <details class="stol-edit"><summary>Popraw liczby graczy</summary><div class="stol-edit__body">
            ${mapToolbarHtml(board, state.roster)}
            <div class="tracker-list">${playerTrackerHtml(state.roster, { schoolById, isSolo: isSolo(), activeIndex: state.activeIndex, START_RESOURCES, players: state.players })}</div>
          </div></details>
        </section>
        <section class="stol-box"><h2>Potwory na mapie</h2>${stolMonstersHtml(board)}
          <details class="stol-edit"><summary>Zmień numer lub poziom</summary><div class="stol-edit__body">${monstersPanelHtml(board, state.players || 1, state.roster?.[0]?.name || "", { live: true })}</div></details>
        </section>
        <section class="stol-box"><h2>Wybrany obszar</h2>
          <div id="stol-loc-panel">${selectedLocPanel(board, state.roster)}</div>
          ${
            (board.highlightFrom || activePlayer()?.nowDoing === "faza1") && activePlayer()?.locationId
              ? neighborPickerHtml(board.highlightFrom || activePlayer().locationId, { player: activePlayer(), monsters: board.monsters })
              : ""
          }
          ${movePromptHtml(board, state.roster)}
          ${
            board.movePrompt
              ? `<div class="actions"><button type="button" class="btn btn-secondary" id="dismiss-move-prompt">Anuluj ten ruch (cofnij pionek)</button></div>`
              : ""
          }
        </section>
        <div class="stol-actions">
          <button class="btn btn-primary" id="to-turn">Prowadź turę</button>
          <button class="btn btn-secondary" id="to-icons">Symbole</button>
          <button class="btn btn-secondary" id="reset-board">Wyczyść mapę</button>
        </div>
      </aside>
    </section>
  `);

  bindMonsterPanelControls();
  bindTableOverlay();

  appEl.querySelectorAll(".map-node").forEach((g) => {
    g.addEventListener("click", () => {
      /* Zmiana zaznaczenia nie przerysowuje całego ekranu: tylko obwódka na mapie i panel obszaru. */
      state.board.selectedLoc = g.getAttribute("data-loc");
      state.board.placeError = null;
      saveState();
      appEl.querySelectorAll(".map-node-selected").forEach((n) => n.classList.remove("map-node-selected"));
      appEl.querySelectorAll(`.map-node[data-loc="${state.board.selectedLoc}"]`).forEach((n) => n.classList.add("map-node-selected"));
      const panel = appEl.querySelector("#stol-loc-panel");
      if (panel) panel.innerHTML = selectedLocPanel(state.board, state.roster);
    });
  });

  const dismissMove = appEl.querySelector("#dismiss-move-prompt");
  if (dismissMove) {
    dismissMove.addEventListener("click", () => {
      const mp = state.board.movePrompt;
      if (mp && state.roster[mp.playerIdx]) {
        state.roster[mp.playerIdx].locationId = mp.fromId;
        state.board.selectedLoc = mp.fromId;
      }
      state.board.movePrompt = null;
      saveState();
      render();
    });
  }

  appEl.querySelectorAll("[data-move-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const toId = btn.getAttribute("data-move-to");
      const pl = activePlayer();
      if (!pl?.locationId || !toId) return;
      const fromId = pl.locationId;
      if (!neighborsOf(fromId).includes(toId)) {
        window.alert("To nie jest sąsiad po ścieżce.");
        return;
      }
      pl.locationId = toId;
      pl.nowDoing = "faza1";
      state.board.selectedLoc = toId;
      state.board.highlightFrom = fromId;
      state.board.movePrompt = {
        playerIdx: state.activeIndex,
        fromId,
        toId,
        costId: null,
      };
      saveState();
      render();
    });
  });

  appEl.querySelectorAll("[data-move-cost]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mp = state.board.movePrompt;
      if (!mp) return;
      const pl = state.roster[mp.playerIdx];
      if (!pl) return;
      const costId = btn.getAttribute("data-move-cost");
      const result = applyMoveCost(pl, costId);
      if (!result.ok) {
        window.alert(result.reason);
        return;
      }
      mp.costId = costId;
      state.board.movePrompt = null;
      state.board.highlightFrom = null;
      state.board.selectedLoc = mp.toId;
      pl.locationId = mp.toId;
      state.activeIndex = mp.playerIdx;
      pl.nowDoing = "faza1";
      saveState();
      go("turn");
      finishMoveTo(pl, mp.toId, costId);
    });
  });

  appEl.querySelectorAll("[data-rep]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const n = Number(btn.dataset.rep);
      const p = state.roster[i];
      if (p) {
        p.reputation = n;
        noteReputationClaim(state.board, p.schoolId, n);
      }
      saveState();
      render();
    });
  });

  appEl.querySelectorAll("[data-cards-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const d = Number(btn.dataset.cardsDelta);
      const p = state.roster[i];
      if (!p) return;
      p.cards = Math.max(0, Math.min(20, (p.cards || 0) + d));
      saveState();
      render();
    });
  });

  appEl.querySelectorAll("[data-gold-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const d = Number(btn.dataset.goldDelta);
      const p = state.roster[i];
      if (!p) return;
      p.gold = Math.max(0, Math.min(99, (p.gold || 0) + d));
      saveState();
      render();
    });
  });

  appEl.querySelectorAll("[data-elixir-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const d = Number(btn.dataset.elixirDelta);
      const p = state.roster[i];
      if (!p) return;
      p.elixirs = Math.max(0, Math.min(4, (p.elixirs || 0) + d));
      saveState();
      render();
    });
  });

  appEl.querySelectorAll(".tracker-card [data-quest-done]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const id = btn.getAttribute("data-quest-done");
      const p = state.roster[i];
      if (!p || !id) return;
      ensureQuests(p);
      p.quests = p.quests.filter((q) => q.id !== id);
      saveState();
      render();
    });
  });

  appEl.querySelectorAll("[data-now]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const now = btn.dataset.now;
      if (state.roster[i]) {
        state.roster[i].nowDoing = now;
        if (now !== "czekam") state.activeIndex = i;
        if (now === "faza1") {
          if (!state.roster[i].locationId) placeAtSchool(state.roster[i], { force: true });
          state.board.highlightFrom = state.roster[i].locationId;
        } else {
          state.board.highlightFrom = null;
        }
      }
      saveState();
      render();
    });
  });

  appEl.querySelectorAll("[data-apply-fatigue]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const p = state.roster[i];
      if (!p || p.reputation >= 4) return;
      const next = p.reputation + 1;
      const lose = fatigueForReputation(next);
      if (
        !window.confirm(
          next >= 4
            ? `+1 reputacja → 4: to koniec gry (wygrana walką), bez zmęczenia.`
            : `+1 reputacja → ${next}. Usunąć z gry ${lose} kart(y) z ręki (uproszczenie trackera)? Na stole możesz brać też z talii/odrzuconych.`
        )
      ) {
        return;
      }
      p.reputation = next;
      noteReputationClaim(state.board, p.schoolId, next);
      p.cards = Math.max(0, (p.cards || 0) - lose);
      saveState();
      render();
    });
  });

  appEl.querySelectorAll("[data-apply-draw7]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const p = state.roster[i];
      if (!p) return;
      const hint = phase3DrawHint(p.cards || 0, p.phase3Target || 3);
      p.cards = hint.afterDraw;
      saveState();
      render();
    });
  });

  appEl.querySelector("#to-turn").addEventListener("click", () => go("turn"));
  appEl.querySelector("#to-icons").addEventListener("click", () => go("icons"));
  appEl.querySelector("#reset-board").addEventListener("click", () => {
    if (!window.confirm("Wyczyścić tylko mapę (potwory i pozycje wiedźminów)?")) return;
    state.board = defaultBoard();
    state.roster.forEach((p) => {
      p.locationId = null;
    });
    saveState();
    render();
  });
}
