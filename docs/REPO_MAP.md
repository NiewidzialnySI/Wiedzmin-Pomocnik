# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4554 |  |
| `js/board-geometry.js` | 32 | Geometria planszetek szkół: środki pól zmierzone kodem na przyciętych skanach (px na skanie). |
| `js/board.js` | 1187 |  |
| `js/content.js` | 768 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
| `js/dice-poker.js` | 112 | Kościany poker — czysta logika (bez DOM): układy, porównanie, nagrody, bot. Zasady: instrukcja s. 13–15, 33, 35. |
| `js/die-faces.js` | 28 | Kostki z gry: czarny sześcian, kremowe ściany z grawerowanym symbolem i cyfrą rzymską (I–VI). |
| `js/explore-deck-prep.js` | 109 |  |
| `js/guide.js` | 528 |  |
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
| `js/player-board-action-deck.js` | 241 |  |
| `js/player-board-figure-prep.js` | 121 |  |
| `js/player-board-trophies.js` | 226 |  |
| `js/player-board.js` | 89 | Planszetka gracza w turze: klocki na prawdziwym skanie stoją tam, gdzie wskazują wartości, |
| `js/player-console.js` | 176 | Ekran „Układa: Gracz N” — stół gracza zgodnie z instrukcją (s. 5, 7, 8, 10, 33): |
| `js/player-state.js` | 504 |  |
| `js/quests.js` | 250 |  |
| `js/school-action-deck-prep.js` | 103 |  |
| `js/school-trophy-prep.js` | 65 |  |
| `js/screen-transition.js` | 104 |  |
| `js/sources.js` | 176 | Skróty i „transkrypcje” źródeł — tylko podstawka (bez dodatków). |
| `js/start-resources-screen.js` | 56 |  |
| `js/tiles.js` | 44 | Duże kafelki do klikania w turze: obrazek + krótki podpis, zasady pod „?”. |
| `js/views/board.js` | 282 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/poker.js` | 368 | Kościany poker w poradniku: rzuty, przerzuty, układy, zwycięzca, złoto (z cofnięciem) i bot. Zasady: instrukcja s. 13–15, 33, 35. |
| `js/views/reference.js` | 85 | Ekrany pomocnicze (ściąga, ikony, leksykon, źródła). Zależności z app.js przez `c` (patrz registerViewContext). |
| `js/views/splash-home.js` | 309 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/views/turn.js` | 1079 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 171 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:141, applyUiScale:151, defaultState:205, isSolo:229, normalizeState:233, locByIdSafe:344, loadState:348, saveState:362, hasContinueSave:377, formatSavedAt:381, continueSummaryParts:393, splashSchoolMedallionsHtml:409, leaveSplashThen:436, startNewAdventure:467, continueAdventure:486, goToTitle:497, ensureRoster:512, applySchoolStarts:546, schoolById:556, activePlayer:560, playerLabel:565, setPlayers:570, leavePanelThen:580, go:584, goBack:600, transitionRender:604, viewCtx:613, render:617, schoolIcon:638, playersLabel:643, exitDoorHtml:651, shell:687, schoolArtSrc:752, playerBoardStepIndex:757, finishPlayerBoardPrep:762, renderPlayerBoard:774, paintOrderItem:953, applyOrderRoster:981, renderOrder:1062, renderDeal:1187, escapeAttr:1223, leaveCoachThen:1267, setPoolDealCardCost:1297, mapBoardFaceBoundsEl:1309, syncZeroPoolPreviewToBoardFace:1316, ensureZeroPoolSlotPreviewHost:1328, addZeroPoolSlotHitArea:1347, poolPreviewCardImg:1368, bindPoolSlotPreviews:1375, bindZeroPoolSlotPreviews:1551, bindRestPoolSlotPreviews:1598, settleCoachDealRoot:1614, coachDealBuilders:1644, startingMonsterLevels:1679, liveMonsterRows:1687, demoMonsterSetupRows:1695, ensureCoachSvgExtras:1711, syncCoachScreenMods:1731, applyCoachPhaseDom:1750, softSetCoachPhase:1839, dealSettledClass:1846, dealRootClass:1850, setupDeckCoachCopy:1854, setupDeckCoachTitle:1936, setupDiePipsHtml:1949, setupAreaTokensOnCardsHtml:1954, setupMonsterSpawnHtml:1972, setupGoldDiceHtml:1995, setupLocFightHtml:2020, setupMonsterStacksHtml:2059, deckArtImgHtml:2086, setupElixirDeckHtml:2103, setupTrophyDeckHtml:2119, applyMainDeckLandedState:2135, settleMainDeckRoot:2152, snapMainDeckToSlot:2160, resetMainDeckCycle:2179, setupMainDeckStackHtml:2212, setupDealCardsHtml:2230, renderSetup:2266, bindSetupDeckCoach:2608, escapeHtml:4029, turnShell:4036, setTurn:4089, nextPlayer:4128, soloTurnBadgeHtml:4144, bindSoloTurnCounter:4158, setupMonstersStepActive:4169, refreshSetupMonstersDom:4177, afterMonsterBoardChange:4218, bindSetupMonsterMapClicks:4226, bindMonsterPanelControls:4238, bindChoices:4293, fightOptionsFor:4321, bindMovePick:4329, bindMoveCostTurn:4338, finishMoveTo:4360, proceedAfterFieldConfirm:4365, bindResourceAdjust:4371, bindAttrAdjust:4386, bindTrailForms:4412, bindFieldChangeModal:4435, bindQuestForms:4457, addTurnButtons:4492, resourcesTable:4509, tableOverlayHtml:4524, bindTableOverlay:4540

### js/board.js
mapArtHref:32, defaultBoard:51, noteReputationClaim:75, ensureReputationClaims:89, monsterAt:114, monstersList:120, locationsForTerrain:135, monsterOccupyingTerrain:146, setMonsterForTerrain:159, cycleMonsterTerrain:194, setMonsterTerrainByNumber:206, setMonsterTerrainLevel:225, monsterLevelRule:240, normalizeMonsterLevels:262, chooseMonsterLevel:290, sanitizeMonstersUniqueTerrain:309, monsterEncounterHtml:338, normalizeMonsterLevel:358, nextMonsterLevelAfterDefeat:367, monsterFightOutcomePlan:377, monsterSpawnSlotHtml:463, monstersPanelHtml:492, ensurePlayerTrack:558, handAfterFatigue:578, phase3DrawHint:586, escapeXml:606, mapSvgHtml:624, schoolRepFill:828, reputationTrackSvg:836, bindMapLocPopup:904, mapToolbarHtml:942, escapeHtml:946, terrainIcon:953, selectedLocPanel:960, movePromptHtml:1028, playerTrackerHtml:1041

### js/content.js
buildSetupSteps:78, buildSoloSetupSteps:83, escapeLite:191, buildMultiSetupSteps:198, buildMonsterSetupHtml:296, schoolMedalSrc:324, boxSchoolsHtml:333, prepTile:368, buildPlayerSetupStep:372, schoolShortName:397, buildPlayerBoardSteps:403, phase1AfterMove:463, phase2Choices:492, fightBranchHtml:522, fightMonster:541, meditate:625, explore:646, phase3:669, quickRef:740

### js/guide.js
moveCostById:50, applyMoveCost:55, escapeHtml:70, terrainIco:77, tcardHtml:82, terrainChip:86, moveCostChooserHtml:101, affordNote:162, destinationPreviewHtml:174, mapLocPopupHtml:207, neighborPickerHtml:249, locationActionSteps:303, locationActionGuideHtml:434, exploreGuideHtml:455, nowDoingGuideHtml:492

### js/icons.js
svg:5, terrainPng:10, schoolPng:15, actionPng:21, goldCoinsHtml:52, actionCardsHtml:78, orderStartResourcesHtml:118, actionIconHtml:133, chip:307, iconsLegendHtml:311

### js/map-data.js
locById:345, schoolStartId:349, isSchoolLocationId:353, placeAtSchool:359, neighborsOf:374, actionHintFor:383, fatigueForReputation:402

### js/player-state.js
ensureCombatTrack:17, applyStartResources:60, startResourcesFor:73, meditationStatus:77, phase2FightOptions:104, trailsHtml:159, attrsAdjustHtml:222, hasTrailForMonster:258, monstersForTrails:267, levelUpStatus:285, fieldChangePrompt:313, applyFieldChange:415, fieldChangeModalHtml:459, escapeHtmlLite:497

### js/views/poker.js
registerPokerContext:9, overlay:24, closePokerOverlay:35, pokerOptions:43, logKey:71, startSession:80, oppIsBot:85, oppName:88, doRoll:95, finishReroll:109, finish:121, applyLedger:154, next:167, diceRow:172, seatHtml:180, potHtml:190, resultHtml:200, renderPoker:221, leave:344, pokerSessionActive:351, rulesHtml:355

### js/views/splash-home.js
registerViewContext:10, renderSplash:14, renderHome:73, renderRoster:125

### js/views/turn.js
buildLedger:17, ledgerApply:31, ledgerUndo:46, ledgerBoxHtml:64, bindLedger:90, handFaces:104, fanHtml:108, deckHtml:114, p3SceneDiscard:117, p3SceneDraw:122, p3SceneBuy:126, registerViewContext:135, stayIcon:140, backIcon:144, skipIcon:148, renderTurn:152

## css/styles.css (9263 linii) — sekcje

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
- 6697: Faza losowania potworów: mapa w lewo, dymek po prawej poza deską
- 6728: Lift tylko przy pierwszym wejściu w fazę, nie przy każdym Dalej
- 7483: ── Przygotowanie PRZED krokiem „Potwory na start”: intro → plansza → kreator talii (fazy 0–10) ──
- 7512: Nagłówek jak na ekranach „Przygotuj planszetkę”
- 7580: Flex fill + SVG preserveAspectRatio (xMidYMin meet) — jak „responsive SVG” / MDN
- 7611: Na krokach z mapą: bez centrowania i translate — mapa od góry treści
- 7746: Krok „Potwory na start”: jeden kadr — mapa + panel (checklista w HTML ukryta).
- 7767: Krok „Potwory na start”: mapa po lewej, panel z numerami po prawej — jeden kadr, spójnie z kreatora.
- 7840: Ramka mapy jak w krokach z podglądem planszy
- 7880: Siatka numerów: 3 kolumny obok siebie, jak kafle terenu
- 7892: Wąskie ekrany: powrót do układu pionowego (scroll)
- 7913: Szersze okna: jeszcze ciaśniejsze boczne marginesy, więcej kolumn.
- 7920: Tabele (zasoby graczy) na wąskim ekranie — bez poziomego przewijania.
- 7932: ===== Telefon (≤640px): kompaktowy pasek, przewijanie całego ekranu zamiast wąskich okienek =====
- 8085: ===== Ikona wyjścia: średniowieczne drzwi (projekt użytkownika) =====
- 8175: ===== Powiększanie skanów =====
- 8233: Zakładki faz tury — aktywna ma jasną ikonę, na telefonie w jednym rzędzie.
- 8266: Grafika kart eliksirów / trofeów w kroku przygotowania
- 8340: Skany potworów: karta stoi pionowo, wypełnia pole
- 8361: Obrót w miejscu (pełny obrót) — talia kończy rewersem do góry
- 8367: Kostki: grafika SVG jak prawdziwe (czarny sześcian, kremowa ściana, rzymska cyfra)
- 8385: Wąski kafelek z podpowiedzią (faza 0): mniejsze litery, żeby tekst się mieścił
- 8396: --- Bank złota i kości (u dołu po prawej): wygląd i wejście ---
- 8429: --- Żetony obok mapy: obszary i potwory (wejście) ---
- 8450: Żetony na kartach — te same obrazki co na planszy
- 8477: Telefon: wskazówka kroku leży nad mapą na całą szerokość (nie zasłania mapy i nie jest ucinana)
- 8530: Telefon: lista graczy (kolejność, rozdanie) — 2 kolumny, zawartość nie wystaje poza kafelek
- 8544: Własna ilustracja planszy zawiera drogi — wektorowe pokazujemy tylko jako podświetlenie ruchu.
- 8553: Wylądowane karty potworów — pod spodem widać następne karty talii
- 8561: Żetony obszarów — stosik
- 8571: Talia walki — tasowanie
- 8607: Talia walki: ta sama okładka co przy tasowaniu innych talii, bez obrotu
- 8622: Stosiki żetonów obszarów — widoczna grubość i krawędzie
- 8650: Żetony i figurki na mapie — wizualnie
- 8661: Kroki przygotowania — kafelki z obrazkami zamiast tekstu
- 8689: Tura: duże kafelki z obrazkiem zamiast ściany tekstu
- 8715: Ekran „Stół”: mapa z całym stołem w normalnym przepływie strony
- 8897: Portret: pasek górny nie wypycha strony w bok (było 6 px poziomego przewijania)
- 8948: Faza III: sceny z prawdziwymi kartami akcji
- 8988: ===== Kościany poker (js/views/poker.js) — stół jak w grze, poziomo najpierw =====
- 9087: Stosy: równe, pionowo jeden nad drugim; dolny leży na polu, wierzch najwyżej
- 9094: Krok „Żetony i figurki”: wszystkie żetony szkół leżą na polu 0 toru reputacji (bez najechania myszą)
- 9142: Talie rysuje HTML — puste ramki SVG za nimi dawały „drugi obrys”
- 9151: Bardzo duże ekrany (np. 2560x1440): cały stół powiększony, żeby napisy i przyciski były czytelne.
- 9156: „Potwory na start”: SVG ma się zmieścić w polu (talie pod planszą nie mogą być ucięte)
- 9160: Stos kart potworów: cienkie, równe krawędzie w górę (jak stosy żetonów)
- 9162: Karta potwora w slocie na panelu: cały skan, obrócony jak karty akcji, bez czerwonego tła
- 9173: „Do pudełka”: duże kafelki szkół
- 9221: Podpowiedź przy mapie: tekst nie jest ucinany — panel rośnie z treścią
- 9228: Skala bazowa rośnie z oknem (jedno miejsce dla całego poradnika, także tur); A−/A/A+ mnoży ją
- 9235: Niskie okna (laptop 1366x640, przeglądarka z paskami): mniej miejsca na nagłówek
- 9255: Stół na komputerze (okno szerokie): mapa po lewej, przyklejona, status i przyciski po prawej

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
