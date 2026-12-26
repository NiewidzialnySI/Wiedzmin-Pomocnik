# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4417 |  |
| `js/board.js` | 1099 |  |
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
loadUiScale:136, applyUiScale:146, defaultState:200, isSolo:224, normalizeState:228, locByIdSafe:338, loadState:342, saveState:356, hasContinueSave:371, formatSavedAt:375, continueSummaryParts:387, splashSchoolMedallionsHtml:403, leaveSplashThen:430, startNewAdventure:461, continueAdventure:480, goToTitle:491, ensureRoster:506, applySchoolStarts:540, schoolById:550, activePlayer:554, playerLabel:559, setPlayers:564, leavePanelThen:574, go:578, goBack:594, transitionRender:598, viewCtx:607, render:611, schoolIcon:632, playersLabel:637, exitDoorHtml:645, shell:681, schoolArtSrc:746, playerBoardStepIndex:751, finishPlayerBoardPrep:756, renderPlayerBoard:768, paintOrderItem:947, applyOrderRoster:975, renderOrder:1056, renderDeal:1181, escapeAttr:1217, leaveCoachThen:1260, setPoolDealCardCost:1290, mapBoardFaceBoundsEl:1302, syncZeroPoolPreviewToBoardFace:1309, ensureZeroPoolSlotPreviewHost:1321, addZeroPoolSlotHitArea:1340, poolPreviewCardImg:1361, bindPoolSlotPreviews:1368, bindZeroPoolSlotPreviews:1544, bindRestPoolSlotPreviews:1591, settleCoachDealRoot:1607, coachDealBuilders:1637, startingMonsterLevels:1672, demoMonsterSetupRows:1679, ensureCoachSvgExtras:1695, syncCoachScreenMods:1715, applyCoachPhaseDom:1734, softSetCoachPhase:1823, dealSettledClass:1830, dealRootClass:1834, setupDeckCoachCopy:1838, setupDeckCoachTitle:1918, setupDiePipsHtml:1931, setupAreaTokensOnCardsHtml:1936, setupMonsterSpawnHtml:1953, setupGoldDiceHtml:1979, setupLocFightHtml:2004, setupMonsterStacksHtml:2040, deckArtImgHtml:2067, setupElixirDeckHtml:2084, setupTrophyDeckHtml:2100, applyMainDeckLandedState:2116, settleMainDeckRoot:2133, snapMainDeckToSlot:2141, resetMainDeckCycle:2160, setupMainDeckStackHtml:2193, setupDealCardsHtml:2211, renderSetup:2247, bindSetupDeckCoach:2566, escapeHtml:3953, turnShell:3960, setTurn:4005, nextPlayer:4042, soloTurnBadgeHtml:4055, bindSoloTurnCounter:4069, setupMonstersStepActive:4080, refreshSetupMonstersDom:4088, afterMonsterBoardChange:4111, bindSetupMonsterMapClicks:4117, bindMonsterPanelControls:4129, bindChoices:4184, fightOptionsFor:4208, bindMovePick:4216, bindMoveCostTurn:4225, finishMoveTo:4247, proceedAfterFieldConfirm:4252, bindResourceAdjust:4258, bindAttrAdjust:4273, bindTrailForms:4299, bindFieldChangeModal:4322, bindQuestForms:4344, addTurnButtons:4379, resourcesTable:4396

### js/board.js
defaultBoard:47, noteReputationClaim:71, ensureReputationClaims:85, monsterAt:110, monstersList:116, locationsForTerrain:131, monsterOccupyingTerrain:142, setMonsterForTerrain:155, cycleMonsterTerrain:190, setMonsterTerrainByNumber:202, setMonsterTerrainLevel:221, sanitizeMonstersUniqueTerrain:236, monsterEncounterHtml:265, normalizeMonsterLevel:285, nextMonsterLevelAfterDefeat:294, monsterFightOutcomePlan:304, monsterSpawnSlotHtml:390, monstersPanelHtml:419, ensurePlayerTrack:479, handAfterFatigue:499, phase3DrawHint:507, escapeXml:526, mapSvgHtml:544, schoolRepFill:740, reputationTrackSvg:748, bindMapLocPopup:816, mapToolbarHtml:854, escapeHtml:858, terrainIcon:865, selectedLocPanel:872, movePromptHtml:940, playerTrackerHtml:953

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

## css/styles.css (8349 linii) — sekcje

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
- 2858: —— Planszetka gracza (jak roster / order) ——
- 3036: Kroki 2+ — planszetka dominuje, krótka wskazówka pod / z boku
- 3081: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3097: Pierwszy krok — planszetka maksymalnie w pustej przestrzeni
- 3364: Trofea + talia akcji — napisy u góry; tasowanie lewo, planszetka prawo
- 3729: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3985: Lewe wycięcie talii (jak data-focus="deck")
- 4035: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4100: Tasowanie trofeów (panel po prawej)
- 4112: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4564: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4604: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 5008: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 5022: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5057: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5486: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5611: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5686: Wlot talii z lewej (każda pętla coacha)
- 5788: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5832: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5889: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5984: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6076: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6191: Jak wspólna talia: animacja na inner, nie na shellu
- 6224: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6244: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6683: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6714: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7469: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7498: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7566: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7597: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7732: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7753: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7826: Ramka mapy jak w krokach z podglądem planszy
- 7866: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7878: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7899: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7906: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7918: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8071: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8161: ===== Powiększanie skanów =====
- 8219: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8252: Grafika kart eliksirów / trofeów w kroku przygotowania
- 8326: Skany potworów: karta stoi pionowo, wypełnia pole
- 8344: Obrót w miejscu (pełny obrót) — talia kończy rewersem do góry

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
