# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Czytaj tę mapę zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4586 |  |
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
| `js/views/splash-home.js` | 309 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:130, applyUiScale:140, defaultState:194, isSolo:218, normalizeState:222, locByIdSafe:329, loadState:333, saveState:347, hasContinueSave:362, formatSavedAt:366, continueSummaryParts:378, splashSchoolMedallionsHtml:394, leaveSplashThen:421, startNewAdventure:452, continueAdventure:471, goToTitle:482, ensureRoster:497, applySchoolStarts:531, schoolById:541, activePlayer:545, playerLabel:550, setPlayers:555, leavePanelThen:565, go:569, goBack:585, transitionRender:589, viewCtx:598, render:602, schoolIcon:623, playersLabel:628, shell:633, schoolArtSrc:700, playerBoardStepIndex:705, finishPlayerBoardPrep:710, renderPlayerBoard:722, paintOrderItem:901, applyOrderRoster:929, renderOrder:1010, renderDeal:1135, escapeAttr:1171, leaveCoachThen:1205, settleCoachDealRoot:1235, coachDealBuilders:1254, startingMonsterLevels:1289, demoMonsterSetupRows:1296, ensureCoachSvgExtras:1312, syncCoachScreenMods:1338, applyCoachPhaseDom:1357, softSetCoachPhase:1436, dealSettledClass:1443, dealRootClass:1447, setupDeckCoachCopy:1451, setupDeckCoachTitle:1531, setupDiePipsHtml:1544, setupAreaTokensOnCardsHtml:1549, setupMonsterSpawnHtml:1566, setupGoldDiceHtml:1592, setupLocFightHtml:1617, setupMonsterStacksHtml:1646, setupElixirDeckHtml:1670, setupTrophyDeckHtml:1690, setupExploreDecksHtml:1711, applyMainDeckLandedState:1733, settleMainDeckRoot:1748, resetMainDeckCycle:1755, setupMainDeckStackHtml:1788, setupDealCardsHtml:1806, renderSetup:1839, bindSetupDeckCoach:2153, escapeHtml:3156, turnShell:3163, setTurn:3208, nextPlayer:3242, soloTurnBadgeHtml:3255, bindSoloTurnCounter:3269, setupMonstersStepActive:3280, refreshSetupMonstersDom:3288, afterMonsterBoardChange:3311, bindSetupMonsterMapClicks:3317, bindMonsterPanelControls:3329, bindChoices:3384, fightOptionsFor:3408, bindMovePick:3416, bindMoveCostTurn:3425, finishMoveTo:3447, proceedAfterFieldConfirm:3452, bindResourceAdjust:3458, bindAttrAdjust:3473, bindTrailForms:3499, bindFieldChangeModal:3522, bindQuestForms:3544, addTurnButtons:3579, renderTurn:3594, renderBoard:4310, resourcesTable:4570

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

### js/views/splash-home.js
registerViewContext:10, renderSplash:14, renderHome:73, renderRoster:125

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
