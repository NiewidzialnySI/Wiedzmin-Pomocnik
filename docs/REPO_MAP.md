# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4354 |  |
| `js/board.js` | 1044 |  |
| `js/content.js` | 688 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/explore-deck-prep.js` | 88 |  |
| `js/guide.js` | 489 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 374 |  |
| `js/map-prep-pawns.js` | 51 |  |
| `js/map-setup-pawns.js` | 43 |  |
| `js/map/action-deck-mount.js` | 30 |  |
| `js/map/card-field-spec.js` | 77 |  |
| `js/map/coach-slot-metrics.js` | 218 |  |
| `js/map/compose-stage.js` | 43 |  |
| `js/map/constants.js` | 23 | Wspólne wymiary flag / desek (jednostki viewBox SVG planszy stołu). |
| `js/map/layers/card-slots.js` | 158 |  |
| `js/map/layers/gold-dice.js` | 83 |  |
| `js/map/layers/location-fight.js` | 46 |  |
| `js/map/layers/monster-stacks.js` | 42 |  |
| `js/map/layers/round-flags.js` | 27 |  |
| `js/map/layers/wood-panel.js` | 31 | Drewniane deski po prawej — złączone z mapą. |
| `js/map/overlay-layer.js` | 59 |  |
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
| `js/school-action-deck-prep.js` | 103 |  |
| `js/school-trophy-prep.js` | 62 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/start-resources-screen.js` | 56 |  |
| `js/views/board.js` | 274 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/reference.js` | 85 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 309 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 729 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:135, applyUiScale:145, defaultState:199, isSolo:223, normalizeState:227, locByIdSafe:334, loadState:338, saveState:352, hasContinueSave:367, formatSavedAt:371, continueSummaryParts:383, splashSchoolMedallionsHtml:399, leaveSplashThen:426, startNewAdventure:457, continueAdventure:476, goToTitle:487, ensureRoster:502, applySchoolStarts:536, schoolById:546, activePlayer:550, playerLabel:555, setPlayers:560, leavePanelThen:570, go:574, goBack:590, transitionRender:594, viewCtx:603, render:607, schoolIcon:628, playersLabel:633, shell:638, schoolArtSrc:705, playerBoardStepIndex:710, finishPlayerBoardPrep:715, renderPlayerBoard:727, paintOrderItem:906, applyOrderRoster:934, renderOrder:1015, renderDeal:1140, escapeAttr:1176, leaveCoachThen:1219, setPoolDealCardCost:1249, mapBoardFaceBoundsEl:1261, syncZeroPoolPreviewToBoardFace:1268, ensureZeroPoolSlotPreviewHost:1280, addZeroPoolSlotHitArea:1299, poolPreviewCardImg:1320, bindPoolSlotPreviews:1327, bindZeroPoolSlotPreviews:1503, bindRestPoolSlotPreviews:1550, settleCoachDealRoot:1566, coachDealBuilders:1596, startingMonsterLevels:1631, demoMonsterSetupRows:1638, ensureCoachSvgExtras:1654, syncCoachScreenMods:1680, applyCoachPhaseDom:1699, softSetCoachPhase:1788, dealSettledClass:1795, dealRootClass:1799, setupDeckCoachCopy:1803, setupDeckCoachTitle:1883, setupDiePipsHtml:1896, setupAreaTokensOnCardsHtml:1901, setupMonsterSpawnHtml:1918, setupGoldDiceHtml:1944, setupLocFightHtml:1969, setupMonsterStacksHtml:1998, setupElixirDeckHtml:2022, setupTrophyDeckHtml:2042, applyMainDeckLandedState:2063, settleMainDeckRoot:2080, snapMainDeckToSlot:2088, resetMainDeckCycle:2107, setupMainDeckStackHtml:2140, setupDealCardsHtml:2158, renderSetup:2194, bindSetupDeckCoach:2513, escapeHtml:3896, turnShell:3903, setTurn:3948, nextPlayer:3982, soloTurnBadgeHtml:3995, bindSoloTurnCounter:4009, setupMonstersStepActive:4020, refreshSetupMonstersDom:4028, afterMonsterBoardChange:4051, bindSetupMonsterMapClicks:4057, bindMonsterPanelControls:4069, bindChoices:4124, fightOptionsFor:4148, bindMovePick:4156, bindMoveCostTurn:4165, finishMoveTo:4187, proceedAfterFieldConfirm:4192, bindResourceAdjust:4198, bindAttrAdjust:4213, bindTrailForms:4239, bindFieldChangeModal:4262, bindQuestForms:4284, addTurnButtons:4319, resourcesTable:4336

### js/board.js
defaultBoard:42, noteReputationClaim:66, ensureReputationClaims:80, monsterAt:105, monstersList:111, locationsForTerrain:126, monsterOccupyingTerrain:137, setMonsterForTerrain:150, cycleMonsterTerrain:185, setMonsterTerrainByNumber:197, setMonsterTerrainLevel:216, sanitizeMonstersUniqueTerrain:231, monsterEncounterHtml:260, normalizeMonsterLevel:276, nextMonsterLevelAfterDefeat:285, monsterFightOutcomePlan:295, monsterSpawnSlotHtml:381, monstersPanelHtml:410, ensurePlayerTrack:470, handAfterFatigue:490, phase3DrawHint:498, escapeXml:517, mapSvgHtml:525, schoolRepFill:697, reputationTrackSvg:705, bindMapLocPopup:773, mapToolbarHtml:811, escapeHtml:815, terrainIcon:822, selectedLocPanel:829, movePromptHtml:897, playerTrackerHtml:910

### js/content.js
buildSetupSteps:76, buildSoloSetupSteps:81, escapeLite:178, buildMultiSetupSteps:185, buildMonsterSetupHtml:258, buildPlayerSetupStep:276, buildPlayerBoardSteps:313, phase1AfterMove:373, phase2Choices:402, fightBranchHtml:441, fightMonster:461, meditate:545, explore:566, phase3:589, quickRef:660

### js/guide.js
moveCostById:49, applyMoveCost:54, escapeHtml:69, terrainChip:76, moveCostChooserHtml:91, affordNote:123, destinationPreviewHtml:135, mapLocPopupHtml:168, neighborPickerHtml:210, locationActionSteps:264, locationActionGuideHtml:395, exploreGuideHtml:416, nowDoingGuideHtml:453

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:311, schoolStartId:315, isSchoolLocationId:319, placeAtSchool:325, neighborsOf:340, actionHintFor:349, goldForBeatingReputation:367, fatigueForReputation:371

### js/player-state.js
ensureCombatTrack:17, applyStartResources:59, startResourcesFor:72, meditationStatus:76, phase2FightOptions:103, trailsHtml:140, attrsAdjustHtml:203, hasTrailForMonster:239, monstersForTrails:248, levelUpStatus:266, fieldChangePrompt:294, applyFieldChange:396, fieldChangeModalHtml:440, escapeHtmlLite:478

### js/views/splash-home.js
registerViewContext:10, renderSplash:14, renderHome:73, renderRoster:125

### js/views/turn.js
registerViewContext:10, renderTurn:14

## css/styles.css (7834 linii) — sekcje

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
- 5436: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5561: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5636: Wlot talii z lewej (każda pętla coacha)
- 5738: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5782: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5839: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5934: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6026: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6141: Jak wspólna talia: animacja na inner, nie na shellu
- 6174: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6612: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6643: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7398: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7427: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7495: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7526: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7661: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7682: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7755: Ramka mapy jak w krokach z podglądem planszy
- 7795: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7807: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7828: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
