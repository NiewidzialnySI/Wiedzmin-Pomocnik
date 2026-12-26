# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4487 |  |
| `js/board.js` | 1182 |  |
| `js/content.js` | 762 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/die-faces.js` | 28 | Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I–VI). |
| `js/explore-deck-prep.js` | 109 |  |
| `js/guide.js` | 506 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 405 |  |
| `js/map-prep-pawns.js` | 51 |  |
| `js/map-setup-pawns.js` | 59 |  |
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
| `js/player-state.js` | 490 |  |
| `js/quests.js` | 250 |  |
| `js/school-action-deck-prep.js` | 103 |  |
| `js/school-trophy-prep.js` | 65 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/start-resources-screen.js` | 56 |  |
| `js/tiles.js` | 44 | Duże kafelki do klikania w turze: obrazek + krótki podpis, zasady pod „?”. |
| `js/views/board.js` | 282 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/reference.js` | 85 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 309 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 956 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 149 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:139, applyUiScale:149, defaultState:203, isSolo:227, normalizeState:231, locByIdSafe:341, loadState:345, saveState:359, hasContinueSave:374, formatSavedAt:378, continueSummaryParts:390, splashSchoolMedallionsHtml:406, leaveSplashThen:433, startNewAdventure:464, continueAdventure:483, goToTitle:494, ensureRoster:509, applySchoolStarts:543, schoolById:553, activePlayer:557, playerLabel:562, setPlayers:567, leavePanelThen:577, go:581, goBack:597, transitionRender:601, viewCtx:610, render:614, schoolIcon:635, playersLabel:640, exitDoorHtml:648, shell:684, schoolArtSrc:749, playerBoardStepIndex:754, finishPlayerBoardPrep:759, renderPlayerBoard:771, paintOrderItem:950, applyOrderRoster:978, renderOrder:1059, renderDeal:1184, escapeAttr:1220, leaveCoachThen:1264, setPoolDealCardCost:1294, mapBoardFaceBoundsEl:1306, syncZeroPoolPreviewToBoardFace:1313, ensureZeroPoolSlotPreviewHost:1325, addZeroPoolSlotHitArea:1344, poolPreviewCardImg:1365, bindPoolSlotPreviews:1372, bindZeroPoolSlotPreviews:1548, bindRestPoolSlotPreviews:1595, settleCoachDealRoot:1611, coachDealBuilders:1641, startingMonsterLevels:1676, demoMonsterSetupRows:1683, ensureCoachSvgExtras:1699, syncCoachScreenMods:1719, applyCoachPhaseDom:1738, softSetCoachPhase:1827, dealSettledClass:1834, dealRootClass:1838, setupDeckCoachCopy:1842, setupDeckCoachTitle:1924, setupDiePipsHtml:1937, setupAreaTokensOnCardsHtml:1942, setupMonsterSpawnHtml:1959, setupGoldDiceHtml:1985, setupLocFightHtml:2010, setupMonsterStacksHtml:2049, deckArtImgHtml:2076, setupElixirDeckHtml:2093, setupTrophyDeckHtml:2109, applyMainDeckLandedState:2125, settleMainDeckRoot:2142, snapMainDeckToSlot:2150, resetMainDeckCycle:2169, setupMainDeckStackHtml:2202, setupDealCardsHtml:2220, renderSetup:2256, bindSetupDeckCoach:2589, escapeHtml:3986, turnShell:3993, setTurn:4038, nextPlayer:4075, soloTurnBadgeHtml:4090, bindSoloTurnCounter:4104, setupMonstersStepActive:4115, refreshSetupMonstersDom:4123, afterMonsterBoardChange:4155, bindSetupMonsterMapClicks:4163, bindMonsterPanelControls:4175, bindChoices:4230, fightOptionsFor:4254, bindMovePick:4262, bindMoveCostTurn:4271, finishMoveTo:4293, proceedAfterFieldConfirm:4298, bindResourceAdjust:4304, bindAttrAdjust:4319, bindTrailForms:4345, bindFieldChangeModal:4368, bindQuestForms:4390, addTurnButtons:4425, resourcesTable:4442, tableOverlayHtml:4457, bindTableOverlay:4473

### js/board.js
mapArtHref:32, defaultBoard:51, noteReputationClaim:75, ensureReputationClaims:89, monsterAt:114, monstersList:120, locationsForTerrain:135, monsterOccupyingTerrain:146, setMonsterForTerrain:159, cycleMonsterTerrain:194, setMonsterTerrainByNumber:206, setMonsterTerrainLevel:225, monsterLevelRule:240, normalizeMonsterLevels:262, chooseMonsterLevel:290, sanitizeMonstersUniqueTerrain:309, monsterEncounterHtml:338, normalizeMonsterLevel:358, nextMonsterLevelAfterDefeat:367, monsterFightOutcomePlan:377, monsterSpawnSlotHtml:463, monstersPanelHtml:492, ensurePlayerTrack:558, handAfterFatigue:578, phase3DrawHint:586, escapeXml:606, mapSvgHtml:624, schoolRepFill:823, reputationTrackSvg:831, bindMapLocPopup:899, mapToolbarHtml:937, escapeHtml:941, terrainIcon:948, selectedLocPanel:955, movePromptHtml:1023, playerTrackerHtml:1036

### js/content.js
buildSetupSteps:77, buildSoloSetupSteps:82, escapeLite:198, buildMultiSetupSteps:205, buildMonsterSetupHtml:307, schoolMedalSrc:335, prepTile:339, buildPlayerSetupStep:343, schoolShortName:391, buildPlayerBoardSteps:397, phase1AfterMove:457, phase2Choices:486, fightBranchHtml:516, fightMonster:535, meditate:619, explore:640, phase3:663, quickRef:734

### js/guide.js
moveCostById:50, applyMoveCost:55, escapeHtml:70, terrainChip:77, moveCostChooserHtml:92, affordNote:140, destinationPreviewHtml:152, mapLocPopupHtml:185, neighborPickerHtml:227, locationActionSteps:281, locationActionGuideHtml:412, exploreGuideHtml:433, nowDoingGuideHtml:470

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:345, schoolStartId:349, isSchoolLocationId:353, placeAtSchool:359, neighborsOf:374, actionHintFor:383, fatigueForReputation:402

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:104, trailsHtml:145, attrsAdjustHtml:208, hasTrailForMonster:244, monstersForTrails:253, levelUpStatus:271, fieldChangePrompt:299, applyFieldChange:401, fieldChangeModalHtml:445, escapeHtmlLite:483

### js/views/splash-home.js
registerViewContext:10, renderSplash:14, renderHome:73, renderRoster:125

### js/views/turn.js
buildLedger:14, ledgerApply:28, ledgerUndo:43, ledgerBoxHtml:61, bindLedger:87, registerViewContext:98, renderTurn:102

## css/styles.css (8943 linii) — sekcje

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
- 8616: Talia walki: ta sama okładka co przy tasowaniu innych talii, bez obrotu
- 8631: Stosiki żetonów obszarów — widoczna grubość i krawędzie
- 8659: Żetony i figurki na mapie — wizualnie
- 8670: Kroki przygotowania — kafelki z obrazkami zamiast tekstu
- 8698: Tura: duże kafelki z obrazkiem zamiast ściany tekstu
- 8724: Ekran „Stół”: mapa z całym stołem w normalnym przepływie strony
- 8906: Portret: pasek górny nie wypycha strony w bok (było 6 px poziomego przewijania)

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
