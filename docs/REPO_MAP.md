# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4604 |  |
| `js/board-geometry.js` | 32 | Geometria planszetek szkół: środki pól zmierzone kodem na przyciętych skanach (px na skanie). |
| `js/board.js` | 1187 |  |
| `js/content.js` | 754 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/dice-poker.js` | 147 | Kościany poker — czysta logika (bez DOM): układy, porównanie, nagrody, bot. Zasady: instrukcja s. 13–15, 33, 35. |
| `js/die-faces.js` | 28 | Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I–VI). |
| `js/explore-deck-prep.js` | 109 |  |
| `js/guide.js` | 529 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
| `js/map-data.js` | 405 |  |
| `js/map-prep-pawns.js` | 51 |  |
| `js/map-setup-pawns.js` | 61 |  |
| `js/map/action-deck-mount.js` | 30 |  |
| `js/map/card-field-spec.js` | 77 |  |
| `js/map/coach-slot-metrics.js` | 218 |  |
| `js/map/compose-stage.js` | 43 |  |
| `js/map/constants.js` | 23 | Wspólne wymiary flag / desek (jednostki viewBox SVG planszy stołu). |
| `js/map/layers/card-slots.js` | 159 |  |
| `js/map/layers/gold-dice.js` | 73 |  |
| `js/map/layers/location-fight.js` | 53 |  |
| `js/map/layers/monster-stacks.js` | 51 |  |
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
| `js/pawn-base.js` | 59 | Podstawka figurki wiedźmina: okrągły plastikowy krążek w kolorze szkoły (grubość, boczna ścianka, |
| `js/player-board-action-deck.js` | 241 |  |
| `js/player-board-figure-prep.js` | 116 |  |
| `js/player-board-trophies.js` | 226 |  |
| `js/player-board.js` | 143 | Planszetka gracza w turze: klocki na prawdziwym skanie stoją tam, gdzie wskazują wartości, |
| `js/player-console.js` | 229 | Ekran „Układa: Gracz N” — stół gracza zgodnie z instrukcją (s. 5, 7, 8, 10, 33): |
| `js/player-state.js` | 515 |  |
| `js/quests.js` | 281 |  |
| `js/school-action-deck-prep.js` | 103 |  |
| `js/school-trophy-prep.js` | 65 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/tiles.js` | 45 | Duże kafelki do klikania w turze: obrazek + krótki podpis, zasady pod „?”. |
| `js/views/board.js` | 303 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/fight-ui.js` | 258 | Walka z potworem i wyniki walk — obrazki + krótkie podpisy (ciemna ramka, css/turn-hud.css, klasy fx-*). |
| `js/views/phase3.js` | 263 | Faza III (Odrzuć → Dobierz → Kup) i podsumowanie tury — ekrany w ciemnym stylu tur. |
| `js/views/poker.js` | 396 | Kościany poker w poradniku: rzuty, przerzuty, układy, zwycięzca, złoto (z cofnięciem) i bot. Zasady: instrukcja s. 13–15, 33, 35. |
| `js/views/reference.js` | 86 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 290 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 1118 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 302 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:141, applyUiScale:151, defaultState:205, isSolo:229, normalizeState:233, locByIdSafe:348, loadState:352, saveState:366, hasContinueSave:381, formatSavedAt:385, continueSummaryParts:397, splashSchoolMedallionsHtml:413, leaveSplashThen:440, startNewAdventure:471, continueAdventure:490, goToTitle:501, ensureRoster:516, applySchoolStarts:550, schoolById:560, activePlayer:564, playerLabel:569, setPlayers:574, leavePanelThen:584, go:589, goBack:607, transitionRender:611, viewCtx:620, render:627, renderCore:647, schoolIcon:668, playersLabel:673, exitDoorHtml:681, shell:717, schoolArtSrc:782, playerBoardStepIndex:787, finishPlayerBoardPrep:792, renderPlayerBoard:804, paintOrderItem:983, applyOrderRoster:1010, renderOrder:1094, escapeAttr:1231, leaveCoachThen:1275, setPoolDealCardCost:1305, mapBoardFaceBoundsEl:1317, syncZeroPoolPreviewToBoardFace:1324, ensureZeroPoolSlotPreviewHost:1336, addZeroPoolSlotHitArea:1355, poolPreviewCardImg:1376, bindPoolSlotPreviews:1383, bindZeroPoolSlotPreviews:1559, bindRestPoolSlotPreviews:1606, settleCoachDealRoot:1622, coachDealBuilders:1652, startingMonsterLevels:1687, liveMonsterRows:1695, demoMonsterSetupRows:1703, ensureCoachSvgExtras:1719, syncCoachScreenMods:1739, applyCoachPhaseDom:1758, softSetCoachPhase:1847, dealSettledClass:1854, dealRootClass:1858, setupDeckCoachCopy:1862, setupDeckCoachTitle:1944, setupDiePipsHtml:1957, setupAreaTokensOnCardsHtml:1962, setupMonsterSpawnHtml:1980, setupGoldDiceHtml:2003, setupLocFightHtml:2028, setupMonsterStacksHtml:2067, deckArtImgHtml:2094, setupElixirDeckHtml:2111, setupTrophyDeckHtml:2127, applyMainDeckLandedState:2143, settleMainDeckRoot:2160, snapMainDeckToSlot:2168, resetMainDeckCycle:2187, setupMainDeckStackHtml:2220, setupDealCardsHtml:2238, renderSetup:2274, bindSetupDeckCoach:2620, escapeHtml:4041, turnShell:4048, setTurn:4101, nextPlayer:4144, soloTurnBadgeHtml:4160, bindSoloTurnCounter:4174, setupMonstersStepActive:4185, refreshSetupMonstersDom:4193, afterMonsterBoardChange:4234, bindSetupMonsterMapClicks:4242, bindMonsterPanelControls:4254, bindChoices:4309, fightOptionsFor:4338, bindMovePick:4346, bindMoveCostTurn:4355, finishMoveTo:4377, proceedAfterFieldConfirm:4382, bindResourceAdjust:4388, bindAttrAdjust:4403, bindTrailForms:4429, bindFieldChangeModal:4452, bindQuestForms:4474, addTurnButtons:4542, resourcesTable:4559, tableOverlayHtml:4574, bindTableOverlay:4590

### js/board.js
mapArtHref:34, defaultBoard:53, noteReputationClaim:77, ensureReputationClaims:91, monsterAt:116, monstersList:122, locationsForTerrain:137, monsterOccupyingTerrain:148, setMonsterForTerrain:161, cycleMonsterTerrain:196, setMonsterTerrainByNumber:208, setMonsterTerrainLevel:227, monsterLevelRule:242, normalizeMonsterLevels:264, chooseMonsterLevel:292, sanitizeMonstersUniqueTerrain:311, monsterEncounterHtml:340, normalizeMonsterLevel:360, nextMonsterLevelAfterDefeat:369, monsterFightOutcomePlan:379, monsterSpawnSlotHtml:465, monstersPanelHtml:494, ensurePlayerTrack:560, handAfterFatigue:580, phase3DrawHint:588, escapeXml:608, mapSvgHtml:626, schoolRepFill:828, reputationTrackSvg:836, bindMapLocPopup:904, mapToolbarHtml:942, escapeHtml:946, terrainIcon:953, selectedLocPanel:960, movePromptHtml:1028, playerTrackerHtml:1041

### js/content.js
buildSetupSteps:78, buildSoloSetupSteps:83, escapeLite:186, buildMultiSetupSteps:193, buildMonsterSetupHtml:272, schoolMedalSrc:300, boxSchoolsHtml:309, prepTile:354, buildPlayerSetupStep:358, schoolShortName:383, buildPlayerBoardSteps:389, phase1AfterMove:449, phase2Choices:478, fightBranchHtml:508, fightMonster:527, meditate:611, explore:632, phase3:655, quickRef:726

### js/guide.js
moveCostById:50, applyMoveCost:55, escapeHtml:70, terrainIco:77, tcardHtml:82, terrainChip:87, moveCostChooserHtml:102, affordNote:163, destinationPreviewHtml:175, mapLocPopupHtml:208, neighborPickerHtml:250, locationActionSteps:304, locationActionGuideHtml:435, exploreGuideHtml:456, nowDoingGuideHtml:493

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:345, schoolStartId:349, isSchoolLocationId:353, placeAtSchool:359, neighborsOf:374, actionHintFor:383, fatigueForReputation:402

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:104, trailsHtml:159, attrsAdjustHtml:222, hasTrailForMonster:258, monstersForTrails:267, levelUpStatus:285, fieldChangePrompt:313, applyFieldChange:415, fieldChangeModalHtml:467, escapeHtmlLite:508

### js/views/board.js
registerViewContext:11, stolMonstersHtml:18, stolPlayersHtml:30, renderBoard:40

### js/views/poker.js
registerPokerContext:9, overlay:26, closePokerOverlay:37, pokerOptions:45, logKey:73, startSession:82, oppIsBot:87, oppName:90, doRoll:97, finishReroll:111, finish:123, applyLedger:162, next:175, diceRow:180, handBadge:188, seatHtml:198, potHtml:208, resultHtml:223, renderPoker:248, leave:372, pokerSessionActive:379, rulesHtml:383

### js/views/turn.js
buildLedger:20, ledgerApply:34, ledgerUndo:49, bindLedger:67, handFaces:81, fanHtml:85, deckHtml:91, p3SceneDiscard:94, p3SceneDraw:99, p3SceneBuy:103, registerViewContext:112, stayIcon:117, backIcon:121, skipIcon:125, monsterController:132, fightRoundHtml:140, renderTurn:166

### js/zoom.js
close:6, onKey:14, openMap:21, open:157, initScanZoom:181, initCardArtFallback:206, initCardHints:240

## css/styles.css (9563 linii) — sekcje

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
- 3713: Talia startowa — tekst, pod spodem planszetka + karty w lewym wycięciu
- 3969: Lewe wycięcie talii (jak data-focus="deck")
- 4019: Linia wsuwania po lewej — połowa karty nad, połowa pod krawędzią
- 4084: Tasowanie trofeów (panel po prawej)
- 4096: Tasowanie talii akcji — szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4548: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4588: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 4992: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 5006: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5041: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5470: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5595: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5670: Wlot talii z lewej (każda pętla coacha)
- 5772: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5816: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5873: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5968: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6060: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6175: Jak wspólna talia: animacja na inner, nie na shellu
- 6208: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6228: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6678: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6709: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7464: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7493: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7561: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7592: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7727: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7748: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7821: Ramka mapy jak w krokach z podglądem planszy
- 7861: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7873: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7894: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7901: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7913: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8066: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8156: ===== Powiększanie skanów =====
- 8214: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8247: Grafika kart eliksirów / trofeów w kroku przygotowania
- 8321: Skany potworów: karta stoi pionowo, wypełnia pole
- 8342: Obrót w miejscu (pełny obrót) — talia kończy rewersem do góry
- 8348: Kostki: grafika SVG jak prawdziwe (czarny sześcian, kremowa ściana, rzymska cyfra)
- 8366: Wąski kafelek z podpowiedzią (faza 0): mniejsze litery, żeby tekst się mieścił
- 8377: --- Bank złota i kości (u dołu po prawej): wygląd i wejście ---
- 8410: --- Żetony obok mapy: obszary i potwory (wejście) ---
- 8431: Żetony na kartach — te same obrazki co na planszy
- 8458: Telefon: wskazówka kroku leży nad mapą na całą szerokość (nie zasłania mapy i nie jest ucinana)
- 8511: Telefon: lista graczy (kolejność, rozdanie) — 2 kolumny, zawartość nie wystaje poza kafelek
- 8525: Własna ilustracja planszy zawiera drogi — wektorowe pokazujemy tylko jako podświetlenie ruchu.
- 8534: Wylądowane karty potworów — pod spodem widać następne karty talii
- 8542: Żetony obszarów — stosik
- 8552: Talia walki — tasowanie
- 8588: Talia walki: ta sama okładka co przy tasowaniu innych talii, bez obrotu
- 8603: Stosiki żetonów obszarów — widoczna grubość i krawędzie
- 8631: Żetony i figurki na mapie — wizualnie
- 8642: Kroki przygotowania — kafelki z obrazkami zamiast tekstu
- 8670: Tura: duże kafelki z obrazkiem zamiast ściany tekstu
- 8696: Ekran „Stół”: mapa z całym stołem w normalnym przepływie strony
- 8878: Portret: pasek górny nie wypycha strony w bok (było 6 px poziomego przewijania)
- 8929: Faza III: sceny z prawdziwymi kartami akcji
- 8969: ===== Kościany poker (js/views/poker.js) — stół jak w grze, poziomo najpierw =====
- 9068: Stosy: równe, pionowo jeden nad drugim; dolny leży na polu, wierzch najwyżej
- 9075: Krok „Żetony i figurki”: wszystkie żetony szkół leżą na polu 0 toru reputacji (bez najechania myszą)
- 9123: Talie rysuje HTML — puste ramki SVG za nimi dawały „drugi obrys”
- 9132: Bardzo duże ekrany (np. 2560x1440): cały stół powiększony, żeby napisy i przyciski były czytelne.
- 9138: „Potwory na start”: SVG ma się zmieścić w polu (talie pod planszą nie mogą być ucięte)
- 9142: Stos kart potworów: cienkie, równe krawędzie w górę (jak stosy żetonów)
- 9144: Karta potwora w slocie na panelu: cały skan, obrócony jak karty akcji, bez czerwonego tła
- 9155: „Do pudełka”: duże kafelki szkół
- 9199: Podpowiedź przy mapie: tekst nie jest ucinany — panel rośnie z treścią
- 9206: Skala bazowa rośnie z oknem (jedno miejsce dla całego poradnika, także tur); A−/A/A+ mnoży ją
- 9213: Niskie okna (laptop 1366x640, przeglądarka z paskami): mniej miejsca na nagłówek
- 9233: Stół na komputerze (okno szerokie): mapa po lewej, przyklejona, status i przyciski po prawej
- 9242: „Do pudełka”: pełna szerokość, większe elementy, drewniane klocki jak na ekranie gracza
- 9286: Planszetka z talią: nie wchodzi na przyciski także w wysokich oknach
- 9299: Ikony: kolumny dość szerokie, słowa nie łamią się literami
- 9305: Stół: długie etykiety przycisków zawijają się w przycisku
- 9310: Poker: wynik układu (drabinka 8 stopni, szczegół, suma oczek) i wynik serii treningowej
- 9329: Przyciski zawsze widoczne na dole stołu, nawet gdy zawartość jest wyższa niż ekran
- 9346: Ponowne rysowanie tego samego ekranu: bez replay animacji wejścia
- 9349: ===== Faza III (Odrzuć / Dobierz / Kup) i podsumowanie tury — ciemny styl =====
- 9393: podsumowanie
- 9441: przyciski główne wyśrodkowane, większe podsumowanie
- 9459: ===== Stół: ciemny styl, duża mapa po lewej, stan gry po prawej =====
- 9537: Powiększona mapa: okno dopasowane do ekranu, przybliżanie i przesuwanie
- 9547: Stół na telefonie poziomo (niskie okno): mapa jak największa, panel obok jest zwarty

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
