# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4673 |  |
| `js/board-geometry.js` | 32 | Geometria planszetek szkół: środki pól zmierzone kodem na przyciętych skanach (px na skanie). |
| `js/board.js` | 1232 |  |
| `js/content.js` | 737 | Treść przewodnika, Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/dice-poker.js` | 147 | Kościany poker, czysta logika (bez DOM): układy, porównanie, nagrody, bot. Zasady: instrukcja s. 13-15, 33, 35. |
| `js/die-faces.js` | 30 | Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I-VI). |
| `js/explore-deck-prep.js` | 109 |  |
| `js/guide.js` | 529 |  |
| `js/icons.js` | 388 | Ikony-ściągi przy stole. Teren = PNG z Gemini; reszta = proste SVG (nie assety z pudełka). |
| `js/lexicon.js` | 195 | Leksykon podstawki, reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). |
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
| `js/map/layers/wood-panel.js` | 36 | Drewniane deski po prawej, złączone z mapą. |
| `js/map/node-art.js` | 31 | Małe rysunki do węzłów mapy: znaki terenu na medalionie i sześciokąt żetonu potwora. |
| `js/map/overlay-layer.js` | 59 |  |
| `js/map/road-geometry.js` | 258 |  |
| `js/map/shell-geometry.js` | 41 |  |
| `js/map/slot-registry.js` | 20 | Semantyczne id pól na mapie (HTML overlay + SVG). |
| `js/map/svg-defs.js` | 53 | Gradienty i clipPath planszy. |
| `js/map/svg-projection.js` | 64 |  |
| `js/map/wood-card-layout.js` | 82 | Górne pole prawej kolumny, wspólna talia akcji (romb). |
| `js/music.js` | 88 | Muzyka w tle: lutnia „Medieval: The Old Tower Inn” (RandomMind, CC0, OpenGameArt.org), |
| `js/pawn-base.js` | 77 | Podstawka figurki wiedźmina: okrągły plastikowy krążek w kolorze szkoły (grubość, boczna ścianka, |
| `js/player-board-action-deck.js` | 241 |  |
| `js/player-board-figure-prep.js` | 116 |  |
| `js/player-board-trophies.js` | 226 |  |
| `js/player-board.js` | 160 | Planszetka gracza w turze: klocki na prawdziwym skanie stoją tam, gdzie wskazują wartości, |
| `js/player-console.js` | 236 | Ekran „Układa: Gracz N”, stół gracza zgodnie z instrukcją (s. 5, 7, 8, 10, 33): |
| `js/player-state.js` | 557 |  |
| `js/quests.js` | 294 |  |
| `js/school-action-deck-prep.js` | 103 |  |
| `js/school-trophy-prep.js` | 65 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł, tylko podstawka (bez dodatków). |
| `js/tiles.js` | 62 | Duże kafelki do klikania w turze: obrazek + krótki podpis, zasady pod „?”. |
| `js/views/board.js` | 304 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/fight-ui.js` | 260 | Walka z potworem i wyniki walk, obrazki + krótkie podpisy (ciemna ramka, css/turn-hud.css, klasy fx-*). |
| `js/views/phase3.js` | 286 | Faza III (Odrzuć → Dobierz → Kup) i podsumowanie tury, ekrany w ciemnym stylu tur. |
| `js/views/poker.js` | 396 | Kościany poker w poradniku: rzuty, przerzuty, układy, zwycięzca, złoto (z cofnięciem) i bot. Zasady: instrukcja s. 13-15, 33, 35. |
| `js/views/reference.js` | 86 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 293 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 1156 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 302 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem, czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:144, applyUiScale:154, defaultState:208, isSolo:232, normalizeState:236, locByIdSafe:351, loadState:355, saveState:369, hasContinueSave:384, formatSavedAt:388, continueSummaryParts:400, splashSchoolMedallionsHtml:416, leaveSplashThen:443, startNewAdventure:474, continueAdventure:493, goToTitle:504, ensureRoster:519, applySchoolStarts:553, schoolById:563, activePlayer:567, playerLabel:572, setPlayers:577, leavePanelThen:587, go:592, goBack:610, transitionRender:614, viewCtx:623, render:630, renderCore:650, schoolIcon:671, playersLabel:676, exitDoorHtml:684, shell:721, schoolArtSrc:796, playerBoardStepIndex:801, finishPlayerBoardPrep:806, renderPlayerBoard:818, paintOrderItem:997, applyOrderRoster:1022, renderOrder:1106, escapeAttr:1244, leaveCoachThen:1288, setPoolDealCardCost:1318, mapBoardFaceBoundsEl:1330, syncZeroPoolPreviewToBoardFace:1337, ensureZeroPoolSlotPreviewHost:1349, addZeroPoolSlotHitArea:1368, poolPreviewCardImg:1389, bindPoolSlotPreviews:1396, zeroPoolPreviewBody:1582, bindZeroPoolSlotPreviews:1617, bindRestPoolSlotPreviews:1632, settleCoachDealRoot:1654, coachDealBuilders:1684, startingMonsterLevels:1719, liveMonsterRows:1727, demoMonsterSetupRows:1735, ensureCoachSvgExtras:1751, syncCoachScreenMods:1771, applyCoachPhaseDom:1800, softSetCoachPhase:1889, dealSettledClass:1896, dealRootClass:1900, setupDeckCoachCopy:1904, setupDeckCoachTitle:1984, setupDiePipsHtml:1997, setupAreaTokensOnCardsHtml:2002, setupMonsterSpawnHtml:2020, setupGoldDiceHtml:2043, setupLocFightHtml:2068, setupMonsterStacksHtml:2107, deckArtImgHtml:2134, setupElixirDeckHtml:2151, setupTrophyDeckHtml:2167, applyMainDeckLandedState:2183, settleMainDeckRoot:2200, snapMainDeckToSlot:2208, resetMainDeckCycle:2227, setupMainDeckStackHtml:2260, setupDealCardsHtml:2278, renderSetup:2314, bindSetupDeckCoach:2666, escapeHtml:4104, turnShell:4111, setTurn:4163, nextPlayer:4206, soloTurnBadgeHtml:4222, bindSoloTurnCounter:4236, setupMonstersStepActive:4247, refreshSetupMonstersDom:4255, afterMonsterBoardChange:4296, bindSetupMonsterMapClicks:4304, bindMonsterPanelControls:4316, bindChoices:4371, fightOptionsFor:4400, bindMovePick:4408, bindMoveCostTurn:4417, finishMoveTo:4439, proceedAfterFieldConfirm:4444, bindResourceAdjust:4450, bindAttrAdjust:4465, bindTrailForms:4491, bindFieldChangeModal:4514, bindQuestForms:4542, addTurnButtons:4610, resourcesTable:4627, tableOverlayHtml:4642, bindTableOverlay:4658

### js/board.js
mapArtHref:36, defaultBoard:55, noteReputationClaim:79, ensureReputationClaims:93, monsterAt:118, monstersList:124, locationsForTerrain:139, monsterOccupyingTerrain:150, setMonsterForTerrain:163, cycleMonsterTerrain:198, setMonsterTerrainByNumber:210, setMonsterTerrainLevel:229, monsterLevelRule:244, normalizeMonsterLevels:266, chooseMonsterLevel:294, sanitizeMonstersUniqueTerrain:313, monsterEncounterHtml:342, normalizeMonsterLevel:362, nextMonsterLevelAfterDefeat:371, spareLevelOneCount:381, monsterFightOutcomePlan:385, monsterSpawnSlotHtml:475, monstersPanelHtml:504, ensurePlayerTrack:570, handAfterFatigue:590, phase3DrawHint:598, escapeXml:618, mapSvgHtml:636, mapPawnsLayerSvg:832, schoolRepFill:874, reputationTrackSvg:882, bindMapLocPopup:949, mapToolbarHtml:987, escapeHtml:991, terrainIcon:998, selectedLocPanel:1005, movePromptHtml:1073, playerTrackerHtml:1086

### js/content.js
buildSetupSteps:79, buildSoloSetupSteps:84, escapeLite:174, buildMultiSetupSteps:181, buildMonsterSetupHtml:255, schoolMedalSrc:283, boxSchoolsHtml:292, prepTile:337, buildPlayerSetupStep:341, schoolShortName:366, buildPlayerBoardSteps:372, phase1AfterMove:432, phase2Choices:461, fightBranchHtml:491, fightMonster:510, meditate:594, explore:615, phase3:638, quickRef:709

### js/guide.js
moveCostById:50, applyMoveCost:55, escapeHtml:70, terrainIco:77, tcardHtml:82, terrainChip:87, moveCostChooserHtml:102, affordNote:163, destinationPreviewHtml:175, mapLocPopupHtml:208, neighborPickerHtml:250, locationActionSteps:304, locationActionGuideHtml:435, exploreGuideHtml:456, nowDoingGuideHtml:493

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:345, schoolStartId:349, isSchoolLocationId:353, placeAtSchool:359, neighborsOf:374, actionHintFor:383, fatigueForReputation:402

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:115, trailsHtml:170, attrsAdjustHtml:233, hasTrailForMonster:269, monstersForTrails:278, levelUpStatus:296, trainDone:321, markTrain:324, unmarkTrain:328, autoLevelUp:337, fieldChangePrompt:352, applyFieldChange:455, fieldChangeModalHtml:509, escapeHtmlLite:550

### js/views/board.js
registerViewContext:11, stolMonstersHtml:18, stolPlayersHtml:30, renderBoard:40

### js/views/poker.js
registerPokerContext:9, overlay:26, closePokerOverlay:37, pokerOptions:45, logKey:73, startSession:82, oppIsBot:87, oppName:90, doRoll:97, finishReroll:111, finish:123, applyLedger:162, next:175, diceRow:180, handBadge:188, seatHtml:198, potHtml:208, resultHtml:223, renderPoker:248, leave:372, pokerSessionActive:379, rulesHtml:383

### js/views/turn.js
buildLedger:21, ledgerApply:35, ledgerUndo:50, bindLedger:68, handFaces:82, fanHtml:86, deckHtml:92, p3SceneDiscard:95, p3SceneDraw:100, p3SceneBuy:104, registerViewContext:113, stayIcon:118, backIcon:122, skipIcon:126, monsterController:133, fightRoundHtml:141, renderTurn:166

### js/zoom.js
close:6, onKey:14, openMap:21, open:157, initScanZoom:181, initCardArtFallback:206, initCardHints:240

## css/styles.css (9620 linii) — sekcje

- 95: Splash / home / roster / order / setup: cała wysokość okna, bez pustego pasa pod jasnym kafelkiem.
- 162: -- Przejścia ekranów (fallback bez View Transitions API) --
- 216: View Transitions API (Chrome, Safari 18+, Edge)
- 850: Ekran startu, stack wypełnia kafelek, kafle graczy rosną z wysokością.
- 932: Wybór graczy, zwarte kafle (nie rozciągane na wysokość).
- 1066: Ekran tytułowy, jasny kafelek wypełnia wysokość między chrome a stopką.
- 1264: Kolor cechu = fakturowane tło kółka; medalion zostaje naturalnym metalem.
- 1292: Ciemniejsze barwy cech (jak zbroje / emblematy W3)
- 1318: Medalion = dokładnie kółko dysku (bez powiększania/przycinania).
- 1469: Niskie okno, mocniej ściskaj odstępy w pionie.
- 1567: Roster, ten sam język wizualny co ekran liczby graczy.
- 1677: Tumble drop/bounce (wzór CSS dice-roll), zamiast lekkiego obrotu.
- 1839: Wspólne przyciski Wstecz / Dalej (przygotowanie gry)
- 1899: Ikony-ściągi (teren = PNG Gemini; reszta SVG, nie assety z pudełka)
- 2054: Mapa-schemat + tracker
- 2844: -- Planszetka gracza (jak roster / order) --
- 3022: Kroki 2+, planszetka dominuje, krótka wskazówka pod / z boku
- 3067: Instrukcja przy górnej krawędzi planszetki (nakładka na obraz)
- 3083: Pierwszy krok, planszetka maksymalnie w pustej przestrzeni
- 3350: Trofea + talia akcji, napisy u góry; tasowanie lewo, planszetka prawo
- 3696: Talia startowa, tekst, pod spodem planszetka + karty w lewym wycięciu
- 3952: Lewe wycięcie talii (jak data-focus="deck")
- 4002: Linia wsuwania po lewej, połowa karty nad, połowa pod krawędzią
- 4067: Tasowanie trofeów (panel po prawej)
- 4079: Tasowanie talii akcji, szerokość karty ustawia JS (= wysokość planszetki × proporcję)
- 4530: Stos monet, overlap jak w grach stołowych (DeckFX / Hearthstone-style pile)
- 4570: Wachlarz: wspólny pivot u dołu, tylko rotate (→ naturalny łuk, środek najwyżej)
- 4974: Romb = znacznik pustego pola; karta HTML leży nad planszą, nie „w jednej warstwie” z rombem
- 4988: foreignObject, HTML w jednostkach SVG (jak svg-interactive / D3)
- 5023: Po lądowaniu: tył w SVG (dopasowany lip), HTML schowany
- 5452: Osadzone warstwy, bez ponownego „wylatywania” przy Dalej
- 5577: Wspólna talia, wejście na mapę (faza 0 coacha)
- 5652: Wlot talii z lewej (każda pętla coacha)
- 5754: Faza 0: kafelek z tekstem po prawej od drewna (bez dymka i strzałki)
- 5798: Wyższa specyficzność niż .setup-screen--coach-flow .setup-coach-* (inaczej ~0.88rem)
- 5855: Fazy 1-2: pula, shell = lip (poziomy), tył jak talia (−90° na skanie)
- 5950: Faza 1: karta poziomo na polu; odsłanianie góra-dół (rotateX), nie bokiem
- 6042: Faza 3: jak talia akcji, duży stos po lewej od mapy, tasowanie, lot na pole
- 6157: Jak wspólna talia: animacja na inner, nie na shellu
- 6190: Obrót w miejscu: w trakcie osadzania shell zostaje pionowy, obraca się sam skan (jak wspólna talia).
- 6210: Na polu = ten sam model co pula: shell = lip poziomy, sam skan −90°
- 6660: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6691: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7446: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0-10) ──
- 7475: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7543: Flex fill + SVG preserveAspectRatio (xMidYMin meet), jak „responsive SVG” / MDN
- 7574: Na krokach z mapą: bez centrowania i translate, mapa od góry treści
- 7709: Krok „Potwory na start”: jeden kadr, mapa + panel (checklista w HTML ukryta).
- 7730: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej, jeden kadr, spójnie z kreatora.
- 7803: Ramka mapy jak w krokach z podglądem planszy
- 7843: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7855: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7876: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7883: Tabele (zasoby graczy) na wąskim ekranie, bez poziomego przewijania.
- 7895: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8048: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8140: ===== Powiększanie skanów =====
- 8198: Zakładki faz tury, aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8231: Grafika kart eliksirów / trofeów w kroku przygotowania
- 8305: Skany potworów: karta stoi pionowo, wypełnia pole
- 8326: Obrót w miejscu (pełny obrót), talia kończy rewersem do góry
- 8332: Kostki: grafika SVG jak prawdziwe (czarny sześcian, kremowa ściana, rzymska cyfra)
- 8350: Wąski kafelek z podpowiedzią (faza 0): mniejsze litery, żeby tekst się mieścił
- 8361: --- Bank złota i kości (u dołu po prawej): wygląd i wejście ---
- 8394: --- Żetony obok mapy: obszary i potwory (wejście) ---
- 8415: Żetony na kartach, te same obrazki co na planszy
- 8442: Telefon: wskazówka kroku leży nad mapą na całą szerokość (nie zasłania mapy i nie jest ucinana)
- 8495: Telefon: lista graczy (kolejność, rozdanie), 2 kolumny, zawartość nie wystaje poza kafelek
- 8509: Własna ilustracja planszy zawiera drogi, wektorowe pokazujemy tylko jako podświetlenie ruchu.
- 8518: Wylądowane karty potworów, pod spodem widać następne karty talii
- 8526: Żetony obszarów, stosik
- 8536: Talia walki, tasowanie
- 8572: Talia walki: ta sama okładka co przy tasowaniu innych talii, bez obrotu
- 8587: Stosiki żetonów obszarów, widoczna grubość i krawędzie
- 8615: Żetony i figurki na mapie, wizualnie
- 8626: Kroki przygotowania, kafelki z obrazkami zamiast tekstu
- 8654: Tura: duże kafelki z obrazkiem zamiast ściany tekstu
- 8680: Ekran „Stół”: mapa z całym stołem w normalnym przepływie strony
- 8862: Portret: pasek górny nie wypycha strony w bok (było 6 px poziomego przewijania)
- 8913: Faza III: sceny z prawdziwymi kartami akcji
- 8953: ===== Kościany poker (js/views/poker.js), stół jak w grze, poziomo najpierw =====
- 9052: Stosy: równe, pionowo jeden nad drugim; dolny leży na polu, wierzch najwyżej
- 9059: Krok „Żetony i figurki”: wszystkie żetony szkół leżą na polu 0 toru reputacji (bez najechania myszą)
- 9107: Talie rysuje HTML, puste ramki SVG za nimi dawały „drugi obrys”
- 9116: Bardzo duże ekrany (np. 2560x1440): cały stół powiększony, żeby napisy i przyciski były czytelne.
- 9122: „Potwory na start”: SVG ma się zmieścić w polu (talie pod planszą nie mogą być ucięte)
- 9126: Stos kart potworów: cienkie, równe krawędzie w górę (jak stosy żetonów)
- 9128: Karta potwora w slocie na panelu: cały skan, obrócony jak karty akcji, bez czerwonego tła
- 9139: „Do pudełka”: duże kafelki szkół
- 9183: Podpowiedź przy mapie: tekst nie jest ucinany, panel rośnie z treścią
- 9190: Skala bazowa rośnie z oknem (jedno miejsce dla całego poradnika, także tur); A−/A/A+ mnoży ją
- 9197: Niskie okna (laptop 1366x640, przeglądarka z paskami): mniej miejsca na nagłówek
- 9217: Stół na komputerze (okno szerokie): mapa po lewej, przyklejona, status i przyciski po prawej
- 9226: „Do pudełka”: pełna szerokość, większe elementy, drewniane klocki jak na ekranie gracza
- 9270: Planszetka z talią: nie wchodzi na przyciski także w wysokich oknach
- 9283: Ikony: kolumny dość szerokie, słowa nie łamią się literami
- 9289: Stół: długie etykiety przycisków zawijają się w przycisku
- 9294: Poker: wynik układu (drabinka 8 stopni, szczegół, suma oczek) i wynik serii treningowej
- 9313: Przyciski zawsze widoczne na dole stołu, nawet gdy zawartość jest wyższa niż ekran
- 9330: Ponowne rysowanie tego samego ekranu: bez replay animacji wejścia
- 9333: ===== Faza III (Odrzuć / Dobierz / Kup) i podsumowanie tury, ciemny styl =====
- 9377: podsumowanie
- 9425: przyciski główne wyśrodkowane, większe podsumowanie
- 9443: ===== Stół: ciemny styl, duża mapa po lewej, stan gry po prawej =====
- 9521: Powiększona mapa: okno dopasowane do ekranu, przybliżanie i przesuwanie
- 9531: Stół na telefonie poziomo (niskie okno): mapa jak największa, panel obok jest zwarty
- 9581: Stół: odkryte karty potworów w polach po lewej + żeton obszaru w gnieździe
- 9591: Przycisk muzyki w górnym pasku
- 9603: iPad poziomo (≈1080 px) i podobne okna: duża plansza u góry, pod nią gracze i potwory obok siebie.

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
