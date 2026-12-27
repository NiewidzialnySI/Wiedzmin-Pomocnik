/** Widoki wydzielone z app.js. Zależności przez registerViewContext(). */
import { START_RESOURCES } from "../content.js";
import { defaultBoard, noteReputationClaim, mapSvgHtml, mapToolbarHtml, selectedLocPanel, playerTrackerHtml, movePromptHtml, fatigueForReputation, phase3DrawHint, neighborsOf, placeAtSchool, monstersPanelHtml } from "../board.js";
import { neighborPickerHtml, applyMoveCost } from "../guide.js";
import { ensureQuests } from "../quests.js";

// Zależności z app.js (ustawiane raz przez registerViewContext).
let tableOverlayHtml, bindTableOverlay, activePlayer, appEl, bindMonsterPanelControls, finishMoveTo, go, isSolo, render, saveState, schoolById, shell, state;
export function registerViewContext(ctx) {
  ({ tableOverlayHtml, bindTableOverlay, activePlayer, appEl, bindMonsterPanelControls, finishMoveTo, go, isSolo, render, saveState, schoolById, shell, state } = ctx);
}

export function renderBoard() {
  const board = state.board;
  shell(`
    <section class="panel board-panel">
      <p class="step-kicker">Przy stole · mapa i status</p>
      <h1>Stół</h1>
      <p class="lead">Schemat mapy do oznaczania potworów i wiedźminów (możesz obracać). Jak przesuniesz wiedźmina na sąsiada — wyskoczy wybór kosztu ruchu (1 karta / 2 karty / 1+złoto). Przyciski „co robi teraz” prowadzą za rękę (m.in. eksploracja wg znaków pola).</p>

      <h2>Mapa (schemat)</h2>
      ${mapToolbarHtml(board, state.roster)}
      <p style="margin:0.3rem 0"><button type="button" class="btn btn-secondary" data-zoom-map>🔍 Powiększ mapę</button></p>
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
      <div id="stol-loc-panel">${selectedLocPanel(board, state.roster)}</div>
      ${
        (board.highlightFrom || activePlayer()?.nowDoing === "faza1") && activePlayer()?.locationId
          ? neighborPickerHtml(board.highlightFrom || activePlayer().locationId, {
              player: activePlayer(),
              monsters: board.monsters,
            })
          : ""
      }
      ${movePromptHtml(board, state.roster)}
      ${
        board.movePrompt
          ? `<div class="actions" style="margin:0.5rem 0 1rem">
              <button type="button" class="btn btn-secondary" id="dismiss-move-prompt">Anuluj ten ruch (cofnij pionek)</button>
            </div>`
          : ""
      }

      ${monstersPanelHtml(board, state.players || 1, state.roster?.[0]?.name || "")}

      <h2>Gracze — reputacja i karty</h2>
      <div class="tracker-list">
        ${playerTrackerHtml(state.roster, {
          schoolById,
          isSolo: isSolo(),
          activeIndex: state.activeIndex,
          START_RESOURCES,
          players: state.players,
        })}
      </div>

      <div class="actions">
        <button class="btn btn-primary" id="to-turn">Prowadź turę</button>
        <button class="btn btn-secondary" id="to-icons">Co oznaczają symbole?</button>
        <button class="btn btn-secondary" id="reset-board">Wyczyść tylko mapę</button>
      </div>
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
