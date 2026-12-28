import * as homeViews from "./views/splash-home.js";
import * as boardView from "./views/board.js";
import * as turnView from "./views/turn.js";
import * as refViews from "./views/reference.js";
import {
  START_RESOURCES,
  PLAYER_LABELS,
  buildSetupSteps,
  buildPlayerBoardSteps,
  PLAYER_BOARD_SCAN_SRC,
  phase1AfterMove,
  phase2Choices,
  fightBranchHtml,
  fightMonster,
  FIGHT_WITCHER,
  meditate,
  phase3,
  LOCATION_ACTIONS,
  quickRef,
} from "./content.js";
import {
  bindSchoolActionDeckStep,
  playerBoardActionDeckMainHtml,
} from "./player-board-action-deck.js";
import { bindPlayerConsole } from "./player-console.js";
import { snapshotPlayer } from "./views/phase3.js";
import { bindSchoolTrophyStep, playerBoardTrophyMainHtml } from "./player-board-trophies.js";
import {
  bindPlayerBoardFigureStep,
  playerBoardFigureMainHtml,
} from "./player-board-figure-prep.js";
import {
  COMMON_ACTION_DECK_ASSET_V,
  COMMON_ACTION_DECK_BACK_SRC,
  COMMON_ACTION_DECK_CARD_COUNT,
  COMMON_ACTION_DECK_STACK_SIZE,
  ACTION_CARD_ASPECT_W,
  ACTION_CARD_ASPECT_H,
  commonActionCardFaceSrc,
} from "./school-action-deck-prep.js";
import { runScreenTransition } from "./screen-transition.js";
import { mapPawnsPrepPanelHtml } from "./map-setup-pawns.js";
import { schoolTrophyPrepScenario } from "./school-trophy-prep.js";
import { SCHOOLS, canonicalSchoolId, sourcesHtml } from "./sources.js";
import { lexiconHtml, SCHOOL_SPECIALTIES, ATTRIBUTE_TROPHIES } from "./lexicon.js";
import { ICO, SCHOOL_ICON, iconsLegendHtml, orderStartResourcesHtml } from "./icons.js";
import {
  defaultBoard,
  ensurePlayerTrack,
  noteReputationClaim,
  ensureReputationClaims,
  mapSvgHtml,
  monsterLevelStacksSvg,
  locationTokensAndFightDeckSvg,
  goldBankAndDiceSvg,
  mapToolbarHtml,
  selectedLocPanel,
  playerTrackerHtml,
  movePromptHtml,
  bindMapLocPopup,
  fatigueForReputation,
  phase3DrawHint,
  locById,
  neighborsOf,
  placeAtSchool,
  schoolStartId,
  monsterAt,
  monsterEncounterHtml,
  monstersPanelHtml,
  monsterOccupyingTerrain,
  monsterSpawnSlotHtml,
  monsterFightOutcomePlan,
  normalizeMonsterLevel,
  cycleMonsterTerrain,
  setMonsterTerrainByNumber,
  setMonsterTerrainLevel,
  chooseMonsterLevel,
  normalizeMonsterLevels,
  setMonsterForTerrain,
  sanitizeMonstersUniqueTerrain,
  locationsForTerrain,
  LOCATIONS,
} from "./board.js";
import {
  coachLeftShufflePadBox,
  mountCoachOverlays,
  measureActionDeckLipBox,
  measureSlotBoxInLayer,
  queryActionDeckSlot,
} from "./map/overlay-layer.js";
import {
  cardFitInLipRect,
  htmlCardFitVarsForLip,
  mainDeckSeatScaleForPortraitInLip,
} from "./map/card-field-spec.js";
import {
  mountMainDeckInForeignObject,
  unmountMainDeckToOverlay,
  isMainDeckSvgAnchored,
} from "./map/action-deck-mount.js";
import { setupExploreDecksHtml, setupPotionTrophyDecksHtml } from "./explore-deck-prep.js";
import {
  neighborPickerHtml,
  moveCostChooserHtml,
  applyMoveCost,
  locationActionGuideHtml,
  destinationPreviewHtml,
  mapLocPopupHtml,
} from "./guide.js";
import { dieFaceSvgHtml, DEMO_DIE_FACES } from "./die-faces.js";
import { initMusic, musicButtonHtml, bindMusicButtons } from "./music.js";
import { initScanZoom, initCardArtFallback, initCardHints } from "./zoom.js";
import {
  exploreDeckChooserHtml,
  exploreResolveHtml,
  resourceAdjustHtml,
  questArrivalHtml,
  turnSummaryHtml,
  ensureQuests,
  newQuestId,
} from "./quests.js";
import {
  ensureCombatTrack,
  applyStartResources,
  startResourcesFor,
  meditationStatus,
  phase2FightOptions,
  trailsHtml,
  attrsAdjustHtml,
  hasTrailForMonster,
  fieldChangeModalHtml,
  applyFieldChange,
  levelUpStatus,
  markTrain,
  ATTR_KEYS,
} from "./player-state.js";

const STORAGE_KEY = "wiedzmin-stary-swiat-helper-v4";
const UI_SCALE_KEY = "wiedzmin-stary-swiat-ui-scale";
const UI_SCALES = ["sm", "md", "lg"];

const appEl = document.getElementById("app");

function loadUiScale() {
  try {
    let raw = localStorage.getItem(UI_SCALE_KEY) || "md";
    if (raw === "xl") raw = "lg";
    return UI_SCALES.includes(raw) ? raw : "md";
  } catch {
    return "md";
  }
}

function applyUiScale(scale) {
  let next = scale === "xl" ? "lg" : scale;
  next = UI_SCALES.includes(next) ? next : "md";
  document.documentElement.setAttribute("data-ui-scale", next);
  try {
    localStorage.setItem(UI_SCALE_KEY, next);
  } catch {
    /* ignore */
  }
  return next;
}

applyUiScale(loadUiScale());

if (!window.__wiedzminKeysBound) {
  window.__wiedzminKeysBound = true;
  document.addEventListener("keydown", (e) => {
    if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target;
    const typing =
      tag &&
      ((tag.closest && tag.closest("textarea")) ||
        (tag.matches && tag.matches("input, textarea, select, [contenteditable=true]")));

    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !typing) {
      const group = appEl?.querySelector(".player-count");
      if (group) {
        e.preventDefault();
        const opts = [...group.querySelectorAll("[data-players]")];
        if (!opts.length) return;
        const cur = Math.max(
          0,
          opts.findIndex((el) => el.classList.contains("is-selected") || el.getAttribute("aria-checked") === "true")
        );
        const delta = e.key === "ArrowRight" ? 1 : -1;
        const next = opts[(cur + delta + opts.length) % opts.length];
        next?.click();
        return;
      }
    }

    if (e.key !== "Enter") return;
    if (typing) return;
    if (tag && tag.matches && tag.matches("button, [contenteditable=true]")) return;
    const primary =
      appEl?.querySelector(".flow-actions .btn-primary:not([disabled])") ||
      appEl?.querySelector(".btn-primary:not([disabled])") ||
      appEl?.querySelector("#next:not([disabled]), #pb-next:not([disabled]), #to-roster, #to-setup, #to-turn, #confirm-order, #deal-next");
    if (!primary) return;
    e.preventDefault();
    primary.click();
  });
}

function defaultState() {
  return {
    view: "home",
    players: 3,
    roster: [],
    activeIndex: 0,
    setupIndex: 0,
    playerBoardIndex: 0,
    turnNumber: 1,
    adventureStarted: false,
    savedAt: null,
    turn: {
      phase: "hub",
      screen: "hub",
      moveTo: null,
      moveCost: null,
      exploreDeck: null,
      fightResult: null,
    },
    board: defaultBoard(),
    orderDice: [],
  };
}

function isSolo() {
  return state.players === 1;
}

function normalizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== "object") return base;
  const players = Math.min(5, Math.max(1, Number(raw.players) || 3));
  const turn =
    raw.turn && typeof raw.turn === "object"
      ? {
          phase: String(raw.turn.phase || "hub"),
          screen: String(raw.turn.screen || "hub"),
          moveTo: raw.turn.moveTo ? String(raw.turn.moveTo) : null,
          moveCost: raw.turn.moveCost ? String(raw.turn.moveCost) : null,
          exploreDeck: raw.turn.exploreDeck ? String(raw.turn.exploreDeck) : null,
          exploreQuest: raw.turn.exploreQuest ? String(raw.turn.exploreQuest) : null,
          questTerrain: raw.turn.questTerrain ? String(raw.turn.questTerrain) : null,
          attrs: raw.turn.attrs && typeof raw.turn.attrs === "object" ? raw.turn.attrs : undefined,
          witcherResult: raw.turn.witcherResult && typeof raw.turn.witcherResult === "object"
            ? raw.turn.witcherResult
            : null,
          fightResult: raw.turn.fightResult && typeof raw.turn.fightResult === "object"
            ? raw.turn.fightResult
            : null,
        }
      : base.turn;
  const board =
    raw.board && typeof raw.board === "object"
      ? {
          ...defaultBoard(),
          ...raw.board,
          monsters: raw.board.monsters || {},
          movePrompt: raw.board.movePrompt || null,
          highlightFrom: raw.board.highlightFrom || null,
          tool: raw.board.tool === "player" ? "select" : raw.board.tool || "select",
        }
      : defaultBoard();
  // migracja Oxenfurt → Loc Ichaer; Mantikora → Behelt Nar
  if (board.monsters?.oxenfurt) {
    board.monsters["loc-ichaer"] = board.monsters.oxenfurt;
    delete board.monsters.oxenfurt;
  }
  if (board.monsters?.mantikora) {
    board.monsters["behelt-nar"] = board.monsters.mantikora;
    delete board.monsters.mantikora;
  }
  if (board.selectedLoc === "oxenfurt") board.selectedLoc = "loc-ichaer";
  if (board.selectedLoc === "mantikora") board.selectedLoc = "behelt-nar";
  sanitizeMonstersUniqueTerrain(board);
  if (!board.pendingMonsterLevel) board.pendingMonsterLevel = "I";
  if (!Array.isArray(board.repClaim) || board.repClaim.length !== 5) {
    board.repClaim = [null, null, null, null, null];
  }
  const roster = Array.isArray(raw.roster)
    ? raw.roster.map((p) => {
        const copy = { ...(p || {}) };
        if (copy.locationId === "oxenfurt") copy.locationId = "loc-ichaer";
        if (copy.locationId === "mantikora") copy.locationId = "behelt-nar";
        if (copy.trails && typeof copy.trails === "object") {
          for (const t of Object.keys(copy.trails)) {
            const slot = copy.trails[t];
            if (slot?.locId === "oxenfurt") slot.locId = "loc-ichaer";
            if (slot?.locId === "mantikora") slot.locId = "behelt-nar";
          }
        }
        if (copy.locationId && !locByIdSafe(copy.locationId)) copy.locationId = null;
        if (copy.schoolId) copy.schoolId = canonicalSchoolId(copy.schoolId);
        return copy;
      })
    : [];
  const views = new Set([
    "home",
    "roster",
    "playerboard",
    "order",
    "deal",
    "setup",
    "board",
    "turn",
    "ref",
    "icons",
    "lexicon",
    "sources",
  ]);
  roster.forEach((p) => ensureCombatTrack(ensurePlayerTrack(p)));
  ensureReputationClaims(board, roster);
  const turnNumber = Math.max(1, Math.min(999, Number(raw.turnNumber) || 1));
  const setupIndex = Math.max(0, Number(raw.setupIndex) || 0);
  const playerBoardIndex = Math.max(0, Number(raw.playerBoardIndex) || 0);
  const view = views.has(raw.view) ? raw.view : "home";
  const adventureStarted = Boolean(
    raw.adventureStarted ||
      (view !== "home" && view !== "splash") ||
      turnNumber > 1 ||
      setupIndex > 0 ||
      playerBoardIndex > 0 ||
      (Array.isArray(raw.orderDice) && raw.orderDice.length > 0)
  );
  const savedAt = Number(raw.savedAt) || null;
  return {
    ...base,
    view,
    players,
    roster,
    activeIndex: Math.max(0, Number(raw.activeIndex) || 0),
    setupIndex,
    playerBoardIndex,
    turnNumber,
    adventureStarted,
    fightsSeen: Boolean(raw.fightsSeen),
    savedAt,
    turn,
    board,
    orderDice: Array.isArray(raw.orderDice) ? raw.orderDice.map(Number) : [],
    pokerLog: Array.isArray(raw.pokerLog) ? raw.pokerLog.map(String) : [],
  };
}

function locByIdSafe(id) {
  return Boolean(locById(id));
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return normalizeState(raw);
  } catch {
    return defaultState();
  }
}

let saveTimer = null;
const state = loadState();
/** Splash tylko gdy nie ma rozpoczętej przygody — odświeżenie wraca do zapisanego ekranu. */
let bootGate = !state.adventureStarted;

function saveState({ immediate = false } = {}) {
  if (bootGate) return;
  clearTimeout(saveTimer);
  const write = () => {
    try {
      if (state.adventureStarted) state.savedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* quota / private mode */
    }
  };
  if (immediate) write();
  else saveTimer = setTimeout(write, 200);
}

function hasContinueSave() {
  return Boolean(state.adventureStarted);
}

function formatSavedAt(ts) {
  if (!ts) return "";
  try {
    return new Date(ts).toLocaleString("pl-PL", {
      dateStyle: "short",
      timeStyle: "short",
    });
  } catch {
    return "";
  }
}

function continueSummaryParts() {
  if (!hasContinueSave()) return null;
  const names = (state.roster || [])
    .slice(0, state.players)
    .map((p) => p?.name)
    .filter(Boolean);
  const who = names.length ? names.join(" · ") : playersLabel(state.players);
  const when = formatSavedAt(state.savedAt);
  const bits = [
    playersLabel(state.players),
    state.turnNumber > 1 ? `tura ${state.turnNumber}` : null,
    when ? `zapis ${when}` : null,
  ].filter(Boolean);
  return { who, bits: bits.join(" · ") };
}

function splashSchoolMedallionsHtml() {
  const schools = [
    ["wilk", "Wilk"],
    ["gryf", "Gryf"],
    ["niedzwiedz", "Niedźwiedź"],
    ["kot", "Kot"],
    ["zmija", "Żmija"],
    ["mantikora", "Mantikora"],
  ];
  return `
    <ul class="splash-medallions" aria-hidden="true">
      ${schools
        .map(
          ([id, label], i) => `
        <li class="splash-medal" style="--i:${i}">
          <span class="splash-medal-disc splash-medal-disc--${id}">
            <img class="school-art school-art--${id}" src="./img/schools/${id}.webp?v=11" alt="" width="96" height="96" decoding="async" />
          </span>
          <span>${label}</span>
        </li>`
        )
        .join("")}
    </ul>`;
}

let splashLeaving = false;

function leaveSplashThen(next) {
  if (splashLeaving) return;
  const root = appEl.querySelector(".splash-screen");
  const reduce =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!root || reduce) {
    next();
    return;
  }
  splashLeaving = true;
  root.classList.add("is-leaving");
  root.querySelectorAll("button").forEach((btn) => {
    btn.disabled = true;
  });
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    splashLeaving = false;
    root.removeEventListener("animationend", onEnd);
    next();
  };
  const onEnd = (event) => {
    if (event.target !== root) return;
    finish();
  };
  root.addEventListener("animationend", onEnd);
  window.setTimeout(finish, 420);
}

function startNewAdventure() {
  leaveSplashThen(() => {
    clearTimeout(saveTimer);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    Object.assign(state, defaultState());
    state.adventureStarted = true;
    state.view = "home";
    state.savedAt = Date.now();
    bootGate = false;
    saveState({ immediate: true });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function continueAdventure() {
  if (!hasContinueSave() || splashLeaving) return;
  leaveSplashThen(() => {
    if (!state.view || state.view === "splash") state.view = "home";
    bootGate = false;
    saveState({ immediate: true });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function goToTitle() {
  bootGate = true;
  clearTimeout(saveTimer);
  try {
    if (state.adventureStarted) {
      state.savedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    /* ignore */
  }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function ensureRoster() {
  const n = state.players;
  if (!Array.isArray(state.roster)) state.roster = [];
  if (!state.board) state.board = defaultBoard();
  while (state.roster.length < n) {
    const i = state.roster.length;
    const start = START_RESOURCES[n]?.[i] || { cards: 5, gold: 3 };
    const p = ensurePlayerTrack(
      {
        name: n === 1 ? "Ja" : `Gracz ${i + 1}`,
        schoolId: SCHOOLS[i % SCHOOLS.length].id,
      },
      start.cards,
      start.gold
    );
    placeAtSchool(p, { force: true });
    p._prevSchoolId = p.schoolId;
    state.roster.push(p);
  }
  if (state.roster.length > n) state.roster = state.roster.slice(0, n);
  state.roster.forEach((p, i) => {
    const start = START_RESOURCES[n]?.[i] || { cards: 5, gold: 3 };
    ensurePlayerTrack(p, start.cards, start.gold);
    ensureCombatTrack(p);
    if (!p.locationId) {
      placeAtSchool(p, { force: true });
      p._prevSchoolId = p.schoolId;
    }
  });
  if (state.activeIndex >= n) state.activeIndex = 0;
  if (state.board.placePlayer >= n) state.board.placePlayer = 0;
}

/** Po wyborze szkoły — pionek na startowej lokacji szkoły. */
function applySchoolStarts() {
  state.roster.forEach((p) => {
    const schoolChanged = p._prevSchoolId && p._prevSchoolId !== p.schoolId;
    if (!p.locationId || schoolChanged) {
      placeAtSchool(p, { force: true });
    }
    p._prevSchoolId = p.schoolId;
  });
}

function schoolById(id) {
  return SCHOOLS.find((s) => s.id === id) || SCHOOLS[0];
}

function activePlayer() {
  ensureRoster();
  return state.roster[state.activeIndex] || state.roster[0];
}

function playerLabel(p) {
  const school = schoolById(p.schoolId);
  return `${p.name} · ${school.short}`;
}

function setPlayers(n, { rerender = true } = {}) {
  if (state.players === n && !rerender) return;
  state.players = n;
  state.setupIndex = 0;
  state.activeIndex = 0;
  ensureRoster();
  saveState();
  if (rerender) render();
}

function leavePanelThen(next, { direction = "forward" } = {}) {
  runScreenTransition(next, { direction });
}

let cameFromTurn = false;
function go(view, extras = {}, { direction = "forward", animate = true } = {}) {
  const apply = () => {
    if (view === "turn") cameFromTurn = true;
    else if (["home", "roster", "order", "deal", "setup", "playerboard"].includes(view)) cameFromTurn = false;
    state.view = view;
    Object.assign(state, extras);
    if (view !== "splash") state.adventureStarted = true;
    saveState({ immediate: true });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (!animate) {
    apply();
    return;
  }
  runScreenTransition(apply, { direction });
}

function goBack(view, extras = {}) {
  go(view, extras, { direction: "back" });
}

function transitionRender(mutate, { direction = "forward" } = {}) {
  runScreenTransition(() => {
    mutate();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, { direction });
}

function viewCtx() {
  return { appEl, shell, go, isSolo, activePlayer, escapeHtml, startNewAdventure };
}

/* Ponowne rysowanie TEGO SAMEGO ekranu (klik w mapę, licznik, poziom potwora…) nie może wyglądać jak odświeżenie strony:
   zachowujemy pozycję przewijania i wyciszamy animacje wejścia, które inaczej odtwarzałyby się od nowa. */
let _lastRenderKey = null;
function render() {
  const key = `${state.view}|${state.turn?.phase || ""}|${state.turn?.screen || ""}|${state.setupIndex}|${state.playerBoardIndex}|${bootGate ? 1 : 0}`;
  const same = key === _lastRenderKey && !bootGate;
  _lastRenderKey = key;
  if (!same) {
    renderCore();
    return;
  }
  const y = window.scrollY;
  const panel = document.querySelector(".board-panel, .turn-hud .th-body");
  const py = panel ? panel.scrollTop : 0;
  const root = document.documentElement;
  root.classList.add("is-rerender");
  renderCore();
  window.scrollTo({ top: y, behavior: "instant" });
  const np = document.querySelector(".board-panel, .turn-hud .th-body");
  if (np && py) np.scrollTop = py;
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("is-rerender")));
}

function renderCore() {
  if (bootGate) {
    homeViews.renderSplash();
    return;
  }
  ensureRoster();
  if (state.view === "home") homeViews.renderHome();
  else if (state.view === "roster") homeViews.renderRoster();
  else if (state.view === "playerboard") (SKIP_PLAYER_BOARD_PREP ? finishPlayerBoardPrep() : renderPlayerBoard());
  else if (state.view === "order") renderOrder();
  else if (state.view === "deal") finishPlayerBoardPrep(); /* zapisany stary ekran „Dobierz karty i złoto” → od razu układanie */
  else if (state.view === "setup") renderSetup();
  else if (state.view === "board") boardView.renderBoard();
  else if (state.view === "turn") turnView.renderTurn();
  else if (state.view === "ref") refViews.renderRef(viewCtx());
  else if (state.view === "icons") refViews.renderIcons(viewCtx());
  else if (state.view === "lexicon") refViews.renderLexicon(viewCtx());
  else if (state.view === "sources") refViews.renderSources(viewCtx());
  else homeViews.renderHome();
}

function schoolIcon(schoolId) {
  const fn = SCHOOL_ICON[schoolId] || ICO.specialty;
  return fn();
}

function playersLabel(n) {
  if (n === 1) return "Solo";
  return `${n} graczy`;
}

let doorClipSeq = 0;

/** Ikona wyjścia na ekran startowy: średniowieczne drzwi otwierane przy hover / fokusie / dotyku. */
function exitDoorHtml() {
  const clipId = `wp-door-clip-${++doorClipSeq}`;
  return `<button type="button" class="wp-door-btn" id="to-title" title="Wróć do ekranu startowego" aria-label="Wyjście">
    <span class="wp-door" aria-hidden="true">
      <span class="wp-door-opening">
        <span class="wp-door-leaf">
          <svg viewBox="0 0 64 100" width="100%" height="100%" shape-rendering="geometricPrecision" focusable="false">
            <defs><clipPath id="${clipId}"><path d="M0,100 L0,32 A32,32 0 0,1 64,32 L64,100 Z"/></clipPath></defs>
            <g clip-path="url(#${clipId})">
              <rect width="64" height="100" fill="#5b3a29"/>
              <line x1="16" y1="0" x2="16" y2="100" stroke="#3a2217" stroke-width="1.5"/>
              <line x1="32" y1="0" x2="32" y2="100" stroke="#3a2217" stroke-width="1.5"/>
              <line x1="48" y1="0" x2="48" y2="100" stroke="#3a2217" stroke-width="1.5"/>
              <rect x="0" y="36" width="52" height="5" fill="#2d2f33"/>
              <rect x="0" y="74" width="52" height="5" fill="#2d2f33"/>
              <circle cx="8" cy="38.5" r="1.3" fill="#6b7078"/><circle cx="24" cy="38.5" r="1.3" fill="#6b7078"/><circle cx="44" cy="38.5" r="1.3" fill="#6b7078"/>
              <circle cx="8" cy="76.5" r="1.3" fill="#6b7078"/><circle cx="24" cy="76.5" r="1.3" fill="#6b7078"/><circle cx="44" cy="76.5" r="1.3" fill="#6b7078"/>
              <circle cx="49" cy="56" r="4" fill="#222" stroke="#555" stroke-width="1"/>
              <circle cx="49" cy="60" r="5" fill="none" stroke="#9aa0a6" stroke-width="2"/>
            </g>
            <path d="M0,100 L0,32 A32,32 0 0,1 64,32 L64,100 Z" fill="none" stroke="#2c1a11" stroke-width="2"/>
          </svg>
        </span>
      </span>
      <svg class="wp-door-frame" viewBox="0 0 96 120" width="100%" height="100%" focusable="false">
        <path d="M6,120 L6,46 A42,42 0 0,1 90,46 L90,120 L79,120 L79,46 A31,31 0 0,0 17,46 L17,120 Z" fill="#6e7075" stroke="#2c2d30" stroke-width="2"/>
        <line x1="6" y1="70" x2="17" y2="70" stroke="#2c2d30" stroke-width="1.5"/><line x1="6" y1="95" x2="17" y2="95" stroke="#2c2d30" stroke-width="1.5"/>
        <line x1="79" y1="70" x2="90" y2="70" stroke="#2c2d30" stroke-width="1.5"/><line x1="79" y1="95" x2="90" y2="95" stroke="#2c2d30" stroke-width="1.5"/>
        <line x1="48" y1="4" x2="48" y2="15" stroke="#2c2d30" stroke-width="1.5"/>
        <line x1="25" y1="12" x2="31" y2="21" stroke="#2c2d30" stroke-width="1.5"/><line x1="71" y1="12" x2="65" y2="21" stroke="#2c2d30" stroke-width="1.5"/>
        <rect x="2" y="113" width="92" height="7" rx="1" fill="#525459" stroke="#2c2d30" stroke-width="2"/>
      </svg>
    </span>
  </button>`;
}

let lastShellView = null;
function shell(inner) {
  if (state.view === "turn") cameFromTurn = true;
  const scale = loadUiScale();
  appEl.innerHTML = `
    <header class="topbar">
      <div class="brand-row">
        <div class="brand">
          Wiedźmin: Stary Świat
          ${isSolo() ? `<small>Solo</small>` : ""}
        </div>
        ${exitDoorHtml()}
      </div>
      <div class="top-actions">
        ${(() => {
          const canBack = state.view !== "turn" && (cameFromTurn || state.turnNumber > 1) && ["board", "ref", "icons", "lexicon", "sources"].includes(state.view);
          // W widoku Stół przycisk „Stół” zamienia się w „Wróć do tury” (to samo miejsce, krótka animacja).
          const swapped = state.view === "board" && canBack;
          const flip = swapped && lastShellView !== "board" ? " nav-flip" : "";
          lastShellView = state.view;
          const items = swapped
            ? [["turn", "Wróć do tury", flip]]
            : [...(canBack ? [["turn", "Wróć do tury", ""]] : []), ["board", "Stół", ""]];
          return items
            .map(
              ([id, label, extra]) =>
                `<button class="btn btn-ghost ${state.view === id || swapped ? "nav-active" : ""}${extra}" data-nav="${id}">${label}</button>`
            )
            .join("");
        })()}
        ${musicButtonHtml()}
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
    </header>
    ${inner}
    <p class="footer-note">Fanowski przewodnik · Muzyka i odgłosy karczmy: RandomMind, PagDev, SSE Library, The Designer’s Choice — CC0</p>
  `;

  bindMusicButtons(appEl);
  appEl.querySelectorAll("[data-ui-scale]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyUiScale(btn.getAttribute("data-ui-scale"));
      render();
    });
  });

  const exitBtn = appEl.querySelector("#to-title");
  exitBtn?.addEventListener("click", () => {
    if (exitBtn.classList.contains("is-open")) return;
    // Drzwi otwierają się też przy dotyku (brak hover na telefonie); wyjście dopiero po chwili animacji.
    exitBtn.classList.add("is-open");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) goToTitle();
    else setTimeout(goToTitle, 260);
  });

  appEl.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      go(btn.getAttribute("data-nav"));
    });
  });
}



function schoolArtSrc(id) {
  return `./img/schools/${id}.webp?v=11`;
}


function playerBoardStepIndex(steps, stepId) {
  const i = steps.findIndex((s) => s.id === stepId);
  return i >= 0 ? i : Math.max(0, steps.length - 1);
}

function finishPlayerBoardPrep() {
  runScreenTransition(() => {
    applyStartResources(state.roster, state.players, { force: true });
    state.setupIndex = 0;
    _setupEnterBoard = true;
    state.view = "setup";
    saveState({ immediate: true });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, { direction: "forward" });
}

function renderPlayerBoard() {
  ensureRoster();
  const steps = buildPlayerBoardSteps({ playerCount: state.players, solo: isSolo() });
  const index = Math.min(state.playerBoardIndex, steps.length - 1);
  const step = steps[index];
  const isLast = index >= steps.length - 1;
  const isDeckStep = step.id === "deck";
  const isFigureStep = step.id === "figure-ring";

  const boardSrc = step.boardImg || PLAYER_BOARD_SCAN_SRC;
  const boardV = step.boardVer ?? 5;
  const overlaySrc = step.boardOverlayImg || "";
  const overlayV = step.boardOverlayVer ?? boardV;
  const overlayPulse = step.boardOverlayPulse !== false && Boolean(overlaySrc);
  const trophyStep = Boolean(step.schoolTrophyPrep);
  const actionDeckStep = Boolean(step.schoolActionDeckPrep);
  const figureStep = Boolean(step.figurePrep);
  const active = activePlayer();
  const schoolId = canonicalSchoolId(active?.schoolId);
  const school = schoolById(schoolId);
  const trophySc = trophyStep ? schoolTrophyPrepScenario(state.players) : null;
  shell(`
    <section class="panel player-board-screen" data-pb-focus="${escapeAttr(step.focus)}" data-pb-step="${escapeAttr(step.id || "")}">
      <div class="player-board-stack${
        step.minimal
          ? " player-board-stack--hero-mat"
          : trophyStep
            ? " player-board-stack--trophies"
            : actionDeckStep
              ? " player-board-stack--action-deck"
              : figureStep
                ? " player-board-stack--figure"
                : " player-board-stack--coach"
      }">
        <header class="player-board-head">
          <h1>Przygotuj planszetkę</h1>
          <div class="home-hero-rule" aria-hidden="true"></div>
        </header>

        <div class="player-board-main">
          ${
            trophyStep
              ? playerBoardTrophyMainHtml({
                  boardSrc,
                  boardV,
                  schoolId,
                  playerCount: state.players,
                })
              : actionDeckStep
                ? playerBoardActionDeckMainHtml({
                    boardSrc,
                    boardV,
                  })
                : figureStep
                  ? playerBoardFigureMainHtml({
                      schoolId,
                      schoolName: school.name,
                      playerName: active?.name || "",
                      playerSlot: state.activeIndex + 1,
                      solo: isSolo(),
                    })
                  : `
          <div class="player-board-stage" data-focus="${escapeAttr(step.focus)}" aria-live="polite">
            ${step.minimal ? "" : `<span class="player-board-focus" aria-hidden="true"></span>`}
            <figure class="player-board-scan" id="player-board-scan">
              <div class="player-board-scan__stack">
                <img
                  class="player-board-scan__img"
                  src="${boardSrc}?v=${boardV}"
                  alt=""
                  width="1024"
                  height="425"
                  loading="eager"
                  decoding="async"
                />
                ${
                  overlaySrc
                    ? `<img
                  class="player-board-scan__overlay${overlayPulse ? " player-board-scan__overlay--pulse" : ""}"
                  src="${overlaySrc}?v=${overlayV}"
                  alt=""
                  width="1024"
                  height="425"
                  loading="eager"
                  decoding="async"
                  aria-hidden="true"
                />`
                    : ""
                }
              </div>
              ${step.boardCap ? `<figcaption class="player-board-scan__cap">${escapeHtml(step.boardCap)}</figcaption>` : ""}
            </figure>
          </div>

          ${
            step.minimal
              ? ""
              : `<div class="player-board-step">
            <h2 class="player-board-step__title">${escapeHtml(step.title)}</h2>
            <p class="player-board-step__body">${step.body}</p>
            ${step.hint ? `<p class="tip player-board-step__hint">${step.hint}</p>` : ""}
          </div>`
          }`
          }
        </div>

        <div class="actions flow-actions">
          <button type="button" class="btn btn-secondary" id="pb-prev">Wstecz</button>
          <button type="button" class="btn btn-primary" id="pb-next">Dalej</button>
        </div>
      </div>
    </section>
  `);

  const stackEl = appEl.querySelector(".player-board-stack");
  const nextBtn = appEl.querySelector("#pb-next");
  if (trophyStep && stackEl && trophySc) {
    bindSchoolTrophyStep(stackEl, { pickCount: trophySc.pickCount });
  }
  if (actionDeckStep && stackEl) {
    bindSchoolActionDeckStep(stackEl);
  }
  if (figureStep && stackEl) {
    bindPlayerBoardFigureStep(stackEl);
  }

  const scanFig = appEl.querySelector("#player-board-scan");
  const scanImg = scanFig?.querySelector(".player-board-scan__img");
  if (scanFig && scanImg) {
    scanFig.classList.remove("is-missing");
    scanImg.addEventListener(
      "error",
      () => {
        scanFig.classList.add("is-missing");
      },
      { once: true }
    );
    const overlayImg = scanFig.querySelector(".player-board-scan__overlay");
    if (overlayImg) {
      overlayImg.addEventListener(
        "error",
        () => {
          overlayImg.remove();
        },
        { once: true }
      );
    }
  }

  appEl.querySelector("#pb-prev").addEventListener("click", () => {
    if (isFigureStep) {
      goBack("deal");
      return;
    }
    if (index === 0) {
      goBack(isSolo() ? "roster" : "order");
      return;
    }
    transitionRender(() => {
      state.playerBoardIndex = index - 1;
    }, { direction: "back" });
  });

  appEl.querySelector("#pb-next").addEventListener("click", () => {
    if (isDeckStep) {
      go("deal");
      return;
    }
    if (isLast) {
      finishPlayerBoardPrep();
      return;
    }
    transitionRender(() => {
      state.playerBoardIndex = index + 1;
    });
  });
}

/** Aktualizacja tożsamości w slocie (numer i karty/złoto zostają — zależą od miejsca). */
function paintOrderItem(el, player) {
  const sid = player.schoolId || SCHOOLS[0].id;
  const medal = el.querySelector(".order-medal");
  if (medal && medal.dataset.schoolId !== sid) {
    medal.dataset.schoolId = sid;
    const img = medal.querySelector("img");
    if (img) {
      img.draggable = false;
      if (img.dataset.schoolId !== sid) {
        img.dataset.schoolId = sid;
        img.src = schoolArtSrc(sid);
      }
    }
  }
  const nameEl = el.querySelector(".order-name");
  if (nameEl) nameEl.textContent = player.name || "";
  const schoolEl = el.querySelector(".order-school");
  if (schoolEl) schoolEl.textContent = schoolById(sid).short;
}

/**
 * FLIP tylko na medalionach (compositor: translate3d).
 * Wzorzec: batch reads → writes → rAF → batch lasts → animate
 * (github.com/iart-ai/web-animation-skills · aerotwist FLIP).
 */
function applyOrderRoster(list, nextRoster) {
  const items = [...list.querySelectorAll(".order-item")];
  const prevRoster = state.roster;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) READ — pozycje graczy, którzy się ruszą
  const firsts = new Map();
  const movers = [];
  for (let i = 0; i < items.length; i++) {
    const player = nextRoster[i];
    if (player === prevRoster[i]) continue;
    const fromIdx = prevRoster.indexOf(player);
    const fromMedal = fromIdx >= 0 ? items[fromIdx].querySelector(".order-medal") : null;
    if (fromMedal) firsts.set(player, fromMedal.getBoundingClientRect());
    movers.push({ el: items[i], player, i });
  }

  state.roster = nextRoster;
  state.orderDice = [];
  if (!movers.length) {
    saveState();
    return;
  }

  // 2) WRITE — tylko zmienione sloty; ukryj imię/szkołę od razu
  const painted = movers.map(({ el, player }) => {
    el.classList.remove("dragging", "is-drop-target");
    el.classList.add("is-settling");
    paintOrderItem(el, player);
    return { el, player, medal: el.querySelector(".order-medal") };
  });
  saveState();

  const reveal = (el, medal) => {
    el.classList.remove("is-settling");
    if (medal) {
      medal.style.zIndex = "";
      medal.style.willChange = "";
    }
  };

  if (reduce) {
    painted.forEach(({ el, medal }) => reveal(el, medal));
    return;
  }

  // 3–4) po layoucie: READ lasts, potem WRITE animate (bez thrashingu)
  requestAnimationFrame(() => {
    const runs = [];
    for (const m of painted) {
      const f = firsts.get(m.player);
      if (!m.medal || !f) {
        reveal(m.el, m.medal);
        continue;
      }
      const last = m.medal.getBoundingClientRect();
      const dx = f.left - last.left;
      const dy = f.top - last.top;
      if (!dx && !dy) {
        reveal(m.el, m.medal);
        continue;
      }
      runs.push({ ...m, dx, dy });
    }

    for (const m of runs) {
      m.medal.getAnimations().forEach((a) => a.cancel());
      m.medal.style.willChange = "transform";
      m.medal.style.zIndex = "6";
      const anim = m.medal.animate(
        [
          { transform: `translate3d(${m.dx}px, ${m.dy}px, 0)` },
          { transform: "translate3d(0, 0, 0)" },
        ],
        { duration: 300, easing: "cubic-bezier(0.2, 0, 0, 1)" }
      );
      anim.finished.then(() => reveal(m.el, m.medal)).catch(() => reveal(m.el, m.medal));
    }
  });
}

/** Ogólne ekrany „Przygotuj planszetkę” (kod zostaje) są pominięte: to samo pokazuje „Układa: Gracz N” dla szkoły każdego gracza. */
const SKIP_PLAYER_BOARD_PREP = true;

function renderOrder() {
  ensureRoster();
  if (isSolo()) {
    go("playerboard");
    return;
  }

  shell(`
    <section class="turn-hud start-hud order-screen">
      <div class="th-bar">
        <div class="th-who"><strong>Kto pierwszy?</strong></div>
        <button type="button" class="btn btn-secondary btn-roster-dice" id="order-dice" style="margin-left:auto" title="Wylosuj kolejność" aria-label="Wylosuj kolejność">${ICO.dice()} Losuj kolejność</button>
      </div>
      <p class="th-hint">Przeciągnij tarczę szkoły albo losuj. Pierwszy gracz wybiera teren drugiego potwora i przygotowuje się ostatni.</p>
      <div class="th-body sh-center">
        <ul class="order-list sh-order" id="order-list" data-count="${state.roster.length}" style="--order-cols:${state.roster.length}">
          ${state.roster
            .map((p, i) => {
              const res = startResourcesFor(state.players, i);
              const sid = p.schoolId || SCHOOLS[0].id;
              return `
              <li class="order-item sh-order-item" data-idx="${i}">
                <span class="sh-order-pos">${i === 0 ? "Pierwszy" : i + 1}</span>
                <span class="order-medal sh-big-medal" data-school-id="${sid}" title="Przeciągnij albo dotknij tarczy, potem miejsca docelowego">
                  <img data-school-id="${sid}" src="${schoolArtSrc(sid)}" alt="" decoding="async" draggable="false" />
                </span>
                <strong class="order-name">${escapeHtml(p.name)}</strong>
                <span class="order-school">${escapeHtml(schoolById(sid).short)}</span>
                ${orderStartResourcesHtml(res.cards, res.gold, { cardHeight: 90, coinSize: 44 })}
              </li>`;
            })
            .join("")}
        </ul>
      </div>
      <div class="th-actions">
        <button type="button" class="btn btn-secondary" id="back-roster">Wstecz</button>
        <button type="button" class="btn btn-primary" id="confirm-order">Dalej</button>
      </div>
    </section>
  `);

  const list = appEl.querySelector("#order-list");
  // Przeciąganie na wskaźnikach (mysz + dotyk) oraz „dotknij tarczę, potem miejsce”.
  let selected = null;
  const clearMarks = () => list.querySelectorAll(".order-item").forEach((el) => el.classList.remove("is-drop-target", "dragging", "is-selected"));
  const moveTo = (from, to) => {
    if (from === null || from === to) return;
    const next = [...state.roster];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    selected = null;
    applyOrderRoster(list, next);
  };
  const itemAt = (x, y) => document.elementFromPoint(x, y)?.closest?.(".order-item");
  list.addEventListener("dragstart", (e) => e.preventDefault());
  list.addEventListener("pointerdown", (e) => {
    const medal = e.target.closest?.(".order-medal");
    if (!medal) return;
    const fromItem = medal.closest(".order-item");
    const from = Number(fromItem.dataset.idx);
    const sx = e.clientX, sy = e.clientY;
    let ghost = null, moving = false;
    try { medal.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    const onMove = (ev) => {
      if (!moving && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
        moving = true;
        fromItem.classList.add("dragging");
        ghost = medal.cloneNode(true);
        ghost.style.cssText = "position:fixed;z-index:9999;pointer-events:none;opacity:.9;transform:translate(-50%,-50%);width:" + medal.offsetWidth + "px";
        document.body.appendChild(ghost);
      }
      if (!moving) return;
      ev.preventDefault();
      ghost.style.left = ev.clientX + "px";
      ghost.style.top = ev.clientY + "px";
      const over = itemAt(ev.clientX, ev.clientY);
      list.querySelectorAll(".order-item.is-drop-target").forEach((el) => { if (el !== over) el.classList.remove("is-drop-target"); });
      if (over && over !== fromItem) over.classList.add("is-drop-target");
    };
    const end = (ev, cancelled) => {
      medal.removeEventListener("pointermove", onMove);
      medal.removeEventListener("pointerup", onUp);
      medal.removeEventListener("pointercancel", onCancel);
      ghost?.remove();
      const over = !cancelled && moving ? itemAt(ev.clientX, ev.clientY) : null;
      clearMarks();
      if (moving) {
        if (over) moveTo(from, Number(over.dataset.idx));
        return;
      }
      if (cancelled) return;
      // zwykłe dotknięcie: zaznacz tarczę, drugie dotknięcie innej przenosi tam
      if (selected === null) { selected = from; fromItem.classList.add("is-selected"); }
      else if (selected === from) selected = null;
      else moveTo(selected, from);
    };
    const onUp = (ev) => end(ev, false);
    const onCancel = (ev) => end(ev, true);
    medal.addEventListener("pointermove", onMove);
    medal.addEventListener("pointerup", onUp);
    medal.addEventListener("pointercancel", onCancel);
  });
  // dotknięcie karty gracza (poza tarczą), gdy jakaś tarcza jest zaznaczona = przenieś tam
  list.addEventListener("click", (e) => {
    if (selected === null || e.target.closest(".order-medal")) return;
    const item = e.target.closest(".order-item");
    if (item) moveTo(selected, Number(item.dataset.idx));
  });

  appEl.querySelector("#order-dice")?.addEventListener("click", () => {
    const btn = appEl.querySelector("#order-dice");
    if (btn) {
      btn.classList.remove("is-rolling");
      void btn.offsetWidth;
      btn.classList.add("is-rolling");
    }
    if (state.roster.length < 2) return;
    const next = [...state.roster];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    applyOrderRoster(list, next);
  });

  appEl.querySelector("#back-roster").addEventListener("click", () => {
    goBack("roster");
  });
  appEl.querySelector("#confirm-order").addEventListener("click", () => {
    state.activeIndex = 0;
    state.playerBoardIndex = 0;
    state.orderDice = [];
    saveState();
    go("playerboard");
  });
}


function escapeAttr(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

let _setupEnterBoard = false;
let _setupEnterCoach = false;
/** Po animacji wprowadzenia wspólnej talii na mapie (faza coach 0). */
let _setupMainDeckPlaced = false;
/** 0..8 jak wcześniej; 9 = żetony obszaru na polach kart; 10 = potwory na kartach + mapie */
let _setupDeckCoachPhase = 0;
const SETUP_DECK_COACH_LAST = 8;
let _setupCoachRestored = false;
/** Od góry przy lewej kolumnie: las → woda → góry */
const SETUP_CARD_TOKEN_TERRAINS = ["forest", "mountain", "water"];
let _coachBindGen = 0;
let _coachResizeAbort = null;

/** Od dołu prawej kolumny: 12 = dół, potem 11, 10 (zgodnie z zasadami setupu). */
const SETUP_POOL_ZERO_SLOTS = [12, 11, 10];
/** Trzecie pole od dołu — tu karta koszt ≠ 0 wraca na stos. */
const SETUP_POOL_ZERO_EXCHANGE_SLOT = 10;
/** Faza 1: trzecia odkrywa koszt 2, wraca na stos, czwarte losowanie = 0 */
const SETUP_POOL_ZERO_DEAL_COSTS = [0, 0, 2];
const SETUP_POOL_ZERO_FINAL_COSTS = [0, 0, 0];
/** Od dołu prawej kolumny: 9 = 4. pole, potem 8, 7 (jak faza 1: od najniższego w górę). */
const SETUP_POOL_REST_SLOTS = [9, 8, 7];
/** Faza 2: dowolny koszt (demo: 1, 2, 1). */
const SETUP_POOL_REST_DEAL_COSTS = [1, 2, 1];
/** Lewa kolumna 6 pól — od dołu: zdarzenia, ostępy, miasta */
const SETUP_EXPLORE_DECKS = [
  { slot: 3, id: "city", name: "Miasta", art: "./img/explore/city.webp" },
  { slot: 4, id: "wilds", name: "Dzikie ostępy", art: "./img/explore/wilds.webp" },
  { slot: 5, id: "events", name: "Zdarzenia", art: "./img/explore/events.webp" },
];
const SETUP_EXPLORE_SLOTS = SETUP_EXPLORE_DECKS.map((d) => d.slot);

/** Kroki przygotowania przed ekranem „Potwory na start”. */
const SETUP_PREP_BEFORE_MONSTERS = new Set(["intro", "board", "action-deck"]);

function leaveCoachThen(next, { keepDeals = false } = {}) {
  const coach = appEl.querySelector(".setup-coach");
  const reduce =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!coach || reduce) {
    next();
    return;
  }
  if (coach.classList.contains("is-leaving")) {
    window.setTimeout(next, keepDeals ? 160 : 280);
    return;
  }
  coach.classList.add("is-leaving");
  if (!keepDeals) {
    appEl.querySelector(".setup-head h1")?.classList.add("is-title-leaving");
  }
  appEl
    .querySelectorAll(
      ".map-card-slot.is-coach-target, .map-token-slot.is-coach-target, .map-monster-token.is-coach-target, .map-loc-token-stack.is-coach-target, .map-gold-bank.is-coach-target, .map-dice-tray.is-coach-target, .map-die-slot.is-coach-target, .map-node.is-coach-target"
    )
    .forEach((el) => {
      el.classList.add("is-coach-leaving");
    });
  if (!keepDeals) {
    appEl.querySelectorAll(".setup-deal").forEach((el) => el.classList.add("is-leaving"));
  }
  window.setTimeout(next, keepDeals ? 140 : 260);
}

function setPoolDealCardCost(card, cost) {
  const el = card?.querySelector(".setup-deal-card__cost");
  if (el) el.textContent = String(cost);
  card?.setAttribute("data-pool-cost", String(cost));
  const deal = Number(card?.getAttribute("data-deal"));
  const img = card?.querySelector(".setup-deal-card__face--action-front img");
  if (img) {
    const src = commonActionCardFaceSrc(cost, deal);
    img.src = `${src}?v=${COMMON_ACTION_DECK_ASSET_V}`;
  }
}

function mapBoardFaceBoundsEl(preview) {
  return (
    preview.querySelector(".map-board-face") ||
    preview.querySelector(".map-board-face-mist")
  );
}

function syncZeroPoolPreviewToBoardFace(host, preview) {
  const mapWrap = preview.querySelector(".map-wrap");
  const face = mapBoardFaceBoundsEl(preview);
  if (!mapWrap || !face || !host) return;
  const faceBox = face.getBoundingClientRect();
  const wrapBox = mapWrap.getBoundingClientRect();
  host.style.left = `${faceBox.left - wrapBox.left}px`;
  host.style.top = `${faceBox.top - wrapBox.top}px`;
  host.style.width = `${faceBox.width}px`;
  host.style.height = `${faceBox.height}px`;
}

function ensureZeroPoolSlotPreviewHost(preview) {
  document.getElementById("setup-pool-slot-preview")?.remove();
  const mapWrap = preview.querySelector(".map-wrap") || preview;
  let host = mapWrap.querySelector("#setup-pool-slot-preview");
  if (!host) {
    mapWrap.insertAdjacentHTML(
      "beforeend",
      `<div id="setup-pool-slot-preview" class="setup-pool-slot-preview setup-pool-slot-preview--board-face" hidden>
        <div class="setup-pool-slot-preview__scrim" aria-hidden="true"></div>
        <div class="setup-pool-slot-preview__panel">
          <div class="setup-pool-slot-preview__body"></div>
        </div>
      </div>`
    );
    host = mapWrap.querySelector("#setup-pool-slot-preview");
  }
  return host;
}

function addZeroPoolSlotHitArea(slotG) {
  if (!slotG || slotG.querySelector(".map-card-slot-hit")) return;
  const well = slotG.querySelector(".map-card-slot-well");
  if (!well) return;
  const x = Number(well.getAttribute("x"));
  const y = Number(well.getAttribute("y"));
  const w = Number(well.getAttribute("width"));
  const h = Number(well.getAttribute("height"));
  if (![x, y, w, h].every(Number.isFinite)) return;
  const pad = 2.4;
  const hit = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  hit.setAttribute("class", "map-card-slot-hit");
  hit.setAttribute("x", String(x - pad));
  hit.setAttribute("y", String(y - pad));
  hit.setAttribute("width", String(w + pad * 2));
  hit.setAttribute("height", String(h + pad * 2));
  hit.setAttribute("fill", "rgba(0,0,0,0.001)");
  hit.setAttribute("pointer-events", "all");
  slotG.appendChild(hit);
}

function poolPreviewCardImg(cost, dealIndex) {
  const src = commonActionCardFaceSrc(cost, dealIndex);
  return `<img class="setup-pool-slot-preview__card" src="${src}?v=${COMMON_ACTION_DECK_ASSET_V}" alt="" decoding="async" />`;
}

const ZERO_POOL_PREVIEW_HIDE_MS = 420;

function bindPoolSlotPreviews(preview, poolSlots, slotOrder, dealRootId, { renderBody, exchangeSlotId, signal, extraSlots = [] }) {
  const host = ensureZeroPoolSlotPreviewHost(preview);
  const body = host.querySelector(".setup-pool-slot-preview__body");
  const panel = host.querySelector(".setup-pool-slot-preview__panel");
  const dealRoot = preview.querySelector(dealRootId);
  let hideTimer = 0;
  let activeSlotId = null;

  const poolDealAnimating = () =>
    Boolean(
      dealRoot?.classList.contains("is-flying") ||
        dealRoot?.classList.contains("is-seating")
    );

  const hide = () => {
    if (poolDealAnimating() && host.dataset.previewPinned === "1") return;
    host.hidden = true;
    host.classList.remove("setup-pool-slot-preview--exchange");
    delete host.dataset.previewPinned;
    activeSlotId = null;
    [...poolSlots, ...extraSlots.map((e) => e.slot)].forEach((s) => s?.classList.remove("is-coach-pool-previewing"));
  };

  const cancelHide = () => {
    window.clearTimeout(hideTimer);
    hideTimer = 0;
  };

  const scheduleHide = () => {
    if (poolDealAnimating()) return;
    cancelHide();
    hideTimer = window.setTimeout(() => {
      if (poolDealAnimating()) return;
      hide();
    }, ZERO_POOL_PREVIEW_HIDE_MS);
  };

  const canOpenPreview = (fromEl) => {
    if (poolDealAnimating()) {
      return !host.hidden && Boolean(activeSlotId);
    }
    if (
      fromEl?.classList?.contains("setup-deal-card--pool") &&
      !fromEl.classList.contains("is-settled")
    ) {
      return false;
    }
    return true;
  };

  const show = (slotEl) => {
    const slotId = Number(slotEl.getAttribute("data-slot"));
    if (poolDealAnimating() && !host.hidden && activeSlotId === String(slotId)) {
      cancelHide();
      return;
    }
    if (poolDealAnimating() && host.hidden) return;
    host.classList.toggle(
      "setup-pool-slot-preview--exchange",
      exchangeSlotId != null && slotId === exchangeSlotId
    );
    const html = renderBody(slotId);
    if (!html) return;
    body.innerHTML = html;
    activeSlotId = String(slotId);
    [...poolSlots, ...extraSlots.map((e) => e.slot)].forEach((s) => s?.classList.remove("is-coach-pool-previewing"));
    slotEl.classList.add("is-coach-pool-previewing");
    host.hidden = false;
    host.dataset.previewPinned = "1";
    syncZeroPoolPreviewToBoardFace(host, preview);
    requestAnimationFrame(() => syncZeroPoolPreviewToBoardFace(host, preview));
  };

  /* extraSlots: pola z innej warstwy kart (np. koszt 0 w kroku „Pula — reszta”) — ten sam dymek. */
  const extraRootOf = (slotEl) => extraSlots.find((e) => e.slot === slotEl)?.rootSel || null;
  const cardRootFor = (slotEl) => {
    const sel = extraRootOf(slotEl);
    return sel ? preview.querySelector(sel) : dealRoot;
  };
  const pointerInSlotZone = (target, slotEl, dealIndex) => {
    if (!target) return false;
    if (slotEl.contains(target)) return true;
    const card = cardRootFor(slotEl)?.querySelector(`.setup-deal-card--pool[data-deal="${dealIndex}"]`);
    if (card?.contains(target)) return true;
    if (
      !host.hidden &&
      activeSlotId === slotEl.getAttribute("data-slot") &&
      host.contains(target)
    ) {
      return true;
    }
    return false;
  };

  const armHover = (el, slotEl, dealIndex) => {
    if (!el) return;
    el.addEventListener(
      "pointerenter",
      () => {
        if (!canOpenPreview(el)) return;
        cancelHide();
        show(slotEl);
      },
      { signal }
    );
    el.addEventListener(
      "pointerleave",
      (e) => {
        if (poolDealAnimating()) {
          cancelHide();
          return;
        }
        if (el.classList?.contains("setup-deal-card--pool") && !el.classList.contains("is-settled")) {
          return;
        }
        if (pointerInSlotZone(e.relatedTarget, slotEl, dealIndex)) {
          cancelHide();
          return;
        }
        scheduleHide();
      },
      { signal }
    );
  };

  panel?.addEventListener(
    "pointerenter",
    () => {
      cancelHide();
    },
    { signal }
  );
  panel?.addEventListener(
    "pointerleave",
    (e) => {
      if (poolDealAnimating()) {
        cancelHide();
        return;
      }
      const allSlots = [...poolSlots, ...extraSlots.map((e) => e.slot)];
      const slotEl = allSlots.find((s) => s?.getAttribute("data-slot") === activeSlotId);
      const extra = extraSlots.find((e) => e.slot === slotEl);
      const dealIndex = extra ? extra.dealIndex : slotOrder.indexOf(Number(activeSlotId));
      if (slotEl && dealIndex >= 0 && pointerInSlotZone(e.relatedTarget, slotEl, dealIndex)) {
        cancelHide();
        return;
      }
      scheduleHide();
    },
    { signal }
  );

  if (signal.aborted) hide();
  else signal.addEventListener("abort", hide);

  if (dealRoot) {
    const onDealMotion = () => {
      if (poolDealAnimating()) {
        cancelHide();
        return;
      }
      if (!host.hidden && hideTimer) return;
    };
    const motionObs = new MutationObserver(onDealMotion);
    motionObs.observe(dealRoot, { attributes: true, attributeFilter: ["class"] });
    signal.addEventListener("abort", () => motionObs.disconnect());
  }

  const onLayout = () => {
    if (!host.hidden) syncZeroPoolPreviewToBoardFace(host, preview);
  };
  window.addEventListener("resize", onLayout, { passive: true, signal });

  const armSlot = (slot, dealIndex, root) => {
    if (!slot) return;
    slot.classList.add("is-coach-pool-hover");
    addZeroPoolSlotHitArea(slot);
    const hit = slot.querySelector(".map-card-slot-hit");
    if (hit) armHover(hit, slot, dealIndex);
    const card = root?.querySelector(`.setup-deal-card--pool[data-deal="${dealIndex}"]`);
    armHover(card, slot, dealIndex);
  };
  poolSlots.forEach((slot, dealIndex) => armSlot(slot, dealIndex, dealRoot));
  extraSlots.forEach((e) => armSlot(e.slot, e.dealIndex, preview.querySelector(e.rootSel)));
}

function zeroPoolPreviewBody(slotId) {
  if (slotId === SETUP_POOL_ZERO_EXCHANGE_SLOT) {
    return `
    <div class="setup-pool-slot-preview__exchange">
      <p class="setup-pool-slot-preview__exchange-title">Wymiana karty</p>
      <div class="setup-pool-slot-preview__pair">
        <div class="setup-pool-slot-preview__card-cell setup-pool-slot-preview__card-cell--reject">
          ${poolPreviewCardImg(2, 2)}
        </div>
        <span class="setup-pool-slot-preview__arrow" aria-hidden="true">→</span>
        <div class="setup-pool-slot-preview__card-cell setup-pool-slot-preview__card-cell--keep">
          ${poolPreviewCardImg(0, 2)}
        </div>
      </div>
      <div class="setup-pool-slot-preview__tag-row">
        <span class="setup-pool-slot-preview__tag setup-pool-slot-preview__tag--reject">odrzucona · koszt 2</span>
        <span class="setup-pool-slot-preview__tag-gap" aria-hidden="true"></span>
        <span class="setup-pool-slot-preview__tag setup-pool-slot-preview__tag--keep">na polu · koszt 0</span>
      </div>
      <p class="setup-pool-slot-preview__note setup-pool-slot-preview__note--exchange">Karta wróciła na stos i została <strong>wymieniona</strong>, bo miała <strong>koszt inny niż 0</strong>. Tu musi leżeć karta <strong>koszt 0</strong>.</p>
    </div>`;
  }
  if (slotId === 12) {
    return `
    <div class="setup-pool-slot-preview__single">${poolPreviewCardImg(0, 0)}</div>
    <p class="setup-pool-slot-preview__note">Pierwsze pole od dołu — karta <strong>koszt 0</strong>.</p>`;
  }
  if (slotId === 11) {
    return `
    <div class="setup-pool-slot-preview__single">${poolPreviewCardImg(0, 1)}</div>
    <p class="setup-pool-slot-preview__note">Drugie pole od dołu — karta <strong>koszt 0</strong>.</p>`;
  }
  return null;
}

function bindZeroPoolSlotPreviews(preview, zeroSlots, signal) {
  bindPoolSlotPreviews(preview, zeroSlots, SETUP_POOL_ZERO_SLOTS, "#setup-deal-zero", {
    exchangeSlotId: SETUP_POOL_ZERO_EXCHANGE_SLOT,
    signal,
    renderBody: zeroPoolPreviewBody,
  });
}

const SETUP_POOL_REST_PREVIEW_NOTES = {
  9: "Czwarte pole od dołu — karta z puli (<strong>dowolny koszt</strong>).",
  8: "Piąte pole od dołu — karta z puli (<strong>dowolny koszt</strong>).",
  7: "Szóste pole od dołu — karta z puli (<strong>dowolny koszt</strong>).",
};

/* W kroku „Pula — reszta” podpowiedzi mają też karty o koszcie 0 położone wcześniej. */
function bindRestPoolSlotPreviews(preview, restSlots, signal, zeroSlots = []) {
  bindPoolSlotPreviews(preview, restSlots, SETUP_POOL_REST_SLOTS, "#setup-deal-rest", {
    signal,
    exchangeSlotId: SETUP_POOL_ZERO_EXCHANGE_SLOT,
    extraSlots: zeroSlots
      .map((slot, dealIndex) => (slot ? { slot, dealIndex, rootSel: "#setup-deal-zero" } : null))
      .filter(Boolean),
    renderBody(slotId) {
      const zeroHtml = zeroPoolPreviewBody(slotId);
      if (zeroHtml) return zeroHtml;
      const dealIndex = SETUP_POOL_REST_SLOTS.indexOf(slotId);
      if (dealIndex < 0) return null;
      const cost = SETUP_POOL_REST_DEAL_COSTS[dealIndex];
      const note = SETUP_POOL_REST_PREVIEW_NOTES[slotId];
      if (!note) return null;
      return `
        <div class="setup-pool-slot-preview__single">${poolPreviewCardImg(cost, dealIndex)}</div>
        <p class="setup-pool-slot-preview__note">${note}</p>`;
    },
  });
}

function settleCoachDealRoot(root) {
  if (!root) return;
  root.classList.add("is-ready", "is-settled-layer", "is-positioned");
  root.classList.remove("is-leaving", "is-flying", "is-seating", "is-shuffling", "is-stacking");
  root.querySelectorAll(".setup-deal-card").forEach((c) => {
    const horiz = c.classList.contains("setup-deal-card--pool");
    const explore = c.classList.contains("setup-deal-card--explore");
    c.classList.add("is-dealt", "is-flipped", "is-settled");
    if (explore) {
      c.classList.add("is-slot-horizontal", "is-revealed");
      c.querySelectorAll(".setup-deal-events-layer").forEach((l) => l.classList.add("is-placed"));
    }
    if (horiz) {
      c.classList.add("is-slot-horizontal");
      const i = Number(c.getAttribute("data-deal"));
      if (root.id === "setup-deal-zero" && Number.isFinite(i)) {
        setPoolDealCardCost(c, SETUP_POOL_ZERO_FINAL_COSTS[i] ?? 0);
      }
    }
  });
  root
    .querySelectorAll(
      ".setup-loc-token-chip, .setup-monster-token-chip, .setup-gold-chip, .setup-die-chip, .setup-area-card-chip, .setup-spawn-token-chip"
    )
    .forEach((c) => c.classList.add("is-dealt"));
  if (root.id === "setup-deal-gold-dice") {
    root.classList.add("is-revealed-svg");
  }
}

function coachDealBuilders() {
  return {
    1: () =>
      `<div class="setup-deal setup-deal--zero" id="setup-deal-zero" data-slots="zero" aria-hidden="true">${setupDealCardsHtml(
        { costs: SETUP_POOL_ZERO_DEAL_COSTS, useCommonBack: true }
      )}</div>`,
    2: () =>
      `<div class="setup-deal setup-deal--rest" id="setup-deal-rest" data-slots="rest" aria-hidden="true">${setupDealCardsHtml(
        { costs: SETUP_POOL_REST_DEAL_COSTS, useCommonBack: true }
      )}</div>`,
    4: () => setupExploreDecksHtml(),
    3: () =>
      setupPotionTrophyDecksHtml({
        elixirArt: ELIXIR_BACK_ART.src,
        trophyArt: TROPHY_BACK_ART.src,
        elixirHint: ELIXIR_HINT,
        trophyHint: TROPHY_DECK_HINT,
      }),
    8: () => setupLocFightHtml(),
    7: () => setupGoldDiceHtml(),
    9: () => setupAreaTokensOnCardsHtml(),
  };
}

const COACH_DEAL_SELECTORS = {
  1: "#setup-deal-zero",
  2: "#setup-deal-rest",
  4: "#setup-deal-explore",
  3: "#setup-deal-potions",
  8: "#setup-deal-loc-fight",
  7: "#setup-deal-gold-dice",
  9: "#setup-deal-area-cards",
};

/** Poziomy żetonów potworów na start — instrukcja (Monsters setup). */
function startingMonsterLevels() {
  const n = state.players || 1;
  if (n === 1) return ["I", "II", "III"]; /* solo: po 1 z każdego stosu */
  if (n === 2) return ["I", "I", "II"]; /* 2× I + 1× II; pierwszy gracz wybiera teren dla II */
  return ["I", "I", "I"]; /* 3–5: 3× poziom I */
}

/** Żetony i karty w kroku „Potwory na start” — zawsze z aktualnego wyboru w panelu (nie z dema). */
function liveMonsterRows() {
  return SETUP_CARD_TOKEN_TERRAINS.map((terrain, i) => {
    const cur = state.board ? monsterOccupyingTerrain(state.board, terrain) : null;
    if (!cur?.loc) return null;
    return { terrain, slot: i, idx: i, loc: cur.loc, level: cur.level || "I", src: `./img/terrain/${terrain}.webp` };
  }).filter(Boolean);
}

function demoMonsterSetupRows() {
  const levels = startingMonsterLevels();
  return SETUP_CARD_TOKEN_TERRAINS.map((terrain, i) => {
    const opts = locationsForTerrain(terrain);
    const loc = opts[Math.min(1, Math.max(0, opts.length - 1))] || opts[0];
    return {
      terrain,
      slot: i,
      loc,
      level: levels[i] || "I",
      label: terrain === "forest" ? "Las" : terrain === "water" ? "Woda" : "Góry",
      src: `./img/terrain/${terrain}.webp`,
    };
  }).filter((r) => r.loc);
}

function ensureCoachSvgExtras(preview, phase) {
  const svg = preview.querySelector(".map-svg");
  if (!svg) return;
  const united = svg.querySelector(".map-board-united");
  const outline = svg.querySelector(".map-board-outline");
  /* Stosy i żetony są nad planszą (y < 0) — wstawiamy poza maską `united`, żeby nie były ucięte. */
  const addOutside = (html) => (outline || united)?.insertAdjacentHTML("beforebegin", html);
  if (phase >= 6 && !svg.querySelector(".map-monster-stacks")) addOutside(monsterLevelStacksSvg());
  if (phase >= 8 && !svg.querySelector(".map-loc-fight-setup")) addOutside(locationTokensAndFightDeckSvg());
  if (phase >= 7 && outline && !svg.querySelector(".map-gold-dice-setup")) {
    outline.insertAdjacentHTML("beforebegin", goldBankAndDiceSvg());
  }
  if (phase < 7) svg.querySelector(".map-gold-dice-setup")?.remove();
  if (phase < 8) svg.querySelector(".map-loc-fight-setup")?.remove();
  if (phase < 6) svg.querySelector(".map-monster-stacks")?.remove();
  /* Fazy 9–10 potrzebują stosów potworów (żeby brać żetony I–III) */
  if (phase >= 9 && !svg.querySelector(".map-monster-stacks")) addOutside(monsterLevelStacksSvg());
  if (phase >= 9 && !svg.querySelector(".map-loc-fight-setup")) addOutside(locationTokensAndFightDeckSvg());
}

function syncCoachScreenMods(phase) {
  const screen = appEl.querySelector(".setup-screen");
  if (!screen) return;
  screen.classList.toggle("setup-screen--deal-zero", phase >= 1);
  screen.classList.toggle("setup-screen--explore-decks", phase >= 4);
  screen.classList.toggle("setup-screen--elixir-deck", phase >= 3);
  screen.classList.toggle("setup-screen--monster-stacks", phase >= 6);
  screen.classList.toggle("setup-screen--coach-spawn", phase >= 10);
  screen.classList.remove("setup-screen--enter-coach");
  const preview = appEl.querySelector(".setup-board-preview--coach");
  if (!preview) return;
  preview.classList.toggle("setup-board-preview--deal", phase >= 1);
  preview.classList.toggle("setup-board-preview--explore", phase >= 4);
  preview.classList.toggle("setup-board-preview--elixir", phase >= 3);
  preview.classList.toggle("setup-board-preview--monsters", phase >= 6);
  preview.classList.toggle("setup-board-preview--spawn", phase >= 10);
  preview.dataset.coachPhase = String(phase);
  /* iPad poziomo: na krokach bez kart/żetonów nad planszą przytnij puste pole u góry — plansza rośnie. */
  const tabletLandscape = window.matchMedia?.("(orientation: landscape) and (min-width: 900px) and (max-width: 1400px) and (max-height: 1250px)").matches;
  const fillSvg = preview.querySelector("svg.map-svg--setup-fill");
  if (fillSvg) {
    const vb = fillSvg.getAttribute("data-vb-full") || fillSvg.getAttribute("viewBox");
    fillSvg.setAttribute("data-vb-full", vb);
    const [x, y, w, h] = vb.split(/\s+/).map(Number);
    const crop = tabletLandscape && phase <= 5 ? 10 : 0;
    fillSvg.setAttribute("viewBox", `${x} ${y + crop} ${w} ${h - crop}`);
  }
}

function applyCoachPhaseDom(phase) {
  const preview = appEl.querySelector(".setup-board-preview--coach");
  const coach = appEl.querySelector("#setup-coach");
  if (!preview || !coach) return false;

  const copy = setupDeckCoachCopy(phase);
  const title = setupDeckCoachTitle(phase, "Wspólna talia akcji");
  const h1 = appEl.querySelector(".setup-head h1");
  if (h1) {
    h1.textContent = title;
    h1.classList.remove("is-title-leaving");
  }
  const kicker = coach.querySelector(".setup-coach-kicker");
  const text = coach.querySelector(".setup-coach-text");
  if (kicker) kicker.textContent = copy.kicker;
  if (text) text.innerHTML = copy.text;
  const sideTile = appEl.querySelector("#setup-coach-side-tile");
  if (sideTile) {
    const sideKicker = sideTile.querySelector(".setup-coach-kicker");
    const sideText = sideTile.querySelector(".setup-coach-text");
    if (sideKicker) sideKicker.textContent = copy.kicker;
    if (sideText) sideText.innerHTML = copy.text;
  }
  coach.classList.remove("is-leaving");

  if (phase >= 1) {
    snapMainDeckToSlot(preview);
  }

  preview
    .querySelectorAll(
      ".is-coach-target, .is-coach-deck, .is-coach-filled, .is-coach-leaving"
    )
    .forEach((el) => {
      el.classList.remove(
        "is-coach-target",
        "is-coach-deck",
        "is-coach-filled",
        "is-coach-leaving",
        "is-coach-pool-hover"
      );
    });

  const builders = coachDealBuilders();
  Object.entries(COACH_DEAL_SELECTORS).forEach(([pStr, sel]) => {
    const p = Number(pStr);
    const el = preview.querySelector(sel);
    if (p > phase) {
      el?.remove();
      return;
    }
    if (!el && builders[p]) {
      preview.insertAdjacentHTML("beforeend", builders[p]());
    }
    const node = preview.querySelector(sel);
    if (!node) return;
    if (p < phase) settleCoachDealRoot(node);
    else {
      node.classList.remove("is-settled-layer", "is-positioned", "is-ready", "is-leaving");
      node.querySelectorAll(".setup-deal-card").forEach((c) => {
        const poolHoriz = c.classList.contains("setup-deal-card--pool");
        c.classList.remove(
          "is-dealt",
          "is-flipped",
          "is-settled",
          "is-landing",
          "is-seating"
        );
        if (!poolHoriz) {
          c.classList.remove("is-slot-horizontal");
        } else {
          c.classList.add("is-slot-horizontal");
        }
      });
      node
        .querySelectorAll(
          ".setup-loc-token-chip, .setup-monster-token-chip, .setup-gold-chip, .setup-die-chip, .setup-area-card-chip, .setup-spawn-token-chip"
        )
        .forEach((c) => c.classList.remove("is-dealt"));
    }
  });

  ensureCoachSvgExtras(preview, phase);
  syncCoachScreenMods(phase);
  bindSetupDeckCoach(phase);
  return true;
}

/** Przejście faz coacha bez pełnego przerysowania strony (bez „odświeżenia”). */
function softSetCoachPhase(phase) {
  if (phase < 0 || phase > SETUP_DECK_COACH_LAST) return false;
  if (!appEl.querySelector(".setup-board-preview--coach")) return false;
  _setupDeckCoachPhase = phase;
  return applyCoachPhaseDom(phase);
}

function dealSettledClass(settled) {
  return settled ? " is-dealt is-flipped is-settled" : "";
}

function dealRootClass(settled) {
  return settled ? " is-ready is-settled-layer" : "";
}

function setupDeckCoachCopy(phase) {
  if (phase === 1) {
    return {
      kicker: "Koszt 0",
      text: `Odkrywajcie z talii, aż znajdziecie <strong>3 karty o koszcie 0</strong>. Połóżcie je w losowej kolejności na <strong>pierwszych 3 polach puli od prawej</strong> (u nas: 3 dolne pola prawej kolumny).`,
    };
  }
  if (phase === 2) {
    return {
      kicker: "Pula — reszta",
      text: `Resztę odkrytych <strong>wtasujcie z powrotem</strong> w talię. Potem odkryjcie <strong>kolejne 3 karty</strong> na pozostałe pola puli (bliżej talii).`,
    };
  }
  if (phase === 4) {
    return {
      kicker: "Eksploracja",
      text: `Karty <strong>Miast</strong> i <strong>Dzikich ostępów</strong> potasujcie osobno. Karty <strong>Zdarzeń</strong> ułóżcie rosnąco według numerów.`,
    };
  }
  if (phase === 3) {
    return {
      kicker: "Eliksiry i trofea",
      text: isSolo()
        ? `Potasujcie karty <strong>eliksirów</strong> i połóżcie zakrytą talię. Trofea atrybutów: weź po 1 (4 karty), potasuj, <strong>wylosuj 1</strong> i połóż odkrytą. Resztę do pudełka.`
        : `Potasujcie karty <strong>eliksirów</strong> i połóżcie zakrytą talię. Potem <strong>trofea atrybutów</strong> w zakrytym stosie (2–3 graczy: po 1 na atrybut; 4–5: wszystkie).`,
    };
  }
  if (phase === 5) {
    return {
      kicker: "Trofea",
      text: isSolo()
        ? `Weź po 1 trofeum atrybutu (4 karty), potasuj, <strong>wylosuj 1</strong> i połóż odkrytą. Resztę do pudełka.`
        : `Połóżcie <strong>trofea atrybutów</strong> w zakrytym stosie (2–3 graczy: po 1 na atrybut; 4–5: wszystkie).`,
    };
  }
  if (phase === 6) {
    return {
      kicker: "Potwory",
      text: `Karty potworów połóżcie <strong>pionowo</strong> nad flagami <strong>I / II / III</strong>. Obok każdego stosu — żetony (sześciokąt: <strong>I</strong> najmniejszy, <strong>III</strong> największy).`,
    };
  }
  if (phase === 8) {
    return {
      kicker: "Obszary i walka",
      text: `<strong>Żetony obszarów</strong> (Location Tokens): 3 zakryte stosy — las / góry / woda. <strong>Talia walki potworów</strong> (Monster Fight Deck): potasujcie i połóżcie zakrytą.`,
    };
  }
  if (phase === 7) {
    return {
      kicker: "Bank i kości",
      text: `Po lewej stronie planszy, u góry — <strong>2 zestawy po 5 kości</strong>${isSolo() ? " (tak samo jak w grze wieloosobowej)" : ""}. Pod nimi ${isSolo() ? "" : "wspólny "}<strong>bank złota</strong>.`,
    };
  }
  if (phase === 9) {
    return {
      kicker: "Żetony na kartach",
      text: `Z każdego stosu obszarów wylosuj <strong>1 żeton</strong> i połóż na <strong>polu żetonu przy karcie</strong>. Od góry: <strong>las</strong> → <strong>woda</strong> → <strong>góry</strong> (jeden rodzaj na jedno pole).`,
    };
  }
  if (phase === 10) {
    const n = state.players || 1;
    let draw;
    if (n === 1) {
      draw = `Dobierz <strong>po 1 żetonie z I, II i III</strong> (zamiast 3× I).`;
    } else if (n === 2) {
      draw = `Dobierz <strong>2× poziom I</strong> + <strong>1× poziom II</strong>. Pierwszy gracz wybiera teren dla II.`;
    } else {
      draw = `Dobierz <strong>3 żetony poziomu I</strong> (losowo po 1 przy każdym żetonie obszaru).`;
    }
    return {
      kicker: "Potwory na start",
      text: `${draw} Odkryj → przenieś żeton na obszar z żetonu obszaru → połóż pasującą <strong>kartę potwora</strong> na polu karty (od góry: las / woda / góry).`,
    };
  }
  return {
    kicker: "Wspólna talia akcji",
    text: `Przetasuj <strong>wspólne karty akcji</strong> — <strong>${COMMON_ACTION_DECK_CARD_COUNT} kart</strong>. Następnie połóż je <strong>zakryte</strong> na odpowiednim polu.`,
  };
}

function setupDeckCoachTitle(phase, fallback) {
  if (phase === 10) return "Potwory na planszy";
  if (phase === 9) return "Żetony obszaru przy kartach";
  if (phase === 7) return "Bank złota i kości";
  if (phase === 8) return "Żetony obszarów i talia walki";
  if (phase === 6) return "Karty i żetony potworów";
  if (phase === 5) return "Trofea atrybutów";
  if (phase === 3) return "Eliksiry i trofea";
  if (phase === 4) return "Zdarzenia i eksploracja";
  if (phase >= 1) return "Wspólna talia akcji";
  return fallback;
}

function setupDiePipsHtml(face) {
  const n = Math.max(1, Math.min(6, face));
  return Array.from({ length: n }, () => `<i class="setup-die-pip"></i>`).join("");
}

function setupAreaTokensOnCardsHtml({ settled = false } = {}) {
  const rows = liveMonsterRows();
  const chipDone = settled ? " is-dealt" : "";
  return `
    <div class="setup-deal setup-deal--area-cards${dealRootClass(settled)}" id="setup-deal-area-cards" aria-hidden="true">
      ${rows
        .map(
          (r) => `
        <div class="setup-area-card-chip${chipDone}" data-terrain="${r.terrain}" data-deal-area="${r.idx}" data-slot-target="${r.slot}">
          <img src="${r.src}" alt="" decoding="async" />
          <span class="setup-area-card-chip__num">${r.loc.number}</span>
        </div>`
        )
        .join("")}
    </div>`;
}

/** Karty potworów wybranych terenów — każda leży w swoim slocie na drewnianym panelu. */
function setupMonsterSpawnHtml({ settled = true } = {}) {
  const rows = liveMonsterRows();
  const cardDone = dealSettledClass(settled);
  return `
    <div class="setup-deal setup-deal--monster-spawn${dealRootClass(settled)}" id="setup-deal-monster-spawn" aria-hidden="true">
      ${rows
        .map((r) => {
          const lvl = r.level === "III" ? 3 : r.level === "II" ? 2 : 1;
          const ex = MONSTER_CARD_EXAMPLES[lvl];
          return `
        <div class="setup-deal-card setup-deal-card--spawn${cardDone}" data-deal="${r.idx}" data-terrain="${r.terrain}" data-slot-target="${r.slot}" data-monster-level="${r.level}" data-card-hint="${ex.hint}">
          <div class="setup-deal-card__inner">
            <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--monster-back" aria-hidden="true"></div>
            <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--monster">
              ${deckArtImgHtml(cardArt(ex.art).src, cardArt(ex.art).fallback, "is-upright")}
            </div>
          </div>
        </div>`;
        })
        .join("")}
    </div>`;
}

function setupGoldDiceHtml({ settled = false } = {}) {
  const chipDone = settled ? " is-dealt" : "";
  const faces = DEMO_DIE_FACES;
  return `
    <div class="setup-deal setup-deal--gold-dice${dealRootClass(settled)}" id="setup-deal-gold-dice" aria-hidden="true">
      ${[0, 1, 2, 3, 4]
        .map(
          (i) => `
        <div class="setup-gold-chip${chipDone}" data-gold="${i}" data-deal-gold="${i}" aria-hidden="true">
          <span class="setup-gold-chip__ring" aria-hidden="true"></span>
          <span class="setup-gold-chip__mark" aria-hidden="true">zł</span>
        </div>`
        )
        .join("")}
      ${faces
        .map(
          (face, i) => `
        <div class="setup-die-chip${chipDone}" data-die="${i}" data-deal-die="${i}" data-face="${face}">
          <span class="setup-die-chip__face" data-pips="${face}" aria-hidden="true">${dieFaceSvgHtml(face)}</span>
        </div>`
        )
        .join("")}
    </div>`;
}

function setupLocFightHtml({ settled = false } = {}) {
  const terrains = [
    { id: "forest", name: "Las", src: "./img/terrain/forest.webp" },
    { id: "mountain", name: "Góry", src: "./img/terrain/mountain.webp" },
    { id: "water", name: "Woda", src: "./img/terrain/water.webp" },
  ];
  const chipDone = settled ? " is-dealt" : "";
  const cardDone = dealSettledClass(settled);
  return `
    <div class="setup-deal setup-deal--loc-fight${dealRootClass(settled)}" id="setup-deal-loc-fight" aria-hidden="true">
      ${terrains
        .map(
          (t, i) => `
        <div class="setup-loc-token-chip${chipDone}" data-terrain="${t.id}" data-deal-loc="${i}">
          ${[0, 1, 2, 3, 4, 5].map((k) => `<img class="setup-loc-token-chip__layer" style="--k:${k}" src="${t.src}" alt="" decoding="async" />`).join("")}
        </div>`
        )
        .join("")}
      <div class="setup-deal-card setup-deal-card--fight${cardDone}" data-deal="0" data-card-hint="Talia walki z potworami — leży zakryta (czerwony rewers) przy potworach, w prawym górnym rogu stołu.">
        <div class="setup-deal-fight-shuffle" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<div class="setup-deal-fight-shuffle__card" style="--stack-i:${i}"><img src="${cardArt("monster-back").src}" alt="" decoding="async" /></div>`).join("")}</div>
        <div class="setup-deal-card__inner">
          <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--fight-back" aria-hidden="true">
            ${deckArtImgHtml(cardArt("monster-back").src, cardArt("monster-back").fallback, "is-upright")}
          </div>
          <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--fight">
            ${deckArtImgHtml(cardArt("monster-back").src, cardArt("monster-back").fallback, "is-upright")}
          </div>
        </div>
      </div>
    </div>`;
}

/* Przykładowe karty potworów (skany): po jednej na poziom — teksty z kart */
const MONSTER_CARD_EXAMPLES = {
  1: { art: "monster-barghest", hint: "Barghest (poziom I, 11 zdrowia): Zanim gracz utworzy swoją talię wytrzymałości, obniża swój poziom tarczy o 1." },
  2: { art: "monster-bies", hint: "Bies (poziom II, 13 zdrowia): Podczas całej walki fioletowe karty Znaków ofensywnych nie mają żadnego efektu. Gracz może z nich korzystać, aby przedłużyć kombinację." },
  3: { art: "monster-strzyga", hint: "Strzyga (poziom III, 18 zdrowia): Zanim gracz utworzy swoją talię wytrzymałości, obniża swój poziom tarczy o 1 za każdą kartę, którą ma na ręce." },
};

function setupMonsterStacksHtml({ settled = false } = {}) {
  const cardDone = dealSettledClass(settled);
  const chipDone = settled ? " is-dealt" : "";
  return `
    <div class="setup-deal setup-deal--monsters${dealRootClass(settled)}" id="setup-deal-monsters" aria-hidden="true">
      ${[1, 2, 3]
        .map(
          (lvl) => `
        <div class="setup-deal-card setup-deal-card--monster${cardDone}" data-deal="${lvl - 1}" data-monster-level="${lvl}" data-card-hint="${MONSTER_CARD_EXAMPLES[lvl].hint}">
          <div class="setup-deal-card__inner">
            <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--monster-back" aria-hidden="true">
              ${deckArtImgHtml(cardArt("monster-back").src, cardArt("monster-back").fallback, "is-upright")}
            </div>
            <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--monster">
              ${deckArtImgHtml(cardArt(MONSTER_CARD_EXAMPLES[lvl].art).src, cardArt(MONSTER_CARD_EXAMPLES[lvl].art).fallback, "is-upright")}
            </div>
          </div>
        </div>
        <div class="setup-monster-token-chip${chipDone}" data-token-level="${lvl}" data-deal-token="${lvl - 1}">
          <span>${lvl === 3 ? "III" : lvl === 2 ? "II" : "I"}</span>
        </div>`
        )
        .join("")}
    </div>`;
}

/** Okładka talii z grafiką: gdy dodasz skan (np. img/cards/elixir-back.webp), pojawi się zamiast zaślepki SVG. */
function deckArtImgHtml(src, fallback, cls = "") {
  return `<img class="setup-deal-card__art-img ${cls}" src="${src}" data-art-fallback="${fallback}" alt="" decoding="async" draggable="false" />`;
}

/* Skany w img/cards/ (.webp): dopisz nazwę pliku tutaj po wgraniu skanu (bez 404 w konsoli). */
const CARD_WEBP_AVAILABLE = new Set(["elixir-back", "trophy-back", "monster-back", "monster-barghest", "monster-bies", "monster-strzyga"]);
const cardArt = (name) => ({
  src: CARD_WEBP_AVAILABLE.has(name) ? `./img/cards/${name}.webp` : `./img/cards/${name}.svg`,
  fallback: `./img/cards/${name}.svg`,
});
const ELIXIR_BACK_ART = cardArt("elixir-back");
const TROPHY_BACK_ART = cardArt("trophy-back");

const ELIXIR_HINT =
  "Karta eliksiru — wypijasz ją w walce. Eliksiry wypijasz łącznie do wysokości swojej alchemii w całej walce. Możesz mieć maksymalnie 4 karty eliksirów.";
const TROPHY_DECK_HINT = `Trofea atrybutów (poziom V) — ${ATTRIBUTE_TROPHIES.map((t) => `${t.name}: ${t.effect}`).join(" ")}`;

function setupElixirDeckHtml({ settled = false } = {}) {
  return `
    <div class="setup-deal setup-deal--elixir${dealRootClass(settled)}" id="setup-deal-elixir" aria-hidden="true">
      <div class="setup-deal-card setup-deal-card--elixir${dealSettledClass(settled)}" data-deal="0" data-card-hint="${ELIXIR_HINT}">
        <div class="setup-deal-card__inner">
          <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--elixir-back" aria-hidden="true">
            ${deckArtImgHtml(ELIXIR_BACK_ART.src, ELIXIR_BACK_ART.fallback)}
          </div>
          <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--elixir">
            ${deckArtImgHtml(ELIXIR_BACK_ART.src, ELIXIR_BACK_ART.fallback)}
          </div>
        </div>
      </div>
    </div>`;
}

function setupTrophyDeckHtml({ settled = false } = {}) {
  return `
    <div class="setup-deal setup-deal--trophy${dealRootClass(settled)}" id="setup-deal-trophy" aria-hidden="true">
      <div class="setup-deal-card setup-deal-card--trophy${dealSettledClass(settled)}" data-deal="0" data-card-hint="${TROPHY_DECK_HINT.replace(/"/g, "&quot;")}">
        <div class="setup-deal-card__inner">
          <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--trophy-back" aria-hidden="true">
            ${deckArtImgHtml(TROPHY_BACK_ART.src, TROPHY_BACK_ART.fallback)}
          </div>
          <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--trophy">
            ${deckArtImgHtml(TROPHY_BACK_ART.src, TROPHY_BACK_ART.fallback)}
          </div>
        </div>
      </div>
    </div>`;
}

function applyMainDeckLandedState(root, { stackOnSlot = true } = {}) {
  if (!root) return;
  const cards = [...root.querySelectorAll(".setup-deal-card--main-deck")];
  cards.forEach((c, i) => {
    c.classList.add("is-dealt", "is-settled", "is-slot-horizontal");
    c.classList.remove("is-landing");
    if (stackOnSlot && i < cards.length - 1) c.classList.add("is-stack-hidden");
  });
  appEl.querySelector(".setup-screen")?.classList.add("setup-screen--main-deck-settled");
  const preview = appEl.querySelector(".setup-board-preview--coach");
  if (preview) unmountMainDeckToOverlay(preview, root);
  if (!_setupMainDeckPlaced) {
    _setupMainDeckPlaced = true;
    queryActionDeckSlot(appEl)?.classList.add("is-coach-deck");
  }
}

function settleMainDeckRoot(root) {
  if (!root) return;
  root.classList.add("is-ready", "is-settled-layer", "is-positioned", "is-idle");
  root.classList.remove("is-leaving", "is-shuffling", "is-flying", "is-seating", "is-loop-out");
  applyMainDeckLandedState(root);
}

/** Przerwanie pętli tasowania — talia od razu na polu (np. „Dalej” w trakcie animacji). */
function snapMainDeckToSlot(preview) {
  const dealRoot = preview?.querySelector("#setup-deal-main-deck");
  if (!dealRoot) return;
  delete dealRoot.dataset.enterRunning;
  dealRoot.classList.remove(
    "is-shuffling",
    "is-flying",
    "is-seating",
    "is-deck-entering",
    "is-deck-entered",
    "is-loop-out"
  );
  [...dealRoot.querySelectorAll(".setup-deal-card--main-deck")].forEach((c) => {
    c.classList.remove("is-landing", "is-seating", "is-seated-visual");
  });
  if (_setupMainDeckPlaced) return;
  settleMainDeckRoot(dealRoot);
}

function resetMainDeckCycle(dealRoot, cards, { keepSvgSettled = false } = {}) {
  unmountMainDeckToOverlay(
    appEl.querySelector(".setup-board-preview--coach"),
    dealRoot
  );
  if (!keepSvgSettled) {
    appEl.querySelector(".setup-screen")?.classList.remove("setup-screen--main-deck-settled");
  }
  dealRoot.classList.remove(
    "is-settled-layer",
    "is-positioned",
    "is-seating",
    "is-flying",
    "is-shuffling",
    "is-loop-out",
    "is-deck-entering",
    "is-deck-entered"
  );
  cards.forEach((c) => {
    c.classList.remove(
      "is-dealt",
      "is-settled",
      "is-seated",
      "is-landing",
      "is-stack-hidden",
      "is-slot-horizontal",
      "is-seating",
      "is-seated-visual",
      "is-loop-out"
    );
  });
}

function setupMainDeckStackHtml({ settled = false } = {}) {
  const v = COMMON_ACTION_DECK_ASSET_V;
  const back = COMMON_ACTION_DECK_BACK_SRC;
  const cards = Array.from({ length: COMMON_ACTION_DECK_STACK_SIZE }, (_, i) => `
        <div class="setup-deal-card setup-deal-card--main-deck setup-deal-card--portrait${
          settled ? " is-dealt is-settled is-slot-horizontal" : ""
        }" data-deal="${i}" style="--stack-i: ${i}">
          <div class="setup-deal-card__inner setup-deal-card__inner--back-only">
            <div class="setup-deal-card__face setup-deal-card__face--scan setup-deal-card__face--portrait" aria-hidden="true">
              <img src="${back}?v=${v}" alt="" decoding="async" />
            </div>
          </div>
        </div>`).join("");
  return `<div class="setup-deal setup-deal--main-deck${dealRootClass(settled)}${
    settled ? " is-positioned" : ""
  }" id="setup-deal-main-deck" aria-hidden="true">${cards}</div>`;
}

function setupDealCardsHtml({ costs, settled = false, useCommonBack = false } = {}) {
  const v = COMMON_ACTION_DECK_ASSET_V;
  const back = COMMON_ACTION_DECK_BACK_SRC;
  return costs
    .map(
      (cost, i) => {
        const face = commonActionCardFaceSrc(cost, i);
        return `
        <div class="setup-deal-card${
          useCommonBack ? " setup-deal-card--pool is-slot-horizontal" : ""
        }${
          settled
            ? useCommonBack
              ? " is-dealt is-flipped is-settled"
              : " is-dealt is-flipped is-settled"
            : ""
        }" data-deal="${i}" data-pool-cost="${cost}">
          <div class="setup-deal-card__inner">
            <div class="setup-deal-card__face setup-deal-card__face--back${
              useCommonBack ? " setup-deal-card__face--scan" : ""
            }" aria-hidden="true">${
          useCommonBack ? `<img src="${back}?v=${v}" alt="" decoding="async" />` : ""
        }</div>
            <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--action-front${
          useCommonBack ? " setup-deal-card__face--scan-front" : ""
        }">
              <img src="${face}?v=${v}" alt="" decoding="async" />
              <span class="setup-deal-card__cost visually-hidden">${cost}</span>
            </div>
          </div>
        </div>`;
      }
    )
    .join("");
}

function renderSetup() {
  const steps = buildSetupSteps(state.players, state.roster);
  const index = Math.min(state.setupIndex, steps.length - 1);
  const step = steps[index];
  const pct = Math.round(((index + 1) / steps.length) * 100);

  // Przy krokach gracza / solo wiedźmina — dopisz karty i złoto do trackera
  if (String(step.id || "").startsWith("player") || step.id === "player-solo") {
    applyStartResources(state.roster, state.players, { force: false });
    const m = String(step.id).match(/player-(\d+)/);
    if (m) {
      const idx = Number(m[1]);
      const start = startResourcesFor(state.players, idx);
      if (state.roster[idx]) {
        state.roster[idx].cards = start.cards;
        state.roster[idx].gold = start.gold;
        state.roster[idx].resourcesApplied = true;
      }
    }
    if (step.id === "player-solo" && state.roster[0]) {
      state.roster[0].cards = 5;
      state.roster[0].gold = 3;
      state.roster[0].resourcesApplied = true;
    }
  }

  if (step.id === "map-pawns") {
  (state.roster || []).forEach((p) => {
    placeAtSchool(p, { force: true });
    p.reputation = 0;
  });
    ensureReputationClaims(state.board, state.roster);
  }

  const mapPawnsMain =
    step.id === "map-pawns"
      ? `
      <div class="setup-map-pawns-layout">
        ${mapPawnsPrepPanelHtml({ roster: state.roster })}
        <div class="setup-map-embed setup-map-embed--pawns">
          <div class="setup-board-preview setup-board-preview--coach setup-board-preview--deal setup-board-preview--explore setup-board-preview--elixir setup-board-preview--monsters table-static setup-screen--deal-pool setup-screen--explore-decks setup-screen--elixir-deck setup-screen--monster-stacks setup-screen--main-deck-settled">
            ${mapSvgHtml(state.board || defaultBoard(), state.roster, {
              schoolById,
              setupPreview: true,
              setupMapPawns: true,
              setupCoachPhase: 9,
            })}
            ${tableOverlayHtml()}
          </div>
        </div>
      </div>`
      : "";

  const showBoardMap = step.id === "board" || step.id === "action-deck" || step.id === "map-pawns";
  const showDeckCoach = step.id === "action-deck";
  if (!showDeckCoach) {
    _setupDeckCoachPhase = 0;
    _setupMainDeckPlaced = false;
  }
  /* „Potwory na start”: ten sam stół co po przygotowaniu (wszystko już leży), a karty i żetony potworów lądują na polach. */
  const monstersStep = step.id === "monsters";
  const coachLike = showDeckCoach || monstersStep;
  const coachPhase = monstersStep ? 9 : showDeckCoach ? _setupDeckCoachPhase : 0;
  const coachCopy = setupDeckCoachCopy(coachPhase);
  const coachTitle = monstersStep ? step.title : setupDeckCoachTitle(coachPhase, step.title);
  const dealActive = coachPhase >= 1;
  const exploreActive = coachPhase >= 4;
  const elixirActive = coachPhase >= 3;
  const trophyActive = coachPhase >= 5;
  const monsterActive = monstersStep;
  const monsterStacksVisible = coachPhase >= 6;
  const locFightActive = coachPhase >= 8;
  const goldDiceActive = coachPhase >= 7;
  const areaCardsActive = monstersStep;
  const monsterSpawnActive = monstersStep;
  const notchActive = elixirActive;
  const topActive = monsterStacksVisible;
  const boardPreview = showBoardMap || monstersStep
    ? `
      <div class="setup-board-preview${coachLike ? " setup-board-preview--coach" : ""}${dealActive ? " setup-board-preview--deal" : ""}${exploreActive ? " setup-board-preview--explore" : ""}${notchActive ? " setup-board-preview--elixir" : ""}${topActive ? " setup-board-preview--monsters" : ""}${monsterSpawnActive ? " setup-board-preview--spawn" : ""}${monstersStep ? " table-static" : ""}" ${coachLike ? "" : 'aria-hidden="true"'}>
        ${mapSvgHtml(state.board || defaultBoard(), state.roster, {
          schoolById,
          setupCoachPhase: coachLike ? coachPhase : null,
          setupPreview: showBoardMap || monstersStep,
        })}
        ${
          coachLike
            ? `<div class="setup-coach" id="setup-coach" aria-live="polite">
                <div class="setup-coach-bubble" id="setup-coach-bubble" role="dialog" aria-label="Wskazówka">
                  <p class="setup-coach-kicker">${coachCopy.kicker}</p>
                  <p class="setup-coach-text">${coachCopy.text}</p>
                </div>
                <div class="setup-coach-side-tile" id="setup-coach-side-tile" role="note" aria-label="Wskazówka">
                  <p class="setup-coach-kicker">${coachCopy.kicker}</p>
                  <p class="setup-coach-text">${coachCopy.text}</p>
                </div>
                <svg class="setup-coach-arrow" id="setup-coach-arrow" aria-hidden="true"></svg>
              </div>
              ${setupMainDeckStackHtml({
                settled: coachPhase > 0 || _setupMainDeckPlaced || monstersStep,
              })}
              ${
                coachPhase >= 1
                  ? `<div class="setup-deal setup-deal--zero${dealRootClass(coachPhase > 1)}" id="setup-deal-zero" data-slots="zero" aria-hidden="true">
                      ${setupDealCardsHtml({
                        costs: coachPhase > 1
                          ? SETUP_POOL_ZERO_FINAL_COSTS
                          : SETUP_POOL_ZERO_DEAL_COSTS,
                        settled: coachPhase > 1,
                        useCommonBack: true,
                      })}
                    </div>`
                  : ""
              }
              ${
                coachPhase >= 2
                  ? `<div class="setup-deal setup-deal--rest${dealRootClass(coachPhase > 2)}" id="setup-deal-rest" data-slots="rest" aria-hidden="true">
                      ${setupDealCardsHtml({
                        costs: SETUP_POOL_REST_DEAL_COSTS,
                        settled: coachPhase > 2,
                        useCommonBack: true,
                      })}
                    </div>`
                  : ""
              }
              ${exploreActive ? setupExploreDecksHtml({ settled: coachPhase > 4 }) : ""}
              ${elixirActive ? setupPotionTrophyDecksHtml({ settled: coachPhase > 3, elixirArt: ELIXIR_BACK_ART.src, trophyArt: TROPHY_BACK_ART.src, elixirHint: ELIXIR_HINT, trophyHint: TROPHY_DECK_HINT }) : ""}
              ${monsterActive ? setupMonsterStacksHtml({ settled: false }) : ""}
              ${locFightActive ? setupLocFightHtml({ settled: coachPhase > 8 }) : ""}
              ${goldDiceActive ? setupGoldDiceHtml({ settled: coachPhase > 7 || _setupCoachRestored }) : ""}
              ${areaCardsActive ? setupAreaTokensOnCardsHtml({ settled: true }) : ""}
              ${monsterSpawnActive ? setupMonsterSpawnHtml({ settled: true }) : ""}`
            : ""
        }
      </div>`
    : "";

  const monsterMap =
    step.id === "monsters"
      ? `
      <div class="setup-monsters-grid">
        <div class="setup-map-embed">
          <h3>Oznacz potwory (numery z żetonów)</h3>
          <p class="lead">Dla lasu, gór i wody podaj numer obszaru z odkrytego żetonu — strzałkami albo wpisz. Potem ustaw poziom.</p>
          ${boardPreview}
        </div>
        <div class="setup-monsters-panel-wrap">
          ${monstersPanelHtml(state.board, state.players || 1, state.roster?.[0]?.name || "")}
        </div>
      </div>`
      : "";


  const enterBoard = step.id === "board" && _setupEnterBoard;
  if (enterBoard) _setupEnterBoard = false;
  const enterCoach = step.id === "action-deck" && _setupEnterCoach;
  if (enterCoach) _setupEnterCoach = false;
  const isPrepBeforeMonsters = SETUP_PREP_BEFORE_MONSTERS.has(step.id);
  const screenMods = [
    isPrepBeforeMonsters ? "setup-screen--prep" : "",
    step.id === "intro" ? "setup-screen--intro" : "",
    step.id === "board" ? "setup-screen--board-step" : "",
    step.id === "action-deck" ? "setup-screen--coach-flow" : "",
    showDeckCoach && coachPhase === 0 ? "setup-screen--coach-phase-0" : "",
    enterBoard ? "setup-screen--enter-board" : "",
    enterCoach ? "setup-screen--enter-coach" : "",
    (showDeckCoach && (coachPhase > 0 || _setupMainDeckPlaced)) || monstersStep
      ? "setup-screen--main-deck-settled"
      : "",
    dealActive ? "setup-screen--deal-pool" : "",
    coachPhase === 1 ? "setup-screen--deal-zero" : "",
    coachPhase >= 2 ? "setup-screen--deal-rest" : "",
    exploreActive ? "setup-screen--explore-decks" : "",
    notchActive ? "setup-screen--elixir-deck" : "",
    topActive ? "setup-screen--monster-stacks" : "",
    monsterSpawnActive ? "setup-screen--coach-spawn" : "",
    step.id === "monsters" ? "setup-screen--monsters" : "",
    step.id === "map-pawns" ? "setup-screen--map-pawns" : "",
    step.console ? "setup-screen--console" : "",
  ]
    .filter(Boolean)
    .join(" ");

  shell(`
    <section class="panel setup-screen${screenMods ? ` ${screenMods}` : ""}">
      <div class="setup-stack">
        <header class="setup-head${isPrepBeforeMonsters ? " setup-head--prep-hero" : ""}">
          ${
            isPrepBeforeMonsters
              ? ""
              : `<div class="progress setup-progress">
            <div class="progress-bar"><span style="width:${pct}%"></span></div>
          </div>`
          }
          <h1>${coachTitle}</h1>
          <div class="home-hero-rule" aria-hidden="true"></div>
        </header>

        <div class="setup-main${showBoardMap ? " setup-main--board" : ""}${
          step.id === "monsters" ? " setup-main--monsters" : ""
        }">
          ${
            showDeckCoach
              ? ""
              : step.id === "map-pawns"
                ? mapPawnsMain
                : String(step.body || "").trim()
                  ? `<div class="step-body">${step.body}</div>`
                  : ""
          }
          ${step.id === "map-pawns" || monstersStep ? "" : boardPreview}
          ${monsterMap}
        </div>

        <div class="actions flow-actions">
          <button type="button" class="btn btn-secondary" id="prev">Wstecz</button>
          ${
            step.nextMode === "turn"
              ? `<button type="button" class="btn btn-primary" id="to-turn">Dalej</button>`
              : `<button type="button" class="btn btn-primary" id="next">Dalej</button>`
          }
        </div>
      </div>
    </section>
  `);

  if (step.console) bindPlayerConsole(appEl);
  if (step.id === "monsters") {
    bindMonsterPanelControls();
    bindSetupMonsterMapClicks();
  }

  const prev = appEl.querySelector("#prev");
  const next = appEl.querySelector("#next");
  const toTurn = appEl.querySelector("#to-turn");
  if (prev) {
    prev.addEventListener("click", () => {
      if (index === 0 && SKIP_PLAYER_BOARD_PREP) {
        goBack(isSolo() ? "roster" : "order");
        return;
      }
      if (index === 0) {
        const pbSteps = buildPlayerBoardSteps({ playerCount: state.players, solo: isSolo() });
        state.playerBoardIndex = playerBoardStepIndex(pbSteps, "figure-ring");
        saveState();
        goBack("playerboard");
        return;
      }
      if (step.id === "action-deck" && _setupDeckCoachPhase > 0) {
        _setupCoachRestored = false;
        leaveCoachThen(
          () => {
            const prevPhase = _setupDeckCoachPhase === 7 ? 4 : _setupDeckCoachPhase - 1;
            if (!softSetCoachPhase(prevPhase)) {
              _setupDeckCoachPhase = prevPhase;
              render();
            }
          },
          { keepDeals: true }
        );
        return;
      }
      const fromCoach =
        step.id === "action-deck" && steps[index - 1]?.id === "board";
      const backToCoachEnd = steps[index - 1]?.id === "action-deck";
      const after = () => {
        /* Wstecz z „Potwory na start” wraca do ostatniego stanu coacha — wszystko leży, bez powtórki animacji. */
        _setupDeckCoachPhase = backToCoachEnd ? SETUP_DECK_COACH_LAST : 0;
        _setupCoachRestored = backToCoachEnd;
        state.setupIndex = index - 1;
      };
      const goPrevStep = () => transitionRender(after, { direction: "back" });
      if (fromCoach) leaveCoachThen(goPrevStep);
      else goPrevStep();
    });
  }
  if (next) {
    next.addEventListener("click", () => {
      if (step.id === "action-deck" && _setupDeckCoachPhase < SETUP_DECK_COACH_LAST) {
        _setupCoachRestored = false;
        leaveCoachThen(
          () => {
            const nextPhase = _setupDeckCoachPhase === 4 ? 7 : _setupDeckCoachPhase + 1;
            if (!softSetCoachPhase(nextPhase)) {
              _setupDeckCoachPhase = nextPhase;
              render();
            }
          },
          { keepDeals: true }
        );
        return;
      }
      const toBoard = step.id === "intro";
      const toCoach =
        step.id === "board" && steps[index + 1]?.id === "action-deck";
      const after = () => {
        let nextIndex = Math.min(steps.length - 1, index + 1);
        if (step.id === "action-deck") {
          while (
            nextIndex < steps.length &&
            ["potions", "attr-trophies", "events-explore", "locations", "gold-dice"].includes(
              steps[nextIndex]?.id
            ) /* legacy ids — usunięte z flow, coach na mapie */
          ) {
            nextIndex += 1;
          }
          nextIndex = Math.min(steps.length - 1, nextIndex);
        }
        state.setupIndex = nextIndex;
        if (toBoard) _setupEnterBoard = true;
        if (toCoach) {
          _setupDeckCoachPhase = 0;
          _setupEnterCoach = true;
          _setupMainDeckPlaced = false;
        }
        if (step.id === "action-deck") _setupDeckCoachPhase = 0;
      };
      if (toCoach) {
        after();
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else transitionRender(after);
    });
  }
  if (toTurn) {
    toTurn.addEventListener("click", () => {
      applyStartResources(state.roster, state.players, { force: true });
      /* Dawny krok „Żetony i figurki na mapie”: pionki na szkołach, reputacja 0. */
      state.roster.forEach((p) => {
        placeAtSchool(p, { force: true });
        p.reputation = 0;
      });
      ensureReputationClaims(state.board, state.roster);
      state.activeIndex = 0;
      state.turnNumber = 1;
      go("turn", { turn: { phase: "hub", screen: "hub" } });
    });
  }

  if (showDeckCoach) {
    requestAnimationFrame(() => bindSetupDeckCoach(coachPhase));
  } else if (step.id === "map-pawns") {
    /* Cały przygotowany stół (talie, karty, kości, złoto) leży na swoich miejscach — bez animacji. */
    bindTableOverlay();
  } else if (monstersStep) {
    /* Stół jest już przygotowany (faza 9); animujemy tylko lądowanie potworów. */
    requestAnimationFrame(() => bindSetupDeckCoach(9, { runPhase: 6 }));
  }
}

/** Okno + strzałka; fazy 1–2 = pula, faza 3 = miasta / ostępy / zdarzenia. */
function bindSetupDeckCoach(phase = 0, { runPhase = null } = {}) {
  const hl = runPhase ?? phase;
  const preview = appEl.querySelector(".setup-board-preview--coach");
  const bubble = appEl.querySelector("#setup-coach-bubble");
  const arrow = appEl.querySelector("#setup-coach-arrow");
  if (!preview || !bubble || !arrow) return;
  const bindGen = ++_coachBindGen;
  _coachResizeAbort?.abort();
  _coachResizeAbort = new AbortController();

  const deck = queryActionDeckSlot(preview);
  const slotsOf = (ids) =>
    ids.map((i) => preview.querySelector(`.map-card-slot[data-slot="${i}"]`)).filter(Boolean);

  /* Warstwy .setup-deal mają inset:0 — liczymy od krawędzi wewnętrznej (bez ramki/paddingu), inaczej wszystko ucieka o grubość ramki. */
  const previewOrigin = () => {
    const root = preview.querySelector(".setup-deal");
    const r = (root?.offsetParent ?? preview).getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  };

  const zeroSlots = slotsOf(SETUP_POOL_ZERO_SLOTS);
  const restSlots = slotsOf(SETUP_POOL_REST_SLOTS);
  const exploreSlots = slotsOf(SETUP_EXPLORE_SLOTS);
  const elixirSlot = preview.querySelector('.map-card-slot[data-slot="elixir"]');
  const trophySlot = preview.querySelector('.map-card-slot[data-slot="trophy"]');
  const monsterCardSlots = [1, 2, 3]
    .map((lvl) => preview.querySelector(`.map-card-slot[data-slot="monster-card-${lvl}"]`))
    .filter(Boolean);
  const monsterTokenSlots = [1, 2, 3]
    .map((lvl) => preview.querySelector(`[data-slot="monster-token-${lvl}"]`))
    .filter(Boolean);
  const locTokenSlots = ["forest", "mountain", "water"]
    .map((id) => preview.querySelector(`[data-slot="loc-token-${id}"]`))
    .filter(Boolean);
  const fightSlot = preview.querySelector('[data-slot="monster-fight"]');
  const goldBank = preview.querySelector('[data-slot="gold-bank"]');
  const diceTray = preview.querySelector('[data-slot="dice-tray"]');
  const dieSlots = [0, 1, 2, 3, 4]
    .map((i) => preview.querySelector(`[data-slot="die-${i}"]`))
    .filter(Boolean);
  const cardTokenSlots = [0, 1, 2]
    .map((i) => preview.querySelector(`[data-slot="card-token-${i}"]`))
    .filter(Boolean);
  const spawnCardSlots = [0, 1, 2]
    .map((i) => preview.querySelector(`.map-card-slot[data-slot="${i}"]`))
    .filter(Boolean);
  const spawnLocNodes = demoMonsterSetupRows()
    .map((r) => preview.querySelector(`.map-node[data-loc="${r.loc.id}"]`))
    .filter(Boolean);

  const highlight =
    hl === 10
      ? [...spawnCardSlots, ...spawnLocNodes]
      : hl === 9
        ? cardTokenSlots
        : hl === 7
          ? [...(goldBank ? [goldBank] : []), ...(diceTray ? [diceTray] : []), ...dieSlots]
          : hl === 8
            ? [...locTokenSlots, ...(fightSlot ? [fightSlot] : [])]
            : hl === 6
              ? [...monsterCardSlots, ...monsterTokenSlots]
              : hl === 3
                ? [elixirSlot, trophySlot].filter(Boolean)
                : hl === 4
                    ? exploreSlots
                    : hl === 2
                      ? restSlots
                      : hl === 1
                        ? zeroSlots
                        : deck
                          ? [deck]
                          : [];
  if (!highlight.length) return;

  highlight.forEach((t) => t.classList.add("is-coach-target"));
  if ((phase >= 1 && phase <= 2 && deck) || _setupMainDeckPlaced) {
    deck?.classList.add("is-coach-deck");
  }
  if (phase >= 2) {
    zeroSlots.forEach((t) => t.classList.add("is-coach-filled"));
  }
  if (phase >= 3) {
    restSlots.forEach((t) => t.classList.add("is-coach-filled"));
  }

  const layoutCoachSideTile = () => {
    const tile = appEl.querySelector("#setup-coach-side-tile");
    if (!tile || phase !== 0) return;
    const pr = previewOrigin();
    if (pr.width < 8) return;
    const mapFace = preview.querySelector(".map-board-face");
    const united = preview.querySelector(".map-board-united") || preview.querySelector(".map-svg");
    const board = united?.getBoundingClientRect();
    const mapTopRef = mapFace?.getBoundingClientRect() ?? board;
    if (!board || !mapTopRef) return;

    const gap = 10;
    const pad = 6;
    const boardRightInPreview = board.right - pr.left;
    const rightSpace = pr.width - pad - (boardRightInPreview + gap);
    const leftSpace = board.left - pr.left - gap - pad;
    /* Gdy po prawej mało miejsca (mapa wyśrodkowana), tekst idzie na lewą stronę mapy */
    const useLeft = rightSpace < 220 && leftSpace > rightSpace;
    const room = useLeft ? leftSpace : rightSpace;
    const remPx0 = parseFloat(getComputedStyle(document.documentElement).fontSize) || 20;
    const tileW = Math.max(148, Math.min(room, 24 * remPx0));
    const left = useLeft ? pad + Math.max(0, room - tileW) : boardRightInPreview + gap;
    const top = mapTopRef.top - pr.top;

    tile.classList.toggle("is-narrow", tileW < 14 * remPx0);
    tile.style.width = `${tileW}px`;
    tile.style.left = `${left}px`;
    tile.style.top = `${top}px`;
  };

  const placeBubble = (anchorEl) => {
    if (phase === 0) {
      layoutCoachSideTile();
      arrow.innerHTML = "";
      return null;
    }

    const pr = previewOrigin();
    const tr = anchorEl.getBoundingClientRect();
    if (pr.width < 8 || tr.width < 2) return null;

    const tx = tr.left + tr.width / 2 - pr.left;
    const ty = tr.top + tr.height / 2 - pr.top;
    const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 20;
    const bubbleW =
      phase === 10
        ? Math.min(pr.width * 0.3, 15 * remPx)
        : Math.min(pr.width * 0.5, 22 * remPx);
    const cornerPhases =
      phase === 3 ||
      phase === 4 ||
      phase === 5 ||
      phase === 6 ||
      phase === 7 ||
      phase === 8 ||
      phase === 9 ||
      phase === 10;
    let bx;
    let by;
    if (phase === 10) {
      /* Po prawej, poza mapą i drewnem (mapa jest dosunięta w lewo) */
      bx = Math.max(12, pr.width - bubbleW - 10);
      by = Math.max(14, Math.min(pr.height * 0.28, Math.max(14, ty - 40)));
    } else if (phase === 9) {
      bx = Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.48));
      by = Math.max(12, Math.min(pr.height * 0.36, ty - 20));
    } else if (phase === 7) {
      bx = Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.42));
      by = Math.max(12, Math.min(pr.height * 0.38, ty + 36));
    } else if (phase === 6 || phase === 8) {
      bx = Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.34));
      by = Math.max(12, Math.min(pr.height * 0.42, ty + 48));
    } else if (phase === 3 || phase === 5) {
      /* Nad deskami / mapą — bez zasłaniania wcięć */
      bx =
        phase === 5
          ? Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.28))
          : Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.58));
      by = Math.max(10, Math.min(pr.height * 0.22, ty - 170));
    } else if (phase === 4) {
      bx = Math.max(12, pr.width - bubbleW - 14);
      by = 14;
    } else {
      bx = Math.max(12, Math.min(pr.width * 0.4, tx - 160));
      by = Math.max(12, Math.min(pr.height - 150, ty - 48));
    }
    if (cornerPhases) bubble.style.width = `${bubbleW}px`;
    else bubble.style.width = "";
    bubble.style.left = `${bx}px`;
    bubble.style.top = `${by}px`;
    /* Dłuższy tekst nie może wyjść poza dolną krawędź podglądu — przesuń w górę */
    {
      const bh = bubble.getBoundingClientRect().height;
      if (by + bh > pr.height - 6) bubble.style.top = `${Math.max(4, pr.height - bh - 6)}px`;
    }

    const br = bubble.getBoundingClientRect();
    const x1 =
      phase === 10
        ? br.left - pr.left
        : phase === 9
          ? br.left + br.width * 0.35 - pr.left
          : phase === 7
            ? br.left + br.width * 0.28 - pr.left
            : phase === 6 || phase === 8
              ? br.left + br.width * 0.5 - pr.left
              : phase === 5
                ? br.left + br.width * 0.35 - pr.left
                : phase === 3
                  ? br.left + br.width * 0.55 - pr.left
                  : phase === 4
                    ? br.left + br.width * 0.2 - pr.left
                    : br.left + br.width / 2 - pr.left;
    const y1 =
      phase === 10
        ? br.top + br.height * 0.42 - pr.top
        : phase === 6 || phase === 7 || phase === 8 || phase === 9
          ? br.top - pr.top
          : br.top + br.height - pr.top;
    const x2 = tx;
    const y2 = ty;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - (cornerPhases ? 24 : 18);
    arrow.setAttribute("viewBox", `0 0 ${pr.width} ${pr.height}`);
    arrow.style.width = `${pr.width}px`;
    arrow.style.height = `${pr.height}px`;
    arrow.innerHTML = `
      <defs>
        <marker id="setup-coach-head" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#c4a14a"/>
        </marker>
      </defs>
      <path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#c4a14a" stroke-width="2.4" marker-end="url(#setup-coach-head)"/>
    `;
    return { pr, tx, ty };
  };

  const { mapWrap, positionRoot } = mountCoachOverlays(preview);

  const layoutMainDeck = () => {
    const dealRoot = appEl.querySelector("#setup-deal-main-deck");
    const pxRoot = positionRoot || mapWrap;
    if (!dealRoot || !deck || !pxRoot || !mapWrap) return;
    if (_setupMainDeckPlaced && dealRoot.classList.contains("is-settled-layer")) {
      return;
    }
    const origin = pxRoot.getBoundingClientRect();
    const svg = mapWrap.querySelector(".map-svg");
    const united = svg?.querySelector(".map-board-united");
    const boardEl = united || svg;
    const boardScreen = boardEl?.getBoundingClientRect();
    const svgAnchored = isMainDeckSvgAnchored(dealRoot);
    const foHost = dealRoot.parentElement?.classList?.contains("map-action-deck-fo-host")
      ? dealRoot.parentElement
      : null;
    const box = svgAnchored && foHost
      ? { left: 0, top: 0, width: foHost.clientWidth, height: foHost.clientHeight }
      : measureActionDeckLipBox(pxRoot, preview);
    if (!box || (!svgAnchored && origin.width < 8) || box.width < 2 || !boardScreen?.width) return;

    const aspect = ACTION_CARD_ASPECT_W / ACTION_CARD_ASPECT_H;
    const gap = 10;
    const pad = 6;
    const landW = box.width;
    const landH = box.height;
    const { fitRotW, fitRotH } = htmlCardFitVarsForLip(box);
    /* Kontener karty = dokładnie prostokąt lip (jak rect map-card-slot-lip w SVG). */
    const x1 = svgAnchored ? 0 : box.left;
    const y1 = svgAnchored ? 0 : box.top;

    const mapFace = svg?.querySelector(".map-board-face");
    const mapFaceScreen = mapFace?.getBoundingClientRect();
    const boardTop = boardScreen.top - origin.top;
    const boardLeft = boardScreen.left - origin.left;
    const boardH = boardScreen.height;
    const mapTopInLayer = mapFaceScreen ? mapFaceScreen.top - origin.top : boardTop;
    const mapH = mapFaceScreen?.height ?? boardH;
    const layerW = origin.width;

    /* Stos tasowania — wyższy, góra = góra mapy (map-board-face) */
    let portraitH = Math.min(Math.max(156, mapH * 0.9), mapH - 6);
    portraitH = Math.min(portraitH, 300);
    let portraitW = portraitH * aspect;
    const maxStackW = Math.max(48, layerW - 2 * pad);
    if (portraitW > maxStackW) {
      portraitW = maxStackW;
      portraitH = portraitW / aspect;
    }

    const roomLeftOfBoard = boardLeft - gap - pad;
    let x0Base = pad;
    if (roomLeftOfBoard >= portraitW * 0.92) {
      x0Base = boardLeft - portraitW - gap;
    } else if (roomLeftOfBoard >= 40) {
      portraitW = Math.min(portraitW, roomLeftOfBoard);
      portraitH = portraitW / aspect;
      x0Base = boardLeft - portraitW - gap;
    }
    x0Base = Math.max(pad, Math.min(x0Base, layerW - portraitW - pad));
    const y0Base = mapTopInLayer;

    [...dealRoot.querySelectorAll(".setup-deal-card--main-deck")].forEach((card, i) => {
      const fanX = i * 0.55;
      const fanY = i * -1.35;
      card.style.setProperty("--w", `${portraitW}px`);
      card.style.setProperty("--h", `${portraitH}px`);
      card.style.setProperty("--w1", `${landW}px`);
      card.style.setProperty("--h1", `${landH}px`);
      card.style.setProperty("--x0", `${x0Base + fanX}px`);
      card.style.setProperty("--y0", `${y0Base + fanY}px`);
      /* Wjazd z lewej tylko tyle, ile jest miejsca w warstwie — karta nie wychodzi poza ekran (na telefonie byłby widoczny sam róg). */
      const enterShift = Math.max(0, Math.min(96, x0Base + fanX - 2));
      card.style.setProperty("--x-enter", `${x0Base + fanX - enterShift}px`);
      card.style.setProperty("--y-enter", `${y0Base + fanY + 14}px`);
      card.style.setProperty("--x1", `${x1}px`);
      card.style.setProperty("--y1", `${y1}px`);
      card.style.setProperty("--x1-fly", `${x1 + landW / 2 - portraitW / 2}px`);
      card.style.setProperty("--y1-fly", `${y1 + landH / 2 - portraitH / 2}px`);
      /* Ten sam wizualny rozmiar co tył w SVG (`cardFitInLipRect`), bez podwójnego scale */
      const seatScale = mainDeckSeatScaleForPortraitInLip(
        { width: landW, height: landH },
        portraitW,
        portraitH
      );
      card.style.setProperty("--seat-scale", `${seatScale}`);
      card.style.setProperty("--fit-rot-h", `${fitRotH}px`);
      card.style.setProperty("--fit-rot-w", `${fitRotW}px`);
      card.style.zIndex = String(24 + i);
    });
  };

  /* Po zmianie kroku (Dalej/Wstecz) stara animacja zawisa i nic już nie rusza. */
  const sleep = (ms) =>
    new Promise((r) =>
      window.setTimeout(() => {
        if (bindGen === _coachBindGen) r();
      }, ms)
    );
  /* Timer animacji tej fazy: po zmianie fazy (Dalej/Wstecz) nie ruszamy już kart. */
  const coachLater = (fn, ms) =>
    window.setTimeout(() => {
      if (bindGen === _coachBindGen) fn();
    }, ms);

  const runMainDeckEnter = () => {
    const dealRoot = appEl.querySelector("#setup-deal-main-deck");
    if (!dealRoot) return;
    if (dealRoot.classList.contains("is-settled-layer") && _setupDeckCoachPhase !== 0) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      layoutMainDeck();
      settleMainDeckRoot(dealRoot);
      return;
    }
    if (dealRoot.dataset.enterRunning === "1") return;
    dealRoot.dataset.enterRunning = "1";
    const cards = [...dealRoot.querySelectorAll(".setup-deal-card--main-deck")];

    const runShufflePass = () =>
      new Promise((resolve) => {
        dealRoot.classList.remove("is-shuffling");
        void dealRoot.offsetWidth;
        dealRoot.classList.add("is-shuffling");
        window.setTimeout(resolve, 860);
      });

    const waitFrame = () =>
      new Promise((resolve) => requestAnimationFrame(() => resolve()));

    const runFlyToSlot = () =>
      new Promise((resolve) => {
        layoutMainDeck();
        dealRoot.classList.add("is-flying");
        cards.forEach((c) =>
          c.classList.remove("is-dealt", "is-settled", "is-landing", "is-stack-hidden", "is-slot-horizontal", "is-seating")
        );
        cards.forEach((card, i) => {
          coachLater(
            () => card.classList.add("is-dealt", "is-landing"),
            20 + i * 22
          );
        });
        coachLater(() => {
          layoutMainDeck();
          cards.forEach((c) => c.classList.remove("is-landing"));
          dealRoot.classList.remove("is-flying");
          resolve();
        }, 800);
      });

    const runSeatOnSlot = () =>
      new Promise((resolve) => {
        const reduceSeat =
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        layoutMainDeck();
        const topCard = cards[cards.length - 1];
        if (!topCard) {
          resolve();
          return;
        }
        cards.forEach((c) => {
          if (c !== topCard) c.classList.add("is-stack-hidden");
        });
        if (reduceSeat) {
          resolve();
          return;
        }
        dealRoot.classList.add("is-seating");
        void topCard.offsetWidth;
        requestAnimationFrame(() => {
          topCard.classList.add("is-seating");
        });
        coachLater(() => {
          dealRoot.classList.remove("is-seating");
          topCard.classList.remove("is-seating");
          topCard.classList.add("is-seated-visual");
          resolve();
        }, 760);
      });

    /** Reset + schowanie SVG, stos od razu poza lewą krawędzią → wjazd na miejsce tasowania */
    const prepareDeckFromLeft = () =>
      new Promise((resolve) => {
        const screen = appEl.querySelector(".setup-screen");
        resetMainDeckCycle(dealRoot, cards, { keepSvgSettled: true });
        layoutMainDeck();
        dealRoot.classList.add("is-idle", "is-ready", "is-deck-entering");
        dealRoot.classList.remove("is-deck-entered");
        void dealRoot.offsetWidth;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            screen?.classList.remove("setup-screen--main-deck-settled");
            dealRoot.classList.add("is-deck-entered");
            coachLater(() => {
              dealRoot.classList.remove("is-deck-entering", "is-deck-entered");
              resolve();
            }, 720);
          });
        });
      });

    (async () => {
      try {
        dealRoot.classList.remove("is-settled-layer", "is-positioned");
        if (bindGen === _coachBindGen && _setupDeckCoachPhase === 0) {
          await prepareDeckFromLeft();
          await waitFrame();
          for (let pass = 0; pass < 3; pass++) {
            if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== 0) break;
            await runShufflePass();
          }
          if (bindGen === _coachBindGen && _setupDeckCoachPhase === 0) {
            dealRoot.classList.remove("is-shuffling");
            await runFlyToSlot();
            await runSeatOnSlot();
            await waitFrame();
            applyMainDeckLandedState(dealRoot);
          }
        }
      } finally {
        delete dealRoot.dataset.enterRunning;
        if (bindGen !== _coachBindGen) return;
        if (_setupDeckCoachPhase === 0) {
          layoutMainDeck();
          settleMainDeckRoot(dealRoot);
        } else if (!_setupMainDeckPlaced) {
          layoutMainDeck();
          snapMainDeckToSlot(preview);
        }
      }
    })();
  };

  const layoutPoolGroup = (dealRoot, targetSlots) => {
    if (!dealRoot || !deck || !targetSlots.length || !positionRoot) return;
    const deckBox =
      measureActionDeckLipBox(positionRoot, preview) ||
      measureSlotBoxInLayer(positionRoot, deck, { metric: "lip" });
    if (!deckBox?.width) return;

    [...dealRoot.querySelectorAll(".setup-deal-card--pool")].forEach((card, i) => {
      const slot = targetSlots[i];
      if (!slot) return;
      const slotBox = measureSlotBoxInLayer(positionRoot, slot, { metric: "lip" });
      if (!slotBox?.width) return;

      let landW = slotBox.width;
      let landH = slotBox.height;
      let deckW = deckBox.width;
      let deckH = deckBox.height;
      if (landH > landW) [landW, landH] = [landH, landW];
      if (deckH > deckW) [deckW, deckH] = [deckH, deckW];

      const slotFit = cardFitInLipRect({ x: 0, y: 0, w: landW, h: landH });
      const portraitW = slotFit.unrotated.w;
      const portraitH = slotFit.unrotated.h;

      const fanX = i * 1.2;
      const fanY = i * -0.9;
      /* Poziomy shell = prostokąt lip (jak osadzona talia). */
      const x0 = deckBox.left + (deckW - landW) / 2 + fanX;
      const y0 = deckBox.top + (deckH - landH) / 2 + fanY;

      const x1 = slotBox.left;
      const y1 = slotBox.top;
      const x1Fly = slotBox.left;
      const y1Fly = slotBox.top;
      const seatScale = mainDeckSeatScaleForPortraitInLip(
        { width: landW, height: landH },
        portraitW,
        portraitH
      );
      const { fitRotW, fitRotH } = htmlCardFitVarsForLip({ width: landW, height: landH });

      card.style.setProperty("--w", `${landW}px`);
      card.style.setProperty("--h", `${landH}px`);
      card.style.setProperty("--w1", `${landW}px`);
      card.style.setProperty("--h1", `${landH}px`);
      card.style.setProperty("--x0", `${x0}px`);
      card.style.setProperty("--y0", `${y0}px`);
      card.style.setProperty("--x1", `${x1}px`);
      card.style.setProperty("--y1", `${y1}px`);
      card.style.setProperty("--x1-fly", `${x1Fly}px`);
      card.style.setProperty("--y1-fly", `${y1Fly}px`);
      card.style.setProperty("--seat-scale", `${seatScale}`);
      card.style.setProperty("--fit-rot-w", `${fitRotW}px`);
      card.style.setProperty("--fit-rot-h", `${fitRotH}px`);
      card.style.zIndex = String(32 + i);
    });
  };

  const dealOneZeroPoolCard = async (dealRoot, card) => {
    dealRoot.classList.add("is-flying");
    card.classList.add("is-dealt", "is-landing");
    await sleep(540);
    dealRoot.classList.remove("is-flying");
    card.classList.remove("is-landing");
    card.classList.add("is-flipped");
    await sleep(480);
    card.classList.add("is-settled");
    await sleep(80);
  };

  const returnZeroPoolCardToDeck = async (dealRoot, card, { keepFaceRevealed = false } = {}) => {
    if (!keepFaceRevealed) {
      card.classList.remove("is-flipped");
      await sleep(480);
    }
    card.classList.remove("is-dealt", "is-settled", "is-landing");
    layoutPoolGroup(dealRoot, zeroSlots);
    card.style.zIndex = "44";
    dealRoot.classList.add("is-flying");
    await sleep(540);
    dealRoot.classList.remove("is-flying");
    card.style.zIndex = "";
    await sleep(80);
  };

  const runZeroPoolRejectThird = async (dealRoot, card) => {
    await returnZeroPoolCardToDeck(dealRoot, card, { keepFaceRevealed: true });
    if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== 1) return;
    card.classList.remove("is-flipped");
    await sleep(480);
    setPoolDealCardCost(card, 0);
    await sleep(220);
    layoutPoolGroup(dealRoot, zeroSlots);
    await dealOneZeroPoolCard(dealRoot, card);
  };

  const resetPoolDealCycle = (dealRoot, targetSlots, dealCosts) => {
    dealRoot.classList.remove("is-settled-layer", "is-positioned", "is-flying", "is-seating");
    dealRoot.classList.add("is-ready");
    [...dealRoot.querySelectorAll(".setup-deal-card--pool")].forEach((c, i) => {
      c.classList.remove(
        "is-dealt",
        "is-flipped",
        "is-settled",
        "is-landing",
        "is-seating"
      );
      c.classList.add("is-slot-horizontal");
      c.style.zIndex = "";
      setPoolDealCardCost(c, dealCosts[i] ?? 0);
    });
    layoutPoolGroup(dealRoot, targetSlots);
  };

  const runPoolDealRound = async (dealRoot, targetSlots, coachPhaseNum, { rejectThird = false } = {}) => {
    const cards = [...dealRoot.querySelectorAll(".setup-deal-card--pool")];
    for (let i = 0; i < cards.length; i++) {
      if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== coachPhaseNum) return;
      const card = cards[i];
      layoutPoolGroup(dealRoot, targetSlots);
      await dealOneZeroPoolCard(dealRoot, card);
      if (rejectThird && i === 2) {
        await runZeroPoolRejectThird(dealRoot, card);
      }
    }
  };

  let poolDealLoopBusy = false;

  const runCoachPoolDealLoop = ({
    rootId,
    targetSlots,
    dealCosts,
    finalCosts,
    coachPhaseNum,
    rejectThird = false,
  }) => {
    const dealRoot = appEl.querySelector(rootId);
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...dealRoot.querySelectorAll(".setup-deal-card--pool")];
    cards.forEach((c) => c.classList.add("is-slot-horizontal"));
    layoutPoolGroup(dealRoot, targetSlots);
    if (reduce) {
      cards.forEach((c, i) => {
        setPoolDealCardCost(c, (finalCosts ?? dealCosts)[i] ?? 0);
        c.classList.add("is-dealt", "is-flipped", "is-settled");
      });
      dealRoot.classList.add("is-ready", "is-settled-layer", "is-positioned");
      return;
    }
    if (!cards.length) return;
    if (poolDealLoopBusy) return;
    poolDealLoopBusy = true;
    dealRoot.classList.add("is-ready");
    dealRoot.classList.remove("is-settled-layer", "is-flying", "is-seating");

    (async () => {
      try {
        const motionOk = !(
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );
        const pauseBeforeDeckReset = motionOk ? 520 : 0;
        const pauseAfterCardsOnDeck = motionOk ? 720 : 0;
        while (bindGen === _coachBindGen && _setupDeckCoachPhase === coachPhaseNum) {
          const root = appEl.querySelector(rootId);
          if (!root || root.classList.contains("is-settled-layer")) break;
          await runPoolDealRound(root, targetSlots, coachPhaseNum, { rejectThird });
          if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== coachPhaseNum) break;
          if (pauseBeforeDeckReset > 0) await sleep(pauseBeforeDeckReset);
          /* Po zmianie kroku (Dalej/Wstecz) nie cofamy kart na stos — rząd został już ułożony. */
          if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== coachPhaseNum) break;
          resetPoolDealCycle(root, targetSlots, dealCosts);
          if (pauseAfterCardsOnDeck > 0) await sleep(pauseAfterCardsOnDeck);
        }
      } finally {
        poolDealLoopBusy = false;
        /* Użytkownik poszedł dalej w trakcie animacji — ułożone karty mają zostać na polach. */
        if (_setupDeckCoachPhase > coachPhaseNum) settleCoachDealRoot(appEl.querySelector(rootId));
      }
    })();
  };

  const runZeroPoolDeal = () =>
    runCoachPoolDealLoop({
      rootId: "#setup-deal-zero",
      targetSlots: zeroSlots,
      dealCosts: SETUP_POOL_ZERO_DEAL_COSTS,
      finalCosts: SETUP_POOL_ZERO_FINAL_COSTS,
      coachPhaseNum: 1,
      rejectThird: true,
    });

  const runRestPoolDeal = () =>
    runCoachPoolDealLoop({
      rootId: "#setup-deal-rest",
      targetSlots: restSlots,
      dealCosts: SETUP_POOL_REST_DEAL_COSTS,
      coachPhaseNum: 2,
      rejectThird: false,
    });

  const slotForExploreCard = (card) => {
    const rawId = card.getAttribute("data-slot-target");
    if (rawId === "elixir") return elixirSlot;
    if (rawId === "trophy") return trophySlot;
    const id = Number(rawId);
    return exploreSlots.find((s) => Number(s?.getAttribute("data-slot")) === id) || null;
  };

  const layoutExploreGroup = (dealRoot) => {
    if (!dealRoot || !positionRoot) return;
    const pad = coachLeftShufflePadBox(positionRoot, preview);
    if (!pad) return;
    const { portraitW, portraitH, x0Base, y0Base } = pad;

    [...dealRoot.querySelectorAll(".setup-deal-card--explore")].forEach((card, i) => {
      const slot = slotForExploreCard(card);
      if (!slot) return;
      const slotBox = measureSlotBoxInLayer(positionRoot, slot, { metric: "lip" });
      if (!slotBox?.width) return;

      let landW = slotBox.width;
      let landH = slotBox.height;
      if (landH > landW) [landW, landH] = [landH, landW];
      const slotFit = cardFitInLipRect({ x: 0, y: 0, w: landW, h: landH });
      const lipPortraitW = slotFit.unrotated.w;
      const lipPortraitH = slotFit.unrotated.h;

      const fanX = 0.55;
      const fanY = -1.35;
      const x1 = slotBox.left;
      const y1 = slotBox.top;
      const seatScale = mainDeckSeatScaleForPortraitInLip(
        { width: landW, height: landH },
        portraitW,
        portraitH
      );
      const { fitRotW, fitRotH } = htmlCardFitVarsForLip({ width: landW, height: landH });

      card.style.setProperty("--w", `${portraitW}px`);
      card.style.setProperty("--h", `${portraitH}px`);
      card.style.setProperty("--w1", `${landW}px`);
      card.style.setProperty("--h1", `${landH}px`);
      card.style.setProperty("--x0", `${x0Base + fanX}px`);
      card.style.setProperty("--y0", `${y0Base + fanY}px`);
      /* Wjazd z lewej tylko tyle, ile jest miejsca w warstwie — karta nie wychodzi poza ekran (na telefonie byłby widoczny sam róg). */
      const enterShift = Math.max(0, Math.min(96, x0Base + fanX - 2));
      card.style.setProperty("--x-enter", `${x0Base + fanX - enterShift}px`);
      card.style.setProperty("--y-enter", `${y0Base + fanY + 14}px`);
      card.style.setProperty("--x1", `${x1}px`);
      card.style.setProperty("--y1", `${y1}px`);
      card.style.setProperty("--x1-fly", `${x1 + landW / 2 - portraitW / 2}px`);
      card.style.setProperty("--y1-fly", `${y1 + landH / 2 - portraitH / 2}px`);
      card.style.setProperty("--seat-scale", `${seatScale}`);
      card.style.setProperty("--fit-rot-w", `${fitRotW}px`);
      card.style.setProperty("--fit-rot-h", `${fitRotH}px`);
      card.style.setProperty("--lip-fit-w", `${lipPortraitW}px`);
      card.style.setProperty("--lip-fit-h", `${lipPortraitH}px`);

      const dealIndex = Number(card.getAttribute("data-deal"));
      const isSettled = card.classList.contains("is-settled");
      const isActive = card.classList.contains("is-cycle-active");

      if (isSettled) {
        card.style.zIndex = String(26 + (Number.isFinite(dealIndex) ? dealIndex : i));
        card.style.setProperty("--w1", `${landW}px`);
        card.style.setProperty("--h1", `${landH}px`);
      } else if (isActive) {
        card.style.zIndex = "58";
      } else {
        /* Czekające talie poza sceną — nie nakładają się na tasowanie (np. zdarzenia nad miastami). */
        card.style.zIndex = "2";
        card.style.setProperty("--x0", `${x0Base + fanX}px`);
        card.style.setProperty("--y0", `${y0Base + fanY}px`);
      }
    });
  };

  const resetExploreDealCycle = (dealRoot) => {
    if (!dealRoot) return;
    dealRoot.classList.remove("is-flying", "is-shuffling", "is-seating", "is-stacking");
    dealRoot.querySelectorAll(".setup-deal-card--explore").forEach((card) => {
      card.classList.remove(
        "is-dealt",
        "is-settled",
        "is-landing",
        "is-shuffling",
        "is-revealed",
        "is-seating",
        "is-slot-horizontal",
        "is-explore-entering",
        "is-explore-entered"
      );
      card.querySelectorAll(".setup-deal-events-layer").forEach((layer) => {
        layer.classList.remove("is-placed", "is-flying-layer");
      });
      card.querySelectorAll(".setup-deal-explore-stack-card").forEach((c) => {
        c.classList.remove("is-stack-hidden");
      });
      card.classList.remove("is-cycle-active");
    });
    layoutExploreGroup(dealRoot);
  };

  const runExploreShufflePass = (dealRoot, card) =>
    new Promise((resolve) => {
      dealRoot.classList.remove("is-shuffling");
      card?.classList.remove("is-shuffling");
      void dealRoot.offsetWidth;
      dealRoot.classList.add("is-shuffling");
      card?.classList.add("is-shuffling");
      coachLater(() => {
        dealRoot.classList.remove("is-shuffling");
        card?.classList.remove("is-shuffling");
        resolve();
      }, 860);
    });

  const prepareExploreFromLeft = (dealRoot, card) =>
    new Promise((resolve) => {
      layoutExploreGroup(dealRoot);
      card.classList.remove("is-dealt", "is-explore-entered", "is-slot-horizontal");
      card.classList.add("is-explore-entering", "is-cycle-active");
      layoutExploreGroup(dealRoot);
      void card.offsetWidth;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.classList.add("is-explore-entered");
          coachLater(() => {
            card.classList.remove("is-explore-entering", "is-explore-entered");
            resolve();
          }, 720);
        });
      });
    });

  const runExploreFlyToSlot = (dealRoot, card) =>
    new Promise((resolve) => {
      layoutExploreGroup(dealRoot);
      dealRoot.classList.add("is-flying");
      card.classList.add("is-dealt", "is-landing");
      coachLater(() => {
        layoutExploreGroup(dealRoot);
        card.classList.remove("is-landing");
        dealRoot.classList.remove("is-flying");
        resolve();
      }, 780);
    });

  /** Zmniejszenie shella na lip (bez odkrywania awersu) — np. przed układaniem zdarzeń. */
  const runExploreSeatShell = (dealRoot, card) =>
    new Promise((resolve) => {
      layoutExploreGroup(dealRoot);
      dealRoot.classList.add("is-seating");
      card.classList.add("is-seating", "is-slot-horizontal");
      coachLater(() => {
        dealRoot.classList.remove("is-seating");
        card.classList.remove("is-seating", "is-dealt");
        layoutExploreGroup(dealRoot);
        resolve();
      }, 760);
    });

  const runExploreSeatPortrait = (dealRoot, card) =>
    new Promise((resolve) => {
      const reduce =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutExploreGroup(dealRoot);
      if (reduce) {
        card.classList.remove("is-dealt", "is-cycle-active");
        card.classList.add("is-revealed", "is-settled", "is-slot-horizontal");
        layoutExploreGroup(dealRoot);
        resolve();
        return;
      }
      /* Obrót w miejscu: karta dolatuje na pole jako pionowa, potem obraca się o −90° na polu. */
      dealRoot.classList.add("is-seating");
      void card.offsetWidth;
      requestAnimationFrame(() => {
        card.classList.add("is-seating");
      });
      coachLater(() => {
        card.classList.add("is-seat-swap");
        dealRoot.classList.remove("is-seating");
        card.classList.remove("is-seating", "is-dealt", "is-cycle-active");
        card.classList.add("is-revealed", "is-settled", "is-slot-horizontal");
        layoutExploreGroup(dealRoot);
        void card.offsetWidth;
        requestAnimationFrame(() => card.classList.remove("is-seat-swap"));
        resolve();
      }, 780);
    });

  const runExploreEventsStack = (dealRoot, card) =>
    new Promise((resolve) => {
      const layers = [...card.querySelectorAll(".setup-deal-events-layer")];
      dealRoot.classList.add("is-stacking");
      layers.forEach((layer, i) => {
        coachLater(() => {
          layer.classList.add("is-flying-layer");
          coachLater(() => {
            layer.classList.add("is-placed");
            layer.classList.remove("is-flying-layer");
          }, 420);
        }, 120 + i * 240);
      });
      const endMs = 120 + layers.length * 240 + 520;
      coachLater(() => {
        dealRoot.classList.remove("is-stacking");
        card.classList.remove("is-cycle-active");
        card.classList.add("is-revealed", "is-settled");
        layoutExploreGroup(dealRoot);
        resolve();
      }, endMs);
    });

  let exploreDealLoopBusy = false;

  const runExploreDecksDeal = (rootSel = "#setup-deal-explore", phaseNum = 4) => {
    const dealRoot = appEl.querySelector(rootSel);
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layoutExploreGroup(dealRoot);
    if (reduce) {
      dealRoot.querySelectorAll(".setup-deal-card--explore").forEach((c) => {
        c.classList.add("is-dealt", "is-revealed", "is-settled", "is-slot-horizontal");
        c.querySelectorAll(".setup-deal-events-layer").forEach((l) => l.classList.add("is-placed"));
      });
      dealRoot.classList.add("is-ready", "is-settled-layer", "is-positioned");
      return;
    }
    if (exploreDealLoopBusy) return;
    exploreDealLoopBusy = true;
    dealRoot.classList.add("is-ready");
    dealRoot.classList.remove("is-settled-layer", "is-flying", "is-shuffling", "is-stacking");

    const orderedCards = [...dealRoot.querySelectorAll(".setup-deal-card--explore")].sort(
      (a, b) => Number(a.dataset.deal) - Number(b.dataset.deal)
    );

    (async () => {
      try {
        const motionOk = !(
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );
        const pauseBetweenDecks = motionOk ? 380 : 0;
        while (bindGen === _coachBindGen && _setupDeckCoachPhase === phaseNum) {
          const root = appEl.querySelector(rootSel);
          if (!root || root.classList.contains("is-settled-layer")) break;
          resetExploreDealCycle(root);
          for (const card of orderedCards) {
            if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== phaseNum) break;
            const isEvents = card.classList.contains("setup-deal-card--explore-events");
            await prepareExploreFromLeft(root, card);
            for (let pass = 0; pass < 3; pass++) {
              if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== phaseNum) break;
              await runExploreShufflePass(root, card);
            }
            await runExploreFlyToSlot(root, card);
            if (isEvents) {
              await runExploreSeatShell(root, card);
              await runExploreEventsStack(root, card);
            } else {
              await runExploreSeatPortrait(root, card);
            }
            if (pauseBetweenDecks > 0) await sleep(pauseBetweenDecks);
          }
          if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== phaseNum) break;
          /* Jedno przejście i koniec: karty zostają na polach (wcześniej pętla czyściła je i zaczynała od nowa). */
          settleCoachDealRoot(appEl.querySelector(rootSel));
          break;
        }
      } finally {
        exploreDealLoopBusy = false;
        if (_setupDeckCoachPhase > phaseNum) settleCoachDealRoot(appEl.querySelector(rootSel));
      }
    })();
  };

  const layoutDealGroup = (dealRoot, targetSlots) => {
    if (!dealRoot || !deck || !targetSlots.length) return;
    if (dealRoot.id === "setup-deal-zero" || dealRoot.id === "setup-deal-rest") {
      layoutPoolGroup(dealRoot, targetSlots);
      return;
    }
    if (dealRoot.id === "setup-deal-explore" || dealRoot.id === "setup-deal-potions") {
      layoutExploreGroup(dealRoot);
      return;
    }
    const pr = previewOrigin();
    const dr = deck.getBoundingClientRect();
    if (pr.width < 8 || dr.width < 2) return;
    const isNotchDeal =
      dealRoot.id === "setup-deal-elixir" || dealRoot.id === "setup-deal-trophy";

    [...dealRoot.querySelectorAll(".setup-deal-card")].forEach((card, i) => {
      const slot = targetSlots[i];
      if (!slot) return;
      const sr = slot.getBoundingClientRect();
      /* Wcięcia: dokładnie szerokość wycięcia */
      const w = isNotchDeal ? Math.max(24, sr.width) : Math.max(28, sr.width);
      const h = isNotchDeal ? Math.max(22, sr.height) : Math.max(40, sr.height);
      const x0 = dr.left - pr.left + (dr.width - w) / 2;
      const y0 = dr.top - pr.top + (dr.height - h) / 2;
      const x1 = sr.left - pr.left + (sr.width - w) / 2;
      const y1 = sr.top - pr.top + (sr.height - h) / 2;
      card.style.setProperty("--w", `${w}px`);
      card.style.setProperty("--h", `${h}px`);
      card.style.setProperty("--x0", `${x0}px`);
      card.style.setProperty("--y0", `${y0}px`);
      card.style.setProperty("--x1", `${x1}px`);
      card.style.setProperty("--y1", `${y1}px`);
      card.style.zIndex = String(20 - i);
    });
  };

  const runDealGroup = (dealRoot) => {
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...dealRoot.querySelectorAll(".setup-deal-card")].filter(
      (c) => !c.classList.contains("is-settled") && !c.classList.contains("is-dealt")
    );
    if (reduce) {
      cards.forEach((c) => c.classList.add("is-dealt", "is-flipped"));
      dealRoot.classList.add("is-ready");
      return;
    }
    dealRoot.classList.add("is-ready");
    cards.forEach((card, i) => {
      coachLater(() => card.classList.add("is-dealt"), 80 + i * 160);
      coachLater(() => card.classList.add("is-flipped"), 420 + i * 220);
    });
  };

  const layoutMonsterStacks = () => {
    if (phase < 6 || !deck) return;
    const dealRoot = appEl.querySelector("#setup-deal-monsters");
    if (!dealRoot) return;
    const pr = previewOrigin();
    const dr = deck.getBoundingClientRect();
    if (pr.width < 8 || dr.width < 2) return;

    dealRoot.querySelectorAll(".setup-deal-card--monster").forEach((card, i) => {
      const slot = monsterCardSlots[i];
      if (!slot) return;
      /* wymiary z pola (well), nie z grupy — grupa obejmuje też warstwy stosu i zniekształcała proporcje karty */
      const sr = (slot.querySelector(".map-monster-card-well") || slot).getBoundingClientRect();
      const w = Math.max(22, sr.width);
      const h = Math.max(36, sr.height);
      card.style.setProperty("--w", `${w}px`);
      card.style.setProperty("--h", `${h}px`);
      card.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - w) / 2}px`);
      card.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - h) / 2}px`);
      card.style.setProperty("--x1", `${sr.left - pr.left}px`);
      card.style.setProperty("--y1", `${sr.top - pr.top - 4 * h * 0.06}px`);
      card.style.zIndex = String(24 - i);
    });

    dealRoot.querySelectorAll(".setup-monster-token-chip").forEach((chip, i) => {
      const slot = monsterTokenSlots[i];
      if (!slot) return;
      const sr = slot.getBoundingClientRect();
      const size = Math.max(22, Math.min(sr.width, sr.height) * 1.05);
      chip.style.setProperty("--s", `${size}px`);
      chip.style.setProperty(
        "--x0",
        `${dr.left - pr.left + (dr.width - size) / 2}px`
      );
      chip.style.setProperty(
        "--y0",
        `${dr.top - pr.top + (dr.height - size) / 2}px`
      );
      chip.style.setProperty(
        "--x1",
        `${sr.left - pr.left + (sr.width - size) / 2}px`
      );
      chip.style.setProperty(
        "--y1",
        `${sr.top - pr.top + (sr.height - size) / 2}px`
      );
      chip.style.zIndex = String(26 - i);
    });
  };

  const layoutLocFight = () => {
    if (phase < 8 || !deck) return;
    const dealRoot = appEl.querySelector("#setup-deal-loc-fight");
    if (!dealRoot) return;
    const pr = previewOrigin();
    const dr = deck.getBoundingClientRect();
    if (pr.width < 8 || dr.width < 2) return;

    dealRoot.querySelectorAll(".setup-loc-token-chip").forEach((chip, i) => {
      const slot = locTokenSlots[i];
      if (!slot) return;
      const sr = slot.getBoundingClientRect();
      const size = Math.max(26, Math.min(sr.width, sr.height) * 1.05);
      chip.style.setProperty("--s", `${size}px`);
      chip.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
      chip.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
      chip.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
      chip.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
      chip.style.zIndex = String(28 - i);
    });

    const fightCard = dealRoot.querySelector(".setup-deal-card--fight");
    if (fightCard && fightSlot) {
      const sr = fightSlot.getBoundingClientRect();
      const w = Math.max(10, sr.width);
      const h = Math.max(14, sr.height);
      fightCard.style.setProperty("--w", `${w}px`);
      fightCard.style.setProperty("--h", `${h}px`);
      fightCard.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - w) / 2}px`);
      fightCard.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - h) / 2}px`);
      fightCard.style.setProperty("--x1", `${sr.left - pr.left}px`);
      fightCard.style.setProperty("--y1", `${sr.top - pr.top}px`);
      fightCard.style.zIndex = "30";
    }
  };

  const layoutGoldDice = () => {
    if (phase < 7 || !deck) return;
    const dealRoot = appEl.querySelector("#setup-deal-gold-dice");
    if (!dealRoot) return;
    const pr = previewOrigin();
    const dr = deck.getBoundingClientRect();
    if (pr.width < 8 || dr.width < 2) return;

    const goldEls = [...preview.querySelectorAll(".map-gold-coin")];
    dealRoot.querySelectorAll(".setup-gold-chip").forEach((chip, i) => {
      const slot = goldEls[i] || goldBank;
      if (!slot) return;
      const sr = slot.getBoundingClientRect();
      const size = Math.max(18, Math.min(sr.width, sr.height) * 1.1);
      chip.style.setProperty("--s", `${size}px`);
      chip.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
      chip.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
      chip.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
      chip.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
      chip.style.zIndex = String(32 - i);
    });

    dealRoot.querySelectorAll(".setup-die-chip").forEach((chip, i) => {
      const slot = dieSlots[i];
      if (!slot) return;
      const sr = slot.getBoundingClientRect();
      /* ramka obróconej kości jest większa od samej kości — kostka ma rozmiar bez obrotu, żeby się nie nakładały */
      const size = Math.max(18, Math.min(sr.width, sr.height) * 0.8);
      chip.style.setProperty("--s", `${size}px`);
      chip.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
      chip.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
      chip.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
      chip.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
      chip.style.zIndex = String(36 - i);
    });
  };

  const layoutAreaCards = () => {
    if (phase < 9 || !deck) return;
    const dealRoot = appEl.querySelector("#setup-deal-area-cards");
    if (!dealRoot) return;
    const pr = previewOrigin();
    const dr = deck.getBoundingClientRect();
    if (pr.width < 8 || dr.width < 2) return;
    dealRoot.querySelectorAll(".setup-area-card-chip").forEach((chip, n) => {
      const i = Number(chip.dataset.dealArea ?? n);
      const slot = cardTokenSlots[i];
      if (!slot) return;
      const sr = slot.getBoundingClientRect();
      const size = Math.max(24, Math.min(sr.width, sr.height));
      chip.style.setProperty("--s", `${size}px`);
      chip.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
      chip.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
      chip.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
      chip.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
      chip.style.zIndex = String(45 - i);
    });
  };

  const layoutMonsterSpawn = () => {
    if (phase < 9 || !deck) return;
    const dealRoot = appEl.querySelector("#setup-deal-monster-spawn");
    if (!dealRoot) return;
    const pr = previewOrigin();
    const dr = deck.getBoundingClientRect();
    if (pr.width < 8 || dr.width < 2) return;

    dealRoot.querySelectorAll(".setup-deal-card--spawn").forEach((card, n) => {
      const i = Number(card.dataset.deal ?? n);
      const slot = spawnCardSlots[i];
      if (!slot) return;
      const sr = (slot.querySelector(".map-card-slot-well") || slot).getBoundingClientRect();
      /* Cała karta w rozmiarze pola (jak karty akcji po prawej) */
      const w = sr.width;
      const h = sr.height;
      card.style.setProperty("--w", `${w}px`);
      card.style.setProperty("--h", `${h}px`);
      card.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - w) / 2}px`);
      card.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - h) / 2}px`);
      card.style.setProperty("--x1", `${sr.left - pr.left}px`);
      card.style.setProperty("--y1", `${sr.top - pr.top}px`);
      card.style.zIndex = String(34 - i);
    });

    dealRoot.querySelectorAll(".setup-spawn-token-chip").forEach((chip, i) => {
      const node = spawnLocNodes[i];
      const fromTok = monsterTokenSlots[i] || deck;
      if (!node || !fromTok) return;
      const disc = node.querySelector(".map-node-disc");
      const nr = (disc || node).getBoundingClientRect();
      const fr = fromTok.getBoundingClientRect();
      /* Mniejsze niż dysk lokalizacji — nie zasłania numeru / nazwy */
      const size = Math.max(11, Math.min(nr.width, nr.height) * 0.72);
      chip.style.setProperty("--s", `${size}px`);
      chip.style.setProperty("--x0", `${fr.left - pr.left + (fr.width - size) / 2}px`);
      chip.style.setProperty("--y0", `${fr.top - pr.top + (fr.height - size) / 2}px`);
      chip.style.setProperty("--x1", `${nr.left - pr.left + (nr.width - size) / 2}px`);
      chip.style.setProperty("--y1", `${nr.top - pr.top + (nr.height - size) / 2}px`);
      chip.style.zIndex = String(42 - i);
    });
  };

  const layoutAll = () => {
    layoutMainDeck();
    if (phase === 0) layoutCoachSideTile();
    layoutDealGroup(appEl.querySelector("#setup-deal-zero"), zeroSlots);
    layoutDealGroup(appEl.querySelector("#setup-deal-rest"), restSlots);
    layoutDealGroup(appEl.querySelector("#setup-deal-explore"), exploreSlots);
    if (elixirSlot && trophySlot) {
      layoutDealGroup(appEl.querySelector("#setup-deal-potions"), [elixirSlot, trophySlot]);
    }
    layoutMonsterStacks();
    layoutLocFight();
    layoutGoldDice();
    layoutAreaCards();
    layoutMonsterSpawn();
    preview.querySelectorAll(".setup-deal.is-settled-layer").forEach((el) => {
      el.classList.add("is-positioned");
    });
  };

  const runLocFight = () => {
    const dealRoot = appEl.querySelector("#setup-deal-loc-fight");
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layoutLocFight();
    const chips = [...dealRoot.querySelectorAll(".setup-loc-token-chip")];
    const fightCard = dealRoot.querySelector(".setup-deal-card--fight");
    if (reduce) {
      chips.forEach((c) => c.classList.add("is-dealt"));
      fightCard?.classList.add("is-dealt");
      dealRoot.classList.add("is-ready");
      return;
    }
    dealRoot.classList.add("is-ready");
    /* Najpierw talia walki jest tasowana (3 razy), potem leci na pole, na końcu układają się stosiki żetonów. */
    const shuffleMs = 3 * 860;
    if (fightCard) {
      fightCard.classList.add("is-shuffling");
      coachLater(() => fightCard.classList.remove("is-shuffling"), shuffleMs);
      coachLater(() => fightCard.classList.add("is-dealt"), shuffleMs + 120);
    }
    chips.forEach((chip, i) => {
      coachLater(() => chip.classList.add("is-dealt"), shuffleMs + 700 + i * 220);
    });
  };

  const runGoldDice = () => {
    const dealRoot = appEl.querySelector("#setup-deal-gold-dice");
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layoutGoldDice();
    const golds = [...dealRoot.querySelectorAll(".setup-gold-chip")];
    const dice = [...dealRoot.querySelectorAll(".setup-die-chip")];
    const revealSvg = () => {
      /* Zostaw detale z SVG — chipy tylko do animacji dolotu */
      dealRoot.classList.add("is-revealed-svg");
    };
    if (reduce) {
      golds.forEach((c) => c.classList.add("is-dealt"));
      dice.forEach((c) => c.classList.add("is-dealt"));
      dealRoot.classList.add("is-ready");
      revealSvg();
      return;
    }
    dealRoot.classList.add("is-ready");
    dice.forEach((chip, i) => {
      coachLater(() => chip.classList.add("is-dealt"), 40 + i * 80);
    });
    golds.forEach((chip, i) => {
      coachLater(() => chip.classList.add("is-dealt"), 320 + i * 70);
    });
    coachLater(revealSvg, 920);
  };

  const runMonsterStacks = () => {
    const dealRoot = appEl.querySelector("#setup-deal-monsters");
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layoutMonsterStacks();
    const cards = [...dealRoot.querySelectorAll(".setup-deal-card--monster")];
    const chips = [...dealRoot.querySelectorAll(".setup-monster-token-chip")];
    if (reduce) {
      cards.forEach((c) => c.classList.add("is-dealt", "is-flipped"));
      chips.forEach((c) => c.classList.add("is-dealt"));
      dealRoot.classList.add("is-ready");
      return;
    }
    dealRoot.classList.add("is-ready");
    /* Karty po kolei: każda leci na swoje pole, a spod niej wyłania się następna z talii. */
    const stepMs = 1000;
    cards.forEach((card, i) => {
      coachLater(() => card.classList.add("is-dealt"), 150 + i * stepMs);
      coachLater(() => card.classList.add("is-flipped"), 150 + i * stepMs + 520);
    });
    chips.forEach((chip, i) => {
      coachLater(() => chip.classList.add("is-dealt"), 150 + i * stepMs + 700);
    });
  };

  const runAreaCards = () => {
    const dealRoot = appEl.querySelector("#setup-deal-area-cards");
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layoutAreaCards();
    const chips = [...dealRoot.querySelectorAll(".setup-area-card-chip")];
    if (reduce) {
      chips.forEach((c) => c.classList.add("is-dealt"));
      dealRoot.classList.add("is-ready");
      return;
    }
    dealRoot.classList.add("is-ready");
    chips.forEach((chip, i) => {
      coachLater(() => chip.classList.add("is-dealt"), 70 + i * 140);
    });
  };

  const applyDemoMonstersToBoard = () => {
    if (!state.board) state.board = defaultBoard();
    demoMonsterSetupRows().forEach((r) => {
      setMonsterForTerrain(state.board, r.terrain, r.loc.id, { level: r.level });
    });
    saveState();
  };

  const runMonsterSpawn = () => {
    const dealRoot = appEl.querySelector("#setup-deal-monster-spawn");
    if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layoutMonsterSpawn();
    const cards = [...dealRoot.querySelectorAll(".setup-deal-card--spawn")];
    const chips = [...dealRoot.querySelectorAll(".setup-spawn-token-chip")];
    if (reduce) {
      cards.forEach((c) => c.classList.add("is-dealt", "is-flipped"));
      chips.forEach((c) => c.classList.add("is-dealt"));
      dealRoot.classList.add("is-ready");
      applyDemoMonstersToBoard();
      return;
    }
    dealRoot.classList.add("is-ready");
    cards.forEach((card, i) => {
      coachLater(() => card.classList.add("is-dealt"), 80 + i * 160);
      coachLater(() => card.classList.add("is-flipped"), 340 + i * 180);
    });
    chips.forEach((chip, i) => {
      coachLater(() => chip.classList.add("is-dealt"), 420 + i * 200);
    });
    coachLater(() => applyDemoMonstersToBoard(), 420 + chips.length * 200 + 200);
  };

  const anchor =
    hl === 10
      ? spawnCardSlots[1] || spawnLocNodes[0] || highlight[0]
      : hl === 9
        ? cardTokenSlots[1] || cardTokenSlots[0] || highlight[0]
        : hl === 7
          ? diceTray || goldBank || highlight[0]
          : hl === 8
            ? locTokenSlots[1] || fightSlot || highlight[0]
            : hl === 6
              ? monsterCardSlots[1] || monsterCardSlots[0] || highlight[0]
              : hl === 3
                ? elixirSlot || highlight[0]
                : hl === 4
                    ? exploreSlots[1] || exploreSlots[0]
                    : phase >= 1
                      ? highlight[1] || highlight[0]
                      : highlight[0];
  const syncCoachLayout = (run) => {
    if (bindGen !== _coachBindGen) return;
    layoutAll();
    placeBubble(anchor);
    run?.();
  };
  const afterLayout = (run) => {
    requestAnimationFrame(() => syncCoachLayout(run));
    window.setTimeout(() => syncCoachLayout(), 440);
    window.setTimeout(() => syncCoachLayout(), 1300);
  };
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      if (bindGen !== _coachBindGen) return ro.disconnect();
      layoutAll();
    });
    ro.observe(preview);
    _coachResizeAbort.signal.addEventListener("abort", () => ro.disconnect());
  }
  if (hl === 1) {
    bindZeroPoolSlotPreviews(preview, zeroSlots, _coachResizeAbort.signal);
    afterLayout(() => runZeroPoolDeal());
  } else if (hl === 2) {
    bindRestPoolSlotPreviews(preview, restSlots, _coachResizeAbort.signal, zeroSlots);
    afterLayout(() => runRestPoolDeal());
  } else if (hl === 4) {
    afterLayout(() => runExploreDecksDeal());
  } else if (hl === 3) {
    afterLayout(() => runExploreDecksDeal("#setup-deal-potions", 3));
  } else if (hl === 6) {
    /* „Potwory na start”: najpierw żetony obszarów przy kartach, potem karty i żetony potworów. */
    afterLayout(() => {
      runAreaCards();
      coachLater(() => {
        if (bindGen === _coachBindGen) runMonsterStacks();
      }, 1000);
    });
  } else if (hl === 8) {
    afterLayout(() => runLocFight());
  } else if (hl === 7) {
    afterLayout(() => runGoldDice());
  } else if (hl === 9) {
    afterLayout(() => runAreaCards());
  } else if (hl === 10) {
    afterLayout(() => runMonsterSpawn());
  } else if (hl > 1) {
    afterLayout();
  } else if (hl === 0) {
    afterLayout(() => runMainDeckEnter());
  } else {
    requestAnimationFrame(() => syncCoachLayout());
  }
  let resizeRaf = 0;
  window.addEventListener(
    "resize",
    () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (bindGen !== _coachBindGen) return;
        placeBubble(anchor);
        layoutAll();
      });
    },
    { passive: true, signal: _coachResizeAbort.signal }
  );
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function turnShell(title, body) {
  const tabs = [
    ["hub", `${ICO.trophy()}<span>Start</span>`],
    ["I", `<b>I</b><span>Ruch</span>`],
    ["II", `<b>II</b><span>Akcja</span>`],
    ["III", `<b>III</b><span>Karty</span>`],
  ];
  const active = state.turn.phase;
  const p = activePlayer();
  const school = schoolById(p.schoolId);

  shell(`
    <section class="panel turn-hud">
      <header class="th-bar">
        <span class="th-who">${schoolIcon(p.schoolId)}<strong>${escapeHtml(p.name)}</strong><small>${school.name}</small></span>
        <nav class="th-phases" aria-label="Fazy tury">
          ${tabs
            .map(
              ([id, label]) =>
                `<button class="th-phase ${active === id ? "active" : ""}" data-phase="${id}">${label}</button>`
            )
            .join("")}
        </nav>
        <span class="th-res" aria-label="Zasoby">
          <span class="th-res__i"><img src="./img/cards/action/common-back.webp" alt="" /><b>${p.cards ?? 0}</b></span>
          <span class="th-res__i"><img src="./img/gold/coin-gold.webp" alt="" /><b>${p.gold ?? 0}</b></span>
          ${isSolo() ? `<span class="th-res__i th-res__turn" title="Numer tury" role="status" aria-live="polite"><button type="button" class="tt-btn" data-turn-delta="-1" title="Cofnij turę" aria-label="Cofnij turę" ${(state.turnNumber || 1) <= 1 ? "disabled" : ""}>−</button><span class="tt-lbl">Tura</span><b>${state.turnNumber || 1}</b><button type="button" class="tt-btn" data-turn-delta="1" title="Dodaj turę" aria-label="Dodaj turę">+</button></span>` : ""}
        </span>
      </header>
      <h1 class="th-title">${title}</h1>
      <div class="step-body th-body">${body}</div>
      <div class="actions th-actions" id="turn-actions"></div>
    </section>
  `);

  bindSoloTurnCounter();
  appEl.querySelectorAll("[data-phase]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-phase");
      if (id === "hub") setTurn("hub", "hub");
      else if (id === "I") setTurn("I", "phase1-start");
      else if (id === "II") setTurn("II", "phase2");
      else if (id === "III") {
        const cur = state.turn?.phase;
        if (cur === "III") return;
        /* Faza II jest obowiązkowa — pominięcie to świadomy wybór. */
        setTurn(cur === "I" || cur === "II" ? cur : "II", "skip-confirm", { skipFrom: cur });
      }
    });
  });
}

function setTurn(phase, screen, extra = {}) {
  let moveTo = extra.moveTo !== undefined ? extra.moveTo : state.turn?.moveTo || null;
  let moveCost = extra.moveCost !== undefined ? extra.moveCost : state.turn?.moveCost || null;
  let exploreDeck =
    extra.exploreDeck !== undefined ? extra.exploreDeck : state.turn?.exploreDeck || null;
  let fightResult =
    extra.fightResult !== undefined ? extra.fightResult : state.turn?.fightResult || null;
  if (extra.clearMove) {
    moveTo = null;
    moveCost = null;
  }
  if (extra.clearExplore) exploreDeck = null;
  const exploreQuest = extra.clearExplore ? null : extra.exploreQuest !== undefined ? extra.exploreQuest : state.turn?.exploreQuest || null;
  const questTerrain = extra.clearExplore ? null : extra.questTerrain !== undefined ? extra.questTerrain : state.turn?.questTerrain || null;
  if (extra.clearFightResult) fightResult = null;
  const witcherResult =
    extra.witcherResult !== undefined ? extra.witcherResult : state.turn?.witcherResult || null;
  state.turn = { phase, screen, moveTo, moveCost, exploreDeck, fightResult, witcherResult, exploreQuest, questTerrain };
  if (extra.skipFrom) state.turn.skipFrom = extra.skipFrom;
  if (extra.attrs) state.turn.attrs = extra.attrs;
  if (extra.tracking) state.turn.tracking = extra.tracking;
  const p = activePlayer();
  if (p && phase !== "hub" && !p.turnStart) p.turnStart = snapshotPlayer(p);
  if (p) {
    if (phase === "I") p.nowDoing = "faza1";
    else if (
      screen === "fight" ||
      screen === "fight-monster" ||
      screen === "fight-monster-result" ||
      screen === "fight-witcher" ||
      screen === "fight-witcher-result"
    )
      p.nowDoing = "walka";
    else if (screen === "meditate") p.nowDoing = "medytacja";
    else if (screen === "explore") p.nowDoing = "eksploracja";
    else if (phase === "III") p.nowDoing = "faza3";
    else if (phase === "hub") p.nowDoing = "czekam";
  }
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextPlayer() {
  const finished = activePlayer();
  if (finished) { delete finished.turnStart; delete finished.phase3Target; delete finished.pokerWithTurn; delete finished.done; }
  state.pokerLog = [];
  if (isSolo()) {
    state.activeIndex = 0;
    state.turnNumber = Math.min(999, (state.turnNumber || 1) + 1);
  } else {
    // Pełna runda: gdy wracamy do pierwszego gracza, +1 tura
    const next = (state.activeIndex + 1) % state.players;
    if (next === 0) state.turnNumber = Math.min(999, (state.turnNumber || 1) + 1);
    state.activeIndex = next;
  }
  setTurn("hub", "hub");
}

function soloTurnBadgeHtml() {
  if (!isSolo()) return "";
  const n = state.turnNumber || 1;
  return `
    <div class="solo-turn-counter" role="status" aria-live="polite">
      <span class="solo-turn-label">Tura</span>
      <strong class="solo-turn-num">${n}</strong>
      <span class="solo-turn-actions">
        <button type="button" class="btn btn-secondary" data-turn-delta="-1" title="Cofnij turę" ${n <= 1 ? "disabled" : ""}>−</button>
        <button type="button" class="btn btn-secondary" data-turn-delta="1" title="Dodaj turę">+</button>
      </span>
    </div>`;
}

function bindSoloTurnCounter() {
  appEl.querySelectorAll("[data-turn-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = Number(btn.getAttribute("data-turn-delta"));
      state.turnNumber = Math.max(1, Math.min(999, (state.turnNumber || 1) + delta));
      saveState();
      render();
    });
  });
}

function setupMonstersStepActive() {
  if (state.view !== "setup") return false;
  const steps = buildSetupSteps(state.players, state.roster);
  const index = Math.min(state.setupIndex, steps.length - 1);
  return steps[index]?.id === "monsters";
}

/** Krok „Potwory na start” — tylko mapa + panel, bez pełnego render(). */
function refreshSetupMonstersDom() {
  if (!setupMonstersStepActive()) {
    render();
    return;
  }
  const embed = appEl.querySelector(".setup-map-embed");
  const panelWrap = appEl.querySelector(".setup-monsters-panel-wrap");
  if (!embed || !panelWrap) {
    render();
    return;
  }
  const stage = embed.querySelector(".map-stage");
  if (stage) {
    /* Podmieniamy tylko węzły mapy — reszta stołu (talie, żetony, kości) zostaje na miejscu. */
    const doc = new DOMParser().parseFromString(
      mapSvgHtml(state.board, state.roster, { schoolById, setupPreview: true, setupCoachPhase: 9 }),
      "text/html"
    );
    [".map-nodes", ".map-num-badges"].forEach((sel) => {
      const fresh = doc.querySelector(sel);
      const old = stage.querySelector(sel);
      if (fresh && old) old.replaceWith(fresh);
    });
  } else {
    render();
    return;
  }
  panelWrap.innerHTML = monstersPanelHtml(state.board, state.players || 1, state.roster?.[0]?.name || "");
  /* Żetony przy slotach i karty potworów podążają za wyborem w panelu (a nie za demem). */
  const areaRoot = appEl.querySelector("#setup-deal-area-cards");
  const spawnRoot = appEl.querySelector("#setup-deal-monster-spawn");
  if (areaRoot) areaRoot.outerHTML = setupAreaTokensOnCardsHtml({ settled: true });
  if (spawnRoot) spawnRoot.outerHTML = setupMonsterSpawnHtml({ settled: true });
  requestAnimationFrame(() => {
    bindSetupDeckCoach(9, { runPhase: 99 });
    window.setTimeout(() => appEl.querySelectorAll(".is-coach-target").forEach((e) => e.classList.remove("is-coach-target")), 400);
  });
  bindSetupMonsterMapClicks();
  bindMonsterPanelControls();
}

function afterMonsterBoardChange() {
  /* Poziomy wynikają z liczby graczy (instrukcja): tu tylko je pilnujemy po każdej zmianie numeru. */
  if (state.view !== "board") normalizeMonsterLevels(state.board, state.players || 1);
  saveState();
  if (setupMonstersStepActive()) refreshSetupMonstersDom();
  else render();
}

function bindSetupMonsterMapClicks() {
  const root = appEl.querySelector(".setup-monsters-grid");
  if (!root) return;
  root.querySelectorAll(".map-node").forEach((g) => {
    g.addEventListener("click", () => {
      state.board.selectedLoc = g.getAttribute("data-loc");
      state.board.placeError = null;
      afterMonsterBoardChange();
    });
  });
}

function bindMonsterPanelControls() {
  appEl.querySelectorAll("[data-monster-cycle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const terrain = btn.getAttribute("data-monster-cycle");
      const delta = Number(btn.getAttribute("data-delta") || 1);
      const result = cycleMonsterTerrain(state.board, terrain, delta);
      if (!result.ok) state.board.placeError = result.reason;
      else state.board.placeError = null;
      afterMonsterBoardChange();
    });
  });
  appEl.querySelectorAll("[data-monster-num]").forEach((input) => {
    const apply = () => {
      const terrain = input.getAttribute("data-monster-num");
      const raw = String(input.value || "").trim();
      if (raw === "") {
        const result = setMonsterForTerrain(state.board, terrain, null);
        if (!result.ok) state.board.placeError = result.reason;
        else state.board.placeError = null;
        afterMonsterBoardChange();
        return;
      }
      const result = setMonsterTerrainByNumber(state.board, terrain, raw);
      if (!result.ok) state.board.placeError = result.reason;
      else state.board.placeError = null;
      afterMonsterBoardChange();
    };
    input.addEventListener("change", apply);
    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        apply();
      }
    });
  });
  appEl.querySelectorAll("[data-monster-terrain-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const terrain = btn.getAttribute("data-monster-terrain-level");
      const level = btn.getAttribute("data-level") || "I";
      const result = state.view === "board" ? setMonsterTerrainLevel(state.board, terrain, level) : chooseMonsterLevel(state.board, terrain, level, state.players || 1);
      if (!result.ok) state.board.placeError = result.reason;
      else state.board.placeError = null;
      afterMonsterBoardChange();
    });
  });
  appEl.querySelectorAll("[data-monster-terrain-clear]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const terrain = btn.getAttribute("data-monster-terrain-clear");
      setMonsterForTerrain(state.board, terrain, null);
      state.board.placeError = null;
      afterMonsterBoardChange();
    });
  });
}

function bindChoices() {
  appEl.querySelectorAll(".choice[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled || btn.classList.contains("choice-disabled")) return;
      const goto = btn.getAttribute("data-goto");
      if (goto === "phase2") {
        state.board.highlightFrom = null;
        setTurn("II", "phase2", { clearMove: true });
      } else if (goto === "move") {
        const ap = activePlayer();
        if (ap && !ap.locationId) placeAtSchool(ap, { force: true });
        state.board.highlightFrom = ap?.locationId || null;
        setTurn("I", "move-pick", { clearMove: true });
      }
      else if (goto === "poker") setTurn("I", "poker");
      else if (goto === "area-action") setTurn("I", "area-action");
      else if (goto === "tracking") setTurn("I", "tracking", { tracking: { step: 1 } });
      else if (goto === "attrs-school") setTurn("I", "attrs", { attrs: { mode: "school", back: { phase: "I", screen: "after-move" } } });
      else if (goto === "attrs-free") setTurn("I", "attrs", { attrs: { mode: "free", back: { phase: "I", screen: "after-move" } } });
      else if (goto === "fight") setTurn("II", "fight");
      else if (goto === "meditate") setTurn("II", "meditate");
      else if (goto === "explore") setTurn("II", "explore");
      else if (goto === "fight-monster") setTurn("II", "fight-monster");
      else if (goto === "fight-witcher") setTurn("II", "fight-witcher");
      else if (goto === "phase3") setTurn("III", "phase3");
    });
  });
}

function fightOptionsFor(player) {
  return phase2FightOptions(player, {
    board: state.board,
    roster: state.roster,
    isSolo: isSolo(),
  });
}

function bindMovePick() {
  appEl.querySelectorAll("[data-move-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const toId = btn.getAttribute("data-move-to");
      setTurn("I", "move-cost", { moveTo: toId, moveCost: null });
    });
  });
}

function bindMoveCostTurn() {
  appEl.querySelectorAll("[data-move-cost]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const costId = btn.getAttribute("data-move-cost");
      const p = activePlayer();
      const toId = state.turn.moveTo;
      if (!p || !toId) return;
      const result = applyMoveCost(p, costId);
      if (!result.ok) {
        window.alert(result.reason);
        return;
      }
      p.locationId = toId;
      state.board.selectedLoc = toId;
      state.board.movePrompt = null;
      state.board.highlightFrom = null;
      finishMoveTo(p, toId, costId);
    });
  });
}

/** Po opłaceniu ruchu: najpierw popup zmian (atrybuty/poziom), potem walka / po ruchu. */
function finishMoveTo(p, toId, costId) {
  p.nowDoing = "faza1";
  setTurn("I", "field-confirm", { moveTo: toId, moveCost: costId });
}

function proceedAfterFieldConfirm(p) {
  // Instrukcja: wejście na potwora NIE wymusza walki. Walka = opcjonalny wybór w fazie II.
  p.nowDoing = "faza1";
  setTurn("I", "after-move", { moveTo: p.locationId, moveCost: state.turn?.moveCost || null });
}

function bindResourceAdjust(player) {
  appEl.querySelectorAll("[data-adj]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const field = btn.getAttribute("data-adj");
      const delta = Number(btn.getAttribute("data-delta"));
      if (!player || !field) return;
      if (field === "cards") player.cards = Math.max(0, Math.min(20, (player.cards || 0) + delta));
      if (field === "gold") player.gold = Math.max(0, Math.min(99, (player.gold || 0) + delta));
      if (field === "elixirs") player.elixirs = Math.max(0, Math.min(4, (player.elixirs || 0) + delta));
      saveState();
      render();
    });
  });
}

function bindAttrAdjust(player) {
  ensureCombatTrack(player);
  appEl.querySelectorAll("[data-attr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-attr");
      const delta = Number(btn.getAttribute("data-delta"));
      if (!key || !player.attrs) return;
      player.attrs[key] = Math.max(1, Math.min(5, (player.attrs[key] || 1) + delta));
      if (key === "defense" && (player.shield || 0) > player.attrs.defense) {
        player.shield = player.attrs.defense;
      }
      saveState();
      render();
    });
  });
  appEl.querySelectorAll("[data-shield-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = Number(btn.getAttribute("data-shield-delta"));
      const max = player.attrs?.defense || 1;
      player.shield = Math.max(0, Math.min(max, (player.shield || 0) + delta));
      saveState();
      render();
    });
  });
}

function bindTrailForms(player) {
  ensureCombatTrack(player);
  appEl.querySelectorAll("[data-trail-monster]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const terrain = btn.getAttribute("data-trail-monster");
      const locId = btn.getAttribute("data-loc");
      const kind = btn.getAttribute("data-kind") || "trail";
      if (!terrain) return;
      if (kind === "clear") {
        player.trails[terrain] = null;
        saveState();
        render();
        return;
      }
      if (!locId || !locById(locId)) return;
      // Przy akcji tropienia wybierasz 1 potwora (1 przycisk). Limit zasad: max 1 trop na teren.
      player.trails[terrain] = { kind: "trail", locId, goldOnToken: 0 };
      saveState();
      render();
    });
  });
}

function bindFieldChangeModal(player) {
  const btn = appEl.querySelector("#field-modal-confirm");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const checks = [...appEl.querySelectorAll("[data-field-action]:checked")];
    // najpierw atrybuty/szkoła/złoto/eliksir, na końcu awans poziomu
    const ordered = checks
      .map((el) => el.getAttribute("data-field-action"))
      .filter(Boolean)
      .sort((a, b) => (a === "level:up") - (b === "level:up"));
    if (ordered.filter((id) => id.startsWith("attr:") || id.startsWith("school:")).length > 1) {
      window.alert("Akcja obszaru pozwala podnieść tylko 1 atrybut (instrukcja s. 35–36). Zaznacz jeden.");
      return;
    }
    for (const id of ordered) {
      if (id === "level:up" && !levelUpStatus(player).can) continue; // awans zrobił się już sam (s. 10)
      const res = applyFieldChange(player, id);
      if (!res.ok) {
        window.alert(res.reason || "Nie udało się zastosować zmiany.");
        return;
      }
      if (id.startsWith("attr:") || id.startsWith("school:")) markTrain(player);
    }
    saveState();
    proceedAfterFieldConfirm(player);
  });
}

function bindQuestForms(player) {
  appEl.querySelectorAll("[data-xq]").forEach((b) => b.addEventListener("click", () => {
    const v = b.getAttribute("data-xq");
    setTurn("II", "explore-resolve", { exploreQuest: v === "cancel" ? null : v, questTerrain: null });
  }));
  appEl.querySelectorAll("[data-xq-terrain]").forEach((b) => b.addEventListener("click", () => {
    setTurn("II", "explore-resolve", { exploreQuest: "quest", questTerrain: b.getAttribute("data-xq-terrain") });
  }));
  appEl.querySelectorAll("[data-xq-area]").forEach((b) => b.addEventListener("click", () => {
    const locationId = b.getAttribute("data-xq-area");
    if (!locById(locationId)) return;
    ensureQuests(player).push({ id: newQuestId(), title: "Zadanie", locationId, eventCard: "", note: "" });
    saveState();
    setTurn("II", "explore-resolve", { exploreQuest: "now", questTerrain: null });
  }));
  appEl.querySelectorAll("[data-open-attrs]").forEach((b) => b.addEventListener("click", () => {
    const back = { phase: state.turn.phase, screen: state.turn.screen };
    setTurn(state.turn.phase, "attrs", { attrs: { mode: "manual", back } });
  }));
  const addBtn = appEl.querySelector("#quest-add-btn");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      ensureQuests(player);
      const title = (appEl.querySelector("#quest-title")?.value || "").trim() || "Zadanie";
      const locationId = appEl.querySelector("#quest-loc")?.value;
      const eventCard = (appEl.querySelector("#quest-event")?.value || "").trim();
      const note = (appEl.querySelector("#quest-note")?.value || "").trim();
      if (!locationId || !locById(locationId)) {
        window.alert("Wybierz lokację zadania.");
        return;
      }
      player.quests.push({
        id: newQuestId(),
        title: title.replace(/[<>]/g, ""),
        locationId,
        eventCard: eventCard.replace(/[<>]/g, ""),
        note: note.replace(/[<>]/g, ""),
      });
      saveState();
      render();
    });
  }
  appEl.querySelectorAll("[data-track-claim]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-track-claim");
      ensureQuests(player);
      const q = player.quests.find((x) => x.id === id);
      if (q) {
        ensureCombatTrack(player);
        player.gold = (player.gold || 0) + 1;
        player.trails[q.trackTerrain] = { kind: "trail", locId: q.monsterLocId, goldOnToken: 0 };
        player.quests = player.quests.filter((x) => x.id !== id);
      }
      saveState();
      render();
    });
  });
  appEl.querySelectorAll("[data-quest-done]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-quest-done");
      ensureQuests(player);
      player.quests = player.quests.filter((q) => q.id !== id);
      saveState();
      render();
    });
  });
}

function addTurnButtons(buttons) {
  const wrap = appEl.querySelector("#turn-actions");
  if (!wrap) return;
  wrap.innerHTML = buttons
    .map(
      (b) =>
        `<button class="btn ${b.primary ? "btn-primary" : "btn-secondary"}" data-act="${b.id}"${b.disabled ? " disabled" : ""}>${b.label}</button>`
    )
    .join("");
  wrap.querySelectorAll("[data-act]").forEach((btn) => {
    const conf = buttons.find((b) => b.id === btn.getAttribute("data-act"));
    if (conf) btn.addEventListener("click", conf.onClick);
  });
}



function resourcesTable(n) {
  const rows = START_RESOURCES[n]
    .map((r, i) => {
      const who = state.roster[i]
        ? `${escapeHtml(state.roster[i].name)} (${schoolById(state.roster[i].schoolId).short})`
        : n === 1
          ? "Ty (solo)"
          : PLAYER_LABELS[i];
      return `<tr><th>${who}</th><td>${r.cards} kart(y)</td><td>${r.gold} złota</td></tr>`;
    })
    .join("");
  return `<table class="table"><thead><tr><th>Gracz</th><th>Karty</th><th>Złoto</th></tr></thead><tbody>${rows}</tbody></table>`;
}

/** Ekran „Stół”: ten sam, w pełni ułożony stół co po przygotowaniu (bez animacji), z podpowiedziami kart. */
function tableOverlayHtml() {
  return `
    <div class="setup-coach" id="setup-coach" hidden>
      <div class="setup-coach-bubble" id="setup-coach-bubble"></div>
      <svg class="setup-coach-arrow" id="setup-coach-arrow" aria-hidden="true"></svg>
    </div>
    ${setupMainDeckStackHtml({ settled: true })}
    <div class="setup-deal setup-deal--zero${dealRootClass(true)}" id="setup-deal-zero" data-slots="zero" aria-hidden="true">${setupDealCardsHtml({ costs: SETUP_POOL_ZERO_FINAL_COSTS, settled: true, useCommonBack: true })}</div>
    <div class="setup-deal setup-deal--rest${dealRootClass(true)}" id="setup-deal-rest" data-slots="rest" aria-hidden="true">${setupDealCardsHtml({ costs: SETUP_POOL_REST_DEAL_COSTS, settled: true, useCommonBack: true })}</div>
    ${setupExploreDecksHtml({ settled: true })}
    ${setupPotionTrophyDecksHtml({ settled: true, elixirArt: ELIXIR_BACK_ART.src, trophyArt: TROPHY_BACK_ART.src, elixirHint: ELIXIR_HINT, trophyHint: TROPHY_DECK_HINT })}
    ${setupMonsterStacksHtml({ settled: true })}
    ${setupLocFightHtml({ settled: true })}
    ${setupGoldDiceHtml({ settled: true })}`;
}

function bindTableOverlay() {
  requestAnimationFrame(() => {
    bindSetupDeckCoach(9, { runPhase: 99 });
    window.setTimeout(() => appEl.querySelectorAll(".is-coach-target").forEach((e) => e.classList.remove("is-coach-target")), 600);
  });
}

boardView.registerViewContext({ tableOverlayHtml, bindTableOverlay, activePlayer, appEl, bindMonsterPanelControls, finishMoveTo, go, isSolo, render, saveState, schoolById, shell, state });
turnView.registerViewContext({ activePlayer, addTurnButtons, appEl, bindAttrAdjust, bindChoices, bindFieldChangeModal, bindMoveCostTurn, bindQuestForms, bindResourceAdjust, bindTrailForms, escapeHtml, fightOptionsFor, go, isSolo, nextPlayer, render, resourcesTable, saveState, schoolById, setTurn, state, turnShell });
homeViews.registerViewContext({ appEl, applySchoolStarts, applyUiScale, continueAdventure, continueSummaryParts, ensureRoster, escapeAttr, escapeHtml, go, goBack, hasContinueSave, isSolo, loadUiScale, render, saveState, schoolArtSrc, setPlayers, shell, splashSchoolMedallionsHtml, startNewAdventure, state });
initScanZoom();
initCardArtFallback();
initCardHints();
initMusic();
render();
