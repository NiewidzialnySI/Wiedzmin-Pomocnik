/** Widoki wydzielone z app.js. Zależności przez registerViewContext(). */
import { START_RESOURCES } from "../content.js";
import { SCHOOLS } from "../sources.js";
import { ICO } from "../icons.js";
import { ensurePlayerTrack, locById, placeAtSchool, schoolStartId } from "../board.js";
import { ensureCombatTrack } from "../player-state.js";
import { musicButtonHtml, bindMusicButtons } from "../music.js";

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
    <div class="splash-screen splash-dark">
      <section class="turn-hud start-hud start-hud--splash" aria-label="Ekran tytułowy">
        <div class="th-bar">
          <div class="th-who"><strong>Pomocnik przy stole</strong></div>
          <span class="splash-music" style="margin-left:auto">${musicButtonHtml()}</span>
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
        </div>
        <div class="th-body sh-center">
          <h1 class="sh-brand">Wiedźmin<span>Stary Świat</span></h1>
          <ul class="sh-schools">
            ${[...SCHOOLS, { id: "mantikora", short: "Mantikora" }].map(
              (sc) => `<li><img src="${schoolArtSrc(sc.id)}" alt="" decoding="async" /><span>${escapeHtml(sc.short)}</span></li>`
            ).join("")}
          </ul>
          <div class="sh-paths">
            <button type="button" class="choice tile sh-path" id="new-adventure">
              <small>Nowa ścieżka</small>
              <strong>Rozpocznij nową przygodę</strong>
            </button>
            <button type="button" class="choice tile sh-path" id="continue-adventure" ${canContinue ? "" : "disabled"}>
              <small>Zapisana historia</small>
              <strong>Kontynuuj historię</strong>
              ${summary ? `<span class="sh-path-meta"><b>${escapeHtml(summary.who)}</b> ${escapeHtml(summary.bits)}</span>` : ""}
            </button>
          </div>
        </div>
      </section>
    </div>
  `;

  bindMusicButtons(appEl);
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
    <section class="turn-hud start-hud">
      <div class="th-bar"><div class="th-who"><strong>Prowadzę Cię przez przygotowanie i turę</strong></div></div>
      <h1 class="th-title" id="player-count-label">Ile osób gra?</h1>
      <div class="th-body sh-center">
        <div class="sh-count" role="radiogroup" aria-labelledby="player-count-label">
          ${options
            .map(
              (o) => `
            <button type="button" role="radio" class="choice tile sh-count-opt ${state.players === o.n ? "is-selected active" : ""}" data-players="${o.n}" aria-checked="${state.players === o.n ? "true" : "false"}">
              <span class="sh-count-num">${o.n}</span>
              <span class="sh-count-pawns">${SCHOOLS.slice(0, o.n)
                .map((sc) => `<img src="${schoolArtSrc(sc.id)}" alt="" decoding="async" />`)
                .join("")}</span>
              <strong class="tile-title">${o.title}</strong>
            </button>`
            )
            .join("")}
        </div>
      </div>
      <div class="th-actions"><button type="button" class="btn btn-primary th-go" id="to-roster">Dalej</button></div>
    </section>
  `);

  const opts = [...appEl.querySelectorAll("[data-players]")];
  const selectPlayers = (n) => {
    setPlayers(n, { rerender: false });
    opts.forEach((el) => {
      const on = Number(el.dataset.players) === n;
      el.classList.toggle("is-selected", on);
      el.classList.toggle("active", on);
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
    <section class="turn-hud start-hud roster-screen">
      <div class="th-bar">
        <div class="th-who"><strong>Imiona i szkoły</strong></div>
        <button type="button" class="btn btn-secondary btn-roster-dice" id="roll-schools" style="margin-left:auto" title="Wylosuj szkoły dla wszystkich" aria-label="Wylosuj szkoły">${ICO.dice()} Losuj szkoły</button>
      </div>
      <div class="th-body">
        <div class="roster-grid sh-roster" id="roster-forms" data-count="${state.players}" style="--roster-cols:${state.players}">
          ${state.roster
            .map((p, i) => {
              const fallback = state.players === 1 ? "Ty" : `Gracz ${i + 1}`;
              const sid = p.schoolId || SCHOOLS[0].id;
              return `
              <div class="roster-card sh-card" data-idx="${i}">
                <div class="sh-card-top">
                  <span class="sh-big-medal" data-medal><img src="${schoolArtSrc(sid)}" alt="" decoding="async" /></span>
                  <div class="sh-card-id">
                    <span class="sh-card-num">Gracz ${i + 1}</span>
                    <input type="text" data-field="name" value="${escapeAttr(p.name)}" maxlength="24" placeholder="${fallback}" aria-label="Imię gracza ${i + 1}" />
                    <strong class="roster-card-label" hidden>${escapeHtml((p.name || "").trim() || fallback)}</strong>
                  </div>
                </div>
                <div class="sh-pick" role="radiogroup" aria-label="Szkoła gracza ${i + 1}">
                  ${SCHOOLS.map(
                    (sc) =>
                      `<button type="button" class="sh-pick-btn ${sid === sc.id ? "is-on" : ""}" data-pick-school="${sc.id}" role="radio" aria-checked="${sid === sc.id}" title="${escapeAttr(sc.name)}"><img src="${schoolArtSrc(sc.id)}" alt="" decoding="async" /><span>${escapeHtml(sc.short)}</span></button>`
                  ).join("")}
                </div>
                <p class="roster-start school-start-hint sh-start">Start: <strong>${escapeHtml(
                  locById(schoolStartId(sid))?.name || "-"
                )}</strong></p>
              </div>`;
            })
            .join("")}
        </div>
      </div>
      <div class="th-actions">
        <button type="button" class="btn btn-secondary" id="back-home">Wstecz</button>
        <button type="button" class="btn btn-primary" id="to-order">Dalej</button>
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
    card.querySelectorAll("[data-pick-school]").forEach((btn) => {
      const on = btn.dataset.pickSchool === schoolId;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-checked", String(on));
    });
    const hintStrong = card.querySelector(".school-start-hint strong");
    if (hintStrong) hintStrong.textContent = locById(schoolStartId(schoolId))?.name || "-";
    const img = card.querySelector("[data-medal] img");
    if (img) img.src = schoolArtSrc(schoolId);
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
  appEl.querySelectorAll(".roster-card [data-pick-school]").forEach((el) => {
    el.addEventListener("click", () => {
      const card = el.closest(".roster-card");
      onSchoolPick(Number(card.dataset.idx), el.dataset.pickSchool);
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
