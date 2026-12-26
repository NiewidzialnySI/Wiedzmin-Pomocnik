/** Treść przewodnika — Wiedźmin: Stary Świat, sama podstawka (PL). */
import { ICO, chip, actionIconHtml, goldCoinsHtml, actionCardsHtml } from "./icons.js";
import { SCHOOLS } from "./sources.js";
import { schoolTrophyPrepScenario } from "./school-trophy-prep.js";

/** Skan planszetki (przezroczyste tło). */
export const PLAYER_BOARD_SCAN_SRC = "./img/setup/planszetka-gracza.png";
/** Plansza bez oznaczeń pól (warstwa bazowa). */
export const PLAYER_BOARD_MAT_SRC = "./img/setup/planszetka-mat.png";
/** Warstwa z Photoshopa — kształty pól (nakładka, przezroczyste tło). */
export const PLAYER_BOARD_POLA_SRC = "./img/setup/planszetka-pola.png";

export const START_RESOURCES = {
  1: [{ cards: 5, gold: 3 }],
  2: [
    { cards: 3, gold: 2 },
    { cards: 5, gold: 4 },
  ],
  3: [
    { cards: 3, gold: 2 },
    { cards: 4, gold: 4 },
    { cards: 5, gold: 6 },
  ],
  4: [
    { cards: 2, gold: 4 },
    { cards: 3, gold: 5 },
    { cards: 4, gold: 6 },
    { cards: 5, gold: 7 },
  ],
  5: [
    { cards: 2, gold: 5 },
    { cards: 3, gold: 5 },
    { cards: 4, gold: 5 },
    { cards: 4, gold: 7 },
    { cards: 5, gold: 7 },
  ],
};

export const PLAYER_LABELS = [
  "Pierwszy gracz",
  "Drugi gracz",
  "Trzeci gracz",
  "Czwarty gracz",
  "Piąty gracz",
];

export const SOLO_POKER_TABLE = `
  <table class="table">
    <thead><tr><th>Układ</th><th>Nagroda ze banku</th></tr></thead>
    <tbody>
      <tr><td>Para</td><td>0 złota</td></tr>
      <tr><td>Dwie pary</td><td>1 złoto</td></tr>
      <tr><td>Trójka</td><td>2 złota</td></tr>
      <tr><td>Mały strit</td><td>3 złota</td></tr>
      <tr><td>Duży strit</td><td>3 złota</td></tr>
      <tr><td>Full</td><td>4 złota</td></tr>
      <tr><td>Kareta</td><td>5 złota</td></tr>
      <tr><td>Poker</td><td>6 złota</td></tr>
    </tbody>
  </table>
`;

export const SOLO_SCORE_TABLE = `
  <table class="table">
    <thead><tr><th>Liczba tur</th><th>Wynik</th></tr></thead>
    <tbody>
      <tr><td>13+</td><td>Nieźle jak na żółtodzioba…</td></tr>
      <tr><td>11–12</td><td>Można na Tobie polegać.</td></tr>
      <tr><td>9–10</td><td>Profesjonalista — świat Cię potrzebuje.</td></tr>
      <tr><td>7–8</td><td>Na drodze do legendy.</td></tr>
      <tr><td>6 i mniej</td><td>Żywa legenda!</td></tr>
    </tbody>
  </table>
`;

export function buildSetupSteps(playerCount, roster = []) {
  if (playerCount === 1) return buildSoloSetupSteps(roster[0]);
  return buildMultiSetupSteps(playerCount, roster);
}

function buildSoloSetupSteps(player) {
  const who = player
    ? `<strong>${escapeLite(player.name)}</strong>`
    : "Ty";
  return [
    {
      id: "intro",
      title: "Solo — zaczynamy",
      body: `
        <p class="lead">Wariant <strong>solo</strong> (1 osoba). Przygotowanie jak dla 2–3 graczy, z kilku ważnymi zmianami z instrukcji (str. 33).</p>
        <div class="badge-row">
          <span class="badge">Solo</span>
          <span class="badge">Tylko podstawka</span>
          <span class="badge">Cel: 3 potwory + trofeum atrybutu</span>
        </div>
        <p class="tip">Gracz: ${who}. Poradnik <strong>sam liczy tury</strong> (widać je w zakładce Tura).</p>
      `,
    },
    {
      id: "board",
      title: "Plansza na środku",
      body: ``,
    },
    {
      id: "action-deck",
      title: "Wspólna talia akcji",
      body: ``,
    },
    {
      id: "monsters",
      title: "Potwory na start (solo!)",
      body: `
        <ol class="checklist">
          <li><strong>Zamiast 3× poziom I:</strong> dobierz <strong>po 1 żetonie</strong> z wierzchu stosów <strong>I, II i III</strong>.</li>
          <li>Odkryj żetony → przenieś na obszary z żetonów obszarów → dopasuj karty potworów.</li>
          <li><strong>W poradniku:</strong> przy 3 ikonach terenu podaj <strong>numer obszaru</strong> z żetonu (strzałki albo wpisz) i ustaw poziom — potem w fazie II walka opcjonalna po wejściu.</li>
        </ol>
        <p class="note">Jeden potwór na teren (las / góry / woda).</p>
      `,
    },
    {
      id: "map-pawns",
      title: "Żetony i figurki na mapie",
      mapPawnsPrep: true,
    },
    {
      id: "solo-help",
      title: "Karta pomocy solo",
      body: `
        <p>Weź <strong>kartę pomocy do wariantu solo</strong> i połóż obok planszetki. Przyda się do kościanego pokera.</p>
        <p>Weź też zwykłe karty pomocy (przebieg tury itd.), jeśli chcesz mieć ściągę przy ręce.</p>
      `,
    },
    {
      id: "player-solo",
      title: player ? `Twój wiedźmin (${escapeLite(player.name)})` : "Twój wiedźmin",
      body: `
        <ol class="checklist">
          <li><strong>1.</strong> Weź planszetkę szkoły, którą wybrałeś w poradniku (albo inną — zaktualizuj potem w zakładce Gracze).</li>
          <li><strong>2.</strong> Żeton reputacji szkoły na 0 na torze reputacji.</li>
          <li><strong>3.</strong> Figurka na obszarze <strong>swojej szkoły</strong>.</li>
          <li><strong>4.</strong> 5 znaczników na najniższych polach atrybutów + poziomu wiedźmina.</li>
          <li><strong>5.</strong> Trofea szkoły przeciwników — <strong>pomijasz</strong> (nie ma pojedynków PvP).</li>
          <li><strong>6.</strong> Tarcza na polu <strong>„1”</strong>.</li>
          <li><strong>7.</strong> Potasuj 10 startowych kart akcji swojej szkoły → talia z lewej.</li>
          <li><strong>8. Start solo:</strong> <strong>3 złota</strong> z banku + <strong>5 kart</strong> na rękę.</li>
        </ol>
        <p class="tip"><strong>Poradnik dopisał w trackerze:</strong> ${actionCardsHtml(5, { height: 28 })} ${goldCoinsHtml(3, { size: 26 })}</p>
        <p class="note">Niewykorzystane zestawy wróć do pudełka.</p>
      `,
    },
    {
      id: "box",
      title: "Do pudełka",
      body: (() => {
        const img = (src, cls = "") => `<img class="prep-img ${cls}" src="${src}" alt="" decoding="async" />`;
        const trophies = prepTile(
          ["alchemia", "atak", "obrona", "zdolnosc"].map((k) => img(`./img/trophy-cards/${k}.jpg`, "prep-img--card")).join(""),
          "4 karty trofeów atrybutów: dobierz 1 i połóż odkrytą obok planszy, pozostałe 3 — do pudełka"
        );
        return `${boxSchoolsHtml(player?.schoolId ? [player.schoolId] : [], 1)}<ul class="prep-tiles">${trophies}</ul>`;
      })(),
    },
    {
      id: "cleanup",
      title: "Cel i zasady wygranej (solo)",
      body: `
        <p class="lead">Wygrywasz, gdy masz <strong>4 reputacji</strong>, ale musisz spełnić oba warunki:</p>
        <ol class="checklist">
          <li>Zdobyć <strong>3 trofea za pokonane potwory</strong> (nie odpędzone).</li>
          <li>Zdobyć <strong>odkryte trofeum atrybutu</strong> z przygotowania (medytacja przy V).</li>
        </ol>
        <p class="warn">Trofeum atrybutu <strong>nie może być ostatnim</strong> — najpierw medytacja, potem 3. potwór. Po wygranej wynik liczysz wg tabeli (zależnie od liczby tur z poradnika).</p>
        <h3>Tabela wyniku po wygranej</h3>
        ${SOLO_SCORE_TABLE}
      `,
    },
    {
      id: "ready",
      title: "Gotowy — ruszamy",
      body: `
        <p class="lead">Plansza gotowa. Prowadzę Cię turę po turze w trybie solo.</p>
        <p>Pamiętaj o różnicach: poker vs tabela, atak potwora z kości, bez nowego potwora po zabiciu, specjalna faza III.</p>
      `,
      nextMode: "turn",
    },
  ];
}

function escapeLite(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildMultiSetupSteps(n, roster = []) {
  const steps = [
    {
      id: "board",
      title: "Plansza na środku",
      body: ``,
    },
    {
      id: "action-deck",
      title: "Wspólna talia akcji",
      body: ``,
    },
    {
      id: "monsters",
      title: "Potwory na start",
      body: buildMonsterSetupHtml(n, roster[0]?.name),
    },
    {
      id: "map-pawns",
      title: "Żetony i figurki na mapie",
      mapPawnsPrep: true,
    },
    {
      id: "first-player",
      title: "Karty pomocy",
      body: `
        <p>Każdy bierze <strong>po 1 karcie pomocy każdego rodzaju</strong>.</p>
        <p class="tip">Pierwszego gracza ${
          roster[0] ? `(<strong>${escapeLite(roster[0].name)}</strong>) ` : ""
        }wybraliście już w kroku „Kto pierwszy?”. Przygotowanie przebiega od osoby <strong>po prawej</strong> od niego, <strong>przeciwnie do zegara</strong>; pierwszy wybiera wiedźmina jako <strong>ostatni</strong>.</p>
      `,
    },
  ];

  for (let i = 0; i < n; i++) {
    const turnOrderIndex = n - 1 - i;
    steps.push(buildPlayerSetupStep(n, turnOrderIndex, i + 1, roster[turnOrderIndex]));
  }

  if (n >= 4) {
    steps.push({
      id: "extra-4-5",
      title: "Dodatki dla 4–5 graczy",
      body: `
        <ol class="checklist">
          <li><strong>Dodatkowy stos I:</strong> ${n === 4 ? "1 żeton" : "2 żetony"} z poziomu I — przed poziomem II.</li>
          <li><strong>Atrybut +1:</strong> każdy podnosi 1 atrybut o 1 (od pierwszego, zgodnie z zegarem).</li>
        </ol>
      `,
    });
  }

  const unused = ["wilk", "gryf", "kot", "niedzwiedz", "zmija"].filter(
    (id) => !roster.some((r) => (r.schoolId || "") === id)
  );
  const imgc = (src, cls = "") => `<img class="prep-img ${cls}" src="${src}" alt="" decoding="async" />`;
  const backTiles = [
    ...(n <= 3
      ? [
          prepTile(
            ["alchemia", "atak", "obrona", "zdolnosc"].map((k) => imgc(`./img/trophy-cards/${k}.jpg`, "prep-img--card")).join(""),
            "4 z 8 kart trofeów atrybutów (tyle, ile gracie z 2–3 osobami) — do pudełka"
          ),
        ]
      : []),
  ].join("");
  steps.push({
    id: "cleanup",
    title: "Do pudełka",
    body: `
      ${boxSchoolsHtml(roster.map((r) => r.schoolId || ""), n)}
      <ul class="prep-tiles">${backTiles}</ul>
      <details class="prep-more"><summary>Cel gry</summary>
        <p><strong>Cel:</strong> 4 reputacji. Trofea: potwór / walka z wiedźminem / medytacja. Przy 3 reputacjach medytacja nie daje reputacji i <em>nie kończy</em> gry — wygrywa tylko trofeum z walki.</p>
      </details>
    `,
  });

  const order = roster
    .map(
      (r, i) =>
        `<li class="pawn-chip">${r.schoolId ? imgc(schoolMedalSrc(r.schoolId), "pawn-chip__medal") : ""}<span class="pawn-chip__who"><strong>${escapeLite(r.name)}</strong><small>${i === 0 ? "zaczyna" : `${i + 1}. w kolejności`}</small></span></li>`
    )
    .join("");
  steps.push({
    id: "ready",
    title: "Gotowi do gry!",
    body: `
      <p class="prep-lead prep-lead--big">Stół jest gotowy.</p>
      <ul class="pawn-chips">${order}</ul>
      <p class="prep-lead">Gracie zgodnie z ruchem wskazówek zegara, zaczyna <strong>pierwszy gracz</strong>. Dalej prowadzę Was turę po turze.</p>
    `,
    nextMode: "turn",
  });

  return steps;
}

function buildMonsterSetupHtml(n, firstName = "") {
  /* Zasady (instrukcja podstawowa, s. 6 krok 8, s. 8, s. 26, s. 33). */
  let tokens;
  if (n === 1) {
    tokens = `<li><strong>3.</strong> Solo: weź <strong>1 żeton z wierzchu każdego stosu — I, II i III</strong>. Po pokonaniu potwora nie dobiera się nowego.</li>`;
  } else if (n === 2) {
    tokens = `<li><strong>3.</strong> <strong>2 żetony poziomu I</strong> i <strong>1 żeton poziomu II</strong>, zakryte. ${firstName ? `Pierwszy gracz (<strong>${escapeLite(firstName)}</strong>)` : "Pierwszy gracz"} wybiera, przy którym żetonie obszaru leży II — przy pozostałych dwóch leżą I.</li>`;
  } else {
    const extra =
      n === 4
        ? " Dodatkowy żeton poziomu I odłóż na osobny stos obok planszy (krok „Dodatki dla 4–5 graczy”)."
        : n === 5
          ? " Dwa dodatkowe żetony poziomu I odłóż na osobny stos obok planszy (krok „Dodatki dla 4–5 graczy”)."
          : "";
    tokens = `<li><strong>3.</strong> <strong>3 żetony poziomu I</strong>, zakryte, losowo po 1 przy każdym z trzech żetonów obszaru (las, góry, woda).${extra}</li>`;
  }
  return `
    <ol class="checklist">
      <li><strong>1.</strong> Karty potworów: stosy I / II / III (odkryte).</li>
      <li><strong>2.</strong> Żetony: stosy I / II / III (zakryte, pomieszane).</li>
      ${tokens}
      <li><strong>4–6.</strong> Odkryj → przenieś na obszary → dopasuj karty.</li>
      <li><strong>W poradniku:</strong> 3 ikony terenu → numer obszaru z żetonu + poziom (<strong>max 1 na teren</strong>).</li>
      <li><strong>7.</strong> Potasuj karty walki potworów.</li>
    </ol>
  `;
}

function schoolMedalSrc(id) {
  return `./img/schools/${id === "kot" ? "kot-v10" : id}.png?v=10`;
}


const BOX_SCHOOL_BG = { wilk: "#2b2b2b", gryf: "#c08a1c", niedzwiedz: "#b8362d", kot: "#1f2b4d", zmija: "#3f6d3a" };
const BOX_SCHOOL_NAME = { wilk: "Wilk", gryf: "Gryf", niedzwiedz: "Niedźwiedź", kot: "Kot", zmija: "Żmija" };

/** „Do pudełka”: jeden rząd na szkołę, której nikt nie gra (cały zestaw) + dla grających szkół — nadmiarowe trofea. */
function boxSchoolsHtml(playedIds, playerCount) {
  const all = ["wilk", "gryf", "kot", "niedzwiedz", "zmija"];
  const played = all.filter((id) => playedIds.includes(id));
  const unused = all.filter((id) => !playedIds.includes(id));
  const trophyBack = (id) =>
    `<img class="box-pc box-pc--trophy" src="./img/trophies/school/${id}-back.png" alt="" decoding="async" onerror="this.onerror=null;this.src='./img/cards/trophy-back.webp'" />`;
  const piece = (inner, count, label) =>
    `<span class="box-piece" title="${label}"><span class="box-piece__art">${inner}</span><b class="box-piece__n">×${count}</b></span>`;
  const row = (id, { full }) => {
    const bg = BOX_SCHOOL_BG[id];
    const leftover = full ? 4 : Math.max(0, 4 - Math.max(0, playerCount - 1));
    if (!leftover && !full) return "";
    const trophies = piece(Array.from({ length: Math.min(leftover, 4) }, () => trophyBack(id)).join(""), leftover, "Trofea szkoły");
    const parts = full
      ? [
          piece(`<img class="box-pc box-pc--board" src="./img/planszetki/${id}.jpg" alt="" decoding="async" />`, 1, "Planszetka"),
          piece(
            `<span class="box-figure"><img src="./img/pawns/witcher-figure.png" alt="" decoding="async" /><i style="background:${bg}"></i></span>`,
            1,
            "Figurka na podstawce"
          ),
          piece(actionCardsHtml(3, { height: 34 }), 10, "Startowe karty akcji"),
          trophies,
          piece(`<img class="box-pc box-pc--rep" src="./img/tokens/reputation/${id}.png" alt="" decoding="async" />`, 1, "Żeton reputacji"),
          piece(`<span class="box-dot" style="background:${bg}"></span>`, 5, "Znaczniki"),
          piece(`<span class="box-shield" style="background:${bg}"></span>`, 1, "Znacznik tarczy"),
        ]
      : [trophies];
    return `<li class="box-school${full ? "" : " box-school--partial"}"><span class="box-school__logo"><img src="${schoolMedalSrc(id)}" alt="${BOX_SCHOOL_NAME[id]}" decoding="async" /><small>${BOX_SCHOOL_NAME[id]}</small></span><span class="box-school__pieces">${parts.join("")}</span><span class="box-school__arrow" aria-hidden="true">📦</span></li>`;
  };
  const rows = [...unused.map((id) => row(id, { full: true })), ...played.map((id) => row(id, { full: false }))].filter(Boolean).join("");
  return `<p class="prep-lead">Do pudełka:</p><ul class="box-schools">${rows}</ul>`;
}

function prepTile(imgHtml, caption, { wide = false } = {}) {
  return `<li class="prep-tile${wide ? " prep-tile--wide" : ""}"><span class="prep-tile__img">${imgHtml}</span><span class="prep-tile__cap">${caption}</span></li>`;
}

function buildPlayerSetupStep(playerCount, turnOrderIndex, prepNumber, rosterEntry) {
  const res = START_RESOURCES[playerCount][turnOrderIndex];
  const schoolTrophies = playerCount - 1;
  const isFirst = turnOrderIndex === 0;
  const sid = rosterEntry?.schoolId || "";
  const who = rosterEntry ? escapeLite(rosterEntry.name) : `Gracz ${turnOrderIndex + 1}`;
  const img = (src, cls = "") => `<img class="prep-img ${cls}" src="${src}" alt="" decoding="async" />`;
  const trophyImgs = sid
    ? Array.from({ length: schoolTrophies }, () => img(`./img/trophy-cards/${sid}.jpg`, "prep-img--card")).join("")
    : "";
  const attrIcons = ["attack", "defense", "alchemy", "specialty"]
    .map((k) => img(`./img/actions/attr-${k}.png`, "prep-img--sm"))
    .join("");

  const tiles = [
    prepTile(sid ? img(schoolMedalSrc(sid), "prep-img--medal") : "", "Planszetka szkoły"),
    prepTile(sid ? img(`./img/tokens/reputation/${sid}.png`) : "", "Żeton reputacji na <strong>0</strong>"),
    prepTile(img("./img/pawns/witcher-figure.png", "prep-img--figure"), "Figurka na obszarze szkoły"),
    prepTile(attrIcons, "5 znaczników na torach (4 atrybuty + poziom)"),
    prepTile(trophyImgs || "—", `<strong>${schoolTrophies}</strong> trofeów szkoły, zakryte pod górną krawędzią`),
    prepTile(`<span class="prep-shield">1</span>`, "Tarcza na „1”"),
    prepTile(img("./img/cards/action/common-back.png", "prep-img--card"), "10 kart startowych szkoły — talia zakryta po lewej"),
    prepTile(
      `<span class="prep-hand">${goldCoinsHtml(res.gold, { size: 22 })}<span class="prep-hand__cards">${img("./img/cards/action/common-back.png", "prep-img--card")}<b>×${res.cards}</b></span></span>`,
      `Złoto obok planszetki: <strong>${res.gold}</strong>, na rękę: <strong>${res.cards}</strong> kart`,
      { wide: true }
    ),
  ].join("");

  return {
    id: `player-${turnOrderIndex}`,
    title: `Układa: ${who}`,
    body: `
      <p class="prep-lead"><strong>${who}</strong>${
        sid ? ` · ${escapeLite(schoolShortName(sid))}` : ""
      } — ${prepNumber}. z ${playerCount} w kolejności przygotowania${
        isFirst ? " (pierwszy gracz układa ostatni)" : ""
      }.</p>
      <ul class="prep-tiles">${tiles}</ul>
      <details class="prep-more"><summary>Szczegóły i kolejność</summary>
        <p>Przygotowanie zaczyna osoba po prawej od pierwszego gracza i idzie przeciwnie do ruchu wskazówek zegara — pierwszy gracz układa ostatni.</p>
        <p>Planszetki: pozostałe tasujecie zakryte, losujecie 2, zatrzymujecie 1, drugą odkładacie. Przy 5 graczach ostatni bierze ostatnią.</p>
        <p>Liczba złota i kart na ręce zależy od miejsca w kolejności (tabela w instrukcji, s. 8).</p>
      </details>
    `,
  };
}

function schoolShortName(id) {
  return (SCHOOLS_LITE[id] || id);
}
const SCHOOLS_LITE = { wilk: "Wilk", gryf: "Gryf", kot: "Kot", niedzwiedz: "Niedźwiedź", zmija: "Żmija", mantikora: "Mantikora" };

/** Kroki ustawiania planszetki — podgląd grafiki + krótka wskazówka (fizyczna gra). */
export function buildPlayerBoardSteps({ playerCount, solo }) {
  const n = Math.max(1, Number(playerCount) || 1);
  const trophies = Math.max(0, n - 1);

  const steps = [
    {
      id: "mat-intro",
      focus: "none",
      minimal: true,
      boardImg: PLAYER_BOARD_MAT_SRC,
      boardVer: 1,
    },
    {
      id: "mat-cubes",
      focus: "none",
      boardImg: PLAYER_BOARD_MAT_SRC,
      boardOverlayImg: PLAYER_BOARD_POLA_SRC,
      boardVer: 1,
      title: "Imię i klocki",
      body:
        "Wybierz imię wiedźmina z dostępnych<br />i połóż klocki w odpowiednie pola.",
    },
    ...(solo
      ? []
      : [
          {
            id: "trophies",
            focus: "trophies",
            boardImg: PLAYER_BOARD_MAT_SRC,
            boardVer: 1,
            schoolTrophyPrep: true,
          },
        ]),
    {
      id: "deck",
      focus: "deck",
      boardImg: PLAYER_BOARD_MAT_SRC,
      boardVer: 1,
      schoolActionDeckPrep: true,
    },
    {
      id: "figure-ring",
      focus: "none",
      figurePrep: true,
    },
  ];

  return steps;
}

export const MOVE_HELP = `
  <h3>${chip(ICO.move, "Jak się ruszyć?")}</h3>
  <ul class="checklist">
    <li>${ICO.forest()}${ICO.mountain()}${ICO.water()} Odrzuć kartę z <strong>pasującym terenem</strong> (las / góry / woda) na sąsiedni obszar.</li>
    <li>Albo <strong>2 dowolne</strong> karty → dowolny sąsiad.</li>
    <li>Albo <strong>1 karta + ${chip(ICO.gold, "1 złoto")}</strong> → dowolny sąsiad.</li>
    <li>${chip(ICO.wild, "Uniwersalny")} na <em>karcie</em> (woda+las+góry) = 1 karta na dowolny sąsiad — to nie żeton z pudełka.</li>
  </ul>
`;

export function phase1AfterMove(isSolo) {
  return `
  <h3>Po ruchu możesz (w dowolnej kolejności)</h3>
  <ul class="checklist">
    <li><strong>Akcja obszaru</strong> — każdą konkretną akcję obszaru najwyżej raz na turę (nawet po wyjściu i powrocie). Tropienie = zobacz ściągę „Żeton tropu”.</li>
    <li><strong>Poker</strong> — ${
      isSolo
        ? "z miejscowymi (solo: vs tabela na karcie pomocy)"
        : "z wiedźminem na tym samym obszarze (raz z każdym; oboje ≥1 złoto)"
    }.</li>
    <li><strong>Zadanie tropienia:</strong> jeśli weszłeś na obszar z nazwy na żetonie → zbierz złoto i odwróć żeton (masz trop). Zapisz dojście jako <em>zadanie u góry</em>.</li>
    <li><strong>Zadanie z eksploracji</strong> (Event #): opcjonalnie w fazie I — przeczytaj kartę zdarzenia o danym numerze.</li>
    <li><strong>Potwór na polu:</strong> wejście <em>nie</em> wymusza walki. W fazie II wybierasz 1 z: walka (opcjonalna) / medytacja / eksploracja.</li>
  </ul>
  ${
    isSolo
      ? `<details style="margin-top:0.8rem"><summary><strong>Poker solo — jak grać</strong></summary>
        <ol class="checklist">
          <li>Wpłać <strong>1 złoto</strong> do puli.</li>
          <li>Rzuć 5 kośćmi, raz przerzuć wybrane (opcjonalnie).</li>
          <li>Porównaj układ z kartą pomocy solo / tabelą poniżej — weź nagrodę z banku.</li>
        </ol>
        ${SOLO_POKER_TABLE}
      </details>`
      : `<p class="warn">Poker z kimś = <strong>nie walczysz</strong> z nim w fazie II tej tury.</p>`
  }
`;
}

export function phase2Choices(
  isSolo,
  {
    meditateEnabled = true,
    meditateHint = "",
    fightEnabled = true,
    fightHint = "",
  } = {}
) {
  const medClass = meditateEnabled ? "choice choice-meditate-ready" : "choice choice-disabled";
  const medSpan = meditateEnabled
    ? meditateHint || "Atrybut na V — możesz wziąć trofeum"
    : meditateHint || "Zablokowane — żaden atrybut nie jest na V";
  const fightClass = fightEnabled ? "choice" : "choice choice-disabled";
  const fightSpan = fightEnabled
    ? fightHint || (isSolo ? "Jeśli żeton na stole" : "Potwór (stół) lub wiedźmin")
    : fightHint || "Brak lokacji";
  if (isSolo) {
    return `
      <p class="lead">Wybierz <strong>dokładnie 1</strong> opcję. Potem nie wracasz do ruchu.</p>
      <div class="choice-grid" data-choices="phase2">
        <button class="${fightClass}" data-goto="fight-monster" ${fightEnabled ? "" : "disabled"}><strong>Walka z potworem</strong><span>${fightSpan}</span></button>
        <button class="${medClass}" data-goto="meditate" ${meditateEnabled ? "" : "disabled"}><strong>Medytacja</strong><span>${medSpan}</span></button>
        <button class="choice" data-goto="explore"><strong>Eksploracja</strong><span>Sam czytasz kartę ostrożnie</span></button>
      </div>
      <p class="note">Walka jest <strong>opcjonalna</strong> (instrukcja: „możesz walczyć”). W solo nie ma walki z innymi wiedźminami. Bez celu walki i bez medytacji przechodzisz do eksploracji.</p>
    `;
  }
  return `
    <p class="lead">Wybierz <strong>dokładnie 1</strong> opcję. Potem nie wracasz do ruchu w tej turze.</p>
    <div class="choice-grid" data-choices="phase2">
      <button class="${fightClass}" data-goto="fight" ${fightEnabled ? "" : "disabled"}><strong>Walka</strong><span>${fightSpan}</span></button>
      <button class="${medClass}" data-goto="meditate" ${meditateEnabled ? "" : "disabled"}><strong>Medytacja</strong><span>${medSpan}</span></button>
      <button class="choice" data-goto="explore"><strong>Eksploracja</strong><span>Miasto albo dzikie ostępy</span></button>
    </div>
    <p class="note">Walka jest <strong>opcjonalna</strong> — nawet z potworem na polu możesz wybrać medytację albo eksplorację. Bez celu walki i bez medytacji przechodzisz do eksploracji.</p>
  `;
}

export function fightBranchHtml({ monsterEnabled = true, witcherEnabled = true, hint = "" } = {}) {
  const mClass = monsterEnabled ? "choice" : "choice choice-disabled";
  const wClass = witcherEnabled ? "choice" : "choice choice-disabled";
  return `
  <div class="choice-grid" data-choices="fight-type">
    <button class="${mClass}" data-goto="fight-monster" ${monsterEnabled ? "" : "disabled"}><strong>Walka z potworem</strong><span>${
      monsterEnabled ? "Jeśli żeton stoi na stole na Twoim polu" : "Brak lokacji"
    }</span></button>
    <button class="${wClass}" data-goto="fight-witcher" ${witcherEnabled ? "" : "disabled"}><strong>Walka z wiedźminem</strong><span>${
      witcherEnabled ? "Na tym samym obszarze" : "Brak innego wiedźmina tu"
    }</span></button>
  </div>
  ${hint ? `<p class="note">${hint}</p>` : ""}
  <p class="note">Tylko 1 walka na turę. <strong>Walka z wiedźminem</strong> zabroniona na szkole i na zamkniętej karczmie. Bez walki z kimś po pokerze w tej turze.</p>
`;
}

/** @deprecated użyj fightBranchHtml — zostawione pod stare importy */
export const FIGHT_BRANCH = fightBranchHtml();

export function fightMonster(isSolo) {
  return `
  <div class="tip">
    <strong>Bardzo prosto (jak dla dziecka):</strong>
    <ol class="checklist">
      <li><strong>Tarcza</strong> = zbroja. Jak spadnie do 0, dalej żyjesz. Po prostu następnym razem boli bardziej.</li>
      <li><strong>Talia wytrzymałości</strong> = Twoje życie (stos kart obok). Jak ktoś Cię bije i nie masz tarczy, zdejmujesz karty z tego stosu.</li>
      <li><strong>Ręka</strong> = karty, którymi bijesz / bronisz w tej chwili.</li>
      <li>Bijecie się na zmianę: Ty → potwór → Ty → potwór…</li>
      <li>Potwór „umiera”, gdy skończą mu się karty w jego stosie walki.</li>
      <li>Ty „padasz”, dopiero gdy <em> Twój stos życia jest pusty i nie masz już kart na ręce</em>. Samo „tarcza 0” to NIE padnięcie.</li>
      <li>Jak padniesz, a potworowi zostało mało kart (&lt;2) = prawie wygrałeś → <strong>odpędzenie</strong> (dostajesz złoto).</li>
      <li>Jak padniesz, a potworowi zostało dużo (≥2) = <strong>przegrana</strong> (dostajesz trop + słabszą fazę III).</li>
    </ol>
  </div>

  <p class="tip"><strong>Jesteś tuż po przygotowaniu?</strong> Talię + odrzucone złożyłeś w <em>talię wytrzymałości</em>, ręka została (nawet 1 karta) — <strong>OK, tak ma być</strong>. Dalej idzie naprzemienna walka.</p>

  <h3>0. Start walki (checklist)</h3>
  <ol class="checklist">
    <li>Przeczytaj <strong>zdolność specjalną</strong> na karcie potwora (czasem koszt wejścia, np. odrzuć eliksir).</li>
    <li>Twoja <strong>talia wytrzymałości</strong> = stara talia akcji + stos odrzuconych (tasowane). <strong>Ręka nie wchodzi</strong> do tej talii.</li>
    <li>Potwór: weź z talii walki potworów tyle kart, ile wynosi jego <strong>PW</strong> na karcie — to jego „życie” (zakryta talia).</li>
    <li><strong>Kto zaczyna?</strong> Masz <em>żeton tropu</em> tego potwora → <strong>Ty</strong>. Nie masz → <strong>potwór</strong>.</li>
  </ol>

  <h3>1. Twoja tura walki (gdy Ty grasz)</h3>
  <ol class="checklist">
    <li><strong>Opcjonalnie:</strong> wypij eliksir(y) łącznie ≤ alchemii w całej walce; raz na walkę zdolność szkoły / efekty trofeów.</li>
    <li><strong>Kombinacja (obowiązkowa, jeśli masz karty na ręce):</strong> zagraj ≥1 kartę z ręki. Kolejne karty muszą pasować kolorami/przedłużeniami do poprzedniej (jak na karcie pomocy). Przy 1 karcie na ręce: grasz właśnie tę jedną.</li>
    <li><strong>Obrażenia:</strong> policz symbole obrażeń (miecze itp.) na zagranych kartach + efekty eliksirów.
      <div>Potwór <strong>zrzuca z wierzchu swojej talii walki</strong> tyle kart (odkryte na bok). To „rani” potwora. Jak talia potwora spadnie do <strong>0</strong> → pokonany.</div>
    </li>
    <li>Inne symbole na kartach (tarcza, dobór ±, wróć kartę na rękę…) — rozpatrz wg ikon / karty pomocy.</li>
    <li><strong>Dobór na koniec Twojej tury:</strong> dobierz z <em>talii wytrzymałości</em> tyle kart, ile wynosi Twój <strong>Atak</strong> ± modyfikatory z kombinacji. Trafiają na rękę. Limit 7: przy 7 w walce nie dobierasz dalej. Wynik 0 albo mniej = nic nie dobierasz. <strong>Talia się skończyła? W walce jej nie tasujesz</strong> — po prostu kończysz dobieranie. Zagrane karty → na Twój stos odrzuconych.</li>
  </ol>
  <p class="warn"><strong>Przy 1 karcie na ręce:</strong> i tak musisz ją zagrać (masz karty = musisz zagrać kombinację ≥1). Potem dobierasz wg Ataku — ręka się uzupełnia.</p>
  <p class="warn"><strong>Karta tylko z tarczami (0 mieczy)?</strong> Też grasz ją. <em>Nie zadajesz obrażeń</em> w tym ataku — tylko podnosisz tarczę o symbole na karcie (tarcza nigdy &gt; obrona). Potem normalnie dobierasz wg Ataku. To nie jest „zła” tura: przeżywasz i dobierasz lepsze karty.</p>
  <p class="tip"><strong>Bez żetonu tropu:</strong> <em>najpierw tura potwora</em>, dopiero potem Twoja. Przygotuj tarczę / czytaj zdolność potwora zanim odkryjecie jego kartę ataku.</p>

  <h3>2. Tura potwora</h3>
  <ol class="checklist">
    <li>${
      isSolo
        ? `<strong>Solo:</strong> rzuć kością — <strong>1–3 szarża</strong>, <strong>4–6 ugryzienie</strong>.`
        : `W <em>pierwszej</em> turze potwora wybiera <strong>szarżę</strong> albo <strong>ugryzienie</strong> gracz po prawej od Ciebie (steruje potworem). W kolejnych turach wybierają po kolei pozostali gracze, przeciwnie do ruchu wskazówek zegara — bez Ciebie.`
    }</li>
    <li>Odkryj <strong>1 kartę</strong> z wierzchu talii wytrzymałości potwora (jego talii walki) i rozpatrz efekt wybranego ataku + tekst karty.</li>
    <li><strong>Obrażenia na Ciebie</strong> (typowo): najpierw obniż <strong>tarczę</strong>; jak zabraknie — zrzucaj karty z wierzchu <em>Twojej</em> talii wytrzymałości (czasem też ręka — czytaj kartę).</li>
  </ol>
  <p class="warn"><strong>Tarcza spadła do 0?</strong> To jeszcze <em>nie</em> przegrana. Tarcza to tylko bufor. Walka trwa, dopóki masz karty w <strong>talii wytrzymałości</strong> albo na <strong>ręce</strong>. Jesteś <em>powalony</em> dopiero gdy talia wytrzymałości jest pusta <strong>i</strong> nie masz kart na ręce (po rozpatrzeniu zagranych kart).</p>

  <h3>3. Powtarzaj</h3>
  <p class="lead">Ty → potwór → Ty → … aż talia potwora = 0 (pokonany) albo Ty jesteś powalony.</p>

  <h3>4. Wynik — gdy jesteś powalony / potwór pada</h3>
  <ul class="checklist">
    <li><strong>Pokonanie</strong> (Ty stoisz, talia potwora = 0): <strong>2 złota</strong>, odwróć kartę potwora, +reputacja, zmęczenie, trofeum.
      ${
        isSolo
          ? ` <strong>Solo: NIE dobieraj nowego potwora</strong>.`
          : ` Potem zwykle nowy potwór (poziom +1; III→III).`
      }
    </li>
    <li><strong>Odpędzenie</strong> (Ty powalony, a u potwora zostało <strong>&lt; 2</strong> kart): +2 złota; odrzuć kartę potwora / żeton na stos odpędzonych; weź 1 kartę kosztu 0 z puli na swoje odrzucone; nowy potwór <strong>tego samego poziomu</strong>.</li>
    <li><strong>Klęska</strong> (Ty powalony, a u potwora zostało <strong>≥ 2</strong> kart): weź żeton tropu terenu potwora (jeśli go nie masz); weź 1 kartę kosztu 0 z puli na odrzucone; w tej turze w fazie III dobierasz o 1 mniej. Potwór zostaje (przy następnej walce z nim będzie mocniejszy wg instrukcji).</li>
  </ul>
  <p class="tip">Po każdej walce: tarcza z powrotem = obrona; zbierz <strong>wszystkie</strong> swoje karty akcji (talia wytrzymałości, odrzucone <em>i ręka</em>), potasuj i zrób z nich nową talię akcji. Potem → <strong>Faza III</strong>.</p>
`;
}

export const FIGHT_WITCHER = `
  <ol class="checklist">
    <li>Obaj zatrzymujecie karty z ręki i nic nie dobieracie. Każdy robi talię wytrzymałości z talii akcji i odrzuconych (ręka zostaje).</li>
    <li>Zanim zaczniecie, pozostali gracze mogą obstawić wynik (1 złoto, po jednym zakładzie; w grze we dwóch nie ma zakładów).</li>
    <li>Pierwszą turę gra atakujący, potem na zmianę, aż ktoś padnie. Obrażenia: najpierw tarcza, potem karty z wierzchu talii wytrzymałości, na końcu karty z ręki (wybierasz sam). Bez kart na ręce przegrywasz.</li>
    <li>Jeśli obaj stracicie ostatnią kartę w tej samej turze, wygrywa ten, kto ją zagrał.</li>
    <li><strong>Wygrywa atakujący:</strong> bierze trofeum szkoły przeciwnika (tylko raz z każdej szkoły), złoto wg reputacji przeciwnika (tor na planszy: reputacja 0 → 1 złoto, 1 → 2, 2 → 3, 3 → 3), +reputacja i zmęczenie. Potem normalna faza III. Obrońca bierze kartę kosztu 0, tasuje talię akcji i dobiera 3 karty.</li>
    <li><strong>Wygrywa obrońca:</strong> dostaje złoto, tasuje talię i dobiera 4 karty. Atakujący bierze kartę kosztu 0 i w fazie III dobiera tylko do 2 kart.</li>
    <li>Zakłady: kto postawił na przegranego, traci żeton. Kto trafił, zachowuje żeton i dostaje tyle złota, ile zwycięzca.</li>
    <li>Po walce obaj: tarcza = obrona, wszystkie karty akcji (talia, odrzucone, ręka) w jedną nową talię. Na polu zostaje żeton zamkniętej karczmy.</li>
  </ol>
`;

export function meditate(isSolo) {
  return `
  <p>Medytacja tylko gdy:</p>
  <ul class="checklist">
    <li>Atrybut na poziomie <strong>V</strong>,</li>
    <li>dostępne trofeum tego atrybutu${isSolo ? " (to odkryte obok planszy)" : ""},</li>
    <li>nie masz już takiego samego.</li>
  </ul>
  <ol class="checklist">
    <li>Weź trofeum, wsuń odkryte pod dolną krawędź.</li>
    <li>Jeśli reputacja &lt; 3: +1 reputacja i <strong>zmęczenie</strong>.</li>
    <li>Idź do fazy III.</li>
  </ol>
  <p class="warn">${
    isSolo
      ? "W solo musisz wziąć trofeum atrybutu <strong>zanim</strong> pokonasz 3. potwora. Medytacja i tak nie domyka wygranej jako ostatnie trofeum."
      : "Jeśli masz już 3 reputacji — bierzesz kartę i jej zdolność, ale bez +reputacji i bez zmęczenia, a gra się <strong>nie kończy</strong> (wygrać może tylko trofeum z walki)."
  }</p>
`;
}

export function explore(isSolo) {
  if (isSolo) {
    return `
      <ol class="checklist">
        <li>Wybierz: <strong>miasto</strong> albo <strong>dzikie ostępy</strong>.</li>
        <li>Dobierz kartę sam.</li>
        <li><strong>Zakryj rezultaty</strong> (ręką / kartką) — przeczytaj tylko wprowadzenie i 2 opcje.</li>
        <li>Wybierz opcję; odczytaj <strong>tylko jej</strong> rezultat (staraj się nie widzieć drugiej).</li>
        <li>Karta do pudełka albo zostaje jako <strong>zadanie</strong>.</li>
      </ol>
      <p class="note">Brak złota na opcję = nie możesz jej wybrać.</p>
    `;
  }
  return `
    <ol class="checklist">
      <li>Wybierz: <strong>miasto</strong> albo <strong>dzikie ostępy</strong>.</li>
      <li>Gracz po prawej dobiera kartę i czyta wprowadzenie + opcje <strong>bez rezultatów</strong>.</li>
      <li>Ty wybierasz; słyszysz tylko wybrany rezultat.</li>
      <li>Karta do pudełka albo jako <strong>zadanie</strong>.</li>
    </ol>
  `;
}

export function phase3(isSolo) {
  return `
  <ol class="checklist">
    <li><strong>Opcjonalnie</strong> odrzuć dowolną liczbę kart z ręki (instrukcja).</li>
    <li>Dobierz tyle, by mieć <strong>dokładnie 3</strong> karty na ręce (nie mylić z limitem 7). Pusta talia → potasuj odrzucone w nową talię i dobieraj dalej.</li>
    <li>Kup <strong>1 kartę</strong> z puli. <strong>Koszt = odrzucenie tylu kart z ręki</strong>, ile wynosi koszt nadrukowany ± pole puli — <em>nie płacisz złotem</em>. Na planszy są trzy znaczniki: <strong>+1</strong> przy dwóch skrajnych lewych polach (kosztuje o 1 więcej) i <strong>−1</strong> przy skrajnym prawym (o 1 mniej, ale nie poniżej 0). Weź kartę na rękę, przesuń pulę w prawo, odkryj nową na skrajne lewe.</li>
    ${
      isSolo
        ? `<li><strong>Solo:</strong> jeśli kupiłeś kartę <em>nie</em> ze skrajnie prawego pola — na koniec fazy <strong>odrzuć kartę ze skrajnie prawego pola</strong> na wspólny stos odrzuconych.</li>`
        : ""
    }
  </ol>
  <p class="tip">Limit ręki: <strong>7</strong>. Kupno jest standardowo obowiązkowe — <em>FAQ Rebel:</em> jeśli obiektywnie nie możesz kupić, pomijasz.</p>
  ${
    isSolo
      ? `<p class="lead">Koniec tury — zaznacz +1 turę, potem znów Faza I.</p>
         <p class="tip">Wygrana: 3 pokonane potwory + trofeum atrybutu → tabela wyniku (Źródła / Ściąga).</p>`
      : `<p class="lead">Koniec tury — następny gracz zgodnie z zegarem.</p>`
  }
`;
}

/** Żeton obszaru / zadanie tropienia / żeton tropu — często mylone przy stole. */
export const TRAIL_HELP = `
  <h3>${ICO.monster()}${ICO.quest()} Żeton tropu — co to jest?</h3>
  <p class="lead">To <strong>ten sam drewniany/kartonowy żeton obszaru</strong> (las / góry / woda), tylko w innej roli. Masz trzy stosy żetonów obszarów obok planszy — z nich bierzesz tropy.</p>
  <ol class="checklist">
    <li><strong>Akcja tropienia (faza I, na obszarze z taką akcją):</strong>
      <div>
        1) Weź <strong>1 złoto</strong> z banku do swojej kieszeni.<br>
        2) Wybierz <strong>1 potwora</strong> na mapie, którego chcesz tropić.<br>
        3) Dobierz <strong>wierzchni żeton</strong> ze stosu terenu, na którym <em>teraz stoi ten potwór</em> (np. potwór w górach → stos gór).<br>
        4) Połóż żeton <strong>odkryty nazwą obszaru do góry</strong> na swojej planszetce i połóż na nim <strong>1 złoto z banku</strong> — to jest <em>zadanie tropienia</em>.<br>
        5) Nazwa na żetonie <strong>nie może</strong> być Twoją obecną lokacją — wtedy dobierz kolejny i wtasuj zły z powrotem.
      </div>
    </li>
    <li><strong>Wykonanie zadania:</strong> w którejś kolejnej turze <strong>wejdź ruchem</strong> na obszar z nazwy na żetonie.
      <div>
        → Zabierz złoto z żetonu do siebie.<br>
        → <strong>Odwróć</strong> żeton na stronę z symbolem terenu — od tej chwili to już <strong>żeton tropu</strong> tego potwora (leży przy Twojej planszetce).
      </div>
    </li>
    <li><strong>Po co żeton tropu?</strong> Gdy walczysz z potworem, do którego masz trop (ten sam rodzaj terenu / ten trop) — <strong>Ty zaczynasz walkę</strong> (zamiast potwora). To duża przewaga.</li>
    <li><strong>Limit:</strong> możesz mieć najwyżej <strong>1 żeton tropu na każdy rodzaj terenu</strong> (1 las, 1 góry, 1 woda). FAQ: nowy trop tego samego terenu → odrzucasz stare zadanie/trop <em>bez</em> zbierania złota z żetonu.</li>
    <li><strong>Pusty stos:</strong> brak żetonów danego terenu = nie startujesz zadania tropienia na ten teren.</li>
    <li><strong>„Weź dowolny żeton tropu” na karcie:</strong> bierzesz żeton obszaru (jako trop) wg tekstu karty — zwykle zakryty / wg instrukcji efektu; nie myl z zadaniem tropienia z akcji obszaru.</li>
  </ol>
  <p class="tip"><strong>Przykład (instrukcja):</strong> harpie w Doldeth (góry) → bierzesz żeton górski → wypada „Ard Modron” + 1 złoto na żetonie. Gdy dojdziesz do Ard Modron: bierzesz złoto, odwracasz żeton → masz trop harpii.</p>
`;

export const LOCATION_ACTIONS = `
  <h3>Szybka ściąga akcji obszarów</h3>
  <p class="note">Znaki Gemini pod nazwą miejscowości. Akcja fazy I — opcjonalna, raz na turę.</p>
  <ul class="checklist">
    <li>${actionIconHtml("schoolTrain")} <strong>Szkoły (0, 1, 3, 10, 15, 17):</strong> koszt ${ICO.gold()} = poziom docelowy → +1 atak/obrona/alchemia; specjalność tylko we własnej szkole.</li>
    <li>${actionIconHtml("defenseLevel")} Cidaris · ${actionIconHtml("alchemyLevel")} Ban Ard · ${actionIconHtml("specialtyLevel")} Glenmore · ${actionIconHtml("attackLevel")} Ard Modron — darmowy trening gdy atrybut ≤ poziom wiedźmina (alchemia przy awansie daje też eliksir).</li>
    <li>${actionIconHtml("gainElixir")} <strong>Eliksir:</strong> Beauclair, Dhuwod, Cintra (limit 4).</li>
    <li>${actionIconHtml("dicePoker")} <strong>Poker:</strong> Novigrad (6), Loc Ichaer (14).</li>
    <li>${actionIconHtml("cleanPool")} <strong>Wyzima (7):</strong> 0 złota → +1 złoto; możesz spalić karty z puli na polach z płomieniem.</li>
    <li>${actionIconHtml("trashDraw")} <strong>Vengerberg (8):</strong> usuń 1 kartę z ręki → kup 1 z puli (koszt ≤+1).</li>
    <li>${actionIconHtml("trailGold")} <strong>Tropienie:</strong> Hengfors (2), Doldeth (13) — +1 złoto, opcja zadania tropienia.</li>
  </ul>
  <h3>Tereny na planszy (ruch)</h3>
  <ul class="checklist">
    <li>${ICO.water()} <strong>Woda:</strong> Kaer Seren, Ban Ard, Cidaris, Glenmore, Loc Ichaer, Gorthur Gvaed</li>
    <li>${ICO.forest()} <strong>Las:</strong> Novigrad, Wyzima, Vengerberg, Haern Caduch, Dhuwod, Stygga (+ Mantikora 0)</li>
    <li>${ICO.mountain()} <strong>Góry:</strong> Hengfors, Kaer Morhen, Cintra, Beauclair, Doldeth, Ard Modron</li>
  </ul>
  ${TRAIL_HELP}
`;

export function quickRef(isSolo) {
  return `
  <h3>Złota zasada</h3>
  <p>Tekst na kartach ma pierwszeństwo przed instrukcją.</p>
  <h3>Struktura tury</h3>
  <p><strong>I</strong> ruch i akcje → <strong>II</strong> walka / medytacja / eksploracja → <strong>III</strong> dobór i obowiązkowy zakup.</p>
  ${
    isSolo
      ? `<h3>Solo — skrót różnic</h3>
         <ul class="checklist">
           <li>Start: 3 złota, 5 kart; potwory I+II+III; 1 odkryte trofeum atrybutu.</li>
           <li>Poker: vs tabela nagród.</li>
           <li>Atak potwora: kość 1–3 szarża / 4–6 ugryzienie.</li>
           <li>Po zabiciu: bez nowego potwora; po odpędzeniu: nowy tego poziomu.</li>
           <li>Faza III: kupno nie z prawego skraju → odrzuć prawą kartę puli.</li>
           <li>Wygrana: 3 pokonane + trofeum atrybutu; poradnik liczy tury.</li>
         </ul>
         <h3>Wynik solo</h3>
         ${SOLO_SCORE_TABLE}
         <h3>Poker solo</h3>
         ${SOLO_POKER_TABLE}`
      : `<h3>Awans</h3>
         <p>Wszystkie atrybuty powyżej poziomu → awans. II/III: +1 karta; IV/V: +2.</p>
         <h3>Powiązania</h3>
         <p>+1 obrona → +1 tarcza. +1 alchemia → +1 eliksir. Atrybutu na V nie obniżasz.</p>`
  }
`;
}
