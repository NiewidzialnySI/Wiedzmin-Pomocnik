# REPO_MAP (auto-generated — `node scripts/gen-repo-map.mjs`)

Mapa kodu poradnika do gry planszowej (to poradnik, nie gra). Czytaj ją zamiast całych plików. Potem otwieraj tylko zakres linii (Read z offset/limit) lub `grep -n nazwa`.
`js/app.bundle.js` = artefakt buildu (`npm run build`), nie czytać ani edytować. `img/` = PNG, nie czytać.

## Pliki JS

| Plik | Linie | Opis (pierwszy komentarz) |
|---|--:|---|
| `js/app.js` | 4520 |  |
| `js/board.js` | 1190 |  |
| `js/content.js` | 739 | Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). |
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
| `js/map/layers/monster-stacks.js` | 47 |  |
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
| `js/player-console.js` | 143 | Ekran „Układa: Gracz N” w stylu interfejsu gry: planszetka szkoły (prawdziwy skan) jako środek, |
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
| `js/views/turn.js` | 993 | Widoki wydzielone z app.js. Zależności przez registerViewContext(). |
| `js/zoom.js` | 171 | Powiększanie skanów (planszetki, karty trofeów) dotknięciem — czytelne na telefonie. |
| `src/main.js` | 6 |  |

## Indeks funkcji (nazwa:linia) — pliki >300 linii

### js/app.js
loadUiScale:141, applyUiScale:151, defaultState:205, isSolo:229, normalizeState:233, locByIdSafe:343, loadState:347, saveState:361, hasContinueSave:376, formatSavedAt:380, continueSummaryParts:392, splashSchoolMedallionsHtml:408, leaveSplashThen:435, startNewAdventure:466, continueAdventure:485, goToTitle:496, ensureRoster:511, applySchoolStarts:545, schoolById:555, activePlayer:559, playerLabel:564, setPlayers:569, leavePanelThen:579, go:583, goBack:599, transitionRender:603, viewCtx:612, render:616, schoolIcon:637, playersLabel:642, exitDoorHtml:650, shell:686, schoolArtSrc:751, playerBoardStepIndex:756, finishPlayerBoardPrep:761, renderPlayerBoard:773, paintOrderItem:952, applyOrderRoster:980, renderOrder:1061, renderDeal:1186, escapeAttr:1222, leaveCoachThen:1266, setPoolDealCardCost:1296, mapBoardFaceBoundsEl:1308, syncZeroPoolPreviewToBoardFace:1315, ensureZeroPoolSlotPreviewHost:1327, addZeroPoolSlotHitArea:1346, poolPreviewCardImg:1367, bindPoolSlotPreviews:1374, bindZeroPoolSlotPreviews:1550, bindRestPoolSlotPreviews:1597, settleCoachDealRoot:1613, coachDealBuilders:1643, startingMonsterLevels:1678, liveMonsterRows:1686, demoMonsterSetupRows:1694, ensureCoachSvgExtras:1710, syncCoachScreenMods:1730, applyCoachPhaseDom:1749, softSetCoachPhase:1838, dealSettledClass:1845, dealRootClass:1849, setupDeckCoachCopy:1853, setupDeckCoachTitle:1935, setupDiePipsHtml:1948, setupAreaTokensOnCardsHtml:1953, setupMonsterSpawnHtml:1971, setupGoldDiceHtml:1994, setupLocFightHtml:2019, setupMonsterStacksHtml:2058, deckArtImgHtml:2085, setupElixirDeckHtml:2102, setupTrophyDeckHtml:2118, applyMainDeckLandedState:2134, settleMainDeckRoot:2151, snapMainDeckToSlot:2159, resetMainDeckCycle:2178, setupMainDeckStackHtml:2211, setupDealCardsHtml:2229, renderSetup:2265, bindSetupDeckCoach:2607, escapeHtml:4007, turnShell:4014, setTurn:4062, nextPlayer:4099, soloTurnBadgeHtml:4114, bindSoloTurnCounter:4128, setupMonstersStepActive:4139, refreshSetupMonstersDom:4147, afterMonsterBoardChange:4188, bindSetupMonsterMapClicks:4196, bindMonsterPanelControls:4208, bindChoices:4263, fightOptionsFor:4287, bindMovePick:4295, bindMoveCostTurn:4304, finishMoveTo:4326, proceedAfterFieldConfirm:4331, bindResourceAdjust:4337, bindAttrAdjust:4352, bindTrailForms:4378, bindFieldChangeModal:4401, bindQuestForms:4423, addTurnButtons:4458, resourcesTable:4475, tableOverlayHtml:4490, bindTableOverlay:4506

### js/board.js
mapArtHref:32, defaultBoard:51, noteReputationClaim:75, ensureReputationClaims:89, monsterAt:114, monstersList:120, locationsForTerrain:135, monsterOccupyingTerrain:146, setMonsterForTerrain:159, cycleMonsterTerrain:194, setMonsterTerrainByNumber:206, setMonsterTerrainLevel:225, monsterLevelRule:240, normalizeMonsterLevels:262, chooseMonsterLevel:290, sanitizeMonstersUniqueTerrain:309, monsterEncounterHtml:338, normalizeMonsterLevel:358, nextMonsterLevelAfterDefeat:367, monsterFightOutcomePlan:377, monsterSpawnSlotHtml:463, monstersPanelHtml:492, ensurePlayerTrack:558, handAfterFatigue:578, phase3DrawHint:586, escapeXml:606, mapSvgHtml:624, schoolRepFill:831, reputationTrackSvg:839, bindMapLocPopup:907, mapToolbarHtml:945, escapeHtml:949, terrainIcon:956, selectedLocPanel:963, movePromptHtml:1031, playerTrackerHtml:1044

### js/content.js
buildSetupSteps:78, buildSoloSetupSteps:83, escapeLite:198, buildMultiSetupSteps:205, buildMonsterSetupHtml:307, schoolMedalSrc:335, prepTile:339, buildPlayerSetupStep:343, schoolShortName:368, buildPlayerBoardSteps:374, phase1AfterMove:434, phase2Choices:463, fightBranchHtml:493, fightMonster:512, meditate:596, explore:617, phase3:640, quickRef:711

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
buildLedger:14, ledgerApply:28, ledgerUndo:43, ledgerBoxHtml:61, bindLedger:87, handFaces:101, fanHtml:105, deckHtml:111, p3SceneDiscard:114, p3SceneDraw:119, p3SceneBuy:123, registerViewContext:132, renderTurn:136

## css/styles.css (9028 linii) — sekcje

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
- 9004: Stosy: równe, pionowo jeden nad drugim; dolny leży na polu, wierzch najwyżej
- 9011: Krok „Żetony i figurki”: wszystkie żetony szkół leżą na polu 0 toru reputacji (bez najechania myszą)

## Inne

- `docs/STRUCTURE.md` plan migracji, `docs/MAP-LAYERS.md` warstwy mapy, `research/` audyty (nie importować).
- `backup/`, `img/schools/_backup_before_center/` — archiwa, ignorować.
