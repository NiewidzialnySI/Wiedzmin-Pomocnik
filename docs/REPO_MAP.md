# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4401 |  |
| `js/board.js` | 1098 |  |
| `js/content.js` | 688 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/explore-deck-prep.js` | 88 |  |
| `js/guide.js` | 489 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 405 |  |
| `js/map-prep-pawns.js` | 51 |  |
| `js/map-setup-pawns.js` | 42 |  |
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
| `js/map/layers/terrain-art.js` | 143 |  |
| `js/map/layers/wood-panel.js` | 31 | Drewniane deski po prawej — złączone z mapą. |
| `js/map/node-art.js` | 34 | Małe rysunki do węzłów mapy: znaki terenu na medalionie i sześciokąt żetonu potwora. |
| `js/map/overlay-layer.js` | 59 |  |
| `js/map/road-geometry.js` | 106 |  |
| `js/map/shell-geometry.js` | 41 |  |
| `js/map/slot-registry.js` | 20 | Semantyczne id pól na mapie (HTML overlay + SVG). |
| `js/map/svg-defs.js` | 45 | Gradienty i clipPath planszy. |
| `js/map/svg-projection.js` | 64 |  |
| `js/map/wood-card-layout.js` | 82 | Górne pole prawej kolumny — wspólna talia akcji (romb). |
| `js/player-board-action-deck.js` | 241 |  |
| `js/player-board-figure-prep.js` | 121 |  |
| `js/player-board-trophies.js` | 226 |  |
| `js/player-state.js` | 486 |  |
| `js/quests.js` | 250 |  |
| `js/school-action-deck-prep.js` | 103 |  |
| `js/school-trophy-prep.js` | 65 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/start-resources-screen.js` | 56 |  |
| `js/views/board.js` | 275 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/reference.js` | 85 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 309 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 945 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 147 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:136, applyUiScale:146, defaultState:200, isSolo:224, normalizeState:228, locByIdSafe:338, loadState:342, saveState:356, hasContinueSave:371, formatSavedAt:375, continueSummaryParts:387, splashSchoolMedallionsHtml:403, leaveSplashThen:430, startNewAdventure:461, continueAdventure:480, goToTitle:491, ensureRoster:506, applySchoolStarts:540, schoolById:550, activePlayer:554, playerLabel:559, setPlayers:564, leavePanelThen:574, go:578, goBack:594, transitionRender:598, viewCtx:607, render:611, schoolIcon:632, playersLabel:637, exitDoorHtml:645, shell:681, schoolArtSrc:746, playerBoardStepIndex:751, finishPlayerBoardPrep:756, renderPlayerBoard:768, paintOrderItem:947, applyOrderRoster:975, renderOrder:1056, renderDeal:1181, escapeAttr:1217, leaveCoachThen:1260, setPoolDealCardCost:1290, mapBoardFaceBoundsEl:1302, syncZeroPoolPreviewToBoardFace:1309, ensureZeroPoolSlotPreviewHost:1321, addZeroPoolSlotHitArea:1340, poolPreviewCardImg:1361, bindPoolSlotPreviews:1368, bindZeroPoolSlotPreviews:1544, bindRestPoolSlotPreviews:1591, settleCoachDealRoot:1607, coachDealBuilders:1637, startingMonsterLevels:1672, demoMonsterSetupRows:1679, ensureCoachSvgExtras:1695, syncCoachScreenMods:1715, applyCoachPhaseDom:1734, softSetCoachPhase:1823, dealSettledClass:1830, dealRootClass:1834, setupDeckCoachCopy:1838, setupDeckCoachTitle:1918, setupDiePipsHtml:1931, setupAreaTokensOnCardsHtml:1936, setupMonsterSpawnHtml:1953, setupGoldDiceHtml:1979, setupLocFightHtml:2004, setupMonsterStacksHtml:2033, deckArtImgHtml:2058, setupElixirDeckHtml:2068, setupTrophyDeckHtml:2084, applyMainDeckLandedState:2100, settleMainDeckRoot:2117, snapMainDeckToSlot:2125, resetMainDeckCycle:2144, setupMainDeckStackHtml:2177, setupDealCardsHtml:2195, renderSetup:2231, bindSetupDeckCoach:2550, escapeHtml:3937, turnShell:3944, setTurn:3989, nextPlayer:4026, soloTurnBadgeHtml:4039, bindSoloTurnCounter:4053, setupMonstersStepActive:4064, refreshSetupMonstersDom:4072, afterMonsterBoardChange:4095, bindSetupMonsterMapClicks:4101, bindMonsterPanelControls:4113, bindChoices:4168, fightOptionsFor:4192, bindMovePick:4200, bindMoveCostTurn:4209, finishMoveTo:4231, proceedAfterFieldConfirm:4236, bindResourceAdjust:4242, bindAttrAdjust:4257, bindTrailForms:4283, bindFieldChangeModal:4306, bindQuestForms:4328, addTurnButtons:4363, resourcesTable:4380

### js/board.js
defaultBoard:47, noteReputationClaim:71, ensureReputationClaims:85, monsterAt:110, monstersList:116, locationsForTerrain:131, monsterOccupyingTerrain:142, setMonsterForTerrain:155, cycleMonsterTerrain:190, setMonsterTerrainByNumber:202, setMonsterTerrainLevel:221, sanitizeMonstersUniqueTerrain:236, monsterEncounterHtml:265, normalizeMonsterLevel:285, nextMonsterLevelAfterDefeat:294, monsterFightOutcomePlan:304, monsterSpawnSlotHtml:390, monstersPanelHtml:419, ensurePlayerTrack:479, handAfterFatigue:499, phase3DrawHint:507, escapeXml:526, mapSvgHtml:544, schoolRepFill:739, reputationTrackSvg:747, bindMapLocPopup:815, mapToolbarHtml:853, escapeHtml:857, terrainIcon:864, selectedLocPanel:871, movePromptHtml:939, playerTrackerHtml:952

### js/content.js
buildSetupSteps:76, buildSoloSetupSteps:81, escapeLite:178, buildMultiSetupSteps:185, buildMonsterSetupHtml:258, buildPlayerSetupStep:276, buildPlayerBoardSteps:313, phase1AfterMove:373, phase2Choices:402, fightBranchHtml:441, fightMonster:461, meditate:545, explore:566, phase3:589, quickRef:660

### js/guide.js
moveCostById:49, applyMoveCost:54, escapeHtml:69, terrainChip:76, moveCostChooserHtml:91, affordNote:123, destinationPreviewHtml:135, mapLocPopupHtml:168, neighborPickerHtml:210, locationActionSteps:264, locationActionGuideHtml:395, exploreGuideHtml:416, nowDoingGuideHtml:453

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:345, schoolStartId:349, isSchoolLocationId:353, placeAtSchool:359, neighborsOf:374, actionHintFor:383, fatigueForReputation:402

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:104, trailsHtml:141, attrsAdjustHtml:204, hasTrailForMonster:240, monstersForTrails:249, levelUpStatus:267, fieldChangePrompt:295, applyFieldChange:397, fieldChangeModalHtml:441, escapeHtmlLite:479

### js/views/splash-home.js
registerViewContext:10, renderSplash:14, renderHome:73, renderRoster:125

### js/views/turn.js
buildLedger:11, ledgerApply:25, ledgerUndo:40, ledgerBoxHtml:58, bindLedger:84, registerViewContext:95, renderTurn:99

## css/styles.css (8284 linii) — sekcje

- 95: Splash / home / roster / order / setup: cała wysokość okna, bez pustego pasa pod jasnym kafelkiem.
- 162: —— Przejścia ekranów (fallback bez View Transitions API) ——
- 216: View Transitions API (Chrome, Safari 18+, Edge)
- 850: Ekran startu — stack wypełnia kafelek, kafle graczy rosną z wysokością.
- 932: Wybór graczy — zwarte kafle (nie rozciągane na wysokość).
- 1066: Ekran tytułowy — jasny kafelek wypełnia wysokość między chrome a stopką.
- 1264: Kolor cechu = fakturowane tło kółka; medalion zostaje naturalnym metalem.
- 1292: Ciemniejsze barwy cech (jak zbroje / emblematy W3)
- 1318: Medalion = dokładnie kółko dysku (bez powiększania/przycinania).
- 1469: Niskie okno — mocniej ściskaj odstępy w pionie.
- 1567: Roster — ten sam język wizualny co ekran liczby graczy.
- 1677: Tumble drop/bounce (wzór CSS dice-roll) — zamiast lekkiego obrotu.
- 1839: Wspólne przyciski Wstecz / Dalej (przygotowanie gry)
- 1899: Ikony-ściągi (teren = PNG Gemini; reszta SVG — nie assety z pudełka)
- 2054: Mapa-schemat + tracker
- 2850: —— Planszetka gracza (jak roster / order) ——
- 3028: Kroki 2+ — planszetka dominuje, krótka wskazówka pod / z boku
- 3073: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3089: Pierwszy krok — planszetka maksymalnie w pustej przestrzeni
- 3356: Trofea + talia akcji — napisy u góry; tasowanie lewo, planszetka prawo
- 3721: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3977: Lewe wycięcie talii (jak data-focus="deck")
- 4027: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4092: Tasowanie trofeów (panel po prawej)
- 4104: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4556: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4596: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 5000: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 5014: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5049: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5478: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5603: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5678: Wlot talii z lewej (każda pętla coacha)
- 5780: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5824: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5881: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5976: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6068: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6183: Jak wspólna talia: animacja na inner, nie na shellu
- 6216: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6236: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6675: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6706: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7461: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7490: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7558: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7589: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7724: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7745: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7818: Ramka mapy jak w krokach z podglądem planszy
- 7858: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7870: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7891: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7898: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7910: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8063: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8153: ===== Powiększanie skanów =====
- 8211: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8244: Grafika kart eliksirów / trofeów w kroku przygotowania

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
