/** Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). */
import { quickRef, LOCATION_ACTIONS } from "../content.js";
import { sourcesHtml } from "../sources.js";
import { lexiconHtml, SCHOOL_SPECIALTIES, schoolBoardScanHtml } from "../lexicon.js";
import { iconsLegendHtml } from "../icons.js";

export function renderRef(c) {
  const { shell, isSolo, go, startNewAdventure, appEl } = c;
  shell(`
    <section class="panel">
      <p class="step-kicker">Na szybko</p>
      <h1>Ściąga${isSolo() ? " · solo" : ""}</h1>
      ${quickRef(isSolo())}
      ${LOCATION_ACTIONS}
      <div class="actions">
        <button class="btn btn-primary" id="to-turn">Wróć do tury</button>
        <button class="btn btn-secondary" id="to-sources">Źródła i FAQ</button>
        <button class="btn btn-secondary" id="reset">Wyczyść zapis</button>
      </div>
    </section>
  `);
  appEl.querySelector("#to-turn").addEventListener("click", () => go("turn"));
  appEl.querySelector("#to-sources").addEventListener("click", () => go("sources"));
  appEl.querySelector("#reset").addEventListener("click", () => {
    if (!window.confirm("Wyczyścić cały zapis poradnika (gracze, mapa, reputacja)?")) return;
    startNewAdventure();
  });
}

export function renderIcons(c) {
  const { shell, go, appEl } = c;
  shell(`
    <section class="panel sym-sheet">
      <p class="step-kicker">Ściąga symboli</p>
      <h1>Ikony</h1>
      <p class="sym-lead">Dotknij symbolu, by zobaczyć, co znaczy.</p>
      ${iconsLegendHtml()}
      <div class="actions">
        <button class="btn btn-primary" id="to-turn">Do tury</button>
        <button class="btn btn-secondary" id="to-lexicon">Leksykon szkół</button>
      </div>
    </section>
  `);
  appEl.querySelector("#to-turn").addEventListener("click", () => go("turn"));
  appEl.querySelector("#to-lexicon").addEventListener("click", () => go("lexicon"));
}

export function renderLexicon(c) {
  const { shell, go, appEl, activePlayer, escapeHtml } = c;
  const schoolId = activePlayer()?.schoolId;
  const mine = SCHOOL_SPECIALTIES.find((s) => s.id === schoolId);
  shell(`
    <section class="panel">
      <p class="step-kicker">Podstawka · przy stole</p>
      <h1>Leksykon</h1>
      ${
        mine
          ? `<p class="tip"><strong>Aktywny (${escapeHtml(activePlayer().name)}):</strong> ${mine.name}<br>${mine.body}<br><em>Wg poziomów:</em> ${mine.levels}</p>${schoolBoardScanHtml(mine)}`
          : ""
      }
      ${lexiconHtml()}
      <div class="actions">
        <button class="btn btn-primary" id="to-turn">Do tury</button>
        <button class="btn btn-secondary" id="to-sources">Źródła / FAQ</button>
      </div>
    </section>
  `);
  appEl.querySelector("#to-turn").addEventListener("click", () => go("turn"));
  appEl.querySelector("#to-sources").addEventListener("click", () => go("sources"));
}

export function renderSources(c) {
  const { shell, go, appEl } = c;
  shell(`
    <section class="panel">
      <p class="step-kicker">Weryfikacja zasad</p>
      <h1>Źródła, filmy, FAQ</h1>
      ${sourcesHtml()}
      <div class="actions">
        <button class="btn btn-primary" id="to-home">Wróć</button>
      </div>
    </section>
  `);
  appEl.querySelector("#to-home").addEventListener("click", () => go("home"));
}
