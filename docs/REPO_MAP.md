# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4407 |  |
| `js/board.js` | 1060 |  |
| `js/content.js` | 688 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/explore-deck-prep.js` | 88 |  |
| `js/guide.js` | 489 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 373 |  |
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
loadUiScale:136, applyUiScale:146, defaultState:200, isSolo:224, normalizeState:228, locByIdSafe:338, loadState:342, saveState:356, hasContinueSave:371, formatSavedAt:375, continueSummaryParts:387, splashSchoolMedallionsHtml:403, leaveSplashThen:430, startNewAdventure:461, continueAdventure:480, goToTitle:491, ensureRoster:506, applySchoolStarts:540, schoolById:550, activePlayer:554, playerLabel:559, setPlayers:564, leavePanelThen:574, go:578, goBack:594, transitionRender:598, viewCtx:607, render:611, schoolIcon:632, playersLabel:637, exitDoorHtml:645, shell:681, schoolArtSrc:746, playerBoardStepIndex:751, finishPlayerBoardPrep:756, renderPlayerBoard:768, paintOrderItem:947, applyOrderRoster:975, renderOrder:1056, renderDeal:1181, escapeAttr:1217, leaveCoachThen:1260, setPoolDealCardCost:1290, mapBoardFaceBoundsEl:1302, syncZeroPoolPreviewToBoardFace:1309, ensureZeroPoolSlotPreviewHost:1321, addZeroPoolSlotHitArea:1340, poolPreviewCardImg:1361, bindPoolSlotPreviews:1368, bindZeroPoolSlotPreviews:1544, bindRestPoolSlotPreviews:1591, settleCoachDealRoot:1607, coachDealBuilders:1637, startingMonsterLevels:1672, demoMonsterSetupRows:1679, ensureCoachSvgExtras:1695, syncCoachScreenMods:1721, applyCoachPhaseDom:1740, softSetCoachPhase:1829, dealSettledClass:1836, dealRootClass:1840, setupDeckCoachCopy:1844, setupDeckCoachTitle:1924, setupDiePipsHtml:1937, setupAreaTokensOnCardsHtml:1942, setupMonsterSpawnHtml:1959, setupGoldDiceHtml:1985, setupLocFightHtml:2010, setupMonsterStacksHtml:2039, deckArtImgHtml:2064, setupElixirDeckHtml:2074, setupTrophyDeckHtml:2090, applyMainDeckLandedState:2106, settleMainDeckRoot:2123, snapMainDeckToSlot:2131, resetMainDeckCycle:2150, setupMainDeckStackHtml:2183, setupDealCardsHtml:2201, renderSetup:2237, bindSetupDeckCoach:2556, escapeHtml:3943, turnShell:3950, setTurn:3995, nextPlayer:4032, soloTurnBadgeHtml:4045, bindSoloTurnCounter:4059, setupMonstersStepActive:4070, refreshSetupMonstersDom:4078, afterMonsterBoardChange:4101, bindSetupMonsterMapClicks:4107, bindMonsterPanelControls:4119, bindChoices:4174, fightOptionsFor:4198, bindMovePick:4206, bindMoveCostTurn:4215, finishMoveTo:4237, proceedAfterFieldConfirm:4242, bindResourceAdjust:4248, bindAttrAdjust:4263, bindTrailForms:4289, bindFieldChangeModal:4312, bindQuestForms:4334, addTurnButtons:4369, resourcesTable:4386

### js/board.js
defaultBoard:42, noteReputationClaim:66, ensureReputationClaims:80, monsterAt:105, monstersList:111, locationsForTerrain:126, monsterOccupyingTerrain:137, setMonsterForTerrain:150, cycleMonsterTerrain:185, setMonsterTerrainByNumber:197, setMonsterTerrainLevel:216, sanitizeMonstersUniqueTerrain:231, monsterEncounterHtml:260, normalizeMonsterLevel:280, nextMonsterLevelAfterDefeat:289, monsterFightOutcomePlan:299, monsterSpawnSlotHtml:385, monstersPanelHtml:414, ensurePlayerTrack:474, handAfterFatigue:494, phase3DrawHint:502, escapeXml:521, mapSvgHtml:529, schoolRepFill:701, reputationTrackSvg:709, bindMapLocPopup:777, mapToolbarHtml:815, escapeHtml:819, terrainIcon:826, selectedLocPanel:833, movePromptHtml:901, playerTrackerHtml:914

### js/content.js
buildSetupSteps:76, buildSoloSetupSteps:81, escapeLite:178, buildMultiSetupSteps:185, buildMonsterSetupHtml:258, buildPlayerSetupStep:276, buildPlayerBoardSteps:313, phase1AfterMove:373, phase2Choices:402, fightBranchHtml:441, fightMonster:461, meditate:545, explore:566, phase3:589, quickRef:660

### js/guide.js
moveCostById:49, applyMoveCost:54, escapeHtml:69, terrainChip:76, moveCostChooserHtml:91, affordNote:123, destinationPreviewHtml:135, mapLocPopupHtml:168, neighborPickerHtml:210, locationActionSteps:264, locationActionGuideHtml:395, exploreGuideHtml:416, nowDoingGuideHtml:453

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:313, schoolStartId:317, isSchoolLocationId:321, placeAtSchool:327, neighborsOf:342, actionHintFor:351, fatigueForReputation:370

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:104, trailsHtml:141, attrsAdjustHtml:204, hasTrailForMonster:240, monstersForTrails:249, levelUpStatus:267, fieldChangePrompt:295, applyFieldChange:397, fieldChangeModalHtml:441, escapeHtmlLite:479

### js/views/splash-home.js
registerViewContext:10, renderSplash:14, renderHome:73, renderRoster:125

### js/views/turn.js
buildLedger:11, ledgerApply:25, ledgerUndo:40, ledgerBoxHtml:58, bindLedger:84, registerViewContext:95, renderTurn:99

## css/styles.css (8248 linii) — sekcje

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
- 2814: —— Planszetka gracza (jak roster / order) ——
- 2992: Kroki 2+ — planszetka dominuje, krótka wskazówka pod / z boku
- 3037: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3053: Pierwszy krok — planszetka maksymalnie w pustej przestrzeni
- 3320: Trofea + talia akcji — napisy u góry; tasowanie lewo, planszetka prawo
- 3685: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3941: Lewe wycięcie talii (jak data-focus="deck")
- 3991: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4056: Tasowanie trofeów (panel po prawej)
- 4068: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4520: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4560: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 4964: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 4978: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5013: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5442: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5567: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5642: Wlot talii z lewej (każda pętla coacha)
- 5744: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5788: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5845: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5940: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6032: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6147: Jak wspólna talia: animacja na inner, nie na shellu
- 6180: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6200: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6639: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6670: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7425: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7454: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7522: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7553: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7688: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7709: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7782: Ramka mapy jak w krokach z podglądem planszy
- 7822: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7834: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7855: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7862: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7874: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8027: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8117: ===== Powiększanie skanów =====
- 8175: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8208: Grafika kart eliksirów / trofeów w kroku przygotowania

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
