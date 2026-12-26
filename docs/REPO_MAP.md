# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4446 |  |
| `js/board.js` | 1106 |  |
| `js/content.js` | 698 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/die-faces.js` | 28 | Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I–VI). |
| `js/explore-deck-prep.js` | 109 |  |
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
| `js/map/layers/card-slots.js` | 159 |  |
| `js/map/layers/gold-dice.js` | 73 |  |
| `js/map/layers/location-fight.js` | 47 |  |
| `js/map/layers/monster-stacks.js` | 43 |  |
| `js/map/layers/round-flags.js` | 27 |  |
| `js/map/layers/wood-panel.js` | 36 | Drewniane deski po prawej — złączone z mapą. |
| `js/map/node-art.js` | 31 | Małe rysunki do węzłów mapy: znaki terenu na medalionie i sześciokąt żetonu potwora. |
| `js/map/overlay-layer.js` | 59 |  |
| `js/map/road-geometry.js` | 258 |  |
| `js/map/shell-geometry.js` | 41 |  |
| `js/map/slot-registry.js` | 20 | Semantyczne id pól na mapie (HTML overlay + SVG). |
| `js/map/svg-defs.js` | 53 | Gradienty i clipPath planszy. |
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
| `js/zoom.js` | 149 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:137, applyUiScale:147, defaultState:201, isSolo:225, normalizeState:229, locByIdSafe:339, loadState:343, saveState:357, hasContinueSave:372, formatSavedAt:376, continueSummaryParts:388, splashSchoolMedallionsHtml:404, leaveSplashThen:431, startNewAdventure:462, continueAdventure:481, goToTitle:492, ensureRoster:507, applySchoolStarts:541, schoolById:551, activePlayer:555, playerLabel:560, setPlayers:565, leavePanelThen:575, go:579, goBack:595, transitionRender:599, viewCtx:608, render:612, schoolIcon:633, playersLabel:638, exitDoorHtml:646, shell:682, schoolArtSrc:747, playerBoardStepIndex:752, finishPlayerBoardPrep:757, renderPlayerBoard:769, paintOrderItem:948, applyOrderRoster:976, renderOrder:1057, renderDeal:1182, escapeAttr:1218, leaveCoachThen:1261, setPoolDealCardCost:1291, mapBoardFaceBoundsEl:1303, syncZeroPoolPreviewToBoardFace:1310, ensureZeroPoolSlotPreviewHost:1322, addZeroPoolSlotHitArea:1341, poolPreviewCardImg:1362, bindPoolSlotPreviews:1369, bindZeroPoolSlotPreviews:1545, bindRestPoolSlotPreviews:1592, settleCoachDealRoot:1608, coachDealBuilders:1638, startingMonsterLevels:1673, demoMonsterSetupRows:1680, ensureCoachSvgExtras:1696, syncCoachScreenMods:1716, applyCoachPhaseDom:1735, softSetCoachPhase:1824, dealSettledClass:1831, dealRootClass:1835, setupDeckCoachCopy:1839, setupDeckCoachTitle:1921, setupDiePipsHtml:1934, setupAreaTokensOnCardsHtml:1939, setupMonsterSpawnHtml:1956, setupGoldDiceHtml:1982, setupLocFightHtml:2007, setupMonsterStacksHtml:2046, deckArtImgHtml:2073, setupElixirDeckHtml:2090, setupTrophyDeckHtml:2106, applyMainDeckLandedState:2122, settleMainDeckRoot:2139, snapMainDeckToSlot:2147, resetMainDeckCycle:2166, setupMainDeckStackHtml:2199, setupDealCardsHtml:2217, renderSetup:2253, bindSetupDeckCoach:2581, escapeHtml:3973, turnShell:3980, setTurn:4025, nextPlayer:4062, soloTurnBadgeHtml:4075, bindSoloTurnCounter:4089, setupMonstersStepActive:4100, refreshSetupMonstersDom:4108, afterMonsterBoardChange:4140, bindSetupMonsterMapClicks:4146, bindMonsterPanelControls:4158, bindChoices:4213, fightOptionsFor:4237, bindMovePick:4245, bindMoveCostTurn:4254, finishMoveTo:4276, proceedAfterFieldConfirm:4281, bindResourceAdjust:4287, bindAttrAdjust:4302, bindTrailForms:4328, bindFieldChangeModal:4351, bindQuestForms:4373, addTurnButtons:4408, resourcesTable:4425

### js/board.js
mapArtHref:32, defaultBoard:51, noteReputationClaim:75, ensureReputationClaims:89, monsterAt:114, monstersList:120, locationsForTerrain:135, monsterOccupyingTerrain:146, setMonsterForTerrain:159, cycleMonsterTerrain:194, setMonsterTerrainByNumber:206, setMonsterTerrainLevel:225, sanitizeMonstersUniqueTerrain:240, monsterEncounterHtml:269, normalizeMonsterLevel:289, nextMonsterLevelAfterDefeat:298, monsterFightOutcomePlan:308, monsterSpawnSlotHtml:394, monstersPanelHtml:423, ensurePlayerTrack:483, handAfterFatigue:503, phase3DrawHint:511, escapeXml:530, mapSvgHtml:548, schoolRepFill:747, reputationTrackSvg:755, bindMapLocPopup:823, mapToolbarHtml:861, escapeHtml:865, terrainIcon:872, selectedLocPanel:879, movePromptHtml:947, playerTrackerHtml:960

### js/content.js
buildSetupSteps:76, buildSoloSetupSteps:81, escapeLite:178, buildMultiSetupSteps:185, buildMonsterSetupHtml:258, buildPlayerSetupStep:286, buildPlayerBoardSteps:323, phase1AfterMove:383, phase2Choices:412, fightBranchHtml:451, fightMonster:471, meditate:555, explore:576, phase3:599, quickRef:670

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

## css/styles.css (8615 linii) — sekcje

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
- 2861: —— Planszetka gracza (jak roster / order) ——
- 3039: Kroki 2+ — planszetka dominuje, krótka wskazówka pod / z boku
- 3084: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3100: Pierwszy krok — planszetka maksymalnie w pustej przestrzeni
- 3367: Trofea + talia akcji — napisy u góry; tasowanie lewo, planszetka prawo
- 3732: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3988: Lewe wycięcie talii (jak data-focus="deck")
- 4038: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4103: Tasowanie trofeów (panel po prawej)
- 4115: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4567: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4607: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 5011: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 5025: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5060: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5489: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5614: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5689: Wlot talii z lewej (każda pętla coacha)
- 5791: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5835: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5892: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5987: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6079: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6194: Jak wspólna talia: animacja na inner, nie na shellu
- 6227: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6247: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6701: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6732: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7487: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7516: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7584: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7615: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7750: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7771: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7844: Ramka mapy jak w krokach z podglądem planszy
- 7884: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7896: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7917: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7924: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7936: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8089: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8179: ===== Powiększanie skanów =====
- 8237: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8270: Grafika kart eliksirów / trofeów w kroku przygotowania
- 8344: Skany potworów: karta stoi pionowo, wypełnia pole
- 8365: Obrót w miejscu (pełny obrót) — talia kończy rewersem do góry
- 8371: Kostki: grafika SVG jak prawdziwe (czarny sześcian, kremowa ściana, rzymska cyfra)
- 8389: Wąski kafelek z podpowiedzią (faza 0): mniejsze litery, żeby tekst się mieścił
- 8400: --- Bank złota i kości (u dołu po prawej): wygląd i wejście ---
- 8433: --- Żetony obok mapy: obszary i potwory (wejście) ---
- 8454: Żetony na kartach — te same obrazki co na planszy
- 8481: Telefon: wskazówka kroku leży nad mapą na całą szerokość (nie zasłania mapy i nie jest ucinana)
- 8534: Telefon: lista graczy (kolejność, rozdanie) — 2 kolumny, zawartość nie wystaje poza kafelek
- 8548: Własna ilustracja planszy zawiera drogi — wektorowe pokazujemy tylko jako podświetlenie ruchu.
- 8562: Wylądowane karty potworów — pod spodem widać następne karty talii
- 8570: Żetony obszarów — stosik
- 8580: Talia walki — tasowanie

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
