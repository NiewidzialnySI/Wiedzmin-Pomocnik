# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4653 |  |
| `js/board-geometry.js` | 32 | Geometria planszetek szkół: środki pól zmierzone kodem na przyciętych skanach (px na skanie). |
| `js/board.js` | 1232 |  |
| `js/content.js` | 745 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/dice-poker.js` | 147 | Kościany poker — czysta logika (bez DOM): układy, porównanie, nagrody, bot. Zasady: instrukcja s. 13–15, 33, 35. |
| `js/die-faces.js` | 30 | Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I–VI). |
| `js/explore-deck-prep.js` | 109 |  |
| `js/guide.js` | 529 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 405 |  |
| `js/map-prep-pawns.js` | 51 |  |
| `js/map-setup-pawns.js` | 62 |  |
| `js/map/action-deck-mount.js` | 30 |  |
| `js/map/card-field-spec.js` | 77 |  |
| `js/map/coach-slot-metrics.js` | 218 |  |
| `js/map/compose-stage.js` | 46 |  |
| `js/map/constants.js` | 23 | Wspólne wymiary flag / desek (jednostki viewBox SVG planszy stołu). |
| `js/map/layers/card-slots.js` | 159 |  |
| `js/map/layers/gold-dice.js` | 73 |  |
| `js/map/layers/location-fight.js` | 53 |  |
| `js/map/layers/monster-board.js` | 49 | Wzory kart (skany w repo są tylko po jednym na poziom). |
| `js/map/layers/monster-stacks.js` | 52 |  |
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
| `js/pawn-base.js` | 68 | Podstawka figurki wiedźmina: okrągły plastikowy krążek w kolorze szkoły (grubość, boczna ścianka, |
| `js/player-board-action-deck.js` | 241 |  |
| `js/player-board-figure-prep.js` | 116 |  |
| `js/player-board-trophies.js` | 226 |  |
| `js/player-board.js` | 150 | Planszetka gracza w turze: klocki na prawdziwym skanie stoją tam, gdzie wskazują wartości, |
| `js/player-console.js` | 236 | Ekran „Układa: Gracz N” — stół gracza zgodnie z instrukcją (s. 5, 7, 8, 10, 33): |
| `js/player-state.js` | 555 |  |
| `js/quests.js` | 294 |  |
| `js/school-action-deck-prep.js` | 103 |  |
| `js/school-trophy-prep.js` | 65 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/tiles.js` | 45 | Duże kafelki do klikania w turze: obrazek + krótki podpis, zasady pod „?”. |
| `js/views/board.js` | 304 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/fight-ui.js` | 260 | Walka z potworem i wyniki walk — obrazki + krótkie podpisy (ciemna ramka, css/turn-hud.css, klasy fx-*). |
| `js/views/phase3.js` | 286 | Faza III (Odrzuć → Dobierz → Kup) i podsumowanie tury — ekrany w ciemnym stylu tur. |
| `js/views/poker.js` | 396 | Kościany poker w poradniku: rzuty, przerzuty, układy, zwycięzca, złoto (z cofnięciem) i bot. Zasady: instrukcja s. 13–15, 33, 35. |
| `js/views/reference.js` | 86 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 290 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 1128 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 302 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:143, applyUiScale:153, defaultState:207, isSolo:231, normalizeState:235, locByIdSafe:350, loadState:354, saveState:368, hasContinueSave:383, formatSavedAt:387, continueSummaryParts:399, splashSchoolMedallionsHtml:415, leaveSplashThen:442, startNewAdventure:473, continueAdventure:492, goToTitle:503, ensureRoster:518, applySchoolStarts:552, schoolById:562, activePlayer:566, playerLabel:571, setPlayers:576, leavePanelThen:586, go:591, goBack:609, transitionRender:613, viewCtx:622, render:629, renderCore:649, schoolIcon:670, playersLabel:675, exitDoorHtml:683, shell:719, schoolArtSrc:784, playerBoardStepIndex:789, finishPlayerBoardPrep:794, renderPlayerBoard:806, paintOrderItem:985, applyOrderRoster:1010, renderOrder:1094, escapeAttr:1232, leaveCoachThen:1276, setPoolDealCardCost:1306, mapBoardFaceBoundsEl:1318, syncZeroPoolPreviewToBoardFace:1325, ensureZeroPoolSlotPreviewHost:1337, addZeroPoolSlotHitArea:1356, poolPreviewCardImg:1377, bindPoolSlotPreviews:1384, zeroPoolPreviewBody:1570, bindZeroPoolSlotPreviews:1605, bindRestPoolSlotPreviews:1620, settleCoachDealRoot:1642, coachDealBuilders:1672, startingMonsterLevels:1707, liveMonsterRows:1715, demoMonsterSetupRows:1723, ensureCoachSvgExtras:1739, syncCoachScreenMods:1759, applyCoachPhaseDom:1778, softSetCoachPhase:1867, dealSettledClass:1874, dealRootClass:1878, setupDeckCoachCopy:1882, setupDeckCoachTitle:1964, setupDiePipsHtml:1977, setupAreaTokensOnCardsHtml:1982, setupMonsterSpawnHtml:2000, setupGoldDiceHtml:2023, setupLocFightHtml:2048, setupMonsterStacksHtml:2087, deckArtImgHtml:2114, setupElixirDeckHtml:2131, setupTrophyDeckHtml:2147, applyMainDeckLandedState:2163, settleMainDeckRoot:2180, snapMainDeckToSlot:2188, resetMainDeckCycle:2207, setupMainDeckStackHtml:2240, setupDealCardsHtml:2258, renderSetup:2294, bindSetupDeckCoach:2646, escapeHtml:4084, turnShell:4091, setTurn:4144, nextPlayer:4187, soloTurnBadgeHtml:4203, bindSoloTurnCounter:4217, setupMonstersStepActive:4228, refreshSetupMonstersDom:4236, afterMonsterBoardChange:4277, bindSetupMonsterMapClicks:4285, bindMonsterPanelControls:4297, bindChoices:4352, fightOptionsFor:4381, bindMovePick:4389, bindMoveCostTurn:4398, finishMoveTo:4420, proceedAfterFieldConfirm:4425, bindResourceAdjust:4431, bindAttrAdjust:4446, bindTrailForms:4472, bindFieldChangeModal:4495, bindQuestForms:4523, addTurnButtons:4591, resourcesTable:4608, tableOverlayHtml:4623, bindTableOverlay:4639

### js/board.js
mapArtHref:36, defaultBoard:55, noteReputationClaim:79, ensureReputationClaims:93, monsterAt:118, monstersList:124, locationsForTerrain:139, monsterOccupyingTerrain:150, setMonsterForTerrain:163, cycleMonsterTerrain:198, setMonsterTerrainByNumber:210, setMonsterTerrainLevel:229, monsterLevelRule:244, normalizeMonsterLevels:266, chooseMonsterLevel:294, sanitizeMonstersUniqueTerrain:313, monsterEncounterHtml:342, normalizeMonsterLevel:362, nextMonsterLevelAfterDefeat:371, spareLevelOneCount:381, monsterFightOutcomePlan:385, monsterSpawnSlotHtml:475, monstersPanelHtml:504, ensurePlayerTrack:570, handAfterFatigue:590, phase3DrawHint:598, escapeXml:618, mapSvgHtml:636, mapPawnsLayerSvg:832, schoolRepFill:874, reputationTrackSvg:882, bindMapLocPopup:949, mapToolbarHtml:987, escapeHtml:991, terrainIcon:998, selectedLocPanel:1005, movePromptHtml:1073, playerTrackerHtml:1086

### js/content.js
buildSetupSteps:79, buildSoloSetupSteps:84, escapeLite:182, buildMultiSetupSteps:189, buildMonsterSetupHtml:263, schoolMedalSrc:291, boxSchoolsHtml:300, prepTile:345, buildPlayerSetupStep:349, schoolShortName:374, buildPlayerBoardSteps:380, phase1AfterMove:440, phase2Choices:469, fightBranchHtml:499, fightMonster:518, meditate:602, explore:623, phase3:646, quickRef:717

### js/guide.js
moveCostById:50, applyMoveCost:55, escapeHtml:70, terrainIco:77, tcardHtml:82, terrainChip:87, moveCostChooserHtml:102, affordNote:163, destinationPreviewHtml:175, mapLocPopupHtml:208, neighborPickerHtml:250, locationActionSteps:304, locationActionGuideHtml:435, exploreGuideHtml:456, nowDoingGuideHtml:493

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:345, schoolStartId:349, isSchoolLocationId:353, placeAtSchool:359, neighborsOf:374, actionHintFor:383, fatigueForReputation:402

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:104, trailsHtml:159, attrsAdjustHtml:222, hasTrailForMonster:258, monstersForTrails:267, levelUpStatus:285, trainDone:310, markTrain:313, unmarkTrain:317, autoLevelUp:326, fieldChangePrompt:341, applyFieldChange:453, fieldChangeModalHtml:507, escapeHtmlLite:548

### js/views/board.js
registerViewContext:11, stolMonstersHtml:18, stolPlayersHtml:30, renderBoard:40

### js/views/poker.js
registerPokerContext:9, overlay:26, closePokerOverlay:37, pokerOptions:45, logKey:73, startSession:82, oppIsBot:87, oppName:90, doRoll:97, finishReroll:111, finish:123, applyLedger:162, next:175, diceRow:180, handBadge:188, seatHtml:198, potHtml:208, resultHtml:223, renderPoker:248, leave:372, pokerSessionActive:379, rulesHtml:383

### js/views/turn.js
buildLedger:21, ledgerApply:35, ledgerUndo:50, bindLedger:68, handFaces:82, fanHtml:86, deckHtml:92, p3SceneDiscard:95, p3SceneDraw:100, p3SceneBuy:104, registerViewContext:113, stayIcon:118, backIcon:122, skipIcon:126, monsterController:133, fightRoundHtml:141, renderTurn:166

### js/zoom.js
close:6, onKey:14, openMap:21, open:157, initScanZoom:181, initCardArtFallback:206, initCardHints:240

## css/styles.css (9588 linii) — sekcje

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
- 2844: —— Planszetka gracza (jak roster / order) ——
- 3022: Kroki 2+ — planszetka dominuje, krótka wskazówka pod / z boku
- 3067: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3083: Pierwszy krok — planszetka maksymalnie w pustej przestrzeni
- 3350: Trofea + talia akcji — napisy u góry; tasowanie lewo, planszetka prawo
- 3696: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3952: Lewe wycięcie talii (jak data-focus="deck")
- 4002: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4067: Tasowanie trofeów (panel po prawej)
- 4079: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4530: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4570: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 4974: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 4988: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5023: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5452: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5577: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5652: Wlot talii z lewej (każda pętla coacha)
- 5754: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5798: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5855: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5950: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6042: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6157: Jak wspólna talia: animacja na inner, nie na shellu
- 6190: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6210: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6660: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6691: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7446: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7475: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7543: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7574: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7709: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7730: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7803: Ramka mapy jak w krokach z podglądem planszy
- 7843: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7855: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7876: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7883: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7895: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8048: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8138: ===== Powiększanie skanów =====
- 8196: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8229: Grafika kart eliksirów / trofeów w kroku przygotowania
- 8303: Skany potworów: karta stoi pionowo, wypełnia pole
- 8324: Obrót w miejscu (pełny obrót) — talia kończy rewersem do góry
- 8330: Kostki: grafika SVG jak prawdziwe (czarny sześcian, kremowa ściana, rzymska cyfra)
- 8348: Wąski kafelek z podpowiedzią (faza 0): mniejsze litery, żeby tekst się mieścił
- 8359: --- Bank złota i kości (u dołu po prawej): wygląd i wejście ---
- 8392: --- Żetony obok mapy: obszary i potwory (wejście) ---
- 8413: Żetony na kartach — te same obrazki co na planszy
- 8440: Telefon: wskazówka kroku leży nad mapą na całą szerokość (nie zasłania mapy i nie jest ucinana)
- 8493: Telefon: lista graczy (kolejność, rozdanie) — 2 kolumny, zawartość nie wystaje poza kafelek
- 8507: Własna ilustracja planszy zawiera drogi — wektorowe pokazujemy tylko jako podświetlenie ruchu.
- 8516: Wylądowane karty potworów — pod spodem widać następne karty talii
- 8524: Żetony obszarów — stosik
- 8534: Talia walki — tasowanie
- 8570: Talia walki: ta sama okładka co przy tasowaniu innych talii, bez obrotu
- 8585: Stosiki żetonów obszarów — widoczna grubość i krawędzie
- 8613: Żetony i figurki na mapie — wizualnie
- 8624: Kroki przygotowania — kafelki z obrazkami zamiast tekstu
- 8652: Tura: duże kafelki z obrazkiem zamiast ściany tekstu
- 8678: Ekran „Stół”: mapa z całym stołem w normalnym przepływie strony
- 8860: Portret: pasek górny nie wypycha strony w bok (było 6 px poziomego przewijania)
- 8911: Faza III: sceny z prawdziwymi kartami akcji
- 8951: ===== Kościany poker (js/views/poker.js) — stół jak w grze, poziomo najpierw =====
- 9050: Stosy: równe, pionowo jeden nad drugim; dolny leży na polu, wierzch najwyżej
- 9057: Krok „Żetony i figurki”: wszystkie żetony szkół leżą na polu 0 toru reputacji (bez najechania myszą)
- 9105: Talie rysuje HTML — puste ramki SVG za nimi dawały „drugi obrys”
- 9114: Bardzo duże ekrany (np. 2560x1440): cały stół powiększony, żeby napisy i przyciski były czytelne.
- 9120: „Potwory na start”: SVG ma się zmieścić w polu (talie pod planszą nie mogą być ucięte)
- 9124: Stos kart potworów: cienkie, równe krawędzie w górę (jak stosy żetonów)
- 9126: Karta potwora w slocie na panelu: cały skan, obrócony jak karty akcji, bez czerwonego tła
- 9137: „Do pudełka”: duże kafelki szkół
- 9181: Podpowiedź przy mapie: tekst nie jest ucinany — panel rośnie z treścią
- 9188: Skala bazowa rośnie z oknem (jedno miejsce dla całego poradnika, także tur); A−/A/A+ mnoży ją
- 9195: Niskie okna (laptop 1366x640, przeglądarka z paskami): mniej miejsca na nagłówek
- 9215: Stół na komputerze (okno szerokie): mapa po lewej, przyklejona, status i przyciski po prawej
- 9224: „Do pudełka”: pełna szerokość, większe elementy, drewniane klocki jak na ekranie gracza
- 9268: Planszetka z talią: nie wchodzi na przyciski także w wysokich oknach
- 9281: Ikony: kolumny dość szerokie, słowa nie łamią się literami
- 9287: Stół: długie etykiety przycisków zawijają się w przycisku
- 9292: Poker: wynik układu (drabinka 8 stopni, szczegół, suma oczek) i wynik serii treningowej
- 9311: Przyciski zawsze widoczne na dole stołu, nawet gdy zawartość jest wyższa niż ekran
- 9328: Ponowne rysowanie tego samego ekranu: bez replay animacji wejścia
- 9331: ===== Faza III (Odrzuć / Dobierz / Kup) i podsumowanie tury — ciemny styl =====
- 9375: podsumowanie
- 9423: przyciski główne wyśrodkowane, większe podsumowanie
- 9441: ===== Stół: ciemny styl, duża mapa po lewej, stan gry po prawej =====
- 9519: Powiększona mapa: okno dopasowane do ekranu, przybliżanie i przesuwanie
- 9529: Stół na telefonie poziomo (niskie okno): mapa jak największa, panel obok jest zwarty
- 9579: Stół: odkryte karty potworów w polach po lewej + żeton obszaru w gnieździe

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
