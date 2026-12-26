# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4393 |  |
| `js/board.js` | 1056 |  |
| `js/content.js` | 688 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/explore-deck-prep.js` | 88 |  |
| `js/guide.js` | 489 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 373 |  |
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
| `js/school-trophy-prep.js` | 65 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/start-resources-screen.js` | 56 |  |
| `js/views/board.js` | 274 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/reference.js` | 85 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 309 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 729 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 50 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:136, applyUiScale:146, defaultState:200, isSolo:224, normalizeState:228, locByIdSafe:335, loadState:339, saveState:353, hasContinueSave:368, formatSavedAt:372, continueSummaryParts:384, splashSchoolMedallionsHtml:400, leaveSplashThen:427, startNewAdventure:458, continueAdventure:477, goToTitle:488, ensureRoster:503, applySchoolStarts:537, schoolById:547, activePlayer:551, playerLabel:556, setPlayers:561, leavePanelThen:571, go:575, goBack:591, transitionRender:595, viewCtx:604, render:608, schoolIcon:629, playersLabel:634, exitDoorHtml:642, shell:678, schoolArtSrc:743, playerBoardStepIndex:748, finishPlayerBoardPrep:753, renderPlayerBoard:765, paintOrderItem:944, applyOrderRoster:972, renderOrder:1053, renderDeal:1178, escapeAttr:1214, leaveCoachThen:1257, setPoolDealCardCost:1287, mapBoardFaceBoundsEl:1299, syncZeroPoolPreviewToBoardFace:1306, ensureZeroPoolSlotPreviewHost:1318, addZeroPoolSlotHitArea:1337, poolPreviewCardImg:1358, bindPoolSlotPreviews:1365, bindZeroPoolSlotPreviews:1541, bindRestPoolSlotPreviews:1588, settleCoachDealRoot:1604, coachDealBuilders:1634, startingMonsterLevels:1669, demoMonsterSetupRows:1676, ensureCoachSvgExtras:1692, syncCoachScreenMods:1718, applyCoachPhaseDom:1737, softSetCoachPhase:1826, dealSettledClass:1833, dealRootClass:1837, setupDeckCoachCopy:1841, setupDeckCoachTitle:1921, setupDiePipsHtml:1934, setupAreaTokensOnCardsHtml:1939, setupMonsterSpawnHtml:1956, setupGoldDiceHtml:1982, setupLocFightHtml:2007, setupMonsterStacksHtml:2036, setupElixirDeckHtml:2060, setupTrophyDeckHtml:2080, applyMainDeckLandedState:2101, settleMainDeckRoot:2118, snapMainDeckToSlot:2126, resetMainDeckCycle:2145, setupMainDeckStackHtml:2178, setupDealCardsHtml:2196, renderSetup:2232, bindSetupDeckCoach:2551, escapeHtml:3934, turnShell:3941, setTurn:3986, nextPlayer:4020, soloTurnBadgeHtml:4033, bindSoloTurnCounter:4047, setupMonstersStepActive:4058, refreshSetupMonstersDom:4066, afterMonsterBoardChange:4089, bindSetupMonsterMapClicks:4095, bindMonsterPanelControls:4107, bindChoices:4162, fightOptionsFor:4186, bindMovePick:4194, bindMoveCostTurn:4203, finishMoveTo:4225, proceedAfterFieldConfirm:4230, bindResourceAdjust:4236, bindAttrAdjust:4251, bindTrailForms:4277, bindFieldChangeModal:4300, bindQuestForms:4322, addTurnButtons:4357, resourcesTable:4374

### js/board.js
defaultBoard:42, noteReputationClaim:66, ensureReputationClaims:80, monsterAt:105, monstersList:111, locationsForTerrain:126, monsterOccupyingTerrain:137, setMonsterForTerrain:150, cycleMonsterTerrain:185, setMonsterTerrainByNumber:197, setMonsterTerrainLevel:216, sanitizeMonstersUniqueTerrain:231, monsterEncounterHtml:260, normalizeMonsterLevel:276, nextMonsterLevelAfterDefeat:285, monsterFightOutcomePlan:295, monsterSpawnSlotHtml:381, monstersPanelHtml:410, ensurePlayerTrack:470, handAfterFatigue:490, phase3DrawHint:498, escapeXml:517, mapSvgHtml:525, schoolRepFill:697, reputationTrackSvg:705, bindMapLocPopup:773, mapToolbarHtml:811, escapeHtml:815, terrainIcon:822, selectedLocPanel:829, movePromptHtml:897, playerTrackerHtml:910

### js/content.js
buildSetupSteps:76, buildSoloSetupSteps:81, escapeLite:178, buildMultiSetupSteps:185, buildMonsterSetupHtml:258, buildPlayerSetupStep:276, buildPlayerBoardSteps:313, phase1AfterMove:373, phase2Choices:402, fightBranchHtml:441, fightMonster:461, meditate:545, explore:566, phase3:589, quickRef:660

### js/guide.js
moveCostById:49, applyMoveCost:54, escapeHtml:69, terrainChip:76, moveCostChooserHtml:91, affordNote:123, destinationPreviewHtml:135, mapLocPopupHtml:168, neighborPickerHtml:210, locationActionSteps:264, locationActionGuideHtml:395, exploreGuideHtml:416, nowDoingGuideHtml:453

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:313, schoolStartId:317, isSchoolLocationId:321, placeAtSchool:327, neighborsOf:342, actionHintFor:351, fatigueForReputation:370

### js/player-state.js
ensureCombatTrack:17, applyStartResources:59, startResourcesFor:72, meditationStatus:76, phase2FightOptions:103, trailsHtml:140, attrsAdjustHtml:203, hasTrailForMonster:239, monstersForTrails:248, levelUpStatus:266, fieldChangePrompt:294, applyFieldChange:396, fieldChangeModalHtml:440, escapeHtmlLite:478

### js/views/splash-home.js
registerViewContext:10, renderSplash:14, renderHome:73, renderRoster:125

### js/views/turn.js
registerViewContext:10, renderTurn:14

## css/styles.css (8170 linii) — sekcje

- 95: Splash / home / roster / order / setup: cała wysokość okna, bez pustego pasa pod jasnym kafelkiem.
- 162: —— Przejścia ekranów (fallback bez View Transitions API) ——
- 216: View Transitions API (Chrome, Safari 18+, Edge)
- 849: Ekran startu — stack wypełnia kafelek, kafle graczy rosną z wysokością.
- 931: Wybór graczy — zwarte kafle (nie rozciągane na wysokość).
- 1065: Ekran tytułowy — jasny kafelek wypełnia wysokość między chrome a stopką.
- 1263: Kolor cechu = fakturowane tło kółka; medalion zostaje naturalnym metalem.
- 1291: Ciemniejsze barwy cech (jak zbroje / emblematy W3)
- 1317: Medalion = dokładnie kółko dysku (bez powiększania/przycinania).
- 1468: Niskie okno — mocniej ściskaj odstępy w pionie.
- 1566: Roster — ten sam język wizualny co ekran liczby graczy.
- 1676: Tumble drop/bounce (wzór CSS dice-roll) — zamiast lekkiego obrotu.
- 1838: Wspólne przyciski Wstecz / Dalej (przygotowanie gry)
- 1898: Ikony-ściągi (teren = PNG Gemini; reszta SVG — nie assety z pudełka)
- 2053: Mapa-schemat + tracker
- 2813: —— Planszetka gracza (jak roster / order) ——
- 2991: Kroki 2+ — planszetka dominuje, krótka wskazówka pod / z boku
- 3036: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3052: Pierwszy krok — planszetka maksymalnie w pustej przestrzeni
- 3319: Trofea + talia akcji — napisy u góry; tasowanie lewo, planszetka prawo
- 3684: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3940: Lewe wycięcie talii (jak data-focus="deck")
- 3990: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4055: Tasowanie trofeów (panel po prawej)
- 4067: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4519: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4559: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 4963: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 4977: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5012: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5441: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5566: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5641: Wlot talii z lewej (każda pętla coacha)
- 5743: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5787: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5844: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5939: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6031: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6146: Jak wspólna talia: animacja na inner, nie na shellu
- 6179: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6617: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6648: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7403: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7432: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7500: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7531: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7666: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7687: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7760: Ramka mapy jak w krokach z podglądem planszy
- 7800: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7812: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7833: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7840: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7852: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8001: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8090: ===== Powiększanie skanów =====
- 8148: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
