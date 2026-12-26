/** Widoki wydzielone z app.js. Zależności przez registerViewContext(). */
import { START_RESOURCES } from "../content.js";
import { SCHOOLS } from "../sources.js";
import { ICO } from "../icons.js";
import { ensurePlayerTrack, locById, placeAtSchool, schoolStartId } from "../board.js";
import { ensureCombatTrack } from "../player-state.js";

// Zależności z app.js (ustawiane raz przez registerViewContext).
let appEl, applySchoolStarts, applyUiScale, continueAdventure, continueSummaryParts, ensureRoster, escapeAttr, escapeHtml, go, goBack, hasContinueSave, isSolo, loadUiScale, render, saveState, schoolArtSrc, setPlayers, shell, splashSchoolMedallionsHtml, startNewAdventure, state;
export function registerViewContext(ctx) {
  ({ appEl, applySchoolStarts, applyUiScale, continueAdventure, continueSummaryParts, ensureRoster, escapeAttr, escapeHtml, go, goBack, hasContinueSave, isSolo, loadUiScale, render, saveState, schoolArtSrc, setPlayers, shell, splashSchoolMedallionsHtml, startNewAdventure, state } = ctx);
}

export function renderSplash() {
  const canContinue = hasContinueSave();
  const summary = continueSummaryParts();
  const scale = loadUiScale();
  appEl.innerHTML = `
    <div class="splash-screen">
      <header class="splash-chrome">
        <div class="ui-scale" role="group" aria-label="Rozmiar tekstu">
          ${[
            ["sm", "A−", "Mniejszy"],
            ["md", "A", "Domyślny"],
            ["lg", "A+", "Większy"],
          ]
            .map(
              ([id, label, title]) =>
                `<button type="button" class="btn btn-ghost ${scale === id ? "nav-active" : ""}" data-ui-scale="${id}" title="${title}">${label}</button>`
            )
            .join("")}
        </div>
      </header>

      <section class="splash-stage" aria-label="Ekran tytułowy">
        <p class="splash-kicker">Pomocnik przy stole</p>
        <h1 class="splash-brand">Wiedźmin<span>Stary Świat</span></h1>
        <div class="splash-rule" aria-hidden="true"></div>
        ${splashSchoolMedallionsHtml()}

        <div class="splash-paths">
          <button type="button" class="splash-path splash-path-new" id="new-adventure">
            <span class="splash-path-kicker">Nowa ścieżka</span>
            <strong>Rozpocznij nową przygodę</strong>
          </button>

          <button type="button" class="splash-path splash-path-continue" id="continue-adventure" ${canContinue ? "" : "disabled"}>
            <span class="splash-path-kicker">Zapisana historia</span>
            <strong>Kontynuuj historię</strong>
            ${
              summary
                ? `<span class="splash-path-meta"><b>${escapeHtml(summary.who)}</b>${escapeHtml(summary.bits)}</span>`
                : ""
            }
          </button>
        </div>
      </section>

      <p class="footer-note">Fanowski przewodnik</p>
    </div>
  `;

  appEl.querySelectorAll("[data-ui-scale]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyUiScale(btn.getAttribute("data-ui-scale"));
      render();
    });
  });
  appEl.querySelector("#new-adventure").addEventListener("click", () => startNewAdventure());
  appEl.querySelector("#continue-adventure")?.addEventListener("click", () => continueAdventure());
}

export function renderHome() {
  const options = [
    { n: 1, title: "Solo" },
    { n: 2, title: "Duet" },
    { n: 3, title: "Trójka" },
    { n: 4, title: "Czwórka" },
    { n: 5, title: "Piątka" },
  ];

  shell(`
    <section class="panel home-hero">
      <div class="home-hero-stack">
        <header class="home-hero-head">
          <h1>Prowadzę Cię przez grę</h1>
        </header>
        <div class="home-hero-rule" aria-hidden="true"></div>
        <h3 class="home-section-title" id="player-count-label">Ile osób gra?</h3>
        <div class="player-count" role="radiogroup" aria-labelledby="player-count-label">
          ${options
            .map(
              (o) => `
            <button type="button" role="radio" class="player-count-opt ${state.players === o.n ? "is-selected" : ""}" data-players="${o.n}" aria-checked="${state.players === o.n ? "true" : "false"}">
              <span class="player-count-num">${o.n}</span>
              <span class="player-count-title">${o.title}</span>
            </button>`
            )
            .join("")}
        </div>
        <div class="actions flow-actions home-hero-actions">
          <button type="button" class="btn btn-primary" id="to-roster">Dalej</button>
        </div>
      </div>
    </section>
  `);

  const opts = [...appEl.querySelectorAll("[data-players]")];
  const selectPlayers = (n) => {
    setPlayers(n, { rerender: false });
    opts.forEach((el) => {
      const on = Number(el.dataset.players) === n;
      el.classList.toggle("is-selected", on);
      el.setAttribute("aria-checked", on ? "true" : "false");
    });
  };
  opts.forEach((btn) => {
    btn.addEventListener("click", () => selectPlayers(Number(btn.dataset.players)));
  });
  appEl.querySelector("#to-roster").addEventListener("click", () => {
    go("roster");
  });
}

export function renderRoster() {
  ensureRoster();

  shell(`
    <section class="panel roster-screen">
      <div class="roster-stack">
        <header class="roster-head">
          <div class="roster-title-row">
            <h1>Imiona i szkoły</h1>
            <button type="button" class="btn btn-ghost btn-roster-dice" id="roll-schools" title="Wylosuj szkoły dla wszystkich" aria-label="Wylosuj szkoły">
              ${ICO.dice()}
            </button>
          </div>
          <div class="home-hero-rule" aria-hidden="true"></div>
        </header>
        <div class="roster-grid" id="roster-forms" data-count="${state.players}" style="--roster-cols:${state.players}">
          ${state.roster
            .map((p, i) => {
              const fallback = state.players === 1 ? "Ty" : `Gracz ${i + 1}`;
              const label = (p.name || "").trim() || fallback;
              const sid = p.schoolId || SCHOOLS[0].id;
              return `
              <div class="roster-card" data-idx="${i}">
                <div class="roster-card-top">
                  <span class="splash-medal-disc splash-medal-disc--${sid} roster-medal" data-medal>
                    <img class="school-art school-art--${sid}" src="${schoolArtSrc(sid)}" alt="" width="64" height="64" decoding="async" />
                  </span>
                  <strong class="roster-card-label">${escapeHtml(label)}</strong>
                </div>
                <label>Imię
                  <input type="text" data-field="name" value="${escapeAttr(p.name)}" maxlength="24" />
                </label>
                <label>Szkoła
                  <select data-field="schoolId">
                    ${SCHOOLS.map(
                      (s) =>
                        `<option value="${s.id}" ${sid === s.id ? "selected" : ""}>${s.name}</option>`
                    ).join("")}
                  </select>
                </label>
                <p class="roster-start school-start-hint">Start: <strong>${escapeHtml(
                  locById(schoolStartId(sid))?.name || "—"
                )}</strong></p>
              </div>`;
            })
            .join("")}
        </div>
        <div class="actions flow-actions">
          <button type="button" class="btn btn-secondary" id="back-home">Wstecz</button>
          <button type="button" class="btn btn-primary" id="to-order">Dalej</button>
        </div>
      </div>
    </section>
  `);

  function paintRosterCard(card, p, i) {
    const fallback = state.players === 1 ? "Ty" : `Gracz ${i + 1}`;
    const name = (p.name || "").trim() || fallback;
    const schoolId = p.schoolId || SCHOOLS[0].id;
    const label = card.querySelector(".roster-card-label");
    if (label) label.textContent = name;
    const nameInput = card.querySelector('[data-field="name"]');
    if (nameInput && document.activeElement !== nameInput) nameInput.value = p.name || "";
    const select = card.querySelector('[data-field="schoolId"]');
    if (select) select.value = schoolId;
    const hintStrong = card.querySelector(".school-start-hint strong");
    if (hintStrong) hintStrong.textContent = locById(schoolStartId(schoolId))?.name || "—";
    const medal = card.querySelector("[data-medal]");
    const img = medal?.querySelector("img");
    if (medal) {
      medal.className = `splash-medal-disc splash-medal-disc--${schoolId} roster-medal`;
      medal.setAttribute("data-medal", "");
    }
    if (img) {
      img.className = `school-art school-art--${schoolId}`;
      img.src = schoolArtSrc(schoolId);
    }
  }

  function assignSchool(player, schoolId) {
    const prevId = player.schoolId;
    player.schoolId = schoolId;
    if (!player.locationId || prevId !== schoolId) {
      placeAtSchool(player, { force: true });
    }
    player._prevSchoolId = schoolId;
  }

  function rollSchoolsForAll() {
    const ids = SCHOOLS.map((s) => s.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = ids[i];
      ids[i] = ids[j];
      ids[j] = tmp;
    }
    state.roster.forEach((p, i) => assignSchool(p, ids[i % ids.length]));
    applySchoolStarts();
    appEl.querySelectorAll(".roster-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      paintRosterCard(card, state.roster[idx], idx);
    });
    const btn = appEl.querySelector("#roll-schools");
    if (btn) {
      btn.classList.remove("is-rolling");
      void btn.offsetWidth;
      btn.classList.add("is-rolling");
    }
    saveState();
  }

  function syncNamesFromDom() {
    appEl.querySelectorAll(".roster-card").forEach((card) => {
      const i = Number(card.dataset.idx);
      const fallback = state.players === 1 ? "Ty" : `Gracz ${i + 1}`;
      const typed = card
        .querySelector('[data-field="name"]')
        .value.replace(/[<>]/g, "")
        .trim();
      const prev = state.roster[i] || {};
      const start = START_RESOURCES[state.players]?.[i] || { cards: 5, gold: 3 };
      const next = ensurePlayerTrack(
        { ...prev, name: typed || fallback },
        start.cards,
        start.gold
      );
      ensureCombatTrack(next);
      state.roster[i] = next;
      const label = card.querySelector(".roster-card-label");
      if (label) label.textContent = next.name;
    });
    saveState();
  }

  function onSchoolPick(i, schoolId) {
    const player = state.roster[i];
    if (!player || player.schoolId === schoolId) return;
    if (!isSolo()) {
      const other = state.roster.findIndex((p, j) => j !== i && p.schoolId === schoolId);
      if (other >= 0) {
        const previous = player.schoolId;
        assignSchool(player, schoolId);
        assignSchool(state.roster[other], previous);
      } else {
        assignSchool(player, schoolId);
      }
    } else {
      assignSchool(player, schoolId);
    }
    applySchoolStarts();
    appEl.querySelectorAll(".roster-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      paintRosterCard(card, state.roster[idx], idx);
    });
    saveState();
  }

  appEl.querySelectorAll('.roster-card [data-field="name"]').forEach((el) => {
    el.addEventListener("input", syncNamesFromDom);
    el.addEventListener("change", syncNamesFromDom);
  });
  appEl.querySelectorAll('.roster-card [data-field="schoolId"]').forEach((el) => {
    el.addEventListener("change", () => {
      const card = el.closest(".roster-card");
      onSchoolPick(Number(card.dataset.idx), el.value);
    });
  });
  appEl.querySelector("#roll-schools")?.addEventListener("click", () => rollSchoolsForAll());

  appEl.querySelector("#back-home").addEventListener("click", () => {
    goBack("home");
  });
  appEl.querySelector("#to-order").addEventListener("click", () => {
    syncNamesFromDom();
    applySchoolStarts();
    state.playerBoardIndex = 0;
    if (isSolo()) {
      go("playerboard");
    } else {
      state.orderDice = [];
      go("order");
    }
  });
}
