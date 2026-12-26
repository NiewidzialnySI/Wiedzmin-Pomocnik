# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Czytaj tę mapę zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4877 |  |
| `js/board.js` | 1044 |  |
| `js/content.js` | 687 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/guide.js` | 489 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 121 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 363 |  |
| `js/map-prep-pawns.js` | 51 |  |
| `js/map-setup-pawns.js` | 43 |  |
| `js/map/action-deck-mount.js` | 30 |  |
| `js/map/card-field-spec.js` | 77 |  |
| `js/map/coach-slot-metrics.js` | 167 |  |
| `js/map/compose-stage.js` | 43 |  |
| `js/map/constants.js` | 23 | Wspólne wymiary flag / desek (jednostki viewBox SVG planszy stołu). |
| `js/map/layers/card-slots.js` | 158 |  |
| `js/map/layers/gold-dice.js` | 83 |  |
| `js/map/layers/location-fight.js` | 46 |  |
| `js/map/layers/monster-stacks.js` | 42 |  |
| `js/map/layers/round-flags.js` | 27 |  |
| `js/map/layers/wood-panel.js` | 31 | Drewniane deski po prawej — złączone z mapą. |
| `js/map/overlay-layer.js` | 49 | @param {ParentNode/null} mapWrap |
| `js/map/shell-geometry.js` | 41 |  |
| `js/map/slot-registry.js` | 20 | Semantyczne id pól na mapie (HTML overlay + SVG). |
| `js/map/svg-defs.js` | 41 | Gradienty i clipPath planszy. |
| `js/map/svg-projection.js` | 64 |  |
| `js/map/wood-card-layout.js` | 82 | Górne pole prawej kolumny — wspólna talia akcji (romb). |
| `js/player-board-action-deck.js` | 241 |  |
| `js/player-board-figure-prep.js` | 121 |  |
| `js/player-board-trophies.js` | 226 |  |
| `js/player-state.js` | 485 |  |
| `js/quests.js` | 250 |  |
| `js/school-action-deck-prep.js` | 93 |  |
| `js/school-trophy-prep.js` | 62 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/start-resources-screen.js` | 56 |  |
| `js/views/reference.js` | 85 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:129, applyUiScale:139, defaultState:193, isSolo:217, normalizeState:221, locByIdSafe:328, loadState:332, saveState:346, hasContinueSave:361, formatSavedAt:365, continueSummaryParts:377, splashSchoolMedallionsHtml:393, leaveSplashThen:420, startNewAdventure:451, continueAdventure:470, goToTitle:481, ensureRoster:496, applySchoolStarts:530, schoolById:540, activePlayer:544, playerLabel:549, setPlayers:554, leavePanelThen:564, go:568, goBack:584, transitionRender:588, viewCtx:597, render:601, schoolIcon:622, playersLabel:627, shell:632, renderSplash:697, renderHome:756, schoolArtSrc:808, renderRoster:812, playerBoardStepIndex:997, finishPlayerBoardPrep:1002, renderPlayerBoard:1014, paintOrderItem:1193, applyOrderRoster:1221, renderOrder:1302, renderDeal:1427, escapeAttr:1463, leaveCoachThen:1497, settleCoachDealRoot:1527, coachDealBuilders:1546, startingMonsterLevels:1581, demoMonsterSetupRows:1588, ensureCoachSvgExtras:1604, syncCoachScreenMods:1630, applyCoachPhaseDom:1649, softSetCoachPhase:1728, dealSettledClass:1735, dealRootClass:1739, setupDeckCoachCopy:1743, setupDeckCoachTitle:1823, setupDiePipsHtml:1836, setupAreaTokensOnCardsHtml:1841, setupMonsterSpawnHtml:1858, setupGoldDiceHtml:1884, setupLocFightHtml:1909, setupMonsterStacksHtml:1938, setupElixirDeckHtml:1962, setupTrophyDeckHtml:1982, setupExploreDecksHtml:2003, applyMainDeckLandedState:2025, settleMainDeckRoot:2040, resetMainDeckCycle:2047, setupMainDeckStackHtml:2080, setupDealCardsHtml:2098, renderSetup:2131, bindSetupDeckCoach:2445, escapeHtml:3448, turnShell:3455, setTurn:3500, nextPlayer:3534, soloTurnBadgeHtml:3547, bindSoloTurnCounter:3561, setupMonstersStepActive:3572, refreshSetupMonstersDom:3580, afterMonsterBoardChange:3603, bindSetupMonsterMapClicks:3609, bindMonsterPanelControls:3621, bindChoices:3676, fightOptionsFor:3700, bindMovePick:3708, bindMoveCostTurn:3717, finishMoveTo:3739, proceedAfterFieldConfirm:3744, bindResourceAdjust:3750, bindAttrAdjust:3765, bindTrailForms:3791, bindFieldChangeModal:3814, bindQuestForms:3836, addTurnButtons:3871, renderTurn:3886, renderBoard:4602, resourcesTable:4862

### js/board.js
defaultBoard:42, noteReputationClaim:66, ensureReputationClaims:80, monsterAt:105, monstersList:111, locationsForTerrain:126, monsterOccupyingTerrain:137, setMonsterForTerrain:150, cycleMonsterTerrain:185, setMonsterTerrainByNumber:197, setMonsterTerrainLevel:216, sanitizeMonstersUniqueTerrain:231, monsterEncounterHtml:260, normalizeMonsterLevel:276, nextMonsterLevelAfterDefeat:285, monsterFightOutcomePlan:295, monsterSpawnSlotHtml:381, monstersPanelHtml:410, ensurePlayerTrack:470, handAfterFatigue:490, phase3DrawHint:498, escapeXml:517, mapSvgHtml:525, schoolRepFill:697, reputationTrackSvg:705, bindMapLocPopup:773, mapToolbarHtml:811, escapeHtml:815, terrainIcon:822, selectedLocPanel:829, movePromptHtml:897, playerTrackerHtml:910

### js/content.js
buildSetupSteps:76, buildSoloSetupSteps:81, escapeLite:178, buildMultiSetupSteps:185, buildMonsterSetupHtml:258, buildPlayerSetupStep:276, buildPlayerBoardSteps:313, phase1AfterMove:373, phase2Choices:402, fightBranchHtml:441, fightMonster:461, meditate:544, explore:565, phase3:588, quickRef:659

### js/guide.js
moveCostById:49, applyMoveCost:54, escapeHtml:69, terrainChip:76, moveCostChooserHtml:91, affordNote:123, destinationPreviewHtml:135, mapLocPopupHtml:168, neighborPickerHtml:210, locationActionSteps:264, locationActionGuideHtml:395, exploreGuideHtml:416, nowDoingGuideHtml:453

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:311, schoolStartId:315, isSchoolLocationId:319, placeAtSchool:325, neighborsOf:340, actionHintFor:349, fatigueForReputation:360

### js/player-state.js
ensureCombatTrack:17, applyStartResources:59, startResourcesFor:72, meditationStatus:76, phase2FightOptions:103, trailsHtml:140, attrsAdjustHtml:203, hasTrailForMonster:239, monstersForTrails:248, levelUpStatus:266, fieldChangePrompt:294, applyFieldChange:396, fieldChangeModalHtml:440, escapeHtmlLite:478

## css/styles.css (7189 linii) — sekcje

- 95: Splash / home / roster / order / setup: cała wysokość okna, bez pustego pasa pod jasnym kafelkiem.
- 162: —— Przejścia ekranów (fallback bez View Transitions API) ——
- 216: View Transitions API (Chrome, Safari 18+, Edge)
- 844: Ekran startu — stack wypełnia kafelek, kafle graczy rosną z wysokością.
- 926: Wybór graczy — zwarte kafle (nie rozciągane na wysokość).
- 1060: Ekran tytułowy — jasny kafelek wypełnia wysokość między chrome a stopką.
- 1258: Kolor cechu = fakturowane tło kółka; medalion zostaje naturalnym metalem.
- 1286: Ciemniejsze barwy cech (jak zbroje / emblematy W3)
- 1312: Medalion = dokładnie kółko dysku (bez powiększania/przycinania).
- 1463: Niskie okno — mocniej ściskaj odstępy w pionie.
- 1561: Roster — ten sam język wizualny co ekran liczby graczy.
- 1671: Tumble drop/bounce (wzór CSS dice-roll) — zamiast lekkiego obrotu.
- 1833: Wspólne przyciski Wstecz / Dalej (przygotowanie gry)
- 1893: Ikony-ściągi (teren = PNG Gemini; reszta SVG — nie assety z pudełka)
- 2048: Mapa-schemat + tracker
- 2808: —— Planszetka gracza (jak roster / order) ——
- 2986: Kroki 2+ — planszetka dominuje, krótka wskazówka pod / z boku
- 3031: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3047: Pierwszy krok — planszetka maksymalnie w pustej przestrzeni
- 3314: Trofea + talia akcji — napisy u góry; tasowanie lewo, planszetka prawo
- 3679: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3935: Lewe wycięcie talii (jak data-focus="deck")
- 3985: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4050: Tasowanie trofeów (panel po prawej)
- 4062: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4514: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4554: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 4958: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 4972: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5007: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5182: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5307: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5382: Wlot talii z lewej (każda pętla coacha)
- 5484: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5528: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5567: Faza 1: 3× koszt 0 — stały pionowy rozmiar, środek lipu, obrót osobno od flipa
- 5967: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 5998: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 6753: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 6782: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 6850: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 6881: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7016: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7037: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7110: Ramka mapy jak w krokach z podglądem planszy
- 7150: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7162: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7183: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
