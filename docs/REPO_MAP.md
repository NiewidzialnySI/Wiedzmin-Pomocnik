# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4644 |  |
| `js/board-geometry.js` | 32 | Geometria planszetek szkół: środki pól zmierzone kodem na przyciętych skanach (px na skanie). |
| `js/board.js` | 1221 |  |
| `js/content.js` | 745 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/dice-poker.js` | 147 | Kościany poker — czysta logika (bez DOM): układy, porównanie, nagrody, bot. Zasady: instrukcja s. 13–15, 33, 35. |
| `js/die-faces.js` | 28 | Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I–VI). |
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
| `js/pawn-base.js` | 68 | Podstawka figurki wiedźmina: okrągły plastikowy krążek w kolorze szkoły (grubość, boczna ścianka, |
| `js/player-board-action-deck.js` | 241 |  |
| `js/player-board-figure-prep.js` | 116 |  |
| `js/player-board-trophies.js` | 226 |  |
| `js/player-board.js` | 143 | Planszetka gracza w turze: klocki na prawdziwym skanie stoją tam, gdzie wskazują wartości, |
<<<<<<< HEAD
| `js/player-console.js` | 235 | Ekran „Układa: Gracz N” — stół gracza zgodnie z instrukcją (s. 5, 7, 8, 10, 33): |
=======
| `js/player-console.js` | 236 | Ekran „Układa: Gracz N” — stół gracza zgodnie z instrukcją (s. 5, 7, 8, 10, 33): |
>>>>>>> origin/main
| `js/player-state.js` | 517 |  |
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
| `js/views/turn.js` | 1121 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 302 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:141, applyUiScale:151, defaultState:205, isSolo:229, normalizeState:233, locByIdSafe:348, loadState:352, saveState:366, hasContinueSave:381, formatSavedAt:385, continueSummaryParts:397, splashSchoolMedallionsHtml:413, leaveSplashThen:440, startNewAdventure:471, continueAdventure:490, goToTitle:501, ensureRoster:516, applySchoolStarts:550, schoolById:560, activePlayer:564, playerLabel:569, setPlayers:574, leavePanelThen:584, go:589, goBack:607, transitionRender:611, viewCtx:620, render:627, renderCore:647, schoolIcon:668, playersLabel:673, exitDoorHtml:681, shell:717, schoolArtSrc:782, playerBoardStepIndex:787, finishPlayerBoardPrep:792, renderPlayerBoard:804, paintOrderItem:983, applyOrderRoster:1008, renderOrder:1092, escapeAttr:1230, leaveCoachThen:1274, setPoolDealCardCost:1304, mapBoardFaceBoundsEl:1316, syncZeroPoolPreviewToBoardFace:1323, ensureZeroPoolSlotPreviewHost:1335, addZeroPoolSlotHitArea:1354, poolPreviewCardImg:1375, bindPoolSlotPreviews:1382, zeroPoolPreviewBody:1568, bindZeroPoolSlotPreviews:1603, bindRestPoolSlotPreviews:1618, settleCoachDealRoot:1640, coachDealBuilders:1670, startingMonsterLevels:1705, liveMonsterRows:1713, demoMonsterSetupRows:1721, ensureCoachSvgExtras:1737, syncCoachScreenMods:1757, applyCoachPhaseDom:1776, softSetCoachPhase:1865, dealSettledClass:1872, dealRootClass:1876, setupDeckCoachCopy:1880, setupDeckCoachTitle:1962, setupDiePipsHtml:1975, setupAreaTokensOnCardsHtml:1980, setupMonsterSpawnHtml:1998, setupGoldDiceHtml:2021, setupLocFightHtml:2046, setupMonsterStacksHtml:2085, deckArtImgHtml:2112, setupElixirDeckHtml:2129, setupTrophyDeckHtml:2145, applyMainDeckLandedState:2161, settleMainDeckRoot:2178, snapMainDeckToSlot:2186, resetMainDeckCycle:2205, setupMainDeckStackHtml:2238, setupDealCardsHtml:2256, renderSetup:2292, bindSetupDeckCoach:2644, escapeHtml:4081, turnShell:4088, setTurn:4141, nextPlayer:4184, soloTurnBadgeHtml:4200, bindSoloTurnCounter:4214, setupMonstersStepActive:4225, refreshSetupMonstersDom:4233, afterMonsterBoardChange:4274, bindSetupMonsterMapClicks:4282, bindMonsterPanelControls:4294, bindChoices:4349, fightOptionsFor:4378, bindMovePick:4386, bindMoveCostTurn:4395, finishMoveTo:4417, proceedAfterFieldConfirm:4422, bindResourceAdjust:4428, bindAttrAdjust:4443, bindTrailForms:4469, bindFieldChangeModal:4492, bindQuestForms:4514, addTurnButtons:4582, resourcesTable:4599, tableOverlayHtml:4614, bindTableOverlay:4630

### js/board.js
mapArtHref:34, defaultBoard:53, noteReputationClaim:77, ensureReputationClaims:91, monsterAt:116, monstersList:122, locationsForTerrain:137, monsterOccupyingTerrain:148, setMonsterForTerrain:161, cycleMonsterTerrain:196, setMonsterTerrainByNumber:208, setMonsterTerrainLevel:227, monsterLevelRule:242, normalizeMonsterLevels:264, chooseMonsterLevel:292, sanitizeMonstersUniqueTerrain:311, monsterEncounterHtml:340, normalizeMonsterLevel:360, nextMonsterLevelAfterDefeat:369, monsterFightOutcomePlan:379, monsterSpawnSlotHtml:465, monstersPanelHtml:494, ensurePlayerTrack:560, handAfterFatigue:580, phase3DrawHint:588, escapeXml:608, mapSvgHtml:626, mapPawnsLayerSvg:820, schoolRepFill:862, reputationTrackSvg:870, bindMapLocPopup:938, mapToolbarHtml:976, escapeHtml:980, terrainIcon:987, selectedLocPanel:994, movePromptHtml:1062, playerTrackerHtml:1075

### js/content.js
buildSetupSteps:79, buildSoloSetupSteps:84, escapeLite:182, buildMultiSetupSteps:189, buildMonsterSetupHtml:263, schoolMedalSrc:291, boxSchoolsHtml:300, prepTile:345, buildPlayerSetupStep:349, schoolShortName:374, buildPlayerBoardSteps:380, phase1AfterMove:440, phase2Choices:469, fightBranchHtml:499, fightMonster:518, meditate:602, explore:623, phase3:646, quickRef:717

### js/guide.js
moveCostById:50, applyMoveCost:55, escapeHtml:70, terrainIco:77, tcardHtml:82, terrainChip:87, moveCostChooserHtml:102, affordNote:163, destinationPreviewHtml:175, mapLocPopupHtml:208, neighborPickerHtml:250, locationActionSteps:304, locationActionGuideHtml:435, exploreGuideHtml:456, nowDoingGuideHtml:493

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:345, schoolStartId:349, isSchoolLocationId:353, placeAtSchool:359, neighborsOf:374, actionHintFor:383, fatigueForReputation:402

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:104, trailsHtml:159, attrsAdjustHtml:222, hasTrailForMonster:258, monstersForTrails:267, levelUpStatus:285, fieldChangePrompt:313, applyFieldChange:415, fieldChangeModalHtml:469, escapeHtmlLite:510

### js/views/board.js
registerViewContext:11, stolMonstersHtml:18, stolPlayersHtml:30, renderBoard:40

### js/views/poker.js
registerPokerContext:9, overlay:26, closePokerOverlay:37, pokerOptions:45, logKey:73, startSession:82, oppIsBot:87, oppName:90, doRoll:97, finishReroll:111, finish:123, applyLedger:162, next:175, diceRow:180, handBadge:188, seatHtml:198, potHtml:208, resultHtml:223, renderPoker:248, leave:372, pokerSessionActive:379, rulesHtml:383

### js/views/turn.js
buildLedger:21, ledgerApply:35, ledgerUndo:50, bindLedger:68, handFaces:82, fanHtml:86, deckHtml:92, p3SceneDiscard:95, p3SceneDraw:100, p3SceneBuy:104, registerViewContext:113, stayIcon:118, backIcon:122, skipIcon:126, monsterController:133, fightRoundHtml:141, renderTurn:167

### js/zoom.js
close:6, onKey:14, openMap:21, open:157, initScanZoom:181, initCardArtFallback:206, initCardHints:240

## css/styles.css (9593 linii) — sekcje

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
- 4547: Stos monet — overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4587: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 4991: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 5005: foreignObject — HTML w jednostkach SVG (jak svg-interactive / D3)
- 5040: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5469: Osadzone warstwy — bez ponownego „wylatywania” przy Dalej
- 5594: Wspólna talia — wejście na mapę (faza 0 coacha)
- 5669: Wlot talii z lewej (każda pętla coacha)
- 5771: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5815: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5872: Fazy 1–2: pula — shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5967: Faza 1: karta poziomo na polu; odsłanianie góra–dół (rotateX), nie bokiem
- 6059: Faza 3: jak talia akcji — duży stos po lewej od mapy, tasowanie, lot na pole
- 6174: Jak wspólna talia: animacja na inner, nie na shellu
- 6207: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6227: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6677: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6708: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7463: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7492: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7560: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7591: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7726: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7747: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7820: Ramka mapy jak w krokach z podglądem planszy
- 7860: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7872: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7893: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7900: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7912: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8065: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8155: ===== Powiększanie skanów =====
- 8213: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8246: Grafika kart eliksirów / trofeów w kroku przygotowania
- 8320: Skany potworów: karta stoi pionowo, wypełnia pole
- 8341: Obrót w miejscu (pełny obrót) — talia kończy rewersem do góry
- 8347: Kostki: grafika SVG jak prawdziwe (czarny sześcian, kremowa ściana, rzymska cyfra)
- 8365: Wąski kafelek z podpowiedzią (faza 0): mniejsze litery, żeby tekst się mieścił
- 8376: --- Bank złota i kości (u dołu po prawej): wygląd i wejście ---
- 8409: --- Żetony obok mapy: obszary i potwory (wejście) ---
- 8430: Żetony na kartach — te same obrazki co na planszy
- 8457: Telefon: wskazówka kroku leży nad mapą na całą szerokość (nie zasłania mapy i nie jest ucinana)
- 8510: Telefon: lista graczy (kolejność, rozdanie) — 2 kolumny, zawartość nie wystaje poza kafelek
- 8524: Własna ilustracja planszy zawiera drogi — wektorowe pokazujemy tylko jako podświetlenie ruchu.
- 8533: Wylądowane karty potworów — pod spodem widać następne karty talii
- 8541: Żetony obszarów — stosik
- 8551: Talia walki — tasowanie
- 8587: Talia walki: ta sama okładka co przy tasowaniu innych talii, bez obrotu
- 8602: Stosiki żetonów obszarów — widoczna grubość i krawędzie
- 8630: Żetony i figurki na mapie — wizualnie
- 8641: Kroki przygotowania — kafelki z obrazkami zamiast tekstu
- 8669: Tura: duże kafelki z obrazkiem zamiast ściany tekstu
- 8695: Ekran „Stół”: mapa z całym stołem w normalnym przepływie strony
- 8877: Portret: pasek górny nie wypycha strony w bok (było 6 px poziomego przewijania)
- 8928: Faza III: sceny z prawdziwymi kartami akcji
- 8968: ===== Kościany poker (js/views/poker.js) — stół jak w grze, poziomo najpierw =====
- 9067: Stosy: równe, pionowo jeden nad drugim; dolny leży na polu, wierzch najwyżej
- 9074: Krok „Żetony i figurki”: wszystkie żetony szkół leżą na polu 0 toru reputacji (bez najechania myszą)
- 9122: Talie rysuje HTML — puste ramki SVG za nimi dawały „drugi obrys”
- 9131: Bardzo duże ekrany (np. 2560x1440): cały stół powiększony, żeby napisy i przyciski były czytelne.
- 9137: „Potwory na start”: SVG ma się zmieścić w polu (talie pod planszą nie mogą być ucięte)
- 9141: Stos kart potworów: cienkie, równe krawędzie w górę (jak stosy żetonów)
- 9143: Karta potwora w slocie na panelu: cały skan, obrócony jak karty akcji, bez czerwonego tła
- 9154: „Do pudełka”: duże kafelki szkół
- 9198: Podpowiedź przy mapie: tekst nie jest ucinany — panel rośnie z treścią
- 9205: Skala bazowa rośnie z oknem (jedno miejsce dla całego poradnika, także tur); A−/A/A+ mnoży ją
- 9212: Niskie okna (laptop 1366x640, przeglądarka z paskami): mniej miejsca na nagłówek
- 9232: Stół na komputerze (okno szerokie): mapa po lewej, przyklejona, status i przyciski po prawej
- 9241: „Do pudełka”: pełna szerokość, większe elementy, drewniane klocki jak na ekranie gracza
- 9285: Planszetka z talią: nie wchodzi na przyciski także w wysokich oknach
- 9298: Ikony: kolumny dość szerokie, słowa nie łamią się literami
- 9304: Stół: długie etykiety przycisków zawijają się w przycisku
- 9309: Poker: wynik układu (drabinka 8 stopni, szczegół, suma oczek) i wynik serii treningowej
- 9328: Przyciski zawsze widoczne na dole stołu, nawet gdy zawartość jest wyższa niż ekran
- 9345: Ponowne rysowanie tego samego ekranu: bez replay animacji wejścia
- 9348: ===== Faza III (Odrzuć / Dobierz / Kup) i podsumowanie tury — ciemny styl =====
- 9392: podsumowanie
- 9440: przyciski główne wyśrodkowane, większe podsumowanie
- 9458: ===== Stół: ciemny styl, duża mapa po lewej, stan gry po prawej =====
- 9536: Powiększona mapa: okno dopasowane do ekranu, przybliżanie i przesuwanie
- 9546: Stół na telefonie poziomo (niskie okno): mapa jak największa, panel obok jest zwarty

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
